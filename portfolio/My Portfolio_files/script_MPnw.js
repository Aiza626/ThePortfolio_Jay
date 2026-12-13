
const C={
name:"Debugging my Life.",
short:"ADV 103",
tag:"",
words:["PLDT VITRO, INC.","JAIROSOFT, INC","PUBLIC SAFETY & SECURITY OFFICE","DAVAO CITY CENTRAL COMMUNICATION &", "EMERGENCY RESPONSE CENTER"],
photo:"photo.jpeg",
email:"jaymary.ompad@hcdc.edu.ph",
social:{Instagram:"https://www.instagram.com/jimiriiiii?avpt=aDB4YnR3emJzcWNq",
LinkedIn:"jaymaryompad66@gmail.com",
Facebook:"https://www.facebook.com/share/1LthCGHYwB/"},
id:{name:"Jay Mary Ompad",
no:"59839394",
role:"Student",
course:"Bachelor of Science in Information Technology ",
school:"Holy Cross of Davao College",
year:"Third Year",
birthday:"December 07, 2005",
hometown:"Island Garden City of Samal",
phone:"0906 386 9832"},
aboutHead:"A few lines about who I am.",
about:"I am a third-year student pursuing a Bachelor of Science in Information Technology at Holy Cross of Davao College. I am passionate about learning new technologies, improving my skills, and exploring new experiences. Educational tour are important to me because they allow me to gain real-world knowledge, discover new things, and connect what I learn in the classroom to the actual workplace ",
chips:["Learning new skills","Traveling","Listening to music","Travel to different places and create wonderful memories"],
trip:{title:"CERTIFICATE OF COMPLETION",
school:"Holy Cross of Davao College",
course:"Bachelor of Science in Informaion Technology",
date:"November 24, 2026",
instructor:"Jeffrey Onas",
code:"Ralph Mitchell Badayos",
highlights:["We visited the PLDT VITRO and learned about their services.","Explored Jairosoft, INC. and learned about software developement.","Visited the Davao Central 911 and learned how they handle emergy situations.", "Learned about public safety and security at the PSSO"],
learned:"I learned how technology is used in different industries, especially in data centers, software development, and emergency response systems. I also learned how important teamwork, innovation, and technology are in providing services and keeping the community safe.",
reflection:"This educational tour was a meaningful and enjoyable experience for me. I was able to discover new things, gain knowlegde, and see how different companies use technology in their daily operations. It also helped me appreciate the impportance of my IT course and inspired me to improve my skills for my future career. Overall, it was a great opportunity to learn beyond the classroom and create memories with my classmates."},
cert:{img:"Certificate.jpeg",
desc:"Awarded for completing the educational tour."},
pics:[
  ["PLDT VITRO, INC.", 212, "j.jpeg"],
  ["PLDT VITRO, INC.", 224, "ja.jpeg"],
  ["PLDT VITRO, INC.", 200, "jai.jpeg"],
  ["PLDT VITRO, INC.", 216, "jair.jpeg"],
  ["JAIROSOFT, INC.", 205, "P.jpeg"],
  ["JAIROSOFT, INC.", 228, "PL.jpeg"],
  ["JAIROSOFT, INC.", 212, "PLD.jpeg"],
  ["JAIROSOFT, INC.", 224, "PLDT.jpeg"],
  ["PUBLIC SAFETY & SECURITY OFFICE", 200, "psso.jpeg"],
  ["PUBLIC SAFETY & SECURITY OFFICE", 216, "psso1.jpeg"],
  ["PUBLIC SAFETY & SECURITY OFFICE", 205, "psso2.jpeg"],
  ["PUBLIC SAFETY & SECURITY OFFICE", 228, "psso3.jpeg"],
  ["DAVAO CITY CENTRAL COMMUNICATION & EMERGENCY RESPONSE CENTER", 212, "f.jpeg"],
  ["DAVAO CITY CENTRAL COMMUNICATION & EMERGENCY RESPONSE CENTER", 224, "fi.jpeg"],
  ["DAVAO CITY CENTRAL COMMUNICATION & EMERGENCY RESPONSE CENTER", 200, "fir.jpeg"],
  ["DAVAO CITY CENTRAL COMMUNICATION & EMERGENCY RESPONSE CENTER", 216, "h.jpeg"]
],
 journals:[
  {title:"PLDT VITRO, INC.",
    date:"November 24, 2026",
    place:"",
    story:"VITRO Inc. is a leading hyperscale data center provider in the Philippines, offering secure and reliable data center solutions. It supports businesses and telecommunications companies through its interconnected network and digital infrastructure.",
    learned:["Data Centers","Network Systems"],
    moment:"",
    pics:["vitro.jpeg","ldt.jpeg","ldt1.jpeg"]},
  {title:"Jairosoft, INC.",
    date:"November 24, 2026",
    place:"",
    story:"Jairosoft Inc. provides software development services through skilled Agile teams, project managers, and developers. They specialize in web development, software design, testing, and technologies such as C#, ASP.NET, JavaScript, and Azure Cloud.",
    learned:["Team Collaboration","Product Design"],
    moment:"",
    pics:["jairosoft.jpeg","so.jpeg","sof.jpeg"]},
  {title:"Public Safety & Security Office",
    date:"November 24, 2026",
    place:"",
    story:"The Public Safety and Security Office (PSSO) was established in 2010 to strengthen public safety in Davao City. It was created to address security concerns and promote peace and order in the city.",
    learned:["Security","Safety"],
    moment:"",
    pics:["safety.jpeg","pu.jpeg","pub.jpeg"]},
  {title:"Davao City Central Communication & Emergency Response Center",
    date:"November 24, 2026",
    place:"",
    story:"Central 911 provides emergency response services in Davao City, including medical assistance, search and rescue, and fire services. It connects residents who need help to the nearest emergency responders.",
    learned:["Emergency Tech","Public Safety"],
    moment:"",
    pics:["fire.jpeg","9.jpeg","91.jpeg"]}]};


