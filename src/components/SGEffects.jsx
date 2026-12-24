"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function SGEffects(){
 const progress=useRef(null); const [showTop,setShowTop]=useState(false);
 useEffect(()=>{
  let lastParticle=0;
  const emit=(x,y,count=2)=>{
   if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   for(let i=0;i<count;i++){
    const particle=document.createElement("span");
    particle.className="sg-cursor-particle";
    const size=2+Math.random()*3;
    particle.style.left=(x+(Math.random()-.5)*16)+"px";
    particle.style.top=(y+(Math.random()-.5)*16)+"px";
    particle.style.setProperty("--particle-size",size+"px");
    particle.style.setProperty("--particle-drift-x",((Math.random()-.5)*30)+"px");
    particle.style.setProperty("--particle-drift-y",((Math.random()-.5)*30)+"px");
    document.body.appendChild(particle);
    particle.addEventListener("animationend",()=>particle.remove(),{once:true});
   }
  };
  const move=e=>{
   const now=performance.now();
   const touch=e.pointerType==="touch";
   if(now-lastParticle<(touch?55:34))return;
   lastParticle=now;
   emit(e.clientX,e.clientY,touch?2:2);
  };
  const down=e=>{if(e.pointerType==="touch")emit(e.clientX,e.clientY,5);};
  const scroll=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;const pct=max>0?window.scrollY/max*100:0;if(progress.current)progress.current.style.width=pct+"%";setShowTop(window.scrollY>520);};
  window.addEventListener("pointermove",move,{passive:true});window.addEventListener("pointerdown",down,{passive:true});window.addEventListener("scroll",scroll,{passive:true});scroll();
  return()=>{window.removeEventListener("pointermove",move);window.removeEventListener("pointerdown",down);window.removeEventListener("scroll",scroll);document.querySelectorAll(".sg-cursor-particle").forEach(p=>p.remove());};
 },[]);
 return <><div className="sg-scroll-progress" ref={progress}/>{showTop&&<button className="sg-back-top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label="Retour en haut"><ArrowUp size={17}/></button>}</>;
}
