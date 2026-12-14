import React from "react";
const {createElement:h,useRef,useState,useEffect} = React;

const descriptions = [
  "Pink dinosaur print","Blue graphic print","Navy botanical print","Cobalt print",
  "Teal print","Fuchsia print","Pink illustrated print","Navy and coral print",
  "Graphite backpack","Blue patterned backpack","Black floral print","Two-tone blue",
  "Black graphic print","Burgundy and blush"
];
const photos = descriptions.map((name,i) => ({
  name, src:"/images/recdis" + (i < 11 ? "_" : "") + (i+1) + ".webp"
}));

export function DispatchGallery() {
  const [expanded,expand] = useState(false);
  const [index,select] = useState(0);
  const [zoomed,zoom] = useState(false);
  const gallery = useRef(null);
  const [near,load] = useState(false);
  useEffect(()=>{
    if (!window.IntersectionObserver) { load(true); return; }
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){load(true); observer.disconnect();}
    },{rootMargin:"200px"});
    observer.observe(gallery.current);
    return ()=>observer.disconnect();
  },[]);
  const dialog = useRef(null);
  const imageArea = useRef(null);
  const photo = photos[index];
  function show(i) {
    select((i+photos.length)%photos.length);
    zoom(false);
    imageArea.current?.scrollTo(0,0);
  }
  return h("section",{ref:gallery,id:"dispatches",className:"dispatch-sheet","aria-labelledby":"dispatch-title"},
    h("header",null,
      h("div",null,h("h2",{id:"dispatch-title"},"Recent ",h("em",null,"dispatches.")),
        h("p",null,"Corporate and wholesale orders from our workshop.")),
      h("button",{type:"button","aria-expanded":expanded,"aria-controls":"dispatch-grid",onClick:()=>expand(!expanded)},
        expanded?"Show fewer":"View all 14 bags")),
    h("div",{id:"dispatch-grid",className:"dispatch-grid"},photos.slice(0,expanded?photos.length:4).map((item,i)=>
      h("button",{key:item.src,type:"button","aria-label":"Enlarge "+item.name,onClick:()=>{load(true);show(i);dialog.current.showModal();}},
        h("span",{className:"dispatch-print"},h("img",{src:near?item.src:undefined,alt:"",loading:"lazy"})),
        h("span",{className:"dispatch-name"},item.name,h("span",{"aria-hidden":true},"+"))))),
    h("dialog",{ref:dialog,className:"dispatch-view","aria-labelledby":"dispatch-caption",onKeyDown:event=>{
      if (event.key==="ArrowRight" || event.key==="ArrowLeft") {
        event.preventDefault();show(index+(event.key==="ArrowRight"?1:-1));
      }
    }},h("header",null,h("strong",{id:"dispatch-caption","aria-live":"polite"},photo.name),
       h("button",{type:"button",onClick:()=>dialog.current.close()},"Close")),
      h("div",{className:"dispatch-scroll",ref:imageArea},
        h("button",{type:"button","aria-label":zoomed?"Zoom out":"Zoom in","aria-pressed":zoomed,onClick:()=>zoom(!zoomed)},
          h("img",{src:near?photo.src:undefined,alt:photo.name+" backpack"}))),
      h("footer",null,h("button",{type:"button",onClick:()=>show(index-1)},"Previous"),
        h("span",null,(index+1)+" / "+photos.length),h("button",{type:"button",onClick:()=>show(index+1)},"Next"))))
}
