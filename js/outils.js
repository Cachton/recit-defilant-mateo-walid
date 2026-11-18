export function observerUneFois(element, action, marge = "0px", threshold = 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            action(entry.target);
            observer.unobserve(entry.target);
        });
    }, {
        rootMargin: marge,
        threshold
    });

    observer.observe(element);
}
