(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,39355,e=>{"use strict";var t=e.i(31067),r=e.i(71645),s=e.i(90072),n=e.i(38408),o=e.i(98903);let i={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},a={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `},u=r.forwardRef(({scale:e=10,frames:u=1/0,opacity:v=1,width:c=1,height:l=1,blur:f=1,near:m=0,far:h=10,resolution:x=512,smooth:d=!0,color:p="#000000",depthWrite:y=!1,renderOrder:g,...D},U)=>{let M,w,j=r.useRef(null),b=(0,n.f)(e=>e.scene),P=(0,n.f)(e=>e.gl),S=r.useRef(null);c*=Array.isArray(e)?e[0]:e||1,l*=Array.isArray(e)?e[1]:e||1;let[R,I,E,T,C,_,k]=r.useMemo(()=>{let e=new s.qL(x,x),t=new s.qL(x,x);t.texture.generateMipmaps=e.texture.generateMipmaps=!1;let r=new s.CQ(c,l).rotateX(Math.PI/2),n=new s.kE(r),o=new s.QQ;o.depthTest=o.depthWrite=!1,o.onBeforeCompile=e=>{e.uniforms={...e.uniforms,ucolor:{value:new s.Es(p)}},e.fragmentShader=e.fragmentShader.replace("void main() {",`uniform vec3 ucolor;
           void main() {
          `),e.fragmentShader=e.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );")};let u=new s.Zg(i),v=new s.Zg(a);return v.depthTest=u.depthTest=!1,[e,r,o,n,u,v,t]},[x,c,l,e,p]),q=e=>{T.visible=!0,T.material=C,C.uniforms.tDiffuse.value=R.texture,C.uniforms.h.value=e/256,P.setRenderTarget(k),P.render(T,S.current),T.material=_,_.uniforms.tDiffuse.value=k.texture,_.uniforms.v.value=e/256,P.setRenderTarget(R),P.render(T,S.current),T.visible=!1},A=0;return(0,o.f)(()=>{S.current&&(1/0===u||A<u)&&(A++,M=b.background,w=b.overrideMaterial,j.current.visible=!1,b.background=null,b.overrideMaterial=E,P.setRenderTarget(R),P.render(b,S.current),q(f),d&&q(.4*f),P.setRenderTarget(null),j.current.visible=!0,b.overrideMaterial=w,b.background=M)}),r.useImperativeHandle(U,()=>j.current,[]),r.createElement("group",(0,t.f)({"rotation-x":Math.PI/2},D,{ref:j}),r.createElement("mesh",{renderOrder:g,geometry:I,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},r.createElement("meshBasicMaterial",{transparent:!0,map:R.texture,opacity:v,depthWrite:y})),r.createElement("orthographicCamera",{ref:S,args:[-c/2,c/2,l/2,-l/2,m,h]}))});e.s(["f",0,u],39355)},80542,e=>{"use strict";var t=e.i(43476),r=e.i(75056),s=e.i(98903),n=e.i(39355),o=e.i(43257),i=e.i(48455),a=e.i(71645),u=e.i(90072);let v=(e,t,r)=>e+(t-e)*r;function c({colour:e,exploded:r,collar:n,angle:o,drag:i,still:l,labels:f}){let m=(0,a.useRef)(null),h=(0,a.useRef)(null),x=(0,a.useRef)([]),d=(0,a.useRef)([]),p=(0,a.useRef)([]),y=(0,a.useMemo)(()=>new u.cE,[]),g=(0,a.useMemo)(()=>{let e=[];for(let t=0;t<=40;t++){let r=t/40*Math.PI;e.push(new u.cE(.85*Math.cos(r),.62+.74*Math.sin(r),0))}return new u.Dn(new u.$7(e),80,.065,20,!1)},[]),D=(0,a.useMemo)(()=>{let e=[];for(let t=0;t<=30;t++){let r=Math.PI*(.22+t/30*.56);e.push(new u.cE(.77*Math.cos(r),.62+.64*Math.sin(r),0))}return new u.Dn(new u.$7(e),60,.085,16,!1)},[]),U=(0,a.useMemo)(()=>{let e=[];for(let t=0;t<=12;t++){let r=t/12*(Math.PI/2);e.push(new u.wq(.12*Math.sin(r)+t/12*.34,-(.12*Math.cos(r))+.12))}e.push(new u.wq(.46,.28)),e.push(new u.wq(.46-.04,.34)),e.push(new u.wq(.001,.34));let t=new u.rj(e,64);return t.rotateZ(Math.PI/2),t},[]);(0,s.f)(({camera:e,size:t},s)=>{let a=l?1:1-Math.exp(-(5*s)),u=m.current;u&&(u.rotation.x=v(u.rotation.x,o[0]+(i.current?.y??0),a),u.rotation.y=v(u.rotation.y,o[1]+(i.current?.x??0),a)),h.current&&(h.current.position.y=v(h.current.position.y,.45*!!r,a)),x.current.forEach((e,t)=>{if(!e)return;let s=0===t?-1:1;e.position.x=v(e.position.x,s*(r?1.75:1.02),a),e.rotation.y=v(e.rotation.y,n?Math.PI/2*s:0,a)}),d.current.forEach((e,t)=>{e&&(e.position.x=v(e.position.x,-(0===t?-1:1)*(r?.95:.36),a))}),p.current.forEach((r,s)=>{let n=f.current?.[s];if(!r||!n)return;r.getWorldPosition(y).project(e);let o=(.5*y.x+.5)*t.width,i=(-(.5*y.y)+.5)*t.height;n.style.transform=`translate(${o.toFixed(1)}px, ${i.toFixed(1)}px) translate(-50%, -50%)`,n.style.opacity=y.z<1?"1":"0"})});let M=(0,t.jsx)("meshStandardMaterial",{color:e.shell,metalness:.55,roughness:.38});return(0,t.jsxs)("group",{ref:m,position:[0,-.25,0],children:[(0,t.jsxs)("group",{ref:h,children:[(0,t.jsx)("mesh",{geometry:g,castShadow:!0,children:(0,t.jsx)("meshStandardMaterial",{color:e.band,metalness:.1,roughness:.55})}),(0,t.jsx)("mesh",{geometry:D,castShadow:!0,children:(0,t.jsx)("meshStandardMaterial",{color:e.soft,roughness:1})}),(0,t.jsx)("object3D",{ref:e=>{e&&(p.current[0]=e)},position:[0,1.55,0]})]}),[0,1].map(r=>{let s=0===r?-1:1;return(0,t.jsxs)("group",{ref:e=>{e&&(x.current[r]=e)},position:[1.02*s,0,0],children:[(0,t.jsxs)("mesh",{position:[-(.17*s),.42,0],castShadow:!0,children:[(0,t.jsx)("cylinderGeometry",{args:[.04,.04,.3,16]}),M]}),(0,t.jsxs)("mesh",{position:[-(.17*s),.58,0],castShadow:!0,children:[(0,t.jsx)("cylinderGeometry",{args:[.075,.075,.08,24]}),(0,t.jsx)("meshStandardMaterial",{color:e.pivot,metalness:.3,roughness:.4})]}),(0,t.jsx)("mesh",{"rotation-z":0,position:[.02*s,0,0],geometry:U,scale:[s,1,1],castShadow:!0,children:M}),(0,t.jsxs)("mesh",{ref:e=>{e&&(d.current[r]=e)},position:[-(.36*s),0,0],"rotation-y":Math.PI/2,castShadow:!0,children:[(0,t.jsx)("torusGeometry",{args:[.33,.11,20,48]}),(0,t.jsx)("meshStandardMaterial",{color:e.soft,roughness:1})]}),(0,t.jsx)("object3D",{ref:e=>{e&&(p.current[1===r?1:2]=e)},position:1===r?[.5,-.55,0]:[-.2,.78,0]})]},r)})]})}e.s(["default",0,function({colour:e,angle:s,exploded:u,collar:v,still:l}){let f=(0,a.useRef)({x:0,y:0}),m=(0,a.useRef)([]),h=(0,a.useRef)(null);return(0,t.jsxs)("div",{className:"absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing",onPointerDown:e=>{h.current={x:e.clientX,y:e.clientY,bx:f.current.x,by:f.current.y},e.currentTarget.setPointerCapture(e.pointerId)},onPointerMove:e=>{h.current&&(f.current.x=h.current.bx+(e.clientX-h.current.x)*.008,f.current.y=Math.max(-.8,Math.min(.8,h.current.by+(e.clientY-h.current.y)*.005)))},onPointerUp:()=>h.current=null,children:[(0,t.jsxs)(r.f,{shadows:!0,dpr:[1,1.75],camera:{position:[0,.4,5.4],fov:32},frameloop:"always","aria-hidden":!0,children:[(0,t.jsx)(c,{colour:e,exploded:u,collar:v,angle:s,drag:f,still:l,labels:m}),(0,t.jsx)(n.f,{position:[0,-1.15,0],opacity:.35,blur:2.6,scale:8,far:3}),(0,t.jsxs)(o.f,{resolution:256,children:[(0,t.jsx)(i.f,{form:"rect",intensity:2.5,position:[0,4,3],scale:[8,2,1]}),(0,t.jsx)(i.f,{form:"rect",intensity:1.4,position:[-5,1,2],"rotation-y":Math.PI/2,scale:[4,3,1]}),(0,t.jsx)(i.f,{form:"rect",intensity:.8,color:"#ffd9c2",position:[5,0,-2],"rotation-y":-Math.PI/2,scale:[4,2,1]})]}),(0,t.jsx)("ambientLight",{intensity:.3})]}),["Single-tube band","Lathe-turned cup","Pivot: folds 90°"].map((r,s)=>(0,t.jsx)("span",{ref:e=>{m.current[s]=e},className:"pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-semibold shadow-[0_8px_20px_-10px_rgba(0,0,0,0.4)]",style:2===s?{background:"#d8d3c9"===e.pivot?"#2b2a28":e.pivot,color:"#fff",opacity:0}:{background:"rgba(255,255,255,0.92)",color:"#0b0b0f",opacity:0},children:r},r))]})}])},37517,function(e){e.n(e.i(80542))}]);