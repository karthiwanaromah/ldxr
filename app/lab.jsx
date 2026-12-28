"use client";

import { useEffect, useRef, useState } from "react";

import Artwork from "./artwork";

export function Menu() {
  const panel = useRef(null);
  useEffect(() => {
    function dismiss(event) {
      if (!panel.current.contains(event.target)) panel.current.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);
  function close() { panel.current.open = false; }
  return <details ref={panel} className="menu" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) close();
  }} onKeyDown={event => {
    if (event.key === "Escape") { close(); panel.current.querySelector("summary").focus(); }
  }}><summary>Menu <span aria-hidden="true">☰</span></summary>
    <nav aria-label="Main menu">{[["lab","Lab studies"],["services","Services"],["studio","Studio"],["contact","Contact"]].map(([id,name])=><a key={id} href={'#'+id} onClick={close}>{name}</a>)}</nav>
  </details>;
}

export function Reel() {
  const [playing,setPlaying] = useState(false);
  useEffect(()=>{const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!media.matches);
    sync(); media.addEventListener("change",sync); return ()=>media.removeEventListener("change",sync);
  },[]);
  return <figure className="reel" aria-label="Aperture architectural concept study">
    <Artwork name="aperture" sizes="100vw" loading="eager" alt="A vermilion sphere hangs in a monumental stone aperture overlooking a desert valley." fetchPriority="high" style={{animationPlayState:playing?'running':'paused'}}/>
    <button className="pill reel-toggle" onClick={()=>setPlaying(!playing)}>{playing?'Pause':'Play'}</button>
    <figcaption><small>Environment study</small><strong>Aperture</strong></figcaption>
  </figure>;
}

const studies = [
  {title:"Aperture",category:"Environment",image:"aperture",alt:"Stone arches frame a suspended orange sphere in the desert."},
  {title:"Knot Theory",category:"Geometry",image:"knot",alt:"Fine copper loops wind around one another to form a three-dimensional knot."},
  {title:"Type Index",category:"Web layout",image:null},
  {title:"Contour Field",category:"Terrain",image:"terrain",alt:"Copper contour lines trace the ridges and valleys of a terrain model."}
];

export default function Lab() {
  const [current,setCurrent] = useState(0);
  const step = delta => setCurrent(i=>(i+delta+studies.length)%studies.length);
  return <section id="lab" className="work"><div className="gutter work-intro"><h2>Inside the lab<span>.</span></h2><p>A collection of studio studies in space, form and interface. This is where we experiment with how an experience looks before deciding how it should work.</p></div>
    <div className="rail">{[-1,0,1].map(offset=>{
      const item=studies[(current+offset+studies.length)%studies.length];
      return <figure className="work-card" key={offset} aria-hidden={offset!==0}>
        {item.image?<Artwork name={item.image} sizes="(max-width: 700px) 71vw, 37vw" alt={item.alt}/>:<div className="type-study"><i>Index of forms</i><strong>Aa</strong></div>}
        <figcaption><b>{item.title}</b><small>{item.category}</small></figcaption>
      </figure>;})}</div>
    <div className="controls flex items-center justify-center gap-4"><button aria-label="Previous lab study" onClick={()=>step(-1)}>Previous</button><span role="status" aria-atomic="true">{String(current+1).padStart(2,'0')} / 04 · {studies[current].title}</span><button aria-label="Next lab study" onClick={()=>step(1)}>Next</button></div>
  </section>;
}

