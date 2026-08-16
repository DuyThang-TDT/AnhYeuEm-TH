const $=s=>document.querySelector(s);
const music=$("#music"), musicBtn=$("#musicBtn"), musicText=$("#musicText");
musicBtn.onclick=async()=>{try{if(music.paused){await music.play();musicText.textContent="Tắt nhạc"}else{music.pause();musicText.textContent="Bật nhạc"}}catch(e){musicText.textContent="Bấm lại để phát"}};

$("#startBtn").onclick=async()=>{
    $("#journey").scrollIntoView({behavior:"smooth"});

    try{
        await music.play();
        musicText.textContent="Tắt nhạc";
    }catch(e){
        console.log("Trình duyệt cần người dùng bấm để phát nhạc.");
    }
};

const start=new Date(2026,7,15,0,0,0);
function pad(n){return String(n).padStart(2,"0")}
function tick(){let d=Math.max(0,Date.now()-start.getTime())/1000;$("#days").textContent=Math.floor(d/86400);$("#hours").textContent=pad(Math.floor(d%86400/3600));$("#minutes").textContent=pad(Math.floor(d%3600/60));$("#seconds").textContent=pad(Math.floor(d%60))}
tick();setInterval(tick,1000);

const text=`Bebi à,

Cảm ơn em vì đã đến bên anh, đã cho anh những yêu thương, những tiếng cười để anh học cách trân trọng em hơn mỗi ngày.

Anh không phải là người hoàn hảo, cũng chẳng phải lúc nào cũng biết cách nói những điều thật hay. Nhưng có một điều anh biết rất rõ: anh thật sự trân trọng Bebi.

Ngày 15/8 sẽ luôn là một ngày đặc biệt đối với anh.

Anh mong những ngày phía trước, chúng mình sẽ có thêm thật nhiều kỷ niệm, thật nhiều tiếng cười và thật nhiều khoảnh khắc để cùng nhau nhớ lại.

Cảm ơn Bebi vì đã xuất hiện trong cuộc đời anh.

Anh yêu Bebi. ❤️

— Anh yêu`;

let typed=false;
function typeLetter(){if(typed)return;typed=true;let i=0,el=$("#typed");let timer=setInterval(()=>{el.textContent=text.slice(0,i++);if(i>text.length)clearInterval(timer)},25)}
$("#letterBtn").onclick=()=>{typeLetter();$("#letterBtn").style.display="none"};
const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("reveal");if(e.target.classList.contains("letter-section"))typeLetter()}}),{threshold:.2});
document.querySelectorAll(".section").forEach(x=>observer.observe(x));

document.querySelectorAll(".photo input").forEach(input=>input.addEventListener("change",e=>{
 const file=e.target.files[0]; if(!file)return;
 const box=input.parentElement; const url=URL.createObjectURL(file);
 box.querySelector(".placeholder").outerHTML=`<img src="${url}" alt="Ảnh kỷ niệm">`;
}));

$("#giftBtn").onclick=()=>{ $("#surprise").classList.remove("hidden"); $("#giftBtn").classList.add("hidden"); burst(60); };
$("#yesBtn").onclick=()=>{$("#yesModal").classList.remove("hidden");burst(100)};
$("#closeModal").onclick=()=>$("#yesModal").classList.add("hidden");
$("#thinkBtn").onclick=()=>{$("#thinkBtn").textContent=["Click Vào cái bên phải nha Babi 😳","Suy nghĩ lâu quá rồi đó 🥺","Anh vẫn ở đây ❤️"][Math.floor(Math.random()*3)];burst(20)};

function burst(n){for(let i=0;i<n;i++)setTimeout(()=>heart(),i*20)}
function heart(){const h=document.createElement("div");h.className="floating";h.textContent=["♥","♡","❤","✦","💗"][Math.floor(Math.random()*5)];h.style.left=Math.random()*100+"vw";h.style.bottom="-30px";h.style.fontSize=(12+Math.random()*28)+"px";h.style.animationDuration=(3+Math.random()*4)+"s";document.body.appendChild(h);setTimeout(()=>h.remove(),8000)}
setInterval(()=>heart(),900);
