import{E as e,Q as t,R as n,_ as r,_t as i,g as a,yt as s}from"./modules/shiki-DwIvvolV.js";
import{nt as c,tt as l}from"./index-C-BaMAK3.js";
import{t as u}from"./layout.js";
var d={__name:`geospatial_inr`,setup(){let{$clicksContext:m,$clicks:k,$frontmatter:v}=c();m.setup();return()=>(n(),r(u,s(e(i(l)(i(v),11))),{default:t(()=>[
 a(`h1`,null,`A gentle introduction to Geographic INRs`),
 a(`div`,{class:`geo-inr-stage`},[
  a(`img`,{class:`geo-inr-diagram`,src:`/talks/neftalk/figures/geospatial-inr.svg`,alt:`Location (longitude, latitude) → neural network → field value, such as elevation.`}),
  a(`svg`,{class:`geo-gap-circle`,viewBox:`0 0 864 260`,role:`img`,"aria-label":`The gap between coordinates and the neural network is circled in red.`,style:{display:k.value>=1?``:`none`}},[
   a(`circle`,{cx:258,cy:115,r:60,fill:`none`,stroke:`#c62828`,"stroke-width":3}),
   a(`path`,{d:`M296 69L325 22H340`,fill:`none`,stroke:`#c62828`,"stroke-width":2,style:{display:k.value>=2?``:`none`}},null,4)
  ],4),
  a(`aside`,{class:`geo-spectral-callout`,style:{display:k.value>=2?``:`none`}},[
   a(`strong`,null,`Spectral bias`),
   a(`p`,null,`“the tendency of neural networks to prioritize learning low frequency functions”`)
  ],4)
 ]),
 a(`a`,{class:`geo-inr-citation`,style:{display:k.value<2?``:`none`},href:`https://arxiv.org/abs/2111.04006`,target:`_blank`,rel:`noopener noreferrer`},[a(`span`,null,`Mai et al. (2022)`),a(`span`,null,`A Review of Location Encoding for GeoAI: Methods and Applications`)],4),
 a(`a`,{class:`geo-inr-citation`,style:{display:k.value>=2?``:`none`},href:`https://proceedings.neurips.cc/paper_files/paper/2022/file/306264db5698839230be3642aafc849c-Paper-Conference.pdf`,target:`_blank`,rel:`noopener noreferrer`},[
  a(`span`,null,`Fridovich-Keil, Gontijo-Lopes & Roelofs (2022)`),
  a(`span`,null,`Spectral Bias in Practice: the Role of Function Frequency in Generalization`)
 ],4)
]),_:1},16))}};export{d as default};
