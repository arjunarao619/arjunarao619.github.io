import{E as e,Q as t,R as n,_ as r,_t as i,g as a,yt as s}from"./modules/shiki-DwIvvolV.js";
import{nt as c,tt as l}from"./index-C-BaMAK3.js";
import{t as u}from"./layout.js";
var d={__name:`random_fourier_features`,setup(){let{$clicksContext:m,$clicks:k,$frontmatter:v}=c();m.setup();return()=>(n(),r(u,s(e(i(l)(i(v),14))),{default:t(()=>[
 a(`h1`,null,`A gentle introduction to Geographic INRs`),
 a(`div`,{class:`rff-stage`},[
 a(`img`,{class:`encoding-equation rff-equation`,style:{display:k.value>=1?``:`none`},src:`/talks/neftalk/figures/encoding/rff-equation.png`,alt:`Gamma of v equals the concatenated cosine and sine of 2 pi B v, transposed into a feature column vector.`},null,4),
 a(`img`,{class:`geo-inr-diagram`,src:k.value>=1?`/talks/neftalk/figures/encoding/pipeline-rff.svg`:`/talks/neftalk/figures/encoding/pipeline-identity.svg`,alt:k.value>=1?`Pixel location → random Fourier features → neural network → image reconstruction.`:`Pixel location → no encoding → neural network → image reconstruction.`},null,8,[`src`,`alt`]),
 a(`img`,{class:`rff-result`,src:k.value>=1?`/talks/neftalk/figures/encoding/tancik-with-fourier.png`:`/talks/neftalk/figures/encoding/tancik-no-fourier.png`,alt:k.value>=1?`Image reconstruction with Fourier features, reproduced from Tancik et al..`:`Image reconstruction without Fourier features, reproduced from Tancik et al..`},null,8,[`src`,`alt`]),
 a(`p`,{class:`rff-sampling`,style:{display:k.value>=1?``:`none`}},[
  a(`i`,null,`B`),a(`sub`,null,`ij`),a(`span`,null,` ∼ 𝒩(0, σ`),a(`sup`,null,`2`),a(`span`,null,`), sampled once and fixed`)
 ],4)
]),
 a(`a`,{class:`geo-inr-citation`,href:`https://proceedings.neurips.cc/paper_files/paper/2020/file/55053683268957697aa39fba6f231c68-Paper.pdf`,target:`_blank`,rel:`noopener noreferrer`},[
 a(`span`,null,`Tancik et al. (2020)`),
 a(`span`,null,`Fourier Features Let Networks Learn High Frequency Functions in Low Dimensional Domains`)
])
]),_:1},16))}};export{d as default};
