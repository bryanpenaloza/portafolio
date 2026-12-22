/* Camiseta en 3D: una sola malla, los diseños se estampan por delante y por detrás */
import * as T from './lib/three.module.min.js';
const base=new URL('.',import.meta.url).href,tx=new T.TextureLoader();let geo;
const malla=()=>geo||=fetch(base+'prendas/camiseta.bin').then(r=>r.arrayBuffer()).then(b=>{const[n,f]=new Uint32Array(b,0,2),g=new T.BufferGeometry;
 g.setAttribute('position',new T.BufferAttribute(new Int16Array(b,8,n*3),3,true));g.setAttribute('normal',new T.BufferAttribute(new Int16Array(b,8+n*6,n*3),3,true));g.setIndex(new T.BufferAttribute(new Uint16Array(b,8+n*12,f*3),1));return g});
const lee=u=>new Promise((ok,no)=>tx.load(new URL(u,base).href,t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;ok(t)},0,no));
/* f y e: {src, x, y, w} en unidades de la prenda (alto total: 1) */
export async function prenda(cv,{color='#eceae5',f,e,lavado=0,fijo=false,luz=1}){
 const[g,tf,te]=await Promise.all([malla(),lee(f.src),lee(e.src)]);
 const r=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,preserveDrawingBuffer:fijo});r.toneMapping=T.NoToneMapping;
 const s=new T.Scene,c=new T.PerspectiveCamera(24,1,.1,20);c.position.set(0,.05,3.05);c.lookAt(0,-.045,0);
 s.add(new T.HemisphereLight('#ffffff','#8f86ab',1.0*luz));const l=(co,i,x,y,z)=>{const d=new T.DirectionalLight(co,i*luz);d.position.set(x,y,z);s.add(d)};l('#ffffff',2.1,-3,2.6,1.9);l('#d9ccff',.7,3.2,.4,.8);l('#ffffff',1.0,2.4,2,-2.4);
 const cj=(o,t)=>new T.Vector4(o.x||0,o.y,o.w,o.w*t.image.height/t.image.width),m=new T.MeshStandardMaterial({color,roughness:.92,side:T.DoubleSide});
 m.onBeforeCompile=h=>{Object.assign(h.uniforms,{tf:{value:tf},te:{value:te},cf:{value:cj(f,tf)},ce:{value:cj(e,te)},lav:{value:lavado}});
  h.vertexShader=h.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP,vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position*.55;vO=normal;');
  h.fragmentShader=h.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vP,vO;uniform sampler2D tf,te;uniform vec4 cf,ce;uniform float lav;
float hs(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ru(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec4 sello(sampler2D t,vec4 c,float k,vec2 dx,vec2 dy){vec2 u=vec2((vP.x*k-c.x)/c.z+.5,(vP.y-c.y)/c.w+.5);if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0);return textureGrad(t,u,dx/c.zw,dy/c.zw);}`)
  .replace('#include <opaque_fragment>','outgoingLight=sqrt(outgoingLight*outgoingLight+.045*diffuseColor.rgb*diffuseColor.rgb);\n#include <opaque_fragment>')
  .replace('#include <color_fragment>',`#include <color_fragment>
if(lav>0.){float q=ru(vP*48.)*.3+ru(vP*120.)*.4+ru(vP*300.)*.4;diffuseColor.rgb+=lav*pow(q,2.4)*vec3(.2,.2,.21);}
diffuseColor.rgb*=.97+.05*ru(vP*vec3(420.,900.,420.));
/* el lado se decide por la posición, no por el pliegue: así la tela arrugada no se come el dibujo */
vec2 dx=dFdx(vP.xy),dy=dFdy(vP.xy);vec4 se=vP.z>.03&&vO.z>-.4?sello(tf,cf,1.,dx,dy):vP.z<-.03&&vO.z<.4?sello(te,ce,-1.,dx*vec2(-1,1),dy*vec2(-1,1)):vec4(0);if(gl_FrontFacing)diffuseColor.rgb=mix(diffuseColor.rgb,se.rgb,se.a);`)};
 const o=new T.Mesh(g,m);o.scale.setScalar(.55);s.add(o);
 const med=(w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio||1,2))=>{if(!w||!h)return;r.setPixelRatio(d);r.setSize(w,h,false);c.aspect=w/h;c.position.z=2.75*Math.max(1.14,.95/c.aspect);c.updateProjectionMatrix()};med();
 return{med,o,pinta(a,i=0){o.rotation.set(i,a,0);r.render(s,c)}}}
