import { PhoneGallery, Mark, usePhone } from "./Phone";
import React from "react";
const {createElement:h,useState,useEffect,useRef} = React;

const products = [
  [3,"Corporate","Corporate laptop bags"],[6,"Everyday","Daily casual backpacks"],
  [4,"Travel","Travel and field packs"],[5,"Gifting","Executive gifting bags"],
  [7,"Campus","School and college bags"],[8,"Tech","Laptop backpacks"]
];
const ranges = ["100-500","500-1000","1000+"];
const params = () => new URLSearchParams(location.search);
export function briefQuantity() {
  const quantity=params().get("quantity");
  return ranges.includes(quantity) ? quantity : "";
}
export function briefMessage() {
  const item=products.find(p=>p[1]===params().get("collection"));
  return item ? "I’d like a quote for "+item[2].toLowerCase()+" with our branding." : "";
}

export function Directory() {
  const phone=usePhone();
  const [open,toggle]=useState(false);
  const [dark,setDark]=useState(()=>{try{return localStorage.getItem("color-theme")==="dark"}catch{return false}});
  useEffect(()=>{document.documentElement.classList.toggle("dark",dark);try{localStorage.setItem("color-theme",dark?"dark":"light")}catch{}},[dark]);
  useEffect(()=>{const close=e=>{if(e.key==="Escape")toggle(false)};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close)},[]);
  return h("header",{className:"directory"},
    h("svg", {width:0, height:0, "aria-hidden":true, style:{position:"absolute"}},
      h("defs",null,h("filter",{id:"product-paper-mask",colorInterpolationFilters:"sRGB"},
        h("feColorMatrix",{type:"matrix",values:"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -4 -8 -3 0 12.8",result:"silhouette"}),
        h("feComposite",{in:"SourceGraphic",in2:"silhouette",operator:"in"})))),
    h("a",{href:"/",className:"dir-brand"},h("img",{src:"/images/logo-128.webp",alt:""}),h("span",null,"SAFINA",h("small",null,"BAGS COMPANY"))),
    phone && h("a",{className:"phone-pdf",href:"/images/safina-bags-catalogue.pdf","aria-label":"Catalogue PDF, 22 models"},h(Mark,{name:"book"}),"Catalogue"),
    h("button",{className:"dir-menu",type:"button","aria-controls":"dir-links","aria-expanded":open,onClick:()=>toggle(!open)},open?"Close":"Menu"),
    h("nav",{id:"dir-links",className:open?"dir-links open":"dir-links","aria-label":"Site directory"},
      [["/#collections","Collections"],["/manufacturing","Workshop"],["/#dispatches","Dispatches"],["/contact","Enquiries"]].map(([url,label])=>
        h("a",{key:url,href:url,onClick:()=>toggle(false),"aria-current":location.pathname===url&&!location.hash?"page":undefined},label)),
      h("a",{href:"/images/safina-bags-catalogue.pdf",className:"dir-catalog"},"Catalogue PDF")),
    h("div",{className:"dir-foot"},h("p",null,"Bengaluru, India",h("br"),"Est. 1995"),h("button",{type:"button","aria-pressed":dark,"aria-label":"Dark mode",onClick:()=>setDark(!dark)})));
}

