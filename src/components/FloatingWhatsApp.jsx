import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sendMessage, resetConversation } from '../services/geminiService';

// ── Parse message text into plain text + clickable links ──
function parseMessageContent(text) {
  // Matches URLs (http/https) and bare phone numbers like +91 XXXXX XXXXX
  const pattern = /(https?:\/\/[^\s]+)|(\+91[\s\d]{10,14}(?=\s|$|[^a-zA-Z]))/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    // Push plain text before this match
    if (match.index > lastIndex) {
      parts.push({ type: 'text', value: text.slice(lastIndex, match.index) });
    }

    const raw = match[0];

    if (raw.startsWith('http')) {
      // Determine link type for label
      const isWhatsApp = raw.includes('wa.me');
      const isMaps = raw.includes('maps.google') || raw.includes('maps.app.goo');
      const isWebsite = raw.includes('safinabags.com');

      let label = raw;
      if (isWhatsApp) label = '💬 Open WhatsApp';
      else if (isMaps) label = '📍 Open in Google Maps';
      else if (isWebsite) label = '🌐 Visit our website';

      parts.push({ type: 'link', value: raw, label, isWhatsApp });
    } else {
      // Phone number — make it a WhatsApp link
      const digits = raw.replace(/\D/g, '');
      const waLink = `https://wa.me/${digits}`;
      parts.push({ type: 'link', value: waLink, label: `💬 ${raw.trim()}`, isWhatsApp: true });
    }

    lastIndex = pattern.lastIndex;
  }

  // Remaining text
  if (lastIndex < text.length) {
    parts.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return parts;
}

