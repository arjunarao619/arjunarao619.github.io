import{E as e,Q as t,R as n,_ as r,_t as i,g as a,yt as s}from"./modules/shiki-DwIvvolV.js";
import{nt as c,tt as l}from"./index-C-BaMAK3.js";
import{t as u}from"./layout.js";
var d={__name:`compression_reminder`,setup(){let{$clicksContext:m,$frontmatter:v}=c();m.setup();return()=>(n(),r(u,s(e(i(l)(i(v),18))),{default:t(()=>[
 a(`h1`,null,`Don’t forget to compress!`),
 a(`div`,{class:`compression-chart`},[
  a(`img`,{src:`/talks/neftalk/figures/encoding/compression-sine-screenshot.png`,alt:`Screenshot from Strümpler et al.: Kodak rate-distortion curves with sine activations, comparing JPEG and JPEG2000 with Gaussian, positional, and no input encoding.`}),
  a(`svg`,{viewBox:`0 0 400 334`,class:`compression-highlight`,'aria-hidden':`true`},[
   a(`path`,{d:`M180 71 V140 M173 71 H187 M173 140 H187`,fill:`none`,stroke:`#c43e3e`,'stroke-width':`2.5`}),
   a(`circle`,{cx:`180`,cy:`71`,r:`7`,fill:`none`,stroke:`#c43e3e`,'stroke-width':`2`}),
   a(`circle`,{cx:`180`,cy:`140`,r:`7`,fill:`none`,stroke:`#c43e3e`,'stroke-width':`2`})
  ])
 ]),
 a(`div`,{class:`compression-takeaway`},[
  a(`p`,null,`JPEG beats plain SIREN here.`),
  a(`p`,{class:`compression-detail`},`Same bitrate but higher PSNR`),
  a(`p`,{class:`compression-legend-note`},`“None” = no positional encoding`)
 ]),
 a(`a`,{class:`geo-inr-citation`,href:`https://arxiv.org/pdf/2112.04267v2`,target:`_blank`,rel:`noopener noreferrer`},`Strümpler et al. (2022), Implicit Neural Representations for Image Compression`)
]),_:1},16))}};export{d as default};
