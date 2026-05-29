import React, { useRef, useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const VIDEO_DATA = {
  'cutting-machine': {
    slug: 'cutting-machine',
    title: 'Bag Cutting Machine – Safina Bags Factory',
    description:
      'Precision cutting machine in action at Safina Bags factory in Bengaluru. Watch our advanced machinery cut fabric with accuracy for premium backpack manufacturing.',
    contentUrl: 'https://www.safinabags.com/images/CuttinMachine.mp4',
    localSrc: '/images/CuttinMachine.mp4',
    thumbnailUrl: 'https://www.safinabags.com/images/factory-layout-horizontal.webp',
    localThumbnail: '/images/factory-layout-horizontal.webp',
    uploadDate: '2026-01-15T12:00:00+05:30',
    duration: 'PT30S',
    watchUrl: 'https://www.safinabags.com/videos/cutting-machine',
    breadcrumb: 'Cutting Machine',
    relatedSlugs: ['bag-stitching', 'advanced-stitching'],
  },
  'bag-stitching': {
    slug: 'bag-stitching',
    title: 'Bag Stitching Process – Safina Bags Factory',
    description:
      'Skilled artisans performing precision stitching at Safina Bags factory. See the craftsmanship behind every seam in our custom backpack manufacturing process.',
    contentUrl: 'https://www.safinabags.com/images/stitching-video1-horizontal.mp4',
    localSrc: '/images/stitching-video1-horizontal.mp4',
    thumbnailUrl: 'https://www.safinabags.com/images/factory-layout-vertical.webp',
    localThumbnail: '/images/factory-layout-vertical.webp',
    uploadDate: '2026-01-15T12:00:00+05:30',
    duration: 'PT30S',
    watchUrl: 'https://www.safinabags.com/videos/bag-stitching',
    breadcrumb: 'Bag Stitching',
    relatedSlugs: ['cutting-machine', 'advanced-stitching'],
  },
  'advanced-stitching': {
    slug: 'advanced-stitching',
    title: 'Advanced Stitching Techniques – Safina Bags Factory',
    description:
      'Close-up of advanced stitching techniques used at Safina Bags factory in Bengaluru for durable, high-quality backpack production.',
    contentUrl: 'https://www.safinabags.com/images/stitching%20video2-horizontal.mp4',
    localSrc: '/images/stitching%20video2-horizontal.mp4',
    thumbnailUrl: 'https://www.safinabags.com/images/quality%20check%20vertical.webp',
    localThumbnail: '/images/quality%20check%20vertical.webp',
    uploadDate: '2026-01-15T12:00:00+05:30',
    duration: 'PT30S',
    watchUrl: 'https://www.safinabags.com/videos/advanced-stitching',
    breadcrumb: 'Advanced Stitching',
    relatedSlugs: ['cutting-machine', 'bag-stitching'],
  },
};

function VideoPlayer({ src, thumbnail, title }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    vid.addEventListener('play', onPlay);
    vid.addEventListener('pause', onPause);
    return () => {
      vid.removeEventListener('play', onPlay);
      vid.removeEventListener('pause', onPause);
    };
  }, []);

  const handleToggle = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden bg-black shadow-2xl"
      style={{ aspectRatio: '16/9' }}
      onClick={handleToggle}
    >
      {/* 
        CRITICAL FOR SEO: The <video> tag is ALWAYS rendered in the DOM.
        Google's crawler needs to see the <video> element in the page source 
        to recognize this as a "watch page". Previously, it was hidden behind 
        a click-to-play button which meant Googlebot never saw the video tag.
      */}
      <video
        ref={videoRef}
        src={src}
        className="w-full h-full object-contain bg-black"
        loop
        playsInline
        preload="metadata"
        poster={thumbnail}
        aria-label={title}
      />
      {/* Play/Pause overlay */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${playing ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}
      >
        <button
          onClick={(e) => { e.stopPropagation(); handleToggle(); }}
          aria-label={playing ? 'Pause video' : 'Play video'}
          className="w-16 h-16 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-200"
        >
          <span className="material-symbols-outlined text-white text-3xl">
            {playing ? 'pause' : 'play_arrow'}
          </span>
        </button>
      </div>
    </div>
  );
}