/* ============ HELPERS ============ */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const art=(h,i=0,im="")=>im?`background-image:url(${im})`:`background:radial-gradient(circle at ${20+i*13%60}% ${25+i*17%50}%,hsla(${h},90%,60%,.5),transparent 55%),linear-gradient(${140+i*23}deg,hsl(${h},60%,26%),#08142a)`;
const pa=i=>art(C.pics[i][1],i,C.pics[i][2]);const ce=C.cert,T=C.trip;
const certH=(c,cl)=>`<div class="${cl}" style="${c.img?art(0,0,c.img):""}"></div>`;
$("#lg").textContent=C.short;$("#tg").textContent=C.tag;$("#nm").setAttribute("aria-label",C.name);
$("#nm").innerHTML=[...C.name].map((ch,i)=>`<span aria-hidden="true" style="animation-delay:${.1+i*.05}s">${ch===" "?"&nbsp;":ch}</span>`).join("");
$("#rw").innerHTML=C.words.map(w=>`<span>${w}</span>`).join("");let wi=0;setInterval(()=>{wi=(wi+1)%C.words.length;$("#rw").style.transform=`translateY(-${wi*1.4}em)`},2200);
$("#me").style.cssText+=art(212,2,C.photo);$("#ah").textContent=C.aboutHead;$("#ap").textContent=C.about;
$("#ch").innerHTML=C.chips.map(c=>`<span>${c}</span>`).join("");
$("#cn").innerHTML=[[1,"Certificate"],[C.pics.length,"photos"],[C.journals.length,"journals"]].map(([n,l])=>`<div><b data-n="${n}">0</b><small>${l}</small></div>`).join("");
$("#nv").innerHTML=[["Home","home"],["About","about"],["Certificate","trip"],["Pictures","pictures"],["Journals","journals"]].map(([a,b])=>`<li><a href="#${b}" data-l="${b}">${a}</a></li>`).join("");
$("#mb").onclick=()=>{const o=$("#nv").classList.toggle("o");$("#mb").setAttribute("aria-expanded",o);$("#mb").textContent=o?"✕":"☰"};
$("#nv").onclick=e=>{if(e.target.closest("a")){$("#nv").classList.remove("o");$("#mb").textContent="☰"}};

/* ============ HOME: INTERACTIVE ID CARD ============ */
const I=C.id,idEl=$("#id");
const rows=[["Name",I.name],["Student no.",I.no],["Course",I.course],["School",I.school],["Year",I.year],["Birthday",I.birthday],["Hometown",I.hometown],["Email",C.email],["Contact",I.phone]];
$("#idi").innerHTML=`<div class="idf"><div class="idk"></div><div class="idp art" style="${art(212,2,C.photo)}"></div><h3>${I.name}</h3><div class="rl">${I.role}</div><div class="idn">ID ${I.no}</div><div class="idbar"></div></div><div class="idf idb"><div class="idk"></div><h4>Student information</h4><dl>${rows.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl><div class="idn" style="text-align:center">ID ${I.no}</div><div class="idbar"></div></div>`;
const flip=()=>{const f=idEl.classList.toggle("f");idEl.setAttribute("aria-pressed",f);$("#idh").textContent=f?"Tap again to flip back":"Tap the ID to flip it"};
idEl.onclick=flip;idEl.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();flip()}};

