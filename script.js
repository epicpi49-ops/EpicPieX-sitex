const music=document.getElementById('music');
const musicBtn=document.getElementById('musicBtn');

function musicState(on){
  musicBtn.querySelector('b').textContent=on?'MUSIC ON':'PLAY MUSIC';
}
async function playMusic(){
  try{await music.play();musicState(true)}catch(e){musicState(false)}
}
musicBtn.addEventListener('click',async()=>{
  if(music.paused) await playMusic();
  else{music.pause();musicState(false)}
});
window.addEventListener('load',playMusic);
document.addEventListener('pointerdown',()=>{if(music.paused)playMusic()},{once:true});

const bar=document.getElementById('loadbar');
const num=document.getElementById('loadnum');
const loader=document.getElementById('loader');
let progress=0;
const loading=setInterval(()=>{
  progress+=Math.floor(Math.random()*9)+4;
  if(progress>=100){progress=100;clearInterval(loading);setTimeout(()=>loader.style.opacity='0',300);setTimeout(()=>loader.remove(),1100)}
  bar.style.width=progress+'%';
  num.textContent=progress+'%';
},85);

document.getElementById('year').textContent=new Date().getFullYear();

const reveal=document.querySelectorAll('.section,.game-card,.socials a,.portrait-card');
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('show');obs.unobserve(e.target)}
  });
},{threshold:.1});
reveal.forEach(x=>{x.classList.add('reveal');obs.observe(x)});
