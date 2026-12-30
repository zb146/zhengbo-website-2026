/* 滚动出现动效：正文块进入视口时淡入并上移。

   只有本脚本成功执行后才会给 html 加上 reveal-ready，
   因此脚本未加载或被禁用时，页面内容始终可见。

   兜底：2 秒后把剩余元素全部显示，保证滚动很快跳过某一段、
   或截图工具直接抓整页时，页面不会被截成空白。 */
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

  function show(el, delay) {
    el.style.transitionDelay = delay + "ms";
    el.classList.add("is-visible");
  }

  function revealInView() {
    var limit = window.innerHeight * 0.92;
    var shown = 0;
    pending = pending.filter(function (el) {
      if (el.getBoundingClientRect().top > limit) {
        return true;
      }
      show(el, Math.min(shown, 5) * 90);
      shown += 1;
      return false;
    });
    return pending.length === 0;
  }

  function revealAll() {
    pending.forEach(function (el, i) {
      show(el, Math.min(i, 5) * 60);
    });
    pending = [];
  }

  function onScroll() {
    if (revealInView()) {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    }
  }

  revealInView();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* 兜底：无论是否滚动过，2 秒后把剩余元素全部显示。
     滚动很快跳过某一段、或截图工具直接抓整页时，都不会留下空白。 */
  window.setTimeout(revealAll, 2000);

  window.addEventListener("beforeprint", revealAll);
})();
