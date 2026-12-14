// Run from repository root with sharp installed. Templates retain no-script fallback.
const fs=require('fs'), sharp=require('sharp'), zlib=require('zlib');
const read=x=>fs.readFileSync(x,'utf8');
const encode=async(src,w,h,q)=>'data:image/webp;base64,'+(await sharp(src).resize(w,h,{fit:'inside',withoutEnlargement:true}).webp({quality:q,effort:5}).toBuffer()).toString('base64');
(async()=>{
const main=await encode('assets/touch-v1.webp',740,1320,80);
const paths=['generated_posters/real_aigc_2.jpg','generated_posters/real_aigc_1.jpg','assets/v12-visual-preview/card_02_elephant.webp','assets/hub_02.jpg','assets/hub_03.jpg','assets/v12-media/pigai-screen.webp','assets/v12-media/guaishou-screen.webp','generated_posters/xianguo_real.jpg','assets/hub_11.jpg','generated_posters/chuncheng_seagull.jpg','assets/hub_29.jpg','assets/hub_25.jpg','assets/hub_27.jpg','generated_posters/opc_salon.jpg','generated_posters/opc_hall.jpg',...['yang','chen','xu','zhang','feng'].map(n=>'assets/v12-team/'+n+'.jpg')];
const tiny={};for(const src of paths) tiny[src]=await encode(src,200,166,64);
const css=read('touch-shared.css').replace('url(assets/touch-v1.webp)','var(--touch-surface)');
const code=read('touch-shared.js').replace('src="assets/touch-v1.webp"','src="${mainPhoto}"').replace('function exposure(key)', 'function exposure(key,mini=false)').replace('exposure(f.route)','exposure(f.route,true)').replace("imageSource(src,'card')","(mini && thumbs[src]) || imageSource(src,IMAGE_VARIANTS.card.has(src)?'card':'thumb')").replace('alt="" loading="eager"','alt="" loading="lazy"');
for(const name of ['v12.html','v12-mobile.html']){
const html=read('scripts/touch/'+name)
.replace('assets/hub_00.svg','data:image/svg+xml;base64,'+fs.readFileSync('assets/hub_00.svg').toString('base64'))
.replace(/<link rel="preload".*\n/,'')
.replace(/<link rel="stylesheet".*\/>/,()=>'<style>'+css+'</style>')
.replace('assets/touch-v1.webp',main)
.replace(/<script src="touch-shared.*<\/script>/,()=>'<script>const mainPhoto=document.querySelector(".v12-opening-preview img").src;document.documentElement.style.setProperty("--touch-surface","url("+mainPhoto+")");const thumbs='+JSON.stringify(tiny)+';\n'+code+'</script>');
fs.writeFileSync(name,html);
console.log(name,html.length,zlib.gzipSync(html).length,main.length,JSON.stringify(tiny).length)
}
})().catch(e=>{console.error(e);process.exitCode=1})
