(function () {
  "use strict";
  var D = window.PORTFOLIO;
  var $ = function (id) { return document.getElementById(id); };

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") node.className = attrs[k];
      else if (k === "text") node.textContent = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  /* ---------- 태그 색상 규칙 ---------- */
  var TYPE_COLOR = { "인하우스": "red", "에이전시": "yellow" };
  var POS_COLOR = { "퍼포먼스 마케터": "blue", "바이럴 마케터": "purple", "FD 보조": "gray" };
  function tag(text, color) { return el("span", { "class": "tag tag--" + color, text: text }); }
  function tags(list, colorOf, limit) {
    var wrap = el("div", { "class": "tags" });
    var shown = limit ? list.slice(0, limit) : list;
    function pick(t) {
      if (typeof colorOf === "function") return colorOf(t);
      if (typeof colorOf === "object") return colorOf[t] || "gray";
      return colorOf;
    }
    shown.forEach(function (t) { wrap.appendChild(tag(t, pick(t))); });
    if (limit && list.length > limit) wrap.appendChild(tag("+" + (list.length - limit), "gray"));
    return wrap;
  }

  /* ---------- 프로필 / 요약 / 연락처 ---------- */
  var P = D.profile;
  document.title = P.name + " | " + P.role + " 포트폴리오";
  $("photo").src = P.photo;
  $("role").textContent = P.role.toUpperCase() === P.role ? P.role : P.role;
  $("name").textContent = P.name;
  $("headline").textContent = D.headline;
  D.summary.forEach(function (s) { $("summary").appendChild(el("li", { text: s })); });

  function fillContact(ul) {
    var tel = P.phone.replace(/[^0-9+]/g, "");
    ul.appendChild(el("li", {}, [el("a", { href: "mailto:" + P.email, text: P.email })]));
    ul.appendChild(el("li", {}, [el("a", { href: "tel:" + tel, text: P.phone })]));
  }
  fillContact($("contact"));
  fillContact($("contact2"));

  /* ---------- 핵심 성과 ---------- */
  D.metrics.forEach(function (m) {
    $("metrics").appendChild(el("div", { "class": "metric" }, [
      el("p", { "class": "metric__value", text: m.value }),
      el("p", { "class": "metric__label", text: m.label }),
      el("p", { "class": "metric__note", text: m.note })
    ]));
  });

  /* ---------- 경력 목록 / 보드 ---------- */
  var state = { view: "list", type: "", star: false };
  var detail = $("detail");

  function visibleCareers() {
    return D.careers.filter(function (c) {
      return (!state.type || c.type === state.type) && (!state.star || c.star);
    });
  }
  function nameNode(c, cls) {
    var n = el("span", { "class": cls, text: c.name });
    if (c.star) n.appendChild(el("i", { text: "◆", "aria-label": "능력 향상 폭이 컸던 경험" }));
    return n;
  }

  function renderRows() {
    var box = $("rows");
    box.textContent = "";
    visibleCareers().forEach(function (c) {
      var name = nameNode(c, "row__name");
      name.appendChild(el("span", { "class": "row__period", text: c.period }));
      var row = el("button", { "class": "row", type: "button", "data-id": c.id }, [
        name,
        tags([c.type], TYPE_COLOR),
        tags(c.positions, POS_COLOR),
        el("span", { "class": "row__months", text: String(c.months) }),
        c.media.length ? tags(c.media, "blue", 4) : el("span", { "class": "legend", text: "-" }),
        c.tasks.length ? tags(c.tasks, "green", 3) : el("span", { "class": "legend", text: "-" })
      ]);
      box.appendChild(row);
    });
  }

  function renderBoard() {
    var board = $("board");
    board.textContent = "";
    ["인하우스", "에이전시"].forEach(function (type) {
      var items = visibleCareers().filter(function (c) { return c.type === type; });
      if (!items.length) return;
      var col = el("div", { "class": "board__col" }, [
        el("h3", {}, [tag(type, TYPE_COLOR[type]), el("span", { text: String(items.length) })])
      ]);
      items.forEach(function (c) {
        col.appendChild(el("button", { "class": "card", type: "button", "data-id": c.id }, [
          nameNode(c, "card__name"),
          el("p", { "class": "card__meta", text: c.period + " · " + c.months + "개월" }),
          tags(c.positions, POS_COLOR)
        ]));
      });
      board.appendChild(col);
    });
  }

  function render() {
    renderRows();
    renderBoard();
    $("careerWrap").classList.toggle("is-board", state.view === "board");
  }

  $("toolbar").addEventListener("click", function (e) {
    var b = e.target.closest("button.pill");
    if (!b) return;
    if (b.hasAttribute("data-view")) {
      state.view = b.getAttribute("data-view");
      [].forEach.call($("toolbar").querySelectorAll("[data-view]"), function (x) {
        x.setAttribute("aria-pressed", String(x === b));
      });
    } else if (b.hasAttribute("data-type")) {
      state.type = b.getAttribute("data-type");
      [].forEach.call($("toolbar").querySelectorAll("[data-type]"), function (x) {
        x.setAttribute("aria-pressed", String(x === b));
      });
    } else if (b.hasAttribute("data-star")) {
      state.star = !state.star;
      b.setAttribute("aria-pressed", String(state.star));
    }
    render();
  });

  /* ---------- 상세 창 ---------- */
  function prop(dl, label, node) {
    dl.appendChild(el("dt", { text: label }));
    dl.appendChild(el("dd", {}, [node]));
  }

  function openDetail(id) {
    var c = D.careers.filter(function (x) { return x.id === id; })[0];
    if (!c) return;
    var body = $("detailBody");
    body.textContent = "";

    var title = el("h2", { "class": "detail__title", id: "detailTitle", text: c.name });
    if (c.star) title.appendChild(el("i", { text: "◆" }));
    body.appendChild(title);

    var dl = el("dl", { "class": "props" });
    prop(dl, "근무", el("span", { text: c.period + " (" + c.months + "개월)" }));
    prop(dl, "형태", tags([c.type], TYPE_COLOR));
    prop(dl, "포지션", tags(c.positions, POS_COLOR));
    if (c.media.length) prop(dl, "매체 운영", tags(c.media, "blue"));
    if (c.tasks.length) prop(dl, "주 업무", tags(c.tasks, "green"));
    if (c.tools.length) prop(dl, "업무툴", tags(c.tools, "gray"));
    if (c.extra.length) prop(dl, "부가업무", tags(c.extra, "orange"));
    body.appendChild(dl);

    body.appendChild(el("p", { "class": "detail__intro", text: c.intro }));

    if (c.highlights.length) {
      var ul = el("ul");
      c.highlights.forEach(function (h) { ul.appendChild(el("li", { text: h })); });
      body.appendChild(el("div", { "class": "hl" }, [ul]));
    }

    c.details.forEach(function (sec) {
      var list = el("ul");
      sec.items.forEach(function (i) { list.appendChild(el("li", { text: i })); });
      body.appendChild(el("section", { "class": "detail__sec" }, [el("h4", { text: sec.title }), list]));
    });

    var foot = el("div", { "class": "detail__foot" });
    if (c.worksLabel) {
      var go = el("button", { "class": "btn", type: "button", text: "관련 작업물 보기 (" + c.worksLabel + ")" });
      go.addEventListener("click", function () {
        detail.close();
        $("works").scrollIntoView();
      });
      foot.appendChild(go);
    }
    var cls = el("button", { "class": "btn btn--ghost", type: "button", text: "닫기" });
    cls.addEventListener("click", function () { detail.close(); });
    foot.appendChild(cls);
    body.appendChild(foot);

    detail.showModal();
    detail.scrollTop = 0;
  }

  $("careerWrap").addEventListener("click", function (e) {
    var b = e.target.closest("[data-id]");
    if (b) openDetail(b.getAttribute("data-id"));
  });
  $("detailClose").addEventListener("click", function () { detail.close(); });
  function closeOnBackdrop(dlg) {
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  }
  closeOnBackdrop(detail);

  /* ---------- 작업물 ---------- */
  var W = D.works;
  $("worksheetNote").textContent = W.worksheetNote;
  var viewer = $("viewer");
  closeOnBackdrop(viewer);
  $("viewerClose").addEventListener("click", function () { viewer.close(); });

  W.worksheets.forEach(function (s) {
    var img = el("img", { src: s.src, alt: s.title + ": " + s.caption, loading: "lazy" });
    var btn = el("button", { "class": "shot", type: "button", "aria-label": s.title + " 크게 보기" }, [
      el("div", { "class": "shot__img" }, [img]),
      el("figcaption", {}, [el("strong", { text: s.title }), el("span", { text: s.caption })])
    ]);
    btn.addEventListener("click", function () {
      $("viewerTitle").textContent = s.title;
      var big = $("viewerImg");
      big.src = s.src;
      big.alt = s.title + ": " + s.caption;
      viewer.showModal();
    });
    $("gallery").appendChild(btn);
  });

  $("landing").appendChild(el("div", {}, [
    el("p", { "class": "linkcard__title", text: W.landing.title }),
    el("p", { "class": "linkcard__desc", text: W.landing.desc })
  ]));
  $("landing").appendChild(el("a", {
    "class": "btn", href: W.landing.url, target: "_blank", rel: "noopener noreferrer", text: "원본 페이지 열기"
  }));

  $("videoNote").textContent = W.videoNote;
  W.videos.forEach(function (v) {
    var frame = el("div", { "class": "video__frame" }, [
      el("iframe", {
        src: "https://www.youtube-nocookie.com/embed/" + v.id,
        title: v.title, loading: "lazy", allowfullscreen: "",
        allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
        referrerpolicy: "strict-origin-when-cross-origin"
      })
    ]);
    $("videos").appendChild(el("figure", { "class": "video video--" + v.kind }, [
      frame,
      el("figcaption", {}, [
        el("span", { text: v.title + " " }),
        el("a", { href: v.url, target: "_blank", rel: "noopener noreferrer", text: "유튜브에서 보기" })
      ])
    ]));
  });

  $("blog").appendChild(el("div", {}, [
    el("p", { "class": "linkcard__title", text: W.blog.title }),
    el("p", { "class": "linkcard__desc", text: W.blog.url ? "네이버 블로그에서 작성글을 볼 수 있습니다." : W.blog.desc })
  ]));
  if (W.blog.url) {
    $("blog").appendChild(el("a", {
      "class": "btn", href: W.blog.url, target: "_blank", rel: "noopener noreferrer", text: "블로그 열기"
    }));
  }

  render();
})();
