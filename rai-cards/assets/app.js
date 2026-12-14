(function () {
  "use strict";
  var CARDS = window.CARDS, PHASES = window.PHASES, TRACKS = window.TRACKS, TYPES = window.TYPES, STATUSES = window.STATUSES, ROUTER = window.ROUTER;
  var state = { track: null, type: null, status: null, q: "", route: null };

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

  function matches(c) {
    if (state.route && state.route.ids.indexOf(c.id) === -1) return false;
    if (state.track && c.track !== state.track) return false;
    if (state.type && c.type !== state.type) return false;
    if (state.status && c.status !== state.status) return false;
    if (state.q) {
      var hay = (c.title + " " + c.why + " " + c.think.join(" ") + " " + c.do.join(" ")).toLowerCase();
      if (hay.indexOf(state.q.toLowerCase()) === -1) return false;
    }
    return true;
  }

  function chipRow(label, map, key) {
    var row = h("div", { class: "filter-row" }, [h("span", { text: label })]);
    Object.keys(map).forEach(function (k) {
      var b = h("button", { class: "chip", type: "button", "aria-pressed": String(state[key] === k), text: map[k],
        onclick: function () { state[key] = state[key] === k ? null : k; renderAll(); } });
      row.appendChild(b);
    });
    return row;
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
    f.appendChild(chipRow("Track", TRACKS, "track"));
    f.appendChild(chipRow("Type", TYPES, "type"));
    f.appendChild(chipRow("Status", STATUSES, "status"));
  }

  function cardEl(c) {
    var btn = h("button", { class: "card", type: "button", "data-id": c.id, onclick: function () { openCard(c.id, true); } }, [
      h("h3", { text: c.title }),
      h("p", { text: c.why }),
      h("div", { class: "meta" }, [
        h("span", { class: "badge status-" + c.status, text: STATUSES[c.status] }),
        h("span", { class: "badge", text: TYPES[c.type] }),
        h("span", { class: "badge", text: TRACKS[c.track] }),
        h("span", { class: "badge", text: "⏱ " + c.time })
      ])
    ]);
    return btn;
  }

  function renderSections() {
    var root = document.getElementById("sections");
    root.innerHTML = "";
    var total = 0;
    PHASES.forEach(function (p) {
      var list = CARDS.filter(function (c) { return c.phase === p.id && matches(c); });
      if (!list.length) return;
      total += list.length;
      var sec = h("section", { class: "phase", "data-phase": p.id, "aria-labelledby": "ph-" + p.id }, [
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
    var active = state.route || state.track || state.type || state.status || state.q;
    if (active) line.appendChild(h("button", { class: "linkbtn", type: "button", text: "Clear all",
      onclick: function () { state = { track: null, type: null, status: null, q: "", route: null }; document.getElementById("q").value = ""; renderAll(); } }));
  }

  function list(items, ordered) {
    return h(ordered ? "ol" : "ul", {}, items.map(function (t) { return h("li", { text: t }); }));
  }

  function openCard(id, push) {
    var c = byId[id]; if (!c) return;
    var dlg = document.getElementById("dlg");
    var ph = PHASES.filter(function (p) { return p.id === c.phase; })[0];
    dlg.style.setProperty("--accent", getComputedStyle(document.documentElement).getPropertyValue("--" + c.phase));
    dlg.innerHTML = "";
    dlg.appendChild(h("div", { class: "dlg-head" }, [
      h("button", { class: "dlg-close", type: "button", "aria-label": "Close", text: "✕", onclick: function () { dlg.close(); } }),
      h("h2", { text: c.title }),
      h("div", { class: "chips" }, [
        h("span", { class: "badge status-" + c.status, text: STATUSES[c.status] }),
        h("span", { class: "badge", text: TYPES[c.type] }),
        h("span", { class: "badge", text: TRACKS[c.track] }),
        h("span", { class: "badge", text: ph.name }),
        h("span", { class: "badge", text: "⏱ " + c.time })
      ])
    ]));
    var res = h("ul", {}, c.resources.map(function (r) {
      var inner = r.url ? h("a", { href: r.url, target: "_blank", rel: "noopener", text: r.label }) : document.createTextNode(r.label);
      return h("li", {}, [inner, r.note ? " (" + r.note + ")" : ""]);
    }));
    dlg.appendChild(h("div", { class: "dlg-body" }, [
      h("p", { class: "lead", text: c.why }),
      h("h3", { text: "Do this if" }), h("p", { text: c.when }),
      h("h3", { text: "Think about" }), list(c.think),
      h("h3", { text: "Do" }), list(c.do, true),
      h("h3", { text: "Red flags: stop and escalate" }), h("div", { class: "callout" }, [list(c.red)]),
      h("h3", { text: "Done looks like" }), h("p", { text: c.done }),
      h("h3", { text: "Tools & resources" }), res,
      h("p", { class: "owner", text: "Owner: (name or team)  ·  Last reviewed: (date)  ·  Who to ask at your organisation: (from local config)" })
    ]));
    if (!dlg.open) dlg.showModal();
    if (push) history.replaceState(null, "", "#" + id);
  }

  function renderAll() { renderControls(); renderSections(); }

  document.getElementById("q").addEventListener("input", function (e) { state.q = e.target.value.trim(); renderSections(); });
  var dlg = document.getElementById("dlg");
  dlg.addEventListener("close", function () { history.replaceState(null, "", location.pathname + location.search); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  renderAll();
  if (location.hash.length > 1) openCard(location.hash.slice(1), false);
})();
