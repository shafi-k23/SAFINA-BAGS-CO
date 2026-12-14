import React from "react";

const { createElement: h, useState } = React;

export function FactoryFeature() {
  const [playing, play] = useState(false);
  return h("section",{className:"factory-feature","aria-labelledby":"factory-title"},
    h("div",{className:"factory-film"},playing?
      h("video",{controls:true,autoPlay:true,playsInline:true,src:"/images/stitching-video1-horizontal.mp4","aria-label":"Backpack stitching in the Safina workshop"}):
      h("button",{type:"button",onClick:()=>play(true),"aria-label":"Play the factory stitching film"},
        h("img",{loading:"lazy",src:"/images/factory-layout-horizontal.webp",alt:"Sewing stations inside the Safina workshop"}),
        h("span",{className:"film-play"},"▶"),h("span",{className:"film-caption"},"Watch the workshop film"))),
    h("div",{className:"factory-copy"},h("p",{className:"shop-kicker"},"The Bengaluru workshop"),
      h("h2",{id:"factory-title"},"Behind the ",h("em",null,"stitch.")),
      h("p",null,"A bag starts with your brief. Our team turns it into a branded sample, then cuts, stitches and checks the full run."),
      h("dl",null,h("div",null,h("dt",null,"Standard orders"),h("dd",null,"From 100 bags per colour")),h("div",null,h("dt",null,"Branded sample"),h("dd",null,"5–7 business days"))),
      h("a",{href:"/manufacturing"},"Explore the factory"))
  );
}
