const VERIFY_PATH = "/googledce03eea489fe4b2.html";
const VERIFY_TEXT = "google-site-verification: googledce03eea489fe4b2.html";

const PAGE = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#090909">
<meta name="description" content="ساخت هوشمند تنظیمات سنس و HUD فری فایر و فری فایر مکس">
<title>FREE STYLE SENS | تنظیمات فری فایر</title>
<style>
:root{--bg:#080808;--panel:#121212;--panel2:#191919;--red:#ff2438;--red2:#b90019;--txt:#f7f7f7;--muted:#a5a5a5;--line:#292929}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 50% -15%,#4b0711 0,transparent 42%),var(--bg);color:var(--txt);font-family:Tahoma,Arial,sans-serif;min-height:100vh}
header{padding:22px 16px 10px;text-align:center}.logo{font-weight:900;font-size:clamp(25px,6vw,39px);letter-spacing:1px}.logo span{color:var(--red);text-shadow:0 0 18px #ff243866}.sub{color:var(--muted);font-size:13px;margin-top:8px}
.top{display:flex;justify-content:center;gap:8px;margin:12px auto 0}.top button,.lang{border:1px solid #3a2024;background:#171012;color:#fff;border-radius:20px;padding:8px 13px;font-weight:bold;cursor:pointer}
main{width:min(720px,92%);margin:18px auto 35px}.card{background:linear-gradient(145deg,#171717,#0f0f0f);border:1px solid var(--line);border-radius:18px;padding:18px;margin:14px 0;box-shadow:0 12px 35px #0008}
h2{font-size:18px;margin:0 0 15px}h2:before{content:"";display:inline-block;width:5px;height:18px;background:var(--red);border-radius:5px;margin-left:9px;vertical-align:-3px}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.field{display:flex;flex-direction:column;gap:7px}.field.full{grid-column:1/-1}label{font-size:13px;color:#ddd}input,select{width:100%;background:#090909;color:white;border:1px solid #383838;border-radius:11px;padding:13px;font:inherit;outline:none}input:focus,select:focus{border-color:var(--red);box-shadow:0 0 0 2px #ff243822}
.primary{width:100%;border:0;border-radius:13px;padding:15px;margin-top:16px;background:linear-gradient(100deg,#ff2438,#b90019);color:white;font-size:16px;font-weight:900;cursor:pointer;box-shadow:0 7px 22px #ff243833;transition:.15s}.primary:active{transform:scale(.985)}.secondary{background:#242424;color:#fff;border:1px solid #444;border-radius:10px;padding:11px 14px;cursor:pointer;font-weight:bold}
.result{display:none}.result.show{display:block}.stats{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.stat{background:#090909;border:1px solid #303030;border-radius:12px;padding:13px;text-align:center}.stat small{display:block;color:var(--muted);font-size:12px;margin-bottom:8px}.stat strong{font-size:24px;color:var(--red)}
.setting-list{display:grid;grid-template-columns:repeat(2,1fr);gap:9px;margin-top:12px}.setting{background:#0b0b0b;border:1px solid #2a2a2a;border-radius:10px;padding:12px;display:flex;justify-content:space-between;gap:8px}.setting b{color:#fff}.setting span{color:var(--red);font-weight:bold;font-variant-numeric:tabular-nums}
.note{color:var(--muted);font-size:12px;line-height:1.9;margin-top:13px}.actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:14px}footer{text-align:center;color:#888;font-size:12px;padding:20px}footer b{color:var(--red)}a{color:#ff6674;text-decoration:none}
@media(max-width:480px){.grid,.setting-list{grid-template-columns:1fr}.card{padding:15px}.stats{grid-template-columns:1fr 1fr}}
</style>
</head>
<body>
<header>
 <div class="logo">FREE STYLE <span>SENS</span></div>
 <div class="sub" data-fa="تنظیمات پیشنهادی سنس و HUD برای فری فایر" data-en="Smart sensitivity and HUD suggestions for Free Fire">تنظیمات پیشنهادی سنس و HUD برای فری فایر</div>
 <div class="top"><button class="lang" id="langBtn" type="button">English</button></div>
</header>
<main>
 <section class="card">
  <h2 data-fa="مشخصات بازیکن" data-en="Player details">مشخصات بازیکن</h2>
  <div class="grid">
   <div class="field"><label data-fa="بازی" data-en="Game">بازی</label><select id="game"><option>Free Fire</option><option>Free Fire MAX</option></select></div>
   <div class="field"><label data-fa="مدل گوشی" data-en="Phone model">مدل گوشی</label><input id="phone" placeholder="مثلاً Samsung A17"></div>
   <div class="field"><label data-fa="رم گوشی" data-en="Phone RAM">رم گوشی</label><select id="ram"><option value="2">2 GB</option><option value="3">3 GB</option><option value="4" selected>4 GB</option><option value="6">6 GB</option><option value="8">8 GB</option><option value="12">12 GB یا بیشتر</option></select></div>
   <div class="field"><label data-fa="چند انگشتی بازی می‌کنی؟" data-en="Fingers">چند انگشتی بازی می‌کنی؟</label><select id="fingers"><option value="2">۲ انگشت</option><option value="3">۳ انگشت</option><option value="4" selected>۴ انگشت</option><option value="5">۵ انگشت</option></select></div>
   <div class="field"><label data-fa="سبک بازی" data-en="Play style">سبک بازی</label><select id="style"><option value="rush">راش / تهاجمی</option><option value="balanced" selected>ترکیبی</option><option value="safe">آرام / دفاعی</option></select></div>
   <div class="field"><label data-fa="میزان کشیدن دکمه تیر" data-en="Fire button drag">میزان کشیدن دکمه تیر</label><select id="drag"><option value="short">کم</option><option value="medium" selected>متوسط</option><option value="long">زیاد</option></select></div>
  </div>
  <button class="primary" id="make" data-fa="ساخت تنظیمات" data-en="Generate settings">ساخت تنظیمات</button>
 </section>
 <section class="card result" id="result" aria-live="polite">
  <h2 data-fa="تنظیمات پیشنهادی تو" data-en="Your suggested settings">تنظیمات پیشنهادی تو</h2>
  <div class="stats">
   <div class="stat"><small data-fa="سنس عمومی" data-en="General">سنس عمومی</small><strong id="general">--</strong></div>
   <div class="stat"><small data-fa="نقطه قرمز" data-en="Red Dot">نقطه قرمز</small><strong id="red">--</strong></div>
  </div>
  <div class="setting-list" id="settings"></div>
  <p class="note" id="hud"></p>
  <p class="note" data-fa="این اعداد نقطه شروع پیشنهادی هستند؛ با توجه به سرعت گوشی، FPS و عادت دستت ممکن است لازم باشد چند واحد تغییرشان بدهی." data-en="These are suggested starting values. Fine-tune them based on device performance, FPS and your hand movement.">این اعداد نقطه شروع پیشنهادی هستند؛ با توجه به سرعت گوشی، FPS و عادت دستت ممکن است لازم باشد چند واحد تغییرشان بدهی.</p>
  <div class="actions"><button class="secondary" id="copy" data-fa="کپی تنظیمات" data-en="Copy settings">کپی تنظیمات</button><button class="secondary" id="save" data-fa="ذخیره به‌صورت عکس" data-en="Save as image">ذخیره به‌صورت عکس</button></div>
 </section>
 <section class="card">
  <h2 data-fa="راهنما" data-en="Guide">راهنما</h2>
  <p class="note" data-fa="این ابزار برای Free Fire و Free Fire MAX طراحی شده و رایگان است. برای نتیجه بهتر، بعد از اعمال سنس، چند دقیقه در Training تمرین کن و در صورت نیاز سنس را ۲ تا ۳ واحد تغییر بده." data-en="This free tool is made for Free Fire and Free Fire MAX. After applying the settings, practice in Training and adjust sensitivity by 2–3 points if needed.">این ابزار برای Free Fire و Free Fire MAX طراحی شده و رایگان است. برای نتیجه بهتر، بعد از اعمال سنس، چند دقیقه در Training تمرین کن و در صورت نیاز سنس را ۲ تا ۳ واحد تغییر بده.</p>
  <p class="note">پشتیبانی تلگرام: <a href="https://t.me/Senssuport" target="_blank" rel="noopener">@Senssuport</a></p>
 </section>
</main>
<footer>Created by <b>PURYA</b></footer>
<script>
let english=false, lastText="";
const $=id=>document.getElementById(id);
$("langBtn").addEventListener("click",()=>{
 english=!english;document.documentElement.lang=english?"en":"fa";document.documentElement.dir=english?"ltr":"rtl";
 document.querySelectorAll("[data-fa]").forEach(el=>el.textContent=english?el.dataset.en:el.dataset.fa);
 $("langBtn").textContent=english?"فارسی":"English";
});
$("make").addEventListener("click",()=>{
 const ram=Number($("ram").value), fingers=Number($("fingers").value), style=$("style").value, drag=$("drag").value;
 let base=ram<=3?88:ram<=4?92:96;
 if(style==="rush")base+=3;if(style==="safe")base-=3;
 if(drag==="long")base+=4;if(drag==="short")base-=3;
 const general=Math.max(75,Math.min(100,base));
 const red=Math.max(70,Math.min(100,general-(drag==="long"?2:drag==="short"?-2:4)));
 const values=[
  ["General",general],["Red Dot",red],["2x Scope",Math.max(65,red-7)],
  ["4x Scope",Math.max(55,red-15)],["Sniper Scope",Math.max(35,red-28)],["Free Look",Math.min(100,general+2)]
 ];
 $("general").textContent=general;$("red").textContent=red;
 $("settings").innerHTML=values.map(([k,v])=>`<div class="setting"><b>${k}</b><span>${v}</span></div>`).join("");
 const hudFa=`HUD پیشنهادی: ${fingers} انگشتی؛ دکمه تیر را در سمت راست و در محدوده‌ای قرار بده که انگشتت راحت به آن برسد. اندازه شروع دکمه تیر: ${fingers>=4?48:55}٪.`;
 const hudEn=`Suggested HUD: ${fingers}-finger layout. Place the fire button on the right where your thumb/finger reaches comfortably. Starting fire-button size: ${fingers>=4?48:55}%.`;
 $("hud").textContent=english?hudEn:hudFa;
 lastText=`${$("game").value} | ${$("phone").value||"Phone not specified"}\\nGeneral: ${general}\\nRed Dot: ${red}\\n2x Scope: ${Math.max(65,red-7)}\\n4x Scope: ${Math.max(55,red-15)}\\nSniper Scope: ${Math.max(35,red-28)}\\nFree Look: ${Math.min(100,general+2)}\\n${english?hudEn:hudFa}`;
 $("result").classList.add("show");$("result").scrollIntoView({behavior:"smooth",block:"start"});
});
$("copy").addEventListener("click",async()=>{if(!lastText)return;try{await navigator.clipboard.writeText(lastText);$("copy").textContent=english?"Copied!":"کپی شد!";}catch(e){prompt(english?"Copy settings:":"تنظیمات را کپی کن:",lastText);}});
$("save").addEventListener("click",()=>{
 if(!lastText)return;
 const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");canvas.width=900;canvas.height=760;
 ctx.fillStyle="#090909";ctx.fillRect(0,0,900,760);ctx.fillStyle="#ff2438";ctx.font="bold 46px Arial";ctx.textAlign="center";ctx.fillText("FREE STYLE SENS",450,85);
 ctx.fillStyle="#fff";ctx.font="bold 30px Arial";ctx.fillText(english?"YOUR SETTINGS":"تنظیمات پیشنهادی",450,145);
 ctx.font="26px Arial";let lines=lastText.split("\\n");lines.forEach((line,i)=>{ctx.fillStyle=i===0?"#ff6674":"#f5f5f5";ctx.fillText(line,450,220+i*58);});
 ctx.fillStyle="#ff2438";ctx.font="bold 23px Arial";ctx.fillText("Created by PURYA",450,710);
 const a=document.createElement("a");a.download="FREE-STYLE-SENS.png";a.href=canvas.toDataURL("image/png");a.click();
});
</script>
</body></html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/sitemap.xml") {
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://im.dn-purya.workers.dev/</loc>
  </url>
</urlset>`;
      return new Response(sitemap, {
        headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" }
      });
    }
    if (url.pathname === "/robots.txt") {
      return new Response("User-agent: *\\nAllow: /\\nSitemap: https://im.dn-purya.workers.dev/sitemap.xml\\n", {
        headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" }
      });
    }
    if (url.pathname === VERIFY_PATH) {
      return new Response(VERIFY_TEXT, {
        headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" }
      });
    }
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(PAGE, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store",
          "x-content-type-options": "nosniff"
        }
      });
    }
    return new Response("Not found", { status: 404 });
  }
};