export function StudioDesk() {
  const [active,choose]=useState(0),[qty,quantity]=useState(ranges[0]);
  const [secondPage,turn]=useState(false);
  const phone=usePhone();
  const sheet=useRef(null);
  const [image,category,title]=products[active];
  function inspect(i) {
    choose(i);
    sheet.current.showModal();
  }
  return h("section",{id:"collections",className:"lookbook"},
    h("header",{className:"book-title"},h("p",null,"Bengaluru · Since 1995"),
      h("h1",null,"Bags by ",h("em",null,"Safina.")),
      h("p",null,phone?"Custom backpacks for teams, schools and brands. Made in Bengaluru.":"Custom backpack manufacturer in Bengaluru for corporate, travel and school bags.")),
    phone ? h(PhoneGallery,{products,inspect}) : h(React.Fragment,null,
    h("div",{className:"book-plates"},products.slice(secondPage?3:0,secondPage?6:3).map(([n,label,name],offset)=>
      h("button",{key:n,type:"button",className:"book-plate","aria-label":"Explore "+name,onClick:()=>inspect((secondPage?3:0)+offset)},
        h("span",{className:"plate-photo"},h("img",{src:"/images/image-"+n+".webp",alt:name,fetchPriority:n===3?"high":"auto"})),
        h("span",{className:"plate-caption"},h("strong",null,label),h("span",{"aria-hidden":true},"+"))))),
    h("div",{className:"book-controls"},h("a",{href:"/images/safina-bags-catalogue.pdf"},"View 22 models (PDF)"),
      h("div",{role:"group","aria-label":"Collection pages"},h("span",{"aria-live":"polite"},secondPage?"4–6 of 6":"1–3 of 6"),
        h("button",{type:"button","aria-label":"First three collections",disabled:!secondPage,onClick:()=>turn(false)},"‹"),
        h("button",{type:"button","aria-label":"Next three collections",disabled:secondPage,onClick:()=>turn(true)},"›")))),
    h("dialog",{className:"book-sheet",ref:sheet,"aria-labelledby":"sheet-product"},
      h("button",{className:"sheet-close",type:"button",onClick:()=>sheet.current.close()},"Close"),
      h("img",{src:"/images/image-"+image+".webp",alt:title}),
      h("form",{method:"get",action:"/contact"},
        h("h2",{id:"sheet-product"},title),
        h("input",{type:"hidden",name:"collection",value:category}),
        h("label",null,"Order size",h("select",{name:"quantity",value:qty,onChange:e=>quantity(e.target.value)},ranges.map(r=>h("option",{key:r,value:r},r+" bags")))),
        h("button",{type:"submit"},"Enquire about this bag"))));
}
const factoryGroups=[
  ["Process","manufacturing"],["Films","factory-tour"],["Finishes","custom-branding"],["Order details","why-choose"]
];
export function FactoryIndex({process,films,finishes,details}) {
  const resolve=()=>{const hash=location.hash.slice(1);return ["industries","catalogue-download"].includes(hash)?"why-choose":factoryGroups.find(x=>x[1]===hash)?.[1]||"manufacturing"};
  const [group,set]=useState(resolve);
  useEffect(()=>{const sync=()=>set(resolve());window.addEventListener("hashchange",sync);return()=>window.removeEventListener("hashchange",sync)},[]);
  return h("div",{className:"factory-index"},
    h("header",{className:"factory-mast"},h("div",null,h("p",null,"Manufacturing in Bengaluru"),h("h1",null,"The workshop.")),h("img",{src:"/images/factory-layout-horizontal.webp",alt:"Safina factory floor"})),
    h("nav",{"aria-label":"Factory index"},factoryGroups.map(([label,key])=>h("a",{key,href:"#"+key,"aria-current":group===key?"location":undefined,onClick:e=>{e.preventDefault();history.pushState(null,"","#"+key);set(key)}},label))),
    h("div",{className:"factory-content",key:group},({"manufacturing":process,"factory-tour":films,"custom-branding":finishes,"why-choose":details})[group]));
}
export function EnquiryMast(){
  if(usePhone())return h("header",{className:"enquiry-mast"},
    h("p",null,"Bulk enquiries"),h("h1",null,"Get a ",h("em",null,"quote.")),
    h("address",null,h("a",{href:"tel:+919353336030"},h(Mark,{name:"phone"}),"Call us"),h("a",{href:"mailto:safinabagsco@gmail.com"},h(Mark,{name:"Enquire"}),"Email us")));
  return h("header",{className:"enquiry-mast"},h("div",null,h("p",null,"Production enquiries"),h("h1",null,"Write to Safina.")),
    h("address",null,h("a",{href:"mailto:safinabagsco@gmail.com"},"safinabagsco@gmail.com"),h("a",{href:"tel:+919353336030"},"+91 93533 36030")));
}
