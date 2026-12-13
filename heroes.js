const CAST=[
{name:'MEENA',role:'Security Engineer',color:'#c75aff',skills:['Cyber Security','Network Security','Ethical Hacking'],intro:'สวัสดีค่ะ มีนาชวนมารู้จักความปลอดภัยไซเบอร์ การป้องกันข้อมูล และระบบเครือข่าย'},
{name:'BM',role:'Full Stack Developer',color:'#29d8ff',skills:['Frontend','Backend','Database','DevOps'],intro:'สวัสดีครับ บีเอ็มชวนมาลองเขียนโค้ด สร้างเว็บไซต์และแอปพลิเคชัน'},
{name:'ALISS',role:'AI Invention',color:'#ff61cd',skills:['AI','Machine Learning','Deep Learning'],intro:'สวัสดีค่ะ อลิสชวนมาสร้างสรรค์นวัตกรรมปัญญาประดิษฐ์'},
{name:'WIN',role:'Data Scientist',color:'#57ee94',skills:['Data Analysis','Statistics','Visualization'],intro:'สวัสดีครับ วินชวนมาค้นพบโลกของข้อมูลและการวิเคราะห์'}];
let current=0,all=false,mode='float';
const AUTO_INTERVAL_MS = 7000; // เปลี่ยนทุก 7 วินาที
let autoPlaying=true,autoTimer=null,autoStart=Date.now();
function makeBillboard(i,x,y,z,s){let d=CAST[i],outer=document.createElement('a-entity');outer.className='hero3d';outer.dataset.index=i;outer.setAttribute('position',`${x} ${y} ${z}`);outer.setAttribute('scale',`${s} ${s} ${s}`);
let sway=document.createElement('a-entity');sway.className='sway';sway.setAttribute('animation__float',`property:position;from:0 0 0;to:0 .075 0;dir:alternate;dur:${1750+i*130};loop:true;easing:easeInOutSine`);outer.appendChild(sway);
let plate=document.createElement('a-plane');plate.setAttribute('width','1.1');plate.setAttribute('height','1.45');plate.setAttribute('position','0 .74 0');plate.setAttribute('material',`src:#asset${i};shader:flat;transparent:true;alphaTest:.035;side:double;depthWrite:false`);sway.appendChild(plate);
let ring=document.createElement('a-torus');ring.setAttribute('radius','.39');ring.setAttribute('radius-tubular','.009');ring.setAttribute('rotation','-90 0 0');ring.setAttribute('position','0 .045 -.02');ring.setAttribute('material',`color:${d.color};emissive:${d.color};emissiveIntensity:.5;transparent:true;opacity:.8`);outer.appendChild(ring);
return outer;}
function updateStage(){
 document.querySelectorAll('.stage').forEach(stage=>{
  if(!stage)return;
  while(stage.firstChild)stage.firstChild.remove();
  // เน้นตัวละครทีละคนเต็มตัว ขนาดใหญ่ ไม่เปลี่ยนระบบ AR
  stage.appendChild(makeBillboard(current,0,.06,0,1.45));
 });
 const d=CAST[current];
 document.querySelectorAll('.details').forEach(p=>{
  p.innerHTML=`<b style="color:${d.color}">${d.name} · ${d.role}</b><span>${d.skills.join(' · ')}</span>`;
 });
 document.querySelectorAll('.sequence-indicator').forEach(p=>{
  p.innerHTML=CAST.map((c,i)=>`<span class="sequence-dot ${i===current?'on':''}" style="--tone:${c.color}">${c.name}</span>`).join('');
 });
 autoStart=Date.now();
}
function nextHero(){current=(current+1)%CAST.length;updateStage();}
function startAuto(){
 if(autoTimer) clearInterval(autoTimer);
 autoPlaying=true;
 autoTimer=setInterval(nextHero,AUTO_INTERVAL_MS);
 const b=document.querySelector('#toggle-auto');if(b)b.textContent='⏸ หยุดชั่วคราว';
}
function toggleAuto(){
 if(autoPlaying){clearInterval(autoTimer);autoTimer=null;autoPlaying=false;
  document.querySelector('#toggle-auto').textContent='▶ เล่นต่อ';
 }else startAuto();
}
function triggerWave(){document.querySelectorAll('.sway').forEach(el=>{el.setAttribute('animation__wave','property:rotation;from:0 -8 -4;to:0 8 4;dir:alternate;dur:550;loop:true;easing:easeInOutSine');setTimeout(()=>el.removeAttribute('animation__wave'),3200)})}
function speak(){if(!window.speechSynthesis){alert('ไม่มีระบบเสียงพูดในเบราว์เซอร์นี้');return;}speechSynthesis.cancel();let msg=new SpeechSynthesisUtterance(all?'ยินดีต้อนรับสู่ซีเอส อินโนเวชัน เพลย์กราวด์ พบกับ มีนา บีเอ็ม อลิส และวิน':CAST[current].intro);msg.lang='th-TH';msg.rate=.90;speechSynthesis.speak(msg)}
window.addEventListener('DOMContentLoaded',()=>{
 const wave=document.querySelector('#wave');if(wave)wave.onclick=triggerWave;
 const speakButton=document.querySelector('#speak');if(speakButton)speakButton.onclick=speak;
 const toggle=document.querySelector('#toggle-auto');if(toggle)toggle.onclick=toggleAuto;
 updateStage(); startAuto();
 const marker=document.querySelector('#marker');
 if(marker){
  marker.addEventListener('markerFound',()=>{const status=document.querySelector('#status');if(status)status.textContent='✓ พบมาร์กเกอร์แล้ว · ตัวละครเปลี่ยนอัตโนมัติ';});
  marker.addEventListener('markerLost',()=>{const status=document.querySelector('#status');if(status)status.textContent='ส่องมาร์กเกอร์ HIRO เพื่อแสดงตัวละคร';});
 }
});
