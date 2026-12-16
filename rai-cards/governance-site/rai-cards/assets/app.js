(function () {
  "use strict";
  var CARDS = window.CARDS, STAGES = window.STAGES, LEVELS = window.LEVELS, TEMPLATES = window.TEMPLATES, ROUTER = window.ROUTER;
  var state = { level: null, q: "", route: null };

  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") el.textContent = attrs[k];
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== null && attrs[k] !== undefined) el.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  var byId = {}; CARDS.forEach(function (c) { byId[c.id] = c; });
  var tplById = {}; TEMPLATES.forEach(function (t) { tplById[t.id] = t; });
  var stageById = {}; STAGES.forEach(function (s) { stageById[s.id] = s; });

  function levelLabel(c) { return c.level ? c.level : "Level TBD"; }
  function tplCount(c) { var n = c.templates.length; return n + (n === 1 ? " template" : " templates"); }

  function matches(c) {
    if (state.route && state.route.ids.indexOf(c.id) === -1) return false;
    if (state.level && c.level !== state.level) return false;
    if (state.q) {
      var tpl = c.templates.map(function (id) { return tplById[id] ? tplById[id].title : ""; }).join(" ");
      var hay = (c.title + " " + c.summary + " " + c.actions.join(" ") + " " + tpl).toLowerCase();
      if (hay.indexOf(state.q.toLowerCase()) === -1) return false;
    }
    return true;
  }

  function renderControls() {
    var routerBox = document.getElementById("router");
    routerBox.innerHTML = "";
    var chips = h("div", { class: "chips" });
    ROUTER.forEach(function (r) {
      chips.appendChild(h("button", { class: "chip router", type: "button", "aria-pressed": String(state.route === r), text: r.label,
        onclick: function () { state.route = state.route === r ? null : r; renderAll(); } }));
    });
    routerBox.appendChild(chips);

    var f = document.getElementById("filters");
    f.innerHTML = "";
    var row = h("div", { class: "filter-row" }, [h("span", { text: "Level" })]);
    Object.keys(LEVELS).forEach(function (k) {
      row.appendChild(h("button", { class: "chip", type: "button", "aria-pressed": String(state.level === k), text: k,
        title: LEVELS[k].blurb, onclick: function () { state.level = state.level === k ? null : k; renderAll(); } }));
    });
    f.appendChild(row);
  }

  function cardEl(c) {
    var draft = !c.summary;
    return h("button", { class: "card" + (draft ? " draft" : ""), type: "button", "data-id": c.id,
      onclick: function () { openCard(c.id, true); } }, [
      h("h3", { text: c.title }),
      h("div", { class: "meta" }, [
        h("span", { class: "badge level" + (c.level ? "" : " tbd"), text: levelLabel(c) }),
        h("span", { class: "badge", text: tplCount(c) }),
        draft ? h("span", { class: "badge muted", text: "Draft" }) : null
      ])
    ]);
  }

  function renderSections() {
    var root = document.getElementById("sections");
    root.innerHTML = "";
    var total = 0;
    STAGES.forEach(function (p) {
      var list = CARDS.filter(function (c) { return c.stage === p.id && matches(c); });
      if (!list.length) return;
      total += list.length;
      var sec = h("section", { class: "phase" + (p.crossCutting ? " cross" : ""), "data-phase": p.id, id: "stage-" + p.id, "aria-labelledby": "ph-" + p.id }, [
        h("div", { class: "phase-head" }, [
          h("span", { class: "phase-num", "aria-hidden": "true", text: p.n }),
          h("h2", { id: "ph-" + p.id, text: p.name }),
          h("span", { class: "badge", text: list.length + (list.length === 1 ? " card" : " cards") })
        ]),
        h("p", { class: "phase-blurb", text: p.blurb })
      ]);
      var g = h("div", { class: "grid" });
      list.forEach(function (c) { g.appendChild(cardEl(c)); });
      sec.appendChild(g);
      root.appendChild(sec);
    });
    if (!total) root.appendChild(h("p", { class: "empty", text: "No cards match these filters." }));

    var line = document.getElementById("status-line");
    line.innerHTML = "";
    line.appendChild(h("span", { text: total + " of " + CARDS.length + " cards shown" }));
    if (state.route) line.appendChild(h("span", { text: "For: " + state.route.label }));
    if (state.route || state.level || state.q) line.appendChild(h("button", { class: "linkbtn", type: "button", text: "Clear all",
      onclick: function () { state = { level: null, q: "", route: null }; document.getElementById("q").value = ""; renderAll(); } }));
  }

  function openCard(id, push) {
    var c = byId[id]; if (!c) return false;
    var dlg = document.getElementById("dlg");
    var st = stageById[c.stage];
    dlg.style.setProperty("--accent", getComputedStyle(document.documentElement).getPropertyValue("--" + c.stage));
    dlg.innerHTML = "";
    dlg.appendChild(h("div", { class: "dlg-head" }, [
      h("button", { class: "dlg-close", type: "button", "aria-label": "Close", text: "✕", onclick: function () { dlg.close(); } }),
      h("h2", { text: c.title }),
      h("div", { class: "chips" }, [
        h("span", { class: "badge level" + (c.level ? "" : " tbd"), text: levelLabel(c),
          title: c.level && LEVELS[c.level] ? LEVELS[c.level].blurb : "Level not decided yet" }),
        h("span", { class: "badge", text: "Stage: " + st.name })
      ])
    ]));

    var body = h("div", { class: "dlg-body" });
    body.appendChild(c.summary ? h("p", { class: "lead", text: c.summary })
      : h("p", { class: "lead muted", text: "This card is still being written." }));

    body.appendChild(h("h3", { text: "Actions" }));
    body.appendChild(c.actions.length
      ? h("ol", {}, c.actions.map(function (t) { return h("li", { text: t }); }))
      : h("p", { class: "muted", text: "To be added." }));

    body.appendChild(h("h3", { text: "Templates" }));
    body.appendChild(c.templates.length
      ? h("ul", { class: "tpl-list" }, c.templates.map(function (tid) {
          var t = tplById[tid] || { title: tid };
          return h("li", {}, [t.url ? h("a", { href: t.url, target: "_blank", rel: "noopener", text: t.title })
            : h("span", {}, [t.title, h("span", { class: "muted", text: " (link coming)" })])]);
        }))
      : h("p", { class: "muted", text: "None yet." }));

    body.appendChild(h("p", { class: "owner" }, [
      "Stage: " + st.name + "  ·  " + (c.level ? LEVELS[c.level].name + ": " + LEVELS[c.level].blurb : "Level not decided yet")
    ]));
    dlg.appendChild(body);
    if (!dlg.open) dlg.showModal();
    if (push) history.replaceState(null, "", "#" + id);
    return true;
  }

  function renderAll() { renderControls(); renderSections(); }

  document.getElementById("q").addEventListener("input", function (e) { state.q = e.target.value.trim(); renderSections(); });
  var dlg = document.getElementById("dlg");
  dlg.addEventListener("close", function () { history.replaceState(null, "", location.pathname + location.search); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  renderAll();
  // #card-id opens a card; #stage-intake scrolls to a stage (used by links from the landing page).
  if (location.hash.length > 1) {
    var key = decodeURIComponent(location.hash.slice(1));
    if (!openCard(key, false)) { var el = document.getElementById(key); if (el) el.scrollIntoView(); }
  }
})();