/* ============ TOUR: BOARDING PASS + CERTIFICATE ============ */
$("#tk").innerHTML=`<div class="tm"><span class="lab">WORLD of ADVENTURE TRAVEL AND TOURS</span><h3>${T.title}</h3><div class="fg"><div><small>Instructor</small><b>${T.instructor}</b></div><div><small>From</small><b>${T.school}</b></div><div><small>Course</small><b>${I.course}</b></div><div><small>Date</small><b>${T.date}</b></div><div><small>Tour guide</small><b>${T.code}</b></div></div></div><div class="ts"><button class="mini" id="mc" aria-label="Open certificate" style="${ce.img?art(0,0,ce.img):""}"></button><div class="bar"></div><button class="btn" id="cz" style="padding:10px 20px">View certificate</button></div>`;
$$("#tt").innerHTML=`<div><h4>PLDT VITRO, INC.</h4><ul>${T.highlights.map(h=>`<li>${h}</li>`).join("")}</ul></div><div><h4>JAIROSOFT, INC.</h4><p>${T.learned}</p></div><div><h4>PUBLIC SAFETY & SECURITY OFFICE</h4><p>${T.reflection}</p></div><div><h4>DAVAO CITY CENTRAL COMMUNICATION & EMERGENCY RESPONSE CENTER</h4><p>${ce.desc}</p></div>`;
const tk=$("#tk");if(matchMedia("(hover:hover)").matches){tk.onpointermove=e=>{const r=tk.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tk.style.transform=`rotateY(${x*7}deg) rotateX(${-y*9}deg)`};tk.onpointerleave=()=>tk.style.transform=""}

/* ============ PICTURES: FILM STRIP ============ */
$("#fm").innerHTML=C.pics.map((p,i)=>`<button class="fr" data-i="${i}"><span class="art" style="${pa(i)}"></span><span>${p[0]}</span><small>Frame ${String(i+1).padStart(2,"0")}</small></button>`).join("");
const fm=$("#fm");let dn=0,sx=0,sl=0,mv=0;
fm.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse")return;dn=1;mv=0;sx=e.clientX;sl=fm.scrollLeft});
addEventListener("pointermove",e=>{if(!dn)return;const d=e.clientX-sx;if(Math.abs(d)>5){mv=1;fm.classList.add("d")}fm.scrollLeft=sl-d});
addEventListener("pointerup",()=>{if(dn){dn=0;fm.classList.remove("d")}});
$("#fl").onclick=()=>fm.scrollBy({left:-340,behavior:"smooth"});$("#fr2").onclick=()=>fm.scrollBy({left:340,behavior:"smooth"});

/* ============ JOURNALS ============ */
/* ============ JOURNALS ============ */
$("#jl").innerHTML=C.journals.map((j,i)=>`<article class="jn${i?"":" o"}"><button class="jh" aria-expanded="${i?"false":"true"}"><span><small>${j.date} · ${j.place}</small><h3>${j.title}</h3></span><i>+</i></button><div class="jb"><div><div class="jp"><div><p>${j.story}</p><h5>Key Learnings</h5><ul>${j.learned.map(l=>`<li>${l}</li>`).join("")}</ul></div><div class="jt">${j.pics.map((p,pi)=>`<button class="art" data-j="${i}" data-p="${pi}" aria-label="Open photo" style="${art(212,pi,p)}"></button>`).join("")}</div></div></div></div></article>`).join("");
$("#jl").addEventListener("click",e=>{const h=e.target.closest(".jh");if(h){const a=h.parentElement,o=!a.classList.contains("o");a.classList.toggle("o",o);h.setAttribute("aria-expanded",o);return}const b=e.target.closest("[data-p]");if(b){const j=C.journals[+b.dataset.j];lbO(j.pics.map((im,idx)=>({h:`<div class="art" style="${art(212,idx,im)}"></div>`,c:`<b>${j.title}</b>`})),+b.dataset.p)}});

/* ============ FOOTER ============ */
$("#so").innerHTML=`<a href="mailto:${C.email}">${C.email}</a>`+Object.entries(C.social).map(([k,v])=>`<a href="${v}">${k}</a>`).join("");$("#cp").textContent=`© ${new Date().getFullYear()} ${C.name}`;

