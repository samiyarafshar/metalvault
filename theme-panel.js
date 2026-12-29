(function(){
  var defaultTheme = {
    bodyFont: "'Vazirmatn', Tahoma, sans-serif",
    headingFont: "'Vazirmatn', Tahoma, sans-serif",
    bg: "#09090b",
    card: "#131318",
    text: "#f1f1f5",
    muted: "#9b9ba7",
    accent: "#d90429",
    border: "#27272f"
  };

  var fonts = [
    ["وزیرمتن", "'Vazirmatn', Tahoma, sans-serif"],
    ["استعداد", "'Estedad', Tahoma, sans-serif"],
    ["دانا", "'Dana', Tahoma, sans-serif"],
    ["سیستم", "system-ui, sans-serif"],
    ["سریف", "Georgia, serif"]
  ];

  var saved = {};
  try { saved = JSON.parse(localStorage.getItem("mv_theme") || "{}"); } catch(e){}
  var theme = Object.assign({}, defaultTheme, saved);

  function applyTheme() {
    var r = document.documentElement.style;
    r.setProperty("--font-body", theme.bodyFont);
    r.setProperty("--font-heading", theme.headingFont);
    r.setProperty("--bg", theme.bg);
    r.setProperty("--card", theme.card);
    r.setProperty("--text", theme.text);
    r.setProperty("--muted", theme.muted);
    r.setProperty("--accent", theme.accent);
    r.setProperty("--border", theme.border);
    localStorage.setItem("mv_theme", JSON.stringify(theme));
  }
  applyTheme();

  var panel = document.createElement("div");
  panel.id = "mv-theme-panel";
  panel.style.cssText = "position:fixed;top:80px;left:12px;width:250px;background:#17171d;color:#eee;border:1px solid #333;border-radius:12px;padding:14px;z-index:99999;font-family:Tahoma,sans-serif;font-size:13px;box-shadow:0 8px 30px rgba(0,0,0,.5);direction:rtl;";

  var title = document.createElement("h3");
  title.textContent = "تنظیم ظاهر";
  title.style.cssText = "margin:0 0 10px;font-size:15px;color:#fff;";
  panel.appendChild(title);

  function addLabel(text) {
    var l = document.createElement("label");
    l.textContent = text;
    l.style.cssText = "display:block;margin:8px 0 3px;color:#bbb;";
    panel.appendChild(l);
  }

  function addFontSelect(key) {
    var s = document.createElement("select");
    s.style.cssText = "width:100%;padding:5px;border-radius:6px;border:1px solid #444;background:#222;color:#eee;";
    fonts.forEach(function(f){
      var o = document.createElement("option");
      o.value = f[1]; o.textContent = f[0];
      if (f[1] === theme[key]) o.selected = true;
      s.appendChild(o);
    });
    s.addEventListener("change", function(){ theme[key] = s.value; applyTheme(); });
    panel.appendChild(s);
  }

  function addColor(key) {
    var input = document.createElement("input");
    input.type = "color";
    input.value = theme[key];
    input.style.cssText = "width:100%;height:30px;margin-top:4px;border-radius:6px;border:1px solid #444;background:#222;";
    input.addEventListener("input", function(){ theme[key] = input.value; applyTheme(); });
    panel.appendChild(input);
  }

  addLabel("فونت متن"); addFontSelect("bodyFont");
  addLabel("فونت تیترها"); addFontSelect("headingFont");
  addLabel("پس‌زمینه"); addColor("bg");
  addLabel("کارت‌ها"); addColor("card");
  addLabel("رنگ اصلی"); addColor("accent");
  addLabel("متن اصلی"); addColor("text");
  addLabel("متن کم‌رنگ"); addColor("muted");

  var saveBtn = document.createElement("button");
  saveBtn.textContent = "ذخیره نهایی (کپی CSS)";
  saveBtn.style.cssText = "width:100%;margin-top:10px;padding:8px;border:none;border-radius:6px;cursor:pointer;font-weight:bold;background:#d90429;color:#fff;";
  saveBtn.addEventListener("click", function(){
    var css = ":root{--font-body:"+theme.bodyFont+";--font-heading:"+theme.headingFont+";--bg:"+theme.bg+";--card:"+theme.card+";--text:"+theme.text+";--muted:"+theme.muted+";--accent:"+theme.accent+";--border:"+theme.border+";}";
    if (navigator.clipboard) navigator.clipboard.writeText(css).then(function(){ alert("CSS کپی شد! تو style.css جایگزین کن."); });
    else alert(css);
  });
  panel.appendChild(saveBtn);
  var resetBtn = document.createElement("button");
  resetBtn.textContent = "بازگشت به پیش‌فرض";
  resetBtn.style.cssText = "width:100%;margin-top:8px;padding:8px;border:none;border-radius:6px;cursor:pointer;background:#333;color:#ddd;";
  resetBtn.addEventListener("click", function(){
    localStorage.removeItem("mv_theme");
    location.reload();
  });
  panel.appendChild(resetBtn);

  var closeBtn = document.createElement("button");
  closeBtn.textContent = "بستن پنل";
  closeBtn.style.cssText = "width:100%;margin-top:8px;padding:8px;border:none;border-radius:6px;cursor:pointer;background:#444;color:#ccc;";
  closeBtn.addEventListener("click", function(){
    panel.style.display = "none";
    toggle.style.display = "block";
  });
  panel.appendChild(closeBtn);

  document.body.appendChild(panel);

  var toggle = document.createElement("button");
  toggle.textContent = "🎨";
  toggle.style.cssText = "position:fixed;top:80px;left:12px;z-index:99998;background:#d90429;color:#fff;border:none;border-radius:8px;padding:8px 12px;cursor:pointer;font-weight:bold;display:none;";
  toggle.addEventListener("click", function(){
    panel.style.display = "block";
    toggle.style.display = "none";
  });
  document.body.appendChild(toggle);
})();
