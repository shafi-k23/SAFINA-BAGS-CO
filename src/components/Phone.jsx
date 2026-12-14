import React, {useState, useRef, useEffect, useSyncExternalStore} from 'react';
import {useLocation} from 'react-router-dom';

const mobile = window.matchMedia('(max-width: 767px)');
function subscribe(fn) {
  mobile.addEventListener('change', fn);
  return () => mobile.removeEventListener('change', fn);
}
export const usePhone = () => useSyncExternalStore(subscribe, () => mobile.matches);

const paths = {
  Bags: 'M9 6V5a3 3 0 0 1 6 0v1M4 19V12a8 7 0 0 1 16 0v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2ZM8 21v-6a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6M10 10h4',
  Workshop: 'M3 21V10l6-4v5l6-5v5l3-1V3h3v18H3ZM7 16v1m5-1v1m5-1v1',
  Dispatches:'M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v4',
  Enquire:'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM3 6l9 7 9-7',
  Chat:'M21 12a9 9 0 0 1-13 8L3 21l1-5a9 9 0 1 1 17-4ZM8 10h8m-8 4h5',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  arrow:'M5 19 19 5M6 5h13v13',
  next:'M4 12h16m-7-7 7 7-7 7',
  phone:'M6 3H3c0 10 8 18 18 18v-5l-5-2-2 2a16 16 0 0 1-6-6l2-2-2-5Z'
};
export function Mark({name}){
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}
export function PhoneNav({onChat}){
  const {pathname}=useLocation();
  const [dispatch,setDispatch]=useState(location.hash==='#dispatches');
  useEffect(()=>{
    if(pathname!=='/') return;
    const update=()=>{
      const box=document.getElementById('dispatches')?.getBoundingClientRect();
      setDispatch(!!box && box.top<innerHeight*.5 && box.bottom>innerHeight*.25);
    };
    window.addEventListener('scroll',update,{passive:true});
    return ()=>window.removeEventListener('scroll',update);
  },[pathname]);
  const current=pathname==='/'?(dispatch?'Dispatches':'Bags'):pathname==='/contact'?'Enquire':'Workshop';
  return <nav className="phone-dock" aria-label="Main navigation">
    {[['Bags','/#collections'],['Workshop','/manufacturing'],['Dispatches','/#dispatches'],['Enquire','/contact']].map(([name,url])=>
      <a key={name} href={url} aria-current={current===name?'location':undefined}><Mark name={name}/>{name}</a>)}
    <button type="button" onClick={onChat}><Mark name="Chat"/>Chat</button>
  </nav>
}

export function PhoneGallery({products,inspect}){
  const rail=useRef(null);
  const [index,setIndex]=useState(0);
  function go(i){
    const container=rail.current;
    const card=container.children[i];
    container.scrollTo({left:card.offsetLeft-container.children[0].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  return <div className="phone-gallery" role="region" aria-label="Bag collections" aria-roledescription="carousel">
    <div className="phone-rail" ref={rail} onScroll={e=>{
      const r=e.currentTarget;
      const step=r.children[1].offsetLeft-r.children[0].offsetLeft;
      setIndex(Math.max(0,Math.min(products.length-1,Math.round(r.scrollLeft/step))));
    }}>
      {products.map(([image,label,title],i)=>
        <button type="button" key={image} className="phone-bag" onClick={()=>inspect(i)} aria-label={'Explore '+title}>
          <span className="phone-number">Nº 0{i+1}</span>
          <img src={'/images/image-'+image+'.webp'} alt={title} fetchPriority={i===0?'high':'auto'} loading={i<2?'eager':'lazy'}/>
          <span className="phone-caption">{label}<span><Mark name="arrow"/></span></span>
        </button>)}
    </div>
    <div className="phone-tracker">
      <button type="button" aria-label="Previous collection" onClick={()=>go((index+products.length-1)%products.length)}><Mark name="next"/></button>
      <div aria-live="polite"><span className="sr-only">{products[index][2]}</span>0{index+1}<span className="phone-meter" style={{'--step':index}}/>0{products.length}</div>
      <button type="button" aria-label="Next collection" onClick={()=>go((index+1)%products.length)}><Mark name="next"/></button>
    </div>
    <button className="phone-quote" type="button" onClick={()=>inspect(index)}>Request a quote <Mark name="next"/></button>
  </div>
}