// ── Typing indicator dots ──
function TypingDots() {
  return (
    <div className="flex justify-start">
      <div className="bg-white dark:bg-[#1a2a22] p-3 rounded-xl rounded-tl-none shadow-sm">
        <div className="flex gap-1.5 items-center px-2">
          {[0, 150, 300].map((delay) => (
            <span
              key={delay}
              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
              style={{ animationDelay: `${delay}ms`, animationDuration: '0.8s' }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Single chat bubble with clickable links ──
function ChatBubble({ role, content, timestamp }) {
  const isUser = role === 'user';
  const parts = isUser ? null : parseMessageContent(content);

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] p-3 rounded-xl text-[14px] shadow-sm ${
          isUser
            ? 'bg-[#dcf8c6] dark:bg-[#1a3a2a] text-gray-800 dark:text-[#f0f5ee] rounded-tr-none'
            : 'bg-white dark:bg-[#1a2a22] text-gray-800 dark:text-[#f0f5ee] rounded-tl-none'
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap leading-relaxed">{content}</p>
        ) : (
          <div className="whitespace-pre-wrap leading-relaxed space-y-1">
            {parts.map((part, i) =>
              part.type === 'text' ? (
                <span key={i}>{part.value}</span>
              ) : (
                <a
                  key={i}
                  href={part.value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 font-semibold underline underline-offset-2 transition-colors ${
                    part.isWhatsApp
                      ? 'text-[#128C7E] dark:text-[#25D366] hover:text-[#0b7a6e]'
                      : 'text-[#0b9a6d] dark:text-[#5de0b0] hover:text-[#097a57]'
                  }`}
                >
                  {part.label}
                </a>
              )
            )}
          </div>
        )}
        <span className="text-[10px] text-gray-400 block text-right mt-1">
          {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
}

// ── Quick reply chip buttons ──
const QUICK_REPLIES = [
  "What bags do you make?",
  "What's the minimum order?",
  "Where is your factory?",
  "Custom branding options?",
];

// ── Load saved messages from sessionStorage ──
function loadSavedMessages() {
  try {
    const saved = sessionStorage.getItem('safina_chat_messages');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Restore Date objects from ISO strings
      return parsed.map(m => ({ ...m, timestamp: new Date(m.timestamp) }));
    }
  } catch { /* ignore parse errors */ }
  return [];
}

export default function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(loadSavedMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(() => loadSavedMessages().length === 0);
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 640px)').matches;
  });
  const [viewportHeight, setViewportHeight] = useState(() =>
    (typeof window !== 'undefined' && window.visualViewport)
      ? window.visualViewport.height
      : (typeof window !== 'undefined' ? window.innerHeight : 0)
  );
  const [viewportOffsetTop, setViewportOffsetTop] = useState(0);
  const [stableViewportHeight, setStableViewportHeight] = useState(0);
  const [keyboardInset, setKeyboardInset] = useState(0);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const scrollLockRef = useRef(0);
  const isKeyboardOpen = keyboardInset > 0;
  const isMobileOpen = isOpen && isMobile;
  const effectiveViewportHeight = (isMobileOpen && !isKeyboardOpen && stableViewportHeight)
    ? stableViewportHeight
    : viewportHeight;
  const mobileEdgeInset = isMobile ? (isKeyboardOpen ? 8 : 12) : 0;
  const dialogHeight = isMobile
    ? `min(560px, calc(${effectiveViewportHeight}px - ${mobileEdgeInset * 2}px))`
    : `min(580px, calc(${effectiveViewportHeight}px - 120px))`;
  const chatBodyMinHeight = isMobile ? '140px' : '250px';
  const wrapperClassName = isMobileOpen
    ? 'fixed inset-x-0 z-50 flex flex-col items-center'
    : 'fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 z-50 flex flex-col items-end';

  // ── Helpers ──
  const checkBusinessHours = () => {
    const h = new Date().getHours();
    return h >= 9 && h < 22; // 9 AM–10 PM IST
  };

  const addMessage = useCallback((role, content) => {
    setMessages((prev) => {
      const updated = [...prev, { role, content, timestamp: new Date() }];
      // Persist to sessionStorage
      try { sessionStorage.setItem('safina_chat_messages', JSON.stringify(updated)); } catch {}
      return updated;
    });
  }, []);

  // ── Scroll visibility (only affects the FAB button, NOT the open chat) ──
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        // If chat is open, keep everything visible regardless of scroll
        if (!isOpen) setIsVisible(false);
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [isOpen]);

  // Track mobile breakpoint for mobile-only behavior
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mq = window.matchMedia('(max-width: 640px)');
    const handleChange = (event) => setIsMobile(event.matches);

    if (mq.addEventListener) {
      mq.addEventListener('change', handleChange);
    } else {
      mq.addListener(handleChange);
    }

    return () => {
      if (mq.removeEventListener) {
        mq.removeEventListener('change', handleChange);
      } else {
        mq.removeListener(handleChange);
      }
    };
  }, []);

  // Lock background scroll on mobile when chat is open
  useEffect(() => {
    if (typeof window === 'undefined' || !isMobile) return undefined;

    if (isOpen) {
      scrollLockRef.current = window.scrollY || 0;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollLockRef.current}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      window.scrollTo(0, scrollLockRef.current || 0);
    }

    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
    };
  }, [isOpen, isMobile]);

  // Track visual viewport so the chat stays above the mobile keyboard
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const vv = window.visualViewport;
    const updateViewport = () => {
      const layoutHeight = window.innerHeight || 0;
      const visualHeight = vv ? vv.height : layoutHeight;
      const offsetTop = vv ? vv.offsetTop : 0;
      const inset = Math.max(0, layoutHeight - visualHeight - offsetTop);

      setViewportHeight(visualHeight);
      setViewportOffsetTop(offsetTop);
      setKeyboardInset(inset);
    };

    updateViewport();

    window.addEventListener('resize', updateViewport);
    if (vv) {
      vv.addEventListener('resize', updateViewport);
    }

    return () => {
      window.removeEventListener('resize', updateViewport);
      if (vv) {
        vv.removeEventListener('resize', updateViewport);
      }
    };
  }, []);

  // Keep dialog height stable on mobile when keyboard is closed
  useEffect(() => {
    if (!isMobile || !isOpen) {
      setStableViewportHeight(0);
      return;
    }

    if (!isKeyboardOpen) {
      const current = window.visualViewport?.height || window.innerHeight || 0;
      setStableViewportHeight(current);
    }
  }, [isOpen, isMobile, isKeyboardOpen]);



  // ── Auto-scroll to latest message ──
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // ── Welcome message on open ──
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const greeting = checkBusinessHours()
        ? "Hey! 👋 Welcome to Safina Bags Co.! I'm here to help with anything about our bags, orders, or custom branding. What can I help you with?"
        : "Hey! 👋 Welcome to Safina Bags Co.! Our team is offline right now but I'm here 24/7. For urgent help, drop a WhatsApp message and they'll reply first thing in the morning 🌅";
      addMessage('ai', greeting);
    }
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Focus input ──
  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 350);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // ── Send a message ──
  const handleSend = useCallback(async (text) => {
    const msg = (text || inputValue).trim();
    if (!msg || isTyping) return;

    setInputValue('');
    if (isMobile) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
    setShowQuickReplies(false);
    addMessage('user', msg);
    setIsTyping(true);

    try {
      const aiReply = await sendMessage(msg);
      addMessage('ai', aiReply);
    } catch {
      addMessage('ai', "Oops, something went wrong! 😬 Try again or reach out on WhatsApp: https://wa.me/919113085920");
    } finally {
      setIsTyping(false);
    }
  }, [inputValue, isTyping, addMessage, isMobile]);

  // ── WhatsApp handoff with conversation context ──
  const handleWhatsAppHandoff = () => {
    const userMsgs = messages
      .filter((m) => m.role === 'user')
      .map((m) => m.content)
      .join(' | ');

    const prefilled = userMsgs
      ? `Hi Safina Bags! I was chatting on your website about: ${userMsgs}`
      : 'Hi Safina Bags, I am interested in your bags!';

    window.open(
      `https://wa.me/919113085920?text=${encodeURIComponent(prefilled)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  // ── Close (just hide, keep messages) ──
  const handleClose = () => {
    setIsOpen(false);
  };

  // ── New chat (clear everything) ──
  const handleNewChat = () => {
    setMessages([]);
    setShowQuickReplies(true);
    resetConversation();
    try { sessionStorage.removeItem('safina_chat_messages'); } catch {}
    // Re-show welcome greeting
    const greeting = checkBusinessHours()
      ? "Hey! 👋 Welcome to Safina Bags Co.! I'm here to help with anything about our bags, orders, or custom branding. What can I help you with?"
      : "Hey! 👋 Welcome to Safina Bags Co.! Our team is offline right now but I'm here 24/7. For urgent help, drop a WhatsApp message and they'll reply first thing in the morning 🌅";
    setTimeout(() => addMessage('ai', greeting), 100);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    handleSend();
  };

  // ── WhatsApp SVG icon ──
  const WhatsAppIcon = () => (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.327.101.144.447.712.923 1.162.616.582 1.168.761 1.312.833.144.072.23.058.318-.014.086-.072.375-.434.476-.584.101-.152.202-.123.332-.072.13.05.823.388.967.462.144.072.241.116.275.18.034.065.034.376-.11.781zm-3.39-12.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 21.938c-5.485 0-9.938-4.453-9.938-9.938 0-5.485 4.453-9.938 9.938-9.938s9.938 4.453 9.938 9.938-4.453 9.938-9.938 9.938z" />
    </svg>
  );

  return (
    <>
      {/* ── Backdrop (tap outside to close) ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chat-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 z-40 bg-black/20"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isVisible && (
          <div
            className={wrapperClassName}
            style={
              isMobileOpen
                ? {
                    top: viewportOffsetTop,
                    height: effectiveViewportHeight,
                    justifyContent: isKeyboardOpen ? 'flex-end' : 'center',
                    padding: `${mobileEdgeInset}px 0`,
                    transition: 'height 0.2s ease, padding 0.2s ease'
                  }
                : undefined
            }
          >

          {/* ── Chat Window ── */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="mb-0 sm:mb-4 w-[calc(100vw-48px)] sm:w-[380px] bg-white dark:bg-gray-800 rounded-[28px] shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700 font-body origin-bottom-right flex flex-col"
                style={{
                  height: dialogHeight,
                  maxHeight: dialogHeight,
                  transition: 'height 0.2s ease, max-height 0.2s ease'
                }}
              >
                {/* ── Header ── */}
                <div className="bg-[#0b9a6d] text-white p-4 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-1">
                        <img
                          src="/images/logo.webp"
                          srcSet="/images/logo-64.webp 64w, /images/logo-128.webp 128w, /images/logo-256.webp 256w"
                          sizes="40px"
                          alt="Safina Bags"
                          className="w-full h-full object-contain"
                          decoding="async"
                          loading="lazy"
                        />
                      </div>
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#25D366] border-2 border-white rounded-full" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[15px] leading-tight">Safina Bags Co.</h3>
                      <p className="text-xs opacity-90">
                        {checkBusinessHours() ? '🟢 Team online' : '🌙 Team offline'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={handleNewChat} className="text-white hover:text-gray-200 p-1 transition-colors" title="New conversation">
                      <span className="material-symbols-outlined text-[18px]">restart_alt</span>
                    </button>
                    <button onClick={handleClose} className="hidden sm:inline-flex text-white hover:text-gray-200 p-1 transition-colors" title="Close chat">
                      <span className="material-symbols-outlined text-[20px]">close</span>
                    </button>
                    <button
                      onClick={handleClose}
                      className="sm:hidden text-[11px] font-semibold px-2 py-1 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                      title="Close chat"
                    >
                      Done
                    </button>
                  </div>
                </div>

                {/* ── Chat Body ── */}
                <div
                  className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-3 bg-[#e5ddd5] dark:bg-[#0a0f0c]"
                  style={{
                    backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")',
                    backgroundSize: 'contain',
                    minHeight: chatBodyMinHeight
                  }}
                >
                  {messages.map((msg, idx) => (
                    <ChatBubble key={idx} {...msg} />
                  ))}

                  {isTyping && <TypingDots />}

                  {/* Quick reply chips */}
                  {showQuickReplies && messages.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.3 }}
                      className="flex flex-wrap gap-2 pt-2"
                    >
                      {QUICK_REPLIES.map((text) => (
                        <button
                          key={text}
                          onClick={() => handleSend(text)}
                          className="bg-white dark:bg-[#1a2a22] text-[#0b9a6d] dark:text-[#c5d5bf] text-xs px-3 py-2 rounded-full border border-[#0b9a6d]/30 dark:border-[#c5d5bf]/30 hover:bg-[#0b9a6d] hover:text-white dark:hover:bg-[#c5d5bf] dark:hover:text-[#0a0f0c] transition-colors shadow-sm font-medium"
                        >
                          {text}
                        </button>
                      ))}
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* ── WhatsApp Handoff ── */}
                <button
                  onClick={handleWhatsAppHandoff}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#f0f0f0] dark:bg-[#172019] text-[#128C7E] dark:text-[#25D366] text-xs font-bold tracking-wide hover:bg-[#e4e4e4] dark:hover:bg-[#1a2a22] transition-colors shrink-0 border-t border-gray-200 dark:border-gray-700"
                >
                  <WhatsAppIcon />
                  Contact directly on WhatsApp
                </button>

                {/* ── Message Input ── */}
                <form onSubmit={onSubmit} className="p-3 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-700 flex items-center gap-2 shrink-0">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-2.5 text-base bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full focus:ring-2 focus:ring-[#0b9a6d] focus:border-transparent dark:text-white shadow-md outline-none"
                    disabled={isTyping && !isMobile}
                  />
                  <button
                    type="submit"
                    className="bg-[#25D366] text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#1EBE5D] transition-colors shrink-0 shadow-md"
                    disabled={!inputValue.trim() || isTyping}
                    aria-label="Send Message"
                    style={{ opacity: inputValue.trim() && !isTyping ? 1 : 0.5 }}
                  >
                    <span className="material-symbols-outlined text-[20px] ml-0.5">send</span>
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Toggle Button ── */}
          {(!isOpen || !isMobile) && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 40 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => (isOpen ? handleClose() : setIsOpen(true))}
              className={`flex items-center justify-center gap-3 p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-[#ffffff]/10 hover:shadow-[0_8px_40px_rgb(0,0,0,0.2)] transition-colors duration-300 ${
                isOpen ? 'bg-red-500 text-white' : 'bg-[#25D366] text-white'
              }`}
              aria-label="Toggle Chat"
            >
              <span className="material-symbols-outlined text-[24px]">
                {isOpen ? 'close' : 'chat'}
              </span>
              {!isOpen && (
                <span className="hidden sm:block text-[13px] font-bold tracking-widest uppercase font-body mt-0.5">
                  Chat Now
                </span>
              )}
            </motion.button>
          )}
        </div>
      )}
    </AnimatePresence>
    </>
  );
}