/* ============ LIGHTBOX ============ */
let LB=[],li=0,zs=1;
const sh=()=>{const it=LB[li];zs=1;$("#ls").innerHTML=it.h;$("#cap").innerHTML=it.c;$("#zb").hidden=!it.z;$("#pv").style.visibility=$("#nx").style.visibility=LB.length>1?"visible":"hidden"};
const lbO=(a,i)=>{LB=a;li=i;sh();$("#lb").classList.add("on")},lbC=()=>$("#lb").classList.remove("on");
$("#lx").onclick=lbC;$("#lb").onclick=e=>{if(e.target.id==="lb")lbC()};$("#pv").onclick=()=>{li=(li+LB.length-1)%LB.length;sh()};$("#nx").onclick=()=>{li=(li+1)%LB.length;sh()};
const zm=d=>{zs=Math.max(.6,Math.min(2.2,zs+d));const e=$("#ls .cert");if(e)e.style.transform=`scale(${zs})`};$("#zi").onclick=()=>zm(.3);$("#zo").onclick=()=>zm(-.3);
const pI=i=>({h:`<div class="art" style="${pa(i)}"></div>`,c:`<b>${C.pics[i][0]}</b>`});
fm.onclick=e=>{const b=e.target.closest(".fr");if(b&&!mv)lbO(C.pics.map((_,i)=>pI(i)),+b.dataset.i)};
$("#mc").onclick=$("#cz").onclick=()=>lbO([{h:certH(ce,"cert"),c:"",z:1}],0);
addEventListener("keydown",e=>{if($("#lb").classList.contains("on")){if(e.key==="Escape")lbC();if(e.key==="ArrowRight")$("#nx").click();if(e.key==="ArrowLeft")$("#pv").click()}});

/* ============ SCROLL EFFECTS: REVEAL, COUNTERS, ACTIVE NAV, CURSOR GLOW ============ */
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("in");e.target.querySelectorAll("[data-n]").forEach(c=>{const n=+c.dataset.n;let k=0;const t=setInterval(()=>{k++;c.textContent=k;if(k>=n)clearInterval(t)},n>9?60:300/n+120)});ro.unobserve(e.target)}),{threshold:.2});$$(".rv").forEach(e=>ro.observe(e));
const so=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&$$("#nv a").forEach(a=>a.classList.toggle("on",a.dataset.l===e.target.id))),{rootMargin:"-45% 0px -50% 0px"});$$("section").forEach(s=>so.observe(s));
if (matchMedia("(hover:hover)").matches) {
  const cv = document.createElement("canvas");
  cv.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999";
  document.body.appendChild(cv);
  const cx = cv.getContext("2d");

  const resize = () => {
    cv.width = innerWidth;
    cv.height = innerHeight;
  };
  resize();
  addEventListener("resize", resize);

  const pts = [];
  const sparks = [];

  addEventListener("pointermove", e => {
    const g = $("#glow");
    if (g) {
      g.style.left = e.clientX + "px";
      g.style.top = e.clientY + "px";
    }

    // Record cursor path for the continuous electric trail
    pts.push({ x: e.clientX, y: e.clientY, life: 1 });

    // Spawn extra crackling electric sparks along the trail
    for (let i = 0; i < 2; i++) {
      sparks.push({
        x: e.clientX + (Math.random() - 0.5) * 14,
        y: e.clientY + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 2.6,
        vy: (Math.random() - 0.5) * 2.6,
        life: 1
      });
    }
  });

  (function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);

    // Draw continuous jagged electric ribbon trail
    if (pts.length > 1) {
      cx.lineCap = "round";
      cx.lineJoin = "round";

      for (let i = 1; i < pts.length; i++) {
        const p0 = pts[i - 1];
        const p1 = pts[i];
        const jx = (Math.random() - 0.5) * 7 * p1.life;
        const jy = (Math.random() - 0.5) * 7 * p1.life;

        // Outer electric blue glow
        cx.beginPath();
        cx.moveTo(p0.x, p0.y);
        cx.lineTo(p1.x + jx, p1.y + jy);
        cx.strokeStyle = `rgba(47, 123, 255, ${p1.life * 0.65})`;
        cx.lineWidth = p1.life * 14;
        cx.shadowColor = "#2F7BFF";
        cx.shadowBlur = 18;
        cx.stroke();

        // Inner bright white-cyan lightning core
        cx.beginPath();
        cx.moveTo(p0.x, p0.y);
        cx.lineTo(p1.x + jx, p1.y + jy);
        cx.strokeStyle = `rgba(220, 248, 255, ${p1.life})`;
        cx.lineWidth = p1.life * 3.5;
        cx.shadowColor = "#7FD6FF";
        cx.shadowBlur = 12;
        cx.stroke();
      }
    }

    // Draw crackling electric sparks around the trail
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= 0.035;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      cx.beginPath();
      cx.moveTo(s.x, s.y);
      cx.lineTo(s.x + (Math.random() - 0.5) * 14, s.y + (Math.random() - 0.5) * 14);
      cx.strokeStyle = `rgba(127, 214, 255, ${s.life})`;
      cx.lineWidth = 1.6;
      cx.stroke();
    }

    // Fade out older trail points smoothly
    for (let i = pts.length - 1; i >= 0; i--) {
      pts[i].life -= 0.032;
      if (pts[i].life <= 0) pts.splice(i, 1);
    }

    requestAnimationFrame(loop);
  })();
}