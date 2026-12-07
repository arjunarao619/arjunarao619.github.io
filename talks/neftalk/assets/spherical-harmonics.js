import{E as e,Q as t,R as n,_ as r,_t as i,g as a,yt as s}from"./modules/shiki-DwIvvolV.js";
import{nt as c,tt as l}from"./index-C-BaMAK3.js";
import{t as u}from"./layout.js";
var d={__name:`spherical_harmonics_slepians`,setup(){let{$clicksContext:m,$clicks:k,$frontmatter:v}=c();m.setup();return()=>(n(),r(u,s(e(i(l)(i(v),16))),{default:t(()=>[
 a(`h1`,null,`A gentle introduction to Geographic INRs`),
 a(`div`,{class:`localization-stage`},[
  a(`div`,{class:`localization-panel harmonics-panel`,style:{left:k.value>=1?`32px`:`282px`}},[
   a(`h2`,null,`Spherical harmonics`),
   a(`img`,{src:`/talks/neftalk/figures/encoding/spherical-harmonics-globe.png`,alt:`Spherical-harmonic representation with detail distributed across the globe.`}),
   a(`p`,null,k.value>=1?`Global`:`Fourier features on the sphere`,1)
  ],4),
  a(`div`,{class:`localization-arrow`,style:{visibility:k.value>=1?`visible`:`hidden`},'aria-hidden':`true`},`→`,4),
  a(`div`,{class:`localization-panel slepian-panel`,style:{visibility:k.value>=1?`visible`:`hidden`}},[
   a(`h2`,null,`Hybrid Slepians`),
   a(`img`,{src:`/talks/neftalk/figures/encoding/hybrid-slepian-globe.png`,alt:`Hybrid Slepian representation: fine detail concentrated inside the red circle over India, with smoother global context outside.`}),
   a(`p`,null,`Localized, high-resolution`)
  ],4)
 ]),
 a(`div`,{class:`encoding-citations`},[
 a(`a`,{href:`https://arxiv.org/abs/2310.06743`,target:`_blank`,rel:`noopener noreferrer`},`Rußwurm et al. (2024), Geographic Location Encoding with Spherical Harmonics and Sinusoidal Representation Networks`),
 a(`a`,{href:`https://arxiv.org/abs/2602.00392`,target:`_blank`,rel:`noopener noreferrer`},`Rao et al. (2026), Localized, High-resolution Geographic Representations with Slepian Functions`)
 ])
]),_:1},16))}};export{d as default};
