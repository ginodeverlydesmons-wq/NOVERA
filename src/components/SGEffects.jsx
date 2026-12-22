"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function SGEffects(){
 const cursor=useRef(null); const progress=useRef(null); const [showTop,setShowTop]=useState(false);
 useEffect(()=>{
  const move=e=>{if(cursor.current){cursor.current.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;cursor.current.style.opacity="1";}};
  const scroll=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;const pct=max>0?window.scrollY/max*100:0;if(progress.current)progress.current.style.width=pct+"%";setShowTop(window.scrollY>520);};
  window.addEventListener("pointermove",move,{passive:true});window.addEventListener("scroll",scroll,{passive:true});scroll();
  return()=>{window.removeEventListener("pointermove",move);window.removeEventListener("scroll",scroll);};
 },[]);
 return <><div className="sg-scroll-progress" ref={progress}/><div className="sg-cursor-glow" ref={cursor} aria-hidden="true"/>{showTop&&<button className="sg-back-top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label="Retour en haut"><ArrowUp size={17}/></button>}</>;
}