export default function VideoWatch() {
  const { slug } = useParams();
  const video = VIDEO_DATA[slug];

  if (!video) return <Navigate to="/" replace />;

  const relatedVideos = video.relatedSlugs.map((s) => VIDEO_DATA[s]);

  // VideoObject structured data — rendered on the dedicated watch page only
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.description,
    thumbnailUrl: video.thumbnailUrl,
    contentUrl: video.contentUrl,
    embedUrl: video.watchUrl,
    uploadDate: video.uploadDate,
    duration: video.duration,
    isFamilyFriendly: true,
    publisher: {
      '@type': 'Organization',
      name: 'Safina Bags',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.safinabags.com/images/logo.png',
      },
    },
  };

  // BreadcrumbList structured data — helps Google understand the page hierarchy
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.safinabags.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Factory Tour',
        item: 'https://www.safinabags.com/manufacturing',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: video.breadcrumb,
        item: video.watchUrl,
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{video.title} | Safina Bags</title>
        <meta name="description" content={video.description} />
        <link rel="canonical" href={video.watchUrl} />
        {/* Tell Google this page allows full video preview — critical for video indexing */}
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta property="og:title" content={`${video.title} | Safina Bags`} />
        <meta property="og:description" content={video.description} />
        <meta property="og:url" content={video.watchUrl} />
        <meta property="og:type" content="video.other" />
        <meta property="og:video" content={video.contentUrl} />
        <meta property="og:video:type" content="video/mp4" />
        <meta property="og:image" content={video.thumbnailUrl} />
        <meta name="twitter:card" content="player" />
        <meta name="twitter:title" content={video.title} />
        <meta name="twitter:description" content={video.description} />
        <meta name="twitter:image" content={video.thumbnailUrl} />
        <meta name="twitter:player" content={video.watchUrl} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <div className="min-h-screen bg-surface dark:bg-[#0a0f0c] pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 md:px-8">

          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs font-body text-on-surface-variant dark:text-[#8a9589] mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-primary dark:hover:text-[#c5d5bf] transition-colors">Home</Link>
            <span className="material-symbols-outlined text-sm">chevron_right</span>
            <Link to="/manufacturing#factory-tour" className="hover:text-primary dark:hover:text-[#c5d5bf] transition-colors">Factory Tour</Link>
            <span className="material-symbols-outlined text-sm">chevron_right</span>
            <span className="text-on-surface dark:text-[#f0f5ee]">{video.breadcrumb}</span>
          </nav>

          {/* Title — using h1 is critical for SEO on watch pages */}
          <h1 className="text-3xl md:text-4xl font-headline text-[#1a2a22] dark:text-white mb-3 leading-tight">
            {video.title}
          </h1>
          <p className="text-base font-body text-[#454e47] dark:text-[#8a9589] mb-6 leading-relaxed">
            {video.description}
          </p>

          {/* Video Player — <video> tag is always in the DOM for Googlebot */}
          <VideoPlayer src={video.localSrc} thumbnail={video.localThumbnail} title={video.title} />

          {/* Meta info */}
          <div className="flex items-center gap-6 mt-5 text-xs font-body text-on-surface-variant dark:text-[#8a9589]">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-base">factory</span>
              <span>Safina Bags Factory, Bengaluru</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-base">schedule</span>
              <span>~30 seconds</span>
            </div>
          </div>

          {/* Back link */}
          <div className="mt-8">
            <Link
              to="/manufacturing#factory-tour"
              className="inline-flex items-center gap-2 text-sm font-body font-semibold text-primary dark:text-[#c5d5bf] hover:underline underline-offset-4 transition-colors"
            >
              <span className="material-symbols-outlined text-base">arrow_back</span>
              Back to Factory Tour
            </Link>
          </div>

          {/* Related Videos */}
          {relatedVideos.length > 0 && (
            <div className="mt-14">
              <h2 className="text-xl font-headline text-[#1a2a22] dark:text-white mb-5">More from the Factory</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {relatedVideos.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/videos/${rel.slug}`}
                    className="group block rounded-xl overflow-hidden border border-outline-variant/20 dark:border-white/5 bg-surface-container-low dark:bg-[#111916] hover:shadow-xl transition-shadow duration-200"
                  >
                    <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
                      <img
                        src={rel.localThumbnail}
                        alt={rel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <span className="w-10 h-10 rounded-full bg-white/20 border border-white/30 flex items-center justify-center">
                          <span className="material-symbols-outlined text-white text-xl translate-x-0.5">play_arrow</span>
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-sm font-headline font-semibold text-[#1a2a22] dark:text-white leading-snug group-hover:text-primary dark:group-hover:text-[#c5d5bf] transition-colors">
                        {rel.title}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
