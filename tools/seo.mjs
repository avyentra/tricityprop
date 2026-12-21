// Run locally with Node 20+ before uploading the site. No dependencies.
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const arg=process.argv[2];
if(!arg)throw Error('Supply the final HTTPS website root');
const url=new URL(arg);
if(url.protocol!=='https:'||url.pathname!=='/'||url.search||url.hash||url.username||url.password||!url.hostname.includes('.'))throw Error('Expected an HTTPS origin with no path');
const live=process.argv.includes('--live');
const base=url.href, name='Tricity Properties', img=base+'images/share.jpg';
let html=readFileSync('index.html','utf8');
const schema={'@context':'https://schema.org','@graph':[
 {'@type':'WebSite','@id':base+'#website',name,url:base,inLanguage:'en-IN',publisher:{'@id':base+'#organization'}},
 {'@type':'Organization','@id':base+'#organization',name,url:base,logo:base+'images/logo.png',areaServed:['Mohali','Zirakpur','Panchkula','Kharar','New Chandigarh','Derabassi']}
]};
const block=`<!-- SITE-START -->
<link rel="canonical" href="${base}">
<meta property="og:url" content="${base}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Contemporary villa with a landscaped garden">
<meta name="twitter:image" content="${img}">
<meta name="twitter:image:alt" content="Contemporary villa with a landscaped garden">
<script type="application/ld+json">
${JSON.stringify(schema,null,2)}
</script>
<!-- SITE-END -->`;
if(!html.includes('<!-- SITE-START -->'))throw Error('SEO markers missing');
html=html.replace(/<!-- SITE-START -->[^]*?<!-- SITE-END -->/,block)
 .replace(/<meta name="robots"[^>]*>/,'<meta name="robots" content="'+(live?'index,follow,max-image-preview:large':'noindex,follow')+'">');
writeFileSync('index.html',html);
writeFileSync('robots.txt','User-agent: *\nAllow: /\n'+(live?'Sitemap: '+base+'sitemap.xml\n':''));
writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>'+base+'</loc></url>\n</urlset>\n');
console.log(live?'Indexing enabled':'Preview remains noindex',base);
// Sample detail pages stay noindex until verified inventory replaces the demo.
import {readdirSync} from 'node:fs';
for(const file of readdirSync('.').filter(f=>/-\d+\.html$/.test(f))){
 let page=readFileSync(file,'utf8').replace(/<!-- DETAIL-SEO -->[^]*?<!-- END-DETAIL-SEO -->/g,'');
 const canonical=base+file;
 page=page.replace('</head>',`<!-- DETAIL-SEO --><link rel="canonical" href="${canonical}"><meta property="og:url" content="${canonical}"><!-- END-DETAIL-SEO --></head>`);
 writeFileSync(file,page);
}
