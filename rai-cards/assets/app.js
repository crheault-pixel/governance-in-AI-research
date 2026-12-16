(function () {
  "use strict";
  var SECTIONS = window.SECTIONS, CARDS = window.CARDS;

  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") el.textContent = attrs[k];
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] != null) el.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function plural(n, w) { return n + " " + w + (n === 1 ? "" : "s"); }
  var sectionById = {}; SECTIONS.forEach(function (s) { sectionById[s.id] = s; });

  function tierTag(c) {
    return c.tiers.length ? h("span", { class: "tag tier", text: c.tiers.join(" · ") })
                          : h("span", { class: "tag tier none", text: "Tier TBD" });
  }

  function cardEl(c, i) {
    var id = slug(c.title), s = sectionById[c.section];
    var nTpl = c.templates || c.resources.length;
    var bodyId = "body-" + id;

    var body = h("div", { class: "card-body", id: bodyId, hidden: "" }, [
      h("p", { class: "desc" + (c.description ? "" : " empty"), text: c.description || "Description coming soon." }),
      h("div", {}, [
        h("h4", { text: "Actions" }),
        c.actions.length ? h("ol", {}, c.actions.map(function (a) { return h("li", { text: a }); }))
                         : h("p", { class: "empty", text: "To be added." })
      ]),
      h("div", {}, [
        h("h4", { text: "Templates & resources" }),
        c.resources.length ? h("ul", { class: "res" }, c.resources.map(function (r) {
            return h("li", {}, [ r.url ? h("a", { href: r.url, target: "_blank", rel: "noopener", text: r.title })
                                       : h("span", {}, [r.title, h("span", { class: "soon", text: " (link coming)" })]) ]);
          }))
          : h("p", { class: "empty", text: nTpl ? plural(nTpl, "template") + " to be linked." : "To be added." }),
        h("h4", { text: "Level" }),
        c.tiers.length ? h("p", {}, [tierTag(c)]) : h("p", { class: "empty", text: "To be decided." })
      ])
    ]);

    var face = h("button", { class: "card-face", type: "button", "aria-haspopup": "dialog" }, [
      h("h3", { text: c.title }),
      h("div", { class: "meta" }, [
        tierTag(c),
        h("span", { class: "tag section", text: s.name }),
        h("span", { class: "tag tpl", text: plural(nTpl, "template") }),
        h("span", { class: "chev", "aria-hidden": "true", text: "↗" })
      ])
    ]);

    var card = h("article", { class: "card", id: id, "data-s": c.section }, [face, body]);
    face.addEventListener("click", function () { openOverlay(card); });
    return card;
  }

  // Opens a card on top of the page. Copies the card's title, tags and hidden details into the overlay.
  var overlay = document.getElementById("overlay");
  function openOverlay(card) {
    var details = card.querySelector(".card-body").cloneNode(true);
    details.hidden = false;
    details.removeAttribute("id");
    overlay.setAttribute("data-s", card.getAttribute("data-s"));
    overlay.innerHTML = "";
    overlay.appendChild(h("button", { class: "close", type: "button", "aria-label": "Close", text: "✕",
      onclick: function () { overlay.close(); } }));
    overlay.appendChild(card.querySelector("h3").cloneNode(true));
    overlay.appendChild(card.querySelector(".meta").cloneNode(true));
    overlay.appendChild(details);
    overlay.showModal();
    history.replaceState(null, "", "#" + card.id);
  }
  overlay.addEventListener("close", function () { history.replaceState(null, "", location.pathname); });
  overlay.addEventListener("click", function (e) { if (e.target === overlay) overlay.close(); }); // click outside closes

  // Legend at the top
  var legend = document.getElementById("legend");
  SECTIONS.forEach(function (s) {
    legend.appendChild(h("a", { href: "#sec-" + s.id, "data-s": s.id }, [h("span", { class: "num", text: s.n }), s.name]));
  });

  // Sections
  var root = document.getElementById("sections");
  var dividerAdded = false;
  SECTIONS.forEach(function (s) {
    if (s.overarching && !dividerAdded) {
      root.appendChild(h("p", { class: "divider", text: "Overarching: applies at every stage" }));
      dividerAdded = true;
    }
    var cards = CARDS.filter(function (c) { return c.section === s.id; });
    var grid = h("div", { class: "grid" }, cards.map(cardEl));
    root.appendChild(h("section", { class: "sec", id: "sec-" + s.id, "data-s": s.id, "aria-labelledby": "h-" + s.id }, [
      h("div", { class: "sec-head" }, [
        h("span", { class: "num", "aria-hidden": "true", text: s.n }),
        h("h2", { id: "h-" + s.id, text: s.name }),
        h("span", { class: "count", text: plural(cards.length, "card") })
      ]),
      grid
    ]));
  });

  // Open a card from a link like #risk-screening
  if (location.hash.length > 1) {
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target && target.classList.contains("card")) openOverlay(target);
  }
})();

