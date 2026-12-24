"use client";
import { useEffect, useState } from "react";

export default function WatchClock(){
 const [now,setNow]=useState(null);
 useEffect(()=>{
  const tick=()=>setNow(new Date());
  tick();
  const id=window.setInterval(tick,1000);
  return ()=>window.clearInterval(id);
 },[]);
 const h=now?now.getHours()%12:0,m=now?now.getMinutes():0,s=now?now.getSeconds():0;
 return <span className="sg-watch-hands-layer" aria-hidden="true">
  <i className="sg-watch-hand sg-watch-hour" style={{transform:"translateX(-50%) rotate("+((h+m/60)*30)+"deg)"}}/>
  <i className="sg-watch-hand sg-watch-minute" style={{transform:"translateX(-50%) rotate("+(m*6+s*.1)+"deg)"}}/>
  <i className="sg-watch-hand sg-watch-second" style={{transform:"translateX(-50%) rotate("+(s*6)+"deg)"}}/>
  <b/>
 </span>;
}
