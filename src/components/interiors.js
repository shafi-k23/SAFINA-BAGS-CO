import React from "react";
const {createElement:h} = React;

export const orderStages = [
  {name:"Brief", text:"Choose a style, quantity and logo placement.", media:["image-3-480.webp","image-6-480.webp","image-5-480.webp"], alt:"Corporate, everyday and gifting backpack styles"},
  {name:"Sample", text:"Approve the colours, branding and fit on a physical sample.", media:["image-3-480.webp"], alt:"Front view of a laptop backpack"},
  {name:"Production", text:"Our Bengaluru team cuts and stitches the approved design in batches.", media:["factory-layout-vertical.webp"], alt:"The team working at sewing stations in the factory"},
  {name:"Dispatch", text:"We check the stitching and hardware before packing your order for delivery.", media:["quality check vertical.webp"], alt:"A team member inspecting a batch of bags"}
];

export function OrderTimeline() {
  return h("section",{id:"manufacturing",className:"order-timeline","aria-labelledby":"order-title"},
    h("header",null,
      h("h2",{id:"order-title"},"From brief ",h("em",null,"to delivery.")),
      h("p",null,"Founded by Mohammed Raji Alam, Safina brings over 30 years of manufacturing experience to your order.")),
    h("ol",null,orderStages.map((stage,index)=>
      h("li",{key:stage.name},
        h("div",{className:"order-image stage-"+index,role:"img","aria-label":stage.alt},
          stage.media.map(file=>h("img",{key:file,src:"/images/"+file,alt:"",loading:"lazy"}))),
        h("div",{className:"order-caption"},
          h("div",{className:"stage-heading"},h("span",{"aria-hidden":true},String(index+1).padStart(2,"0")),h("h3",null,stage.name)),
          h("p",null,stage.text))))));
}
const factoryFilms = [
  ["Fabric cutting","CuttinMachine.mp4","cutting"],
  ["Bag stitching","stitching-video1-horizontal.mp4","stitching"],
  ["Stitching in detail","stitching video2-horizontal.mp4","detail"]
];
const workshopPhotos = [
  ["Factory floor","factory-layout-horizontal.webp"],
  ["Sewing stations","factory-layout-vertical.webp"],
  ["Batch inspection","quality check vertical.webp"]
];

export function FactoryGallery() {
  return h("section",{id:"factory-tour",className:"film-library","aria-labelledby":"film-heading"},
    h("h2",{id:"film-heading"},"Inside the ",h("em",null,"workshop.")),
    h("div",{className:"film-strip"},factoryFilms.map(([name,file,slug])=>
      h("figure",{key:slug},h("video",{
        controls:true,playsInline:true,preload:"none","aria-label":name,
        poster:"/images/factory-"+slug+"-poster.webp",src:"/images/"+encodeURIComponent(file),
        onPlay:event=>{
          for (const other of event.currentTarget.closest("section").querySelectorAll("video")) {
            if (other!==event.currentTarget) other.pause();
          }
        }
      }),h("figcaption",null,h("a",{href:"/videos/"+({cutting:"cutting-machine",stitching:"bag-stitching",detail:"advanced-stitching"})[slug]},name+" ↗"))))),
    h("details",{className:"workshop-photos"},h("summary",null,"View workshop photos"),
      h("div",{className:"film-strip"},workshopPhotos.map(([name,file])=>h("figure",{key:file},
        h("img",{src:"/images/"+encodeURIComponent(file),alt:name,loading:"lazy"}),h("figcaption",null,name)))))
  );
}

const finishes = [
  ["Screen printing","Solid colours","Crisp lettering and bold, single-colour logos."],
  ["Embroidery","Raised thread","A stitched logo with depth you can feel."],
  ["Sublimation","Full colour","Detailed artwork and edge-to-edge patterns."],
  ["Custom labels","Finishing details","Woven tags, branded zip pulls and printed linings."]
];

export function BrandingGuide() {
  return h("section",{id:"custom-branding",className:"finish-guide","aria-labelledby":"finish-heading"},
    h("div",{className:"finish-intro"},h("h2",{id:"finish-heading"},"Your brand,",h("em",null," in the details.")),
      h("p",null,"Choose how your artwork appears on the bag. We’ll help you match the finish to the fabric."),
      h("a",{href:"/contact#contact"},"Discuss your artwork")),
    h("dl",null,finishes.map(([name,finish,description],i)=>h("div",{className:"finish-row",key:name},
      h("dt",null,h("span",{className:"finish-chip chip-"+i,"aria-hidden":true},"S"),name),
      h("dd",null,h("strong",null,finish),h("p",null,description)))))
  );
}
