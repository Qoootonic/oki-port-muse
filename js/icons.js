// oki-port-muse icons: generate a simple SVG data-URL icon when no icon is set.
// Own implementation: pick an emoji + colours from keywords in the app name/description.
(function () {
  var PALETTES = [
    ["#ffd166", "#ef476f"], ["#7ee0a3", "#14655a"], ["#8ecae6", "#023e8a"],
    ["#f9a8d4", "#7c3aed"], ["#fca311", "#14213d"], ["#90be6d", "#264653"]
  ];
  var KEYWORDS = [
    [/画像|写真|イラスト/, "🎨"], [/動画|ビデオ/, "🎬"], [/音楽|音/, "🎵"],
    [/天気/, "🌤️"], [/タイマー|時間/, "⏱️"], [/TODO|やること/, "📝"],
    [/電卓|計算/, "🧮"], [/QR/, "🔳"], [/レシピ|料理/, "🍳"],
    [/カレンダー|予定/, "🗓️"], [/メモ|ノート/, "📒"], [/起動|ランチャー/, "🚀"]
  ];
  function pickEmoji(name, desc) {
    var text = (name || "") + " " + (desc || "");
    for (var i = 0; i < KEYWORDS.length; i++) {
      if (KEYWORDS[i][0].test(text)) return KEYWORDS[i][1];
    }
    return "📱";
  }
  function make(name, desc) {
    var emoji = pickEmoji(name, desc);
    var hash = 0;
    var s = (name || "") + (desc || "");
    for (var i = 0; i < s.length; i++) hash = (hash * 31 + s.charCodeAt(i)) >>> 0;
    var p = PALETTES[hash % PALETTES.length];
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='" + p[0] + "'/><stop offset='1' stop-color='" + p[1] + "'/></linearGradient></defs><rect width='96' height='96' rx='20' fill='url(#g)'/><text x='48' y='62' font-size='44' text-anchor='middle'>" + emoji + "</text></svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  window.OkiPortMuseIcons = { make: make, pickEmoji: pickEmoji };
})();
