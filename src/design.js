// Direct section links can arrive before the lazy-loaded route has mounted.
function followSectionLink() {
  const id = location.hash.slice(1);
  if (!id) return;
  function scrollToSection() {
    const section = document.getElementById(id);
    if (!section || location.hash.slice(1) !== id) return false;
    section.scrollIntoView({ block: "start" });
    return true;
  }
  if (scrollToSection()) return;
  const observer = new MutationObserver(() => {
    if (location.hash.slice(1) !== id || scrollToSection()) observer.disconnect();
  });
  observer.observe(document.getElementById("root"), { childList: true, subtree: true });
  setTimeout(() => observer.disconnect(), 5000);
}
window.addEventListener("hashchange", followSectionLink);
followSectionLink();
