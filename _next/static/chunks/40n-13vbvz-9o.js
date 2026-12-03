(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,68911,e=>{"use strict";var t=e.i(90072);e.s(["$",0,function(e,r=1e-4){r=Math.max(r,Number.EPSILON);let n={},i=e.getIndex(),o=e.getAttribute("position"),a=i?i.count:o.count,s=0,l=Object.keys(e.attributes),c={},f={},u=[],m=["getX","getY","getZ","getW"];for(let t=0,r=l.length;t<r;t++){let r=l[t];c[r]=[];let n=e.morphAttributes[r];n&&(f[r]=Array(n.length).fill(0).map(()=>[]))}let d=Math.pow(10,Math.log10(1/r));for(let t=0;t<a;t++){let r=i?i.getX(t):t,o="";for(let t=0,n=l.length;t<n;t++){let n=l[t],i=e.getAttribute(n),a=i.itemSize;for(let e=0;e<a;e++)o+=`${~~(i[m[e]](r)*d)},`}if(o in n)u.push(n[o]);else{for(let t=0,n=l.length;t<n;t++){let n=l[t],i=e.getAttribute(n),o=e.morphAttributes[n],a=i.itemSize,s=c[n],u=f[n];for(let e=0;e<a;e++){let t=m[e];if(s.push(i[t](r)),o)for(let e=0,n=o.length;e<n;e++)u[e].push(o[e][t](r))}}n[o]=s,u.push(s),s++}}let h=e.clone();for(let r=0,n=l.length;r<n;r++){let n=l[r],i=e.getAttribute(n),o=new i.array.constructor(c[n]),a=new t.f5(o,i.itemSize,i.normalized);if(h.setAttribute(n,a),n in f)for(let r=0;r<f[n].length;r++){let i=e.morphAttributes[n][r],o=new i.array.constructor(f[n][r]),a=new t.f5(o,i.itemSize,i.normalized);h.morphAttributes[n][r]=a}}return h.setIndex(u),h},"Z",0,function(e,r=Math.PI/3){let n=Math.cos(r),i=(1+1e-10)*100,o=[new t.cE,new t.cE,new t.cE],a=new t.cE,s=new t.cE,l=new t.cE,c=new t.cE;function f(e){let t=~~(e.x*i),r=~~(e.y*i),n=~~(e.z*i);return`${t},${r},${n}`}let u=e.index?e.toNonIndexed():e,m=u.attributes.position,d={};for(let e=0,r=m.count/3;e<r;e++){let r=3*e,n=o[0].fromBufferAttribute(m,r+0),i=o[1].fromBufferAttribute(m,r+1),l=o[2].fromBufferAttribute(m,r+2);a.subVectors(l,i),s.subVectors(n,i);let c=new t.cE().crossVectors(a,s).normalize();for(let e=0;e<3;e++){let t=f(o[e]);t in d||(d[t]=[]),d[t].push(c)}}let h=new Float32Array(3*m.count),p=new t.f5(h,3,!1);for(let e=0,t=m.count/3;e<t;e++){let t=3*e,r=o[0].fromBufferAttribute(m,t+0),i=o[1].fromBufferAttribute(m,t+1),u=o[2].fromBufferAttribute(m,t+2);a.subVectors(u,i),s.subVectors(r,i),l.crossVectors(a,s).normalize();for(let e=0;e<3;e++){let r=d[f(o[e])];c.set(0,0,0);for(let e=0,t=r.length;e<t;e++){let t=r[e];l.dot(t)>n&&c.add(t)}c.normalize(),p.setXYZ(t+e,c.x,c.y,c.z)}}return u.setAttribute("normal",p),u}],68911)},61662,e=>{"use strict";var t,r,n,i,o=e.i(43476),a=e.i(75056),s=e.i(98903),l=e.i(38408),c=e.i(43257),f=e.i(48455),u=e.i(31067),m=e.i(90072),d=e.i(71645),h=e.i(48823);function p(e,t,r){let n=(0,l.f)(e=>e.size),i=(0,l.f)(e=>e.viewport),o="number"==typeof e?e:n.width*i.dpr,a="number"==typeof t?t:n.height*i.dpr,s=("number"==typeof e?r:e)||{},{samples:c=0,depth:f,...u}=s,h=null!=f?f:s.depthBuffer,p=d.useMemo(()=>{let e=new m.qL(o,a,{minFilter:m.VV,magFilter:m.VV,type:m.HN,...u});return h&&(e.depthTexture=new m.ei(o,a,m.h5)),e.samples=c,e},[]);return d.useLayoutEffect(()=>{p.setSize(o,a),c&&(p.samples=c)},[c,p,o,a]),d.useEffect(()=>()=>p.dispose(),[]),p}var v=m;let g=(t={},r="void main() { }",n="void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0); discard;  }",(i=class extends v.Zg{constructor(e){for(let i in super({vertexShader:r,fragmentShader:n,...e}),t)this.uniforms[i]=new v.MY(t[i]),Object.defineProperty(this,i,{get(){return this.uniforms[i].value},set(e){this.uniforms[i].value=e}});this.uniforms=v.SP.clone(this.uniforms)}}).key=v.rB.generateUUID(),i);class x extends m.Ox{constructor(e=6,t=!1){super(),this.uniforms={chromaticAberration:{value:.05},transmission:{value:0},_transmission:{value:1},transmissionMap:{value:null},roughness:{value:0},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:1/0},attenuationColor:{value:new m.Es("white")},anisotropicBlur:{value:.1},time:{value:0},distortion:{value:0},distortionScale:{value:.5},temporalDistortion:{value:0},buffer:{value:null}},this.onBeforeCompile=r=>{var n;r.uniforms={...r.uniforms,...this.uniforms},(null!=(n=this.anisotropy)?n:0)>0&&(r.defines.USE_ANISOTROPY=""),t?r.defines.USE_SAMPLER="":r.defines.USE_TRANSMISSION="",r.fragmentShader=`
      uniform float chromaticAberration;         
      uniform float anisotropicBlur;      
      uniform float time;
      uniform float distortion;
      uniform float distortionScale;
      uniform float temporalDistortion;
      uniform sampler2D buffer;

      vec3 random3(vec3 c) {
        float j = 4096.0*sin(dot(c,vec3(17.0, 59.4, 15.0)));
        vec3 r;
        r.z = fract(512.0*j);
        j *= .125;
        r.x = fract(512.0*j);
        j *= .125;
        r.y = fract(512.0*j);
        return r-0.5;
      }

      uint hash( uint x ) {
        x += ( x << 10u );
        x ^= ( x >>  6u );
        x += ( x <<  3u );
        x ^= ( x >> 11u );
        x += ( x << 15u );
        return x;
      }

      // Compound versions of the hashing algorithm I whipped together.
      uint hash( uvec2 v ) { return hash( v.x ^ hash(v.y)                         ); }
      uint hash( uvec3 v ) { return hash( v.x ^ hash(v.y) ^ hash(v.z)             ); }
      uint hash( uvec4 v ) { return hash( v.x ^ hash(v.y) ^ hash(v.z) ^ hash(v.w) ); }

      // Construct a float with half-open range [0:1] using low 23 bits.
      // All zeroes yields 0.0, all ones yields the next smallest representable value below 1.0.
      float floatConstruct( uint m ) {
        const uint ieeeMantissa = 0x007FFFFFu; // binary32 mantissa bitmask
        const uint ieeeOne      = 0x3F800000u; // 1.0 in IEEE binary32
        m &= ieeeMantissa;                     // Keep only mantissa bits (fractional part)
        m |= ieeeOne;                          // Add fractional part to 1.0
        float  f = uintBitsToFloat( m );       // Range [1:2]
        return f - 1.0;                        // Range [0:1]
      }

      // Pseudo-random value in half-open range [0:1].
      float randomBase( float x ) { return floatConstruct(hash(floatBitsToUint(x))); }
      float randomBase( vec2  v ) { return floatConstruct(hash(floatBitsToUint(v))); }
      float randomBase( vec3  v ) { return floatConstruct(hash(floatBitsToUint(v))); }
      float randomBase( vec4  v ) { return floatConstruct(hash(floatBitsToUint(v))); }
      float rand(float seed) {
        float result = randomBase(vec3(gl_FragCoord.xy, seed));
        return result;
      }

      const float F3 =  0.3333333;
      const float G3 =  0.1666667;

      float snoise(vec3 p) {
        vec3 s = floor(p + dot(p, vec3(F3)));
        vec3 x = p - s + dot(s, vec3(G3));
        vec3 e = step(vec3(0.0), x - x.yzx);
        vec3 i1 = e*(1.0 - e.zxy);
        vec3 i2 = 1.0 - e.zxy*(1.0 - e);
        vec3 x1 = x - i1 + G3;
        vec3 x2 = x - i2 + 2.0*G3;
        vec3 x3 = x - 1.0 + 3.0*G3;
        vec4 w, d;
        w.x = dot(x, x);
        w.y = dot(x1, x1);
        w.z = dot(x2, x2);
        w.w = dot(x3, x3);
        w = max(0.6 - w, 0.0);
        d.x = dot(random3(s), x);
        d.y = dot(random3(s + i1), x1);
        d.z = dot(random3(s + i2), x2);
        d.w = dot(random3(s + 1.0), x3);
        w *= w;
        w *= w;
        d *= w;
        return dot(d, vec4(52.0));
      }

      float snoiseFractal(vec3 m) {
        return 0.5333333* snoise(m)
              +0.2666667* snoise(2.0*m)
              +0.1333333* snoise(4.0*m)
              +0.0666667* snoise(8.0*m);
      }
`+r.fragmentShader,r.fragmentShader=r.fragmentShader.replace("#include <transmission_pars_fragment>",`
        #ifdef USE_TRANSMISSION
          // Transmission code is based on glTF-Sampler-Viewer
          // https://github.com/KhronosGroup/glTF-Sample-Viewer
          uniform float _transmission;
          uniform float thickness;
          uniform float attenuationDistance;
          uniform vec3 attenuationColor;
          #ifdef USE_TRANSMISSIONMAP
            uniform sampler2D transmissionMap;
          #endif
          #ifdef USE_THICKNESSMAP
            uniform sampler2D thicknessMap;
          #endif
          uniform vec2 transmissionSamplerSize;
          uniform sampler2D transmissionSamplerMap;
          uniform mat4 modelMatrix;
          uniform mat4 projectionMatrix;
          varying vec3 vWorldPosition;
          vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in vec3 modelScale ) {
            // Direction of refracted light.
            // n is normalized once when the sample normal is built.
            vec3 refractionVector = refract( - v, n, 1.0 / ior );
            // The thickness is specified in local space.
            return normalize( refractionVector ) * thickness * modelScale;
          }
          float applyIorToRoughness( const in float roughness, const in float ior ) {
            // Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
            // an IOR of 1.5 results in the default amount of microfacet refraction.
            return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
          }
          vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
            float framebufferLod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );            
            #ifdef USE_SAMPLER
              #ifdef texture2DLodEXT
                return texture2DLodEXT(transmissionSamplerMap, fragCoord.xy, framebufferLod);
              #else
                return texture2D(transmissionSamplerMap, fragCoord.xy, framebufferLod);
              #endif
            #else
              return texture2D(buffer, fragCoord.xy);
            #endif
          }
          vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
            const in vec3 position, const in vec3 modelScale, const in vec3 attenuationCoefficient, const in vec3 F,
            const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
            const in float attenuationDistance ) {
            vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelScale );
            vec3 refractedRayExit = position + transmissionRay;
            // Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
            vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
            vec2 refractionCoords = ndcPos.xy / ndcPos.w;
            refractionCoords += 1.0;
            refractionCoords /= 2.0;
            // Sample framebuffer to get pixel the refracted ray hits.
            vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
            vec3 attenuatedColor = transmittedLight.rgb;
            if ( !isinf( attenuationDistance ) ) {
              // Apply Beer's law.
              attenuatedColor *= exp( - attenuationCoefficient * length( transmissionRay ) );
            }
            return vec4( ( 1.0 - F ) * attenuatedColor * diffuseColor, transmittedLight.a );
          }
        #endif
`),r.fragmentShader=r.fragmentShader.replace("#include <transmission_fragment>",`  
        // Improve the refraction to use the world pos
        material.transmission = _transmission;
        material.transmissionAlpha = 1.0;
        material.thickness = thickness;
        material.attenuationDistance = attenuationDistance;
        material.attenuationColor = attenuationColor;
        #ifdef USE_TRANSMISSIONMAP
          material.transmission *= texture2D( transmissionMap, vUv ).r;
        #endif
        #ifdef USE_THICKNESSMAP
          material.thickness *= texture2D( thicknessMap, vUv ).g;
        #endif
        
        if (material.transmission != 0.0) {
          vec3 pos = vWorldPosition;
          float runningSeed = 0.0;
          vec3 v = normalize( cameraPosition - pos );
          vec3 n = inverseTransformDirection( normal, viewMatrix );
          vec3 transmission = vec3(0.0);
          float randomCoords = rand(runningSeed++);
          float thickness_smear = thickness * max(pow(roughnessFactor, 0.33), anisotropicBlur);
          vec3 distortionNormal = vec3(0.0);
          vec3 temporalOffset = vec3(time, -time, -time) * temporalDistortion;

          vec3 modelScale = vec3(
            length( vec3( modelMatrix[ 0 ].xyz ) ),
            length( vec3( modelMatrix[ 1 ].xyz ) ),
            length( vec3( modelMatrix[ 2 ].xyz ) )
          );

          // Beer's-law coefficient
          vec3 attenuationCoefficient = vec3(0.0);
          if ( !isinf( material.attenuationDistance ) ) {
            attenuationCoefficient = -log( material.attenuationColor ) / material.attenuationDistance;
          }

          if (distortion > 0.0) {
            distortionNormal = distortion * vec3(snoiseFractal(vec3((pos * distortionScale + temporalOffset))), snoiseFractal(vec3(pos.zxy * distortionScale - temporalOffset)), snoiseFractal(vec3(pos.yxz * distortionScale + temporalOffset)));
          }
          for (float i = 0.0; i < ${e}.0; i ++) {
            vec3 sampleNorm;
            if (roughnessFactor > 0.0) {
              sampleNorm = normalize(n + roughnessFactor * roughnessFactor * 2.0 * normalize(vec3(rand(runningSeed++) - 0.5, rand(runningSeed++) - 0.5, rand(runningSeed++) - 0.5)) * pow(rand(runningSeed++), 0.33) + distortionNormal);
            } else {
              // Smooth surfaces skip four hashes, a pow, and a normalization per sample
              sampleNorm = normalize(n + distortionNormal);
            }
            float sampleProgress = (i + randomCoords) / float(${e});
            float sampleThickness = material.thickness + thickness_smear * sampleProgress;
            // Fresnel is identical for RGB; only the refracted IOR changes.
            vec3 F = EnvironmentBRDF( sampleNorm, v, material.specularColor, material.specularF90, material.roughness );
            if (chromaticAberration == 0.0) {
              // With one IOR, a single framebuffer sample supplies all RGB channels
              transmission += getIBLVolumeRefraction(
                sampleNorm, v, material.roughness, material.diffuseColor, pos, modelScale, attenuationCoefficient, F,
                viewMatrix, projectionMatrix, material.ior, sampleThickness, material.attenuationDistance
              ).rgb;
            } else {
              float aberration = chromaticAberration * sampleProgress;
              transmission.r += getIBLVolumeRefraction(
                sampleNorm, v, material.roughness, material.diffuseColor, pos, modelScale, attenuationCoefficient, F,
                viewMatrix, projectionMatrix, material.ior, sampleThickness, material.attenuationDistance
              ).r;
              transmission.g += getIBLVolumeRefraction(
                sampleNorm, v, material.roughness, material.diffuseColor, pos, modelScale, attenuationCoefficient, F,
                viewMatrix, projectionMatrix, material.ior * (1.0 + aberration), sampleThickness, material.attenuationDistance
              ).g;
              transmission.b += getIBLVolumeRefraction(
                sampleNorm, v, material.roughness, material.diffuseColor, pos, modelScale, attenuationCoefficient, F,
                viewMatrix, projectionMatrix, material.ior * (1.0 + 2.0 * aberration), sampleThickness, material.attenuationDistance
              ).b;
            }
          }
          transmission /= ${e}.0;
          totalDiffuse = mix( totalDiffuse, transmission, material.transmission );
        }
`)},Object.keys(this.uniforms).forEach(e=>Object.defineProperty(this,e,{get:()=>this.uniforms[e].value,set:t=>this.uniforms[e].value=t}))}}let S=d.forwardRef(({buffer:e,transmissionSampler:t=!1,backside:r=!1,side:n=m.de,transmission:i=1,thickness:o=0,backsideThickness:a=0,backsideEnvMapIntensity:l=1,samples:c=10,resolution:f,backsideResolution:v,background:S,anisotropy:b,anisotropicBlur:w,...y},M)=>{let I,C,T,R;(0,h.f)({MeshTransmissionMaterial:x});let k=d.useRef(null),[A]=d.useState(()=>new g),E=null!=v?v:f,z=p(E,E),B=p(f,f);return(0,s.f)(e=>{let i=k.current;if(i.uniforms.time.value=e.clock.elapsedTime,i.uniforms.buffer.value===B.texture&&!t){var s;(R=null==(s=i.__r3f)||null==(s=s.parent)?void 0:s.object)&&i.visible&&0!==i.uniforms._transmission.value&&(T=e.gl.toneMapping,I=e.scene.background,C=i.envMapIntensity,e.gl.toneMapping=m.rK,S&&(e.scene.background=S),R.material=A,r&&(e.gl.setRenderTarget(z),e.gl.render(e.scene,e.camera),R.material=i,i.uniforms.buffer.value=z.texture,i.uniforms.thickness.value=a,i.side=m.tw,n!==m.tw&&(i.needsUpdate=!0),i.envMapIntensity=l),e.gl.setRenderTarget(B),e.gl.render(e.scene,e.camera),R.material=i,i.uniforms.thickness.value=o,i.side=n,r&&n!==m.tw&&(i.needsUpdate=!0),i.uniforms.buffer.value=B.texture,i.envMapIntensity=C,e.scene.background=I,e.gl.setRenderTarget(null),e.gl.toneMapping=T)}}),d.useImperativeHandle(M,()=>k.current,[]),d.createElement("meshTransmissionMaterial",(0,u.f)({args:[c,t],ref:k},y,{buffer:e||B.texture,_transmission:i,anisotropicBlur:null!=w?w:b,transmission:t?i:0,thickness:o,side:n}))});var b=e.i(68911);let w=d.forwardRef(function({args:[e=1,t=1,r=1]=[],radius:n=.05,steps:i=1,smoothness:o=4,bevelSegments:a=4,creaseAngle:s=.4,children:l,...c},f){return d.createElement("mesh",(0,u.f)({ref:f},c),d.createElement(y,{args:[e,t,r],radius:n,steps:i,smoothness:o,bevelSegments:a,creaseAngle:s}),l)}),y=d.forwardRef(function({args:[e=1,t=1,r=1]=[],radius:n=.05,steps:i=1,smoothness:o=4,bevelSegments:a=4,creaseAngle:s=.4,...l},c){let f=d.useMemo(()=>{let r,i;return r=new m.Ow,i=n-1e-5,r.absarc(1e-5,1e-5,1e-5,-Math.PI/2,-Math.PI,!0),r.absarc(1e-5,t-2*i,1e-5,Math.PI,Math.PI/2,!0),r.absarc(e-2*i,t-2*i,1e-5,Math.PI/2,0,!0),r.absarc(e-2*i,1e-5,1e-5,0,-Math.PI/2,!0),r},[e,t,n]),h=d.useMemo(()=>({depth:r-2*n,bevelEnabled:!0,bevelSegments:2*a,steps:i,bevelSize:n-1e-5,bevelThickness:n,curveSegments:o}),[r,n,o,a,i]),p=d.useRef(null);return d.useLayoutEffect(()=>{p.current&&(p.current.center(),(0,b.Z)(p.current,s))},[f,h,s]),d.useImperativeHandle(c,()=>p.current),d.createElement("extrudeGeometry",(0,u.f)({ref:p,args:[f,h]},l))});function M({progress:e,still:t,family:r}){let n,i=(0,d.useRef)(null),{viewport:a,invalidate:c}=(0,l.f)(),f=(n=(0,d.useMemo)(()=>{let e=document.createElement("canvas");e.width=2048,e.height=1024;let t=new m.Nk(e);return t.colorSpace=m.nj,t.anisotropy=4,t},[]),(0,d.useEffect)(()=>{let e=!0,t=async()=>{try{await document.fonts.load(`600 100px ${r}`)}catch{}if(!e)return;let t=n.image,i=t.getContext("2d");i.fillStyle="#f5f5f2",i.fillRect(0,0,t.width,t.height);let o=new Date,a=String(o.getHours()).padStart(2,"0"),s=String(o.getMinutes()).padStart(2,"0");i.fillStyle="#111",i.textAlign="center",i.textBaseline="middle",i.font=`600 520px ${r}, -apple-system, "Segoe UI", sans-serif`,i.fillText(`${a}:${s}`,t.width/2,t.height/2+20),i.font=`500 64px ${r}, sans-serif`,i.fillStyle="#8a8f98",i.fillText("H O U R",t.width/2,t.height-110),n.needsUpdate=!0,c()};t();let i=window.setInterval(t,15e3);return()=>{e=!1,window.clearInterval(i)}},[n,r,c]),n),u=Math.min(1,a.width/5.2);return(0,s.f)((r,n)=>{let o=i.current;if(!o)return;let a=t?.62:e.current??0,s=-.6+a*Math.PI*1.35,l=t?1:1-Math.exp(-(2.4*n));o.rotation.y+=(s-o.rotation.y)*l,o.rotation.x+=(.18-.3*a-o.rotation.x)*l,o.position.y=t?.15:.15+.03*Math.sin(.6*r.clock.elapsedTime)}),(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)("mesh",{position:[0,.2,-1.6],scale:[7.5*u,3.75*u,1],children:[(0,o.jsx)("planeGeometry",{}),(0,o.jsx)("meshBasicMaterial",{map:f,toneMapped:!1})]}),(0,o.jsx)("group",{ref:i,scale:u,children:(0,o.jsx)(w,{args:[1.9,2.3,.55],radius:.42,smoothness:8,children:(0,o.jsx)(S,{samples:6,resolution:512,thickness:.55,roughness:.02,ior:1.48,chromaticAberration:.06,anisotropy:.1,distortion:.05,distortionScale:.2,temporalDistortion:0,backside:!0,backsideThickness:.3,color:"#ffffff"})})})]})}e.s(["default",0,function({progress:e,still:t=!1,family:r="system-ui"}){return(0,o.jsxs)(a.f,{className:"!absolute inset-0",frameloop:t?"demand":"always",dpr:[1,1.75],camera:{position:[0,0,5.2],fov:32},gl:{antialias:!0},"aria-hidden":!0,children:[(0,o.jsx)("color",{attach:"background",args:["#f5f5f2"]}),(0,o.jsx)(M,{progress:e,still:t,family:r}),(0,o.jsxs)(c.f,{resolution:256,children:[(0,o.jsx)(f.f,{form:"rect",intensity:3,position:[0,3,2],scale:[6,1,1]}),(0,o.jsx)(f.f,{form:"rect",intensity:2,position:[-4,0,1],"rotation-y":Math.PI/2,scale:[4,2,1]}),(0,o.jsx)(f.f,{form:"rect",intensity:1.5,position:[4,-1,1],"rotation-y":-Math.PI/2,scale:[4,1,1]}),(0,o.jsx)(f.f,{form:"ring",intensity:1,position:[0,0,4],scale:2})]})]})}],61662)},34623,function(e){e.n(e.i(61662))}]);