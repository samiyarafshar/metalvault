(function(){
  const defaultTheme = {
    bodyFont: "'Vazirmatn', Tahoma, sans-serif",
    headingFont: "'Vazirmatn', Tahoma, sans-serif",
    bg: "#09090b",
    card: "#131318",
    text: "#f1f1f5",
    muted: "#9b9ba7",
    accent: "#d90429",
    border: "#27272f"
  };

  const fonts = [
    ["وزیرمتن", "'Vazirmatn', Tahoma, sans-serif"],
    ["استعداد", "'Estedad', Tahoma, sans-serif"],
    ["دانا", "'Dana', Tahoma, sans-serif"],
    ["سیستم", "system-ui, sans-serif"],
    ["سریف", "Georgia, serif"]
  ];

  let theme = Object.assign({}, defaultTheme, JSON.parse(localStorage.getItem("mv_theme") || "{}"));

  function applyTheme() {
    const r = document.documentElement.style;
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

  const panel = document.createElement("div");
  panel.id = "mv-theme-panel";
  panel.innerHTML = 
    <style>
      #mv-theme-panel {
        position: fixed; top: 80px; left: 12px; width: 250px;
        background: #17171d; color: #eee; border: 1px solid #333;
        border-radius: 12px; padding: 14px; z-index: 99999;
        font-family: Tahoma, sans-serif; font-size: 13px;
        box-shadow: 0 8px 30px rgba(0,0,0,.5); direction: rtl;
      }
      #mv-theme-panel h3 { margin: 0 0 10px; font-size: 15px; color: #fff; }
      #mv-theme-panel label { display: block; margin: 8px 0 3px; color: #bbb; }
      #mv-theme-panel select, #mv-theme-panel input[type=color] {
        width: 100%; padding: 5px; border-radius: 6px; border: 1px solid #444;
        background: #222; color: #eee;
      }
      #mv-theme-panel .row { display: flex; gap: 8px; align-items: center; }
      #mv-theme-panel .row input { flex: 1; height: 30px; }
      #mv-theme-panel button {
        width: 100%; margin-top: 10px; padding: 8px; border: none;
        border-radius: 6px; cursor: pointer; font-weight: bold;
      }
      #mv-save { background: #d90429; color: #fff; }
      #mv-reset { background: #333; color: #ddd; }
      #mv-toggle {
        position: fixed; top: 80px; left: 12px; z-index: 99998;
        background: #d90429; color: #fff; border: none; border-radius: 8px;
        padding: 8px 12px; cursor: pointer; font-weight: bold;
        display: none;
      }
    </style>
    <h3>🎨 تنظیم ظاهر</h3>
    <label>فونت متن</label>
    <select id="mv-body-font"></select>
    <label>فونت تیترها</label>
    <select id="mv-heading-font"></select>
    <label>پس‌زمینه</label>
    <div class="row"><input type="color" id="mv-bg"><input type="text" id="mv-bg-text"></div>
    <label>کارت‌ها</label>
    <div class="row"><input type="color" id="mv-card"><input type="text" id="mv-card-text"></div>
    <label>رنگ اصلی (اکسنت)</label>
    <div class="row"><input type="color" id="mv-accent"><input type="text" id="mv-accent-text"></div>
    <label>متن اصلی</label>
    <div class="row"><input type="color" id="mv-text"><input type="text" id="mv-text-text"></div>
    <label>متن کم‌رنگ</label>
    <div class="row"><input type="color" id="mv-muted"><input type="text" id="mv-muted-text"></div>
    <button id="mv-save">ذخیره نهایی (کپی CSS)</button>
    <button id="mv-reset">بازگشت به پیش‌فرض</button>
    <button id="mv-close" style="background:#444;color:#ccc;">بستن پنل</button>
  ;
  document.body.appendChild(panel);

  const toggle = document.createElement("button");
  toggle.id = "mv-toggle";
  toggle.textContent = "🎨";
  document.body.appendChild(toggle);
  function fillSelect(sel, current) {
fonts.forEach(([name, val]) => {
      const o = document.createElement("option");
      o.value = val; o.textContent = name;
      if (val === current) o.selected = true;
      sel.appendChild(o);
    });
  }
  const bodySel = panel.querySelector("#mv-body-font");
  const headSel = panel.querySelector("#mv-heading-font");
  fillSelect(bodySel, theme.bodyFont);
  fillSelect(headSel, theme.headingFont);

  function bindColor(pickerId, textId, key) {
    const picker = panel.querySelector(pickerId);
    const text = panel.querySelector(textId);
    picker.value = theme[key];
    text.value = theme[key];
    picker.addEventListener("input", () => {
      theme[key] = picker.value; text.value = picker.value; applyTheme();
    });
    text.addEventListener("change", () => {
      if (/^#[0-9a-fA-F]{6}$/.test(text.value)) {
        theme[key] = text.value; picker.value = text.value; applyTheme();
      }
    });
  }
  bindColor("#mv-bg", "#mv-bg-text", "bg");
  bindColor("#mv-card", "#mv-card-text", "card");
  bindColor("#mv-accent", "#mv-accent-text", "accent");
  bindColor("#mv-text", "#mv-text-text", "text");
  bindColor("#mv-muted", "#mv-muted-text", "muted");

  bodySel.addEventListener("change", () => { theme.bodyFont = bodySel.value; applyTheme(); });
  headSel.addEventListener("change", () => { theme.headingFont = headSel.value; applyTheme(); });

  panel.querySelector("#mv-save").addEventListener("click", () => {
    const css = :root{
  --font-body: ${theme.bodyFont};
  --font-heading: ${theme.headingFont};
  --bg: ${theme.bg};
  --card: ${theme.card};
  --text: ${theme.text};
  --muted: ${theme.muted};
  --accent: ${theme.accent};
  --border: ${theme.border};
};
    navigator.clipboard.writeText(css).then(() => alert("CSS کپی شد! تو فایل style.css جایگزین کن."));
  });

  panel.querySelector("#mv-reset").addEventListener("click", () => {
    theme = Object.assign({}, defaultTheme);
    localStorage.setItem("mv_theme", JSON.stringify(theme));
    location.reload();
  });

  panel.querySelector("#mv-close").addEventListener("click", () => {
    panel.style.display = "none";
    toggle.style.display = "block";
  });
  toggle.addEventListener("click", () => {
    panel.style.display = "block";
    toggle.style.display = "none";
  });
})();
