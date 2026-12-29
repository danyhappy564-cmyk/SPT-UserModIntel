/* 카드 목록을 그린다. 페이지마다 window.SHOW_DL(다운로드 링크 표시 여부)만 다르다. */
(function () {
  var SHOW_DL = !!window.SHOW_DL;
  var OWNER = "https://github.com/danyhappy564-cmyk/";
  var mods = (window.MODS || []).slice();
  var updates = window.UPDATES || [], deleted = window.DELETED || [];

  var T = {
    ko: {
      kicker: "오리지널 · 변형 · 포팅",
      title: "zzap 모드 변경 기록",
      lede: "제가 만든 오리지널 모드와, 다른 분의 SPT 모드를 SPT 4.1·5.0용으로 옮기거나(포팅) 바꾼(변형) 모드입니다. 모드마다 무엇이 바뀌고 무엇을 강화했는지, 설명서와 게임 안 글자가 한국어·영어 중 무엇인지 날짜 순서대로 정리했습니다.",
      asof: "기준일",
      notice1: "포팅·변형은 비공식판입니다. 문제가 생겨도 원작자분께 문의하지 말아 주세요.",
      notice2: "원작자분이 내려 달라고 하시면 바로 지웁니다. 좋았다면 원작자분 모드 페이지에 응원을 남겨 주세요.",
      sMods: "전체", sEn: "영어 설명서 있음", sKo: "게임 안 한국어 지원", sGame: "게임에서 확인됨",
      legend: "표시 읽는 법",
      lgDocs2: "설명서(README, 디스코드로만 나누는 모드는 디스코드 글)가 한국어·영어 둘 다 있음", lgDocs1: "한국어 설명서 + 원작 영어 설명 그대로(영어판 따로 없음)",
            lgV: "확인 상태 — 설명서에 적힌 기준. 빌드만 확인된 것은 게임에서 이상할 수 있습니다",
      verLbl: "SPT", verAll: "전체", ver5: "5.0판 있음", ver4: "4.1만",
      v5: { yes: "SPT 5.0판", wip: "5.0판 준비 중", map: "5.0 게임에 포함", no: "SPT 4.1만" }, v5Head: "SPT 5.0판",
      lgV5: "SPT 4.1판과 5.0판은 서로 바꿔 쓸 수 없습니다. 쓰는 SPT에 맞는 판을 받아 주세요.",
      sortLbl: "정렬", sortStart: "작업 시작 순", sortLast: "최근 변경 순",
      tabs: { o: "오리지널", v: "변형", p: "포팅", u: "UPDATE", d: "DELETED" },
      tabDesc: { o: "제가 처음부터 만든 모드입니다(아이디어나 일부 기능을 참고한 경우 원작자를 적었습니다).", v: "다른 분의 모드를 바탕으로 원작에 없던 기능을 넣거나 동작을 크게 바꾼 것입니다.", p: "다른 분의 모드를 SPT 4.1과 5.0에서 돌아가게 옮긴 것입니다. 기능은 원작과 거의 같고 버그만 고쳤습니다.", u: "12월 28일 글 뒤에 새 판이 나온 모드입니다. 모두 SPT 5.0판이고, 화살표 왼쪽이 그때 판, 오른쪽이 지금 판입니다.", d: "12월 29일에 목록에서 뺀 모드입니다. 대부분 원작의 공식 SPT 5.0판이 나와서 뺐으니, 앞으로는 모드 사이트 Forge에 있는 공식판을 쓰시면 됩니다." },
      uDisc: "디스코드에서 배포", uGh: "GitHub·디스코드에서 배포", uBack: "목록에 다시 넣음",
      dOurs: "제가 올렸던 판", dOff: "공식 5.0판", dNone: "없음", dRule: "공식판을 넣기 전에 제 판을 먼저 지워 주세요. 둘이 같이 있으면 충돌합니다. 공식판의 숫자가 더 낮은 모드도 있지만, 번호를 따로 매긴 것이라 그대로 바꾸시면 됩니다.", dPaths: "지울 파일과 폴더", dOffLink: "공식판 보기", d4: "SPT 4.1을 쓰시면 전에 받은 4.1판을 그대로 쓰시면 됩니다.",
      side: { c: "게임(클라이언트)", s: "서버", cs: "게임 + 서버", t: "별도 프로그램" },
      docs2: "설명서 한·영", docs1: "설명서 한국어 + 원작 영어",
      lang: { ko: "게임 안: 한국어만", en: "게임 안: 영어만", both: "게임 안: 한국어·영어", multi: "게임 안: 여러 언어", none: "게임 안 글자 없음" },
      lgLang: "게임 안(설정 창·문구)에 쓰인 언어 — 한국어만 / 영어만 / 한국어·영어(게임 언어나 설정을 따라 바뀜) / 여러 언어 / 보이는 글자 없음",
      discord: "디스코드에서만 배포합니다", donate: "후원 (국내 결제)", site: "소개 페이지", maker: "제작자",
      v: { game: "게임에서 확인됨", part: "일부 게임 확인", server: "서버에서 확인(게임 화면 미확인)", build: "빌드만 확인(게임 미확인)", none: "확인 기록 없음" },
      author: "원작자", period: "작업 기간", plus: "강화한 점", plusO: "주요 기능", tl: "날짜별 변경",
      pre: "원본 모드를 먼저 설치한 뒤 이 판을 덮어써야 작동합니다.", preLink: "원본 모드 받기",
      dl: "다운로드 (릴리즈)", dl5: "SPT 5.0판 받기", dl4: "SPT 4.1판 받기", known: "참고", orig: "원작 보기", repo: "저장소",
      empty: "이 조건에 맞는 모드가 없습니다.",
      foot1: "배포하지 않는 모드는 이 목록에 없습니다. 뺀 모드는 DELETED 탭에 있습니다.",
      foot2: "이 페이지는 요청이 있을 때만 갱신합니다. 위 기준일 이후 바뀐 것은 반영돼 있지 않을 수 있습니다.",
      src: "소스"
    },
    en: {
      kicker: "Original · Variant · Port",
      title: "zzap Mods — Change Log",
      lede: "My original mods, plus other people's SPT mods that I moved to SPT 4.1 and 5.0 (ports) or changed (variants). For each: what changed and what was improved, in date order, and which languages its guide and in-game text use.",
      asof: "As of",
      notice1: "Ports and variants are unofficial builds. Please do not contact the original authors about problems.",
      notice2: "Anything is taken down at once if its author asks. If you like a mod, leave kind words on the author's own page.",
      sMods: "in total", sEn: "with an English guide", sKo: "with Korean in game", sGame: "confirmed in game",
      legend: "How to read the tags",
      lgDocs2: "Guide in both Korean and English (README, or the Discord post for Discord-only mods)", lgDocs1: "Korean guide + the original English text (no separate English guide)",
            lgV: "Check status — as written in each guide. Build-only means it may still misbehave in game",
      verLbl: "SPT", verAll: "All", ver5: "Has a 5.0 build", ver4: "4.1 only",
      v5: { yes: "SPT 5.0 build", wip: "5.0 in progress", map: "Part of the 5.0 game", no: "SPT 4.1 only" }, v5Head: "SPT 5.0 build",
      lgV5: "SPT 4.1 and 5.0 builds are not interchangeable. Get the one that matches your SPT.",
      sortLbl: "Sort", sortStart: "By start date", sortLast: "Recently changed",
      tabs: { o: "Original", v: "Variant", p: "Port", u: "UPDATE", d: "DELETED" },
      tabDesc: { o: "Mods I made from scratch (authors are credited where an idea or a feature came from someone else).", v: "Based on someone else's mod, with features the original doesn't have or with clearly changed behaviour.", p: "Someone else's mod moved to run on SPT 4.1 and 5.0. Features match the original; only bugs were fixed.", u: "Mods with a new version since the December 28 post. All are SPT 5.0 builds. Left of the arrow is the version back then, right is the current one.", d: "Mods I took off the list on December 29. Most of them now have an official SPT 5.0 release, so please use the official one on Forge from now on." },
      uDisc: "Shared on Discord", uGh: "On GitHub and Discord", uBack: "Back on the list",
      dOurs: "My build", dOff: "Official 5.0 release", dNone: "None", dRule: "Delete my build before you add the official one. The two conflict when both are installed. Some official versions have a lower number because the two were numbered separately. Switch anyway.", dPaths: "Files and folders to delete", dOffLink: "Official release", d4: "On SPT 4.1, keep using the 4.1 build you already have.",
      side: { c: "Game (client)", s: "Server", cs: "Game + server", t: "Standalone app" },
      docs2: "Guide KO · EN", docs1: "Guide KO + original EN",
      lang: { ko: "In game: Korean only", en: "In game: English only", both: "In game: Korean · English", multi: "In game: several languages", none: "No in-game text" },
      lgLang: "Language of in-game text (settings, messages) — Korean only / English only / Korean · English (follows game or setting) / several / no visible text",
      discord: "Distributed on Discord only", donate: "Donate (Ko-fi)", site: "Project page", maker: "Made by",
      v: { game: "Confirmed in game", part: "Partly confirmed in game", server: "Confirmed on server (game screen unchecked)", build: "Build only (not checked in game)", none: "No check recorded" },
      author: "Original author", period: "Work period", plus: "What we improved", plusO: "Main features", tl: "Changes by date",
      pre: "Install the original mod first, then extract this build over it.", preLink: "Get the original mod",
      dl: "Download (releases)", dl5: "Get the SPT 5.0 build", dl4: "Get the SPT 4.1 build", known: "Notes", orig: "Original", repo: "Repository",
      empty: "No mods match this filter.",
      foot1: "Mods that are not released are left out. Mods I took off the list are in the DELETED tab.",
      foot2: "This page is updated only on request. Changes after the date above may be missing.",
      src: "Source"
    }
  };
  var VCLS = { game: "ok", part: "inf", server: "inf", build: "mid", none: "neu" };
  var LCLS = { ko: "inf", en: "mid", both: "ok", multi: "ok", none: "neu" };

  mods.forEach(function (m) {
    m.last = m.tl.reduce(function (a, t) { return t[0] > a ? t[0] : a; }, m.s);
  });

  var V5CLS = { yes: "ok", wip: "inf", map: "neu", no: "neu" };
  function has5(m) { return m.v5 && m.v5.st === "yes"; }

  var state = { lang: "ko", sort: "start", tab: "o", ver: "all" };
  try {
    var saved = JSON.parse(localStorage.getItem("modlog-view") || "{}");
    if (saved.sort) state.sort = saved.sort;
    if (saved.tab) state.tab = saved.tab;
    if (saved.ver) state.ver = saved.ver;
  } catch (e) {}
  var HASH = { u: "update", d: "deleted" };
  function readHash() {
    var h = location.hash.slice(1).split("-"), hit = false;
    h.forEach(function (x) {
      if (x === "ko" || x === "en") { state.lang = x; hit = true; }
      for (var k in HASH) if (HASH[k] === x) { state.tab = k; hit = true; }
    });
    return hit;
  }
  function writeHash() {
    if (history.replaceState) history.replaceState(null, "", "#" + state.lang + (HASH[state.tab] ? "-" + HASH[state.tab] : ""));
  }
  try { if (localStorage.getItem("modlog-lang") === "en") state.lang = "en"; } catch (e) {}
  readHash();

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "cls") n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function pill(cls, text) { return el("span", { cls: "pill " + cls, text: text }); }

  function card(m, t, L) {
    var v5 = m.v5;
    var tags = el("div", { cls: "tags" }, [
      pill(V5CLS[v5.st], t.v5[v5.st] + (v5.ver ? " " + v5.ver : "")),
      pill("neu", t.side[m.side]),
      m.docsEn ? pill("ok", t.docs2) : pill("mid", t.docs1),
      pill(LCLS[m.lang], t.lang[m.lang]),
      pill(VCLS[m.v], t.v[m.v])
    ]);
    var langNote = m.langNote ? el("p", { cls: "small", text: "* " + m.langNote[L] }) : null;
    var note = m.note ? el("p", { cls: "pre", text: m.note[L] }) : null;
    var meta = el("div", { cls: "meta" }, [
      el("span", { text: (m.kind === "o" ? t.maker : t.author) + ": " + m.a }),
      el("span", {}, [document.createTextNode(t.period + ": "), el("span", { cls: "d", text: m.s + (m.last !== m.s ? " → " + m.last : "") })])
    ]);
    var plus = !m.plus ? null : el("div", { cls: "plus" }, [
      el("h4", { text: m.kind === "o" ? t.plusO : t.plus }),
      el("ul", {}, m.plus[L].map(function (x) { return el("li", { text: x }); }))
    ]);
    var five = v5.st === "yes" ? (v5.items || v5.known) && el("div", { cls: "five" }, [
      el("h4", { text: t.v5Head + " " + v5.ver }),
      v5.items ? el("ul", {}, v5.items[L].map(function (x) { return el("li", { text: x }); })) : null,
      v5.known ? el("p", { cls: "small", text: t.known + ": " + v5.known[L].join(" ") }) : null
    ]) : el("p", { cls: "small", text: v5[L] });
    var pre = null;
    if (m.pre) {
      pre = el("p", { cls: "pre" }, [document.createTextNode(t.pre)]);
      if (SHOW_DL) { pre.appendChild(document.createTextNode(" ")); pre.appendChild(el("a", { href: m.pre, rel: "noopener", target: "_blank", text: t.preLink })); }
    }
    var items = m.tl.slice().sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; });
    var tl = el("details", { cls: "tl" }, [
      el("summary", { text: t.tl + " (" + items.length + ")" }),
      el("ol", {}, items.map(function (x) {
        return el("li", {}, [el("span", { cls: "d", text: x[0] }), el("span", { text: L === "ko" ? x[1] : x[2] })]);
      }))
    ]);
    var links = null;
    if (SHOW_DL) {
      links = el("div", { cls: "links" }, [
        m.site ? el("a", { cls: "btn", href: m.site.main + (L === "en" ? "?lang=en" : "?lang=ko"), rel: "noopener", target: "_blank", text: t.site }) : null,
        v5.dl ? el("a", { cls: "btn primary", href: OWNER + m.repo + "/releases/tag/" + v5.dl, rel: "noopener", target: "_blank", text: t.dl5 }) : null
      ].concat((v5["with"] || []).map(function (x) {
        return el("a", { cls: "btn", href: x.u, rel: "noopener", target: "_blank", text: x[L] });
      }), [
        v5.dl4 ? el("a", { cls: "btn", href: OWNER + m.repo + "/releases/tag/" + v5.dl4, rel: "noopener", target: "_blank", text: t.dl4 }) : null,
        m.dlDiscord || v5.dl ? null : el("a", { cls: "btn primary", href: OWNER + m.repo + "/releases", rel: "noopener", target: "_blank", text: t.dl }),
        m.orig ? el("a", { cls: "btn", href: m.orig, rel: "noopener", target: "_blank", text: t.orig }) : null,
        m.donate ? el("a", { cls: "btn", href: L === "en" ? "https://ko-fi.com/real_feels" : "https://litt.ly/realfeels", rel: "noopener", target: "_blank", text: t.donate }) : null
      ]));
    }
    if (!SHOW_DL && m.site) {
      links = el("div", { cls: "links" }, [el("a", { cls: "btn primary", href: m.site.arca + (L === "en" ? "?lang=en" : "?lang=ko"), rel: "noopener", target: "_blank", text: t.site })]);
    }
    return el("article", { cls: "card" }, [
      el("h3", { text: m.n }), meta, tags, langNote,
      el("p", { cls: "what", text: m.what[L] }), note, five, plus, pre, links, tl
    ]);
  }

  function heading(name, a, b) {
    return el("div", { cls: "uphead" }, [el("h3", { text: name }), el("span", { cls: "vers" }, [el("span", { text: a }), document.createTextNode(" → "), el("b", { text: b })])]);
  }
  function modOf(n) { return mods.filter(function (m) { return m.n === n; })[0]; }
  // GitHub에 그 판이 있는지: 받기 태그가 지금 판과 같은지로 본다
  function onGithub(m, u) { return !!(m.v5.dl && m.v5.dl.replace(/^(rebuild|v)/, "") === u.ver.replace("Rebuild ", "")); }

  function updateCard(u, t, L) {
    var m = modOf(u.n), gh = onGithub(m, u);
    return el("article", { cls: "card" }, [
      heading(u.n, u.from, u.ver),
      el("p", { cls: "what", text: m.what[L] }),
      el("ul", { cls: "chg" }, u[L].map(function (x) { return el("li", { text: x }); })),
      u.note ? el("p", { cls: "note", text: u.note[L] }) : null,
      el("div", { cls: "tags" }, [
        pill("neu", t.tabs[m.kind]),
        pill("neu", gh ? t.uGh : t.uDisc),
        u.back ? pill("inf", t.uBack) : null
      ]),
      SHOW_DL && gh ? el("div", { cls: "links" }, [el("a", { cls: "btn primary", href: OWNER + m.repo + "/releases/tag/" + m.v5.dl, rel: "noopener", target: "_blank", text: t.dl5 })]) : null
    ]);
  }

  function deletedCard(d, t, L) {
    function row(k, v) { return el("div", {}, [el("dt", { text: k }), el("dd", { text: v })]); }
    return el("article", { cls: "card" }, [
      el("h3", { text: d.n }),
      el("p", { cls: "what", text: d.what[L] }),
      el("dl", { cls: "facts" }, [row(t.dOurs, d.ours.split(" ").pop()), row(t.dOff, d.official || t.dNone), row(t.author, d.a)]),
      d.note ? el("p", { cls: "note", text: d.note[L] }) : null,
      d.dl4 ? el("p", { cls: "note", text: t.d4 }) : null,
      el("details", { cls: "tl" }, [
        el("summary", { text: t.dPaths + " (" + d.paths.length + ")" }),
        el("ul", { cls: "paths" }, d.paths.map(function (p) { return el("li", {}, [el("code", { text: p })]); }))
      ]),
      SHOW_DL && d.url ? el("div", { cls: "links" }, [el("a", { cls: "btn primary", href: d.url, rel: "noopener", target: "_blank", text: t.dOffLink })]) : null
    ]);
  }

  function setPressed(sel, val) {
    document.querySelectorAll(sel).forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === val ? "true" : "false"); });
  }

  function render() {
    var L = state.lang, t = T[L];
    document.documentElement.lang = L;
    document.querySelectorAll("[data-t]").forEach(function (n) {
      var k = n.dataset.t;
      if (k === "asof") n.textContent = t.asof + " " + (window.MODS_UPDATED || "");
      else if (t[k] != null) n.textContent = t[k];
    });
    setPressed(".lang button", L);
    setPressed("[data-sort]", state.sort);
    setPressed("[data-ver]", state.ver);
    setPressed("[data-tab]", state.tab);
    document.querySelectorAll("[data-tab]").forEach(function (b) { var k = b.dataset.v; b.textContent = t.tabs[k] + " " + (k === "u" ? updates : k === "d" ? deleted : mods.filter(function (m) { return m.kind === k; })).length; });
    document.getElementById("tabdesc").textContent = t.tabDesc[state.tab];

    document.getElementById("st-mods").textContent = mods.length;
    document.getElementById("st-en").textContent = mods.filter(function (m) { return m.docsEn; }).length + " / " + mods.length;
    document.getElementById("st-ko").textContent = mods.filter(function (m) { return m.lang === "ko" || m.lang === "both" || m.lang === "multi"; }).length;
    document.getElementById("st-game").textContent = mods.filter(function (m) { return m.v === "game"; }).length;

    var box = document.getElementById("list"), special = state.tab === "u" || state.tab === "d";
    box.textContent = "";
    document.querySelector(".controls").hidden = special;
    if (special) {
      if (state.tab === "d") box.appendChild(el("p", { cls: "pre", text: t.dRule }));
      (state.tab === "u" ? updates : deleted).forEach(function (x) { box.appendChild((state.tab === "u" ? updateCard : deletedCard)(x, t, L)); });
      return;
    }

    var list = mods.filter(function (m) { return m.kind === state.tab && (state.ver === "all" || has5(m) === (state.ver === "5")); }).sort(function (a, b) {
      var ka = state.sort === "last" ? b.last : a.s, kb = state.sort === "last" ? a.last : b.s;
      if (ka !== kb) return ka < kb ? -1 : 1;
      return a.n.localeCompare(b.n);
    });
    if (!list.length) box.appendChild(el("p", { cls: "empty", text: t.empty }));
    list.forEach(function (m) { box.appendChild(card(m, t, L)); });
  }

  function save() { try { localStorage.setItem("modlog-view", JSON.stringify({ sort: state.sort, tab: state.tab, ver: state.ver })); } catch (e) {} }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.parentNode.classList.contains("lang")) {
      state.lang = b.dataset.v;
      try { localStorage.setItem("modlog-lang", state.lang); } catch (err) {}
      writeHash();
    } else if (b.hasAttribute("data-sort")) { state.sort = b.dataset.v; save(); }
    else if (b.hasAttribute("data-ver")) { state.ver = b.dataset.v; save(); }
    else if (b.hasAttribute("data-tab")) { state.tab = b.dataset.v; save(); writeHash(); }
    else return;
    render();
  });
  window.addEventListener("hashchange", function () {
    if (readHash()) render();
  });
  render();
})();
