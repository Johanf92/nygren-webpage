import ContactForm from "../components/ContactForm";
import Script from "next/script";
import InstagramCarousel from "../components/InstagramCarousel";
import { header, before, after, intro, footer } from "./content";

export const metadata = {
  title: "Nygren Massasje · Tolvsrød Torg",
  robots: { index: false, follow: false },
};

export default function DesignPreview() {
  return (
    <>
      <style>{`
*{box-sizing:border-box}body{--rust:#92482e;--bg:#faf5ed;--ink:#352820;margin:0;color:var(--ink);background:var(--bg);font:16px Arial,sans-serif}html{scroll-padding-top:90px}a,button{color:inherit;text-decoration:none;cursor:pointer}button{font:inherit;border:none;background:none}a:hover,button:hover{color:var(--rust)}header,nav,.actions,.price,summary{display:flex;align-items:center}header{justify-content:space-between;padding:0 6%;height:84px;background:var(--bg);position:sticky;top:0;z-index:4;border-bottom:1px solid #4428111a}header img{width:184px;display:block}nav{gap:0;font-size:14px}nav a+a{margin-left:32px}.menu{display:none}.book,.pill{display:inline-flex;align-items:center;justify-content:center;gap:0;border-radius:50px;background:var(--rust);color:white;padding:17px 25px;font:600 15px Arial;transition:.25s}header .book{padding:14px 20px;font-size:14px}.book svg,.pill svg{margin-left:9px}.book:hover{background:#71341e;color:white;transform:translateY(-2px);box-shadow:0 7px 16px #60321b20}.hero{display:grid;grid-template-columns:53% 47%;align-items:center;position:relative}.copy{padding:60px 3% 60px 14%;position:relative;z-index:1}.photo{height:clamp(580px,49vw,810px);overflow:hidden;position:relative}.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 23%;display:block}.photo:after{content:"";position:absolute;top:0;bottom:0;left:0;right:0;background:linear-gradient(90deg,var(--bg),transparent 26%)}b{font:600 11px Arial;letter-spacing:.2em;text-transform:uppercase;color:var(--rust)}.copy b:before{content:"";width:38px;height:1px;background:currentColor;display:inline-block;vertical-align:middle;margin-right:15px}h1,h2,h3,summary{font:400 clamp(56px,6.4vw,114px)/1 Georgia,serif;letter-spacing:-.048em;margin:26px 0}em{color:var(--rust)}p{font-size:18px;line-height:1.65;color:#604f46;max-width:430px}.actions{gap:0;margin-top:34px;flex-wrap:wrap}.actions .line{margin-left:24px}.line{font-size:15px;padding:6px 0;border-bottom:1px solid #ae8774}.line:hover{border-color:var(--rust)}section{padding:86px 7.4%;background:#efe4d6}h2{font-size:clamp(40px,4.5vw,80px);margin:16px 0 36px}.catalog .line{display:inline-block;margin-bottom:24px}.catalog{display:grid;grid-template-columns:40% 1fr;gap:5%}details{border-top:1px solid #704a383d}details:last-child{border-bottom:1px solid #704a383d}summary{list-style:none;cursor:pointer;gap:24px;margin:0;padding:24px 0;font-size:clamp(30px,3vw,54px);letter-spacing:-.035em}summary::-webkit-details-marker{display:none}summary:after{content:'+';font:300 26px Arial;color:var(--rust);margin-left:auto;transition:.25s}details[open] summary:after{transform:rotate(45deg)}summary:hover{color:var(--rust)}.price{justify-content:space-between;gap:18px;padding:16px 0;line-height:1.45;border-top:1px solid #704a3826}summary b{margin-right:12px}summary{gap:0!important}.price{gap:0}strong{margin-left:16px;white-space:nowrap}small{display:block;color:#66534d;margin-top:4px}details .book{margin:20px 0 36px}dialog{width:min(410px,92%);border:0;border-radius:18px;background:var(--bg);color:inherit;padding:32px}dialog::backdrop{background:#20100966}dialog button{float:right;font-size:24px}dialog p{overflow-wrap:anywhere}h3{font-size:38px}@media(max-width:1023px){header{padding:0 5%;height:70px}header img{width:144px}nav,header>.book{display:none}nav a+a{margin:0}nav.show{display:grid;position:absolute;top:100%;left:0;width:100%;background:var(--bg);padding:24px}.menu{display:block;font-size:23px}.hero,.catalog,.cards{display:block}.copy{padding:38px 6% 18px}.photo{height:min(100vw,540px)}.photo img{object-position:50% 18%}.photo:after{background:linear-gradient(var(--bg),transparent 17%)}h1{font-size:clamp(43px,12.6vw,76px);margin:19px 0}p{font-size:16px;line-height:1.55;margin:0}.actions .line{margin-left:16px}.actions{gap:0;margin-top:23px}.book,.pill{font-size:14px;padding:16px 19px}.line{font-size:14px}section{padding:52px 6%}summary{gap:12px;font-size:28px}article{margin-bottom:18px;padding:25px}b{font-size:10px}.price{font-size:14px}}
@media(prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}.copy,details[open] .price{animation:enter .55s ease-out both}.photo img{animation:zoom 1.3s ease-out both}@keyframes enter{from{opacity:0;transform:translateY(9px)}}@keyframes zoom{from{transform:scale(1.035)}}}
header{transition:box-shadow .35s;background:#faf5edf5;backdrop-filter:blur(14px)}
header.down{box-shadow:0 4px 24px #4428110f}
nav a{padding:12px 0}
nav a.active{color:var(--rust);text-decoration:underline;text-underline-offset:7px}
main{overflow:clip}
.actions{row-gap:14px}
.catalog>div:first-child{align-self:start;position:sticky;top:120px}
details p{font-size:16px;margin:0 0 24px}
.price small{line-height:1.5}
.split{display:grid;grid-template-columns:1fr 1fr;gap:9%;align-items:center;padding-block:clamp(78px,9vw,160px)}
.paper{background:var(--bg)}
.split p{margin:0 0 22px;max-width:490px}
.split h2{margin-bottom:26px}
.scene{position:relative;margin:0 9% 5% 0}
.scene>img{width:100%;aspect-ratio:1.06;object-fit:cover;display:block;border-radius:52% 52% 0 0}
.scene .portrait{position:absolute;bottom:-8%;right:-10%;width:47%;aspect-ratio:1;border:8px solid var(--bg);border-radius:100%;object-position:50% 25%}
#gave{background:#813f2b;color:#fff6e9}
#gave b,#gave em,#gave p{color:#f6dfc6}
#gave .book{background:#fff3df;color:#733722;margin-top:8px}
.gift{background:#f5e6d3;color:#793d28;position:relative;aspect-ratio:1.7;transform:rotate(-6deg);box-shadow:0 24px 40px #36140355,0 2px 4px #32180c44;display:grid;place-items:center;align-content:center;gap:1vw;border-radius:9px;outline:1px solid #b1856070;outline-offset:-12px;isolation:isolate;overflow:hidden;transition:.6s}
.gift:hover{transform:rotate(-2deg) translateY(-5px)}
.gift svg{position:absolute;width:100%;inset:0;z-index:-1}
.gift img{width:34%;mix-blend-mode:multiply}
.gift i{font:italic clamp(36px,5vw,92px) Georgia;letter-spacing:-.05em}
dialog{width:min(780px,94%);padding:14px;border-radius:6px}
dialog img{width:100%;display:block;max-height:72vh;object-fit:contain}
dialog div{display:flex;align-items:center;justify-content:space-between;padding-top:12px}
dialog button{padding:8px 14px}
#kontakt{align-items:start}
#kontakt p,form,footer{font-size:16px;line-height:1.6}
#kontakt .line{display:inline-block;margin:0 12px 22px 0}
#kontakt details{margin-top:12px}
#kontakt summary{font:16px Arial;letter-spacing:0;padding:14px 0}
form{display:grid;gap:22px}
label{font-size:14px;font-weight:bold}
input,textarea{display:block;background:#fffaf370;font:16px Arial;color:inherit;padding:14px;border:1px solid #76453155;width:100%;border-radius:5px;margin-top:7px}
textarea{resize:vertical;min-height:124px}
form .book{justify-self:start}
form small{font-size:14px;margin:0}
:focus-visible{outline:3px solid #bb7343;outline-offset:4px}
@media(max-width:1023px){
.catalog>div:first-child{position:static}
nav.show{box-shadow:0 16px 20px #43231114;padding:12px 6% 24px;gap:0;font-size:17px}
nav a{border-top:1px solid #683d271f;padding:16px 0}
header>.book{display:flex;margin-left:auto;margin-right:10px;font-size:13px;padding:11px 15px}
.menu{width:36px;padding:4px}
.split{gap:6%}
}
@media(max-width:760px){
.split{display:flex;flex-direction:column;gap:42px;align-items:stretch;padding-block:62px}
.scene{width:82%;margin:0 auto 18px 2%}
.gift{margin:0 4% 8px}
.gift i{font-size:10vw}
footer{flex-direction:column;align-items:start;gap:8px;padding:36px 6%}
}
@media(max-width:370px){header img{width:116px}header>.book{margin-right:3px}.actions .line{margin-left:12px}h1{font-size:12.4vw}}
@media(prefers-reduced-motion:no-preference){
.reveal{animation:enter .65s ease-out both}
@supports(interpolate-size:allow-keywords){details::details-content{interpolate-size:allow-keywords;block-size:0;overflow:clip;transition:block-size .36s,content-visibility .36s allow-discrete}details[open]::details-content{block-size:auto}}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
 
#visit{background:#efe4d6;padding-bottom:0}
#visit iframe{border:none;width:100%;height:clamp(320px,32vw,520px);display:block;border-radius:18px;background:#e1d5c8}
#visit .row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;margin-bottom:26px}
#visit h2{margin-bottom:0}
#kontakt{padding-top:56px}

h1{font-size:clamp(48px,5.55vw,94px);line-height:1.05;letter-spacing:-.04em}
h2{font-size:clamp(35px,3.65vw,60px);line-height:1.08;letter-spacing:-.038em}
summary{font-size:clamp(26px,2.45vw,42px)}
p{font-size:17px}b{font-weight:500;letter-spacing:.16em}
.book,header .book,label,strong{font-weight:500}
nav{font-size:14px}nav a+a{margin-left:clamp(16px,2vw,32px)}
#visit{padding-block:64px;display:grid;grid-template-columns:40% 1fr;gap:7%;align-items:center}
#visit iframe{height:clamp(264px,21vw,340px);border-radius:12px}
#visit h2{margin:12px 0 22px}
#visit summary{font:16px Arial;letter-spacing:0;padding:14px 0}
#visit details{margin:22px 0 12px;border-bottom:1px solid #704a383d}
#visit p{font-size:15px}
#visit .line{display:inline-block;margin:8px 0 12px}
#visit .book{margin-right:16px;font-size:14px;padding:14px 20px}
#kontakt{background:var(--bg);min-height:72vh;padding-block:9vw}
#kontakt h1{font-size:clamp(40px,4.2vw,72px)}
#kontakt .line{overflow-wrap:anywhere}
body.contact main>div> :not(#kontakt),body.contact main>#instagram,body:not(.contact) #kontakt{display:none}
@media(max-width:1023px){nav a+a{margin:0}h1{font-size:clamp(38px,10.8vw,66px)}h2{font-size:clamp(32px,8vw,44px)}p{font-size:16px}#visit{grid-template-columns:1fr 1fr;gap:4%}}
@media(max-width:760px){#visit{display:flex;flex-direction:column;align-items:stretch;gap:20px;padding-block:44px}#visit iframe{height:222px}#kontakt{padding:44px 6% 60px}#instagram{padding-block:54px}summary{font-size:25px}.copy{padding-top:32px}}

body,.book,header .book,b{font-family:"Helvetica Neue","Segoe UI",Arial,sans-serif;-webkit-font-smoothing:antialiased}
h1,h2,h3,summary,.gift i{font-family:Baskerville,"Palatino Linotype","Book Antiqua","URW Palladio L",Georgia,serif}
.special{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:24px 0 32px}
.special div{padding:16px 0;border-block:1px solid #69371933;font-size:15px}
.special small{line-height:1.6;margin-top:8px}
#visit h3{font-size:26px;letter-spacing:-.02em;margin:20px 0 10px;padding-top:20px;border-top:1px solid #69371933}
#visit p{margin:0 0 10px;max-width:510px;line-height:1.65}
.mapbox{background:var(--bg);border-radius:18px;overflow:hidden;box-shadow:0 8px 25px #59301412}
#visit .mapbox iframe{border-radius:0}
.mapbox>div{padding:14px 20px;display:flex;align-items:center;flex-wrap:wrap}
#visit .mapbox a{font-size:14px}
nav .book{display:none}
@media(max-width:1023px){
header>.book{display:none}
header img{width:min(42vw,180px)}
.menu{width:auto;border:1px solid #56332040;border-radius:32px;padding:10px 16px;font-size:15px}
nav.show{max-height:calc(100dvh - 70px);overflow:auto}
nav.show a{font-size:16px;border:0;padding:13px 4px}
nav.show .book{display:flex;margin-top:14px;font-size:15px;padding:15px}
}
@media(max-width:480px){.mapbox>div{padding:16px}#visit .mapbox .book{margin-right:12px;padding:12px}#visit .mapbox a{font-size:13px}.special{gap:10px}.special div{font-size:14px}}

#behandlinger{padding-block:clamp(50px,4.6vw,76px)}
#om{padding-block:clamp(58px,5vw,86px)}
#gave{padding-block:clamp(58px,5.5vw,94px)}
#visit{padding-block:clamp(42px,3.7vw,64px)}
#kontakt{padding-block:clamp(56px,5vw,88px);min-height:0}
footer{background:#fbf6ee;border-top:1px solid #8e5f3829;display:grid;grid-template-columns:1fr auto auto;gap:32px 7vw;align-items:center;padding:42px 7.4% 16px;font-size:15px;color:#49362b}
.endbrand,.reach{display:grid;gap:12px;justify-items:start}
.endbrand img{display:block;width:clamp(174px,15vw,235px);mix-blend-mode:multiply}
.endbrand span{font-size:14px;color:#6d594c}
.reach a{overflow-wrap:anywhere}
.reach a:last-child{color:var(--rust)}
.legal{display:flex;align-items:center;gap:30px;border-top:1px solid #84593b38;padding-top:10px;grid-column:1/-1;color:#715b4d;font-size:13px}
.legal span{margin-right:auto}
.legal a{padding:12px 0}
footer a:not(.book):hover{text-decoration:underline;text-underline-offset:5px}
footer .book{justify-self:end}
@media(max-width:960px){
footer{padding-inline:6%;column-gap:24px;font-size:14px}
footer .book{padding:14px 18px}
}
@media(max-width:760px){
#behandlinger{padding-block:36px 40px}
.catalog .line{margin-bottom:14px}
.catalog h2{margin:12px 0 16px}
summary{padding:19px 0}
#om,#gave{gap:30px;padding-block:42px}
#om .scene{margin-bottom:10px}
#gave{padding-bottom:48px}
.split h2{margin-bottom:18px}
.split p{margin-bottom:16px}
#kontakt{padding-block:36px}
footer{grid-template-columns:1fr auto;gap:20px 8px;padding:30px 6% 12px}
.endbrand{display:contents}
.endbrand img{width:min(42vw,176px)}
.endbrand span{grid-row:2;grid-column:1/-1}
footer .book{grid-column:2;grid-row:1;font-size:13px;padding:13px 15px}
.reach{grid-column:1/-1;margin-top:-10px;gap:12px}
.legal{gap:16px;font-size:12px;padding-top:4px}
}
@media(max-width:370px){footer .book{padding:11px 10px}.legal{gap:10px;font-size:11px}}
#kontakt{background:linear-gradient(125deg,#f4e8d9,#f9f2e9);padding:32px max(6%,(100% - 1150px)/2) 60px}
#home{display:inline-block;font-size:14px;margin-bottom:24px}
.letter{display:grid;grid-template-columns:41% 59%;border-radius:24px;background:#fffcf7;overflow:hidden;box-shadow:0 14px 45px #67351912}
.intro{position:relative;isolation:isolate;background:linear-gradient(145deg,#974f34,#753925);color:#fffbf1;padding:clamp(28px,3.2vw,56px);overflow:hidden}
.intro img{width:86px;height:86px;border-radius:100%;object-fit:cover;object-position:50% 22%;outline:1px solid #edc9a9;outline-offset:4px;margin:5px}
#kontakt h1{font-size:clamp(42px,4vw,64px);line-height:1.01;margin:26px 0 18px;outline:none}
.intro em{display:block;color:#ffdbbb}
#kontakt .intro p{color:#fff2e3;max-width:320px;margin:0}
.direct{margin:34px 0 70px;display:grid;gap:18px}
.direct a{display:flex;align-items:center;gap:12px;overflow-wrap:anywhere;font-size:14px;width:fit-content}
.direct a:hover{color:white;text-decoration:underline;text-underline-offset:4px}
.intro svg{fill:none;stroke:currentColor;stroke-width:1.5;width:18px;flex:none}
.intro .sprig{position:absolute;right:-6%;bottom:-9%;width:59%;color:#fac598;opacity:.35;stroke-width:1.15;z-index:-1}
#kontakt form{padding:clamp(28px,3.6vw,60px);gap:24px;align-content:center;min-width:0}
fieldset{border:none;margin:0;padding:0;min-width:0}
legend{font:400 30px Baskerville,Georgia,serif;letter-spacing:-.035em;margin-bottom:14px;padding:0}
.topics{display:flex;gap:8px;flex-wrap:wrap}
.topics label{position:relative;cursor:pointer}
.topics input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer;height:100%}
.topics span{display:block;padding:8px 18px;border-radius:32px;border:1px solid #d9c7b7;transition:.2s}
.topics input:checked+span{color:#763920;background:#f6ddcb;border-color:#bd7a57}
.topics label:hover span,.topics input:focus-visible+span{border-color:var(--rust);box-shadow:0 0 0 3px #92482e21}
.fields{display:grid;grid-template-columns:1fr 1.25fr;gap:16px}
.fields label{min-width:0}
#kontakt input:not([type=radio]),#kontakt textarea{background:white;border-radius:10px;border-color:#ddcebf;transition:.2s;line-height:1.45}
#kontakt textarea{min-height:136px}
#kontakt input:focus,#kontakt textarea:focus{outline:0;border-color:var(--rust);box-shadow:0 0 0 3px #92482e18}
#kontakt small{font-size:13px;line-height:1.55;margin-top:-10px}
#kontakt small:empty{display:none}
#kontakt .notice{font-size:15px;padding:12px 16px;border-radius:10px;background:#e7efe1;color:#32442b;margin:0}
#kontakt .notice.error{background:#f8e3da;color:#822d18}
#kontakt form button:disabled{opacity:.68;cursor:wait}
@media(max-width:930px){.fields{grid-template-columns:1fr}.topics span{padding:8px 12px}#kontakt{padding-inline:4%}}
@media(max-width:760px){
#kontakt{padding:18px 4% 30px}#home{margin:0 0 16px 4px}
.letter{display:block;border-radius:18px}.intro{padding:24px 20px}
.intro img{float:left;width:60px;height:60px;margin:5px 20px 0 4px}
#kontakt h1{font-size:34px;margin:0 0 18px}
#kontakt .intro p{font-size:15px;max-width:none;clear:both}
.direct{margin:20px 0 0;gap:12px}.direct a{font-size:13px;gap:8px}
.intro .sprig{width:39%}
#kontakt form{padding:24px 20px;gap:18px}
.topics{gap:6px}.topics span{font-size:13px;padding:9px 12px}
#kontakt .book{width:100%}legend{font-size:26px}
}
@media(max-width:370px){.topics span{padding:8px;font-size:12px}#kontakt form,.intro{padding-inline:14px}.direct a{font-size:12px}}
#ask{margin:12px 0 0 16px;display:inline-block;color:#ffe7d0}
#choose div{display:block;padding-top:0}#choose .pickHead{padding-top:30px}#choose{padding:0 34px 26px;width:min(560px,94vw);border-radius:22px;max-height:94dvh;overscroll-behavior:contain;box-shadow:0 22px 80px #311b1744}
#choose::backdrop{background:#31221880;backdrop-filter:blur(5px)}
body:has(#choose[open]){overflow:hidden}
.pickHead{background:#efe2d2;padding:32px 58px 22px 34px;margin:0 -34px}
#choose h2{font-size:46px;margin:12px 0 6px}
#choose p{font-size:15px;line-height:1.5;margin:0;max-width:355px}
#dismiss{position:absolute;right:16px;top:16px;border-radius:50%;width:36px;height:36px;background:#fff9f0;font-size:23px}
.pickList a{display:flex;align-items:center;gap:20px;border-bottom:1px solid #704a3833;padding:18px 0}
.pickList span{font:26px Baskerville,Georgia,serif;letter-spacing:-.025em}
.pickList small{font:14px/1.45 Arial;letter-spacing:0}
.pickList svg{margin-left:auto;color:var(--rust);transition:transform .25s;flex:none}
.pickList a:hover svg{transform:translate(2px,-2px)}
#choose .line{display:inline-flex;gap:10px;align-items:center;margin-top:18px;font-size:14px}
@media(max-width:560px){#choose{padding:0 20px 20px}.pickHead{padding:24px 44px 18px 20px;margin:0 -20px}.pickHead b{font-size:9px;letter-spacing:.12em}#choose h2{font-size:36px}.pickList a{gap:10px;padding:15px 0}.pickList span{font-size:22px}.pickList small{font-size:13px}#ask{margin-left:8px;font-size:14px}}
@media(prefers-reduced-motion:no-preference){#choose[open]{animation:enter .25s ease-out}}

.catalog details>p{margin-bottom:6px}
.readmore{display:flex;align-items:center;gap:9px;color:var(--rust);font-size:15px;padding:11px 0 14px;margin-bottom:9px;text-decoration:underline;text-decoration-color:#b7866d;text-underline-offset:5px}
.readmore:hover svg{transform:translateX(3px)}
#reader{width:min(620px,94vw);padding:0;max-height:89dvh;border-radius:22px;overflow:hidden;box-shadow:0 20px 65px #31170936}
#reader[open]{display:flex;flex-direction:column}
body:has(#reader[open]){overflow:hidden}
#reader::backdrop{background:#32201580;backdrop-filter:blur(4px)}
#reader button{float:none;padding:0;font-size:15px}
#reader .introBar{position:relative;display:block;background:#efdfce;padding:26px 36px 22px}
#reader h2{margin:8px 0 0;font-size:43px;letter-spacing:-.04em}
#reader .exit{position:absolute;right:18px;top:18px;background:#fffbf3;border-radius:50%;width:38px;height:38px;font-size:23px;line-height:1}
#reader .prose{display:block;overflow-y:auto;overscroll-behavior:contain;padding:26px 36px;background:#fffbf6}
#reader h3{font-size:24px;line-height:1.2;margin:0 0 6px;letter-spacing:-.025em;color:var(--rust)}
#reader p{font-size:16px;line-height:1.6;margin:0 0 20px;max-width:none}
#reader p:last-child{margin:0}
#reader .readActions{padding:16px 36px;border-top:1px solid #71341e23;gap:8px}
#reader .readActions button{border-bottom:1px solid #b7866d;padding:6px 0}
#reader .book{padding:14px 20px}
@media(max-width:600px){
#reader{margin:auto auto 0;width:100%;max-width:none;border-radius:22px 22px 0 0;max-height:90dvh}
#reader .introBar{padding:20px 20px 16px}
#reader h2{font-size:33px}
#reader .exit{right:12px;top:12px}
#reader .prose{padding:20px}
#reader .readActions{padding:12px 18px calc(12px + env(safe-area-inset-bottom))}
#reader .book{padding:13px 15px;font-size:14px}
}
@media(prefers-reduced-motion:no-preference){#reader[open]{animation:enter .28s ease-out}.readmore svg{transition:transform .2s}}
dialog{margin:auto} [hidden]{display:none!important}
.photo img{max-width:100%}
button svg,a svg{display:inline-block}
#instagram{background:#faf5ed;color:#352820;padding:clamp(36px,4vw,68px) 7.4%;text-align:left}
#instagram h2{font-size:clamp(32px,3.65vw,60px);margin:12px 0 0;line-height:1.09}
#instagram p{max-width:none;margin:0;font-size:15px;line-height:1.6}
#instagram p.text-xs{font-size:11px;letter-spacing:.16em;color:var(--rust)}
#instagram p.mt-3{margin-top:12px}
#instagram article{border:1px solid #78442122;border-radius:18px;background:#fffaf4}
#instagram a{font-weight:500;color:var(--rust)}
#instagram button[aria-controls]{color:var(--rust);border-color:#92482e55}
#instagram button[aria-controls]:hover{background:var(--rust);color:white}
#instagram>div>div:first-child{margin-bottom:24px}
#instagram video{background:#241b16}
#instagram article .relative button{display:flex}
@media(max-width:760px){#instagram{padding-inline:6%}#instagram article{width:85%}#instagram>div>div:first-child{gap:16px}#instagram button[aria-controls]{width:42px;height:42px}}
`}</style>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: header }} />
      <main>
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: before }} />
        <InstagramCarousel />
        <div style={{ display: "contents" }}>
          <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: after }} />
          <section id="kontakt">
            <a id="home" href="#">← Til forsiden</a>
            <div className="letter">
              <div className="intro" dangerouslySetInnerHTML={{ __html: intro }} />
              <ContactForm preview />
            </div>
          </section>
        </div>
      </main>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: footer }} />
      <Script src="/design-v27/interactions.js?v=contact2" strategy="afterInteractive" />
    </>
  );
}
