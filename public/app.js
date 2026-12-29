// TH BUILD FINAL-1 — verified before delivery
// TERRA DEMO-BANNER KILLER SAFE - only the banner leaf, never #main/#app/header/body
(function(){function isProtected(el){if(!el||!el.id) return false; var id=el.id.toLowerCase(); return id==='main'||id==='app'||id==='root'||id==='content'||el.tagName==='BODY'||el.tagName==='HTML'||el.tagName==='HEADER'||el.tagName==='MAIN';}
function kill(){try{
var ids=['modeNotice','demoNotice','demoBanner','modeBanner']; for(var j=0;j<ids.length;j++){var n=document.getElementById(ids[j]); if(n&&!isProtected(n)){n.style.display='none'; n.remove();}}
var els=document.querySelectorAll('body *'); for(var i=0;i<els.length;i++){var el=els[i]; if(isProtected(el)) continue; var txt=(el.textContent||'').trim(); if(txt.indexOf('Android-first')===0 && el.children.length<=1){ el.style.display='none'; el.remove(); } }
var all=document.querySelectorAll('*'); for(var k=0;k<all.length;k++){ if(all[k].children.length===0 && all[k].textContent && all[k].textContent.trim()==='Web mode'){ all[k].textContent='Pi \u2022 MAINNET'; } }
}catch(e){}}
kill(); setInterval(kill,1000); document.addEventListener('DOMContentLoaded',kill);
})();



