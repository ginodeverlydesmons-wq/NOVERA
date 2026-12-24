"use client";
import { useEffect, useState } from "react";

export default function WatchClock(){
  const [now,setNow]=useState(null);
  useEffect(()=>{
    const update=()=>setNow(new Date());
    update();
    const timer=window.setInterval(update,1000);
    return ()=>window.clearInterval(timer);
  },[]);
  const hour=now?now.getHours()%12:0;
  const minute=now?now.getMinutes():0;
  const second=now?now.getSeconds():0;
  const time=now?now.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"--:--:--";
  return <div className="sg-live-clock" role="img" aria-label={now?"Heure actuelle : "+time:"Horloge en cours de chargement"}>
    <span className="sg-live-clock-face">
      {[...Array(12)].map((_,i)=><i key={i} style={{transform:"rotate("+i*30+"deg) translateY(-23px)"}}/>)}
      <b className="sg-clock-hand sg-clock-hour" style={{transform:"translateX(-50%) rotate("+((hour+minute/60)*30)+"deg)"}}/>
      <b className="sg-clock-hand sg-clock-minute" style={{transform:"translateX(-50%) rotate("+(minute*6+second*.1)+"deg)"}}/>
      <b className="sg-clock-hand sg-clock-second" style={{transform:"translateX(-50%) rotate("+(second*6)+"deg)"}}/>
      <em/>
    </span>
    <span className="sg-live-clock-time">{time}</span>
    <small>HEURE LOCALE</small>
  </div>;
}
