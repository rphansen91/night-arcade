import{k as me,n as ke,o as se,F as he,p as b,U as G,q as c,W as z,H as O,N as Ge,r as je,t as w,V as d,j as V,i as Ve,R as Qe,v as $e,x as He,L as We,y as Ke,z as qe,D as Xe,E as Ye,J as Je,K as Ze,m as et,a as tt,b as st,c as it,O as at,P as rt,w as v,Q as ot,G as ge,C as nt,X as U,Y as ve,S as lt,u as be,g as ut,I as ht,s as j,l as fe,e as ft,A as ct,d as xe,M as dt,Z as pt}from"./scenery-DQojMa42.js";import{T as mt,s as gt,e as vt,b as bt}from"./render-CIDjMBzH.js";import{c as we,d as xt,h as wt}from"./guests-BpnY_NNo.js";const I={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class R{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Mt=new ke(-1,1,1,-1,0,1);class Tt extends se{constructor(){super(),this.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new he([0,2,0,0,2,0],2))}}const _t=new Tt;class ie{constructor(e){this._mesh=new me(_t,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Mt)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ct extends R{constructor(e,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,e instanceof b?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=G.clone(e.uniforms),this.material=new b({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ie(this.material)}render(e,i,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ce extends R{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,o){const a=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,l;this.inverse?(r=0,l=1):(r=1,l=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),s.buffers.stencil.setClear(l),s.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class St extends R{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class yt{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const o=e.getSize(new c);this._width=o.width,this._height=o.height,i=new z(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:O}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ct(I),this.copyPass.material.blending=Ge,this.timer=new je}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const i=this.renderer.getRenderTarget();let o=!1;for(let a=0,s=this.passes.length;a<s;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),r.needsSwap){if(o){const l=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}ce!==void 0&&(r instanceof ce?o=!0:r instanceof St&&(o=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new c);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const o=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(o,a),this.renderTarget2.setSize(o,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(o,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Pt extends R{constructor(e,i,o=null,a=null,s=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=o,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new w}render(e,i,o){const a=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=a}}const At={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new w(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class E extends R{constructor(e,i=1,o,a){super(),this.strength=i,this.radius=o,this.threshold=a,this.resolution=e!==void 0?new c(e.x,e.y):new c(256,256),this.clearColor=new w(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new z(s,r,{type:O,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const C=new z(s,r,{type:O,depthBuffer:!1});C.texture.name="UnrealBloomPass.h"+f,C.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(C);const W=new z(s,r,{type:O,depthBuffer:!1});W.texture.name="UnrealBloomPass.v"+f,W.texture.generateMipmaps=!1,this.renderTargetsVertical.push(W),s=Math.round(s/2),r=Math.round(r/2)}const l=At;this.highPassUniforms=G.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new b({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const n=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(n[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new c(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new d(1,1,1),new d(1,1,1),new d(1,1,1),new d(1,1,1),new d(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=G.clone(I.uniforms),this.blendMaterial=new b({uniforms:this.copyUniforms,vertexShader:I.vertexShader,fragmentShader:I.fragmentShader,premultipliedAlpha:!0,blending:V,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new w,this._oldClearAlpha=1,this._basic=new Ve,this._fsQuad=new ie(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,i){let o=Math.round(e/2),a=Math.round(i/2);this.renderTargetBright.setSize(o,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(o,a),this.renderTargetsVertical[s].setSize(o,a),this.separableBlurMaterials[s].uniforms.invSize.value=new c(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2)}render(e,i,o,a,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[n].uniforms.direction.value=E.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[n]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=E.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[n]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const i=[],o=e/3;for(let r=0;r<e;r++)i.push(.39894*Math.exp(-.5*r*r/(o*o))/o);const a=[],s=[];for(let r=1;r<e;r+=2){const l=i[r],n=r+1<e?i[r+1]:0,u=l+n;a.push((r*l+(r+1)*n)/u),s.push(u)}return new b({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new c(.5,.5)},direction:{value:new c(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:a},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new b({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}E.BlurDirectionX=new c(1,0);E.BlurDirectionY=new c(0,1);const D={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Et extends R{constructor(){super(),this.isOutputPass=!0,this.uniforms=G.clone(D.uniforms),this.material=new Qe({name:D.name,uniforms:this.uniforms,vertexShader:D.vertexShader,fragmentShader:D.fragmentShader}),this._fsQuad=new ie(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===He&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===We?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ke?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qe?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xe?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ye?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Je?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ze&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const m=t=>document.getElementById(t),Me=new URLSearchParams(location.search),ae=m("c"),T=et(ae),{scene:p,camera:Q,renderer:_}=T,Ft=tt(220,180),Te=st(260),_e=it({});p.add(Ft,Te,_e);const X=new at(Q,ae);X.set(new d(2,-3,6),.75,.5,54,!0);const N=new rt,Rt=new b({transparent:!0,depthWrite:!1,blending:V,side:ot,uniforms:{uTime:v.uTime,uNight:v.uNight},vertexShader:`varying vec2 vUv; varying float vF; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0);
    vec3 n = normalize(mat3(modelMatrix) * normal); vec3 v = normalize(cameraPosition - w.xyz); vF = abs(dot(n, v));
    gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uTime, uNight; varying vec2 vUv; varying float vF;
    void main(){
      float stripes = 0.55 + 0.45 * sin(vUv.x * 40.0 + uTime * 0.6) * sin(vUv.x * 17.0 - uTime * 0.4);
      float a = pow(vUv.y, 1.6) * smoothstep(0.0, 0.6, vF) * stripes * 0.16 * (1.0 - uNight * 0.85);
      gl_FragColor = vec4(vec3(0.75, 0.95, 1.0) * a, 1.0);
    }`}),re=new ge;for(let t=0;t<6;t++){const e=new nt(1.2+t%3,6+t%2*3,34,16,1,!0).translate(0,-17,0),i=new me(e,Rt),o=t*1.1,a=6+t*5;i.position.set(Math.cos(o)*a,0,Math.sin(o)*a),i.rotation.set(.18,0,-.22),re.add(i)}p.add(re);const oe=3e3,ne=new se,L=new Float32Array(oe*3),Ce=new Float32Array(oe);for(let t=0;t<oe;t++)L[t*3]=Math.random()*70,L[t*3+1]=Math.random()*30,L[t*3+2]=Math.random()*70,Ce[t]=Math.random();ne.setAttribute("position",new U(L,3));ne.setAttribute("seed",new U(Ce,1));const Se=new b({transparent:!0,depthWrite:!1,blending:V,uniforms:{uTime:v.uTime,uNight:v.uNight,uCenter:{value:new d},uDpr:{value:T.dpr}},vertexShader:`attribute float seed; uniform float uTime, uNight, uDpr; uniform vec3 uCenter; varying float vS; varying float vTw;
    void main(){
      vec3 box = vec3(70.0, 30.0, 70.0);
      vec3 p = position + vec3(sin(uTime*0.2 + seed*40.0)*0.6, -uTime*(0.15 + seed*0.25), cos(uTime*0.17 + seed*30.0)*0.6);
      p = mod(p - uCenter + box*0.5, box) - box*0.5 + uCenter;
      p.y = min(p.y, -0.5);
      vec4 mv = viewMatrix * vec4(p, 1.0);
      vS = seed; vTw = 0.5 + 0.5 * sin(uTime * (1.5 + seed * 3.0) + seed * 50.0);
      float sz = mix(1.6 + seed * 1.8, 2.5 + seed * 4.0 * vTw, uNight);
      gl_PointSize = sz * uDpr * (18.0 / -mv.z);
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`uniform float uNight; varying float vS; varying float vTw;
    void main(){
      float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d);
      vec3 day = vec3(0.85, 0.95, 1.0) * 0.35;
      vec3 night = mix(vec3(0.3, 1.0, 0.85), vec3(0.4, 0.8, 1.0), vS) * (0.25 + vTw * 0.9);
      gl_FragColor = vec4(mix(day, night, uNight) * a, 1.0);
    }`}),le=new ve(ne,Se);le.frustumCulled=!1;p.add(le);const ye=36,Nt=new lt(.7,12,6,0,Math.PI*2,0,Math.PI*.55),Bt=be(new ut({color:9067775,emissive:10514687,emissiveIntensity:1,transparent:!0,opacity:.75,roughness:.3}),{nightEmissive:!0,caustics:!1,key:"jelly",vertex:"float jp = uTime * 2.2 + instanceMatrix[3].x; transformed.xz *= 1.0 + 0.12 * sin(jp) * (1.0 - position.y); transformed.y *= 1.0 - 0.1 * sin(jp);"}),Y=new ht(Nt,Bt,ye),$=[];for(let t=0;t<ye;t++){const e=Math.random()*6.28,i=10+Math.random()*40,o=Math.cos(e)*i,a=Math.sin(e)*i;$.push(new d(o,j(o,a)+4+Math.random()*5,a))}p.add(Y);const P=[],Pe=p.getObjectByName("temple");P.push({p:new d(0,Pe.position.y+4.2,0),c:new w(16757575),s:9});P.push({p:new d(0,Pe.position.y+18.4,0),c:new w(16761963),s:7});$.forEach((t,e)=>P.push({p:t,c:new w(11565823),s:4,dyn:()=>J[e]}));const J=$.map(t=>t.clone());for(const t of _e.userData.glow??[])P.push({p:t.p,c:new w(t.c),s:t.s});const M=new se,Ae=new Float32Array(384),Ee=new Float32Array(384),Fe=new Float32Array(128);M.setAttribute("position",new U(Ae,3));M.setAttribute("color",new U(Ee,3));M.setAttribute("size",new U(Fe,1));const Re=new b({transparent:!0,depthWrite:!1,blending:V,uniforms:{uNight:v.uNight,uDpr:{value:T.dpr},uH:{value:1}},vertexShader:`attribute vec3 color; attribute float size; uniform float uDpr, uH; varying vec3 vC;
    void main(){ vC = color; vec4 mv = viewMatrix * vec4(position, 1.0); gl_PointSize = min(size * uH / -mv.z, 320.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform float uNight; varying vec3 vC;
    void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = exp(-d * d * 4.0) * (1.0 - d); gl_FragColor = vec4(vC * max(a, 0.0) * (0.1 + uNight * 1.4), 1.0); }`}),H=new ve(M,Re);H.frustumCulled=!1;H.renderOrder=5;p.add(H);const Ne={p:new d,c:new w(5239551),s:3.5};P.push(Ne);const Be=new mt(p);let A=gt().map(t=>({...t}));const Ut=["straight","dive","level","straight","right","straight","right","straight","straight","straight","rise","straight","level","right","straight","right"];for(const t of Ut){const e=vt(A[A.length-1].end,t,t==="rise"||A.length>12);e.piece&&A.push(e.piece)}let y=bt(A,!0).S;Be.build(y,A);const B=new ge;p.add(B);let K=0;const S={},Z=[];Promise.all([fe(_,"pod.glb"),fe(_,"merfolk.glb")]).then(([t,e])=>{S.pod={kb:t.bytes/1024,ms:t.ms},S.merfolk={kb:e.bytes/1024,ms:e.ms,clips:e.animations.map(s=>s.name)};const i=s=>s.traverse(r=>{const l=r;if(l.isMesh){const n=l.material;n.transparent?(n.depthWrite=!1,l.renderOrder=3):be(n,{nightEmissive:!!n.emissiveMap||n.emissive.getHex()!==0,key:"glb"}),l.frustumCulled=!1}});i(t.scene),i(e.scene),t.scene.rotation.y=Math.PI,t.scene.position.y=.55,B.add(t.scene);const o=t.scene.clone();o.position.set(8,j(8,2)+.9,2),o.rotation.y=-.6,p.add(o);const a=s=>e.animations.find(r=>r.name===s);for(let s=0;s<9;s++){const r=ft(e.scene);p.add(r);const l=new ct(r),n=s<6,u=l.clipAction(a(n?"swim":s===8?"cheer":"hover"));u.play(),u.time=Math.random()*2,n?Z.push({obj:r,mixer:l,r:10+s*2.2,a:s*1.3,y:-1.5-s*.6,sp:.25+s%3*.06}):(r.position.set(4+(s-6)*1.6,j(4,6)+1.2,6),r.rotation.y=.5,Z.push({obj:r,mixer:l,r:0,a:0,y:0,sp:0}))}}).catch(t=>{console.warn(t),m("hud").textContent="asset load failed: "+t});const Ue=we(xt(),8,{walker:!0}),De=we(wt(),8,{glass:!0,walker:!0});p.add(Ue.mesh,De.mesh);for(const t of[Ue,De]){for(let e=0;e<5;e++){const i=2+e*1.3,o=10+e%2;t.iPos.array.set([i,j(i,o),o],e*3),t.iRot.array.set([2.4+e*.3,0],e*2),t.iAnim.array.set([e*.2,0,0],e*3)}t.g.instanceCount=5,t.iPos.needsUpdate=t.iRot.needsUpdate=t.iAnim.needsUpdate=!0}const F=new yt(_);F.addPass(new Pt(p,Q));const ze=new E(new c(256,256),.85,.5,.72);F.addPass(ze);F.addPass(new Et);function Oe(){const t=ae.getBoundingClientRect();F.setPixelRatio(T.dpr),F.setSize(t.width,t.height),ze.resolution.set(t.width*T.dpr/2,t.height*T.dpr/2)}Oe();window.addEventListener("resize",Oe);const h={caustics:!0,fog:!0,rays:!0,particles:!0,surface:!0,glow:"halo"};function g(){v.uCaustics.value=h.caustics?1:0,v.uFogOn.value=h.fog?1:0,re.visible=h.rays,le.visible=h.particles,Te.visible=h.surface,H.visible=h.glow==="halo",document.querySelectorAll("[data-fx]").forEach(t=>t.classList.toggle("on",h[t.dataset.fx])),m("bloom").textContent=`Glow: ${h.glow}`,m("bloom").classList.toggle("on",h.glow!=="off")}document.querySelectorAll("[data-fx]").forEach(t=>t.addEventListener("pointerdown",e=>{e.preventDefault(),h[t.dataset.fx]=!h[t.dataset.fx],g()}));m("bloom").addEventListener("pointerdown",t=>{t.preventDefault(),h.glow=h.glow==="halo"?"post":h.glow==="post"?"off":"halo",g()});let x=Me.get("night")?1:0,k=x;m("night").addEventListener("pointerdown",t=>{t.preventDefault(),x=x?0:1});m("bench").addEventListener("pointerdown",t=>{t.preventDefault(),Le()});g();const Dt=new c,de=new xe,q=new d,zt=new xe,pe=new pt,Ot=new d(1,1,1);function It(t){let e=0,i=y.length-1;for(;i-e>1;){const r=e+i>>1;y[r].s<t?e=r:i=r}const o=y[e],a=y[i],s=a.s>o.s?(t-o.s)/(a.s-o.s):0;return{p:o.p.clone().lerp(a.p,s),t:o.t.clone().lerp(a.t,s).normalize(),up:o.up.clone().lerp(a.up,s).normalize(),v:o.v+(a.v-o.v)*s}}function Ie(t){v.uTime.value+=t,k+=(x-k)*Math.min(1,t*2.5),T.setNight(k),m("night").classList.toggle("night",x>.5),m("night").textContent=x?"☀ Day":"☾ Night",Be.tick(v.uTime.value),Se.uniforms.uCenter.value.copy(X.target);const e=y[y.length-1].s,i=It(K);K=(K+Math.max(2,i.v)*t)%e,q.crossVectors(i.t,i.up).normalize(),de.makeBasis(q.multiplyScalar(-1),i.up,i.t).setPosition(i.p),B.matrixAutoUpdate=!1,B.matrix.copy(de),B.matrixWorldNeedsUpdate=!0,Ne.p.copy(i.p).addScaledVector(i.t,1.4).addScaledVector(i.up,.8);for(const a of Z)a.sp&&(a.a+=a.sp*t,a.obj.position.set(Math.cos(a.a)*a.r,a.y+Math.sin(a.a*3)*.6,Math.sin(a.a)*a.r),a.obj.rotation.set(0,-a.a+Math.PI,0)),a.mixer.update(t);const o=v.uTime.value;$.forEach((a,s)=>{J[s].set(a.x+Math.sin(o*.2+s)*1.5,a.y+Math.sin(o*.7+s*2)*.8,a.z+Math.cos(o*.15+s)*1.5),pe.setFromAxisAngle(q.set(1,0,0),Math.sin(o*.5+s)*.2),Y.setMatrixAt(s,zt.compose(J[s],pe,Ot))}),Y.instanceMatrix.needsUpdate=!0,P.forEach((a,s)=>{const r=a.dyn?a.dyn():a.p;Ae.set([r.x,r.y,r.z],s*3),Ee.set([a.c.r,a.c.g,a.c.b],s*3),Fe[s]=a.s}),M.setDrawRange(0,P.length),M.attributes.position.needsUpdate=!0,M.attributes.color.needsUpdate=!0,M.attributes.size.needsUpdate=!0,X.update(t)}function ee(){h.glow==="post"?F.render():_.render(p,Q)}function ue(){Re.uniforms.uH.value=_.getDrawingBufferSize(Dt).y/(2*Math.tan(dt.degToRad(Q.fov)/2))*.8;const t=Math.min(.05,N.tick());Ie(t),ee();const e=_.info.render,i=S.pod?`pod.glb ${S.pod.kb.toFixed(0)} KB · merfolk.glb ${S.merfolk.kb.toFixed(0)} KB (${S.merfolk.clips.join("/")})`:"loading GLBs…";m("hud").textContent=`${N.fps.toFixed(0)} fps · ${N.ms.toFixed(1)} ms · ${e.calls} draws · ${(e.triangles/1e3).toFixed(0)}k tris
${i}`,window.__look={fps:N.fps,ms:N.ms,calls:e.calls,tris:e.triangles,assets:S},te||requestAnimationFrame(ue)}requestAnimationFrame(ue);let te=!1;async function Le(){te=!0;const t=m("res");t.style.display="block",t.textContent="benchmarking…",await new Promise(n=>setTimeout(n,50));const e=_.getContext(),i=new Uint8Array(4),o={...h},a=x,s=(n=16)=>{for(let f=0;f<3;f++)ee(),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,i);const u=[];for(let f=0;f<n;f++){const C=performance.now();Ie(1/60),ee(),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,i),u.push(performance.now()-C)}return u.sort((f,C)=>f-C),u[Math.floor(u.length/2)]},r={};for(const n of[0,1]){x=n,k=n,T.setNight(n);const u=n?"night":"day";Object.assign(h,{caustics:!1,fog:!1,rays:!1,particles:!1,surface:!1,glow:"off"}),g(),r[`${u}.base`]=s();for(const f of["caustics","fog","rays","particles","surface"])Object.assign(h,{caustics:!1,fog:!1,rays:!1,particles:!1,surface:!1,glow:"off"}),h[f]=!0,g(),r[`${u}.${f}`]=s()-r[`${u}.base`];Object.assign(h,{caustics:!1,fog:!1,rays:!1,particles:!1,surface:!1,glow:"halo"}),g(),r[`${u}.glow-halo`]=s()-r[`${u}.base`],Object.assign(h,{caustics:!1,fog:!1,rays:!1,particles:!1,surface:!1,glow:"post"}),g(),r[`${u}.glow-post`]=s()-r[`${u}.base`],Object.assign(h,{caustics:!0,fog:!0,rays:!0,particles:!0,surface:!0,glow:"halo"}),g(),r[`${u}.all-halo`]=s()-r[`${u}.base`],Object.assign(h,{glow:"post"}),g(),r[`${u}.all-post`]=s()-r[`${u}.base`]}Object.assign(h,o),x=a,g(),window.__lookBench=r;const l=_.getDrawingBufferSize(new c);t.textContent=`Water-effects bench @ ${l.x}×${l.y}px (median of 16 synced frames)
`+Object.entries(r).map(([n,u])=>{const f=r[n.split(".")[0]+".base"];return`${n.padEnd(17)} ${n.endsWith("base")?" ":"+"}${u.toFixed(2)} ms${n.endsWith("base")?"":`  (${(100*u/f).toFixed(0)}%)`}`}).join(`
`)+`
(tap to close)`,t.onpointerdown=()=>{t.style.display="none"},te=!1,requestAnimationFrame(ue)}Me.get("bench")&&setTimeout(Le,4e3);
