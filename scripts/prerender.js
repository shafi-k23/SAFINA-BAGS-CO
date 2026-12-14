import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {dirname} from 'node:path';

const domain = 'https://www.safinabags.com';
const template = readFileSync('dist/index.html', 'utf8');
const catalogue = '/images/safina-bags-catalogue.pdf';
const pages = new Map([
  ['/', ['Custom Backpack Manufacturer in Bengaluru | Safina Bags Co.', 'Explore corporate laptop bags, school bags and travel backpacks made in Bengaluru. Order custom branded bags in bulk with delivery across India.']],
  ['/manufacturing', ['Bulk Bag Manufacturing & Custom Branding | Safina Bags Co.', 'Explore our Bengaluru bag factory, sample approval, cutting and stitching, screen printing, embroidery and private label manufacturing.']],
  ['/contact', ['Request a Bulk Backpack Quote | Safina Bags Co., Bengaluru', 'Contact Safina Bags Co. for a custom bag quote. Share your quantity, logo and preferred delivery date. Call +91 93533 36030 or email safinabagsco@gmail.com.']],
  ['/videos/cutting-machine', ['Backpack Fabric Cutting | Safina Bags Bengaluru', 'Watch the fabric cutting machine prepare panels for custom backpacks in our Bengaluru factory.']],
  ['/videos/bag-stitching', ['Bag Stitching Process | Safina Bags Bengaluru', 'See how our Bengaluru workshop team stitches backpack panels and seams for bulk orders.']],
  ['/videos/advanced-stitching', ['Backpack Stitching Details | Safina Bags Bengaluru', 'Watch detailed stitching work on our custom bags at the Safina workshop in Bengaluru.']]
]);
function render(path, [title, description]) {
  const canonical = domain + path;
  const heading = title.split(' | ')[0];
  const content = '<main class="startup"><h1>'+heading+'</h1><p>'+description+'</p><nav><a href="/">Backpacks</a> · <a href="/manufacturing">Manufacturing</a> · <a href="'+catalogue+'">Catalogue PDF</a> · <a href="/contact">Enquiries</a></nav><p><a href="mailto:safinabagsco@gmail.com">safinabagsco@gmail.com</a></p></main>';
  let html = template.replace(/<title>.*?<\/title>/,'<title>'+title+'</title>')
    .replace(/<meta name="description".*?>/,'<meta name="description" content="'+description+'">')
    .replace(/<link rel="canonical".*?>/,'<link rel="canonical" href="'+canonical+'"><meta property="og:url" content="'+canonical+'"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+description+'">')
    .replace(/<main class="startup">[\s\S]*?<\/main>/,content);
  if (path !== '/') html = html.replace(/<link rel="preload" as="image".*?>/,'');
  return Buffer.from(html);
}

for (const [path, meta] of pages) {
  const file = path === '/' ? 'dist/index.html' : 'dist'+path+'.html';
  mkdirSync(dirname(file), {recursive:true});
  writeFileSync(file, render(path,meta));
}
