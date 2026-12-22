"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function SGEffects(){
 const cursor=useRef(null); const progress=useRef(null); const [showTop,setShowTop]=useState(false);
 useEffect(()=>{
  let lastParticle=0;
  const move=e=>{
   if(cursor.current){cursor.current.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;cursor.current.style.opacity="1";}
   if(e.pointerType==="touch"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   const now=performance.now();
   if(now-lastParticle<34)return;
   lastParticle=now;
   for(let i=0;i<2;i++){
    const particle=document.createElement("span");
    particle.className="sg-cursor-particle";
    const size=2+Math.random()*3;
    particle.style.left=(e.clientX+(Math.random()-.5)*12)+"px";
    particle.style.top=(e.clientY+(Math.random()-.5)*12)+"px";
    particle.style.setProperty("--particle-size",size+"px");
    particle.style.setProperty("--particle-drift-x",((Math.random()-.5)*24)+"px");
    particle.style.setProperty("--particle-drift-y",(8+Math.random()*22)+"px");
    document.body.appendChild(particle);
    particle.addEventListener("animationend",()=>particle.remove(),{once:true});
   }
  };
  const scroll=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;const pct=max>0?window.scrollY/max*100:0;if(progress.current)progress.current.style.width=pct+"%";setShowTop(window.scrollY>520);};
  window.addEventListener("pointermove",move,{passive:true});window.addEventListener("scroll",scroll,{passive:true});scroll();
  return()=>{window.removeEventListener("pointermove",move);window.removeEventListener("scroll",scroll);document.querySelectorAll(".sg-cursor-particle").forEach(p=>p.remove());};
 },[]);
 return <><div className="sg-scroll-progress" ref={progress}/><div className="sg-cursor-glow" ref={cursor} aria-hidden="true"/>{showTop&&<button className="sg-back-top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label="Retour en haut"><ArrowUp size={17}/></button>}</>;
}
