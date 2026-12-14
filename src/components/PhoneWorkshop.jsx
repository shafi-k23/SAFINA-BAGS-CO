import React, {useEffect, useRef, useState} from 'react';
import {Mark} from './Phone';
import {orderStages} from './interiors';
import './workshop.css';

const steps = ['Choose your bag', 'Approve a sample', 'Cut and stitch', 'Check and dispatch'];

function Process() {
  const [open, setOpen] = useState(0);
  return <section className="making" id="manufacturing" aria-labelledby="making-title">
    <h2 id="making-title">How we <em>make it.</em></h2>
    <ol>
      {orderStages.map(({media, text, alt}, i) =>
        <li key={steps[i]}>
          <h3><button type="button" aria-expanded={open===i} aria-controls={'step-'+i}
            onClick={event=>{
              const row=event.currentTarget;
              setOpen(open===i ? -1 : i);
              requestAnimationFrame(()=>{
                if(row.getBoundingClientRect().top<0) row.scrollIntoView({block:'start'});
              });
            }}>
            <span className="making-no">0{i+1}</span>{steps[i]}
            <span className="making-toggle" aria-hidden="true">{open===i?'−':'+'}</span>
          </button></h3>
          <div id={'step-'+i} hidden={open!==i}>
            <p>{text}</p>
            {open===i && <div className={'making-photo stage-'+i} role="img" aria-label={alt}>
              {media.map(file=><img key={file} src={'/images/'+file} alt=""/>)}
            </div>}
          </div>
        </li>)}
    </ol>
  </section>;
}

export default function PhoneWorkshop({films, finishes, details}) {
  const player=useRef(null);
  const film=useRef(null);
  const page=useRef(null);
  useEffect(()=>{
    // Keep direct links from the footer and film pages working inside disclosures.
    function reveal(){
      const target=document.getElementById(location.hash.slice(1));
      if(!target || !page.current?.contains(target)) return;
      const panel=target.closest('.visit-panel');
      if(panel) panel.open=true;
      target.scrollIntoView({block:'start'});
    }
    reveal();
    window.addEventListener('hashchange',reveal);
    return ()=>window.removeEventListener('hashchange',reveal);
  },[]);
  return <div className="visit" ref={page} onPlay={e=>{
    for(const other of page.current.querySelectorAll('video')) if(other!==e.target) other.pause();
  }}>
    <header className="visit-cover">
      <img src="/images/factory-layout-horizontal.webp" alt="Safina’s team stitching bags in Bengaluru" fetchPriority="high"/>
      <div>
        <p>Bengaluru · Since 1995</p>
        <h1>Inside the<br/><em>workshop.</em></h1>
        <button type="button" onClick={()=>{
          player.current.showModal();
          film.current.play().catch(()=>{}); // Native playback controls remain available.
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 1 15 8 3 15Z"/></svg>
          Watch the stitching film
        </button>
      </div>
    </header>
    <dialog ref={player} className="visit-player" aria-label="Stitching in detail" onClose={()=>film.current.pause()}>
      <button type="button" onClick={()=>player.current.close()}>Close ×</button>
      <video ref={film} controls playsInline preload="none" src="/images/stitching%20video2-horizontal.mp4" aria-label="Stitching in detail"/>
    </dialog>
    <div className="visit-inner factory-content">
      <Process/>
      <div className="visit-more">
        <h2>Explore <em>more.</em></h2>
        {[[films,'Films & photos','Workshop'],[finishes,'Logo & branding','book'],[details,'Bulk order details','Dispatches']].map(([content,label,icon])=>
          <details className="visit-panel" key={label} onToggle={e=>{
            if(!e.currentTarget.open) e.currentTarget.querySelectorAll('video').forEach(video=>video.pause());
          }}>
            <summary><Mark name={icon}/>{label}<Mark name="next"/></summary>
            {content}
          </details>)}
      </div>
      <aside className="visit-end">
        <p>Mohammed Raji Alam founded Safina in Bengaluru in 1995. Today, our team makes custom bags for businesses, schools and brands across India.</p>
        <a className="phone-quote" href="/contact">Request a quote <Mark name="next"/></a>
      </aside>
    </div>
  </div>;
}
