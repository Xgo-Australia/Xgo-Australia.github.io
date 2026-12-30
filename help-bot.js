/* Xgo Help — on-device keyword help bot. Not a human, no cloud AI, no data leaves the page. */
(function(){
"use strict";
var LINKS={pricing:"pricing.html",games:"games.html",security:"security.html",exchange:"exchange.html",defence:"defence.html",vault:"vault-ai.html",faq:"faq.html",
ig:"https://www.instagram.com/xgo.australia/",fb:"https://www.facebook.com/xgoaustralia",
premium:"https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00",basic:"https://buy.stripe.com/7sY28reHp7jPe2yaFI33W04",
gamesPay:"https://buy.stripe.com/dRm3cv8j17jPgaGbJM33W02",exchangePay:"https://buy.stripe.com/9B614nbvdaw16A69BE33W03"};
var QA=[
{k:["price","pricing","cost","how much","subscribe","subscription","plan","premium","basic"],a:"Pricing: Games & kids games A$4/month each individually (under $5). Exchange demo A$10/month. Security Basic A$10/month demo access. Premium A$20/month full access to all bots. See Pricing page for buttons.",l:[["Pricing",LINKS.pricing],["Premium A$20",LINKS.premium]]},
{k:["game","games","play","chess","ned kelly","city builder","arcade"],a:"Each game is A$4/month individually — not a whole collection for $4. After paying, tell Xgo which game you chose via Instagram using your checkout email. Google Play games are planned A$3 each, not live yet.",l:[["Games",LINKS.games],["Subscribe one game A$4",LINKS.gamesPay]]},
{k:["kid","kids","child","children","learning","school"],a:"Kids games/learning are A$4/month each individually, ages 8–15 with adult supervision, real-life style pictures. Not a school replacement. After paying, tell Xgo which kids game you chose.",l:[["Kids games",LINKS.games],["Subscribe A$4",LINKS.gamesPay]]},
{k:["security","bot","bots","defence","defense","decepticon","soc","firewall","guard","vault"],a:"Portal 3 bots: Decepticon Defence Bot (flagship), AI Security Bot, AI SOC Bot. Basic A$10/month = demo access to AI Security + AI SOC. Premium A$20/month = full access incl. flagship, PC/Mac/Linux/phone package. Defensive/demo limits apply — no real network monitoring or guarantee.",l:[["Security",LINKS.security],["Basic A$10",LINKS.basic],["Premium A$20",LINKS.premium]]},
{k:["exchange","crypto","trade","trading","bitcoin","btc"],a:"Xgo Exchange is a DEMO only: A$10,000 virtual funds, no real money, no real trading. A$10/month. Never send crypto or bank details to anyone claiming otherwise.",l:[["Exchange demo",LINKS.exchange],["Exchange A$10",LINKS.exchangePay]]},
{k:["contract","contracts","smart contract","banking","plasma"],a:"Security contracts are unaudited educational/demo starter code — not legal or financial advice. No real money/production use without independent audit + legal review. Basic A$10 demo / Premium A$20 full access.",l:[["Security contracts",LINKS.security+"#security-contracts"]]},
{k:["delivery","deliver","access","download","after i pay","paid","receipt","activate"],a:"After Stripe payment you get a Stripe receipt. Automatic delivery is not deployed yet, so access is confirmed manually: message @xgo.australia on Instagram with your checkout email (never card/password/secrets) and which package you chose.",l:[["Instagram",LINKS.ig],["Facebook",LINKS.fb]]},
{k:["cancel subscription","cancel my subscription","cancel","refund","stop subscription","unsubscribe"],a:"Cancel anytime via Stripe/your receipt link. Updates/support run to the end of the paid period; a downloaded copy keeps working as downloaded. Cancelling Premium does not auto-start Basic. For refund help, message us with your checkout email.",l:[["Instagram",LINKS.ig],["Pricing",LINKS.pricing]]},
{k:["paypal"],a:"PayPal is still being set up — buttons stay disabled until real PayPal plans exist. Stripe is the live checkout. No fake PayPal links.",l:[["Pricing",LINKS.pricing]]},
{k:["google play","play store","android app"],a:"Google Play developer account Xgo Australia is created; identity verification is pending with Google, so no game is live on Play yet. Planned A$3 each, under $5. No fake Play link until a listing is real.",l:[["Games",LINKS.games]]},
{k:["contact","help","support","human","person","email","message"],a:"I'm an on-device help bot, not a human. For a person, message Instagram @xgo.australia or Facebook Xgo Australia. Never send passwords, card or bank details.",l:[["Instagram",LINKS.ig],["Facebook",LINKS.fb]]},
{k:["password","card","bank","secret","login"],a:"Never type passwords, card, bank or ID details into this chat or send them to us. Xgo will never ask for them. Only pay through the official Stripe buttons on the Pricing page.",l:[["Pricing",LINKS.pricing]]},
{k:["hello","hi","hey","gday","g'day"],a:"G'day! Ask me about pricing, games, kids games, security bots, Exchange demo, delivery or cancelling. I'm an on-device help bot, not a human.",l:[["FAQ",LINKS.faq]]}
];
var COMMANDS={
"/help":{d:"Show all commands",a:"Commands: /help — this menu · /pricing — prices & plans · /games — games A$4 each · /kids — kids games · /security — Portal 3 bots · /exchange — Exchange demo · /delivery — after you pay · /cancel — cancel/refund · /contact — talk to a person · /premium — Premium A$20 full access · Technician: /troubleshoot — fix a problem · /install — install/open · /sound — sound help · /picture — picture not showing · /login — login help · /payment — payment help. Tap a command chip below or type one.",l:[["Pricing",LINKS.pricing],["FAQ",LINKS.faq]]},
"/pricing":{d:"Prices & plans",q:"pricing"},
"/games":{d:"Games A$4 each",q:"games"},
"/kids":{d:"Kids games",q:"kids"},
"/security":{d:"Portal 3 bots",q:"security bots"},
"/exchange":{d:"Exchange demo",q:"exchange"},
"/delivery":{d:"After you pay",q:"delivery"},
"/cancel":{d:"Cancel / refund",q:"cancel"},
"/contact":{d:"Talk to a person",q:"contact"},
"/premium":{d:"Premium A$20",a:"Premium is A$20/month for full access to all Xgo bots incl. flagship Decepticon Defence Bot, PC/Mac/Linux/phone package, updates/support while subscribed. Automatic delivery is not deployed yet — after Stripe payment, message @xgo.australia with your checkout email (never card/password/secrets).",l:[["Premium A$20",LINKS.premium],["Pricing",LINKS.pricing]]},
"/troubleshoot":{d:"Fix a problem",a:"Troubleshoot: 1) Refresh the page and check your internet. 2) Close and reopen the app/page. 3) Try the live webpage link instead of an old saved link. 4) Clear the browser cache for the site if a picture/button looks old. 5) Restart your phone/computer. Still stuck? Message Instagram @xgo.australia or Facebook Xgo Australia with: package name, phone/computer type, what you tapped, and a screenshot — never passwords/card/bank details.",l:[["Instagram",LINKS.ig],["Facebook",LINKS.fb],["FAQ",LINKS.faq]]},
"/install":{d:"Install / open a package",a:"Install/open: web packages open from the live link in your phone/computer browser — no install needed. Downloaded packages: unzip first, then open index.html (phone) or the Windows/Mac/Linux launcher in the package folder; script launchers are not signed installers, so your computer may ask you to confirm opening them. Google Play games are not live yet (identity verification pending). Stuck? Send us the package name + device type.",l:[["Games",LINKS.games],["Security",LINKS.security],["Instagram",LINKS.ig]]},
"/sound":{d:"No sound / sound help",a:"Sound help: turn phone/computer volume up, check silent/mute switch, tap a button in the game/app first (browsers block sound until you tap), try headphones, refresh the page. If one note/button is silent but others work, tell us which package and which button — a screenshot helps.",l:[["Games",LINKS.games],["Instagram",LINKS.ig]]},
"/picture":{d:"Picture not showing",a:"Picture help: refresh the page (old cache is the usual cause), check internet/data, wait a minute after an update, try the live webpage link. Pictures are labelled AI-generated realistic pictures — not photographs. If a picture still shows only text, send us the page link + screenshot and we will fix the file path.",l:[["Webpage FAQ",LINKS.faq],["Instagram",LINKS.ig]]},
"/login":{d:"Login help",a:"Login help: Xgo web packages do not need a password to open. Stripe checkout uses your email for the receipt — use the same checkout email when you message us for access. Never type passwords, card, bank or ID details into this chat or send them to Xgo; we will never ask. Forgot a password for Instagram/Facebook/Google/Stripe? Use that service's own 'forgot password' on its official site/app only.",l:[["Pricing",LINKS.pricing],["Instagram",LINKS.ig],["Facebook",LINKS.fb]]},
"/payment":{d:"Payment help",a:"Payment help: pay only through the official Stripe buttons on the Pricing page — Games/kids A$4/month each, Exchange demo A$10, Security Basic A$10 demo, Premium A$20 full access. PayPal is still being set up (no fake links). After paying you get a Stripe receipt; automatic delivery is not deployed yet, so message @xgo.australia with your checkout email + package chosen for manual confirmation. Payment failed/declined? Check card funds/details in Stripe checkout, or try again later — never send card details to us.",l:[["Pricing",LINKS.pricing],["Premium A$20",LINKS.premium],["Instagram",LINKS.ig]]}
};
function answer(q){
 var raw=String(q||"").trim().toLowerCase();
 if(raw.charAt(0)==="/"){var cmd=raw.split(/\s+/)[0];var c=COMMANDS[cmd];if(c){if(c.a)return c;return answer(c.q);}return {a:"Unknown command "+cmd+". Type /help to see all commands: /pricing /games /kids /security /exchange /delivery /cancel /contact /premium /troubleshoot /install /sound /picture /login /payment.",l:[["FAQ",LINKS.faq]]};}
 q=(" "+String(q||"").toLowerCase()+" ");
 var best=null,score=0;
 QA.forEach(function(item){var s=0;item.k.forEach(function(k){if(q.indexOf(k)>-1)s+=k.length;});if(s>score){score=s;best=item;}});
 if(best)return best;
 return {a:"I don't have that answer yet — I'm a simple on-device help bot, not a human or cloud AI. Try: pricing, games, kids, security bots, exchange, delivery, cancel. Or message a person on Instagram/Facebook.",l:[["Instagram",LINKS.ig],["Facebook",LINKS.fb],["FAQ",LINKS.faq]]};
}
if(typeof module!=="undefined"&&module.exports){module.exports={answer:answer,QA:QA,COMMANDS:COMMANDS};return;}
var css="#xgoHelpBtn{position:fixed;right:16px;bottom:16px;z-index:9999;background:#d4af37;color:#0a1628;border:0;border-radius:999px;padding:14px 18px;font:700 16px system-ui;box-shadow:0 6px 24px rgba(0,0,0,.45);cursor:pointer;min-height:52px;opacity:.45;transition:opacity .25s ease,transform .25s ease;display:flex;align-items:center;gap:8px}"+"#xgoHelpBtn:hover,#xgoHelpBtn:focus-visible,#xgoHelpBtn.active{opacity:1}"+"#xgoHelpBtn svg{width:34px;height:34px;flex:none}"+"#xgoHelpHead{display:flex;align-items:center;gap:10px}#xgoHelpHead svg{width:40px;height:40px;flex:none}"
+"#xgoHelpPanel{position:fixed;right:12px;bottom:80px;z-index:9999;width:min(360px,calc(100vw - 24px));max-height:min(70vh,560px);display:none;flex-direction:column;background:#0d1b33;color:#f5f1e3;border:1px solid #d4af37;border-radius:16px;overflow:hidden;font:16px/1.45 system-ui;box-shadow:0 12px 40px rgba(0,0,0,.55)}"
+"#xgoHelpPanel.open{display:flex}#xgoHelpHead{padding:12px 14px;background:#12264a;font-weight:700}"
+"#xgoHelpHead small{display:block;font-weight:400;opacity:.85}#xgoHelpLog{padding:12px;overflow:auto;flex:1}"
+".xgoMsg{margin:0 0 10px;padding:10px 12px;border-radius:12px;background:#162c52}.xgoMsg.me{background:#d4af37;color:#0a1628;margin-left:32px}"
+".xgoMsg a{color:#ffd95e;font-weight:700}.xgoMsg.me a{color:#0a1628}"
+"#xgoHelpChips{padding:0 12px 8px;display:flex;flex-wrap:wrap;gap:6px}#xgoHelpChips button{background:#162c52;color:#f5f1e3;border:1px solid #d4af37;border-radius:999px;padding:8px 12px;min-height:40px;cursor:pointer}"
+"#xgoHelpForm{display:flex;gap:8px;padding:12px;border-top:1px solid rgba(212,175,55,.4)}#xgoHelpInput{flex:1;min-width:0;padding:12px;border-radius:10px;border:1px solid #d4af37;background:#fff;color:#111;font-size:16px}"
+"#xgoHelpSend{background:#d4af37;color:#0a1628;border:0;border-radius:10px;padding:12px 16px;font-weight:700;min-height:48px;cursor:pointer}"
+"@media (prefers-reduced-motion:reduce){#xgoHelpBtn,#xgoHelpPanel{transition:none}}";
var style=document.createElement("style");style.textContent=css;document.head.appendChild(style);
var HELPER='<svg viewBox="0 0 64 64" role="img" aria-label="Smiling Xgo helper">'+'<circle cx="32" cy="32" r="30" fill="#12264a" stroke="#d4af37" stroke-width="3"/>'+'<rect x="14" y="20" width="36" height="28" rx="12" fill="#f5f1e3"/>'+'<circle cx="24" cy="32" r="3.5" fill="#0a1628"/><circle cx="40" cy="32" r="3.5" fill="#0a1628"/>'+'<path d="M23 40 Q32 48 41 40" fill="none" stroke="#0a1628" stroke-width="3" stroke-linecap="round"/>'+'<circle cx="18" cy="38" r="3" fill="#f2b8c6" opacity=".8"/><circle cx="46" cy="38" r="3" fill="#f2b8c6" opacity=".8"/>'+'<line x1="32" y1="20" x2="32" y2="12" stroke="#d4af37" stroke-width="3" stroke-linecap="round"/>'+'<circle cx="32" cy="10" r="4" fill="#d4af37"/>'+'<text x="32" y="60" text-anchor="middle" font-size="8" font-weight="700" fill="#d4af37">Xgo</text></svg>';
var btn=document.createElement("button");btn.id="xgoHelpBtn";btn.type="button";btn.innerHTML=HELPER+"<span>Xgo Help</span>";btn.setAttribute("aria-haspopup","dialog");btn.setAttribute("aria-expanded","false");
var panel=document.createElement("section");panel.id="xgoHelpPanel";panel.setAttribute("role","dialog");panel.setAttribute("aria-label","Xgo Help chatbot");
panel.innerHTML='<div id="xgoHelpHead">'+HELPER+'<div>Xgo Help<small>On-device help bot — not a human, no cloud AI. Never type passwords/card/bank details.</small></div></div>'
+'<div id="xgoHelpLog" aria-live="polite"></div><div id="xgoHelpChips"></div>'
+'<form id="xgoHelpForm"><input id="xgoHelpInput" type="text" autocomplete="off" placeholder="Type /help or ask about pricing, games, bots…" aria-label="Ask Xgo Help"><button id="xgoHelpSend" type="submit">Ask</button></form>';
document.body.appendChild(btn);document.body.appendChild(panel);
var log=panel.querySelector("#xgoHelpLog"),input=panel.querySelector("#xgoHelpInput");
function add(text,me,links){
 var d=document.createElement("div");d.className="xgoMsg"+(me?" me":"");d.textContent=text;
 if(links&&links.length){var p=document.createElement("p");links.forEach(function(l,i){var a=document.createElement("a");a.href=l[1];a.textContent=l[0];if(/^https?:/.test(l[1])){a.target="_blank";a.rel="noopener";}p.appendChild(a);if(i<links.length-1)p.appendChild(document.createTextNode(" · "));});d.appendChild(p);}
 log.appendChild(d);log.scrollTop=log.scrollHeight;
}
function ask(q){if(!q.trim())return;add(q,true);var r=answer(q);add(r.a,false,r.l);}
Object.keys(COMMANDS).forEach(function(c){
 var b=document.createElement("button");b.type="button";b.textContent=c;b.title=COMMANDS[c].d;b.setAttribute("aria-label",c+" — "+COMMANDS[c].d);b.onclick=function(){ask(c);};panel.querySelector("#xgoHelpChips").appendChild(b);});
panel.querySelector("#xgoHelpForm").addEventListener("submit",function(e){e.preventDefault();ask(input.value);input.value="";input.focus();});
var greeted=false;
btn.onclick=function(){var open=panel.classList.toggle("open");btn.classList.toggle("active",open);btn.setAttribute("aria-expanded",open?"true":"false");
 if(open&&!greeted){greeted=true;add("G'day! I'm Xgo Help, an on-device help bot (not a human). Type /help for commands, or tap a command chip: /pricing /games /kids /security /exchange /delivery /cancel /contact /premium, plus technician /troubleshoot /install /sound /picture /login /payment.",false,[["Instagram",LINKS.ig],["Facebook",LINKS.fb]]);}
 if(open)input.focus();};
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&panel.classList.contains("open")){panel.classList.remove("open");btn.classList.remove("active");btn.focus();}});
})();
