import ScrollTrigger from 'gsap/ScrollTrigger';

let timer;

// Recalculate every trigger in page order, once things settle
export const queueRefresh = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
        ScrollTrigger.sort((a, b) => {
            if (!a.trigger || !b.trigger || a.trigger === b.trigger) return 0;
            return a.trigger.compareDocumentPosition(b.trigger) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
        });
        ScrollTrigger.refresh();
    }, 200);
};

if (typeof window !== 'undefined') {
    window.addEventListener('load', queueRefresh);
    // Image load events don't bubble, so listen in the capture phase
    document.addEventListener('load', (e) => e.target.tagName === 'IMG' && queueRefresh(), true);
    document.fonts?.ready.then(queueRefresh);
}

// Pin only when the section fits on screen; otherwise animate while it scrolls past
export const pinVars = (section, { start, end }) => {
    const canPin = window.innerWidth >= 768 && section.offsetHeight <= window.innerHeight + 2;

    return canPin
        ? { trigger: section, start, end, scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true }
        : {trigger: section, start, end, scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true };
};