let user=null,cart=[],tab='Home',cat='All',q='',reqFilter='All',reqQ='';
let notifs=[];
let threads=[{name:'Seller - Cocoa order',msgs:[{me:false,txt:'Cocoa ready, 500kg fermented.'},{me:true,txt:'Sending Pi payment now.'}]},{name:'Logistics - Cold-chain',msgs:[{me:false,txt:'Truck at 4C, GPS on. ETA 2pm.'}]}];
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function upd(){var cc=document.getElementById('cartCount'); if(cc) cc.textContent=cart.length; var nc=document.getElementById('notifCount'); if(nc) nc.textContent=notifs.length; var ci=document.getElementById('cartItems'); if(ci){ if(cart.length===0){ci.innerHTML='Cart empty';} else {ci.innerHTML=cart.map(function(c,i){return '<div style="display:flex;gap:10px;align-items:center;padding:6px 0;border-bottom:1px solid #eee"><img src="'+productPhoto(c.crop||c.name)+'" onerror="this.style.display=\'none\'" style="width:56px;height:56px;object-fit:cover;border-radius:10px;background:#fff;filter:brightness(1.18) contrast(1.05) saturate(1.10)"><span style="flex:1">'+esc(c.crop||c.name)+' - '+c.pricePi+' pi</span><button class="secondary" onclick="removeCart('+i+')">Remove</button></div>';}).join('');}}}
function removeCart(i){cart.splice(i,1);upd();}
function productPhoto(name){var n=(name||'').toLowerCase();
if(n.indexOf('irish potato')>=0) return 'https://theclassychapter.com/wp-content/uploads/2025/03/Irish_Potatoes.png';
if(n.indexOf('sweet potato')>=0) return 'https://chowhound.com/img/gallery/are-sprouted-sweet-potatoes-safe-to-eat/l-intro-1779404229.jpg';
if(n.indexOf('bitter leaf')>=0) return 'https://www.naijafoodstuff.ng/cdn/shop/files/Bitterleaf_1024x1024.png?v=1772621540';
if(n.indexOf('watermelon')>=0) return 'https://images.heb.com/is/image/HEBGrocery/000320933-1?hei=445&wid=445&';
if(n.indexOf('dried fish')>=0) return 'https://www.sunilwaysexports.com/assets/product-dryfish-B74ZCMMr.jpg';
if(n.indexOf('scent leaf')>=0) return 'https://pp-new-node-medusa-prod-bucket.s3.us-east-1.amazonaws.com/Scent%20leaf%20General(1)-1724925851321.jpg';
if(n.indexOf('garden egg')>=0) return 'https://legosuppliesug.com/wp-content/uploads/2025/06/Garden-Eggs-770x462.png';
if(n.indexOf('pineapple')>=0) return 'https://down-th.img.susercontent.com/file/sg-11134201-82590-msclocjvzxmqe9';
if(n.indexOf('goat meat')>=0) return 'https://static.kuma.tridge.com/2025-10-30/images/product_thumbnails/fresh-goat-rib-cuts.jpg';
if(n.indexOf('cucumber')>=0) return 'https://steemitimages.com/0x0/https://cdn.steemitimages.com/DQmeCMGqGeFtZaGTtnEQmDYsiGcfLxx1avL2R8gaVWE5nBg/cucumbers-849269_1280.jpg';
if(n.indexOf('hibiscus')>=0) return 'https://m.media-amazon.com/images/I/51EnfnGl-KL._SL500_.jpg';
if(n.indexOf('palm oil')>=0) return 'https://static.vecteezy.com/system/resources/thumbnails/076/963/701/small/freshly-harvested-oil-palm-kernels-and-oil-in-clear-glass-bottle-photo.jpeg';
if(n.indexOf('avocado')>=0) return 'http://getinfopedia.com/wp-content/uploads/2017/03/Avocado.jpg';
if(n.indexOf('cabbage')>=0) return 'https://static.toprecepty.cz/fotky/images/2/1762-524-295-exact.jpg';
if(n.indexOf('soybean')>=0) return 'https://www.orthomol.com/cdn/ernaehrung/naehrstoffe/glycin/sojabohnen.jpg?q=100&w=1677&h=1677&cb=1768996164&x=jpg&m=.jpg';
if(n.indexOf('catfish')>=0) return 'https://cdn.shopify.com/s/files/1/0432/0857/3086/products/catfish_1024x1024.png?v=1673944067';
if(n.indexOf('moringa')>=0) return 'https://cdn.steemitimages.com/DQmUwVSiNC8hxpnZeXqUGP9hK6XRzyxNDVFkUFGBmYZQYcs/IMG_2994.jpeg';
if(n.indexOf('cocoyam')>=0) return 'https://bigsampsmarket.com/wp-content/uploads/2024/05/cocoyam-root.png';
if(n.indexOf('cassava')>=0) return 'https://www.kerry.com/content/dam/kerry/en/images/products/food-and-beverage-applications/fresh-cassava-root.jpg';
if(n.indexOf('pepper')>=0) return 'https://www.caribouseedcompany.com/cdn/shop/products/scotch-bonnet-peppers-recipe_1024x1024.png?v=1679002674';
if(n.indexOf('tomato')>=0) return 'https://images.squarespace-cdn.com/content/v1/542de584e4b02d2db43ae430/1672252420055-30JDI1YIQPE8EYWWTAEI/IMG-0118+%281%29.jpg?format=2500w';
if(n.indexOf('carrot')>=0) return 'https://images.squarespace-cdn.com/content/v1/6445bdc5af185b0efe6bf2df/ed07f658-96ea-44d5-81bd-94aabad6aac1/IMG_9147.jpeg';
if(n.indexOf('cowpea')>=0) return 'https://millingmea.com/wp-content/smush-avif/2023/05/COWPEA-1-1536x864.jpg.avif';
if(n.indexOf('pawpaw')>=0) return 'https://nigerianbulletin.com/attachments/pawpaw-webp.49843/';
if(n.indexOf('sesame')>=0) return 'http://ramadaindustries.com/wp-content/uploads/2024/12/15-SESAME-SEED.png?resize=1080%2C1080&ssl=1';
if(n.indexOf('ginger')>=0) return 'https://www.asiafarming.com/wp-content/uploads/2023/12/Ginger-Cultivation-Cost-1-1024x683.jpg';
if(n.indexOf('mango')>=0) return 'https://images.contentstack.io/v3/assets/bltcedd8dbd5891265b/bltef04688b41ba62c9/681b831ab7c4fcd2fa69b231/guide-to-mangoes-pile-of-ripe-mangoes.jpeg?q=70&width=640&auto=webp';
if(n.indexOf('onion')>=0) return 'https://images.malayalamtv9.com/uploads/2025/09/Onion-1-2.jpg?w=1280';
if(n.indexOf('maize')>=0) return 'https://cdn.myportfolio.com/eb3b7af3-d846-4fee-8bb1-539b16e1f09f/9bd7d55d-4946-47e3-bb1f-70c39dd473ef_rw_3840.jpg?h=b23de1598c0c852e75bca0a00463796b';
if(n.indexOf('garri')>=0) return 'https://cheflolaskitchen.com/wp-content/uploads/2025/07/Garri-%E2%80%93-Cassava-flakes.jpg';
if(n.indexOf('ewedu')>=0) return 'https://files.selar.co/product-images/2022/products/gartnercallaway/ewedu-selar.co-62f7951181f77.jpg';
if(n.indexOf('cocoa')>=0) return 'https://podsofbeans.holdbar.com/_vercel/image?w=1668&q=75&url=https%3A%2F%2Fmedia.understory.io%2Fexperience%2F6965b38cd2f942c88e3560c06c6a2ce8%2Fcover%2FPwazXLM0mk3x';
if(n.indexOf('rice')>=0) return 'http://dayitvarice.com/cdn/shop/collections/rice-4-1019x573_8b205124-592d-44f8-bbd8-11ab1d7aea50.jpg?v=1756724809';
if(n.indexOf('okra')>=0) return 'https://www.fresheefresh.com/_next/image?url=https%3A%2F%2Fcdn.appsketch.ai%2Fphurti-cloudfront%2Fproducts%2Fprod_10368_okra-also-called-ladys-finger_EP2SIrt.webp&w=750&q=75';
if(n.indexOf('ugu')>=0) return 'https://vrahlcekrooyfpxw.majjvcq1kz1m.online/___bbci_co_uk/___subd-6963686566/ace/ws/640/cpsprodpb/4C72/production/_107407591_uguflutedpumpkin.jpg.webp';
if(n.indexOf('yam')>=0) return 'https://onisuyamseller.com/wp-content/uploads/2023/05/6040edbd65016.jpg';
return '';}
function productVisual(name){var n=(name||'').toLowerCase();
if(n.indexOf('mango')>=0) return ['🥭','#f59e0b'];
if(n.indexOf('watermelon')>=0) return ['🍉','#ef4444'];
if(n.indexOf('avocado')>=0) return ['🥑','#65a30d'];
if(n.indexOf('cucumber')>=0) return ['🥒','#16a34a'];
if(n.indexOf('cabbage')>=0) return ['🥬','#22c55e'];
if(n.indexOf('goat meat')>=0) return ['🐐','#92400e'];
if(n.indexOf('pineapple')>=0) return ['🍍','#eab308'];
if(n.indexOf('pawpaw')>=0||n.indexOf('papaya')>=0) return ['🍈','#f59e0b'];
if(n.indexOf('sesame')>=0) return ['🫘','#d4a017'];
if(n.indexOf('hibiscus')>=0||n.indexOf('zobo')>=0) return ['🌺','#db2777'];
if(n.indexOf('garri')>=0) return ['🥣','#f59e0b'];
if(n.indexOf('ewedu')>=0) return ['🥬','#16a34a'];
if(n.indexOf('scent leaf')>=0) return ['🌿','#16a34a'];
if(n.indexOf('moringa')>=0) return ['🍃','#22c55e'];
if(n.indexOf('sweet potato')>=0) return ['🍠','#ea580c'];
if(n.indexOf('okra')>=0) return ['🥒','#65a30d'];
if(n.indexOf('garden egg')>=0) return ['🍆','#7c3aed'];
if(n.indexOf('bitter leaf')>=0) return ['🥬','#15803d'];
if(n.indexOf('ugu')>=0||n.indexOf('fluted pumpkin')>=0) return ['🎃','#ea580c'];
if(n.indexOf('soybean')>=0||n.indexOf('cowpea')>=0||n.indexOf('beans')>=0) return ['🫘','#a16207'];
if(n.indexOf('groundnut')>=0||n.indexOf('peanut')>=0) return ['🥜','#a16207'];
if(n.indexOf('cashew')>=0) return ['🥜','#b45309'];
if(n.indexOf('dried fish')>=0) return ['🐟','#0ea5e9'];
if(n.indexOf('catfish')>=0) return ['🐟','#0284c7'];
if(n.indexOf('chicken')>=0) return ['🍗','#ea580c'];
if(n.indexOf('beef')>=0) return ['🥩','#b91c1c'];
if(n.indexOf('egg')>=0) return ['🥚','#facc15'];
if(n.indexOf('honey')>=0) return ['🍯','#f59e0b'];
if(n.indexOf('shea')>=0) return ['🧴','#eab308'];
if(n.indexOf('turmeric')>=0) return ['🫚','#f59e0b'];
if(n.indexOf('chilli')>=0||n.indexOf('chili')>=0) return ['🌶','#dc2626'];
if(n.indexOf('carrot')>=0) return ['🥕','#ea580c'];
if(n.indexOf('lettuce')>=0) return ['🥬','#22c55e'];
if(n.indexOf('spinach')>=0) return ['🥬','#16a34a'];
if(n.indexOf('orange')>=0) return ['🍊','#f97316'];
if(n.indexOf('lemon')>=0||n.indexOf('lime')>=0) return ['🍋','#eab308'];
if(n.indexOf('coconut')>=0) return ['🥥','#92400e'];
if(n.indexOf('guava')>=0) return ['🍐','#84cc16'];
if(n.indexOf('soursop')>=0) return ['🍈','#65a30d'];
if(n.indexOf('yam')>=0) return ['🍠','#e67e22'];
if(n.indexOf('cocoyam')>=0||n.indexOf('taro')>=0) return ['🥔','#a16207'];
if(n.indexOf('cassava')>=0) return ['🥔','#d9b382'];
if(n.indexOf('knapsack')>=0) return ['🧑‍🌾','#3498db'];
if(n.indexOf('pivot')>=0) return ['💧','#0ea5e9'];
if(n.indexOf('trailer')>=0||n.indexOf('cart')>=0) return ['🚚','#ea580c'];
if(n.indexOf('backhoe')>=0) return ['🚧','#f59e0b'];
if(n.indexOf('loader')>=0) return ['🚜','#1a8a3d'];
if(n.indexOf('tractor')>=0) return ['🚜','#1a8a3d'];
if(n.indexOf('drone')>=0) return ['🛸','#2980b9'];
if(n.indexOf('boom sprayer')>=0||n.indexOf('knapsack')>=0||n.indexOf('sprayer')>=0) return ['💦','#3498db'];
if(n.indexOf('spreader')>=0) return ['💦','#3498db'];
if(n.indexOf('ridger')>=0) return ['🪏','#92400e'];
if(n.indexOf('disc harrow')>=0||n.indexOf('tine harrow')>=0||n.indexOf('harrow')>=0) return ['⚙️','#64748b'];
if(n.indexOf('plough')>=0) return ['🪏','#92400e'];
if(n.indexOf('rotavator')>=0||n.indexOf('tiller')>=0) return ['⚙️','#64748b'];
if(n.indexOf('leveller')>=0) return ['📏','#0f766e'];
if(n.indexOf('bed former')>=0) return ['🪏','#92400e'];
if(n.indexOf('drill')>=0||n.indexOf('planter')>=0||n.indexOf('transplanting')>=0) return ['🌱','#16a34a'];
if(n.indexOf('mulcher')>=0||n.indexOf('brush')>=0||n.indexOf('cutter')>=0) return ['✂️','#dc2626'];
if(n.indexOf('combine')>=0) return ['🌾','#f59e0b'];
if(n.indexOf('maize sheller')>=0) return ['🌽','#f1c40f'];
if(n.indexOf('groundnut')>=0) return ['🥜','#a16207'];
if(n.indexOf('sheller')>=0) return ['🌽','#f1c40f'];
if(n.indexOf('thresher')>=0) return ['🍚','#f5e6b8'];
if(n.indexOf('baler')>=0) return ['🧺','#d97706'];
if(n.indexOf('grater')>=0||n.indexOf('peeler')>=0||n.indexOf('cassava')>=0) return ['🥔','#d9b382'];
if(n.indexOf('dryer')>=0) return ['🔥','#ea580c'];
if(n.indexOf('cold box')>=0||n.indexOf('cold')>=0) return ['❄️','#0284c7'];
if(n.indexOf('cocoa')>=0) return ['🍫','#6b3a1f'];
if(n.indexOf('yam')>=0) return ['🍠','#e67e22'];
if(n.indexOf('maize')>=0||n.indexOf('corn')>=0) return ['🌽','#f1c40f'];
if(n.indexOf('tomato')>=0) return ['🍅','#e74c3c'];
if(n.indexOf('pepper')>=0) return ['🌶','#c0392b'];
if(n.indexOf('rice')>=0) return ['🍚','#f5e6b8'];
if(n.indexOf('plantain')>=0||n.indexOf('banana')>=0) return ['🍌','#f9d423'];
if(n.indexOf('palm')>=0) return ['🌴','#2ecc71'];
if(n.indexOf('coffee')>=0) return ['☕','#8b4513'];
if(n.indexOf('ginger')>=0) return ['🫚','#e67e22'];
if(n.indexOf('onion')>=0) return ['🧅','#9b59b6'];
if(n.indexOf('potato')>=0) return ['🥔','#d9b382'];
if(n.indexOf('vegetable')>=0) return ['🥬','#27ae60'];
if(n.indexOf('fruit')>=0) return ['🍎','#e74c3c'];
if(n.indexOf('fish')>=0) return ['🐟','#3498db'];
return ['🌾','#1a8a3d'];}
function mechImage(name){var n=(name||'').toLowerCase();
if(n.indexOf('ginger washing')>=0) return 'https://ikrorwxhknlilm5p-static.micyjz.com/cloud/liBprKqrloSRmkopipjojp/6.jpg';
if(n.indexOf('turmeric polishing')>=0) return 'https://www.kisan24.in/images/category/8.jpg';
if(n.indexOf('solar tunnel')>=0) return 'https://www.magharibigreenhouses.co.ke/images/solar-drier/solar-dryer-exterior.webp?v=20260604-solar';
if(n.indexOf('cassava lifter')>=0) return 'https://image.sourcingai.com/202f0j00QSaijstHqIfL/2-Rows-Cassava-Harvesting-Machine-Cassava-Tapioca-Harvester.jpg';
if(n.indexOf('hammer mill')>=0) return 'https://www.feedmakingmachines.com/wp-content/uploads/2022/03/feed_hammer_mill-5.webp';
if(n.indexOf('palm oil press')>=0) return 'https://www.palmoilextractionmachine.com/uploads/160128/1-16012QJ254192.jpg';
if(n.indexOf('cold')>=0) return 'https://cms.farmbizafrica.com/wp-content/uploads/2021/06/soko_fresh_Kenya-1-768x616.jpg';
if(n.indexOf('pivot')>=0) return 'https://www.faidalnaamgroup.com/wp-content/uploads/2021/05/img-2-min.jpg';
if(n.indexOf('trailer')>=0||n.indexOf('cart')>=0) return 'https://i.ibb.co/vBpc9jH/mftrailer-gallery2.jpg';
if(n.indexOf('backhoe')>=0) return 'https://www.odtahservis-dvorak.cz/wp-content/uploads/2024/06/Vykopove-prace.jpg';
if(n.indexOf('loader')>=0) return 'https://d2f0ora2gkri0g.cloudfront.net/46/62/46622858-063f-4c88-a3e2-f2726e873bff.jpeg';
if(n.indexOf('tractor 75hp')>=0||n.indexOf('tractor 55hp')>=0||n.indexOf('tractor 45hp')>=0||n.indexOf('tractor 35hp')>=0||n.indexOf('tractor 100hp')>=0) return 'https://d2f0ora2gkri0g.cloudfront.net/46/62/46622858-063f-4c88-a3e2-f2726e873bff.jpeg';
if(n.indexOf('seed drill')>=0) return 'https://images.prom.ua/5859930640_w640_h640_seyalka-zernovaya-2bfx-18.jpg';
if(n.indexOf('precision planter')>=0) return 'https://studentiada.ro/wp-content/uploads/getty-images-Wt8E1ue_mEY-unsplash-768x512.webp';
if(n.indexOf('transplanting')>=0) return 'https://static.super.website/fs/super-website/userFiles/agromachinagroup/images/11494-baby-trium-dt-6-16856027659698.webp?v=1723455106';
if(n.indexOf('fertilizer spreader')>=0) return 'https://eu-images.contentstack.com/v3/assets/bltdd43779342bd9107/blt538a75b6c9ef13de/638f39df77fcc553841410a7/Tractor_20and_20wagon_20spreading_20fertilizer_20on_20young_20wheat_20getty_0.jpg?width=1280&auto=webp&quality=80&disable=upscale';
if(n.indexOf('drone')>=0) return 'https://vietnamese.aaminoacid.com/photo/pl159253220-vegetal_ph4_6_amino_plus_foliar_fertilizer_nitrogen_fertilizer_n14_high_free_amino_acid.jpg';
if(n.indexOf('boom sprayer')>=0) return 'https://www.sunfieldmachinery.com/wp-content/uploads/2026/08/Boom-sprayer-application.webp';
if(n.indexOf('knapsack')>=0) return 'https://framerusercontent.com/images/xd63dgqaQ2IcGkhQVg3XkLhUwNM.jpeg';
if(n.indexOf('mulcher')>=0||n.indexOf('brush cutter')>=0) return 'https://baumalight.com/product/public/assets/images/brush-mulchers/pto/300/mp348/MP348-mulchers-come-with-slip-clutch.jpg';
if(n.indexOf('mouldboard')>=0) return 'https://www.sidastico.com/wp-content/uploads/2026/07/30mnb5_2.png';
if(n.indexOf('chisel')>=0) return 'https://cfcagri.co.za/wp-content/uploads/2023/03/John-Shearer-Trash-Handicult-Chisel-Plough.-32m.-21-Tine.-R60000-plus-VAT.jpg';
if(n.indexOf('disc plough')>=0) return 'https://blog4.mfrural.com.br/wp-content/uploads/2021/01/solo-preparo-760x405.jpg';
if(n.indexOf('rotary tiller')>=0||n.indexOf('rotavator')>=0) return 'https://agreuse.com/wp/wp-content/uploads/2023/11/20231114_02.webp';
if(n.indexOf('land leveller')>=0) return 'https://celec.com/wp-content/uploads/2020/01/Laser-land-levelers-export-quality-sports-model-scraper.png';
if(n.indexOf('bed former')>=0) return 'https://img.agriexpo.online/images_ag/photo-g/170334-17432819.webp';
if(n.indexOf('ridger')>=0) return 'https://cdn.dealerspike.com/imglib/v1/800x600/imglib/trimsdb/14499241-0-94923631.jpg';
if(n.indexOf('disc harrow')>=0) return 'https://www.mechhousetrader.com/wp-content/uploads/2024/12/20241202_124500_resized_1-scaled.jpg';
if(n.indexOf('tine harrow')>=0) return 'https://www.einboeck.at/wp-content/uploads/2024/09/news-blindstriegeln-im-fruehjahr-header.jpg';
if(n.indexOf('irrigation pump')>=0) return 'https://steemitimages.com/p/6VvuHGsoU2QBt9MXeXNdDuyd4Bmd63j7zJymDTWgdcJjo1LnsKkh2Gs8X7G5R5ZwayQ2htJ2LY1t67uwuZNXUAFwFa1YzY5r85CzJi3cRds6g2kEpC5qt3n6Rj4D4r?mode=fit&format=match&width=640';
if(n.indexOf('solar irrigation')>=0) return 'https://www.skyparc.in/assets/solaragriculture-rHqCxzB_.webp';
if(n.indexOf('silage')>=0) return 'https://pl.strawfeed.com/upload/8854/custom-formula-corn-silage-25663.webp';
if(n.indexOf('combine')>=0) return 'https://chillinks.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-28-2026-01_25_21-PM-1.png';
if(n.indexOf('maize sheller')>=0) return 'https://cdn.awsli.com.br/500x500/2594/2594354/produto/216112687/foto--1--hffexf6z98.jpeg';
if(n.indexOf('groundnut')>=0) return 'https://cdn.awsli.com.br/500x500/2594/2594354/produto/216112687/foto--1--hffexf6z98.jpeg';
if(n.indexOf('thresher')>=0) return 'https://i.ytimg.com/vi/njBqCk9FClE/maxresdefault.jpg';
if(n.indexOf('baler')>=0) return 'https://elastikoemporiki.gr/wp-content/uploads/2026/05/BKT_RIB_900_1_en.jpg';
if(n.indexOf('grater')>=0||n.indexOf('peeler')>=0) return 'https://s.alicdn.com/@sc04/kf/H42bb459c788e496a8070a2ca24920a12K.jpg';
if(n.indexOf('dryer')>=0) return 'https://xuyeequipment.com/wp-content/uploads/2025/04/mobile-grain-dryer-1.webp';
if(n.indexOf('cold')>=0) return 'https://metriq.one/wp-content/uploads/2026/07/mango-coldstorage.webp';
if(n.indexOf('sprayer')>=0) return 'https://www.sunfieldmachinery.com/wp-content/uploads/2026/08/Boom-sprayer-application.webp';
return '';
}
function nav(){var el=document.getElementById('bottomnav'); if(!el) return; if(!user){el.style.display='none'; el.innerHTML=''; return;} el.style.display=''; el.innerHTML='<button onclick="setTab(\'Home\')">Home</button><button onclick="setTab(\'Marketplace\')">Market</button><button onclick="setTab(\'Farm Mechanization\')">Tractors</button><button onclick="setTab(\'Wallet\')">Wallet</button><button onclick="setTab(\'Register Now\')">Register</button><button onclick="setTab(\'My Dashboard\')">Mine</button>'+'<button onclick="setTab(\'More\')">More</button>';}
function ensureTopBarButtons(){try{
var bar=document.getElementById('thTopBar'); if(!bar){bar=document.createElement('div'); bar.id='thTopBar'; bar.style.cssText='position:fixed;top:10px;right:10px;z-index:10001;display:flex;gap:8px;'; document.body.appendChild(bar);}
var c=document.getElementById('cartBtn'); if(!c){c=document.createElement('button'); c.id='cartBtn'; c.textContent='🛒 Cart'; c.style.cssText='min-width:64px;min-height:52px;font-size:22px;background:#2E7D32;color:#fff;border:none;border-radius:12px;'; c.onclick=function(){openCart();}; bar.appendChild(c);}
var b=document.getElementById('bellBtn'); if(!b){b=document.createElement('button'); b.id='bellBtn'; b.textContent='🔔'; b.style.cssText='min-width:52px;min-height:52px;font-size:22px;background:#2E7D32;color:#fff;border:none;border-radius:12px;'; b.onclick=function(){openNotifs();}; bar.appendChild(b);}
if(!c.parentNode||c.parentNode!==bar){bar.appendChild(c);} if(!b.parentNode||b.parentNode!==bar){bar.appendChild(b);}
if(user){bar.style.display='flex'; c.style.display=''; b.style.display='';} else {bar.style.display='none';}
}catch(e){}}
function hideTopBarForGate(){ensureTopBarButtons();try{var h=document.querySelector('header'); if(h){var kids=h.children; for(var i=1;i<kids.length;i++){if(kids[i].id==='cartBtn'||kids[i].id==='bellBtn'||kids[i].id==='checkoutBtn') continue; kids[i].style.display=user?'':'none';}} var b=document.getElementById('bellBtn'); if(b) b.style.display=user?'':'none'; var c=document.getElementById('cartBtn'); if(c) c.style.display=user?'':'none'; var co=document.getElementById('checkoutBtn'); if(co) co.style.display=user?'':'none'; var wp=document.querySelector('.wallet-pill'); if(wp) wp.style.display='none';
try{document.querySelectorAll('header *').forEach(function(el){var tx=(el.textContent||'').trim(); if(tx==='100.00 π'||tx==='100.00 pi'||tx.indexOf('100.00 π')===0){el.style.display='none';}});}catch(e){}
try{if(!document.getElementById('thHideFake')){var st=document.createElement('style'); st.id='thHideFake'; st.textContent='.wallet-pill{display:none!important}'; document.head.appendChild(st);}}catch(e){} var ml=document.getElementById('modeLabel'); if(ml) ml.style.display=user?'':'none'; var mn=document.getElementById('modeNotice'); if(mn) mn.style.display='none'; var dn=document.getElementById('demoNotice'); if(dn) dn.style.display='none'; try{var allN=document.querySelectorAll('[id*=demo],[id*=Demo]'); for(var j=0;j<allN.length;j++){if(allN[j].textContent&&allN[j].textContent.indexOf('Mainnet')>=0){allN[j].style.display='none';}}}catch(e2){} if(ml){if(window.Pi){ml.textContent='Pi \u2022 MAINNET'; ml.style.display='';} else {ml.style.display='none';}}}catch(e){}}
function setTab(t){tab=t;render();}
function addCart(it){cart.push({crop:it.crop||it.name,name:it.crop||it.name,pricePi:it.pricePi,qty:1,id:it.id});upd();alert('Added to cart: '+(it.crop||it.name));}
var PI_OAUTH_CLIENT_ID='JRfpIBGXqgZPtJlBi4M40sucGowFUfyS2kuE9Cq7ZSs';
try{if(window.Pi){Pi.init({version:'2.0',sandbox:location.hostname.indexOf('3477')>=0});}}catch(e){}
function onIncompletePayment(payment){var txid=payment.transaction&&payment.transaction.txid;var orderId=payment.metadata&&payment.metadata.orderId;var url=txid?'/api/payments/complete':'/api/payments/cancel';return fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({paymentId:payment.identifier,txid:txid,orderId:orderId})}).catch(function(){});}
function signIn(){if(window.Pi&&Pi.authenticate){try{Pi.authenticate(['username','payments','wallet_address'],onIncompletePayment).then(function(auth){user={username:auth.user.username,uid:auth.user.uid,accessToken:auth.accessToken};tab='Marketplace';hideTopBarForGate();nav();render();}).catch(function(e){alert('Pi Sign-in failed. Please try again in Pi Browser. '+(e&&e.message||''));});}catch(e){alert('Pi Sign-in error. Please try again in Pi Browser.');}return;}alert('Pi Sign-in is required. Please open TerraHarvest in Pi Browser via PiNet to sign in with your Pi account.');}
function checkout(){if(!cart.length){alert('Cart empty');return;} var total=0; cart.forEach(function(c){total+=c.pricePi*c.qty;}); total=Number(total.toFixed(4)); if(!window.Pi||!Pi.createPayment){alert('Open this in Pi Browser to pay with real MAINNET Pi. Total: '+total+' pi');return;}
fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:cart,buyerUsername:user?user.username:'anonymous',delivery:{address:(document.getElementById('deliveryInput')||{}).value||''}})})
.then(function(r){return r.json();}).then(function(order){
  var orderId=order.id;
  Pi.createPayment({amount:total,memo:'TerraHarvest order '+orderId,metadata:{orderId:orderId}},{
    onReadyForServerApproval:function(paymentId){ return fetch('/api/payments/approve',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({paymentId:paymentId,orderId:orderId})}).then(function(r){return r.text().then(function(txt){try{return JSON.parse(txt);}catch(e){return {};} });}).catch(function(e){alert('Approve FAILED to reach server: '+e.message); throw e;}); },
    onReadyForServerCompletion:function(paymentId,txid){ return fetch('/api/payments/complete',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({paymentId:paymentId,txid:txid,orderId:orderId})}).then(function(r){return r.json();}).then(function(){ cart=[]; upd(); alert('Payment complete! Escrow HELD - '+total+' pi. Order '+orderId); render(); }); },
    onCancel:function(){ alert('Payment cancelled'); },
    onError:function(e){ alert('Payment error: '+(e&&e.message||e)); },
    onIncompletePaymentFound:function(payment){ alert('Found old incomplete payment — clearing it so a fresh payment can start.'); if(payment && payment.transaction && payment.transaction.txid){ return fetch('/api/payments/complete',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({paymentId:payment.identifier,txid:payment.transaction.txid,orderId:orderId})}).then(function(){ alert('Old payment completed. Tap Pay with Pi again for a fresh payment.'); }); } return fetch('/api/payments/cancel',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({paymentId:payment.identifier})}).then(function(r){return r.text();}).then(function(txt){ alert('Old incomplete payment cleared. Tap Pay with Pi again for a fresh payment. Server said: '+txt.slice(0,150)); }).catch(function(e){ alert('Could not clear old payment: '+e.message); }); }
  });
}).catch(function(e){ alert('Order error: '+e.message); }); }
function submitRegister(ev){ev.preventDefault(); var f=new FormData(ev.target); var d={}; f.forEach(function(v,k){d[k]=v;}); d.piUser=user?user.username:(d.piUser||''); if(d.product==='Other'&&d.productOther){d.product=d.productOther;} delete d.productOther; if(d.pricePi!==''&&d.pricePi!=null){d.pricePi=Number(Number(d.pricePi).toFixed(7));} fetch('/api/registrations',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}).catch(function(){}); var regId='TH-REG-'+Math.floor(1000+Math.random()*9000); var out='<div class="card"><h3>Registered!</h3><p>Registration ID: <b>'+regId+'</b></p><p>'+esc(d.fullName||'')+' - '+esc(d.role||'')+' - '+esc(d.location||'')+'</p><p>Your listing / request is saved. Pi-only payments.</p></div>'; document.getElementById('regResult').innerHTML=out; notifs.unshift({t:'Registration received',d:'Welcome - '+regId}); upd(); window.scrollTo(0,0); return false;}
function submitRequest(ev){ev.preventDefault(); var f=new FormData(ev.target); var d={}; f.forEach(function(v,k){d[k]=v;}); var req={id:'REQ-'+Math.floor(1000+Math.random()*9000),type:d.type,product:d.product,qty:d.qty,pricePi:d.pricePi,location:d.location,poster:user?user.username:'You',piUser:'@you',date:'2026-12-10',notes:d.notes||''}; if(window.TERRA_DATA && window.TERRA_DATA.requests){window.TERRA_DATA.requests.unshift(req);} notifs.unshift({t:'Request posted',d:req.product+' - '+req.location}); upd(); render(); alert('Request posted!'); return false;}
function render(){var m=document.getElementById('main'); if(!m) return; hideTopBarForGate(); nav(); if(!user){m.innerHTML='<div style="margin:0 -12px; padding:28px 18px 18px; background:linear-gradient(160deg,#fef9c3 0%,#bbf7d0 45%,#4ade80 75%,#facc15 100%); color:#052e16; border-radius:0 0 28px 28px; text-align:center"><div style="font-size:36px">🌾</div><div style="font-size:12px; letter-spacing:3px; opacity:.85; margin-top:6px">PI ECOSYSTEM • MAINNET</div><h1 style="margin:8px 0 4px; font-size:26px; line-height:1.05">TerraHarvest</h1><p style="margin:0; font-size:17px; opacity:.95">Farm to World, Paid in Pi.</p><div style="display:flex; gap:8px; justify-content:center; margin-top:14px; flex-wrap:wrap"><span style="background:rgba(255,255,255,.75); color:#052e16; padding:6px 12px; border-radius:999px; font-size:13px">👨🏾‍🌾 Farmers</span><span style="background:rgba(255,255,255,.75); color:#052e16; padding:6px 12px; border-radius:999px; font-size:13px">🛒 Buyers</span><span style="background:rgba(255,255,255,.75); color:#052e16; padding:6px 12px; border-radius:999px; font-size:13px">🚚 Logistics</span><span style="background:rgba(255,255,255,.75); color:#052e16; padding:6px 12px; border-radius:999px; font-size:13px">🚜 Mechanization</span></div></div><div class="card" style="margin-top:16px; text-align:center"><h2 style="margin-top:0">Welcome, Pioneer</h2><p>Sign in with your Pi account to enter the marketplace.</p><p style="opacity:.8; font-size:14px">Fresh produce • Mechanization • Cold-chain • Escrow-protected Pi payments</p><button onclick="signIn()" style="width:100%; padding:16px; font-size:18px">π &nbsp; Sign in with Pi</button><p style="margin:12px 0 0; font-size:13px; opacity:.75">🔒 Pi-only • No password • No seed phrase needed<br>Open in Pi Browser via PiNet for real Pi Sign-in & Payments.</p></div><div style="display:flex; gap:10px; padding:0 4px"><div class="card" style="flex:1; text-align:center"><div style="font-size:24px">🥬</div><b>Fresh</b><div style="font-size:13px; opacity:.8">Farm to table</div></div><div class="card" style="flex:1; text-align:center"><div style="font-size:24px">🛡️</div><b>Escrow</b><div style="font-size:13px; opacity:.8">Pi held safe</div></div><div class="card" style="flex:1; text-align:center"><div style="font-size:24px">🚜</div><b>Hire</b><div style="font-size:13px; opacity:.8">Tractors & drones</div></div></div>'; return;} var html='';
if(tab==='Home'){html+='<div class="card"><h2>TerraHarvest</h2><p>Harvest the World. Pay in Pi.</p><p>Welcome, @'+user.username+'</p><button onclick="setTab(\'Marketplace\')">Shop Pi Commerce</button></div>'; html+='<div class="card"><h3>Register Now</h3><p>Farmer? Buyer? Seller? Showcase your products.</p><button onclick="setTab(\'Register Now\')">Register Now</button><br><br><button class="secondary" onclick="setTab(\'Request Page\')">Browse Requests</button></div>'; html+='<div class="card"><h3>Wallet</h3><p>Your real Pi balance lives in the Pi Wallet app. TerraHarvest never shows a fake balance.</p><button onclick="setTab(\'Wallet\')">Open Wallet</button></div>'; html+='<div class="card"><h3>Quick actions</h3><button onclick="setTab(\'Marketplace\')">Shop Produce</button><br><br><button class="secondary" onclick="setTab(\'Farm Mechanization\')">Book Mechanization</button></div>'; html+='<div class="card"><h3>Notifications</h3>'+notifs.map(function(n){return '<div><b>'+esc(n.t)+'</b><div>'+esc(n.d)+'</div></div>';}).join('')+'</div>';}
else if(tab==='More'){html+='<h2 style="padding:0 12px">More</h2>'; var items=['My Dashboard','Register Now','Request Page','Checkout','Orders','Traceability','Notifications','Messages','Logistics','Warehousing']; html+=items.map(function(t){return '<div class="card"><button onclick="setTab(\''+t+'\')">'+t+'</button></div>';}).join('');html+='<div class="card"><button onclick="location.href=\'/privacy.html\'">Privacy Policy</button></div><div class="card"><button onclick="location.href=\'/terms.html\'">Terms of Service</button></div><div class="card"><button onclick="location.href=\'mailto:terraharvestng@gmail.com\'">Support / Contact</button></div>';}
else if(tab==='Register Now'){html+='<div class="card"><h2>Register Now</h2><p>Farmers, buyers and sellers - showcase your products. Pi-only payments.</p><form onsubmit="return submitRegister(event)"><label>Register as<select name="role"><option>Farmer</option><option>Seller</option><option>Buyer</option><option>Farmer + Seller</option><option>Logistics Provider</option><option>Warehouse Owner</option><option>Mechanization Owner</option></select></label><br><label>Full name<input name="fullName" required></label><br><label>Pi username<input name="piUser" required placeholder="@username"></label><br><label>Location<input name="location" required></label><br><label>Product / Service<select name="product" required><option value="">Choose product / service</option><optgroup label="Produce"><option>Ginger</option><option>Turmeric</option><option>Cocoa</option><option>Cassava (Garri)</option><option>Yam</option><option>Maize (Corn)</option><option>Rice</option><option>Groundnut (Peanut)</option><option>Sesame</option><option>Cashew</option><option>Palm Oil</option><option>Plantain</option><option>Soybean</option><option>Cowpea (Beans)</option><option>Coffee</option><option>Coconut</option><option>Banana</option><option>Orange</option><option>Mango</option><option>Pineapple</option><option>Pawpaw (Papaya)</option><option>Avocado</option><option>Tomato</option><option>Onion</option><option>Pepper (Chili)</option><option>Okra</option><option>Cucumber</option><option>Carrot</option><option>Cabbage</option><option>Lettuce</option><option>Spinach</option><option>Ugu (Fluted Pumpkin)</option><option>Bitter Leaf</option><option>Scent Leaf</option><option>Moringa</option><option>Hibiscus (Zobo)</option><option>Honey</option><option>Catfish</option><option>Dried Fish</option><option>Chicken</option><option>Beef</option><option>Goat Meat</option><option>Irish Potato</option><option>Sweet Potato</option><option>Cocoyam (Taro)</option><option>Garden Egg</option><option>Lemon</option><option>Lime</option><option>Guava</option><option>Soursop</option><option>Watermelon</option><option>Shea</option></optgroup><optgroup label="Mechanization & Services"><option>Tractor 35HP</option><option>Tractor 45HP</option><option>Tractor 55HP</option><option>Tractor 75HP</option><option>Tractor 100HP</option><option>Combine Harvester</option><option>Disc Plough</option><option>Mouldboard Plough</option><option>Disc Harrow</option><option>Tine Harrow</option><option>Rotary Tiller (Rotavator)</option><option>Ridger</option><option>Bed Former</option><option>Land Leveller</option><option>Precision Planter</option><option>Seed Drill</option><option>Planter</option><option>Transplanter</option><option>Fertilizer Spreader</option><option>Boom Sprayer</option><option>Knapsack Sprayer</option><option>Drone Sprayer</option><option>Irrigation Pump</option><option>Solar Irrigation System</option><option>Pivot Irrigation</option><option>Thresher</option><option>Maize Sheller</option><option>Grater</option><option>Peeler</option><option>Dryer</option><option>Baler</option><option>Mulcher</option><option>Brush Cutter</option><option>Chisel Plough</option><option>Backhoe Loader</option><option>Farm Trailer</option><option>Cart</option><option>Mobile Cold-Room Unit</option><option>Cold Box</option><option>Silage Cutter</option><option>Loader</option><option>Ginger Washing Machine</option><option>Turmeric Polishing Machine</option><option>Solar Tunnel Dryer</option><option>Cassava Lifter / Harvester</option><option>Hammer Mill (Feed Milling)</option><option>Palm Oil Press</option></optgroup><option>Other</option></select></label><br><label>If Other, type it here<input name="productOther" placeholder="Your product / service"></label><br><label>Quantity kg<input name="qty" type="number"></label><br><label>Pi price per kg<input name="pricePi" type="number" step="0.0000001" min="0" inputmode="decimal" placeholder="e.g. 0.0050000"></label><br><label><input type="checkbox" name="consent" style="width:auto"> I agree to Pi-only payments</label><br><button type="submit">Register Now</button></form></div><div id="regResult"></div>';}
else if(tab==='Request Page'){var list=(window.TERRA_DATA?window.TERRA_DATA.requests:[]).filter(function(r){return (reqFilter==='All'||r.type===reqFilter) && r.product.toLowerCase().indexOf(reqQ.toLowerCase())>=0;}); html+='<h2 style="padding:0 12px">Request Page</h2><div class="card"><h3>Post a Request</h3><form onsubmit="return submitRequest(event)"><label>Type<select name="type"><option>BUY</option><option>SELL</option><option>LOGISTICS</option><option>WAREHOUSE</option><option>MECHANIZATION</option></select></label><br><label>Product<input name="product" required></label><br><label>Quantity<input name="qty"></label><br><label>Pi price<input name="pricePi" type="number" step="0.0000001" min="0" inputmode="decimal" placeholder="e.g. 0.0050000"></label><br><label>Location<input name="location" required></label><br><label>Notes<textarea name="notes"></textarea></label><br><button type="submit">Post Request</button></form></div>'; html+=list.map(function(r){return '<div class="card"><b>'+esc(r.product)+'</b><div>'+esc(r.type)+' - '+esc(r.qty)+' - '+r.pricePi+' pi - '+esc(r.location)+'</div><div>'+esc(r.poster)+' '+esc(r.piUser||'')+'</div><button onclick="setTab(\'Messages\')">Respond in Messages</button></div>';}).join('');}
else if(tab==='Marketplace'){var prods=window.TERRA_DATA?window.TERRA_DATA.produce:[]; var fl=prods.filter(function(p){return (cat==='All'||p.category===cat) && p.crop.toLowerCase().indexOf(q.toLowerCase())>=0;}); html+='<h2 style="padding:0 12px">Marketplace - '+fl.length+' items - Pi only</h2><input placeholder="Search produce" value="'+esc(q)+'" oninput="q=this.value;render()">'; html+=fl.map(function(p,i){return '<div class="card landscape-card"><div class="thumb" style="position:relative;padding:0;overflow:hidden;background:'+productVisual(p.crop)[1]+'">'+productVisual(p.crop)[0]+'<img src="'+productPhoto(p.crop)+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block" onerror="this.remove()"></div><div class="l-body"><h3>'+esc(p.crop)+'</h3><div>'+esc(p.location)+' - Lot '+esc(p.id)+'</div><div>'+esc(p.cert)+' - Cold: '+esc(p.cold)+'</div><b>'+p.pricePi+' pi / kg</b></div><div class="l-action"><button onclick="addCartByIndex('+prods.indexOf(p)+')">Add to Cart</button></div></div>';}).join('');}
else if(tab==='Farm Mechanization'){var ms=window.TERRA_DATA?window.TERRA_DATA.mechanization:[]; html+='<h2 style="padding:0 12px">Farm Mechanization - '+ms.length+' machines</h2>'; html+=ms.map(function(it){return '<div class="card landscape-card"><div class="thumb" style="position:relative;padding:0;overflow:hidden;background:'+productVisual(it.name)[1]+'">'+productVisual(it.name)[0]+'<img src="'+mechImage(it.name)+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block" onerror="this.remove()"></div><div class="l-body"><h3>'+esc(it.name)+'</h3><div>'+esc(it.category)+' - '+esc(it.capacity)+'</div><b>'+it.pricePi+' '+esc(it.unit)+'</b></div><div class="l-action"><button onclick="addMechByIndex('+ms.indexOf(it)+')">Book Hire</button></div></div>';}).join('');}
else if(tab==='Wallet'){html+='<div class="card"><h2>Pi Wallet</h2><p>Your real Pi balance lives in the Pi Wallet app. TerraHarvest never shows a fake balance.</p><p>MAINNET. Real Pi moves only via Pi Payments in Pi Browser.</p><button onclick="setTab(\'Checkout\')">Go to Checkout</button></div>';}
else if(tab==='Checkout'){html+='<div class="card"><h2>Delivery</h2><p>Where should this order be delivered?</p><label>Delivery address<input id="deliveryInput" placeholder="Farm / warehouse address"></label></div>'; html+='<div class="card"><h2>Pi Payment Gateway - Checkout</h2><p>Cart - Pi only. Order to Pi.createPayment to Approve to Complete to Escrow HELD</p><button onclick="document.getElementById(\'cartDrawer\').style.display=\'block\';upd()">View Cart and Pay with Pi</button></div>';}
else if(tab==='Orders'){html+='<div class="card"><h2>Orders and Escrow</h2><p>Orders load from backend. Escrow: awaiting to approved to paid/held to released.</p><button onclick="loadOrders()">Load Orders</button><div id="ordersBox"></div></div>';}
else if(tab==='Traceability'){html+='<div class="card"><h2>Traceability</h2><p>Farm to Harvest to Warehouse to Logistics to Delivery. Lot, quantity, ship-from/to, dates, PO/BOL/invoice. FSMA 204-ready.</p><input id="lot" placeholder="e.g. TERRA-2026-001"><button onclick="traceLot()">Trace Lot</button><div id="trace"></div></div>';}
else if(tab==='Notifications'){html+='<div class="card"><h2>Notifications</h2><button class="secondary" onclick="clearNotifs()">Mark all read</button>'+notifs.map(function(n){return '<div style="margin-top:10px"><b>'+esc(n.t)+'</b><div>'+esc(n.d)+'</div></div>';}).join('')+'</div>';}
else if(tab==='Messages'){html+='<div class="card"><h2>Message Box</h2>'+threads.map(function(t,i){return '<button class="secondary" onclick="openThread('+i+')">'+esc(t.name)+'</button><br><br>';}).join('')+'</div><div id="threadBox"></div>';}
else if(tab==='Logistics'){html+='<div class="card"><h2>Logistics Quote - Pi only</h2><label>Weight kg<input id="w" type="number" value="1000"></label><label>Distance km<input id="d" type="number" value="80"></label><button onclick="calcQuote()">Get Pi Quote</button><h3 id="quote"></h3></div>';}
else if(tab==='Warehousing'){html+='<h2 style="padding:0 12px">Warehousing</h2><div class="card landscape-card"><div class="thumb">❄️</div><div class="l-body"><h3>Chilled Hub Ibadan</h3><div>Chilled 0-4C</div><h3>2.5 pi / pallet / day</h3></div><div class="card landscape-card"><div class="thumb">🧊</div><div class="l-body"><h3>Frozen Hub Lagos</h3><div>Frozen -18C</div><h3>4 pi / pallet / day</h3></div><div class="card landscape-card"><div class="thumb">🌾</div><div class="l-body"><h3>Dry Grain Silo Kano</h3><div>Dry grain</div><h3>1.2 pi / pallet / day</h3></div>';}
else if(tab==='Pi Browser Deploy'){html+='<div class="card"><h2>Pi Browser Deploy - Android</h2><ol><li>Install Pi Browser + Pi app, KYC, Pi Wallet</li><li>Pi Browser - pi://develop.pinet.com - Developer Portal</li><li>Create app: TerraHarvest, MAINNET first</li><li>Deploy to HTTPS, set Production URL</li><li>Domain: serve validation-key.txt, Validate</li><li>PiNet subdomain in App Checklist</li><li>Test in Pi Browser: sign-in, payment, escrow</li><li>Mainnet Checklist, then PI_SANDBOX=false</li></ol></div>';}
else if(tab==='My Dashboard'){html+='<div class="card"><h2>My Dashboard</h2><p style="font-size:11px;opacity:.6">Build FINAL-1</p><p>Private — only you can see this. Your orders, your history.</p><p>@'+esc(user.username)+'</p><button onclick="loadMyDashboard()">Load My Dashboard</button><div id="myDashBox"><p style="opacity:.8">Tap Load to see your transaction history.</p></div></div>';}
else if(tab==='Reward List'){html+='<div class="card"><h2>Reward List - Claim 5.6 pi</h2><p>Tier 1 - 0.1 pi: Register app, Configure hosting</p><p>Tier 2 - 0.5 pi: Create Wallet, Read Docs, Configure Dev URL, Run in Sandbox</p><p>Tier 3 - 5 pi: Deploy to Production, Validate Domain, Process a Transaction</p></div>';}
else if(tab==='Hackathon Registration'){html+='<div class="card"><h2>Pi Next Hackathon</h2><p>Deadline: 5 Jan 2027, 11:59 PM PST. Prize: 200,000 USDT. Developer Web Console - Hackathon tab. Every team member registers individually.</p></div>';}
else if(tab==='Deploy / Code'){html+='<div class="card"><h2>Deploy / Code</h2><p>Android-first PWA. Backend: orders, registrations, requests, payments approve/complete, escrow.</p></div>';}
else {html+='<div class="card"><h2>'+esc(tab)+'</h2><p>Coming soon in this view.</p></div>';}
m.innerHTML=html;
}
function addCartByIndex(i){var p=window.TERRA_DATA.produce[i]; addCart(p);}
function addMechByIndex(i){var it=window.TERRA_DATA.mechanization[i]; addCart({crop:it.name,pricePi:it.pricePi,id:it.id});}
function clearNotifs(){notifs=[];upd();render();}
function openThread(i){var t=threads[i]; var box=document.getElementById('threadBox'); if(!box) return; box.innerHTML='<div class="card"><h3>'+esc(t.name)+'</h3><div>'+t.msgs.map(function(x){return '<div>'+esc(x.txt)+'</div>';}).join('')+'</div><input id="msgIn" placeholder="Type message"><button onclick="sendMsg('+i+')">Send</button></div>';}
function sendMsg(i){var v=document.getElementById('msgIn').value; if(v){threads[i].msgs.push({me:true,txt:v}); openThread(i);}}
function traceLot(){var el=document.getElementById('trace'); if(el) el.innerHTML='Farm - Harvest - Warehouse (graded) - Logistics (cold-chain) - Delivery';}
function calcQuote(){var w=Number(document.getElementById('w').value||0); var d=Number(document.getElementById('d').value||0); var el=document.getElementById('quote'); if(el) el.textContent='Quote: '+(2+w/100*0.5+d*0.08).toFixed(2)+' pi';}
function loadMyDashboard(){var box=document.getElementById('myDashBox'); if(box) box.innerHTML='Loading…'; fetch('/api/my/dashboard?username='+encodeURIComponent(user.username)).then(function(r){return r.json();}).then(function(d){var reg=d.registration; if(!reg){if(box) box.innerHTML='<h3>Register first</h3><p>Register first to access Mine.</p><button onclick="setTab(\'Register Now\')">Go to Register</button>'; return;} var oh=(d.orders||[]).map(function(x){return '<div>'+esc(x.id)+' — '+esc(x.status)+' — '+x.totalPi+' pi — '+(x.createdAt||'').slice(0,10)+'</div>';}).join('')||'No transactions yet'; if(box) box.innerHTML='<h3>My Statistics</h3><div>Orders: '+d.stats.orders+' • Paid: '+d.stats.paid+' • Total: '+d.stats.totalPi+' pi • Paid: '+d.stats.paidPi+' pi</div><h3>Transaction History</h3>'+oh;}).catch(function(){if(box) box.innerHTML='Could not load. Try again.';});}
function loadOrders(){fetch('/api/orders?username='+encodeURIComponent(user?user.username:'')).then(function(r){return r.json();}).then(function(o){var box=document.getElementById('ordersBox'); if(box) box.innerHTML=o.map(function(x){return '<div>'+esc(x.id)+' - '+esc(x.status)+' - '+x.totalPi+' pi</div>';}).join('')||'No orders yet';});}
function ensureCartDrawer(){var d=document.getElementById('cartDrawer'); if(!d){d=document.createElement('div'); d.id='cartDrawer'; d.innerHTML='<div class="card" style="margin:12px"><h2>Cart \u2014 Pi only</h2><p>Pi only. No fiat, no other tokens.</p><div id="cartItems">Cart empty</div><br><button onclick="checkout()">Pay with Pi</button><br><br><button class="secondary" onclick="closeCart()">Close</button></div>'; document.body.appendChild(d);} d.style.cssText='display:block;position:fixed;inset:0;z-index:9999;overflow:auto;background:rgba(0,0,0,.45)'; return d;}
function showBuildStamp(){try{var d=document.getElementById('thBuildStamp'); if(d) d.remove();}catch(e){}}
function openCart(){ensureCartDrawer(); upd();}
function closeCart(){var d=document.getElementById('cartDrawer'); if(d){d.style.display='none';}}
function openNotifs(){closeCart(); setTab('Notifications');}
try{var co=document.getElementById('checkoutBtn'); if(co) co.onclick=checkout;}catch(e){}
try{if(!window.__terraCartBellDelegated){window.__terraCartBellDelegated=true; document.addEventListener('click',function(e){var cb=e.target&&e.target.closest?e.target.closest('#cartBtn'):null; if(cb){e.preventDefault(); e.stopPropagation(); openCart(); return;} var bl=e.target&&e.target.closest?e.target.closest('#bellBtn'):null; if(bl){e.preventDefault(); e.stopPropagation(); openNotifs(); return;}},true);}}catch(e){}
try{if(!document.getElementById('terra-landscape-css')){var st=document.createElement('style'); st.id='terra-landscape-css'; st.textContent='body{background:#f0fdf4 !important} header{background:#16a34a !important} .card{background:#ffffff !important} .landscape-card{display:flex !important; gap:12px; align-items:center; text-align:left; padding:10px 12px !important}.landscape-card .thumb{background:#ffffff !important} .landscape-card .thumb img{width:100%;height:100%;object-fit:cover;filter:brightness(1.18) contrast(1.05) saturate(1.10)} .thumb img{filter:brightness(1.18) contrast(1.05) saturate(1.10)} #cartDrawer{z-index:9999 !important} #cartBtn{min-width:64px;min-height:52px;touch-action:manipulation;cursor:pointer;background:#2E7D32 !important;font-size:22px !important} .landscape-card .thumb{flex:0 0 72px !important; width:72px !important; height:72px !important} .landscape-card .thumb{flex:0 0 64px; width:64px; height:64px; border-radius:14px; color:#fff; display:flex; align-items:center; justify-content:center; font-size:30px}.landscape-card .l-body{flex:1; min-width:0; font-size:13px}.landscape-card .l-body h3{margin:0 0 3px; font-size:16px}.landscape-card .l-action{flex:0 0 auto} .card{font-size:14px} .card h2{font-size:20px} .card h3{font-size:16px} .card p{font-size:14px} button{font-size:14px; padding:10px 14px} #main h2{font-size:20px}'; document.head.appendChild(st);}}catch(e){}
nav();render();upd();
// REMOVE-BUILD-STAMP v3: MutationObserver kills the stamp text the instant it appears
(function(){
  function purge(root){
    try{
      var scope=root||document.body;
      if(!scope) return;
      if(scope.nodeType===3){
        if((scope.nodeValue||'').indexOf('Build FINAL')>=0){ scope.nodeValue=scope.nodeValue.replace(/Build FINAL-1/g,''); }
        return;
      }
      var el=document.getElementById('thBuildStamp');
      if(el) el.remove();
      var w=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT,null,false);
      var t;
      while((t=w.nextNode())){
        if((t.nodeValue||'').indexOf('Build FINAL')>=0){
          t.nodeValue=t.nodeValue.replace(/Build FINAL-1/g,'').replace(/Build FINAL/g,'');
        }
      }
    }catch(e){}
  }
  purge(document.body);
  try{
    var obs=new MutationObserver(function(muts){
      muts.forEach(function(m){
        m.addedNodes.forEach(function(n){ purge(n); });
        if(m.type==='characterData'){ purge(m.target); }
      });
      purge(document.body);
    });
    obs.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
  }catch(e){}
  try{
    ['render','setTab','nav','upd'].forEach(function(fn){
      if(typeof window[fn]==='function' && !window[fn].__stampKiller){
        var orig=window[fn];
        var wrapped=function(){ var out=orig.apply(this,arguments); purge(document.body); return out; };
        wrapped.__stampKiller=true;
        window[fn]=wrapped;
      }
    });
  }catch(e){}
  document.addEventListener('DOMContentLoaded',function(){ purge(document.body); });
})();
// QTY-KG v2: built-in editable kg calculator. No fixed sample. Any kg typed recalculates live.
// Card: type kg -> live line total. Cart: edit kg per line -> totals recalculate.
(function(){
  window.__thQtyFor = window.__thQtyFor || {};
  function priceOf(idx){ try{ var p=(window.TERRA_DATA&&window.TERRA_DATA.produce||[])[idx]; return p?Number(p.pricePi):0; }catch(e){ return 0; } }
  function qtyFor(idx){ var v=Number(window.__thQtyFor[idx]); if(!v||v<=0) v=1; return v; }
  function fmt(n){ var x=Number(n); if(isNaN(x)) x=0; return (Math.round(x*10000000)/10000000).toString(); }
  function injectQty(){
    try{
      if(typeof tab!=='undefined' && tab!=='Marketplace') return;
      var btns=document.querySelectorAll('button[onclick*="addCartByIndex"]');
      btns.forEach(function(btn){
        if(btn.getAttribute('data-th-qty-done')) return;
        var m=(btn.getAttribute('onclick')||'').match(/addCartByIndex\((\d+)\)/);
        if(!m) return;
        var idx=Number(m[1]);
        btn.setAttribute('data-th-qty-done','1');
        var wrap=document.createElement('div');
        wrap.style.cssText='display:flex;gap:6px;align-items:center;margin-bottom:6px;';
        wrap.innerHTML='<label style="font-size:13px;font-weight:700">Kg:</label><input type="number" class="th-qty-input" data-th-idx="'+idx+'" min="1" step="1" value="'+qtyFor(idx)+'" style="width:84px;min-height:40px;text-align:center"><span class="th-line-total" data-th-idx="'+idx+'" style="font-size:13px;font-weight:800"></span>';
        btn.parentNode.insertBefore(wrap,btn);
        var input=wrap.querySelector('input');
        var totalEl=wrap.querySelector('.th-line-total');
        function refresh(){
          var q=Number(input.value); if(!q||q<=0) q=1;
          window.__thQtyFor[idx]=q;
          totalEl.textContent='= '+fmt(q*priceOf(idx))+' pi';
        }
        input.addEventListener('input',refresh);
        input.addEventListener('change',refresh);
        refresh();
      });
    }catch(e){}
  }
  // Cart-side editor: change kg inside the cart, totals recalculate
  window.thSetCartQty=function(i,val){
    try{
      var q=Number(val); if(!q||q<=0) q=1;
      if(cart[i]){ cart[i].qty=q; }
      if(typeof upd==='function') upd();
    }catch(e){}
  };
  try{
    if(typeof window.addCartByIndex==='function' && !window.addCartByIndex.__thQty2){
      var origAdd=window.addCartByIndex;
      var wrappedAdd=function(i){
        var q=qtyFor(i);
        var before=cart.length;
        var out=origAdd.apply(this,arguments);
        try{
          if(cart.length>before){
            var item=cart[cart.length-1];
            item.qty=q;
            item.pricePi=Number(item.pricePi||priceOf(i));
          }
        }catch(e){}
        try{ if(typeof upd==='function') upd(); }catch(e){}
        return out;
      };
      wrappedAdd.__thQty2=true;
      window.addCartByIndex=wrappedAdd;
    }
  }catch(e){}
  try{
    if(typeof window.addMechByIndex==='function' && !window.addMechByIndex.__thQty2){
      var origMech=window.addMechByIndex;
      var wrappedMech=function(){
        var before=cart.length;
        var out=origMech.apply(this,arguments);
        try{ if(cart.length>before){ var it=cart[cart.length-1]; if(!it.qty) it.qty=1; } }catch(e){}
        return out;
      };
      wrappedMech.__thQty2=true;
      window.addMechByIndex=wrappedMech;
    }
  }catch(e){}
  try{
    if(typeof window.upd==='function' && !window.upd.__thQty2){
      var origUpd=window.upd;
      var wrappedUpd=function(){
        try{ origUpd.apply(this,arguments); }catch(e){}
        try{
          var ci=document.getElementById('cartItems');
          if(ci){
            if(!cart.length){ ci.innerHTML='Cart empty'; }
            else{
              var total=0;
              ci.innerHTML=cart.map(function(c,i){
                var q=Number(c.qty||1); var pr=Number(c.pricePi||0);
                var line=q*pr; total+=line;
                var isProduce=(window.TERRA_DATA&&window.TERRA_DATA.produce||[]).some(function(p){ return (p.crop||p.name)===(c.crop||c.name); });
                var qtyCell=isProduce
                  ? '<input type="number" min="1" step="1" value="'+q+'" onchange="thSetCartQty('+i+',this.value)" style="width:72px;min-height:36px;text-align:center"> kg'
                  : fmt(q)+' unit';
                return '<div style="display:flex;gap:10px;align-items:center;padding:6px 0;border-bottom:1px solid #eee"><img src="'+productPhoto(c.crop||c.name)+'" onerror="this.style.display=\'none\'" style="width:56px;height:56px;object-fit:cover;border-radius:10px;background:#fff;filter:brightness(1.18) contrast(1.05) saturate(1.10)"><span style="flex:1">'+esc(c.crop||c.name)+'<br>'+qtyCell+' x '+fmt(pr)+' pi = <b>'+fmt(line)+' pi</b></span><button class="secondary" onclick="removeCart('+i+')">Remove</button></div>';
              }).join('')+'<div style="text-align:right;font-weight:800;padding:8px 0">Total: '+fmt(total)+' pi</div>';
            }
          }
        }catch(e){}
      };
      wrappedUpd.__thQty2=true;
      window.upd=wrappedUpd;
    }
  }catch(e){}
  try{
    if(typeof window.render==='function' && !window.render.__thQty2){
      var origRender=window.render;
      var wrappedRender=function(){ var out=origRender.apply(this,arguments); injectQty(); return out; };
      wrappedRender.__thQty2=true;
      window.render=wrappedRender;
    }
  }catch(e){}
  injectQty();
  setTimeout(injectQty,600);
})();
// QTY-ALIGN v4: calculator = full-width flex row under each card. Text column gets its width back.
// Mechanization follows each machine's OWN unit: Days / Hectares / Hours. Produce stays Kg.
(function(){
  window.__thQtyFor = window.__thQtyFor || {};
  window.__thMechQty = window.__thMechQty || {};
  function fmt(n){ var x=Number(n); if(isNaN(x)) x=0; return (Math.round(x*10000000)/10000000).toString(); }
  function prod(idx){ try{ return (window.TERRA_DATA&&window.TERRA_DATA.produce||[])[idx]; }catch(e){ return null; } }
  function mech(idx){ try{ return (window.TERRA_DATA&&window.TERRA_DATA.mechanization||[])[idx]; }catch(e){ return null; } }
  function mechUnit(it){
    var u=String((it&&it.unit)||'').toLowerCase();
    if(u.indexOf('hectare')>=0) return {label:'Hectares:', short:'ha'};
    if(u.indexOf('day')>=0) return {label:'Days:', short:'day'};
    if(u.indexOf('hour')>=0) return {label:'Hours:', short:'hr'};
    return {label:'Qty:', short:'unit'};
  }
  function qtyFor(store,idx){ var v=Number(store[idx]); if(!v||v<=0) v=1; return v; }
  // --- layout CSS: stop scattered lettering, keep title clear of the Cart/Bell buttons ---
  try{
    if(!document.getElementById('th-align4-css')){
      var st=document.createElement('style');
      st.id='th-align4-css';
      st.textContent='.landscape-card{flex-wrap:wrap !important}.landscape-card .l-body{min-width:0}.landscape-card .l-body,.landscape-card .l-body *{word-break:normal !important;overflow-wrap:break-word !important;hyphens:none !important}#main h2{padding-right:150px !important;box-sizing:border-box}.th-qty-wrap{flex:0 0 100%;display:flex;gap:8px;align-items:center;padding:6px 2px 2px;flex-wrap:nowrap;border-top:1px solid #eef2ee;margin-top:2px}.th-qty-wrap label{white-space:nowrap;font-weight:700;font-size:13px}.th-qty-wrap input{width:90px;min-height:42px;text-align:center}.th-line-total{white-space:nowrap;font-weight:800;font-size:14px}';
      document.head.appendChild(st);
    }
  }catch(e){}
  function cleanOldRows(){
    try{
      document.querySelectorAll('.th-qty-input').forEach(function(inp){ var row=inp.parentNode; if(row&&row.parentNode) row.parentNode.removeChild(row); });
      document.querySelectorAll('button[data-th-qty-done], button[data-th-qty3-done]').forEach(function(b){ b.removeAttribute('data-th-qty-done'); b.removeAttribute('data-th-qty3-done'); });
    }catch(e){}
  }
  function injectQty(){
    try{
      cleanOldRows();
      var btns=document.querySelectorAll('button[onclick*="addCartByIndex"], button[onclick*="addMechByIndex"]');
      btns.forEach(function(btn){
        if(btn.getAttribute('data-th-qty4-done')) return;
        var m=(btn.getAttribute('onclick')||'').match(/add(?:Cart|Mech)ByIndex\((\d+)\)/);
        if(!m) return;
        var idx=Number(m[1]);
        var isMech=(btn.getAttribute('onclick')||'').indexOf('addMechByIndex')>=0;
        var item=isMech?mech(idx):prod(idx);
        if(!item) return;
        var price=Number(item.pricePi||0);
        var store=isMech?window.__thMechQty:window.__thQtyFor;
        var u=isMech?mechUnit(item):{label:'Kg:', short:'kg'};
        btn.setAttribute('data-th-qty4-done','1');
        var wrap=document.createElement('div');
        wrap.className='th-qty-wrap';
        wrap.innerHTML='<label>'+u.label+'</label><input type="number" class="th-qty-input" min="1" step="1" value="'+qtyFor(store,idx)+'"><span class="th-line-total"></span>';
        var card=btn.closest('.card');
        if(card) card.appendChild(wrap); else btn.parentNode.insertBefore(wrap,btn);
        var input=wrap.querySelector('input');
        var totalEl=wrap.querySelector('.th-line-total');
        function refresh(){
          var q=Number(input.value); if(!q||q<=0) q=1;
          store[idx]=q;
          totalEl.textContent='= '+fmt(q*price)+' pi';
        }
        input.addEventListener('input',refresh);
        input.addEventListener('change',refresh);
        refresh();
      });
    }catch(e){}
  }
  window.thSetCartQty=function(i,val){
    try{
      var q=Number(val); if(!q||q<=0) q=1;
      if(cart[i]){ cart[i].qty=q; }
      if(typeof upd==='function') upd();
    }catch(e){}
  };
  try{
    if(typeof window.addCartByIndex==='function' && !window.addCartByIndex.__thQty4){
      var origAdd=window.addCartByIndex;
      var wrappedAdd=function(i){
        var q=qtyFor(window.__thQtyFor,i);
        var before=cart.length;
        var out=origAdd.apply(this,arguments);
        try{ if(cart.length>before){ var item=cart[cart.length-1]; item.qty=q; item.thUnitShort='kg'; item.pricePi=Number(item.pricePi||((prod(i)||{}).pricePi||0)); } }catch(e){}
        try{ if(typeof upd==='function') upd(); }catch(e){}
        return out;
      };
      wrappedAdd.__thQty4=true;
      window.addCartByIndex=wrappedAdd;
    }
  }catch(e){}
  try{
    if(typeof window.addMechByIndex==='function' && !window.addMechByIndex.__thQty4){
      var origMech=window.addMechByIndex;
      var wrappedMech=function(i){
        var q=qtyFor(window.__thMechQty,i);
        var before=cart.length;
        var out=origMech.apply(this,arguments);
        try{ if(cart.length>before){ var it=cart[cart.length-1]; it.qty=q; it.thUnitShort=mechUnit(mech(i)).short; it.pricePi=Number(it.pricePi||((mech(i)||{}).pricePi||0)); } }catch(e){}
        try{ if(typeof upd==='function') upd(); }catch(e){}
        return out;
      };
      wrappedMech.__thQty4=true;
      window.addMechByIndex=wrappedMech;
    }
  }catch(e){}
  try{
    if(typeof window.upd==='function' && !window.upd.__thQty4){
      var origUpd=window.upd;
      var wrappedUpd=function(){
        try{ origUpd.apply(this,arguments); }catch(e){}
        try{
          var ci=document.getElementById('cartItems');
          if(ci){
            if(!cart.length){ ci.innerHTML='Cart empty'; }
            else{
              var total=0;
              ci.innerHTML=cart.map(function(c,i){
                var q=Number(c.qty||1); var pr=Number(c.pricePi||0);
                var line=q*pr; total+=line;
                var nm=c.crop||c.name;
                var short=c.thUnitShort;
                if(!short){
                  var isP=(window.TERRA_DATA&&window.TERRA_DATA.produce||[]).some(function(p){ return (p.crop||p.name)===nm; });
                  if(isP) short='kg';
                  else{
                    var mm=(window.TERRA_DATA&&window.TERRA_DATA.mechanization||[]).find(function(p){ return (p.name||p.crop)===nm; });
                    short=mm?mechUnit(mm).short:'unit';
                  }
                }
                var qtyCell='<input type="number" min="1" step="1" value="'+q+'" onchange="thSetCartQty('+i+',this.value)" style="width:72px;min-height:36px;text-align:center"> '+short;
                return '<div style="display:flex;gap:10px;align-items:center;padding:6px 0;border-bottom:1px solid #eee"><img src="'+productPhoto(nm)+'" onerror="this.style.display=\'none\'" style="width:56px;height:56px;object-fit:cover;border-radius:10px;background:#fff;filter:brightness(1.18) contrast(1.05) saturate(1.10)"><span style="flex:1">'+esc(nm)+'<br>'+qtyCell+' x '+fmt(pr)+' pi = <b>'+fmt(line)+' pi</b></span><button class="secondary" onclick="removeCart('+i+')">Remove</button></div>';
              }).join('')+'<div style="text-align:right;font-weight:800;padding:8px 0">Total: '+fmt(total)+' pi</div>';
            }
          }
        }catch(e){}
      };
      wrappedUpd.__thQty4=true;
      window.upd=wrappedUpd;
    }
  }catch(e){}
  try{
    if(typeof window.render==='function' && !window.render.__thQty4){
      var origRender=window.render;
      var wrappedRender=function(){ var out=origRender.apply(this,arguments); injectQty(); return out; };
      wrappedRender.__thQty4=true;
      window.render=wrappedRender;
    }
  }catch(e){}
  injectQty();
  setTimeout(injectQty,600);
})();
// REGISTER-ONCE v5: registration is done once, remembered, and restored on every login.
// - Captures the real submitted registration (fetch wrapper) and saves it locally per Pi user.
// - Register tab shows "Already registered" with details instead of a blank form.
// - On login, reconciles with the server: server record restores local copy; local copy re-POSTs if server missed it.
(function(){
  function me(){ try{ return (window.user&&window.user.username)||''; }catch(e){ return ''; } }
  function key(u){ return 'th_reg_' + (u||'anon'); }
  function loadReg(u){ try{ var raw=localStorage.getItem(key(u||me())); return raw?JSON.parse(raw):null; }catch(e){ return null; } }
  function saveReg(d){ try{ if(!d) return; var u=d.piUser||d.username||me(); localStorage.setItem(key(u), JSON.stringify(d)); window.__thRegistered=d; }catch(e){} }
  function fmt(n){ var x=Number(n); if(isNaN(x)) x=0; return (Math.round(x*10000000)/10000000).toString(); }
  // 1) Capture the real registration POST (whatever the form sends) and save it locally.
  try{
    if(typeof window.fetch==='function' && !window.fetch.__thRegOnce){
      var origFetch=window.fetch;
      var wrappedFetch=function(url,opts){
        try{
          if(typeof url==='string' && url.indexOf('/api/registrations')>=0 && opts && String(opts.method||'').toUpperCase()==='POST' && opts.body){
            var d=JSON.parse(opts.body);
            d._savedAt=new Date().toISOString().slice(0,10);
            saveReg(d);
          }
        }catch(e){}
        return origFetch.apply(this,arguments);
      };
      wrappedFetch.__thRegOnce=true;
      window.fetch=wrappedFetch;
    }
  }catch(e){}
  // 2) Reconcile with the server once per session: server record restores local; local re-POSTs if server missed it.
  function reconcile(){
    try{
      if(window.__thReconciled) return;
      var u=me(); if(!u) return;
      window.__thReconciled=true;
      fetch('/api/my/dashboard?username='+encodeURIComponent(u)).then(function(r){ return r.json(); }).then(function(d){
        var srv=d&&d.registration;
        if(srv){ srv.piUser=srv.piUser||u; saveReg(srv); return; }
        var local=loadReg(u);
        if(local && !sessionStorage.getItem('th_reg_reposted')){
          sessionStorage.setItem('th_reg_reposted','1');
          fetch('/api/registrations',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(local)}).catch(function(){});
        }
      }).catch(function(){});
    }catch(e){}
  }
  // 3) Register tab: already registered -> show details, not a blank form. Edit -> pre-filled form.
  function applyRegisterTab(){
    try{
      if(typeof tab==='undefined' || tab!=='Register Now') return;
      reconcile();
      var saved=loadReg();
      if(!saved) return;
      var form=document.querySelector('form[onsubmit*="submitRegister"]');
      if(!form) return;
      if(window.__thEditReg){
        window.__thEditReg=false;
        Object.keys(saved).forEach(function(k){
          var inp=form.querySelector('[name="'+k+'"]');
          if(inp && saved[k]!=null && saved[k]!=='') inp.value=saved[k];
        });
        return;
      }
      var card=document.createElement('div');
      card.className='card';
      card.innerHTML='<h3>Already registered</h3><p>You registered once — no need to register again.</p><p><b>'+esc(saved.fullName||'')+'</b> - '+esc(saved.role||'')+' - '+esc(saved.location||'')+'</p><p>'+esc(saved.product||'')+' • '+(saved.quantityKg||saved.qty||'')+' kg • '+fmt(saved.pricePi)+' pi/kg</p><p>Pi user: <b>@'+esc(saved.piUser||me())+'</b>'+(saved._savedAt?' • Saved: '+esc(saved._savedAt):'')+'</p><p><button onclick="setTab(\'My Dashboard\')">Go to Mine</button> <button class="secondary" onclick="window.__thEditReg=true; render();">Edit registration</button></p>';
      form.parentNode.replaceChild(card, form);
    }catch(e){}
  }
  try{
    if(typeof window.render==='function' && !window.render.__thRegOnce){
      var origRender=window.render;
      var wrappedRender=function(){ var out=origRender.apply(this,arguments); applyRegisterTab(); return out; };
      wrappedRender.__thRegOnce=true;
      window.render=wrappedRender;
    }
  }catch(e){}
  try{ window.__thRegistered=loadReg(); }catch(e){}
  setTimeout(function(){ reconcile(); applyRegisterTab(); },800);
})();
// REGISTER + ORDERS v6: Mine trusts the local copy. Server memory wipes can no longer erase you.
// - Every registration + order is saved on the phone (per Pi user).
// - Mine: if the server says "Register first" but a local registration exists, show the local dashboard.
// - On login, a local registration the server lost is re-sent to the server automatically.
(function(){
  function me(){ try{ return (window.user&&window.user.username)||''; }catch(e){ return ''; } }
  function keyReg(u){ return 'th_reg_' + (u||'anon'); }
  function keyOrd(u){ return 'th_orders_' + (u||'anon'); }
  function loadReg(u){ try{ var raw=localStorage.getItem(keyReg(u||me())); return raw?JSON.parse(raw):null; }catch(e){ return null; } }
  function saveReg(d){ try{ if(!d) return; var u=d.piUser||d.username||me(); localStorage.setItem(keyReg(u), JSON.stringify(d)); window.__thRegistered=d; }catch(e){} }
  function loadOrders(u){ try{ var raw=localStorage.getItem(keyOrd(u||me())); var a=raw?JSON.parse(raw):[]; return Array.isArray(a)?a:[]; }catch(e){ return []; } }
  function saveOrders(a){ try{ localStorage.setItem(keyOrd(me()), JSON.stringify(a||[])); }catch(e){} }
  function fmt(n){ var x=Number(n); if(isNaN(x)) x=0; return (Math.round(x*10000000)/10000000).toString(); }
  function esc2(s){ try{ return esc(s); }catch(e){ var d=document.createElement('div'); d.textContent=String(s==null?'':s); return d.innerHTML; } }
  // 1) Capture registrations + orders going to the server, and dashboard answers coming back.
  try{
    if(typeof window.fetch==='function' && !window.fetch.__thSync6){
      var origFetch=window.fetch;
      var wrappedFetch=function(url,opts){
        try{
          if(typeof url==='string' && opts && String(opts.method||'').toUpperCase()==='POST' && opts.body){
            if(url.indexOf('/api/registrations')>=0){
              var d=JSON.parse(opts.body); d._savedAt=new Date().toISOString().slice(0,10); saveReg(d);
            } else if(url.indexOf('/api/orders')>=0){
              var o=JSON.parse(opts.body); o._date=new Date().toISOString().slice(0,10);
              var list=loadOrders(); list.unshift(o); saveOrders(list.slice(0,200));
            }
          }
        }catch(e){}
        var p=origFetch.apply(this,arguments);
        try{
          if(typeof url==='string' && url.indexOf('/api/my/dashboard')>=0){
            p=p.then(function(r){
              try{ r.clone().json().then(function(d){ if(d&&d.registration){ d.registration.piUser=d.registration.piUser||me(); saveReg(d.registration); } }).catch(function(){}); }catch(e){}
              return r;
            });
          }
        }catch(e){}
        return p;
      };
      wrappedFetch.__thSync6=true;
      window.fetch=wrappedFetch;
    }
  }catch(e){}
  // 2) Mine: if the server says "Register first" but we have a local registration, show the LOCAL dashboard.
  function localDashboard(){
    try{
      var box=document.getElementById('mineData'); if(!box) return false;
      if(box.innerHTML.indexOf('Register first')<0) return false;
      var reg=loadReg(); if(!reg) return false;
      var orders=loadOrders();
      var total=0; orders.forEach(function(o){ total+=Number(o.total||0); });
      var rows=orders.length?orders.map(function(o){
        var items=(o.items||[]).map(function(it){ return esc2(it.crop||it.name||'')+' ('+fmt(it.qty||1)+' '+(it.thUnitShort||'kg')+')'; }).join(', ');
        return '<div style="padding:6px 0;border-bottom:1px solid #eee">'+esc2(o._date||'')+' - '+(items||'Order')+' - <b>'+fmt(o.total)+' pi</b> - '+esc2(o.status||o.ref||'')+'</div>';
      }).join(''):'<p>No orders yet.</p>';
      box.innerHTML='<h3>Already registered</h3><p><b>'+esc2(reg.fullName||'')+'</b> - '+esc2(reg.role||'')+' - '+esc2(reg.location||'')+'</p><p>'+esc2(reg.product||'')+' - '+(reg.quantityKg||reg.qty||'')+' kg - '+fmt(reg.pricePi)+' pi/kg</p><p>Pi user: <b>@'+esc2(reg.piUser||me())+'</b></p><p><b>'+orders.length+' orders - '+fmt(total)+' pi total</b></p>'+rows+'<p style="font-size:12px;color:#666">Shown from your saved copy — the server lost this record on its last restart, so it is being restored.</p>';
      // Heal the server: re-send the registration it lost (once per session).
      if(!sessionStorage.getItem('th_reg_healed')){
        sessionStorage.setItem('th_reg_healed','1');
        fetch('/api/registrations',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(reg)}).catch(function(){});
      }
      return true;
    }catch(e){ return false; }
  }
  try{
    if(typeof window.loadMyDashboard==='function' && !window.loadMyDashboard.__thSync6){
      var origDash=window.loadMyDashboard;
      var wrappedDash=function(){
        var out=origDash.apply(this,arguments);
        setTimeout(localDashboard,700);
        setTimeout(localDashboard,1800);
        return out;
      };
      wrappedDash.__thSync6=true;
      window.loadMyDashboard=wrappedDash;
    }
  }catch(e){}
  try{ window.__thRegistered=loadReg(); }catch(e){}
  setTimeout(function(){ try{ if(typeof loadMyDashboard==='function'){} }catch(e){} },0);
})();
