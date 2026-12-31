/* 滚动出现动效：正文块进入视口时淡入并上移。

   只有本脚本成功执行后才会给 html 加上 reveal-ready，
   因此脚本未加载或被禁用时，页面内容始终可见。
   不支持 IntersectionObserver 的旧浏览器直接显示全部内容。 */
(function () {
  var selector = [
    "main > h1",
    "main > h2",
    "main > h3",
    "main > p",
    "main > ul:not(.contact-list)",
    "main > ol:not(.timeline)",
    "main > .hero",
    "main > .card-grid > .card",
    "main > .timeline > .timeline__item",
    "main > .work",
    "main > .lab",
    "main > .table-wrap",
    "main > .contact-list > li"
  ].join(",");

  var targets = Array.prototype.slice.call(document.querySelectorAll(selector));
  if (!targets.length) {
    return;
  }

  var reduce = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    return;
  }

  document.documentElement.classList.add("reveal-ready");
  targets.forEach(function (el) {
    el.classList.add("reveal");
  });

  var pending = targets.slice();
  var observer = null;

  function show(el, delay) {
    el.style.setProperty("--reveal-delay", delay + "ms");
    el.classList.add("is-visible");
  }

  function revealBatch(elements) {
    elements.forEach(function (el, index) {
      show(el, Math.min(index, 5) * 90);
    });
    pending = pending.filter(function (el) {
      return elements.indexOf(el) === -1;
    });
  }

  function revealAll() {
    revealBatch(pending.slice());
    if (observer) {
      observer.disconnect();
    }
  }

  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(function (entries) {
      var entering = [];
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        entering.push(entry.target);
        observer.unobserve(entry.target);
      });
      if (entering.length) {
        revealBatch(entering);
      }
    }, {
      rootMargin: "0px 0px -60px 0px",
      threshold: 0.01
    });
    targets.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealAll();
  }

  window.addEventListener("beforeprint", revealAll);
})();
