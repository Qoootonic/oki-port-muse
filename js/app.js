// oki-port-muse — launcher logic (own implementation).
// Loads ./apps.json over HTTP (not file://), renders cards, search, sort,
// favorites + hide stored under the oki-port-muse: prefix so it never
// clashes with the Claude oki-port's localStorage keys.
(function () {
  var PREFIX = "oki-port-muse:";
  var FAV_KEY = PREFIX + "favorites";
  var HIDDEN_KEY = PREFIX + "hidden";
  var apps = [];
  var state = { q: "", sort: "recommended", showHidden: false };

  function loadSet(key) {
    try { return new Set(JSON.parse(localStorage.getItem(key) || "[]")); }
    catch (e) { return new Set(); }
  }
  function saveSet(key, set) {
    try { localStorage.setItem(key, JSON.stringify(Array.from(set))); } catch (e) {}
  }
  var favorites = loadSet(FAV_KEY);
  var hidden = loadSet(HIDDEN_KEY);

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function iconFor(app) {
    if (app.icon && app.icon.length <= 4) return app.icon;
    if (app.icon) return app.icon;
    if (window.OkiPortMuseIcons) return window.OkiPortMuseIcons.pickEmoji(app.name, app.description);
    return "📱";
  }
  function card(app) {
    var a = el("a", "card" + (app.muse_made ? " muse" : ""));
    a.href = app.url; a.target = "_blank"; a.rel = "noopener";
    var icon = el("div", "icon", iconFor(app)); a.appendChild(icon);
    a.appendChild(el("h3", null, app.name));
    if (app.description) a.appendChild(el("p", null, app.description));
    var badges = el("p");
    if (app.muse_made) badges.appendChild(el("span", "badge muse", "Muse製"));
    badges.appendChild(el("span", "badge " + (app.public ? "pub" : "priv"), app.public ? "公開" : "非公開"));
    if (app.category) badges.appendChild(el("span", "badge", app.category));
    if (app.port) badges.appendChild(el("span", "badge", "ポート " + app.port));
    a.appendChild(badges);
    a.appendChild(el("p", "url", app.url));
    var actions = el("div", "actions");
    var fav = el("button", null, favorites.has(app.id) ? "★ お気に入り" : "☆ お気に入り");
    fav.setAttribute("aria-pressed", favorites.has(app.id) ? "true" : "false");
    fav.addEventListener("click", function (ev) {
      ev.preventDefault(); ev.stopPropagation();
      if (favorites.has(app.id)) favorites.delete(app.id); else favorites.add(app.id);
      saveSet(FAV_KEY, favorites); render();
    });
    var hide = el("button", null, hidden.has(app.id) ? "👁 表示する" : "👁 非表示");
    hide.addEventListener("click", function (ev) {
      ev.preventDefault(); ev.stopPropagation();
      if (hidden.has(app.id)) hidden.delete(app.id); else hidden.add(app.id);
      saveSet(HIDDEN_KEY, hidden); render();
    });
    actions.appendChild(fav); actions.appendChild(hide);
    a.appendChild(actions);
    if (!app.server) return a;
    // サーバーが要るアプリ：止まっていれば、起動してから開く。状態の行はリンクの外に置く
    a.addEventListener("click", function (ev) {
      if (OkiPanel.needsStart(app)) { ev.preventDefault(); OkiPanel.openWhenReady(app, ctx); }
    });
    var box = el("div", "cardbox");
    box.appendChild(a);
    box.appendChild(serverLine(app));
    return box;
  }
  var OkiServer = window.OkiServer, OkiPanel = window.OkiPanel;
  var toastTimer;
  function toast(t) {
    var e = document.getElementById("toast");
    e.textContent = t; e.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { e.classList.remove("show"); }, 2200);
  }
  var ctx = { toast: toast };
  // サーバーの状態（ランプ＋文字）と、起動・停止ボタン
  function serverLine(app) {
    var v = OkiServer.view(app.server);
    var line = el("div", "svline");
    line.setAttribute("role", "group");
    line.setAttribute("aria-label", app.name + "のサーバーの状態");
    var lamp = el("span", "lamp " + v.tone);
    lamp.setAttribute("aria-hidden", "true");
    line.appendChild(lamp);
    line.appendChild(el("span", "svtext", v.text));
    if (v.queue) line.appendChild(el("span", "queue", "順番待ち" + (v.queue > 1 ? "（" + v.queue + "番目）" : "")));
    if (v.canControl) {
      var stopped = v.state === "stopped";
      var b = el("button", "svbtn " + (stopped ? "svstart" : "svstop"), stopped ? "起動" : "停止");
      b.type = "button";
      b.setAttribute("aria-label", app.name + (stopped ? "を起動する" : "を停止する"));
      b.addEventListener("click", function () {
        if (stopped) { b.disabled = true; OkiPanel.startApp(app, ctx); }
        else OkiPanel.stopApp(app, ctx);
      });
      line.appendChild(b);
    }
    return line;
  }
  function visible(list) {
    var q = state.q.trim().toLowerCase();
    return list.filter(function (app) {
      if (hidden.has(app.id) && !state.showHidden) return false;
      if (!q) return true;
      return (app.name + " " + (app.description || "") + " " + app.url).toLowerCase().indexOf(q) !== -1;
    });
  }
  function sorted(list) {
    var out = list.slice();
    if (state.sort === "name") out.sort(function (a, b) { return a.name.localeCompare(b.name, "ja"); });
    else if (state.sort === "newest") out.sort(function (a, b) { return (b.id || "").localeCompare(a.id || ""); });
    else {
      // recommended: Muse-made first, then recommended, then favorites, then name
      out.sort(function (a, b) {
        var score = function (x) { return (x.muse_made ? 4 : 0) + (x.recommended ? 2 : 0) + (favorites.has(x.id) ? 1 : 0); };
        return score(b) - score(a) || a.name.localeCompare(b.name, "ja");
      });
    }
    return out;
  }
  function render() {
    var museList = document.getElementById("museList");
    var list = document.getElementById("list");
    museList.innerHTML = ""; list.innerHTML = "";
    var museApps = sorted(visible(apps.filter(function (a) { return a.muse_made; })));
    var otherApps = sorted(visible(apps.filter(function (a) { return !a.muse_made; })));
    museApps.forEach(function (a) { museList.appendChild(card(a)); });
    otherApps.forEach(function (a) { list.appendChild(card(a)); });
    document.getElementById("museSection").hidden = museApps.length === 0;
    if (museApps.length === 0 && otherApps.length === 0) {
      list.appendChild(el("p", null, "条件に合うアプリがありません。検索を変えるか、「非表示にしたアプリも表示」にチェックしてください。"));
    }
  }
  function showError(msg) {
    var e = document.getElementById("err");
    e.hidden = false; e.textContent = msg;
  }
  document.getElementById("q").addEventListener("input", function (ev) { state.q = ev.target.value; render(); });
  document.getElementById("sort").addEventListener("change", function (ev) { state.sort = ev.target.value; render(); });
  document.getElementById("showHidden").addEventListener("change", function (ev) { state.showHidden = ev.target.checked; render(); });

  document.getElementById("settings").addEventListener("click", function () { OkiPanel.openSettings(ctx); });

  fetch("./apps.json", { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error("apps.json を読めませんでした (" + r.status + ")"); return r.json(); })
    .then(function (data) {
      apps = data.apps || data || [];
      render();
      OkiServer.init(render);
    })
    .catch(function (err) {
      showError("アプリ一覧を読めませんでした: " + err.message + " — file:// で直接開かず、HTTP（起動.bat）で開いてください。");
    });
})();
