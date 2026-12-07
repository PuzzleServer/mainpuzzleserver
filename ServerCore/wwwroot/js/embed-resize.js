window.addEventListener("message", (e) => {
    if (e.source === window.parent) {
        e.source.postMessage({ width: document.body.scrollWidth, height: document.body.scrollHeight }, e.origin);
    }
});