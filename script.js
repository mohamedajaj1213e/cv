const nodes = document.querySelectorAll(".fade-up");

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  nodes.forEach((node) => node.classList.add("show"));
} else if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  nodes.forEach((node, index) => {
    node.style.transitionDelay = `${Math.min(index, 6) * 60}ms`;
    observer.observe(node);
  });
} else {
  nodes.forEach((node) => node.classList.add("show"));
}

document.getElementById("printCv")?.addEventListener("click", () => {
  window.print();
});
