(function () {
  "use strict";
  var CARDS = window.CARDS, STAGES = window.STAGES, LEVELS = window.LEVELS, TEMPLATES = window.TEMPLATES;
  var CARDS_URL = "rai-cards/";

  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") el.textContent = attrs[k];
      else if (attrs[k] !== null && attrs[k] !== undefined) el.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  function $(id) { return document.getElementById(id); }
  function count(stageId) { return CARDS.filter(function (c) { return c.stage === stageId; }).length; }
  function plural(n, w) { return n + " " + w + (n === 1 ? "" : "s"); }

  // How it works: the five stages in order, then the cross-cutting topics.
  STAGES.forEach(function (s) {
    var link = h("a", { class: "stage", href: CARDS_URL + "#stage-" + s.id, "data-phase": s.id }, [
      h("span", { class: "phase-num", "aria-hidden": "true", text: s.n }),
      h("strong", { text: s.name }),
      h("span", { class: "muted small", text: s.blurb }),
      h("span", { class: "badge", text: plural(count(s.id), "card") })
    ]);
    if (s.crossCutting) $("cross").appendChild(link);
    else $("stages").appendChild(h("li", {}, [link]));
  });

  // Levels
  Object.keys(LEVELS).forEach(function (k) {
    var n = CARDS.filter(function (c) { return c.level === k; }).length;
    $("levels-list").appendChild(h("div", { class: "tile" }, [
      h("span", { class: "badge level", text: k }),
      h("strong", { text: LEVELS[k].name }),
      h("p", { class: "muted small", text: LEVELS[k].blurb }),
      h("span", { class: "muted small", text: plural(n, "card") })
    ]));
  });

  // Templates, with the cards that use each one
  TEMPLATES.forEach(function (t) {
    var users = CARDS.filter(function (c) { return c.templates.indexOf(t.id) !== -1; });
    var title = t.url ? h("a", { href: t.url, target: "_blank", rel: "noopener", text: t.title }) : h("span", { text: t.title });
    var used = h("span", { class: "muted small" }, ["Used in: "]);
    users.forEach(function (c, i) {
      if (i) used.appendChild(document.createTextNode(", "));
      used.appendChild(h("a", { href: CARDS_URL + "#" + c.id, text: c.title }));
    });
    $("tpl-list").appendChild(h("div", { class: "row" }, [
      h("div", {}, [h("strong", {}, [title]), t.url ? null : h("span", { class: "badge muted", text: "link coming" })]),
      users.length ? used : h("span", { class: "muted small", text: "Not linked to a card yet" })
    ]));
  });

  // Further resources
  (window.RESOURCES || []).forEach(function (g) {
    $("res-list").appendChild(h("div", { class: "res-group" }, [
      h("h3", { text: g.group }),
      h("ul", {}, g.items.map(function (r) {
        return h("li", {}, [
          r.url ? h("a", { href: r.url, target: "_blank", rel: "noopener", text: r.title }) : h("strong", { text: r.title }),
          r.note ? h("span", { class: "muted small", text: r.note }) : null
        ]);
      }))
    ]));
  });

  (window.CONTACTS || []).forEach(function (c) {
    $("contact-list").appendChild(h("div", {}, [h("dt", { text: c.topic }), h("dd", { text: c.who })]));
  });
  (window.GLOSSARY || []).forEach(function (g) {
    $("glossary-list").appendChild(h("div", {}, [h("dt", { text: g.term }), h("dd", { text: g.def })]));
  });

  var written = CARDS.filter(function (c) { return c.summary; }).length;
  $("progress").textContent = "Progress: " + written + " of " + CARDS.length + " cards written, " + plural(TEMPLATES.length, "template") + " so far.";
})();
