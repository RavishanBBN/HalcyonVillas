import{q as A}from"./qrcode.CWKHzRGU.js";import{c as S,r as g}from"./supabase.2K8Pz5Yp.js";const L=document.querySelector("[data-mc]"),M=document.querySelector("[data-mc-sheets]"),w=document.querySelector("[data-mc-hint]"),_=L.dataset.bird??"",c=e=>String(e??"").replace(/[&<>"']/g,a=>`&#${a.charCodeAt(0)};`),$=e=>e.charAt(0).toUpperCase()+e.slice(1),u=["one","two","three","four","five","six","seven","eight"],C=new URLSearchParams(location.hash.slice(1)),b=(C.get("k")??"").toLowerCase(),p=(C.get("n")??"").slice(0,60),j=/^[0-9a-f]{16}$/.test(b)?new URL(`../stay/?room=${b}`,location.href).href:new URL("../stay/",location.href).href,q=(()=>{const e=A(0,"M");return e.addData(j),e.make(),e.createSvgTag({cellSize:4,margin:0,scalable:!0})})(),P=e=>{const a=[10,190],i=[70+e*6,70],o=[190,18],l=t=>[0,1].map(s=>(1-t)**2*a[s]+2*(1-t)*t*i[s]+t*t*o[s]),r=t=>{const s=[0,1].map(d=>2*(1-t)*(i[d]-a[d])+2*t*(o[d]-i[d])),h=Math.hypot(s[0],s[1]);return s.map(d=>d/h)};let n=`M${a} Q${i} ${o}`;for(let t=.12;t<.98;t+=.034){const[s,h]=l(t),[d,k]=r(t),f=70*Math.sin(Math.PI*Math.min(1,t*1.15))*(1-t*.35)+6;for(const v of[1,-1]){const y=-k*v,F=d*v;n+=` M${s.toFixed(1)},${h.toFixed(1)} Q${(s+(y*.55+d*.15)*f).toFixed(1)},${(h+(F*.55+k*.15)*f).toFixed(1)} ${(s+(y*.78+d*.62)*f).toFixed(1)},${(h+(F*.78+k*.62)*f).toFixed(1)}`}}return`<path d="${n}" stroke-width="0.9"/>`},Z=["tl","tr","bl","br"].map((e,a)=>`<svg class="leaf leaf--${e}" viewBox="0 0 200 200" aria-hidden="true">${P(a)}</svg>`).join(""),x=`<header class="mc-head"><img src="${c(_)}" alt="" /><p class="mc-word">Halcyon Rest</p>
    <p class="mc-since"><span>Since</span> <b>2018</b></p><p class="mc-place">Hikkaduwa · Sri Lanka</p>${p?`<p class="mc-room">${c(p)}</p>`:""}</header>`,E=e=>`<div class="mc__sheet"><section class="sheet">${Z}<div class="sheet__frame"></div>${e}</section></div>`,D={breakfast:`<svg class="mc-illus" viewBox="0 0 240 110" aria-hidden="true">
  <g fill="none" stroke="#12343B" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M28 101 C70 84 170 84 214 101 C170 108 70 108 28 101 Z" fill="#CFE8D9" stroke="#2E9C8F"/>
    <path d="M34 101 C80 95 165 95 208 101" stroke="#2E9C8F" stroke-width=".9"/>
    <path d="M60 97 l-6 -7 M80 95 l-5 -8 M100 94 l-3 -8 M150 94 l3 -8 M172 95 l5 -8 M190 97 l6 -7" stroke="#2E9C8F" stroke-width=".7"/>
    <ellipse cx="104" cy="96" rx="44" ry="5" fill="#FFFFFF"/>
    <path d="M70 66 Q74 95 104 95 Q134 95 138 66" fill="#F3DDBA"/>
    <path d="M70 66 C74 60 134 60 138 66 C134 72 74 72 70 66 Z" fill="#FBEBD3"/>
    <path d="M70 66 q3 -3 6 0 q3 -3 6 0 q3 -3 6 0 q3 -3 6 0 q3 -3 6 0 q3 -3 6 0 q3 -3 6 0 q3 -3 6 0 q3 -3 6 0 q3 -3 6 0 q3 -3 6 0 q3 -3 6 0" stroke-width=".8" opacity=".55"/>
    <ellipse cx="104" cy="70" rx="17" ry="4.6" fill="#FFFFFF" stroke-width="1"/>
    <circle cx="104" cy="69.6" r="4.2" fill="#F2A93B" stroke="#D27F1C" stroke-width=".9"/>
    <path d="M78 82 q5 4 10 2 M118 84 q6 1 11 -3" stroke-width=".8" opacity=".5"/>
    <ellipse cx="176" cy="99" rx="23" ry="3.6" fill="#FFFFFF"/>
    <path d="M160 76 h32 v9 a16 13 0 0 1 -32 0 z" fill="#FFFFFF"/>
    <path d="M192 80 c8 0 8 11 -1 11" />
    <ellipse cx="176" cy="76" rx="16" ry="2.6" fill="#C98A4B" stroke-width="1"/>
    <path d="M169 70 c-4 -5 4 -8 0 -13 M177 69 c-4 -6 5 -9 0 -15 M185 70 c-4 -5 4 -8 0 -13" stroke="#12343B" stroke-width="1" opacity=".55"/>
    <path d="M36 96 C38 82 46 70 58 62" stroke="#2E9C8F"/>
    <path d="M44 84 c-8 -3 -10 -9 -8 -13 c6 2 9 7 8 13 Z M49 76 c-7 -5 -7 -11 -4 -14 c5 3 7 9 4 14 Z M48 80 c7 -4 13 -2 15 1 c-5 4 -11 3 -15 -1 Z M54 70 c6 -5 12 -4 14 -2 c-4 5 -10 5 -14 2 Z" fill="#A9D8C9" stroke="#2E9C8F" stroke-width=".9"/>
  </g>
</svg>`,kitchen:`<svg class="mc-illus" viewBox="0 0 240 110" aria-hidden="true">
  <g fill="none" stroke="#12343B" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M22 102 C70 86 170 86 218 102 C170 109 70 109 22 102 Z" fill="#CFE8D9" stroke="#2E9C8F"/>
    <path d="M30 102 C80 96 160 96 210 102" stroke="#2E9C8F" stroke-width=".9"/>
    <ellipse cx="62" cy="98" rx="26" ry="4.5" fill="#FFFFFF"/>
    <path d="M38 88 a24 9 0 0 0 48 0" fill="#FFFFFF"/>
    <path d="M40 88 C42 74 54 68 62 68 C70 68 82 74 84 88 Z" fill="#FFF8EC"/>
    <path d="M50 80 q2 -2 4 0 M58 75 q2 -2 4 0 M66 79 q2 -2 4 0 M74 83 q2 -2 4 0 M56 84 q2 -2 4 0" stroke-width=".8" opacity=".5"/>
    <path d="M100 68 C96 76 96 92 108 98 L148 98 C160 92 160 76 156 68 Z" fill="#D98A5B"/>
    <path d="M98 66 C98 61 158 61 158 66 C158 71 98 71 98 66 Z" fill="#C86F42"/>
    <path d="M101 66 C104 63 152 63 155 66 C152 69 104 69 101 66 Z" fill="#E9A93B" stroke-width=".9"/>
    <path d="M104 80 C120 84 136 84 152 80" stroke="#FFF1DE" stroke-width="1" opacity=".8"/>
    <path d="M118 60 c-4 -5 4 -8 0 -13 M128 59 c-4 -6 5 -9 0 -15 M138 60 c-4 -5 4 -8 0 -13" stroke-width="1" opacity=".55"/>
    <path d="M138 64 L170 40" stroke="#8A5A3A" stroke-width="1.6"/>
    <circle cx="190" cy="80" r="17" fill="#F0B33C" stroke="#C98A1C"/>
    <path d="M177 72 C181 66 199 66 203 72 C199 76 181 76 177 72 Z" fill="#FFF8E8" stroke="#C98A1C"/>
    <path d="M186 71 L198 44" stroke="#E5643F" stroke-width="2"/>
    <path d="M198 44 l3 -1" stroke="#E5643F" stroke-width="2"/>
  </g>
</svg>`},B=(e,a="breakfast")=>`<div class="mc-arch"><div class="mc-arch__ring"></div><div class="mc-arch__img"></div>${D[a]}<h1 class="mc-title">${e}</h1></div>`;function H(e){const a=[],i=[],o=l=>{const r=l.replace(/^\s*\d+\s*[.)]\s*/,"").trim(),n=r.match(/^(.*?)(?:\s*:\s*|\s+[—–-]\s+)(.*)$/),t=(n?n[1]:r).trim(),s=t.match(/^(.*?)\s*\(([^)]+)\)\s*(.*)$/);return{name:s?`${s[1]} ${s[3]}`.trim():t,inner:s?s[2]:"",rest:n?n[2].trim():""}};for(const[l,r]of Object.entries(e??{}))for(const n of r??[]){const t=o(n);if(/western|english|continental/i.test(l)){const s=(t.rest||t.inner).split(/\s*,\s*|\s+or\s+/i).map(h=>h.trim()).filter(Boolean).map($);s.length&&!/^build your plate$/i.test(t.name)&&i.push({name:t.name,options:s})}else a.push({name:t.name,local:t.inner,with:$(t.rest)})}return{lankan:a,western:i}}function z(e){let{lankan:a,western:i}=e.breakfast;!a.length&&!i.length&&({lankan:a,western:i}=H(e.breakfast.lines??{}));const o=e.breakfast.extras.length?e.breakfast.extras:(e.breakfast.note??"").split(/\s*[·•|,]\s*/).filter(Boolean),l=a.length?`<div class="mc-panel"><p class="mc-eb">A taste of the island</p><h2>Sri Lankan</h2><p class="mc-how">Choose one</p><div class="mc-orn"><i></i><b></b><i></i></div>
      <div class="mc-list">${a.map((t,s)=>`<div class="mc-dish"><span class="mc-n">${u[s]??s+1}</span><h3>${c(t.name)}${t.local||t.veg||t.spicy?`<span class="mc-local">${[t.local??"",t.veg?"vegetarian":"",t.spicy?"spicy":""].filter(Boolean).map(c).join(" · ")}</span>`:""}</h3>
        ${t.with?`<p>${c(t.with)}</p>`:""}</div>`).join("")}</div></div>`:"",r=i.length?`<div class="mc-panel"><p class="mc-eb">A classic start</p><h2>Western</h2><p class="mc-how">Build your plate in ${u[i.length-1]??i.length} steps</p><div class="mc-orn"><i></i><b></b><i></i></div>
      <div class="mc-list">${i.map((t,s)=>`<div class="mc-step"><h3><i>${u[s]??s+1}</i>${c(t.name)}</h3><div class="mc-opts">${t.options.map(h=>`<span>${c(h)}</span>`).join("")}</div></div>`).join("")}</div></div>`:"",n=l&&r;return E(`${x}${B("Breakfast")}
      <p class="mc-lede">${n?'<span class="hand">Sri Lankan or Western?</span>':""}Choose <b>one plate each morning</b>, made fresh in our kitchen.</p>
      <section class="mc-choice${n?"":" mc-choice--one"}">${l}${n?'<div class="mc-or" aria-hidden="true"><span>or</span></div>':""}${r}</section>
      <section class="mc-foot">
        ${o.length?`<div class="mc-every"><small>With every breakfast</small><ul>${o.map(t=>`<li>${c(t)}</li>`).join("")}</ul></div>`:"<div></div>"}
        <div class="mc-scan"><div class="mc-qr">${q}</div><p><b>Order by 9 pm the evening before</b><span>Scan to choose each plate on your stay page, or simply tell us.</span></p></div>
      </section>`)}function R(e){const a=e.kitchen.dishes??[];if(!a.length)return"";const i=new Map;for(const n of a){const t=n.category?.trim()||"More";i.set(t,[...i.get(t)??[],n])}const o=[e.kitchen.lunch?`Lunch: order by ${e.kitchen.lunch.order_by??""}, served at ${e.kitchen.lunch.serve??""}`:"",e.kitchen.dinner?`Dinner: order by ${e.kitchen.dinner.order_by??""}, served at ${e.kitchen.dinner.serve??""}`:""].filter(Boolean),l=[e.kitchen.note??"",...o].filter(Boolean).join(" · "),r=n=>n.usd&&n.usd>0?`$${Number.isInteger(n.usd)?n.usd:n.usd.toFixed(2)}`:"ask us";return E(`${x}${B("From our kitchen","kitchen")}
      <p class="mc-lede">${c(l||"Home-style food, made fresh in our kitchen. Order on your stay page or ask us.")}</p>
      <section class="mc-food" data-mc-fit>${[...i].map(([n,t])=>`<div class="mc-cat"><h3>${c(n)}</h3><ul>${t.map(s=>`<li>
        <div class="mc-row"><b>${c(s.name)}</b><i></i><em>${r(s)}</em></div>
        ${s.text?`<p>${c(s.text)}</p>`:""}${s.meal&&s.meal!=="any"?`<p class="mc-meal">${c($(s.meal))}</p>`:""}</li>`).join("")}</ul></div>`).join("")}</section>
      <section class="mc-kfoot"><div class="mc-qr">${q}</div><div class="mc-scan"><p><b>Order from your stay page</b><span>Scan, choose, and we bring it to you. Prices in US dollars, added to your bill.</span></p></div></section>`)}function m(e){const i=e??Math.min(1,(innerWidth-24)/(210*3.7795275590551185));document.querySelectorAll(".mc__sheet").forEach(o=>o.style.setProperty("--fit",String(i)))}function U(){document.querySelectorAll(".mc-list").forEach(e=>{let a=1;for(e.style.zoom="1";e.scrollHeight>e.clientHeight+1&&a>.72;)a-=.03,e.style.zoom=String(a)}),document.querySelectorAll("[data-mc-fit]").forEach(e=>{let a=13;for(e.style.setProperty("--fs",`${a}pt`);e.scrollHeight>e.clientHeight+2&&a>8;)a-=.5,e.style.setProperty("--fs",`${a}pt`)})}async function O(){if(!S)return null;try{return await g("public_menu_card")}catch{}try{const e=await g("public_site_info");return{breakfast:{lankan:[],western:[],extras:[],lines:e.breakfast?.menu??{},note:e.breakfast?.note??""},kitchen:e.kitchen??{dishes:[]}}}catch{return null}}(async()=>{const e=await O();if(!e)w.textContent="The menu could not be loaded. Check your connection and open the card again from the app.";else{M.innerHTML=z(e)+R(e),p&&(document.title=`${p} · Menu card · Halcyon Rest`),await document.fonts?.ready,m(1),U(),m(),addEventListener("resize",()=>m());const a=M.children.length;w.textContent=`${p?`${p}: `:""}${a===2?"breakfast and the kitchen menu, two A4 pages":"the breakfast menu, one A4 page"}. Print on A4 and keep "Background graphics" on in the print options.`}})();addEventListener("beforeprint",()=>m(1));addEventListener("afterprint",()=>m());document.querySelector("[data-mc-print]").addEventListener("click",()=>{m(1),window.print()});
