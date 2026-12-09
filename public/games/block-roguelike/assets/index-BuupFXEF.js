const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./browserAll-BTHwTYjI.js","./init-G__n7dhA.js","./canvasUtils-DnZ5UnYQ.js","./CanvasPool-Cw_ANB4E.js","./webworkerAll-CUMZRT-f.js","./WebGPURenderer-B_juV0FW.js","./getTexelRangeRects-Bg6L4keG.js","./RenderTargetSystem-DV6u5tVf.js","./WebGLRenderer-CENOkKfN.js","./CanvasRenderer-DBNyET3d.js"])))=>i.map(i=>d[i]);
var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=(e=>(e.Application=`application`,e.WebGLPipes=`webgl-pipes`,e.WebGLPipesAdaptor=`webgl-pipes-adaptor`,e.WebGLSystem=`webgl-system`,e.WebGLLoader=`webgl-loader`,e.WebGPUPipes=`webgpu-pipes`,e.WebGPUPipesAdaptor=`webgpu-pipes-adaptor`,e.WebGPUSystem=`webgpu-system`,e.WebGPULoader=`webgpu-loader`,e.CanvasSystem=`canvas-system`,e.CanvasPipesAdaptor=`canvas-pipes-adaptor`,e.CanvasPipes=`canvas-pipes`,e.CanvasLoader=`canvas-loader`,e.Asset=`asset`,e.LoadParser=`load-parser`,e.ResolveParser=`resolve-parser`,e.CacheParser=`cache-parser`,e.DetectionParser=`detection-parser`,e.MaskEffect=`mask-effect`,e.BlendMode=`blend-mode`,e.TextureSource=`texture-source`,e.TextureUploaderWebGL=`texture-uploader-webgl`,e.TextureUploaderWebGPU=`texture-uploader-webgpu`,e.Environment=`environment`,e.ShapeBuilder=`shape-builder`,e.Batcher=`batcher`,e))(l||{}),u=e=>{if(typeof e==`function`||typeof e==`object`&&e.extension){if(!e.extension)throw Error(`Extension class must have an extension object`);e={...typeof e.extension==`object`?e.extension:{type:e.extension},ref:e}}if(typeof e==`object`)e={...e};else throw Error(`Invalid extension type`);return typeof e.type==`string`&&(e.type=[e.type]),e},d=(e,t)=>u(e).priority??t,f={_addHandlers:{},_removeHandlers:{},_queue:{},remove(...e){return e.map(u).forEach(e=>{e.type.forEach(t=>this._removeHandlers[t]?.(e))}),this},add(...e){return e.map(u).forEach(e=>{e.type.forEach(t=>{let n=this._addHandlers,r=this._queue;n[t]?n[t]?.(e):(r[t]=r[t]||[],r[t]?.push(e))})}),this},handle(e,t,n){let r=this._addHandlers,i=this._removeHandlers;if(r[e]||i[e])throw Error(`Extension type ${e} already has a handler`);r[e]=t,i[e]=n;let a=this._queue;return a[e]&&(a[e]?.forEach(e=>t(e)),delete a[e]),this},handleByMap(e,t){return this.handle(e,e=>{e.name&&(t[e.name]=e.ref)},e=>{e.name&&delete t[e.name]})},handleByNamedList(e,t,n=-1){return this.handle(e,e=>{t.findIndex(t=>t.name===e.name)>=0||(t.push({name:e.name,value:e.ref}),t.sort((e,t)=>d(t.value,n)-d(e.value,n)))},e=>{let n=t.findIndex(t=>t.name===e.name);n!==-1&&t.splice(n,1)})},handleByList(e,t,n=-1){return this.handle(e,e=>{t.includes(e.ref)||(t.push(e.ref),t.sort((e,t)=>d(t,n)-d(e,n)))},e=>{let n=t.indexOf(e.ref);n!==-1&&t.splice(n,1)})},mixin(e,...t){for(let n of t)Object.defineProperties(e.prototype,Object.getOwnPropertyDescriptors(n))}},p;function m(){if(typeof p==`boolean`)return p;try{p=Function(`param1`,`param2`,`param3`,`return param1[param2] === param3;`)({a:`b`},`a`,`b`)===!0}catch{p=!1}return p}var h=c(o(((e,t)=>{var n=Object.prototype.hasOwnProperty,r=`~`;function i(){}Object.create&&(i.prototype=Object.create(null),new i().__proto__||(r=!1));function a(e,t,n){this.fn=e,this.context=t,this.once=n||!1}function o(e,t,n,i,o){if(typeof n!=`function`)throw TypeError(`The listener must be a function`);var s=new a(n,i||e,o),c=r?r+t:t;return e._events[c]?e._events[c].fn?e._events[c]=[e._events[c],s]:e._events[c].push(s):(e._events[c]=s,e._eventsCount++),e}function s(e,t){--e._eventsCount===0?e._events=new i:delete e._events[t]}function c(){this._events=new i,this._eventsCount=0}c.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)n.call(t,i)&&e.push(r?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e},c.prototype.listeners=function(e){var t=r?r+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var i=0,a=n.length,o=Array(a);i<a;i++)o[i]=n[i].fn;return o},c.prototype.listenerCount=function(e){var t=r?r+e:e,n=this._events[t];return n?n.fn?1:n.length:0},c.prototype.emit=function(e,t,n,i,a,o){var s=r?r+e:e;if(!this._events[s])return!1;var c=this._events[s],l=arguments.length,u,d;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,i),!0;case 5:return c.fn.call(c.context,t,n,i,a),!0;case 6:return c.fn.call(c.context,t,n,i,a,o),!0}for(d=1,u=Array(l-1);d<l;d++)u[d-1]=arguments[d];c.fn.apply(c.context,u)}else{var f=c.length,p;for(d=0;d<f;d++)switch(c[d].once&&this.removeListener(e,c[d].fn,void 0,!0),l){case 1:c[d].fn.call(c[d].context);break;case 2:c[d].fn.call(c[d].context,t);break;case 3:c[d].fn.call(c[d].context,t,n);break;case 4:c[d].fn.call(c[d].context,t,n,i);break;default:if(!u)for(p=1,u=Array(l-1);p<l;p++)u[p-1]=arguments[p];c[d].fn.apply(c[d].context,u)}}return!0},c.prototype.on=function(e,t,n){return o(this,e,t,n,!1)},c.prototype.once=function(e,t,n){return o(this,e,t,n,!0)},c.prototype.removeListener=function(e,t,n,i){var a=r?r+e:e;if(!this._events[a])return this;if(!t)return s(this,a),this;var o=this._events[a];if(o.fn)o.fn!==t||i&&!o.once||n&&o.context!==n||s(this,a);else{for(var c=0,l=[],u=o.length;c<u;c++)(o[c].fn!==t||i&&!o[c].once||n&&o[c].context!==n)&&l.push(o[c]);l.length?this._events[a]=l.length===1?l[0]:l:s(this,a)}return this},c.prototype.removeAllListeners=function(e){var t;return e?(t=r?r+e:e,this._events[t]&&s(this,t)):(this._events=new i,this._eventsCount=0),this},c.prototype.off=c.prototype.removeListener,c.prototype.addListener=c.prototype.on,c.prefixed=r,c.EventEmitter=c,t!==void 0&&(t.exports=c)}))(),1).default,g={default:-1};function _(e=`default`){return g[e]===void 0&&(g[e]=-1),++g[e]}var v=(e=>(e[e.MAP_READ=1]=`MAP_READ`,e[e.MAP_WRITE=2]=`MAP_WRITE`,e[e.COPY_SRC=4]=`COPY_SRC`,e[e.COPY_DST=8]=`COPY_DST`,e[e.INDEX=16]=`INDEX`,e[e.VERTEX=32]=`VERTEX`,e[e.UNIFORM=64]=`UNIFORM`,e[e.STORAGE=128]=`STORAGE`,e[e.INDIRECT=256]=`INDIRECT`,e[e.QUERY_RESOLVE=512]=`QUERY_RESOLVE`,e[e.STATIC=1024]=`STATIC`,e))(v||{}),y=class extends h{constructor(e){let{data:t,size:n}=e,{usage:r,label:i,shrinkToFit:a}=e;super(),this._gpuData=Object.create(null),this._gcLastUsed=-1,this.autoGarbageCollect=!0,this.uid=_(`buffer`),this._resourceType=`buffer`,this._resourceId=_(`resource`),this._updateID=1,this._updateOffset=0,this._dataInt32=null,this.shrinkToFit=!0,this.destroyed=!1,t instanceof Array&&(t=new Float32Array(t)),this._data=t,n??=t?.byteLength;let o=!!t;this.descriptor={size:n,usage:r,mappedAtCreation:o,label:i},this.shrinkToFit=a??!0}get data(){return this._data}set data(e){this.setDataWithSize(e,e.length,!0)}get dataInt32(){return this._dataInt32||=new Int32Array(this.data.buffer),this._dataInt32}get static(){return!!(this.descriptor.usage&v.STATIC)}set static(e){e?this.descriptor.usage|=v.STATIC:this.descriptor.usage&=~v.STATIC}setDataWithSize(e,t,n){if(this._updateID++,this._updateSize=t*e.BYTES_PER_ELEMENT,this._updateOffset=0,this._data===e){n&&this.emit(`update`,this);return}let r=this._data;this._data=e,this._dataInt32=null,!r||r.length!==e.length?!this.shrinkToFit&&r&&e.byteLength<r.byteLength?n&&this.emit(`update`,this):(this.descriptor.size=e.byteLength,this._resourceId=_(`resource`),this.emit(`change`,this)):n&&this.emit(`update`,this)}update(e,t){this._updateSize=e,this._updateOffset=t||0,this._updateID++,this.emit(`update`,this)}unload(){this.emit(`unload`,this);for(let e in this._gpuData)this._gpuData[e]?.destroy();this._gpuData=Object.create(null),this.destroyed||(this._resourceId=_(`resource`),this.emit(`change`,this))}destroy(){this.destroyed=!0,this.unload(),this.emit(`destroy`,this),this.emit(`change`,this),this._data=null,this.descriptor=null,this.removeAllListeners()}},b=class{constructor(e){this._syncFunctionHash=Object.create(null),this._adaptor=e,this._systemCheck()}_systemCheck(){if(!m())throw Error(`Current environment does not allow unsafe-eval, please use pixi.js/unsafe-eval module to enable support.`)}ensureUniformGroup(e){let t=this.getUniformGroupData(e);e.buffer||=new y({data:new Float32Array(t.layout.size/4),usage:v.UNIFORM|v.COPY_DST})}getUniformGroupData(e){return this._syncFunctionHash[e._signature]||this._initUniformGroup(e)}_initUniformGroup(e){let t=e._signature,n=this._syncFunctionHash[t];if(!n){let r=Object.keys(e.uniformStructures).map(t=>e.uniformStructures[t]),i=this._adaptor.createUboElements(r),a=this._generateUboSync(i.uboElements);n=this._syncFunctionHash[t]={layout:i,syncFunction:a}}return this._syncFunctionHash[t]}_generateUboSync(e){return this._adaptor.generateUboSync(e)}syncUniformGroup(e,t,n){let r=this.getUniformGroupData(e);e.buffer||=new y({data:new Float32Array(r.layout.size/4),usage:v.UNIFORM|v.COPY_DST});let i=null;return t||(t=e.buffer.data,i=e.buffer.dataInt32),n||=0,r.syncFunction(e.uniforms,t,i,n),!0}updateUniformGroup(e){if(e.isStatic&&!e._dirtyId)return!1;e._dirtyId=0;let t=this.syncUniformGroup(e);return e.buffer.update(),t}destroy(){this._syncFunctionHash=null}},x={f32:4,i32:4,"vec2<f32>":8,"vec3<f32>":12,"vec4<f32>":16,"vec2<i32>":8,"vec3<i32>":12,"vec4<i32>":16,u32:4,"vec2<u32>":8,"vec3<u32>":12,"vec4<u32>":16,"mat2x2<f32>":32,"mat3x3<f32>":48,"mat4x4<f32>":64};function S(e){let t=e.map(e=>({data:e,offset:0,size:0})),n=0,r=0;for(let e=0;e<t.length;e++){let i=t[e];if(n=x[i.data.type],!n)throw Error(`Unknown type ${i.data.type}`);i.data.size>1&&(n=Math.max(n,16)*i.data.size);let a=n===12?16:n;i.size=n;let o=r%16;o>0&&16-o<a?r+=(16-o)%16:r+=(n-o%n)%n,i.offset=r,r+=n}return r=Math.ceil(r/16)*16,{uboElements:t,size:r}}var C=[{type:`mat3x3<f32>`,test:e=>e.value.a!==void 0,ubo:`
            var matrix = uv[name].toArray(true);
            data[offset] = matrix[0];
            data[offset + 1] = matrix[1];
            data[offset + 2] = matrix[2];
            data[offset + 4] = matrix[3];
            data[offset + 5] = matrix[4];
            data[offset + 6] = matrix[5];
            data[offset + 8] = matrix[6];
            data[offset + 9] = matrix[7];
            data[offset + 10] = matrix[8];
        `,uniform:`
            gl.uniformMatrix3fv(ud[name].location, false, uv[name].toArray(true));
        `},{type:`vec4<f32>`,test:e=>e.type===`vec4<f32>`&&e.size===1&&e.value.width!==void 0,ubo:`
            v = uv[name];
            data[offset] = v.x;
            data[offset + 1] = v.y;
            data[offset + 2] = v.width;
            data[offset + 3] = v.height;
        `,uniform:`
            cv = ud[name].value;
            v = uv[name];
            if (cv[0] !== v.x || cv[1] !== v.y || cv[2] !== v.width || cv[3] !== v.height) {
                cv[0] = v.x;
                cv[1] = v.y;
                cv[2] = v.width;
                cv[3] = v.height;
                gl.uniform4f(ud[name].location, v.x, v.y, v.width, v.height);
            }
        `},{type:`vec2<f32>`,test:e=>e.type===`vec2<f32>`&&e.size===1&&e.value.x!==void 0,ubo:`
            v = uv[name];
            data[offset] = v.x;
            data[offset + 1] = v.y;
        `,uniform:`
            cv = ud[name].value;
            v = uv[name];
            if (cv[0] !== v.x || cv[1] !== v.y) {
                cv[0] = v.x;
                cv[1] = v.y;
                gl.uniform2f(ud[name].location, v.x, v.y);
            }
        `},{type:`vec4<f32>`,test:e=>e.type===`vec4<f32>`&&e.size===1&&e.value.red!==void 0,ubo:`
            v = uv[name];
            data[offset] = v.red;
            data[offset + 1] = v.green;
            data[offset + 2] = v.blue;
            data[offset + 3] = v.alpha;
        `,uniform:`
            cv = ud[name].value;
            v = uv[name];
            if (cv[0] !== v.red || cv[1] !== v.green || cv[2] !== v.blue || cv[3] !== v.alpha) {
                cv[0] = v.red;
                cv[1] = v.green;
                cv[2] = v.blue;
                cv[3] = v.alpha;
                gl.uniform4f(ud[name].location, v.red, v.green, v.blue, v.alpha);
            }
        `},{type:`vec3<f32>`,test:e=>e.type===`vec3<f32>`&&e.size===1&&e.value.red!==void 0,ubo:`
            v = uv[name];
            data[offset] = v.red;
            data[offset + 1] = v.green;
            data[offset + 2] = v.blue;
        `,uniform:`
            cv = ud[name].value;
            v = uv[name];
            if (cv[0] !== v.red || cv[1] !== v.green || cv[2] !== v.blue) {
                cv[0] = v.red;
                cv[1] = v.green;
                cv[2] = v.blue;
                gl.uniform3f(ud[name].location, v.red, v.green, v.blue);
            }
        `}];function ee(e,t,n){let r=[`
        var v = null;
        var v2 = null;
        var t = 0;
        var index = 0;
        var name = null;
        var arrayOffset = null;
    `],i=0;for(let a=0;a<e.length;a++){let o=e[a],s=o.data.name,c=!1,l=0;for(let e=0;e<C.length;e++)if(C[e].test(o.data)){l=o.offset/4,r.push(`name = "${s}";`,`offset += ${l-i};`,C[e].ubo),c=!0;break}if(!c){if(o.data.size>1)l=o.offset/4,r.push(n(o,l-i));else{let e=t[o.data.type];l=o.offset/4,r.push(`
                    v = uv.${s};
                    offset += ${l-i};
                    ${e};
                `)}}i=l}let a=r.join(`
`);return Function(`uv`,`data`,`dataInt32`,`offset`,a)}function te(e,t){return`
        for (let i = 0; i < ${e*t}; i++) {
            data[offset + (((i / ${e})|0) * 4) + (i % ${e})] = v[i];
        }
    `}var w={f32:`
        data[offset] = v;`,i32:`
        dataInt32[offset] = v;`,u32:`
        dataInt32[offset] = v;`,"vec2<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];`,"vec3<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];`,"vec4<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 3] = v[3];`,"vec2<i32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];`,"vec3<i32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];
        dataInt32[offset + 2] = v[2];`,"vec4<i32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];
        dataInt32[offset + 2] = v[2];
        dataInt32[offset + 3] = v[3];`,"vec2<u32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];`,"vec3<u32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];
        dataInt32[offset + 2] = v[2];`,"vec4<u32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];
        dataInt32[offset + 2] = v[2];
        dataInt32[offset + 3] = v[3];`,"mat2x2<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 4] = v[2];
        data[offset + 5] = v[3];`,"mat3x3<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 4] = v[3];
        data[offset + 5] = v[4];
        data[offset + 6] = v[5];
        data[offset + 8] = v[6];
        data[offset + 9] = v[7];
        data[offset + 10] = v[8];`,"mat4x4<f32>":`
        for (let i = 0; i < 16; i++) {
            data[offset + i] = v[i];
        }`,"mat3x2<f32>":te(3,2),"mat4x2<f32>":te(4,2),"mat2x3<f32>":te(2,3),"mat4x3<f32>":te(4,3),"mat2x4<f32>":te(2,4),"mat3x4<f32>":te(3,4)},T={...w,"mat2x2<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 3] = v[3];
    `};function E(e,t){let n=Math.max(x[e.data.type]/16,1),r=e.data.value.length/e.data.size,i=(4-r%4)%4,a=e.data.type.indexOf(`i32`)>=0?`dataInt32`:`data`;return`
        v = uv.${e.data.name};
        offset += ${t};

        arrayOffset = offset;

        t = 0;

        for(var i=0; i < ${e.data.size*n}; i++)
        {
            for(var j = 0; j < ${r}; j++)
            {
                ${a}[arrayOffset++] = v[t++];
            }
            ${i===0?``:`arrayOffset += ${i};`}
        }
    `}function D(e){return ee(e,w,E)}var ne=class extends b{constructor(){super({createUboElements:S,generateUboSync:D})}};ne.extension={type:[l.WebGLSystem],name:`ubo`};var re=0,O=500;function k(...e){re!==O&&(re++,re===O?console.warn(`PixiJS Warning: too many warnings, no more warnings will be reported to the console by PixiJS.`):console.warn(`PixiJS Warning: `,...e))}var ie=class extends h{constructor({buffer:e,offset:t,size:n,watch:r=!0}){super(),this.uid=_(`buffer`),this._resourceType=`bufferResource`,this._resourceId=_(`resource`),this._bufferResource=!0,this.destroyed=!1,this.buffer=e,this.offset=t|0,this.size=n,this.watch=r,r&&this.buffer.on(`change`,this.onBufferChange,this)}get _gcLastUsed(){return this.buffer?._gcLastUsed??-1}set _gcLastUsed(e){this.buffer&&(this.buffer._gcLastUsed=e)}onBufferChange(){this._resourceId=_(`resource`),this.emit(`change`,this)}destroy(e=!1){this.destroyed=!0,e&&this.buffer.destroy(),this.emit(`change`,this),this.watch&&this.buffer.off(`change`,this.onBufferChange,this),this.buffer=null,this.removeAllListeners()}},ae=Object.create(null),oe=Object.create(null);function se(e,t){let n=oe[e];return n===void 0&&(ae[t]===void 0&&(ae[t]=1),oe[e]=n=ae[t]++),n}var ce=[`f32`,`i32`,`u32`,`vec2<f32>`,`vec3<f32>`,`vec4<f32>`,`mat2x2<f32>`,`mat3x3<f32>`,`mat4x4<f32>`,`mat3x2<f32>`,`mat4x2<f32>`,`mat2x3<f32>`,`mat4x3<f32>`,`mat2x4<f32>`,`mat3x4<f32>`,`vec2<i32>`,`vec3<i32>`,`vec4<i32>`,`vec2<u32>`,`vec3<u32>`,`vec4<u32>`],le=ce.reduce((e,t)=>(e[t]=!0,e),{});function ue(e,t){switch(e){case`f32`:return 0;case`vec2<f32>`:return new Float32Array(2*t);case`vec3<f32>`:return new Float32Array(3*t);case`vec4<f32>`:return new Float32Array(4*t);case`mat2x2<f32>`:return new Float32Array([1,0,0,1]);case`mat3x3<f32>`:return new Float32Array([1,0,0,0,1,0,0,0,1]);case`mat4x4<f32>`:return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}return null}var de=class e extends h{constructor(t,n){super(),this.uid=_(`uniform`),this._resourceType=`uniformGroup`,this._resourceId=_(`resource`),this.isUniformGroup=!0,this._dirtyId=0,this.destroyed=!1,n={...e.defaultOptions,...n},this.uniformStructures=t;let r={};for(let e in t){let n=t[e];if(n.name=e,n.size=n.size??1,!le[n.type]){let e=n.type.match(/^array<(\w+(?:<\w+>)?),\s*(\d+)>$/);if(e){let[,t,r]=e;throw Error(`Uniform type ${n.type} is not supported. Use type: '${t}', size: ${r} instead.`)}throw Error(`Uniform type ${n.type} is not supported. Supported uniform types are: ${ce.join(`, `)}`)}n.value??=ue(n.type,n.size),r[e]=n.value}this.uniforms=r,this._dirtyId=1,this.ubo=n.ubo,this.isStatic=n.isStatic,this._signature=se(Object.keys(r).map(e=>`${e}-${t[e].type}`).join(`-`),`uniform-group`)}get buffer(){return this._buffer}set buffer(e){this._buffer!==e&&(this._buffer?.off(`change`,this.onBufferChange,this),this._buffer=e,e?.on(`change`,this.onBufferChange,this))}get _gcLastUsed(){return this._buffer?._gcLastUsed??-1}set _gcLastUsed(e){this._buffer&&(this._buffer._gcLastUsed=e)}onBufferChange(){this._resourceId=_(`resource`),this.emit(`change`,this)}update(){this._dirtyId++}};de.defaultOptions={ubo:!1,isStatic:!1};var fe=de;function pe(e){return e+=+(e===0),--e,e|=e>>>1,e|=e>>>2,e|=e>>>4,e|=e>>>8,e|=e>>>16,e+1}function me(e){return!(e&e-1)&&!!e}function he(e){let t={};for(let n in e)e[n]!==void 0&&(t[n]=e[n]);return t}var ge=new Set,_e=`8.0.0`,ve=`8.3.4`,ye=`8.21.0`,be=`8.22.0`,xe={quiet:!1,noColor:!1},A=((e,t,n=3)=>{if(xe.quiet||ge.has(t))return;let r=Error().stack,i=`${t}
Deprecated since v${e}`,a=typeof console.groupCollapsed==`function`&&!xe.noColor;r===void 0?console.warn(`PixiJS Deprecation Warning: `,i):(r=r.split(`
`).splice(n).join(`
`),a?(console.groupCollapsed(`%cPixiJS Deprecation Warning: %c%s`,`color:#614108;background:#fffbe6`,`font-weight:normal;color:#614108;background:#fffbe6`,i),console.warn(r),console.groupEnd()):(console.warn(`PixiJS Deprecation Warning: `,i),console.warn(r))),ge.add(t)});Object.defineProperties(A,{quiet:{get:()=>xe.quiet,set:e=>{xe.quiet=e},enumerable:!0,configurable:!1},noColor:{get:()=>xe.noColor,set:e=>{xe.noColor=e},enumerable:!0,configurable:!1}});var Se=Object.create(null);function Ce(e){let t=Se[e];return t===void 0&&(Se[e]=_(`resource`)),t}var we=class e extends h{constructor(t={}){super(),this._resourceType=`textureSampler`,this._maxAnisotropy=1,this.destroyed=!1,t={...e.defaultOptions,...t},this.addressMode=t.addressMode,this.addressModeU=t.addressModeU??this.addressModeU,this.addressModeV=t.addressModeV??this.addressModeV,this.addressModeW=t.addressModeW??this.addressModeW,this.scaleMode=t.scaleMode,this.magFilter=t.magFilter??this.magFilter,this.minFilter=t.minFilter??this.minFilter,this.mipmapFilter=t.mipmapFilter??this.mipmapFilter,this.lodMinClamp=t.lodMinClamp,this.lodMaxClamp=t.lodMaxClamp,this.compare=t.compare,this.maxAnisotropy=t.maxAnisotropy??1}set addressMode(e){this.addressModeU=e,this.addressModeV=e,this.addressModeW=e}get addressMode(){return this.addressModeU}set wrapMode(e){A(_e,`TextureStyle.wrapMode is now TextureStyle.addressMode`),this.addressMode=e}get wrapMode(){return this.addressMode}set scaleMode(e){this.magFilter=e,this.minFilter=e,this.mipmapFilter=e}get scaleMode(){return this.magFilter}set maxAnisotropy(e){this._maxAnisotropy=Math.min(e,16),this._maxAnisotropy>1&&(this.scaleMode=`linear`)}get maxAnisotropy(){return this._maxAnisotropy}get _resourceId(){return this._sharedResourceId||this._generateResourceId()}update(){this._sharedResourceId=null,this.emit(`change`,this)}_generateResourceId(){let e=`${this.addressModeU}-${this.addressModeV}-${this.addressModeW}-${this.magFilter}-${this.minFilter}-${this.mipmapFilter}-${this.lodMinClamp}-${this.lodMaxClamp}-${this.compare}-${this._maxAnisotropy}`;return this._sharedResourceId=Ce(e),this._resourceId}destroy(){this.destroyed=!0,this.emit(`destroy`,this),this.emit(`change`,this),this.removeAllListeners()}};we.defaultOptions={addressMode:`clamp-to-edge`,scaleMode:`linear`};var Te=we,Ee=class e extends h{constructor(t={}){super(),this.options=t,this._gpuData=Object.create(null),this._gcLastUsed=-1,this.uid=_(`textureSource`),this._resourceType=`textureSource`,this._resourceId=_(`resource`),this.uploadMethodId=`unknown`,this._resolution=1,this.pixelWidth=1,this.pixelHeight=1,this.width=1,this.height=1,this.sampleCount=1,this.mipLevelCount=1,this.autoGenerateMipmaps=!1,this.format=`rgba8unorm`,this.dimension=`2d`,this.viewDimension=`2d`,this.arrayLayerCount=1,this.depth=1,this._ownsStyle=!1,this.antialias=!1,this.transient=!1,this.storage=!1,this._batchTick=-1,this._textureBindLocation=-1;let n=t;t={...e.defaultOptions,...t};let r=Oe(t),i=r===`3d`||r===`1d`?r:`2d`;ke(n,r,i),this.label=t.label??``,this.resource=t.resource,this.autoGarbageCollect=t.autoGarbageCollect,this._resolution=t.resolution,this.pixelWidth=t.width?t.width*this._resolution:this.resource?this.resourceWidth??1:1,this.pixelHeight=t.height?t.height*this._resolution:this.resource?this.resourceHeight??1:1,this.width=this.pixelWidth/this._resolution,this.height=this.pixelHeight/this._resolution,this.format=t.format,this.dimension=i,this.viewDimension=r,this.arrayLayerCount=t.arrayLayerCount,this.depth=i===`3d`?t.depth??1:1,this.mipLevelCount=t.mipLevelCount,this.autoGenerateMipmaps=t.autoGenerateMipmaps,this.sampleCount=t.sampleCount,this.antialias=i!==`3d`&&t.antialias,this.transient=t.transient??!1,this.storage=t.storage??!1,this.alphaMode=t.alphaMode,this.style=new Te(he(t)),this._ownsStyle=!0,this.destroyed=!1,this._refreshPOT()}get depthOrArrayLayers(){return this.dimension===`3d`?this.depth:this.arrayLayerCount||1}get source(){return this}get style(){return this._style}set style(e){this.style!==e&&(this._ownsStyle=!1,this._style?.off(`change`,this._onStyleChange,this),this._style=e,this._style?.on(`change`,this._onStyleChange,this),this._onStyleChange())}set maxAnisotropy(e){this._style.maxAnisotropy=e}get maxAnisotropy(){return this._style.maxAnisotropy}get addressMode(){return this._style.addressMode}set addressMode(e){this._style.addressMode=e}get repeatMode(){return this._style.addressMode}set repeatMode(e){this._style.addressMode=e}get magFilter(){return this._style.magFilter}set magFilter(e){this._style.magFilter=e}get minFilter(){return this._style.minFilter}set minFilter(e){this._style.minFilter=e}get mipmapFilter(){return this._style.mipmapFilter}set mipmapFilter(e){this._style.mipmapFilter=e}get lodMinClamp(){return this._style.lodMinClamp}set lodMinClamp(e){this._style.lodMinClamp=e}get lodMaxClamp(){return this._style.lodMaxClamp}set lodMaxClamp(e){this._style.lodMaxClamp=e}_onStyleChange(){this.emit(`styleChange`,this)}update(){if(this.resource){let e=this._resolution;if(this.resize(this.resourceWidth/e,this.resourceHeight/e))return}this.emit(`update`,this)}destroy(){this.destroyed=!0,this.unload(),this.emit(`destroy`,this),this._style&&=(this._ownsStyle&&this._style.destroy(),null),this.uploadMethodId=null,this.resource=null,this.removeAllListeners()}unload(){this._resourceId=_(`resource`),this.emit(`change`,this),this.emit(`unload`,this);for(let e in this._gpuData)this._gpuData[e]?.destroy?.();this._gpuData=Object.create(null)}get resourceWidth(){let{resource:e}=this;return e.naturalWidth||e.videoWidth||e.displayWidth||e.width}get resourceHeight(){let{resource:e}=this;return e.naturalHeight||e.videoHeight||e.displayHeight||e.height}get resolution(){return this._resolution}set resolution(e){this._resolution!==e&&(this._resolution=e,this.width=this.pixelWidth/e,this.height=this.pixelHeight/e)}resize(e,t,n){n||=this._resolution,e||=this.width,t||=this.height;let r=Math.round(e*n),i=Math.round(t*n);return this.width=r/n,this.height=i/n,this._resolution=n,this.pixelWidth===r&&this.pixelHeight===i?!1:(this._refreshPOT(),this.pixelWidth=r,this.pixelHeight=i,this.emit(`resize`,this),this._resourceId=_(`resource`),this.emit(`change`,this),!0)}updateMipmaps(){this.autoGenerateMipmaps&&this.mipLevelCount>1&&this.emit(`updateMipmaps`,this)}set wrapMode(e){this._style.wrapMode=e}get wrapMode(){return this._style.wrapMode}set scaleMode(e){this._style.scaleMode=e}get scaleMode(){return this._style.scaleMode}_refreshPOT(){this.isPowerOfTwo=me(this.pixelWidth)&&me(this.pixelHeight)}static test(e){throw Error(`Unimplemented`)}};Ee.defaultOptions={resolution:1,format:`bgra8unorm`,alphaMode:`premultiply-alpha-on-upload`,arrayLayerCount:1,mipLevelCount:1,autoGenerateMipmaps:!1,sampleCount:1,antialias:!1,autoGarbageCollect:!1};var De=Ee;function Oe(e){return e.viewDimension?e.viewDimension:e.depth?`3d`:e.arrayLayerCount>1?`2d-array`:`2d`}function ke(e,t,n){if(e.depth!==void 0&&typeof e.depth!=`number`)throw Error(`[TextureSource] depth is a 3D texture's depth in texels, but got ${e.depth}. For a depth buffer, use the depth option of a RenderTarget or the renderer.`);if(e.depth&&e.arrayLayerCount>1)throw Error(`[TextureSource] depth and arrayLayerCount can't be combined: use depth for a 3D texture or arrayLayerCount for a 2D array.`);if(e.depth&&t!==`3d`)throw Error(`[TextureSource] depth makes a 3D texture, but viewDimension is '${t}'. Use arrayLayerCount for layered textures.`);if(t===`3d`&&e.arrayLayerCount>1)throw Error(`[TextureSource] a 3D texture takes depth, not arrayLayerCount.`);if(e.dimensions&&e.dimensions!==n)throw Error(`[TextureSource] dimensions '${e.dimensions}' doesn't match viewDimension '${t}'. Leave dimensions out; it is derived from the view.`);if(e.dimensions&&A(be,`TextureSource dimensions is derived from viewDimension and depth; leave it out.`),n===`3d`&&e.antialias)throw Error(`[TextureSource] a 3D texture can't be antialiased: WebGPU has no multisampled 3D textures.`)}var Ae=class extends h{constructor(e,t){super(),this._resourceType=`textureView`,this._resourceId=_(`resource`),this.source=e,this.viewDescriptor=t,this._onChange=this._onChange.bind(this),this._onDestroy=this._onDestroy.bind(this),this.source.on(`change`,this._onChange),this.source.on(`destroy`,this._onDestroy)}_onChange(){this.emit(`change`,this)}_onDestroy(){this.destroy()}get destroyed(){return this.source.destroyed}destroy(){this.source&&(this.source.off(`change`,this._onChange),this.source.off(`destroy`,this._onDestroy)),this.emit(`destroy`,this),this.removeAllListeners()}};function je(e){let t={};for(let n in e)t[e[n]]=n;return t}function Me(e,t){let n=[],r=[`
        var g = s.groups;
        var sS = r.shader;
        var p = s.glProgram;
        var ugS = r.uniformGroup;
        var resources;
    `],i=!1,a=0,o=t._getProgramData(e.glProgram);for(let s in e.groups){let c=e.groups[s],l=c.layout?je(c.layout):e._uniformBindMap[s];n.push(`
            resources = g[${s}].resources;
        `);for(let s in c.resources){let u=c.resources[s];if(u instanceof fe&&!u.ubo)n.push(`
                    ugS.updateUniformGroup(resources[${s}], p, sD);
                `);else if(u instanceof fe||u instanceof ie){let t=l[Number(s)];e.glProgram._uniformBlockData[t]&&n.push(`
                        sS.bindUniformBlock(
                            resources[${s}],
                            '${t}'
                        );
                    `)}else if(u instanceof De||u instanceof Ae){let e=l[Number(s)],c=o.uniformData[e];c&&(i||(i=!0,r.push(`
                        var tS = r.texture;
                        `)),t._gl.uniform1i(c.location,a),n.push(`
                        tS.bind(resources[${s}], ${a});
                    `),a++)}}}let s=[...r,...n].join(`
`);return Function(`r`,`s`,`sD`,s)}var Ne=class{constructor(e,t){this.program=e,this.uniformData=t,this.uniformGroups={},this.uniformDirtyGroups={}}destroy(){this.uniformData=null,this.uniformGroups=null,this.uniformDirtyGroups=null,this.program=null}};function Pe(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}function Fe(e){let t=Array(e);for(let e=0;e<t.length;e++)t[e]=!1;return t}function Ie(e,t){switch(e){case`float`:return 0;case`vec2`:return new Float32Array(2*t);case`vec3`:return new Float32Array(3*t);case`vec4`:return new Float32Array(4*t);case`int`:case`uint`:case`sampler2D`:case`sampler2DArray`:case`sampler3D`:return 0;case`ivec2`:return new Int32Array(2*t);case`ivec3`:return new Int32Array(3*t);case`ivec4`:return new Int32Array(4*t);case`uvec2`:return new Uint32Array(2*t);case`uvec3`:return new Uint32Array(3*t);case`uvec4`:return new Uint32Array(4*t);case`bool`:return!1;case`bvec2`:return Fe(2*t);case`bvec3`:return Fe(3*t);case`bvec4`:return Fe(4*t);case`mat2`:return new Float32Array([1,0,0,1]);case`mat3`:return new Float32Array([1,0,0,0,1,0,0,0,1]);case`mat4`:return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}return null}var Le={uint8x2:{size:2,stride:2,normalised:!1},uint8x4:{size:4,stride:4,normalised:!1},sint8x2:{size:2,stride:2,normalised:!1},sint8x4:{size:4,stride:4,normalised:!1},unorm8x2:{size:2,stride:2,normalised:!0},unorm8x4:{size:4,stride:4,normalised:!0},snorm8x2:{size:2,stride:2,normalised:!0},snorm8x4:{size:4,stride:4,normalised:!0},uint16x2:{size:2,stride:4,normalised:!1},uint16x4:{size:4,stride:8,normalised:!1},sint16x2:{size:2,stride:4,normalised:!1},sint16x4:{size:4,stride:8,normalised:!1},unorm16x2:{size:2,stride:4,normalised:!0},unorm16x4:{size:4,stride:8,normalised:!0},snorm16x2:{size:2,stride:4,normalised:!0},snorm16x4:{size:4,stride:8,normalised:!0},float16x2:{size:2,stride:4,normalised:!1},float16x4:{size:4,stride:8,normalised:!1},float32:{size:1,stride:4,normalised:!1},float32x2:{size:2,stride:8,normalised:!1},float32x3:{size:3,stride:12,normalised:!1},float32x4:{size:4,stride:16,normalised:!1},uint32:{size:1,stride:4,normalised:!1},uint32x2:{size:2,stride:8,normalised:!1},uint32x3:{size:3,stride:12,normalised:!1},uint32x4:{size:4,stride:16,normalised:!1},sint32:{size:1,stride:4,normalised:!1},sint32x2:{size:2,stride:8,normalised:!1},sint32x3:{size:3,stride:12,normalised:!1},sint32x4:{size:4,stride:16,normalised:!1}};function Re(e){return Le[e]??Le.float32}var ze=null,Be={FLOAT:`float`,FLOAT_VEC2:`vec2`,FLOAT_VEC3:`vec3`,FLOAT_VEC4:`vec4`,INT:`int`,INT_VEC2:`ivec2`,INT_VEC3:`ivec3`,INT_VEC4:`ivec4`,UNSIGNED_INT:`uint`,UNSIGNED_INT_VEC2:`uvec2`,UNSIGNED_INT_VEC3:`uvec3`,UNSIGNED_INT_VEC4:`uvec4`,BOOL:`bool`,BOOL_VEC2:`bvec2`,BOOL_VEC3:`bvec3`,BOOL_VEC4:`bvec4`,FLOAT_MAT2:`mat2`,FLOAT_MAT3:`mat3`,FLOAT_MAT4:`mat4`,SAMPLER_2D:`sampler2D`,INT_SAMPLER_2D:`sampler2D`,UNSIGNED_INT_SAMPLER_2D:`sampler2D`,SAMPLER_2D_SHADOW:`sampler2DShadow`,SAMPLER_CUBE:`samplerCube`,INT_SAMPLER_CUBE:`samplerCube`,UNSIGNED_INT_SAMPLER_CUBE:`samplerCube`,SAMPLER_CUBE_SHADOW:`samplerCubeShadow`,SAMPLER_2D_ARRAY:`sampler2DArray`,INT_SAMPLER_2D_ARRAY:`sampler2DArray`,UNSIGNED_INT_SAMPLER_2D_ARRAY:`sampler2DArray`,SAMPLER_2D_ARRAY_SHADOW:`sampler2DArrayShadow`,SAMPLER_3D:`sampler3D`,INT_SAMPLER_3D:`sampler3D`,UNSIGNED_INT_SAMPLER_3D:`sampler3D`},Ve={float:`float32`,vec2:`float32x2`,vec3:`float32x3`,vec4:`float32x4`,int:`sint32`,ivec2:`sint32x2`,ivec3:`sint32x3`,ivec4:`sint32x4`,uint:`uint32`,uvec2:`uint32x2`,uvec3:`uint32x3`,uvec4:`uint32x4`,bool:`uint32`,bvec2:`uint32x2`,bvec3:`uint32x3`,bvec4:`uint32x4`};function He(e,t){if(!ze){let t=Object.keys(Be);ze={};for(let n=0;n<t.length;++n){let r=t[n];ze[e[r]]=Be[r]}}return ze[t]}function Ue(e,t){return Ve[He(e,t)]||`float32`}function We(e,t,n=!1){let r={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let i=t.getActiveAttrib(e,n);if(i.name.startsWith(`gl_`))continue;let a=Ue(t,i.type);r[i.name]={location:0,format:a,stride:Re(a).stride,offset:0,instance:!1,start:0}}let a=Object.keys(r);if(n){a.sort((e,t)=>e>t?1:-1);for(let n=0;n<a.length;n++)r[a[n]].location=n,t.bindAttribLocation(e,n,a[n]);t.linkProgram(e)}else for(let n=0;n<a.length;n++)r[a[n]].location=t.getAttribLocation(e,a[n]);return r}function Ge(e,t,n=0){if(!t.ACTIVE_UNIFORM_BLOCKS)return{};let r={},i=t.getProgramParameter(e,t.ACTIVE_UNIFORM_BLOCKS);for(let a=0;a<i;a++){let i=t.getActiveUniformBlockName(e,a),o=t.getUniformBlockIndex(e,i),s=t.getActiveUniformBlockParameter(e,a,t.UNIFORM_BLOCK_DATA_SIZE);r[i]={name:i,index:o,binding:o+n,size:s}}return r}function Ke(e,t){let n={},r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<r;i++){let r=t.getActiveUniform(e,i),a=r.name.replace(/\[.*?\]$/,``),o=!!r.name.match(/\[.*?\]$/),s=He(t,r.type);n[a]={name:a,index:i,type:s,size:r.size,isArray:o,value:Ie(s,r.size)}}return n}function qe(e,t){let n=e.getShaderSource(t);if(n===null){console.error(`PixiJS Error: Could not retrieve shader source (WebGL context may be lost).`);return}let r=n.split(`
`).map((e,t)=>`${t}: ${e}`),i=e.getShaderInfoLog(t)??``,a=i.split(`
`),o={},s=a.map(e=>parseFloat(e.replace(/^ERROR\: 0\:([\d]+)\:.*$/,`$1`))).filter(e=>e&&!o[e]?(o[e]=!0,!0):!1),c=[``];s.forEach(e=>{r[e-1]=`%c${r[e-1]}%c`,c.push(`background: #FF0000; color:#FFFFFF; font-size: 10px`,`font-size: 10px`)}),c[0]=r.join(`
`),console.error(i),console.groupCollapsed(`click to view full shader code`),console.warn(...c),console.groupEnd()}function Je(e,t,n,r){e.getProgramParameter(t,e.LINK_STATUS)||(e.getShaderParameter(n,e.COMPILE_STATUS)||qe(e,n),e.getShaderParameter(r,e.COMPILE_STATUS)||qe(e,r),console.error(`PixiJS Error: Could not initialize shader.`),e.getProgramInfoLog(t)!==``&&console.warn(`PixiJS Warning: gl.getProgramInfoLog()`,e.getProgramInfoLog(t)))}function Ye(e,t){let n=Pe(e,e.VERTEX_SHADER,t.vertex),r=Pe(e,e.FRAGMENT_SHADER,t.fragment),i=e.createProgram();e.attachShader(i,n),e.attachShader(i,r);let a=t.transformFeedbackVaryings;a&&(typeof e.transformFeedbackVaryings==`function`?e.transformFeedbackVaryings(i,a.names,a.bufferMode===`separate`?e.SEPARATE_ATTRIBS:e.INTERLEAVED_ATTRIBS):k(`TransformFeedback is not supported but TransformFeedbackVaryings are given.`)),e.linkProgram(i),e.getProgramParameter(i,e.LINK_STATUS)||Je(e,i,n,r),t._attributeData=We(i,e,!/^[ \t]*#[ \t]*version[ \t]+300[ \t]+es[ \t]*$/m.test(t.vertex)),t._uniformData=Ke(i,e),t._uniformBlockData=Ge(i,e,+!!a);for(let n in t._uniformBlockData){let{index:r,binding:a}=t._uniformBlockData[n];e.uniformBlockBinding(i,r,a)}e.deleteShader(n),e.deleteShader(r);let o={};for(let n in t._uniformData){let r=t._uniformData[n];o[n]={location:e.getUniformLocation(i,n),value:Ie(r.type,r.size)}}return new Ne(i,o)}var Xe={textureCount:0},Ze=class{constructor(e){this._activeProgram=null,this._programDataHash=Object.create(null),this._shaderSyncFunctions=Object.create(null),this._renderer=e}contextChange(e){this._gl=e,this._programDataHash=Object.create(null),this._shaderSyncFunctions=Object.create(null),this._activeProgram=null}bind(e,t){if(this._setProgram(e.glProgram),t)return;Xe.textureCount=0;let n=this._shaderSyncFunctions[e.glProgram._key];n||=this._shaderSyncFunctions[e.glProgram._key]=this._generateShaderSync(e,this),n(this._renderer,e,Xe)}updateUniformGroup(e){this._renderer.uniformGroup.updateUniformGroup(e,this._activeProgram,Xe)}bindUniformBlock(e,t){let n=this._renderer.buffer,{binding:r}=this._activeProgram._uniformBlockData[t],i=e._bufferResource;i||this._renderer.ubo.updateUniformGroup(e);let a=n.updateBuffer(e.buffer);if(!i){n.bindBufferBase(a,r);return}let{offset:o,size:s}=e;if(o===0&&(s===void 0||s===a.byteLength)){n.bindBufferBase(a,r);return}let c=this._renderer.limits.minUniformBufferOffsetAlignment;o%c!==0&&k(`[GlShaderSystem] uniform block "${t}" has a BufferResource offset of ${o}, which is not a multiple of renderer.limits.minUniformBufferOffsetAlignment (${c}). WebGL will not bind it.`),n.bindBufferRange(a,r,o,s)}_setProgram(e){if(this._activeProgram===e)return;this._activeProgram=e;let t=this._getProgramData(e);this._gl.useProgram(t.program),this._renderer.renderTarget.adaptor.setFragmentOutputs(e)}_getProgramData(e){return this._programDataHash[e._key]||this._createProgramData(e)}_createProgramData(e){let t=e._key;return this._programDataHash[t]=Ye(this._gl,e),this._programDataHash[t]}destroy(){for(let e of Object.keys(this._programDataHash))this._programDataHash[e].destroy();this._programDataHash=null,this._shaderSyncFunctions=null,this._activeProgram=null,this._renderer=null,this._gl=null}_generateShaderSync(e,t){return Me(e,t)}resetState(){this._activeProgram=null}};Ze.extension={type:[l.WebGLSystem],name:`shader`};var Qe={f32:`if (cv !== v) {
            cu.value = v;
            gl.uniform1f(location, v);
        }`,"vec2<f32>":`if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2f(location, v[0], v[1]);
        }`,"vec3<f32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3f(location, v[0], v[1], v[2]);
        }`,"vec4<f32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4f(location, v[0], v[1], v[2], v[3]);
        }`,i32:`if (cv !== v) {
            cu.value = v;
            gl.uniform1i(location, v);
        }`,"vec2<i32>":`if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2i(location, v[0], v[1]);
        }`,"vec3<i32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3i(location, v[0], v[1], v[2]);
        }`,"vec4<i32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4i(location, v[0], v[1], v[2], v[3]);
        }`,u32:`if (cv !== v) {
            cu.value = v;
            gl.uniform1ui(location, v);
        }`,"vec2<u32>":`if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2ui(location, v[0], v[1]);
        }`,"vec3<u32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3ui(location, v[0], v[1], v[2]);
        }`,"vec4<u32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4ui(location, v[0], v[1], v[2], v[3]);
        }`,bool:`if (cv !== v) {
            cu.value = v;
            gl.uniform1i(location, v);
        }`,"vec2<bool>":`if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2i(location, v[0], v[1]);
        }`,"vec3<bool>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3i(location, v[0], v[1], v[2]);
        }`,"vec4<bool>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4i(location, v[0], v[1], v[2], v[3]);
        }`,"mat2x2<f32>":`gl.uniformMatrix2fv(location, false, v);`,"mat3x3<f32>":`gl.uniformMatrix3fv(location, false, v);`,"mat4x4<f32>":`gl.uniformMatrix4fv(location, false, v);`},$e={f32:`gl.uniform1fv(location, v);`,"vec2<f32>":`gl.uniform2fv(location, v);`,"vec3<f32>":`gl.uniform3fv(location, v);`,"vec4<f32>":`gl.uniform4fv(location, v);`,"mat2x2<f32>":`gl.uniformMatrix2fv(location, false, v);`,"mat3x3<f32>":`gl.uniformMatrix3fv(location, false, v);`,"mat4x4<f32>":`gl.uniformMatrix4fv(location, false, v);`,i32:`gl.uniform1iv(location, v);`,"vec2<i32>":`gl.uniform2iv(location, v);`,"vec3<i32>":`gl.uniform3iv(location, v);`,"vec4<i32>":`gl.uniform4iv(location, v);`,u32:`gl.uniform1iv(location, v);`,"vec2<u32>":`gl.uniform2iv(location, v);`,"vec3<u32>":`gl.uniform3iv(location, v);`,"vec4<u32>":`gl.uniform4iv(location, v);`,bool:`gl.uniform1iv(location, v);`,"vec2<bool>":`gl.uniform2iv(location, v);`,"vec3<bool>":`gl.uniform3iv(location, v);`,"vec4<bool>":`gl.uniform4iv(location, v);`};function et(e,t){let n=[`
        var v = null;
        var cv = null;
        var cu = null;
        var t = 0;
        var gl = renderer.gl;
        var name = null;
    `];for(let r in e.uniforms){if(!t[r]){e.uniforms[r]instanceof fe?e.uniforms[r].ubo?n.push(`
                        renderer.shader.bindUniformBlock(uv.${r}, "${r}");
                    `):n.push(`
                        renderer.shader.updateUniformGroup(uv.${r});
                    `):e.uniforms[r]instanceof ie&&n.push(`
                        renderer.shader.bindBufferResource(uv.${r}, "${r}");
                    `);continue}let i=e.uniformStructures[r],a=!1;for(let e=0;e<C.length;e++){let t=C[e];if(i.type===t.type&&t.test(i)){n.push(`name = "${r}";`,C[e].uniform),a=!0;break}}if(!a){let e=(i.size===1?Qe:$e)[i.type].replace(`location`,`ud["${r}"].location`);n.push(`
            cu = ud["${r}"];
            cv = cu.value;
            v = uv["${r}"];
            ${e};`)}}return Function(`ud`,`uv`,`renderer`,`syncData`,n.join(`
`))}var tt=class{constructor(e){this._cache={},this._uniformGroupSyncHash={},this._renderer=e,this.gl=null,this._cache={}}contextChange(e){this.gl=e}updateUniformGroup(e,t,n){let r=this._renderer.shader._getProgramData(t);e.isStatic&&e._dirtyId===r.uniformDirtyGroups[e.uid]||(r.uniformDirtyGroups[e.uid]=e._dirtyId,this._getUniformSyncFunction(e,t)(r.uniformData,e.uniforms,this._renderer,n))}_getUniformSyncFunction(e,t){return this._uniformGroupSyncHash[e._signature]?.[t._key]||this._createUniformSyncFunction(e,t)}_createUniformSyncFunction(e,t){let n=this._uniformGroupSyncHash[e._signature]||(this._uniformGroupSyncHash[e._signature]={}),r=this._getSignature(e,t._uniformData,`u`);return this._cache[r]||(this._cache[r]=this._generateUniformsSync(e,t._uniformData)),n[t._key]=this._cache[r],n[t._key]}_generateUniformsSync(e,t){return et(e,t)}_getSignature(e,t,n){let r=e.uniforms,i=[`${n}-`];for(let e in r)i.push(e),t[e]&&i.push(t[e].type);return i.join(`-`)}destroy(){this._renderer=null,this._cache=null}};tt.extension={type:[l.WebGLSystem],name:`uniformGroup`};var nt={i32:{align:4,size:4},u32:{align:4,size:4},f32:{align:4,size:4},f16:{align:2,size:2},"vec2<i32>":{align:8,size:8},"vec2<u32>":{align:8,size:8},"vec2<f32>":{align:8,size:8},"vec2<f16>":{align:4,size:4},"vec3<i32>":{align:16,size:12},"vec3<u32>":{align:16,size:12},"vec3<f32>":{align:16,size:12},"vec3<f16>":{align:8,size:6},"vec4<i32>":{align:16,size:16},"vec4<u32>":{align:16,size:16},"vec4<f32>":{align:16,size:16},"vec4<f16>":{align:8,size:8},"mat2x2<f32>":{align:8,size:16},"mat2x2<f16>":{align:4,size:8},"mat3x2<f32>":{align:8,size:24},"mat3x2<f16>":{align:4,size:12},"mat4x2<f32>":{align:8,size:32},"mat4x2<f16>":{align:4,size:16},"mat2x3<f32>":{align:16,size:32},"mat2x3<f16>":{align:8,size:16},"mat3x3<f32>":{align:16,size:48},"mat3x3<f16>":{align:8,size:24},"mat4x3<f32>":{align:16,size:64},"mat4x3<f16>":{align:8,size:32},"mat2x4<f32>":{align:16,size:32},"mat2x4<f16>":{align:8,size:16},"mat3x4<f32>":{align:16,size:48},"mat3x4<f16>":{align:8,size:24},"mat4x4<f32>":{align:16,size:64},"mat4x4<f16>":{align:8,size:32}};function rt(e){let t=e.map(e=>({data:e,offset:0,size:0})),n=0;for(let e=0;e<t.length;e++){let r=t[e],i=nt[r.data.type].size,a=nt[r.data.type].align;if(!nt[r.data.type])throw Error(`[Pixi.js] WebGPU UniformBuffer: Unknown type ${r.data.type}`);r.data.size>1&&(i=Math.max(i,a)*r.data.size),n=Math.ceil(n/a)*a,r.size=i,r.offset=n,n+=i}return n=Math.ceil(n/16)*16,{uboElements:t,size:n}}function it(e,t){let{size:n,align:r}=nt[e.data.type],i=(Math.max(n,r)-n)/4,a=e.data.type.indexOf(`i32`)>=0?`dataInt32`:`data`;return`
         v = uv.${e.data.name};
         ${t===0?``:`offset += ${t};`}

         arrayOffset = offset;

         t = 0;

         for(var i=0; i < ${e.data.size}; i++)
         {
             for(var j = 0; j < ${n/4}; j++)
             {
                 ${a}[arrayOffset++] = v[t++];
             }
             ${i===0?``:`arrayOffset += ${i};`}
         }
     `}function at(e){return ee(e,T,it)}var ot=class extends b{constructor(){super({createUboElements:rt,generateUboSync:at})}};ot.extension={type:[l.WebGPUSystem],name:`ubo`};for(var st={grad:.9,turn:360,rad:360/(2*Math.PI)},ct=function(e){return typeof e==`string`?e.length>0:typeof e==`number`},lt=function(e,t,n){return t===void 0&&(t=0),n===void 0&&(n=10**t),Math.round(n*e)/n+0},ut=function(e){var t=Math.round(100*e)/100;return Math.round(255*t)===255*e?t:Math.round(1e3*e)/1e3},dt=function(e,t,n){return t===void 0&&(t=0),n===void 0&&(n=1),e>n?n:e>t?e:t},ft=function(e){return(e=isFinite(e)?e%360:0)<0?e+360:e},pt=function(e,t){return t===void 0&&(t=0),lt(t?e:e+1e-9,t)%360},mt=function(e){return{r:dt(e.r,0,255),g:dt(e.g,0,255),b:dt(e.b,0,255),a:dt(e.a)}},ht=function(e){return{r:lt(e.r),g:lt(e.g),b:lt(e.b),a:ut(e.a)}},gt=/^#([0-9a-f]{3,8})$/i,_t=function(e,t){var n=e.charCodeAt(t);return(15&n)+9*(n>>6)},vt=function(e,t){return _t(e,t)<<4|_t(e,t+1)},yt=[],bt=0;bt<256;bt++)yt.push((bt<16?`0`:``)+bt.toString(16));var xt=function(e){return yt[dt(e,0,255)]},St=function(e){var t=e.r,n=e.g,r=e.b,i=e.a,a=Math.max(t,n,r),o=a-Math.min(t,n,r),s=o?a===t?(n-r)/o:a===n?2+(r-t)/o:4+(t-n)/o:0;return{h:60*(s<0?s+6:s),s:a?o/a*100:0,v:a/255*100,a:i}},Ct=function(e){var t=e.h,n=e.s,r=e.v,i=e.a;t=t/360*6,n/=100,r/=100;var a=Math.floor(t),o=r*(1-n),s=r*(1-(t-a)*n),c=r*(1-(1-t+a)*n),l=a%6,u=function(e){return Math.round(255e9*e)/1e9+0};return{r:u([r,s,o,o,c,r][l]),g:u([c,r,r,s,o,o][l]),b:u([o,o,c,r,r,s][l]),a:i}},wt=function(e){return{h:ft(e.h),s:dt(e.s,0,100),l:dt(e.l,0,100),a:dt(e.a)}},Tt=function(e){return{h:pt(e.h),s:lt(e.s+1e-9),l:lt(e.l),a:ut(e.a)}},Et=function(e){return Ct((n=(t=e).s,{h:t.h,s:(n*=((r=t.l)<50?r:100-r)/100)>0?2*n/(r+n)*100:0,v:r+n,a:t.a}));var t,n,r},Dt=function(e){return{h:(t=St(e)).h,s:(i=(200-(n=t.s))*(r=t.v)/100)>0&&i<200?n*r/100/(i<=100?i:200-i)*100:0,l:i/2,a:t.a};var t,n,r,i},Ot=/^hsla?\(\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(deg|rad|grad|turn)?\s*,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)%\s*,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)%\s*(?:,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s*)?\)$/i,kt=/^hsla?\(\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(deg|rad|grad|turn)?\s+([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)%?\s+([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)%?\s*(?:\/\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s*)?\)$/i,At=/^rgba?\(\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s*,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s*,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s*(?:,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s*)?\)$/i,jt=/^rgba?\(\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s+([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s+([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s*(?:\/\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%)?\s*)?\)$/i,Mt={string:[[function(e){if(!gt.test(e))return null;var t=e.length;return t<=5?{r:17*_t(e,1),g:17*_t(e,2),b:17*_t(e,3),a:t===5?17*_t(e,4)/255:1}:t===7||t===9?{r:vt(e,1),g:vt(e,3),b:vt(e,5),a:t===9?vt(e,7)/255:1}:null},`hex`],[function(e){var t=At.exec(e);if(t&&(t[2]!==t[4]||t[4]!==t[6]))return null;var n=t||jt.exec(e);return n?mt({r:Number(n[1])/(n[2]?100/255:1),g:Number(n[3])/(n[4]?100/255:1),b:Number(n[5])/(n[6]?100/255:1),a:n[7]===void 0?1:Number(n[7])/(n[8]?100:1)}):null},`rgb`],[function(e){var t=Ot.exec(e)||kt.exec(e);if(!t)return null;var n,r;return Et(wt({h:(n=t[1],r=t[2],r===void 0&&(r=`deg`),Number(n)*(st[r.toLowerCase()]||1)),s:Number(t[3]),l:Number(t[4]),a:t[5]===void 0?1:Number(t[5])/(t[6]?100:1)}))},`hsl`]],object:[[function(e){var t=e.r,n=e.g,r=e.b,i=e.a,a=i===void 0?1:i;return ct(t)&&ct(n)&&ct(r)?mt({r:Number(t),g:Number(n),b:Number(r),a:Number(a)}):null},`rgb`],[function(e){var t=e.h,n=e.s,r=e.l,i=e.a,a=i===void 0?1:i;return!ct(t)||!ct(n)||!ct(r)?null:Et(wt({h:Number(t),s:Number(n),l:Number(r),a:Number(a)}))},`hsl`],[function(e){var t=e.h,n=e.s,r=e.v,i=e.a,a=i===void 0?1:i;return!ct(t)||!ct(n)||!ct(r)?null:Ct(function(e){return{h:ft(e.h),s:dt(e.s,0,100),v:dt(e.v,0,100),a:dt(e.a)}}({h:Number(t),s:Number(n),v:Number(r),a:Number(a)}))},`hsv`]]},Nt=function(e,t){for(var n=0;n<t.length;n++){var r=t[n][0](e);if(r)return[r,t[n][1]]}return[null,void 0]},Pt=function(e){return typeof e==`string`?Nt(e.trim(),Mt.string):typeof e==`object`&&e?Nt(e,Mt.object):[null,void 0]},Ft=function(e,t,n){var r=Dt(e);return{h:r.h,s:dt(r.s+t*(n?r.s:100),0,100),l:r.l,a:r.a}},It=function(e){return(299*e.r+587*e.g+114*e.b)/1e3/255},Lt=function(e,t,n){var r=Dt(e);return{h:r.h,s:r.s,l:dt(r.l+t*(n?r.l:100),0,100),a:r.a}},Rt=function(){function e(e){this.parsed=Pt(e)[0],this.rgba=this.parsed||{r:0,g:0,b:0,a:1}}return e.prototype.isValid=function(){return this.parsed!==null},e.prototype.brightness=function(){return lt(It(this.rgba)+1e-9,2)},e.prototype.isDark=function(){return It(this.rgba)<.5},e.prototype.isLight=function(){return It(this.rgba)>=.5},e.prototype.toHex=function(){return e=ht(this.rgba),t=e.r,n=e.g,r=e.b,a=(i=e.a)<1?xt(lt(255*i)):``,`#`+xt(t)+xt(n)+xt(r)+a;var e,t,n,r,i,a},e.prototype.toRgb=function(){return ht(this.rgba)},e.prototype.toRgbString=function(){return e=ht(this.rgba),t=e.r,n=e.g,r=e.b,(i=e.a)<1?`rgba(`+t+`, `+n+`, `+r+`, `+i+`)`:`rgb(`+t+`, `+n+`, `+r+`)`;var e,t,n,r,i},e.prototype.toHsl=function(){return Tt(Dt(this.rgba))},e.prototype.toHslString=function(){return e=Tt(Dt(this.rgba)),t=e.h,n=e.s,r=e.l,(i=e.a)<1?`hsla(`+t+`, `+n+`%, `+r+`%, `+i+`)`:`hsl(`+t+`, `+n+`%, `+r+`%)`;var e,t,n,r,i},e.prototype.toHsv=function(){return e=St(this.rgba),{h:pt(e.h),s:lt(e.s+1e-9),v:lt(e.v),a:ut(e.a)};var e},e.prototype.invert=function(){return zt({r:255-(e=this.rgba).r,g:255-e.g,b:255-e.b,a:e.a});var e},e.prototype.saturate=function(e,t){return e===void 0&&(e=.1),zt(Ft(this.rgba,e,t?.relative))},e.prototype.desaturate=function(e,t){return e===void 0&&(e=.1),zt(Ft(this.rgba,-e,t?.relative))},e.prototype.grayscale=function(){return zt(Ft(this.rgba,-1))},e.prototype.lighten=function(e,t){return e===void 0&&(e=.1),zt(Lt(this.rgba,e,t?.relative))},e.prototype.darken=function(e,t){return e===void 0&&(e=.1),zt(Lt(this.rgba,-e,t?.relative))},e.prototype.rotate=function(e){return e===void 0&&(e=15),this.hue(Dt(this.rgba).h+e)},e.prototype.alpha=function(e){return typeof e==`number`?zt({r:(t=this.rgba).r,g:t.g,b:t.b,a:e}):ut(this.rgba.a);var t},e.prototype.hue=function(e){var t=Dt(this.rgba);return typeof e==`number`?zt({h:e,s:t.s,l:t.l,a:t.a}):pt(t.h)},e.prototype.isEqual=function(e){return this.toHex()===zt(e).toHex()},e}(),zt=function(e){return e instanceof Rt?e:new Rt(e)},Bt=[];(function(e){e.forEach(function(e){var t=typeof e==`function`?e:e.default;Bt.indexOf(t)<0&&(t(Rt,Mt),Bt.push(t))})})([function(e,t){var n={white:`#ffffff`,bisque:`#ffe4c4`,blue:`#0000ff`,cadetblue:`#5f9ea0`,chartreuse:`#7fff00`,chocolate:`#d2691e`,coral:`#ff7f50`,antiquewhite:`#faebd7`,aqua:`#00ffff`,azure:`#f0ffff`,whitesmoke:`#f5f5f5`,papayawhip:`#ffefd5`,plum:`#dda0dd`,blanchedalmond:`#ffebcd`,black:`#000000`,gold:`#ffd700`,goldenrod:`#daa520`,gainsboro:`#dcdcdc`,cornsilk:`#fff8dc`,cornflowerblue:`#6495ed`,burlywood:`#deb887`,aquamarine:`#7fffd4`,beige:`#f5f5dc`,crimson:`#dc143c`,cyan:`#00ffff`,darkblue:`#00008b`,darkcyan:`#008b8b`,darkgoldenrod:`#b8860b`,darkkhaki:`#bdb76b`,darkgray:`#a9a9a9`,darkgreen:`#006400`,darkgrey:`#a9a9a9`,peachpuff:`#ffdab9`,darkmagenta:`#8b008b`,darkred:`#8b0000`,darkorchid:`#9932cc`,darkorange:`#ff8c00`,darkslateblue:`#483d8b`,gray:`#808080`,darkslategray:`#2f4f4f`,darkslategrey:`#2f4f4f`,deeppink:`#ff1493`,deepskyblue:`#00bfff`,wheat:`#f5deb3`,firebrick:`#b22222`,floralwhite:`#fffaf0`,ghostwhite:`#f8f8ff`,darkviolet:`#9400d3`,magenta:`#ff00ff`,green:`#008000`,dodgerblue:`#1e90ff`,grey:`#808080`,honeydew:`#f0fff0`,hotpink:`#ff69b4`,blueviolet:`#8a2be2`,forestgreen:`#228b22`,lawngreen:`#7cfc00`,indianred:`#cd5c5c`,indigo:`#4b0082`,fuchsia:`#ff00ff`,brown:`#a52a2a`,maroon:`#800000`,mediumblue:`#0000cd`,lightcoral:`#f08080`,darkturquoise:`#00ced1`,lightcyan:`#e0ffff`,ivory:`#fffff0`,lightyellow:`#ffffe0`,lightsalmon:`#ffa07a`,lightseagreen:`#20b2aa`,linen:`#faf0e6`,mediumaquamarine:`#66cdaa`,lemonchiffon:`#fffacd`,lime:`#00ff00`,khaki:`#f0e68c`,mediumseagreen:`#3cb371`,limegreen:`#32cd32`,mediumspringgreen:`#00fa9a`,lightskyblue:`#87cefa`,lightblue:`#add8e6`,midnightblue:`#191970`,lightpink:`#ffb6c1`,mistyrose:`#ffe4e1`,moccasin:`#ffe4b5`,mintcream:`#f5fffa`,lightslategray:`#778899`,lightslategrey:`#778899`,navajowhite:`#ffdead`,navy:`#000080`,mediumvioletred:`#c71585`,powderblue:`#b0e0e6`,palegoldenrod:`#eee8aa`,oldlace:`#fdf5e6`,paleturquoise:`#afeeee`,mediumturquoise:`#48d1cc`,mediumorchid:`#ba55d3`,rebeccapurple:`#663399`,lightsteelblue:`#b0c4de`,mediumslateblue:`#7b68ee`,thistle:`#d8bfd8`,tan:`#d2b48c`,orchid:`#da70d6`,mediumpurple:`#9370db`,purple:`#800080`,pink:`#ffc0cb`,skyblue:`#87ceeb`,springgreen:`#00ff7f`,palegreen:`#98fb98`,red:`#ff0000`,yellow:`#ffff00`,slateblue:`#6a5acd`,lavenderblush:`#fff0f5`,peru:`#cd853f`,palevioletred:`#db7093`,violet:`#ee82ee`,teal:`#008080`,slategray:`#708090`,slategrey:`#708090`,aliceblue:`#f0f8ff`,darkseagreen:`#8fbc8f`,darkolivegreen:`#556b2f`,greenyellow:`#adff2f`,seagreen:`#2e8b57`,seashell:`#fff5ee`,tomato:`#ff6347`,silver:`#c0c0c0`,sienna:`#a0522d`,lavender:`#e6e6fa`,lightgreen:`#90ee90`,orange:`#ffa500`,orangered:`#ff4500`,steelblue:`#4682b4`,royalblue:`#4169e1`,turquoise:`#40e0d0`,yellowgreen:`#9acd32`,salmon:`#fa8072`,saddlebrown:`#8b4513`,sandybrown:`#f4a460`,rosybrown:`#bc8f8f`,darksalmon:`#e9967a`,lightgoldenrodyellow:`#fafad2`,snow:`#fffafa`,lightgrey:`#d3d3d3`,lightgray:`#d3d3d3`,dimgray:`#696969`,dimgrey:`#696969`,olivedrab:`#6b8e23`,olive:`#808000`},r={};for(var i in n)r[n[i]]=i;var a={};e.prototype.toName=function(t){if(!(this.rgba.a||this.rgba.r||this.rgba.g||this.rgba.b))return`transparent`;var i,o,s=r[this.toHex()];if(s)return s;if(t?.closest){var c=this.toRgb(),l=1/0,u=`black`;if(!a.length)for(var d in n)a[d]=new e(n[d]).toRgb();for(var f in n){var p=(i=c,o=a[f],(i.r-o.r)**2+(i.g-o.g)**2+(i.b-o.b)**2);p<l&&(l=p,u=f)}return u}},t.string.push([function(t){var r=t.toLowerCase(),i=r===`transparent`?`#0000`:n[r];return typeof i==`string`?new e(i).toRgb():null},`name`])}]);var Vt=class e{constructor(e=0xffffff){this._value=null,this._components=new Float32Array(4),this._components.fill(1),this._int=0xffffff,this.value=e}get red(){return this._components[0]}get green(){return this._components[1]}get blue(){return this._components[2]}get alpha(){return this._components[3]}setValue(e){return this.value=e,this}set value(t){if(t instanceof e)this._value=this._cloneSource(t._value),this._int=t._int,this._components.set(t._components);else if(t===null)throw Error(`Cannot set Color#value to null`);else this._value!==null&&this._isSourceEqual(this._value,t)||(this._value=this._cloneSource(t),this._normalize(this._value))}get value(){return this._value}_cloneSource(e){return typeof e==`string`||typeof e==`number`||e instanceof Number||e===null?e:Array.isArray(e)||ArrayBuffer.isView(e)?e.slice(0):typeof e==`object`&&e?{...e}:e}_isSourceEqual(e,t){let n=typeof e;if(n!==typeof t)return!1;if(n===`number`||n===`string`||e instanceof Number)return e===t;if(Array.isArray(e)&&Array.isArray(t)||ArrayBuffer.isView(e)&&ArrayBuffer.isView(t))return e.length===t.length&&e.every((e,n)=>e===t[n]);if(e!==null&&t!==null){let n=Object.keys(e),r=Object.keys(t);return n.length===r.length&&n.every(n=>e[n]===t[n])}return e===t}toRgba(){let[e,t,n,r]=this._components;return{r:e,g:t,b:n,a:r}}toRgb(){let[e,t,n]=this._components;return{r:e,g:t,b:n}}toRgbaString(){let[e,t,n]=this.toUint8RgbArray();return`rgba(${e},${t},${n},${this.alpha})`}toUint8RgbArray(e){let[t,n,r]=this._components;return this._arrayRgb||=[],e||=this._arrayRgb,e[0]=Math.round(t*255),e[1]=Math.round(n*255),e[2]=Math.round(r*255),e}toArray(e){this._arrayRgba||=[],e||=this._arrayRgba;let[t,n,r,i]=this._components;return e[0]=t,e[1]=n,e[2]=r,e[3]=i,e}toRgbArray(e){this._arrayRgb||=[],e||=this._arrayRgb;let[t,n,r]=this._components;return e[0]=t,e[1]=n,e[2]=r,e}toNumber(){return this._int}toBgrNumber(){let[e,t,n]=this.toUint8RgbArray();return(n<<16)+(t<<8)+e}toLittleEndianNumber(){let e=this._int;return(e>>16)+(e&65280)+((e&255)<<16)}multiply(t){let[n,r,i,a]=e._temp.setValue(t)._components;return this._components[0]*=n,this._components[1]*=r,this._components[2]*=i,this._components[3]*=a,this._refreshInt(),this._value=null,this}premultiply(e,t=!0){return t&&(this._components[0]*=e,this._components[1]*=e,this._components[2]*=e),this._components[3]=e,this._refreshInt(),this._value=null,this}toPremultiplied(e,t=!0){if(e===1)return(255<<24)+this._int;if(e===0)return t?0:this._int;let n=this._int>>16&255,r=this._int>>8&255,i=this._int&255;return t&&(n=n*e+.5|0,r=r*e+.5|0,i=i*e+.5|0),(e*255<<24)+(n<<16)+(r<<8)+i}toHex(){let e=this._int.toString(16);return`#${`000000`.substring(0,6-e.length)+e}`}toHexa(){let e=Math.round(this._components[3]*255).toString(16);return this.toHex()+`00`.substring(0,2-e.length)+e}setAlpha(e){return this._components[3]=this._clamp(e),this._value=null,this}_normalize(t){let n,r,i,a;if((typeof t==`number`||t instanceof Number)&&t>=0&&t<=0xffffff){let e=t;n=(e>>16&255)/255,r=(e>>8&255)/255,i=(e&255)/255,a=1}else if((Array.isArray(t)||t instanceof Float32Array)&&t.length>=3&&t.length<=4)t=this._clamp(t),[n,r,i,a=1]=t;else if((t instanceof Uint8Array||t instanceof Uint8ClampedArray)&&t.length>=3&&t.length<=4)t=this._clamp(t,0,255),[n,r,i,a=255]=t,n/=255,r/=255,i/=255,a/=255;else if(typeof t==`string`||typeof t==`object`){if(typeof t==`string`){let n=e.HEX_PATTERN.exec(t);n&&(t=`#${n[2]}`)}let o=zt(t);o.isValid()&&({r:n,g:r,b:i,a}=o.rgba,n/=255,r/=255,i/=255)}if(n!==void 0)this._components[0]=n,this._components[1]=r,this._components[2]=i,this._components[3]=a,this._refreshInt();else throw Error(`Unable to convert color ${t}`)}_refreshInt(){this._clamp(this._components);let[e,t,n]=this._components;this._int=(e*255<<16)+(t*255<<8)+(n*255|0)}_clamp(e,t=0,n=1){return typeof e==`number`?Math.min(Math.max(e,t),n):(e.forEach((r,i)=>{e[i]=Math.min(Math.max(r,t),n)}),e)}static isColorLike(t){return t==null?!1:typeof t==`number`||typeof t==`string`||t instanceof Number||t instanceof e||Array.isArray(t)||t instanceof Uint8Array||t instanceof Uint8ClampedArray||t instanceof Float32Array||t.r!==void 0&&t.g!==void 0&&t.b!==void 0||t.r!==void 0&&t.g!==void 0&&t.b!==void 0&&t.a!==void 0||t.h!==void 0&&t.s!==void 0&&t.l!==void 0||t.h!==void 0&&t.s!==void 0&&t.l!==void 0&&t.a!==void 0||t.h!==void 0&&t.s!==void 0&&t.v!==void 0||t.h!==void 0&&t.s!==void 0&&t.v!==void 0&&t.a!==void 0}};Vt.shared=new Vt,Vt._temp=new Vt,Vt.HEX_PATTERN=/^(#|0x)?(([a-f0-9]{3}){1,2}([a-f0-9]{2})?)$/i;var Ht=Vt,Ut=[];f.handleByNamedList(l.Environment,Ut);async function Wt(e){if(!e)for(let e=0;e<Ut.length;e++){let t=Ut[e];if(t.value.test()){await t.value.load();return}}}var Gt={cullArea:null,cullable:!1,cullableChildren:!0},Kt=Math.PI*2,qt=180/Math.PI,Jt=Math.PI/180,Yt=class e{constructor(e=0,t=0){this.x=0,this.y=0,this.x=e,this.y=t}clone(){return new e(this.x,this.y)}copyFrom(e){return this.set(e.x,e.y),this}copyTo(e){return e.set(this.x,this.y),e}equals(e){return e.x===this.x&&e.y===this.y}set(e=0,t=e){return this.x=e,this.y=t,this}toString(){return`[pixi.js/math:Point x=${this.x} y=${this.y}]`}static get shared(){return Xt.x=0,Xt.y=0,Xt}},Xt=new Yt,j=class e{constructor(e=1,t=0,n=0,r=1,i=0,a=0){this.array=null,this.a=e,this.b=t,this.c=n,this.d=r,this.tx=i,this.ty=a}fromArray(e){this.a=e[0],this.b=e[1],this.c=e[3],this.d=e[4],this.tx=e[2],this.ty=e[5]}set(e,t,n,r,i,a){return this.a=e,this.b=t,this.c=n,this.d=r,this.tx=i,this.ty=a,this}toArray(e,t){this.array||=new Float32Array(9);let n=t||this.array;return e?(n[0]=this.a,n[1]=this.b,n[2]=0,n[3]=this.c,n[4]=this.d,n[5]=0,n[6]=this.tx,n[7]=this.ty,n[8]=1):(n[0]=this.a,n[1]=this.c,n[2]=this.tx,n[3]=this.b,n[4]=this.d,n[5]=this.ty,n[6]=0,n[7]=0,n[8]=1),n}apply(e,t){t||=new Yt;let n=e.x,r=e.y;return t.x=this.a*n+this.c*r+this.tx,t.y=this.b*n+this.d*r+this.ty,t}applyInverse(e,t){t||=new Yt;let n=this.a,r=this.b,i=this.c,a=this.d,o=this.tx,s=this.ty,c=1/(n*a+i*-r),l=e.x,u=e.y;return t.x=a*c*l+-i*c*u+(s*i-o*a)*c,t.y=n*c*u+-r*c*l+(-s*n+o*r)*c,t}translate(e,t){return this.tx+=e,this.ty+=t,this}scale(e,t){return this.a*=e,this.d*=t,this.c*=e,this.b*=t,this.tx*=e,this.ty*=t,this}rotate(e){let t=Math.cos(e),n=Math.sin(e),r=this.a,i=this.c,a=this.tx;return this.a=r*t-this.b*n,this.b=r*n+this.b*t,this.c=i*t-this.d*n,this.d=i*n+this.d*t,this.tx=a*t-this.ty*n,this.ty=a*n+this.ty*t,this}append(e){let t=this.a,n=this.b,r=this.c,i=this.d;return this.a=e.a*t+e.b*r,this.b=e.a*n+e.b*i,this.c=e.c*t+e.d*r,this.d=e.c*n+e.d*i,this.tx=e.tx*t+e.ty*r+this.tx,this.ty=e.tx*n+e.ty*i+this.ty,this}appendFrom(e,t){let n=e.a,r=e.b,i=e.c,a=e.d,o=e.tx,s=e.ty,c=t.a,l=t.b,u=t.c,d=t.d;return this.a=n*c+r*u,this.b=n*l+r*d,this.c=i*c+a*u,this.d=i*l+a*d,this.tx=o*c+s*u+t.tx,this.ty=o*l+s*d+t.ty,this}setTransform(e,t,n,r,i,a,o,s,c){return this.a=Math.cos(o+c)*i,this.b=Math.sin(o+c)*i,this.c=-Math.sin(o-s)*a,this.d=Math.cos(o-s)*a,this.tx=e-(n*this.a+r*this.c),this.ty=t-(n*this.b+r*this.d),this}prepend(e){let t=this.tx;if(e.a!==1||e.b!==0||e.c!==0||e.d!==1){let t=this.a,n=this.c;this.a=t*e.a+this.b*e.c,this.b=t*e.b+this.b*e.d,this.c=n*e.a+this.d*e.c,this.d=n*e.b+this.d*e.d}return this.tx=t*e.a+this.ty*e.c+e.tx,this.ty=t*e.b+this.ty*e.d+e.ty,this}decompose(e){let t=this.a,n=this.b,r=this.c,i=this.d,a=e.pivot,o=-Math.atan2(-r,i),s=Math.atan2(n,t),c=Math.abs(o+s),l=Math.sqrt(t*t+n*n);return c<1e-5||Math.abs(Kt-c)<1e-5?(e.rotation=s,e.skew.x=e.skew.y=0):Math.abs(Math.PI-c)<1e-5?(e.rotation=s-Math.PI,e.skew.x=e.skew.y=0,l=-l):(e.rotation=0,e.skew.x=o,e.skew.y=s),e.scale.x=l,e.scale.y=Math.sqrt(r*r+i*i),e.position.x=this.tx+(a.x*t+a.y*r),e.position.y=this.ty+(a.x*n+a.y*i),e}invert(){let e=this.a,t=this.b,n=this.c,r=this.d,i=this.tx,a=e*r-t*n;return this.a=r/a,this.b=-t/a,this.c=-n/a,this.d=e/a,this.tx=(n*this.ty-r*i)/a,this.ty=-(e*this.ty-t*i)/a,this}isIdentity(){return this.a===1&&this.b===0&&this.c===0&&this.d===1&&this.tx===0&&this.ty===0}identity(){return this.a=1,this.b=0,this.c=0,this.d=1,this.tx=0,this.ty=0,this}clone(){let t=new e;return t.a=this.a,t.b=this.b,t.c=this.c,t.d=this.d,t.tx=this.tx,t.ty=this.ty,t}copyTo(e){return e.a=this.a,e.b=this.b,e.c=this.c,e.d=this.d,e.tx=this.tx,e.ty=this.ty,e}copyFrom(e){return this.a=e.a,this.b=e.b,this.c=e.c,this.d=e.d,this.tx=e.tx,this.ty=e.ty,this}equals(e){return e.a===this.a&&e.b===this.b&&e.c===this.c&&e.d===this.d&&e.tx===this.tx&&e.ty===this.ty}toString(){return`[pixi.js:Matrix a=${this.a} b=${this.b} c=${this.c} d=${this.d} tx=${this.tx} ty=${this.ty}]`}static get IDENTITY(){return Qt.identity()}static get shared(){return Zt.identity()}},Zt=new j,Qt=new j,$t=class e{constructor(e,t,n){this._x=t||0,this._y=n||0,this._observer=e}clone(t){return new e(t??this._observer,this._x,this._y)}set(e=0,t=e){return(this._x!==e||this._y!==t)&&(this._x=e,this._y=t,this._observer._onUpdate(this)),this}copyFrom(e){return(this._x!==e.x||this._y!==e.y)&&(this._x=e.x,this._y=e.y,this._observer._onUpdate(this)),this}copyTo(e){return e.set(this._x,this._y),e}equals(e){return e.x===this._x&&e.y===this._y}toString(){return`[pixi.js/math:ObservablePoint x=${this._x} y=${this._y} scope=${this._observer}]`}get x(){return this._x}set x(e){this._x!==e&&(this._x=e,this._observer._onUpdate(this))}get y(){return this._y}set y(e){this._y!==e&&(this._y=e,this._observer._onUpdate(this))}},en={_registeredResources:new Set,register(e){this._registeredResources.add(e)},unregister(e){this._registeredResources.delete(e)},release(){this._registeredResources.forEach(e=>e.clear())},get registeredCount(){return this._registeredResources.size},isRegistered(e){return this._registeredResources.has(e)},reset(){this._registeredResources.clear()}},tn=class{constructor(e,t){this._pool=[],this._count=0,this._index=0,this._classType=e,t&&this.prepopulate(t)}prepopulate(e){for(let t=0;t<e;t++)this._pool[this._index++]=new this._classType;this._count+=e}get(e){let t;return this._index>0?t=this._pool[--this._index]:(t=new this._classType,this._count++),t.init?.(e),t}return(e){e.reset?.(),this._pool[this._index++]=e}get totalSize(){return this._count}get totalFree(){return this._index}get totalUsed(){return this._count-this._index}clear(){if(this._pool.length>0&&this._pool[0].destroy)for(let e=0;e<this._index;e++)this._pool[e].destroy();this._pool.length=0,this._count=0,this._index=0}},nn=new class{constructor(){this._poolsByClass=new Map}prepopulate(e,t){this.getPool(e).prepopulate(t)}get(e,t){return this.getPool(e).get(t)}return(e){this.getPool(e.constructor).return(e)}getPool(e){return this._poolsByClass.has(e)||this._poolsByClass.set(e,new tn(e)),this._poolsByClass.get(e)}stats(){let e={};return this._poolsByClass.forEach(t=>{let n=e[t._classType.name]?t._classType.name+t._classType.ID:t._classType.name;e[n]={free:t.totalFree,used:t.totalUsed,size:t.totalSize}}),e}clear(){this._poolsByClass.forEach(e=>e.clear()),this._poolsByClass.clear()}};en.register(nn);var rn={get isCachedAsTexture(){return!!this.renderGroup?.isCachedAsTexture},cacheAsTexture(e){typeof e==`boolean`&&e===!1?this.disableRenderGroup():(this.enableRenderGroup(),this.renderGroup.enableCacheAsTexture(e===!0?{}:e))},updateCacheTexture(){this.renderGroup?.updateCacheTexture()},get cacheAsBitmap(){return this.isCachedAsTexture},set cacheAsBitmap(e){A(`v8.6.0`,`cacheAsBitmap is deprecated, use cacheAsTexture instead.`),this.cacheAsTexture(e)}};function an(e,t,n){let r=e.length,i;if(t>=r||n===0)return;n=t+n>r?r-t:n;let a=r-n;for(i=t;i<a;++i)e[i]=e[i+n];e.length=a}var on={allowChildren:!0,removeChildren(e=0,t){let n=t??this.children.length,r=n-e,i=[];if(r>0&&r<=n){for(let t=n-1;t>=e;t--){let e=this.children[t];e&&(i.push(e),e.parent=null)}an(this.children,e,r);let t=this.renderGroup||this.parentRenderGroup;t&&t.removeChildren(i);for(let e=0;e<i.length;++e){let t=i[e];t.parentRenderLayer?.detach(t),this.emit(`childRemoved`,t,this,e),i[e].emit(`removed`,this)}return i.length>0&&this._didViewChangeTick++,i}if(r===0&&this.children.length===0)return i;throw RangeError(`removeChildren: numeric values are outside the acceptable range.`)},removeChildAt(e){let t=this.getChildAt(e);return this.removeChild(t)},getChildAt(e){if(e<0||e>=this.children.length)throw Error(`getChildAt: Index (${e}) does not exist.`);return this.children[e]},setChildIndex(e,t){if(t<0||t>=this.children.length)throw Error(`The index ${t} supplied is out of bounds ${this.children.length}`);this.getChildIndex(e),this.addChildAt(e,t)},getChildIndex(e){let t=this.children.indexOf(e);if(t===-1)throw Error(`The supplied Container must be a child of the caller`);return t},addChildAt(e,t){this.allowChildren||A(_e,`addChildAt: Only Containers will be allowed to add children in v8.0.0`);let{children:n}=this;if(t<0||t>n.length)throw Error(`${e}addChildAt: The index ${t} supplied is out of bounds ${n.length}`);let r=e.parent===this;if(e.parent){let n=e.parent.children.indexOf(e);if(r){if(n===t)return e;e.parent.children.splice(n,1)}else e.removeFromParent()}t===n.length?n.push(e):n.splice(t,0,e);let i=this.renderGroup||this.parentRenderGroup;return this.sortableChildren&&(this.sortDirty=!0),r?(i&&(i.structureDidChange=!0),e):(e.parent=this,e.didChange=!0,e._updateFlags=15,i&&i.addChild(e),this.emit(`childAdded`,e,this,t),e.emit(`added`,this),e)},swapChildren(e,t){if(e===t)return;let n=this.getChildIndex(e),r=this.getChildIndex(t);this.children[n]=t,this.children[r]=e;let i=this.renderGroup||this.parentRenderGroup;i&&(i.structureDidChange=!0),this._didContainerChangeTick++},removeFromParent(){this.parent?.removeChild(this)},reparentChild(...e){return e.length===1?this.reparentChildAt(e[0],this.children.length):(e.forEach(e=>this.reparentChildAt(e,this.children.length)),e[0])},reparentChildAt(e,t){if(e.parent===this)return this.setChildIndex(e,t),e;let n=e.worldTransform.clone();e.removeFromParent(),this.addChildAt(e,t);let r=this.worldTransform.clone();return r.invert(),n.prepend(r),e.setFromMatrix(n),e},replaceChild(e,t){e.updateLocalTransform(),this.addChildAt(t,this.getChildIndex(e)),t.setFromMatrix(e.localTransform),t.updateLocalTransform(),this.removeChild(e)}},sn={collectRenderables(e,t,n){this.parentRenderLayer&&this.parentRenderLayer!==n||this.globalDisplayStatus<7||!this.includeInBuild||(this.sortableChildren&&this.sortChildren(),this.isSimple?this.collectRenderablesSimple(e,t,n):this.renderGroup?t.renderPipes.renderGroup.addRenderGroup(this.renderGroup,e):this.collectRenderablesWithEffects(e,t,n))},collectRenderablesSimple(e,t,n){let r=this.children,i=r.length;for(let a=0;a<i;a++)r[a].collectRenderables(e,t,n)},collectRenderablesWithEffects(e,t,n){let{renderPipes:r}=t;for(let t=0;t<this.effects.length;t++){let n=this.effects[t];r[n.pipe].push(n,this,e)}this.collectRenderablesSimple(e,t,n);for(let t=this.effects.length-1;t>=0;t--){let n=this.effects[t];r[n.pipe].pop(n,this,e)}}},cn=class{constructor(){this.pipe=`filter`,this.priority=1}destroy(){for(let e=0;e<this.filters.length;e++)this.filters[e].destroy();this.filters=null,this.filterArea=null}},ln=new class{constructor(){this._effectClasses=[],this._tests=[],this._initialized=!1}init(){this._initialized||(this._initialized=!0,this._effectClasses.forEach(e=>{this.add({test:e.test,maskClass:e})}))}add(e){this._tests.push(e)}getMaskEffect(e){this._initialized||this.init();for(let t=0;t<this._tests.length;t++){let n=this._tests[t];if(n.test(e))return nn.get(n.maskClass,e)}return e}returnMaskEffect(e){nn.return(e)}};f.handleByList(l.MaskEffect,ln._effectClasses);var un={_maskEffect:null,_maskOptions:{inverse:!1,channel:`red`},_filterEffect:null,effects:[],_markStructureAsChanged(){let e=this.renderGroup||this.parentRenderGroup;e&&(e.structureDidChange=!0)},addEffect(e){this.effects.indexOf(e)===-1&&(this.effects.push(e),this.effects.sort((e,t)=>e.priority-t.priority),this._markStructureAsChanged(),this._updateIsSimple())},removeEffect(e){let t=this.effects.indexOf(e);t!==-1&&(this.effects.splice(t,1),this._markStructureAsChanged(),this._updateIsSimple())},set mask(e){let t=this._maskEffect;t?.mask!==e&&(t&&(this.removeEffect(t),ln.returnMaskEffect(t),this._maskEffect=null),e!=null&&(this._maskEffect=ln.getMaskEffect(e),this.addEffect(this._maskEffect)))},get mask(){return this._maskEffect?.mask},setMask(e){this._maskOptions={...this._maskOptions,...e},e.mask&&(this.mask=e.mask),this._markStructureAsChanged()},set filters(e){!Array.isArray(e)&&e&&(e=[e]);let t=this._filterEffect||=new cn;e=e;let n=e?.length>0,r=n!==t.filters?.length>0;e=Array.isArray(e)?e.slice(0):e,t.filters=Object.freeze(e),r&&(n?this.addEffect(t):(this.removeEffect(t),t.filters=e??null))},get filters(){return this._filterEffect?.filters},set filterArea(e){this._filterEffect||=new cn,this._filterEffect.filterArea=e},get filterArea(){return this._filterEffect?.filterArea}},dn={label:null,get name(){return A(_e,`Container.name property has been removed, use Container.label instead`),this.label},set name(e){A(_e,`Container.name property has been removed, use Container.label instead`),this.label=e},getChildByName(e,t=!1){return this.getChildByLabel(e,t)},getChildByLabel(e,t=!1){let n=this.children;for(let t=0;t<n.length;t++){let r=n[t];if(r.label===e||e instanceof RegExp&&e.test(r.label))return r}if(t)for(let t=0;t<n.length;t++){let r=n[t].getChildByLabel(e,!0);if(r)return r}return null},getChildrenByLabel(e,t=!1,n=[]){let r=this.children;for(let t=0;t<r.length;t++){let i=r[t];(i.label===e||e instanceof RegExp&&e.test(i.label))&&n.push(i)}if(t)for(let t=0;t<r.length;t++)r[t].getChildrenByLabel(e,!0,n);return n}},fn=[new Yt,new Yt,new Yt,new Yt],pn=class e{constructor(e=0,t=0,n=0,r=0){this.type=`rectangle`,this.x=Number(e),this.y=Number(t),this.width=Number(n),this.height=Number(r)}get left(){return this.x}get right(){return this.x+this.width}get top(){return this.y}get bottom(){return this.y+this.height}isEmpty(){return this.left===this.right||this.top===this.bottom}static get EMPTY(){return new e(0,0,0,0)}clone(){return new e(this.x,this.y,this.width,this.height)}copyFromBounds(e){return this.x=e.minX,this.y=e.minY,this.width=e.maxX-e.minX,this.height=e.maxY-e.minY,this}copyFrom(e){return this.x=e.x,this.y=e.y,this.width=e.width,this.height=e.height,this}copyTo(e){return e.copyFrom(this),e}contains(e,t){return this.width<=0||this.height<=0?!1:e>=this.x&&e<this.x+this.width&&t>=this.y&&t<this.y+this.height}strokeContains(e,t,n,r=.5){let{width:i,height:a}=this;if(i<=0||a<=0)return!1;let o=this.x,s=this.y,c=n*(1-r),l=n-c,u=o-c,d=o+i+c,f=s-c,p=s+a+c,m=o+l,h=o+i-l,g=s+l,_=s+a-l;return e>=u&&e<=d&&t>=f&&t<=p&&!(e>m&&e<h&&t>g&&t<_)}intersects(e,t){if(!t){let t=this.x<e.x?e.x:this.x;if((this.right>e.right?e.right:this.right)<=t)return!1;let n=this.y<e.y?e.y:this.y;return(this.bottom>e.bottom?e.bottom:this.bottom)>n}let n=this.left,r=this.right,i=this.top,a=this.bottom;if(r<=n||a<=i)return!1;let o=fn[0].set(e.left,e.top),s=fn[1].set(e.left,e.bottom),c=fn[2].set(e.right,e.top),l=fn[3].set(e.right,e.bottom);if(c.x<=o.x||s.y<=o.y)return!1;let u=Math.sign(t.a*t.d-t.b*t.c);if(u===0||(t.apply(o,o),t.apply(s,s),t.apply(c,c),t.apply(l,l),Math.max(o.x,s.x,c.x,l.x)<=n||Math.min(o.x,s.x,c.x,l.x)>=r||Math.max(o.y,s.y,c.y,l.y)<=i||Math.min(o.y,s.y,c.y,l.y)>=a))return!1;let d=u*(s.y-o.y),f=u*(o.x-s.x),p=d*n+f*i,m=d*r+f*i,h=d*n+f*a,g=d*r+f*a;if(Math.max(p,m,h,g)<=d*o.x+f*o.y||Math.min(p,m,h,g)>=d*l.x+f*l.y)return!1;let _=u*(o.y-c.y),v=u*(c.x-o.x),y=_*n+v*i,b=_*r+v*i,x=_*n+v*a,S=_*r+v*a;return!(Math.max(y,b,x,S)<=_*o.x+v*o.y||Math.min(y,b,x,S)>=_*l.x+v*l.y)}pad(e=0,t=e){return this.x-=e,this.y-=t,this.width+=e*2,this.height+=t*2,this}fit(e){let t=Math.max(this.x,e.x),n=Math.min(this.x+this.width,e.x+e.width),r=Math.max(this.y,e.y),i=Math.min(this.y+this.height,e.y+e.height);return this.x=t,this.width=Math.max(n-t,0),this.y=r,this.height=Math.max(i-r,0),this}ceil(e=1,t=.001){let n=Math.ceil((this.x+this.width-t)*e)/e,r=Math.ceil((this.y+this.height-t)*e)/e;return this.x=Math.floor((this.x+t)*e)/e,this.y=Math.floor((this.y+t)*e)/e,this.width=n-this.x,this.height=r-this.y,this}scale(e,t=e){return this.x*=e,this.y*=t,this.width*=e,this.height*=t,this}enlarge(e){let t=Math.min(this.x,e.x),n=Math.max(this.x+this.width,e.x+e.width),r=Math.min(this.y,e.y),i=Math.max(this.y+this.height,e.y+e.height);return this.x=t,this.width=n-t,this.y=r,this.height=i-r,this}getBounds(t){return t||=new e,t.copyFrom(this),t}containsRect(e){if(this.width<=0||this.height<=0)return!1;let t=e.x,n=e.y,r=e.x+e.width,i=e.y+e.height;return t>=this.x&&t<this.x+this.width&&n>=this.y&&n<this.y+this.height&&r>=this.x&&r<=this.x+this.width&&i>=this.y&&i<=this.y+this.height}set(e,t,n,r){return this.x=e,this.y=t,this.width=n,this.height=r,this}toString(){return`[pixi.js/math:Rectangle x=${this.x} y=${this.y} width=${this.width} height=${this.height}]`}},mn=new j,hn=class e{constructor(e=1/0,t=1/0,n=-1/0,r=-1/0){this.minX=1/0,this.minY=1/0,this.maxX=-1/0,this.maxY=-1/0,this.matrix=mn,this.minX=e,this.minY=t,this.maxX=n,this.maxY=r}isEmpty(){return this.minX>this.maxX||this.minY>this.maxY}get rectangle(){this._rectangle||=new pn;let e=this._rectangle;return this.minX>this.maxX||this.minY>this.maxY?(e.x=0,e.y=0,e.width=0,e.height=0):e.copyFromBounds(this),e}clear(){return this.minX=1/0,this.minY=1/0,this.maxX=-1/0,this.maxY=-1/0,this.matrix=mn,this}set(e,t,n,r){this.minX=e,this.minY=t,this.maxX=n,this.maxY=r}addFrame(e,t,n,r,i){i||=this.matrix;let a=i.a,o=i.b,s=i.c,c=i.d,l=i.tx,u=i.ty,d=this.minX,f=this.minY,p=this.maxX,m=this.maxY,h=a*e+s*t+l,g=o*e+c*t+u;h<d&&(d=h),g<f&&(f=g),h>p&&(p=h),g>m&&(m=g),h=a*n+s*t+l,g=o*n+c*t+u,h<d&&(d=h),g<f&&(f=g),h>p&&(p=h),g>m&&(m=g),h=a*e+s*r+l,g=o*e+c*r+u,h<d&&(d=h),g<f&&(f=g),h>p&&(p=h),g>m&&(m=g),h=a*n+s*r+l,g=o*n+c*r+u,h<d&&(d=h),g<f&&(f=g),h>p&&(p=h),g>m&&(m=g),this.minX=d,this.minY=f,this.maxX=p,this.maxY=m}addRect(e,t){this.addFrame(e.x,e.y,e.x+e.width,e.y+e.height,t)}addBounds(e,t){this.addFrame(e.minX,e.minY,e.maxX,e.maxY,t)}addBoundsMask(e){this.minX=this.minX>e.minX?this.minX:e.minX,this.minY=this.minY>e.minY?this.minY:e.minY,this.maxX=this.maxX<e.maxX?this.maxX:e.maxX,this.maxY=this.maxY<e.maxY?this.maxY:e.maxY}applyMatrix(e){let t=this.minX,n=this.minY,r=this.maxX,i=this.maxY,{a,b:o,c:s,d:c,tx:l,ty:u}=e,d=a*t+s*n+l,f=o*t+c*n+u;this.minX=d,this.minY=f,this.maxX=d,this.maxY=f,d=a*r+s*n+l,f=o*r+c*n+u,this.minX=d<this.minX?d:this.minX,this.minY=f<this.minY?f:this.minY,this.maxX=d>this.maxX?d:this.maxX,this.maxY=f>this.maxY?f:this.maxY,d=a*t+s*i+l,f=o*t+c*i+u,this.minX=d<this.minX?d:this.minX,this.minY=f<this.minY?f:this.minY,this.maxX=d>this.maxX?d:this.maxX,this.maxY=f>this.maxY?f:this.maxY,d=a*r+s*i+l,f=o*r+c*i+u,this.minX=d<this.minX?d:this.minX,this.minY=f<this.minY?f:this.minY,this.maxX=d>this.maxX?d:this.maxX,this.maxY=f>this.maxY?f:this.maxY}fit(e){return this.minX<e.left&&(this.minX=e.left),this.maxX>e.right&&(this.maxX=e.right),this.minY<e.top&&(this.minY=e.top),this.maxY>e.bottom&&(this.maxY=e.bottom),this}fitBounds(e,t,n,r){return this.minX<e&&(this.minX=e),this.maxX>t&&(this.maxX=t),this.minY<n&&(this.minY=n),this.maxY>r&&(this.maxY=r),this}pad(e,t=e){return this.minX-=e,this.maxX+=e,this.minY-=t,this.maxY+=t,this}ceil(){return this.minX=Math.floor(this.minX),this.minY=Math.floor(this.minY),this.maxX=Math.ceil(this.maxX),this.maxY=Math.ceil(this.maxY),this}clone(){return new e(this.minX,this.minY,this.maxX,this.maxY)}scale(e,t=e){return this.minX*=e,this.minY*=t,this.maxX*=e,this.maxY*=t,this}get x(){return this.minX}set x(e){let t=this.maxX-this.minX;this.minX=e,this.maxX=e+t}get y(){return this.minY}set y(e){let t=this.maxY-this.minY;this.minY=e,this.maxY=e+t}get width(){return this.maxX-this.minX}set width(e){this.maxX=this.minX+e}get height(){return this.maxY-this.minY}set height(e){this.maxY=this.minY+e}get left(){return this.minX}get right(){return this.maxX}get top(){return this.minY}get bottom(){return this.maxY}get isPositive(){return this.maxX-this.minX>0&&this.maxY-this.minY>0}get isValid(){return this.minX+this.minY!==1/0}addVertexData(e,t,n,r){let i=this.minX,a=this.minY,o=this.maxX,s=this.maxY;r||=this.matrix;let c=r.a,l=r.b,u=r.c,d=r.d,f=r.tx,p=r.ty;for(let r=t;r<n;r+=2){let t=e[r],n=e[r+1],m=c*t+u*n+f,h=l*t+d*n+p;i=m<i?m:i,a=h<a?h:a,o=m>o?m:o,s=h>s?h:s}this.minX=i,this.minY=a,this.maxX=o,this.maxY=s}containsPoint(e,t){return this.minX<=e&&this.minY<=t&&this.maxX>=e&&this.maxY>=t}toString(){return`[pixi.js:Bounds minX=${this.minX} minY=${this.minY} maxX=${this.maxX} maxY=${this.maxY} width=${this.width} height=${this.height}]`}copyFrom(e){return this.minX=e.minX,this.minY=e.minY,this.maxX=e.maxX,this.maxY=e.maxY,this}},gn=nn.getPool(j),_n=nn.getPool(hn),vn=new j,yn={getFastGlobalBounds(e,t){t||=new hn,t.clear(),this._getGlobalBoundsRecursive(!!e,t,this.parentRenderLayer),t.isValid||t.set(0,0,0,0);let n=this.renderGroup||this.parentRenderGroup;return t.applyMatrix(n.worldTransform),t},_getGlobalBoundsRecursive(e,t,n){let r=t;if(e&&this.parentRenderLayer&&this.parentRenderLayer!==n||this.localDisplayStatus!==7||!this.measurable)return;let i=!!this.effects.length;if((this.renderGroup||i)&&(r=_n.get().clear()),this.boundsArea)t.addRect(this.boundsArea,this.worldTransform);else{if(this.renderPipeId){let e=this.bounds;r.addFrame(e.minX,e.minY,e.maxX,e.maxY,this.groupTransform)}let t=this.children;for(let i=0;i<t.length;i++)t[i]._getGlobalBoundsRecursive(e,r,n)}if(i){let e=!1,n=this.renderGroup||this.parentRenderGroup;for(let t=0;t<this.effects.length;t++)this.effects[t].addBounds&&(e||(e=!0,r.applyMatrix(n.worldTransform)),this.effects[t].addBounds(r,!0));e&&r.applyMatrix(n.worldTransform.copyTo(vn).invert()),t.addBounds(r),_n.return(r)}else this.renderGroup&&(t.addBounds(r,this.relativeGroupTransform),_n.return(r))}};function bn(e,t,n){n.clear();let r,i;return e.parent?t?r=e.parent.worldTransform:(i=gn.get().identity(),r=Sn(e,i)):r=j.IDENTITY,xn(e,n,r,t),i&&gn.return(i),n.isValid||n.set(0,0,0,0),n}function xn(e,t,n,r){if(!e.visible||!e.measurable)return;let i;r?i=e.worldTransform:(e.updateLocalTransform(),i=gn.get(),i.appendFrom(e.localTransform,n));let a=t,o=!!e.effects.length;if(o&&(t=_n.get().clear()),e.boundsArea)t.addRect(e.boundsArea,i);else{let n=e.bounds;n&&!n.isEmpty()&&(t.matrix=i,t.addBounds(n));for(let n=0;n<e.children.length;n++)xn(e.children[n],t,i,r)}if(o){for(let n=0;n<e.effects.length;n++)e.effects[n].addBounds?.(t);a.addBounds(t,j.IDENTITY),_n.return(t)}r||gn.return(i)}function Sn(e,t){let n=e.parent;return n&&(Sn(n,t),n.updateLocalTransform(),t.append(n.localTransform)),t}function Cn(e,t){if(e===0xffffff||!t)return t;if(t===0xffffff||!e)return e;let n=e>>16&255,r=e>>8&255,i=e&255,a=t>>16&255,o=t>>8&255,s=t&255,c=n*a/255|0,l=r*o/255|0,u=i*s/255|0;return(c<<16)+(l<<8)+u}var wn=0xffffff;function Tn(e,t){return e===wn?t:t===wn?e:Cn(e,t)}function En(e){return((e&255)<<16)+(e&65280)+(e>>16&255)}var Dn={getGlobalAlpha(e){if(e)return this.renderGroup?this.renderGroup.worldAlpha:this.parentRenderGroup?this.parentRenderGroup.worldAlpha*this.alpha:this.alpha;let t=this.alpha,n=this.parent;for(;n;)t*=n.alpha,n=n.parent;return t},getGlobalTransform(e=new j,t){if(t)return e.copyFrom(this.worldTransform);this.updateLocalTransform();let n=Sn(this,gn.get().identity());return e.appendFrom(this.localTransform,n),gn.return(n),e},getGlobalTint(e){if(e)return this.renderGroup?En(this.renderGroup.worldColor):this.parentRenderGroup?En(Tn(this.localColor,this.parentRenderGroup.worldColor)):this.tint;let t=this.localColor,n=this.parent;for(;n;)t=Tn(t,n.localColor),n=n.parent;return En(t)}};function On(e,t,n){return t.clear(),n||=j.IDENTITY,kn(e,t,n,e,!0),t.isValid||t.set(0,0,0,0),t}function kn(e,t,n,r,i){let a;if(i)a=gn.get(),a=n.copyTo(a);else{if(!e.visible||!e.measurable)return;e.updateLocalTransform();let t=e.localTransform;a=gn.get(),a.appendFrom(t,n)}let o=t,s=!!e.effects.length;if(s&&(t=_n.get().clear()),e.boundsArea)t.addRect(e.boundsArea,a);else{e.renderPipeId&&(t.matrix=a,t.addBounds(e.bounds));let n=e.children;for(let e=0;e<n.length;e++)kn(n[e],t,a,r,!1)}if(s){for(let n=0;n<e.effects.length;n++)e.effects[n].addLocalBounds?.(t,r);o.addBounds(t,j.IDENTITY),_n.return(t)}gn.return(a)}function An(e,t){let n=e.children;for(let e=0;e<n.length;e++){let r=n[e],i=r.uid,a=(r._didViewChangeTick&65535)<<16|r._didContainerChangeTick&65535,o=t.index;(t.data[o]!==i||t.data[o+1]!==a)&&(t.data[t.index]=i,t.data[t.index+1]=a,t.didChange=!0),t.index=o+2,r.children.length&&An(r,t)}return t.didChange}var jn=new j,Mn={_localBoundsCacheId:-1,_localBoundsCacheData:null,_setWidth(e,t){let n=Math.sign(this.scale.x)||1;t===0?this.scale.x=n:this.scale.x=e/t*n},_setHeight(e,t){let n=Math.sign(this.scale.y)||1;t===0?this.scale.y=n:this.scale.y=e/t*n},getLocalBounds(){this._localBoundsCacheData||={data:[],index:1,didChange:!1,localBounds:new hn};let e=this._localBoundsCacheData;return e.index=1,e.didChange=!1,e.data[0]!==this._didViewChangeTick&&(e.didChange=!0,e.data[0]=this._didViewChangeTick),An(this,e),e.didChange&&On(this,e.localBounds,jn),e.localBounds},getBounds(e,t){return bn(this,e,t||new hn)}},Nn={_onRender:null,set onRender(e){let t=this.renderGroup||this.parentRenderGroup;e?(this._onRender||t?.addOnRender(this),this._onRender=e):(this._onRender&&t?.removeOnRender(this),this._onRender=null)},get onRender(){return this._onRender}},Pn={_zIndex:0,sortDirty:!1,sortableChildren:!1,get zIndex(){return this._zIndex},set zIndex(e){this._zIndex!==e&&(this._zIndex=e,this.depthOfChildModified())},depthOfChildModified(){this.parent&&(this.parent.sortableChildren=!0,this.parent.sortDirty=!0),this.parentRenderGroup&&(this.parentRenderGroup.structureDidChange=!0)},sortChildren(){this.sortDirty&&(this.sortDirty=!1,this.children.sort(Fn))}};function Fn(e,t){return e._zIndex-t._zIndex}var In={getGlobalPosition(e=new Yt,t=!1){return this.parent?this.parent.toGlobal(this._position,e,t):(e.x=this._position.x,e.y=this._position.y),e},toGlobal(e,t,n=!1){let r=this.getGlobalTransform(gn.get(),n);return t=r.apply(e,t),gn.return(r),t},toLocal(e,t,n,r){t&&(e=t.toGlobal(e,n,r));let i=this.getGlobalTransform(gn.get(),r);return n=i.applyInverse(e,n),gn.return(i),n}},Ln=class{constructor(){this.uid=_(`instructionSet`),this.instructions=[],this.instructionSize=0,this.renderables=[],this.gcTick=0}reset(){this.instructionSize=0}destroy(){if(this.renderPipes)for(let e in this.renderPipes)this.renderPipes[e].destroyInstructionSet?.(this);this.instructions.length=0,this.renderables.length=0,this.renderPipes=null,this.gcTick=0}add(e){this.instructions[this.instructionSize++]=e}log(){this.instructions.length=this.instructionSize,console.table(this.instructions,[`type`,`action`])}},Rn=[1,1,0,-1,-1,-1,0,1,1,1,0,-1,-1,-1,0,1],zn=[0,1,1,1,0,-1,-1,-1,0,1,1,1,0,-1,-1,-1],Bn=[0,-1,-1,-1,0,1,1,1,0,1,1,1,0,-1,-1,-1],Vn=[1,1,0,-1,-1,-1,0,1,-1,-1,0,1,1,1,0,-1],Hn=[],Un=[],Wn=Math.sign;function Gn(){for(let e=0;e<16;e++){let t=[];Hn.push(t);for(let n=0;n<16;n++){let r=Wn(Rn[e]*Rn[n]+Bn[e]*zn[n]),i=Wn(zn[e]*Rn[n]+Vn[e]*zn[n]),a=Wn(Rn[e]*Bn[n]+Bn[e]*Vn[n]),o=Wn(zn[e]*Bn[n]+Vn[e]*Vn[n]);for(let e=0;e<16;e++)if(Rn[e]===r&&zn[e]===i&&Bn[e]===a&&Vn[e]===o){t.push(e);break}}}for(let e=0;e<16;e++){let t=new j;t.set(Rn[e],zn[e],Bn[e],Vn[e],0,0),Un.push(t)}}Gn();var M={E:0,SE:1,S:2,SW:3,W:4,NW:5,N:6,NE:7,MIRROR_VERTICAL:8,MAIN_DIAGONAL:10,MIRROR_HORIZONTAL:12,REVERSE_DIAGONAL:14,uX:e=>Rn[e],uY:e=>zn[e],vX:e=>Bn[e],vY:e=>Vn[e],inv:e=>e&8?e&15:-e&7,add:(e,t)=>Hn[e][t],sub:(e,t)=>Hn[e][M.inv(t)],rotate180:e=>e^4,isVertical:e=>(e&3)==2,byDirection:(e,t)=>Math.abs(e)*2<=Math.abs(t)?t>=0?M.S:M.N:Math.abs(t)*2<=Math.abs(e)?e>0?M.E:M.W:t>0?e>0?M.SE:M.SW:e>0?M.NE:M.NW,matrixAppendRotationInv:(e,t,n=0,r=0,i=0,a=0)=>{let o=Un[M.inv(t)],s=o.a,c=o.b,l=o.c,u=o.d,d=n-Math.min(0,s*i,l*a,s*i+l*a),f=r-Math.min(0,c*i,u*a,c*i+u*a),p=e.a,m=e.b,h=e.c,g=e.d;e.a=s*p+c*h,e.b=s*m+c*g,e.c=l*p+u*h,e.d=l*m+u*g,e.tx=d*p+f*h+e.tx,e.ty=d*m+f*g+e.ty},transformRectCoords:(e,t,n,r)=>{let{x:i,y:a,width:o,height:s}=e,{x:c,y:l,width:u,height:d}=t;return n===M.E?(r.set(i+c,a+l,o,s),r):n===M.S?r.set(u-a-s+c,i+l,s,o):n===M.W?r.set(u-i-o+c,d-a-s+l,o,s):n===M.N?r.set(a+c,d-i-o+l,s,o):r.set(i+c,a+l,o,s)}},Kn=()=>{};function qn(e){return e.endsWith(`int`)}var Jn=class extends De{constructor(e){let t=e.depth??e.arrayLayerCount??1,n=e.resource||new Float32Array(e.width*e.height*t*4),r=e.format;r||=n instanceof Float32Array?`rgba32float`:n instanceof Int32Array||n instanceof Uint32Array?`rgba32uint`:n instanceof Int16Array||n instanceof Uint16Array?`rgba16uint`:(n instanceof Int8Array,`bgra8unorm`);let i=qn(r)||t>1;super({...i&&{alphaMode:`no-premultiply-alpha`},...e,resource:n,format:r}),this.uploadMethodId=`buffer`,this._updateStart=0,this._updateEnd=1/0}update(e=0,t=1/0){if((e>0||t<1/0)&&this.depthOrArrayLayers>1)throw Error(`[BufferImageSource] a 3D texture or 2D array uploads whole: call update() with no range.`);this._updateStart=e,this._updateEnd=t,super.update(),this._updateStart=0,this._updateEnd=1/0}static test(e){return e instanceof Int8Array||e instanceof Uint8Array||e instanceof Uint8ClampedArray||e instanceof Int16Array||e instanceof Uint16Array||e instanceof Int32Array||e instanceof Uint32Array||e instanceof Float32Array}};Jn.extension=l.TextureSource;var Yn=new j,Xn=class{constructor(e,t){this.mapCoord=new j,this.uClampFrame=new Float32Array(4),this.uClampOffset=new Float32Array(2),this._updateID=0,this.clampOffset=0,this.clampMargin=t===void 0?e.width<10?0:.5:t,this.isSimple=!1,this.texture=e}get texture(){return this._texture}set texture(e){this._texture!==e&&(this._texture?.removeListener(`update`,this.update,this),this._texture=e,this._texture.addListener(`update`,this.update,this)),this.update()}destroy(){this._texture?.removeListener(`update`,this.update,this),this._texture=null}multiplyUvs(e,t){t===void 0&&(t=e);let n=this.mapCoord;for(let r=0;r<e.length;r+=2){let i=e[r],a=e[r+1];t[r]=i*n.a+a*n.c+n.tx,t[r+1]=i*n.b+a*n.d+n.ty}return t}update(){let e=this._texture;this._updateID++;let t=e.uvs;this.mapCoord.set(t.x1-t.x0,t.y1-t.y0,t.x3-t.x0,t.y3-t.y0,t.x0,t.y0);let n=e.orig,r=e.trim;r&&(Yn.set(n.width/r.width,0,0,n.height/r.height,-r.x/r.width,-r.y/r.height),this.mapCoord.append(Yn));let i=e.source,a=this.uClampFrame,o=this.clampMargin/i._resolution,s=this.clampOffset/i._resolution;return a[0]=(e.frame.x+o+s)/i.width,a[1]=(e.frame.y+o+s)/i.height,a[2]=(e.frame.x+e.frame.width-o+s)/i.width,a[3]=(e.frame.y+e.frame.height-o+s)/i.height,this.uClampOffset[0]=this.clampOffset/i.pixelWidth,this.uClampOffset[1]=this.clampOffset/i.pixelHeight,this.isSimple=e.frame.width===i.width&&e.frame.height===i.height&&e.rotate===0,!0}},N=class extends h{constructor({source:e,label:t,frame:n,orig:r,trim:i,defaultAnchor:a,defaultBorders:o,rotate:s,dynamic:c}={}){if(super(),this.uid=_(`texture`),this.uvs={x0:0,y0:0,x1:0,y1:0,x2:0,y2:0,x3:0,y3:0},this.frame=new pn,this.noFrame=!1,this.dynamic=!1,this.isTexture=!0,this.label=t,this.source=e?.source??new De,this.noFrame=!n,n)this.frame.copyFrom(n);else{let{width:e,height:t}=this._source;this.frame.width=e,this.frame.height=t}this.orig=r||this.frame,this.trim=i,this.rotate=s??0,this.defaultAnchor=a,this.defaultBorders=o,this.destroyed=!1,this.dynamic=c||!1,this.updateUvs()}set source(e){this._source&&this._source.off(`resize`,this.update,this),this._source=e,e.on(`resize`,this.update,this),this.emit(`update`,this)}get source(){return this._source}get textureMatrix(){return this._textureMatrix||=new Xn(this),this._textureMatrix}get width(){return this.orig.width}get height(){return this.orig.height}updateUvs(){let{uvs:e,frame:t}=this,{width:n,height:r}=this._source,i=t.x/n,a=t.y/r,o=t.width/n,s=t.height/r,c=this.rotate;if(c){let t=o/2,n=s/2,r=i+t,l=a+n;c=M.add(c,M.NW),e.x0=r+t*M.uX(c),e.y0=l+n*M.uY(c),c=M.add(c,2),e.x1=r+t*M.uX(c),e.y1=l+n*M.uY(c),c=M.add(c,2),e.x2=r+t*M.uX(c),e.y2=l+n*M.uY(c),c=M.add(c,2),e.x3=r+t*M.uX(c),e.y3=l+n*M.uY(c)}else e.x0=i,e.y0=a,e.x1=i+o,e.y1=a,e.x2=i+o,e.y2=a+s,e.x3=i,e.y3=a+s}destroy(e=!1){this._source&&(this._source.off(`resize`,this.update,this),e&&(this._source.destroy(),this._source=null)),this._textureMatrix=null,this.destroyed=!0,this.emit(`destroy`,this),this.removeAllListeners()}update(){this.noFrame&&(this.frame.width=this._source.width,this.frame.height=this._source.height),this.updateUvs(),this.emit(`update`,this)}get baseTexture(){return A(_e,`Texture.baseTexture is now Texture.source`),this._source}};N.EMPTY=new N({label:`EMPTY`,source:new De({label:`EMPTY`})}),N.EMPTY.destroy=Kn,N.WHITE=new N({source:new Jn({resource:new Uint8Array([255,255,255,255]),width:1,height:1,alphaMode:`premultiply-alpha-on-upload`,label:`WHITE`}),label:`WHITE`}),N.WHITE.destroy=Kn;var Zn=class{constructor(){this._screenSizes=new Map,this._widths=[],this._heights=[],this._logicalWidths=[],this._logicalHeights=[]}get size(){return this._screenSizes.size}set(e,t,n,r=1){let i=this._screenSizes.get(e);return i&&i.pixelWidth===t&&i.pixelHeight===n&&i.resolution===r?!1:(this._screenSizes.set(e,{pixelWidth:t,pixelHeight:n,resolution:r}),this._update(),!0)}remove(e){return this._screenSizes.delete(e)?(this._update(),!0):!1}getFittingWidth(e,t=1){return this._getFittingAxis(e,t,this._widths,this._logicalWidths)}getFittingHeight(e,t=1){return this._getFittingAxis(e,t,this._heights,this._logicalHeights)}hasWidth(e){return this._widths.includes(e)}hasHeight(e){return this._heights.includes(e)}_getFittingAxis(e,t,n,r){let i;for(let t=0;t<n.length;t++)if(n[t]>=e){i=n[t];break}for(let n=0;n<r.length;n++){let a=Math.ceil(r[n]*t-1e-6);if(a>=e)return i===void 0?a:Math.min(i,a)}return i}_update(){let e=[...this._screenSizes.values()];this._widths=Qn(e.map(e=>e.pixelWidth)),this._heights=Qn(e.map(e=>e.pixelHeight)),this._logicalWidths=Qn(e.map(e=>e.pixelWidth/e.resolution)),this._logicalHeights=Qn(e.map(e=>e.pixelHeight/e.resolution))}};function Qn(e){return e.filter((t,n)=>e.indexOf(t)===n).sort((e,t)=>e-t)}var $n=0,er=32767,tr=4294967296,nr=8589934592,rr=Object.create(null),ir=0;function ar(e){let t=rr[e];return t===void 0?rr[e]=ir++:t}function or(e,t,n,r,i,a){return(e<<17)+(t<<2)+(!!r<<1)+ +!!n+ +(a===`nearest`)*tr+ar(i)*nr}var sr=new class extends h{constructor(e){super(),this._buckets=new Map,this._poolKey=Object.create(null),this._poolStyle=Object.create(null),this._screens=new Zn,this._enableFullScreen=!1,this.textureOptions=e||{}}get textureStyle(){return A(ye,`TexturePool.textureStyle is no longer used, pooled textures carry their own style. Pass scaleMode in the request instead.`),this._textureStyle||=new Te(this.textureOptions),this._textureStyle}set textureStyle(e){A(ye,`TexturePool.textureStyle is no longer used, pooled textures carry their own style. Pass scaleMode in the request instead.`),this._textureStyle=e}get enableFullScreen(){return A(ye,`TexturePool.enableFullScreen is no longer used, the pool sizes textures to the screens registered with setScreenSize.`),this._enableFullScreen}set enableFullScreen(e){A(ye,`TexturePool.enableFullScreen is no longer used, the pool sizes textures to the screens registered with setScreenSize.`),this._enableFullScreen=e}createTexture(...e){let t=e[0];typeof t==`number`&&(A(ye,`TexturePool.createTexture params are now an options object. See params: { width, height, antialias, autoGenerateMipmaps }`),t={width:t,height:e[1],antialias:e[2]??!1,autoGenerateMipmaps:e[3]??!1});let n=t.format??this.textureOptions.format??De.defaultOptions.format,r=t.scaleMode??this.textureOptions.scaleMode??Te.defaultOptions.scaleMode;return new N({source:new De({...this.textureOptions,width:t.width,height:t.height,resolution:1,antialias:t.antialias??!1,autoGarbageCollect:!1,autoGenerateMipmaps:t.autoGenerateMipmaps??!1,format:n,scaleMode:r}),label:`texturePool_${$n++}`})}getOptimalTexture(...e){let t=e[0];typeof t==`number`&&(A(ye,`TexturePool.getOptimalTexture params are now an options object. See params: { width, height, resolution, antialias, autoGenerateMipmaps }`),t={width:t,height:e[1],resolution:e[2]??1,antialias:e[3]??!1,autoGenerateMipmaps:e[4]??!1});let{width:n,height:r}=this.getOptimalSize(t.width,t.height,t.resolution??1);return this._getTexture(n,r,t)}getAlignedTexture(e,t,n){let r=e.source,i=t/r._resolution;return this._getTexture(Math.ceil(r.pixelWidth*i-1e-6),Math.ceil(r.pixelHeight*i-1e-6),{width:e.frame.width,height:e.frame.height,resolution:t,format:n})}_getTexture(e,t,n){let r=n.width,i=n.height,a=n.resolution??1,o=n.antialias??!1,s=n.autoGenerateMipmaps??!1,c=n.format??this.textureOptions.format??De.defaultOptions.format,l=n.scaleMode??this.textureOptions.scaleMode??Te.defaultOptions.scaleMode;(e>er||t>er)&&k(`TexturePool: ${e}x${t} is larger than the ${er}px pool key limit, textures of this size may be pooled together`);let u=or(e,t,o,s,c,l),d=this._buckets.get(u);d||(d=[],this._buckets.set(u,d));let f=d.pop();return f||(f=this.createTexture({width:e,height:t,antialias:o,autoGenerateMipmaps:s,format:c,scaleMode:l}),this._poolStyle[f.uid]=f.source.style),f.source._resolution=a,f.source.width=e/a,f.source.height=t/a,f.source.pixelWidth=e,f.source.pixelHeight=t,f.frame.x=0,f.frame.y=0,f.frame.width=r,f.frame.height=i,f.updateUvs(),this._poolKey[f.uid]=u,f}getOptimalSize(e,t,n=1){let r=Math.ceil(e*n-1e-6),i=Math.ceil(t*n-1e-6),a=pe(r),o=this._screens.getFittingWidth(r,n),s=pe(i),c=this._screens.getFittingHeight(i,n);return{width:o===void 0?a:Math.min(o,a),height:c===void 0?s:Math.min(c,s)}}getSameSizeTexture(e,t=!1){let n=e.source;return this.getOptimalTexture({width:e.width,height:e.height,resolution:n._resolution,antialias:t})}returnTexture(e,t=!1){let n=e.uid,r=this._poolKey[n];if(r===void 0){k(`TexturePool: returnTexture was passed a texture that did not come from this pool, ignoring it`);return}let i=this._poolStyle[n];t&&e.source.style!==i&&(e.source.style=i);let a=this._buckets.get(r);a?a.push(e):this._dropTextures([e],!0)}setScreenSize(e,t,n,r=1){this._screens.set(e,t,n,r)&&this._pruneScreenTextures()}removeScreen(e){this._screens.remove(e)&&this._pruneScreenTextures()}_pruneScreenTextures(){for(let[e,t]of this._buckets){let n=e>>>0,r=n>>>17,i=n>>>2&32767;(!me(r)&&!this._screens.hasWidth(r)||!me(i)&&!this._screens.hasHeight(i))&&(this._dropTextures(t,!0),this._buckets.delete(e))}}_dropTextures(e,t){t&&e.length>0&&this.emit(`evict`);for(let n=0;n<e.length;n++){let r=e[n];delete this._poolKey[r.uid],delete this._poolStyle[r.uid],t&&r.destroy(!0)}}clear(e){for(let t of this._buckets.values())this._dropTextures(t,e!==!1);this._buckets.clear()}};en.register(sr);var cr=class{constructor(){this.renderPipeId=`renderGroup`,this.root=null,this.canBundle=!1,this.renderGroupParent=null,this.renderGroupChildren=[],this.worldTransform=new j,this.worldColorAlpha=0xffffffff,this.worldColor=0xffffff,this.worldAlpha=1,this.childrenToUpdate=Object.create(null),this.updateTick=0,this.gcTick=0,this.childrenRenderablesToUpdate={list:[],index:0},this.structureDidChange=!0,this.instructionSet=new Ln,this._onRenderContainers=[],this.textureNeedsUpdate=!0,this.isCachedAsTexture=!1,this._matrixDirty=7}init(e){this.root=e,e._onRender&&this.addOnRender(e),e.didChange=!0;let t=e.children;for(let e=0;e<t.length;e++){let n=t[e];n._updateFlags=15,this.addChild(n)}}enableCacheAsTexture(e={}){this.textureOptions=e,this.isCachedAsTexture=!0,this.textureNeedsUpdate=!0}disableCacheAsTexture(){this.isCachedAsTexture=!1,this.texture&&=(sr.returnTexture(this.texture),null)}updateCacheTexture(){this.textureNeedsUpdate=!0;let e=this._parentCacheAsTextureRenderGroup;e&&!e.textureNeedsUpdate&&e.updateCacheTexture()}reset(){this.renderGroupChildren.length=0;for(let e in this.childrenToUpdate){let t=this.childrenToUpdate[e];t.list.fill(null),t.index=0}this.childrenRenderablesToUpdate.index=0,this.childrenRenderablesToUpdate.list.fill(null),this.root=null,this.updateTick=0,this.structureDidChange=!0,this._onRenderContainers.length=0,this.renderGroupParent=null,this.disableCacheAsTexture()}get localTransform(){return this.root.localTransform}addRenderGroupChild(e){e.renderGroupParent&&e.renderGroupParent._removeRenderGroupChild(e),e.renderGroupParent=this,this.renderGroupChildren.push(e)}_removeRenderGroupChild(e){let t=this.renderGroupChildren.indexOf(e);t>-1&&this.renderGroupChildren.splice(t,1),e.renderGroupParent=null}addChild(e){if(this.structureDidChange=!0,e.parentRenderGroup=this,e.updateTick=-1,e.relativeRenderGroupDepth=e.parent===this.root?1:e.parent.relativeRenderGroupDepth+1,e.didChange=!0,this.onChildUpdate(e),e.renderGroup){this.addRenderGroupChild(e.renderGroup);return}e._onRender&&this.addOnRender(e);let t=e.children;for(let e=0;e<t.length;e++)this.addChild(t[e])}removeChild(e){if(this.structureDidChange=!0,e._onRender&&(e.renderGroup||this.removeOnRender(e)),e.parentRenderGroup=null,e.renderGroup){this._removeRenderGroupChild(e.renderGroup);return}let t=e.children;for(let e=0;e<t.length;e++)this.removeChild(t[e])}removeChildren(e){for(let t=0;t<e.length;t++)this.removeChild(e[t])}onChildUpdate(e){let t=this.childrenToUpdate[e.relativeRenderGroupDepth];t||=this.childrenToUpdate[e.relativeRenderGroupDepth]={index:0,list:[]},t.list[t.index++]=e}updateRenderable(e){e.globalDisplayStatus<7||(this.instructionSet.renderPipes[e.renderPipeId].updateRenderable(e),e.didViewUpdate=!1)}onChildViewUpdate(e){this.childrenRenderablesToUpdate.list[this.childrenRenderablesToUpdate.index++]=e}get isRenderable(){return this.root.localDisplayStatus===7&&this.worldAlpha>0}addOnRender(e){this._onRenderContainers.indexOf(e)===-1&&this._onRenderContainers.push(e)}removeOnRender(e){let t=this._onRenderContainers.indexOf(e);t!==-1&&this._onRenderContainers.splice(t,1)}runOnRender(e){for(let t=0;t<this._onRenderContainers.length;t++)this._onRenderContainers[t]._onRender(e)}destroy(){this.disableCacheAsTexture(),this.renderGroupParent=null,this.root=null,this.childrenRenderablesToUpdate=null,this.childrenToUpdate=null,this.renderGroupChildren=null,this._onRenderContainers=null,this.instructionSet?.destroy(),this.instructionSet=null}getChildren(e=[]){let t=this.root.children;for(let n=0;n<t.length;n++)this._getChildren(t[n],e);return e}_getChildren(e,t=[]){if(t.push(e),e.renderGroup)return t;let n=e.children;for(let e=0;e<n.length;e++)this._getChildren(n[e],t);return t}invalidateMatrices(){this._matrixDirty=7}get inverseWorldTransform(){return this._matrixDirty&1?(this._matrixDirty&=-2,this._inverseWorldTransform||=new j,this._inverseWorldTransform.copyFrom(this.worldTransform).invert()):this._inverseWorldTransform}get textureOffsetInverseTransform(){return this._matrixDirty&2?(this._matrixDirty&=-3,this._textureOffsetInverseTransform||=new j,this._textureOffsetInverseTransform.copyFrom(this.inverseWorldTransform).translate(-this._textureBounds.x,-this._textureBounds.y)):this._textureOffsetInverseTransform}get inverseParentTextureTransform(){if(!(this._matrixDirty&4))return this._inverseParentTextureTransform;this._matrixDirty&=-5;let e=this._parentCacheAsTextureRenderGroup;return e?(this._inverseParentTextureTransform||=new j,this._inverseParentTextureTransform.copyFrom(this.worldTransform).prepend(e.inverseWorldTransform).translate(-e._textureBounds.x,-e._textureBounds.y)):this.worldTransform}get cacheToLocalTransform(){return this.isCachedAsTexture?this.textureOffsetInverseTransform:this._parentCacheAsTextureRenderGroup?this._parentCacheAsTextureRenderGroup.textureOffsetInverseTransform:null}};function lr(e,t,n={}){for(let r in t)!n[r]&&t[r]!==void 0&&(e[r]=t[r])}var ur=new $t(null),dr=new $t(null),fr=new $t(null,1,1),pr=new $t(null),mr=class e extends h{constructor(e={}){super(),this.uid=_(`renderable`),this._updateFlags=15,this.renderGroup=null,this.parentRenderGroup=null,this.parentRenderGroupIndex=0,this.didChange=!1,this.didViewUpdate=!1,this.relativeRenderGroupDepth=0,this.children=[],this.parent=null,this.includeInBuild=!0,this.measurable=!0,this.isSimple=!0,this.parentRenderLayer=null,this.updateTick=-1,this.localTransform=new j,this.relativeGroupTransform=new j,this.groupTransform=this.relativeGroupTransform,this.destroyed=!1,this._position=new $t(this,0,0),this._scale=fr,this._pivot=dr,this._origin=pr,this._skew=ur,this._cx=1,this._sx=0,this._cy=0,this._sy=1,this._rotation=0,this.localColor=0xffffff,this.localAlpha=1,this.groupAlpha=1,this.groupColor=0xffffff,this.groupColorAlpha=0xffffffff,this.localBlendMode=`inherit`,this.groupBlendMode=`normal`,this.localDisplayStatus=7,this.globalDisplayStatus=7,this._didContainerChangeTick=0,this._didViewChangeTick=0,this._didLocalTransformChangeId=-1,this.effects=[],lr(this,e,{children:!0,parent:!0,effects:!0}),e.children?.forEach(e=>this.addChild(e)),e.parent?.addChild(this)}static mixin(t){A(`8.8.0`,`Container.mixin is deprecated, please use extensions.mixin instead.`),f.mixin(e,t)}set _didChangeId(e){this._didViewChangeTick=e>>12&4095,this._didContainerChangeTick=e&4095}get _didChangeId(){return this._didContainerChangeTick&4095|(this._didViewChangeTick&4095)<<12}addChild(...e){if(this.allowChildren||A(_e,`addChild: Only Containers will be allowed to add children in v8.0.0`),e.length>1){for(let t=0;t<e.length;t++)this.addChild(e[t]);return e[0]}let t=e[0],n=this.renderGroup||this.parentRenderGroup;return t.parent===this?(this.children.splice(this.children.indexOf(t),1),this.children.push(t),n&&(n.structureDidChange=!0),t):(t.parent&&t.parent.removeChild(t),this.children.push(t),this.sortableChildren&&(this.sortDirty=!0),t.parent=this,t.didChange=!0,t._updateFlags=15,n&&n.addChild(t),this.emit(`childAdded`,t,this,this.children.length-1),t.emit(`added`,this),this._didViewChangeTick++,t._zIndex!==0&&t.depthOfChildModified(),t)}removeChild(...e){if(e.length>1){for(let t=0;t<e.length;t++)this.removeChild(e[t]);return e[0]}let t=e[0],n=this.children.indexOf(t);return n>-1&&(this._didViewChangeTick++,this.children.splice(n,1),this.renderGroup?this.renderGroup.removeChild(t):this.parentRenderGroup&&this.parentRenderGroup.removeChild(t),t.parentRenderLayer&&t.parentRenderLayer.detach(t),t.parent=null,this.emit(`childRemoved`,t,this,n),t.emit(`removed`,this)),t}_onUpdate(e){e&&e===this._skew&&this._updateSkew(),this._didContainerChangeTick++,this.didChange||(this.didChange=!0,this.parentRenderGroup&&this.parentRenderGroup.onChildUpdate(this))}set isRenderGroup(e){!!this.renderGroup!==e&&(e?this.enableRenderGroup():this.disableRenderGroup())}get isRenderGroup(){return!!this.renderGroup}enableRenderGroup(){if(this.renderGroup)return;let e=this.parentRenderGroup;e?.removeChild(this),this.renderGroup=nn.get(cr,this),this.groupTransform=j.IDENTITY,e?.addChild(this),this._updateIsSimple()}disableRenderGroup(){if(!this.renderGroup)return;let e=this.parentRenderGroup;e?.removeChild(this),nn.return(this.renderGroup),this.renderGroup=null,this.groupTransform=this.relativeGroupTransform,e?.addChild(this),this._updateIsSimple()}_updateIsSimple(){this.isSimple=!this.renderGroup&&this.effects.length===0}get worldTransform(){return this._worldTransform||=new j,this.renderGroup?this._worldTransform.copyFrom(this.renderGroup.worldTransform):this.parentRenderGroup&&this._worldTransform.appendFrom(this.relativeGroupTransform,this.parentRenderGroup.worldTransform),this._worldTransform}get x(){return this._position.x}set x(e){this._position.x=e}get y(){return this._position.y}set y(e){this._position.y=e}get position(){return this._position}set position(e){this._position.copyFrom(e)}get rotation(){return this._rotation}set rotation(e){this._rotation!==e&&(this._rotation=e,this._onUpdate(this._skew))}get angle(){return this.rotation*qt}set angle(e){this.rotation=e*Jt}get pivot(){return this._pivot===dr&&(this._pivot=new $t(this,0,0)),this._pivot}set pivot(e){this._pivot===dr&&(this._pivot=new $t(this,0,0),this._origin!==pr&&k(`Setting both a pivot and origin on a Container is not recommended. This can lead to unexpected behavior if not handled carefully.`)),typeof e==`number`?this._pivot.set(e):this._pivot.copyFrom(e)}get skew(){return this._skew===ur&&(this._skew=new $t(this,0,0)),this._skew}set skew(e){this._skew===ur&&(this._skew=new $t(this,0,0)),this._skew.copyFrom(e)}get scale(){return this._scale===fr&&(this._scale=new $t(this,1,1)),this._scale}set scale(e){this._scale===fr&&(this._scale=new $t(this,0,0)),typeof e==`string`&&(e=parseFloat(e)),typeof e==`number`?this._scale.set(e):this._scale.copyFrom(e)}get origin(){return this._origin===pr&&(this._origin=new $t(this,0,0)),this._origin}set origin(e){this._origin===pr&&(this._origin=new $t(this,0,0),this._pivot!==dr&&k(`Setting both a pivot and origin on a Container is not recommended. This can lead to unexpected behavior if not handled carefully.`)),typeof e==`number`?this._origin.set(e):this._origin.copyFrom(e)}get width(){return Math.abs(this.scale.x*this.getLocalBounds().width)}set width(e){let t=this.getLocalBounds().width;this._setWidth(e,t)}get height(){return Math.abs(this.scale.y*this.getLocalBounds().height)}set height(e){let t=this.getLocalBounds().height;this._setHeight(e,t)}getSize(e){e||={};let t=this.getLocalBounds();return e.width=Math.abs(this.scale.x*t.width),e.height=Math.abs(this.scale.y*t.height),e}setSize(e,t){let n=this.getLocalBounds();typeof e==`object`?(t=e.height??e.width,e=e.width):t??=e,e!==void 0&&this._setWidth(e,n.width),t!==void 0&&this._setHeight(t,n.height)}_updateSkew(){let e=this._rotation,t=this._skew;this._cx=Math.cos(e+t._y),this._sx=Math.sin(e+t._y),this._cy=-Math.sin(e-t._x),this._sy=Math.cos(e-t._x)}updateTransform(e){return this.position.set(typeof e.x==`number`?e.x:this.position.x,typeof e.y==`number`?e.y:this.position.y),this.scale.set(typeof e.scaleX==`number`?e.scaleX:this.scale.x,typeof e.scaleY==`number`?e.scaleY:this.scale.y),this.rotation=typeof e.rotation==`number`?e.rotation:this.rotation,this.skew.set(typeof e.skewX==`number`?e.skewX:this.skew.x,typeof e.skewY==`number`?e.skewY:this.skew.y),this.pivot.set(typeof e.pivotX==`number`?e.pivotX:this.pivot.x,typeof e.pivotY==`number`?e.pivotY:this.pivot.y),this.origin.set(typeof e.originX==`number`?e.originX:this.origin.x,typeof e.originY==`number`?e.originY:this.origin.y),this}setFromMatrix(e){e.decompose(this)}updateLocalTransform(){let e=this._didContainerChangeTick;if(this._didLocalTransformChangeId===e)return;this._didLocalTransformChangeId=e;let t=this.localTransform,n=this._scale,r=this._pivot,i=this._origin,a=this._position,o=n._x,s=n._y,c=r._x,l=r._y,u=-i._x,d=-i._y;t.a=this._cx*o,t.b=this._sx*o,t.c=this._cy*s,t.d=this._sy*s,t.tx=a._x-(c*t.a+l*t.c)+(u*t.a+d*t.c)-u,t.ty=a._y-(c*t.b+l*t.d)+(u*t.b+d*t.d)-d}set alpha(e){e!==this.localAlpha&&(this.localAlpha=e,this._updateFlags|=1,this._onUpdate())}get alpha(){return this.localAlpha}set tint(e){let t=typeof e==`number`?En(e):Ht.shared.setValue(e??0xffffff).toBgrNumber();t!==this.localColor&&(this.localColor=t,this._updateFlags|=1,this._onUpdate())}get tint(){return En(this.localColor)}set blendMode(e){this.localBlendMode!==e&&(this.parentRenderGroup&&(this.parentRenderGroup.structureDidChange=!0),this._updateFlags|=2,this.localBlendMode=e,this._onUpdate())}get blendMode(){return this.localBlendMode}get visible(){return!!(this.localDisplayStatus&2)}set visible(e){let t=e?2:0;(this.localDisplayStatus&2)!==t&&(this.parentRenderGroup&&(this.parentRenderGroup.structureDidChange=!0),this._updateFlags|=4,this.localDisplayStatus^=2,this._onUpdate(),this.emit(`visibleChanged`,e))}get culled(){return!(this.localDisplayStatus&4)}set culled(e){let t=e?0:4;(this.localDisplayStatus&4)!==t&&(this.parentRenderGroup&&(this.parentRenderGroup.structureDidChange=!0),this._updateFlags|=4,this.localDisplayStatus^=4,this._onUpdate())}get renderable(){return!!(this.localDisplayStatus&1)}set renderable(e){let t=+!!e;(this.localDisplayStatus&1)!==t&&(this._updateFlags|=4,this.localDisplayStatus^=1,this.parentRenderGroup&&(this.parentRenderGroup.structureDidChange=!0),this._onUpdate())}get isRenderable(){return this.localDisplayStatus===7&&this.groupAlpha>0}destroy(e=!1){if(this.destroyed)return;this.destroyed=!0;let t;if(this.children.length&&(t=this.removeChildren(0,this.children.length)),this.removeFromParent(),this.parent=null,this._maskEffect=null,this._filterEffect=null,this.effects=null,this._position=null,this._scale=null,this._pivot=null,this._origin=null,this._skew=null,this.emit(`destroyed`,this),this.removeAllListeners(),(typeof e==`boolean`?e:e?.children)&&t)for(let n=0;n<t.length;++n)t[n].destroy(e);this.renderGroup?.destroy(),this.renderGroup=null}};f.mixin(mr,on,yn,In,Nn,Mn,un,dn,Pn,Gt,rn,Dn,sn);var hr=new Set,gr=!1;function _r(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length;hr.size&&hr.clear();let a=vr(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s=0,c=0,l=0;if(r&&(a=Er(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return br(a,o,s,c,l),o}function vr(e,t,n,r,i){let a=null;if(i===ci(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ai(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ai(i/r|0,e[i],e[i+1],a);return a&&Qr(a,a.next)&&(oi(a),a=a.next),a}function yr(e,t=e){let n=t===e,r=e,i;do i=!1,r!==r.next&&(hr.size===0||!hr.has(r))&&(Qr(r,r.next)||F(r.prev,r,r.next)===0)?((n||r===t)&&(t=r.prev),gr=!0,oi(r),r=r.prev,i=!0):(n||r!==t)&&(r=r.next,i=!n);while(i||r!==t);return t}function br(e,t,n,r,i){i&&Gr(e,n,r,i);let a=e,o=!1;for(;e.prev!==e.next;){let s=e.prev,c=e.next;if(F(s,e,c)<0&&(i?Sr(e,n,r,i):xr(e)))t.push(s.i,e.i,c.i),oi(e),e=c,a=c;else if(e=c,e===a){if(gr=!1,e=yr(e),gr){a=e;continue}if(!o){e=Cr(e,t),a=e,o=!0;continue}wr(e,t,n,r,i);break}}}function xr(e){let t=e.prev,n=e,r=e.next,i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&(i!==m.x||s!==m.y)&&Xr(i,s,a,c,o,l,m.x,m.y)&&F(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Sr(e,t,n,r){let i=e.prev,a=e,o=e.next,s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Jr(p,m,t,n,r),v=Jr(h,g,t,n,r),y=e.prevZ;for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==o&&(s!==y.x||u!==y.y)&&Xr(s,u,c,d,l,f,y.x,y.y)&&F(y.prev,y,y.next)>=0)return!1;y=y.prevZ}let b=e.nextZ;for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==o&&(s!==b.x||u!==b.y)&&Xr(s,u,c,d,l,f,b.x,b.y)&&F(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Cr(e,t){let n=e,r=!1;do{let i=n.prev,a=n.next.next;$r(i,n,n.next,a,!1)&&ni(i,a)&&ni(a,i)&&(t.push(i.i,n.i,a.i),oi(n),oi(n.next),n=e=a,r=!0),n=n.next}while(n!==e);return r?yr(n):n}function wr(e,t,n,r,i){let a=e;do{let e=a.next.next;for(;e!==a.prev;){if(a.i!==e.i&&Zr(a,e)){let o=ii(a,e);a=yr(a,a.next),o=yr(o,o.next),br(a,t,n,r,i),br(o,t,n,r,i);return}e=e.next}a=a.next}while(a!==e)}var Tr=!1;function Er(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=vr(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&hr.add(o),i.push(Yr(o))}i.sort(Dr),Nr(e.length/r,t.length),Pr(n,n),Tr=!0;for(let e=0;e<i.length;e++)n=Or(i[e],n);return Tr=!1,yr(n)}function Dr(e,t){return e.x-t.x||e.y-t.y||(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)}function Or(e,t){let n=Rr(e,t);if(!n)return t;let r=ii(n,e);return Pr(n,r.next.next),yr(r,r.next),yr(n,n.next)}var kr=16,P=new Float64Array,Ar=0,jr=[],Mr=[];function Nr(e,t){let n=Math.ceil((e+2*t)/kr)+t+2;P.length<n*4&&(P=new Float64Array(n*4)),Ar=0}function Pr(e,t){let n=e;do{let e=Ar++;jr[e]=n;let r=n.x,i=n.y,a=n.x,o=n.y,s=0;do{let t=n.next;n.z=e,t.x<r&&(r=t.x),t.x>a&&(a=t.x),t.y<i&&(i=t.y),t.y>o&&(o=t.y),n=t}while(++s<kr&&n!==t);Mr[e]=n;let c=e*4;P[c]=r,P[c+1]=i,P[c+2]=a,P[c+3]=o}while(n!==t)}function Fr(e,t){let n=e.z*4;t.x<P[n]&&(P[n]=t.x),t.y<P[n+1]&&(P[n+1]=t.y),t.x>P[n+2]&&(P[n+2]=t.x),t.y>P[n+3]&&(P[n+3]=t.y)}function Ir(e){let t=Mr[e];for(;t.prev.next!==t;)t=t.next;return Mr[e]=t,t}function Lr(e){let t=jr[e];for(;t.prev.next!==t;)t=t.next;return jr[e]=t,t}function Rr(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Qr(e,n))return n;for(let t=0,s=0;t<Ar;t++,s+=4){if(i<P[s+1]||i>P[s+3]||P[s]>r||P[s+2]<=a)continue;let c=Ir(t);n=Lr(t);do{if(n.prev.next===n){if(Qr(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}}n=n.next}while(n!==c)}if(!o)return null;let s=o.x,c=o.y,l=Math.min(i,c),u=Math.max(i,c),d=1/0;for(let t=0,f=0;t<Ar;t++,f+=4){if(P[f+2]<s||P[f]>r||P[f+3]<l||P[f+1]>u)continue;let p=Ir(t);n=Lr(t);do{if(n.prev.next===n&&r>=n.x&&n.x>=s&&r!==n.x&&Xr(i<c?r:a,i,s,c,i<c?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);(ni(n,e)||n.y===i&&n.next.y===i&&n.next.x>r)&&(t<d||t===d&&(n.x>o.x||n.x===o.x&&zr(o,n)))&&(o=n,d=t)}n=n.next}while(n!==p)}return o}function zr(e,t){return F(e.prev,e,t.prev)<0&&F(t.next,e,e.next)<0}var Br=[],Vr=[],Hr=new Uint32Array,Ur=new Uint32Array,Wr=new Uint32Array(256);function Gr(e,t,n,r){let i=e,a=0;do i.z=Jr(i.x,i.y,t,n,r),Br[a++]=i,i=i.next;while(i!==e);Kr(a);let o=null;for(let e=0;e<a;e++){let t=Br[e];t.prevZ=o,o&&(o.nextZ=t),o=t}o.nextZ=null,Br.fill(null,0,a),Vr.fill(null,0,a)}function Kr(e){if(e<=32)for(let t=1;t<e;t++){let e=Br[t],n=e.z,r=t-1;for(;r>=0&&Br[r].z>n;)Br[r+1]=Br[r],r--;Br[r+1]=e}else{Hr.length<e&&(Hr=new Uint32Array(e),Ur=new Uint32Array(e),Vr=Array(e));for(let t=0;t<e;t++)Hr[t]=Br[t].z;qr(e,Br,Hr,Vr,Ur,0),qr(e,Vr,Ur,Br,Hr,8),qr(e,Br,Hr,Vr,Ur,16),qr(e,Vr,Ur,Br,Hr,24)}}function qr(e,t,n,r,i,a){Wr.fill(0);for(let t=0;t<e;t++)Wr[n[t]>>>a&255]++;let o=0;for(let e=0;e<256;e++){let t=Wr[e];Wr[e]=o,o+=t}for(let o=0;o<e;o++){let e=n[o],s=Wr[e>>>a&255]++;r[s]=t[o],i[s]=e}}function Jr(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Yr(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Xr(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Zr(e,t){let n=Qr(e,t)&&F(e.prev,e,e.next)>0&&F(t.prev,t,t.next)>0;return e.next.i!==t.i&&(n||ni(e,t)&&ni(t,e)&&(F(e.prev,e,t.prev)!==0||F(e,t.prev,t)!==0))&&!ti(e,t)&&(n||ri(e,t))}function F(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Qr(e,t){return e.x===t.x&&e.y===t.y}function $r(e,t,n,r,i=!0){let a=F(e,t,n),o=F(e,t,r),s=F(n,r,e),c=F(n,r,t);return(a>0&&o<0||a<0&&o>0)&&(s>0&&c<0||s<0&&c>0)?!0:i?!!(a===0&&ei(e,n,t)||o===0&&ei(e,r,t)||s===0&&ei(n,e,r)||c===0&&ei(n,t,r)):!1}function ei(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ti(e,t){let n=Math.min(e.x,t.x),r=Math.max(e.x,t.x),i=Math.min(e.y,t.y),a=Math.max(e.y,t.y),o=e;do{let s=o.next;if(o.x>r&&s.x>r||o.x<n&&s.x<n||o.y>a&&s.y>a||o.y<i&&s.y<i)o=s;else{if(o.i!==e.i&&s.i!==e.i&&o.i!==t.i&&s.i!==t.i&&$r(o,s,e,t))return!0;o=s}}while(o!==e);return!1}function ni(e,t){return F(e.prev,e,e.next)<0?F(e,t,e.next)>=0&&F(e,e.prev,t)>=0:F(e,t,e.prev)<0||F(e,e.next,t)<0}function ri(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do{let e=n.next;n.y>a!=e.y>a&&i<(e.x-n.x)*(a-n.y)/(e.y-n.y)+n.x&&(r=!r),n=e}while(n!==e);return r}function ii(e,t){let n=si(e.i,e.x,e.y),r=si(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ai(e,t,n,r){let i=si(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function oi(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ),Tr&&Fr(e.prev,e.next)}function si(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function ci(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var li=_r.default||_r,ui=(e=>(e[e.NONE=0]=`NONE`,e[e.COLOR=16384]=`COLOR`,e[e.STENCIL=1024]=`STENCIL`,e[e.DEPTH=256]=`DEPTH`,e[e.COLOR_DEPTH=16640]=`COLOR_DEPTH`,e[e.COLOR_STENCIL=17408]=`COLOR_STENCIL`,e[e.DEPTH_STENCIL=1280]=`DEPTH_STENCIL`,e[e.ALL=17664]=`ALL`,e))(ui||{}),di=class{constructor(e){this.items=[],this._name=e}emit(e,t,n,r,i,a,o,s){let{name:c,items:l}=this;for(let u=0,d=l.length;u<d;u++)l[u][c](e,t,n,r,i,a,o,s);return this}add(e){return e[this._name]&&(this.remove(e),this.items.push(e)),this}remove(e){let t=this.items.indexOf(e);return t!==-1&&this.items.splice(t,1),this}contains(e){return this.items.indexOf(e)!==-1}removeAll(){return this.items.length=0,this}destroy(){this.removeAll(),this.items=null,this._name=null}get empty(){return this.items.length===0}get name(){return this._name}},fi=[`init`,`destroy`,`contextChange`,`resolutionChange`,`resetState`,`renderEnd`,`renderStart`,`render`,`update`,`postrender`,`prerender`],pi=class e extends h{constructor(e){super(),this.tick=0,this.uid=_(`renderer`),this.runners=Object.create(null),this.renderPipes=Object.create(null),this._initOptions={},this._systemsHash=Object.create(null),this.type=e.type,this.name=e.name,this.config=e;let t=[...fi,...this.config.runners??[]];this._addRunners(...t),this._unsafeEvalCheck()}async init(t={}){let n=t.skipExtensionImports===!0||t.manageImports===!1;await Wt(n),!n&&this.config.loaders&&await Promise.all(this.config.loaders.map(e=>e.value.load())),this._addSystems(this.config.systems),this._addPipes(this.config.renderPipes,this.config.renderPipeAdaptors);for(let e in this._systemsHash)t={...this._systemsHash[e].constructor.defaultOptions,...t};t={...e.defaultOptions,...t},this._roundPixels=+!!t.roundPixels;for(let e=0;e<this.runners.init.items.length;e++)await this.runners.init.items[e].init(t);this._initOptions=t}render(e,t){this.tick++;let n=e;if(n instanceof mr&&(n={container:n},t&&(A(_e,`passing a second argument is deprecated, please use render options instead`),n.target=t.renderTexture)),n.target||(n.target=this.view.renderTarget),n.target===this.view.renderTarget&&(this._lastObjectRendered=n.container,n.clearColor??(n.clearColor=this.background.colorRgba),n.clear??(n.clear=this.background.clearBeforeRender)),n.clearColor){let e=Array.isArray(n.clearColor)&&n.clearColor.length===4;n.clearColor=e?n.clearColor:Ht.shared.setValue(n.clearColor).toArray()}n.transform||(n.container.updateLocalTransform(),n.transform=n.container.localTransform),n.container.visible&&(n.container.enableRenderGroup(),this.runners.prerender.emit(n),this.runners.renderStart.emit(n),this.runners.render.emit(n),this.runners.renderEnd.emit(n),this.runners.postrender.emit(n))}resize(e,t,n){let r=this.view.resolution;this.view.resize(e,t,n),this.emit(`resize`,this.view.screen.width,this.view.screen.height,this.view.resolution),n!==void 0&&n!==r&&this.runners.resolutionChange.emit(n)}clear(e={}){let t=this;e.target||=t.renderTarget.renderTarget,e.clearColor||=this.background.colorRgba,e.clear??=ui.ALL;let{clear:n,clearColor:r,target:i,mipLevel:a,layer:o}=e;Ht.shared.setValue(r??this.background.colorRgba),t.renderTarget.clear(i,n,Ht.shared.toArray(),a??0,o??0)}get resolution(){return this.view.resolution}set resolution(e){this.view.resolution=e,this.runners.resolutionChange.emit(e)}get width(){return this.view.texture.frame.width}get height(){return this.view.texture.frame.height}get canvas(){return this.view.canvas}get lastObjectRendered(){return this._lastObjectRendered}get renderingToScreen(){return this.renderTarget.renderingToScreen}get screen(){return this.view.screen}_addRunners(...e){e.forEach(e=>{this.runners[e]=new di(e)})}_addSystems(e){let t;for(t in e){let n=e[t];this._addSystem(n.value,n.name)}}_addSystem(e,t){let n=new e(this);if(this[t])throw Error(`Whoops! The name "${t}" is already in use`);this[t]=n,this._systemsHash[t]=n;for(let e in this.runners)this.runners[e].add(n);return this}_addPipes(e,t){let n=t.reduce((e,t)=>(e[t.name]=t.value,e),{});e.forEach(e=>{let t=e.value,r=e.name,i=n[r];this.renderPipes[r]=new t(this,i?new i:null),this.runners.destroy.add(this.renderPipes[r])})}destroy(e=!1){this.runners.destroy.items.reverse(),this.runners.destroy.emit(e),(e===!0||typeof e==`object`&&e.releaseGlobalResources)&&en.release(),Object.values(this.runners).forEach(e=>{e.destroy()}),this._systemsHash=null,this.renderPipes=null,this.removeAllListeners()}generateTexture(e){return this.textureGenerator.generateTexture(e)}get roundPixels(){return!!this._roundPixels}_unsafeEvalCheck(){if(!m())throw Error(`Current environment does not allow unsafe-eval, please use pixi.js/unsafe-eval module to enable support.`)}resetState(){this.runners.resetState.emit()}};pi.defaultOptions={resolution:1,failIfMajorPerformanceCaveat:!1,roundPixels:!1};var mi=pi;function hi(e,t){if(!(e instanceof y)){let n=t?v.INDEX:v.VERTEX;e instanceof Array&&(t?(e=new Uint32Array(e),n=v.INDEX|v.COPY_DST):(e=new Float32Array(e),n=v.VERTEX|v.COPY_DST)),e=new y({data:e,label:t?`index-mesh-buffer`:`vertex-mesh-buffer`,usage:n})}return e}function gi(e,t,n){let r=e.getAttribute(t);if(!r)return n.minX=0,n.minY=0,n.maxX=0,n.maxY=0,n;let i=r.buffer.data,a=1/0,o=1/0,s=-1/0,c=-1/0,l=i.BYTES_PER_ELEMENT,u=(r.offset||0)/l,d=(r.stride||8)/l;for(let e=u;e<i.length;e+=d){let t=i[e],n=i[e+1];t>s&&(s=t),n>c&&(c=n),t<a&&(a=t),n<o&&(o=n)}return n.minX=a,n.minY=o,n.maxX=s,n.maxY=c,n}function _i(e){return(e instanceof y||Array.isArray(e)||e.BYTES_PER_ELEMENT)&&(e={buffer:e}),e.buffer=hi(e.buffer,!1),e}var vi=class extends h{constructor(e={}){super(),this._gpuData=Object.create(null),this.autoGarbageCollect=!0,this._gcLastUsed=-1,this.uid=_(`geometry`),this._layoutKey=0,this.instanceCount=1,this.indexCount=0,this._bounds=new hn,this._boundsDirty=!0,this._vertexCount=0,this._vertexCountDirty=!0;let{attributes:t,indexBuffer:n,topology:r}=e;if(this.buffers=[],this.attributes={},t)for(let e in t)this.addAttribute(e,t[e]);this.instanceCount=e.instanceCount??1,this.indexCount=e.indexCount??0,n&&this.addIndex(n),this.topology=r||`triangle-list`}onBufferUpdate(){this._boundsDirty=!0,this._vertexCountDirty=!0,this.emit(`update`,this)}getAttribute(e){return this.attributes[e]}getIndex(){return this.indexBuffer}getBuffer(e){return this.getAttribute(e).buffer}get vertexCount(){if(!this._vertexCountDirty)return this._vertexCount;this._vertexCountDirty=!1;let e=this.attributes;for(let t in e){let n=e[t];if(n.instance)continue;let r=n.buffer;return this._vertexCount=r.data.length/(n.stride/4||n.size),this._vertexCount}return this._vertexCount=0,0}getSize(){return A(`8.20.0`,`Geometry.getSize is deprecated, please use Geometry.vertexCount instead.`),this.vertexCount}addAttribute(e,t){let n=_i(t);this.buffers.indexOf(n.buffer)===-1&&(this.buffers.push(n.buffer),n.buffer.on(`update`,this.onBufferUpdate,this),n.buffer.on(`change`,this.onBufferUpdate,this)),this.attributes[e]=n,this._vertexCountDirty=!0}addIndex(e){this.indexBuffer=hi(e,!0),this.buffers.push(this.indexBuffer)}get bounds(){return this._boundsDirty?(this._boundsDirty=!1,gi(this,`aPosition`,this._bounds)):this._bounds}unload(){this.emit(`unload`,this);for(let e in this._gpuData)this._gpuData[e]?.destroy();this._gpuData=Object.create(null)}destroy(e=!1){this.emit(`destroy`,this);for(let t of this.buffers)t.off(`update`,this.onBufferUpdate,this),t.off(`change`,this.onBufferUpdate,this),e&&t.destroy();this.unload(),this.removeAllListeners(),this.attributes=null,this.buffers=null,this.indexBuffer=null,this._bounds=null}},yi=class{constructor(e){this.rawBinaryData=typeof e==`number`?new ArrayBuffer(e):e instanceof Uint8Array?e.buffer:e,this.uint32View=new Uint32Array(this.rawBinaryData),this.float32View=new Float32Array(this.rawBinaryData),this.size=this.rawBinaryData.byteLength}get int8View(){return this._int8View||=new Int8Array(this.rawBinaryData),this._int8View}get uint8View(){return this._uint8View||=new Uint8Array(this.rawBinaryData),this._uint8View}get int16View(){return this._int16View||=new Int16Array(this.rawBinaryData),this._int16View}get int32View(){return this._int32View||=new Int32Array(this.rawBinaryData),this._int32View}get float64View(){return this._float64Array||=new Float64Array(this.rawBinaryData),this._float64Array}get bigUint64View(){return this._bigUint64Array||=new BigUint64Array(this.rawBinaryData),this._bigUint64Array}view(e){return this[`${e}View`]}destroy(){this.rawBinaryData=null,this.uint32View=null,this.float32View=null,this.uint16View=null,this._int8View=null,this._uint8View=null,this._int16View=null,this._int32View=null,this._float64Array=null,this._bigUint64Array=null}static sizeOf(e){switch(e){case`int8`:case`uint8`:return 1;case`int16`:case`uint16`:return 2;case`int32`:case`uint32`:case`float32`:return 4;default:throw Error(`${e} isn't a valid view type`)}}};function bi(e,t=null){let n=e*6;if(t||=n>65535?new Uint32Array(n):new Uint16Array(n),t.length!==n)throw Error(`Out buffer length is incorrect, got ${t.length} and expected ${n}`);for(let e=0,r=0;e<n;e+=6,r+=4)t[e+0]=r+0,t[e+1]=r+1,t[e+2]=r+2,t[e+3]=r+0,t[e+4]=r+2,t[e+5]=r+3;return t}function xi(e){return{dynamicUpdate:Si(e,!0),staticUpdate:Si(e,!1)}}function Si(e,t){let n=[];n.push(`

        var index = 0;

        for (let i = 0; i < ps.length; ++i)
        {
            const p = ps[i];

            `);let r=0;for(let i in e){let a=e[i];if(t!==a.dynamic)continue;n.push(`offset = index + ${r}`),n.push(a.code);let o=Re(a.format);r+=o.stride/4}n.push(`
            index += stride * 4;
        }
    `),n.unshift(`
        var stride = ${r};
        var offset = 0, w0 = 0, w1 = 0, h0 = 0, h1 = 0;
    `);let i=n.join(`
`);return Function(`ps`,`f32v`,`u32v`,i)}var Ci=class{constructor(e){this._size=0,this._generateParticleUpdateCache={};let t=this._size=e.size??1e3,n=e.properties,r=0,i=0;for(let e in n){let t=n[e],a=Re(t.format);t.dynamic?i+=a.stride:r+=a.stride}this._dynamicStride=i/4,this._staticStride=r/4,this.staticAttributeBuffer=new yi(t*4*r),this.dynamicAttributeBuffer=new yi(t*4*i),this.indexBuffer=bi(t);let a=new vi,o=0,s=0;this._staticBuffer=new y({data:new Float32Array(1),label:`static-particle-buffer`,shrinkToFit:!1,usage:v.VERTEX|v.COPY_DST}),this._dynamicBuffer=new y({data:new Float32Array(1),label:`dynamic-particle-buffer`,shrinkToFit:!1,usage:v.VERTEX|v.COPY_DST});for(let e in n){let t=n[e],r=Re(t.format);t.dynamic?(a.addAttribute(t.attributeName,{buffer:this._dynamicBuffer,stride:this._dynamicStride*4,offset:o*4,format:t.format}),o+=r.size):(a.addAttribute(t.attributeName,{buffer:this._staticBuffer,stride:this._staticStride*4,offset:s*4,format:t.format}),s+=r.size)}a.addIndex(this.indexBuffer);let c=this.getParticleUpdate(n);this._dynamicUpload=c.dynamicUpdate,this._staticUpload=c.staticUpdate,this.geometry=a}getParticleUpdate(e){let t=wi(e);return this._generateParticleUpdateCache[t]||(this._generateParticleUpdateCache[t]=this.generateParticleUpdate(e)),this._generateParticleUpdateCache[t]}generateParticleUpdate(e){return xi(e)}update(e,t){e.length>this._size&&(t=!0,this._size=Math.max(e.length,this._size*1.5|0),this.staticAttributeBuffer=new yi(this._size*this._staticStride*4*4),this.dynamicAttributeBuffer=new yi(this._size*this._dynamicStride*4*4),this.indexBuffer=bi(this._size),this.geometry.indexBuffer.setDataWithSize(this.indexBuffer,this.indexBuffer.byteLength,!0));let n=this.dynamicAttributeBuffer;if(this._dynamicUpload(e,n.float32View,n.uint32View),this._dynamicBuffer.setDataWithSize(this.dynamicAttributeBuffer.float32View,e.length*this._dynamicStride*4,!0),t){let t=this.staticAttributeBuffer;this._staticUpload(e,t.float32View,t.uint32View),this._staticBuffer.setDataWithSize(t.float32View,e.length*this._staticStride*4,!0)}}destroy(){this._staticBuffer.destroy(),this._dynamicBuffer.destroy(),this.geometry.destroy()}};function wi(e){let t=[];for(let n in e){let r=e[n];t.push(n,r.code,r.dynamic?`d`:`s`)}return t.join(`_`)}var Ti={aVertex:(e,t,n,r,i)=>{let a=0,o=0,s=0,c=0;for(let n=0;n<e.length;++n){let l=e[n],u=l.texture,d=l.scaleX,f=l.scaleY,p=l.anchorX,m=l.anchorY,h=u.trim,g=u.orig;h?(o=h.x-p*g.width,a=o+h.width,c=h.y-m*g.height,s=c+h.height):(a=g.width*(1-p),o=g.width*-p,s=g.height*(1-m),c=g.height*-m),t[r]=o*d,t[r+1]=c*f,t[r+i]=a*d,t[r+i+1]=c*f,t[r+i*2]=a*d,t[r+i*2+1]=s*f,t[r+i*3]=o*d,t[r+i*3+1]=s*f,r+=i*4}},aPosition:(e,t,n,r,i)=>{for(let n=0;n<e.length;++n){let a=e[n],o=a.x,s=a.y;t[r]=o,t[r+1]=s,t[r+i]=o,t[r+i+1]=s,t[r+i*2]=o,t[r+i*2+1]=s,t[r+i*3]=o,t[r+i*3+1]=s,r+=i*4}},aRotation:(e,t,n,r,i)=>{for(let n=0;n<e.length;++n){let a=e[n].rotation;t[r]=a,t[r+i]=a,t[r+i*2]=a,t[r+i*3]=a,r+=i*4}},aUV:(e,t,n,r,i)=>{for(let n=0;n<e.length;++n){let a=e[n].texture.uvs;t[r]=a.x0,t[r+1]=a.y0,t[r+i]=a.x1,t[r+i+1]=a.y1,t[r+i*2]=a.x2,t[r+i*2+1]=a.y2,t[r+i*3]=a.x3,t[r+i*3+1]=a.y3,r+=i*4}},aColor:(e,t,n,r,i)=>{for(let t=0;t<e.length;++t){let a=e[t].color;n[r]=a,n[r+i]=a,n[r+i*2]=a,n[r+i*3]=a,r+=i*4}}};function Ei(e){let t=Object.values(e),n=t.filter(e=>e.dynamic),r=t.filter(e=>!e.dynamic);return{dynamicUpdate:Di(n),staticUpdate:Di(r)}}function Di(e){let t=0,n=[];for(let r=0;r<e.length;r++){let i=e[r],a=Re(i.format).stride/4;t+=a,n.push({stride:a,updateFunction:i.updateFunction||Ti[i.attributeName]})}return(e,r,i)=>{let a=0;for(let o=0;o<n.length;o++){let s=n[o];s.updateFunction(e,r,i,a,t),a+=s.stride}}}function Oi(){return ki}function ki(e,t,n){let r=e.shader._getProgramData(t.glProgram);for(let i in t.groups){let a=t.groups[i],o=a.resources,s=a.layout;if(s)for(let i in s)Ai(e,t,r,n,o[s[i]],i);else{let a=t._uniformBindMap[i];for(let i in o)Ai(e,t,r,n,o[i],a?.[i])}}}function Ai(e,t,n,r,i,a){if(!i)return;let o=e.shader;if(i instanceof fe&&!i.ubo)o.updateUniformGroup(i);else if(i instanceof fe||i instanceof ie)t.glProgram._uniformBlockData[a]&&o.bindUniformBlock(i,a);else if(i instanceof De||i instanceof Ae){e.texture.bind(i,r.textureCount);let t=n.uniformData[a];t&&(t.value!==r.textureCount&&e.gl.uniform1i(t.location,r.textureCount),r.textureCount++)}else i instanceof Te}var ji=[(e,t,n,r,i)=>{let a=r[e].toArray(!0);t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+4]=a[3],t[n+5]=a[4],t[n+6]=a[5],t[n+8]=a[6],t[n+9]=a[7],t[n+10]=a[8]},(e,t,n,r,i)=>{i=r[e],t[n]=i.x,t[n+1]=i.y,t[n+2]=i.width,t[n+3]=i.height},(e,t,n,r,i)=>{i=r[e],t[n]=i.x,t[n+1]=i.y},(e,t,n,r,i)=>{i=r[e],t[n]=i.red,t[n+1]=i.green,t[n+2]=i.blue,t[n+3]=i.alpha},(e,t,n,r,i)=>{i=r[e],t[n]=i.red,t[n+1]=i.green,t[n+2]=i.blue}],Mi={f32:(e,t,n,r,i)=>{t[n]=i},i32:(e,t,n,r,i)=>{t[n]=i},"vec2<f32>":(e,t,n,r,i)=>{t[n]=i[0],t[n+1]=i[1]},"vec3<f32>":(e,t,n,r,i)=>{t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2]},"vec4<f32>":(e,t,n,r,i)=>{t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3]},"mat2x2<f32>":(e,t,n,r,i)=>{t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3]},"mat3x3<f32>":(e,t,n,r,i)=>{t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+4]=i[3],t[n+5]=i[4],t[n+6]=i[5],t[n+8]=i[6],t[n+9]=i[7],t[n+10]=i[8]},"mat4x4<f32>":(e,t,n,r,i)=>{for(let e=0;e<16;e++)t[n+e]=i[e]},"mat3x2<f32>":(e,t,n,r,i)=>{for(let e=0;e<6;e++)t[n+(e/3|0)*4+e%3]=i[e]},"mat4x2<f32>":(e,t,n,r,i)=>{for(let e=0;e<8;e++)t[n+(e/4|0)*4+e%4]=i[e]},"mat2x3<f32>":(e,t,n,r,i)=>{for(let e=0;e<6;e++)t[n+(e/2|0)*4+e%2]=i[e]},"mat4x3<f32>":(e,t,n,r,i)=>{for(let e=0;e<12;e++)t[n+(e/4|0)*4+e%4]=i[e]},"mat2x4<f32>":(e,t,n,r,i)=>{for(let e=0;e<8;e++)t[n+(e/2|0)*4+e%2]=i[e]},"mat3x4<f32>":(e,t,n,r,i)=>{for(let e=0;e<12;e++)t[n+(e/3|0)*4+e%3]=i[e]}},Ni={f32:(e,t,n,r,i)=>{t[n]=i},i32:(e,t,n,r,i)=>{t[n]=i},"vec2<f32>":(e,t,n,r,i)=>{t[n]=i[0],t[n+1]=i[1]},"vec3<f32>":(e,t,n,r,i)=>{t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2]},"vec4<f32>":(e,t,n,r,i)=>{t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3]},"mat2x2<f32>":(e,t,n,r,i)=>{t[n]=i[0],t[n+1]=i[1],t[n+4]=i[2],t[n+5]=i[3]},"mat3x3<f32>":(e,t,n,r,i)=>{t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+4]=i[3],t[n+5]=i[4],t[n+6]=i[5],t[n+8]=i[6],t[n+9]=i[7],t[n+10]=i[8]},"mat4x4<f32>":(e,t,n,r,i)=>{for(let e=0;e<16;e++)t[n+e]=i[e]},"mat3x2<f32>":(e,t,n,r,i)=>{for(let e=0;e<6;e++)t[n+(e/3|0)*4+e%3]=i[e]},"mat4x2<f32>":(e,t,n,r,i)=>{for(let e=0;e<8;e++)t[n+(e/4|0)*4+e%4]=i[e]},"mat2x3<f32>":(e,t,n,r,i)=>{for(let e=0;e<6;e++)t[n+(e/2|0)*4+e%2]=i[e]},"mat4x3<f32>":(e,t,n,r,i)=>{for(let e=0;e<12;e++)t[n+(e/4|0)*4+e%4]=i[e]},"mat2x4<f32>":(e,t,n,r,i)=>{for(let e=0;e<8;e++)t[n+(e/2|0)*4+e%2]=i[e]},"mat3x4<f32>":(e,t,n,r,i)=>{for(let e=0;e<12;e++)t[n+(e/3|0)*4+e%3]=i[e]}};function Pi(e){return Ii(e,Ni,e=>{let t=Math.max(x[e.data.type]/16,1),n=e.data.value.length/e.data.size,r=(4-n%4)%4;return(i,a,o,s,c)=>{let l=0;for(let i=0;i<e.data.size*t;i++){for(let e=0;e<n;e++)a[o++]=c[l++];o+=r}}})}function Fi(e){return Ii(e,Mi,e=>{let{size:t,align:n}=nt[e.data.type],r=(Math.max(t,n)-t)/4;return(n,i,a,o,s)=>{let c=0;for(let n=0;n<e.data.size;n++){for(let e=0;e<t/4;e++)i[a++]=s[c++];a+=r}}})}function Ii(e,t,n){let r={};for(let i in e){let a=e[i],o=a.data,s=!1;r[o.name]={offset:a.offset/4,func:null};for(let e=0;e<C.length;e++){let t=C[e];if(o.type===t.type&&t.test(o)){r[o.name].func=ji[e],s=!0;break}}s||(o.size===1?r[o.name].func=t[o.type]:r[o.name].func=n(a))}return(e,t,n,i)=>{for(let n in r)r[n].func(n,t,i+r[n].offset,e,e[n])}}var Li={f32(e,t,n,r,i,a,o){n!==r&&(t.value=r,o.uniform1f(i[e].location,r))},"vec2<f32>"(e,t,n,r,i,a,o){(n[0]!==r[0]||n[1]!==r[1])&&(n[0]=r[0],n[1]=r[1],o.uniform2f(i[e].location,r[0],r[1]))},"vec3<f32>"(e,t,n,r,i,a,o){(n[0]!==r[0]||n[1]!==r[1]||n[2]!==r[2])&&(n[0]=r[0],n[1]=r[1],n[2]=r[2],o.uniform3f(i[e].location,r[0],r[1],r[2]))},"vec4<f32>"(e,t,n,r,i,a,o){(n[0]!==r[0]||n[1]!==r[1]||n[2]!==r[2]||n[3]!==r[3])&&(n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],o.uniform4f(i[e].location,r[0],r[1],r[2],r[3]))},i32(e,t,n,r,i,a,o){n!==r&&(t.value=r,o.uniform1i(i[e].location,r))},"vec2<i32>"(e,t,n,r,i,a,o){(n[0]!==r[0]||n[1]!==r[1])&&(n[0]=r[0],n[1]=r[1],o.uniform2i(i[e].location,r[0],r[1]))},"vec3<i32>"(e,t,n,r,i,a,o){(n[0]!==r[0]||n[1]!==r[1]||n[2]!==r[2])&&(n[0]=r[0],n[1]=r[1],n[2]=r[2],o.uniform3i(i[e].location,r[0],r[1],r[2]))},"vec4<i32>"(e,t,n,r,i,a,o){(n[0]!==r[0]||n[1]!==r[1]||n[2]!==r[2]||n[3]!==r[3])&&(n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],o.uniform4i(i[e].location,r[0],r[1],r[2],r[3]))},u32(e,t,n,r,i,a,o){n!==r&&(t.value=r,o.uniform1ui(i[e].location,r))},"vec2<u32>"(e,t,n,r,i,a,o){(n[0]!==r[0]||n[1]!==r[1])&&(n[0]=r[0],n[1]=r[1],o.uniform2ui(i[e].location,r[0],r[1]))},"vec3<u32>"(e,t,n,r,i,a,o){(n[0]!==r[0]||n[1]!==r[1]||n[2]!==r[2])&&(n[0]=r[0],n[1]=r[1],n[2]=r[2],o.uniform3ui(i[e].location,r[0],r[1],r[2]))},"vec4<u32>"(e,t,n,r,i,a,o){(n[0]!==r[0]||n[1]!==r[1]||n[2]!==r[2]||n[3]!==r[3])&&(n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],o.uniform4ui(i[e].location,r[0],r[1],r[2],r[3]))},bool(e,t,n,r,i,a,o){n!==r&&(t.value=r,o.uniform1i(i[e].location,r))},"vec2<bool>"(e,t,n,r,i,a,o){(n[0]!==r[0]||n[1]!==r[1])&&(n[0]=r[0],n[1]=r[1],o.uniform2i(i[e].location,r[0],r[1]))},"vec3<bool>"(e,t,n,r,i,a,o){(n[0]!==r[0]||n[1]!==r[1]||n[2]!==r[2])&&(n[0]=r[0],n[1]=r[1],n[2]=r[2],o.uniform3i(i[e].location,r[0],r[1],r[2]))},"vec4<bool>"(e,t,n,r,i,a,o){(n[0]!==r[0]||n[1]!==r[1]||n[2]!==r[2]||n[3]!==r[3])&&(n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],o.uniform4i(i[e].location,r[0],r[1],r[2],r[3]))},"mat2x2<f32>"(e,t,n,r,i,a,o){o.uniformMatrix2fv(i[e].location,!1,r)},"mat3x3<f32>"(e,t,n,r,i,a,o){o.uniformMatrix3fv(i[e].location,!1,r)},"mat4x4<f32>"(e,t,n,r,i,a,o){o.uniformMatrix4fv(i[e].location,!1,r)}},Ri={f32(e,t,n,r,i,a,o){o.uniform1fv(i[e].location,r)},"vec2<f32>"(e,t,n,r,i,a,o){o.uniform2fv(i[e].location,r)},"vec3<f32>"(e,t,n,r,i,a,o){o.uniform3fv(i[e].location,r)},"vec4<f32>"(e,t,n,r,i,a,o){o.uniform4fv(i[e].location,r)},"mat2x2<f32>"(e,t,n,r,i,a,o){o.uniformMatrix2fv(i[e].location,!1,r)},"mat3x3<f32>"(e,t,n,r,i,a,o){o.uniformMatrix3fv(i[e].location,!1,r)},"mat4x4<f32>"(e,t,n,r,i,a,o){o.uniformMatrix4fv(i[e].location,!1,r)},i32(e,t,n,r,i,a,o){o.uniform1iv(i[e].location,r)},"vec2<i32>"(e,t,n,r,i,a,o){o.uniform2iv(i[e].location,r)},"vec3<i32>"(e,t,n,r,i,a,o){o.uniform3iv(i[e].location,r)},"vec4<i32>"(e,t,n,r,i,a,o){o.uniform4iv(i[e].location,r)},u32(e,t,n,r,i,a,o){o.uniform1iv(i[e].location,r)},"vec2<u32>"(e,t,n,r,i,a,o){o.uniform2iv(i[e].location,r)},"vec3<u32>"(e,t,n,r,i,a,o){o.uniform3iv(i[e].location,r)},"vec4<u32>"(e,t,n,r,i,a,o){o.uniform4iv(i[e].location,r)},bool(e,t,n,r,i,a,o){o.uniform1iv(i[e].location,r)},"vec2<bool>"(e,t,n,r,i,a,o){o.uniform2iv(i[e].location,r)},"vec3<bool>"(e,t,n,r,i,a,o){o.uniform3iv(i[e].location,r)},"vec4<bool>"(e,t,n,r,i,a,o){o.uniform4iv(i[e].location,r)}},zi=[(e,t,n,r,i,a,o)=>{o.uniformMatrix3fv(i[e].location,!1,a[e].toArray(!0))},(e,t,n,r,i,a,o)=>{n=i[e].value,r=a[e],(n[0]!==r.x||n[1]!==r.y||n[2]!==r.width||n[3]!==r.height)&&(n[0]=r.x,n[1]=r.y,n[2]=r.width,n[3]=r.height,o.uniform4f(i[e].location,r.x,r.y,r.width,r.height))},(e,t,n,r,i,a,o)=>{n=i[e].value,r=a[e],(n[0]!==r.x||n[1]!==r.y)&&(n[0]=r.x,n[1]=r.y,o.uniform2f(i[e].location,r.x,r.y))},(e,t,n,r,i,a,o)=>{n=i[e].value,r=a[e],(n[0]!==r.red||n[1]!==r.green||n[2]!==r.blue||n[3]!==r.alpha)&&(n[0]=r.red,n[1]=r.green,n[2]=r.blue,n[3]=r.alpha,o.uniform4f(i[e].location,r.red,r.green,r.blue,r.alpha))},(e,t,n,r,i,a,o)=>{n=i[e].value,r=a[e],(n[0]!==r.red||n[1]!==r.green||n[2]!==r.blue)&&(n[0]=r.red,n[1]=r.green,n[2]=r.blue,o.uniform3f(i[e].location,r.red,r.green,r.blue))}];function Bi(e,t){let n={};for(let r in e.uniformStructures){if(!t[r])continue;let i=e.uniformStructures[r],a=!1;for(let e=0;e<C.length;e++){let t=C[e];if(i.type===t.type&&t.test(i)){n[r]=zi[e],a=!0;break}}a||(n[r]=(i.size===1?Li:Ri)[i.type])}return(e,t,r)=>{let i=r.gl;for(let r in n){let a=t[r],o=e[r],s=e[r].value;n[r](r,o,s,a,e,t,i)}}}function Vi(){Object.assign(mi.prototype,{_unsafeEvalCheck(){}}),Object.assign(b.prototype,{_systemCheck(){}}),Object.assign(tt.prototype,{_generateUniformsSync:Bi}),Object.assign(ne.prototype,{_generateUboSync:Pi}),Object.assign(ot.prototype,{_generateUboSync:Fi}),Object.assign(Ze.prototype,{_generateShaderSync:Oi}),Object.assign(Ci.prototype,{generateParticleUpdate:Ei})}Vi();var Hi;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(Hi||={});var Ui=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},Wi=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,Gi=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?Wi(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new Ui(`"${e}" plugin is not implemented on ${c}`,Hi.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new Ui(`"${e}.${t}()" is not implemented on ${c}`,Hi.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=Ui,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},Ki=(e=>e.Capacitor=Gi(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),qi=Ki.registerPlugin,Ji=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new Ki.Exception(e,Hi.Unimplemented)}unavailable(e=`not available`){return new Ki.Exception(e,Hi.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},Yi=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Xi=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),Zi=class extends Ji{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=Xi(n).trim(),r=Xi(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=Yi(e.key),n=Yi(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};qi(`CapacitorCookies`,{web:()=>new Zi});var Qi=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),$i=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},ea=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,ta=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=$i(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},na=class extends Ji{async request(e){let t=ta(e,e.webFetchExtra),n=ea(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await Qi(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};qi(`CapacitorHttp`,{web:()=>new na});var ra;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(ra||={});var ia;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(ia||={});var aa=class extends Ji{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};qi(`SystemBars`,{web:()=>new aa});var oa=`modulepreload`,sa=function(e,t){return new URL(e,t).href},ca={},la={},ua=function(e){return e.pathname.endsWith(`.css`)},da=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},fa=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=sa(t,n);let r=s(t),i=ua(r);return da(ca,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?la[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:oa,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete la[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(la[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},pa=qi(`App`,{web:()=>fa(()=>import(`./web-Dsf6tmX1.js`).then(e=>new e.AppWeb),[],import.meta.url)}),ma;(function(e){e.Heavy=`HEAVY`,e.Medium=`MEDIUM`,e.Light=`LIGHT`})(ma||={});var ha;(function(e){e.Success=`SUCCESS`,e.Warning=`WARNING`,e.Error=`ERROR`})(ha||={});var ga=qi(`Haptics`,{web:()=>fa(()=>import(`./web-DTKSsCxz.js`).then(e=>new e.HapticsWeb),[],import.meta.url)}),_a=qi(`Preferences`,{web:()=>fa(()=>import(`./web-D4ZQ-S_w.js`).then(e=>new e.PreferencesWeb),[],import.meta.url)}),va={maxKeyLength:128,maxValueLength:1048576};function ya(e,t){if(typeof e!=`string`||e.length===0||e.length>va.maxKeyLength)throw Error(`Save store key must be a string of 1-${va.maxKeyLength} characters`);if(t!==void 0&&(typeof t!=`string`||t.length>va.maxValueLength))throw Error(`Save store value must be a string of at most ${va.maxValueLength} characters`)}var ba={light:ma.Light,medium:ma.Medium,heavy:ma.Heavy};function xa(){return{kind:`capacitor`,saveStore:{read:async e=>(ya(e),(await _a.get({key:e})).value),write:async(e,t)=>{ya(e,t),await _a.set({key:e,value:t})}},haptics:{impact:e=>ga.impact({style:ba[e]})},onAppStateChange:e=>{let t=pa.addListener(`appStateChange`,({isActive:t})=>e(t));return()=>void t.then(e=>e.remove())}}}function Sa(e=window){return Ki.isNativePlatform()?(e.platform=xa(),!0):!1}function Ca(e){let t=e;return typeof t?.read==`function`&&typeof t.write==`function`}function wa(e){return typeof e?.impact==`function`}function Ta(e=globalThis.window){if(!e)return{kind:`web`};let t=e.platform,n=t?.kind===`electron`||t?.kind===`capacitor`?t.kind:void 0;if(!t||!n)return{kind:`web`};let r={kind:n};return Ca(t.saveStore)&&(r.saveStore=t.saveStore),wa(t.haptics)&&(r.haptics=t.haptics),typeof t.onAppStateChange==`function`&&(r.onAppStateChange=t.onAppStateChange.bind(t)),r}var Ea=[`I3`,`L3`,`I4`,`O4`,`T4`,`S4`,`Z4`,`J4`,`L4`];function I(e,...t){return{id:e,grid:t,isInStartingDeck:Ea.includes(e)}}var Da=[I(`I3`,`###`),I(`L3`,`#.`,`##`),I(`I4`,`####`),I(`O4`,`##`,`##`),I(`T4`,`.#.`,`###`),I(`S4`,`.##`,`##.`),I(`Z4`,`##.`,`.##`),I(`J4`,`#..`,`###`),I(`L4`,`..#`,`###`),I(`F5`,`.##`,`##.`,`.#.`),I(`F5m`,`##.`,`.##`,`.#.`),I(`I5`,`#####`),I(`L5`,`#...`,`####`),I(`L5m`,`...#`,`####`),I(`N5`,`##..`,`.###`),I(`N5m`,`..##`,`###.`),I(`P5`,`##`,`##`,`#.`),I(`P5m`,`##`,`##`,`.#`),I(`T5`,`###`,`.#.`,`.#.`),I(`U5`,`#.#`,`###`),I(`V5`,`#..`,`#..`,`###`),I(`W5`,`#..`,`##.`,`.##`),I(`X5`,`.#.`,`###`,`.#.`),I(`Y5`,`..#.`,`####`),I(`Y5m`,`.#..`,`####`),I(`Z5`,`##.`,`.#.`,`.##`),I(`Z5m`,`.##`,`.#.`,`##.`)],Oa={levelDuration:9e4,gravityRowsPerSecond:1,swapSlotCount:1,swapsPerPiece:1,isGhostPieceShown:!1,clearDelay:150,cascadeStepDelay:250,previewSlotCount:0,consumableSlotCount:2,relicSlotCount:5,isSwapEnabled:!0,isHardDropEnabled:!0,swapRestartsFromTop:!1,softDropFactor:20,lockDelay:500,maxLockResets:15,pts:{perSquare:10,goldenBonus:20,glassMultiplier:2,colorMultiplier:{red:1,orange:1,yellow:1,green:1,blue:1,purple:1}},mult:{monoColorRow:3,steelRow:2,comboStep:1,cascadeStep:2,crystalSquare:2,rowCountMultipliers:[0,1,2,4,8]},terrain:{oreMoneyPerSquare:1},hourglass:{timePerSquare:2e3,garbageDelayPerSquare:2e3},garbage:{landingDelay:3e3,pointsPerGarbageRow:500},isClockPaused:!1},ka=[{setNumber:1,gravityRowsPerSecond:1,scoreTargets:[500,650],pointsPerGarbageRow:500,bossTier:`standard`,bossAiSkill:.2},{setNumber:2,gravityRowsPerSecond:1,scoreTargets:[850,1100],pointsPerGarbageRow:600,bossTier:`standard`,bossAiSkill:.3},{setNumber:3,gravityRowsPerSecond:1.25,scoreTargets:[1400,1800],pointsPerGarbageRow:650,bossTier:`standard`,bossAiSkill:.4},{setNumber:4,gravityRowsPerSecond:1.5,scoreTargets:[2300,2900],pointsPerGarbageRow:700,bossTier:`standard`,bossAiSkill:.5},{setNumber:5,gravityRowsPerSecond:1.75,scoreTargets:[3700,4600],pointsPerGarbageRow:750,bossTier:`standard`,bossAiSkill:.6},{setNumber:6,gravityRowsPerSecond:2,scoreTargets:[5800,7200],pointsPerGarbageRow:800,bossTier:`standard`,bossAiSkill:.7},{setNumber:7,gravityRowsPerSecond:2.5,scoreTargets:[9e3,11e3],pointsPerGarbageRow:850,bossTier:`standard`,bossAiSkill:.8},{setNumber:8,gravityRowsPerSecond:3,scoreTargets:[13500,16500],pointsPerGarbageRow:900,bossTier:`final`,bossAiSkill:.9}],Aa={clearReward:4,bossReward:6,rollover:{dollarsPerTenPercent:1,cap:5},shop:{cardOfferCount:3,cardPrice:{min:3,max:6},cardPriceBySquareCount:{3:3,4:4,5:5},typedCardSurcharge:1,typedCardChance:.25,relicOfferCount:2,relicPrice:{min:5,max:10},consumableOfferCount:2,consumablePrice:{min:2,max:4},serviceOfferCount:3,reroll:{base:2,step:1},risingPriceStep:2,services:{recolor:2,trim:3,removeCard:3,addPreviewSlot:5,addLevelTime:6},levelTimePerBuy:5e3}},ja={multipliers:[1,3,5],moneyPerRow:5,oreDraws:2},Ma={bottomGaps:2,gapsAddedPerRow:1,layouts:[{rows:3,ore:3,crystal:1,lava:1},{rows:4,ore:3,crystal:1,lava:1},{rows:4,ore:4,crystal:2,lava:1},{rows:5,ore:4,crystal:2,lava:2},{rows:5,ore:5,crystal:2,lava:2},{rows:6,ore:5,crystal:3,lava:3}]},Na={sliceFinalSet:2,isBossStageStubbed:!1},Pa={clockmakerMaxGravityFactor:4,clockmakerInterval:53570,clockmakerGravityFactor:2,wardenLockDuration:1e4,wardenAttackInterval:15e3,clockmakerGarbageRows:2,clockmakerAttackInterval:35710,aiInputIntervalMs:120,aiMistakeCandidates:3,aiThinkTimeSkillBase:1.5,defaultAiSkill:.2},Fa={autoRepeatDelay:170,autoRepeatInterval:50},Ia={width:12,height:22,spawnBufferRows:4},La={placementWeights:{stacker:{aggregateHeight:-51,holes:-36,bumpiness:-18,maxHeight:0,wellDepth:0,wellDepthCap:0,rowsCleared:[0,76,152,228,304,380]},burner:{aggregateHeight:-60,holes:-45,bumpiness:-20,maxHeight:-10,wellDepth:0,wellDepthCap:0,rowsCleared:[0,200,400,600,800,1e3]},tetrisHunter:{aggregateHeight:-30,holes:-60,bumpiness:-15,maxHeight:-15,wellDepth:25,wellDepthCap:4,rowsCleared:[0,-60,-20,150,900,1200]}},demoThinkMs:600},Ra=`The Clockmaker`;function za(e){let t=1;for(let n of e){let e=n.params.factor;n.source===Ra&&n.effectId===`gravityMultiplier`&&typeof e==`number`&&(t*=e)}return t}function Ba(e){let t=e.stage.elapsed;if(t<=0||t%Pa.clockmakerInterval!==0)return[];let n=Pa.clockmakerGravityFactor;return za(e.owner.activeEffects)*n>Pa.clockmakerMaxGravityFactor?[]:[{type:`startEffect`,effect:{source:Ra,endsWhen:{event:`fourRowClear`},effectId:`gravityMultiplier`,params:{factor:n}}}]}var Va={id:`clockmaker`,name:Ra,tier:`standard`,earliestSet:1,ruleTwist:{hooks:{onTick:(e,t)=>Ba(t)}},specialAttack:{description:`Adds ${Pa.clockmakerGarbageRows} garbage rows`,trigger:{kind:`cooldown`,interval:Pa.clockmakerAttackInterval},execute:()=>[{type:`sendGarbage`,rowCount:Pa.clockmakerGarbageRows,source:Ra}]},pieceShapeIds:Ea,aiProfile:{thinkTime:2057,mistakeRate:.3,cancelsGarbage:!1,playStyle:`stacker`},portraitSprite:`boss_clockmaker`},Ha={id:`warden`,name:`The Warden`,tier:`standard`,earliestSet:1,ruleTwist:{adjustRules:e=>{e.isSwapEnabled=!1}},specialAttack:{description:`Locks one column for ${Pa.wardenLockDuration/1e3} s`,trigger:{kind:`cooldown`,interval:Pa.wardenAttackInterval},execute:()=>[{type:`lockRandomColumn`,duration:Pa.wardenLockDuration}]},pieceShapeIds:Ea,aiProfile:{thinkTime:1400,mistakeRate:.25,cancelsGarbage:!1,playStyle:`stacker`},portraitSprite:`boss_warden`},Ua={[Ha.id]:Ha,[Va.id]:Va},L=[`red`,`orange`,`yellow`,`green`,`blue`,`purple`],Wa=[`ore`,`crystal`,`lava`];function Ga(e){return typeof e==`string`&&L.includes(e)}var Ka={id:`paint`,name:`Paint`,price:3,description:`Recolors the active piece's card to any color for the rest of the level`,target:{kind:`color`},activate:(e,t)=>Ga(t)&&e.owner.pieces.active?[{type:`recolorActiveCard`,color:t,lasts:`stage`}]:[]},qa={id:`shuffle`,name:`Shuffle`,price:2,description:`Replaces the falling piece with a new random draw, starting from the top`,target:{kind:`none`},activate:e=>e.owner.pieces.active?[{type:`replaceActivePiece`,restartFromTop:!0}]:[]},Ja=1e4,Ya={id:`stopwatch`,name:`Stopwatch`,price:3,description:`Stops the clock for 10 seconds`,target:{kind:`none`},activate:e=>[{type:`startEffect`,effect:{source:`Stopwatch`,endsWhen:{at:e.stage.elapsed+Ja},effectId:`clockPaused`,params:{}}}]},Xa=0,Za={id:`sweep`,name:`Sweep`,price:3,description:`Clears your bottom row (scores normally)`,target:{kind:`none`},activate:e=>{let{board:t}=e.owner,n=Xa*t.width;return t.cells.slice(n,n+t.width).some(t=>t!==null&&t.typings.every(t=>e.content.typings[t]?.isClearable!==!1))?[{type:`clearRow`,row:Xa,scores:!0}]:[]}},Qa={[Ya.id]:Ya,[Za.id]:Za,[Ka.id]:Ka,[qa.id]:qa};function $a(e){return e===0?0:e}function eo(e){let t=[];return e.forEach((n,r)=>{let i=e.length-1-r;for(let e=0;e<n.length;e++)n[e]===`#`&&t.push({column:e,row:i})}),to(t)}function to(e){return[...e].sort((e,t)=>e.row-t.row||e.column-t.column)}function no(e){return to(e.map(e=>({column:$a(e.row),row:$a(-e.column)})))}function ro(e){let t=1/0,n=1/0;for(let r of e)t=Math.min(t,r.column),n=Math.min(n,r.row);return to(e.map(e=>({column:$a(e.column-t),row:$a(e.row-n)})))}function io(e){return ro(e).map(e=>`${e.column},${e.row}`).join(`;`)}function ao(e){let t=e,n=io(t);for(let e=1;e<4;e++){t=no(t);let e=io(t);e<n&&(n=e)}return n}function oo(e){if(e.length===0)return!1;let t=new Set(e.map(e=>`${e.column},${e.row}`));if(t.size!==e.length)return!1;let n=e[0],r=new Set([`${n.column},${n.row}`]),i=[n];for(;i.length>0;){let e=i.pop();for(let[n,a]of[[1,0],[-1,0],[0,1],[0,-1]]){let o=`${e.column+n},${e.row+a}`;t.has(o)&&!r.has(o)&&(r.add(o),i.push({column:e.column+n,row:e.row+a}))}}return r.size===e.length}function so(e,t){return t===4?e===`I4`?`srsI`:e===`O4`?`none`:`srsJLSTZ`:`generic`}function co(e,t,n){if(e===`I4`)return{column:3,row:-1};if(e===`O4`)return{column:1,row:1};if(t===4)return{column:2,row:0};let r=n[0]?.length??0;return{column:2*Math.floor((r-1)/2),row:2*Math.floor((n.length-1)/2)}}function lo(e,t){let n=Math.floor(t.column/2),r=Math.ceil(t.row/2),i=e.map(e=>({column:2*e.column-t.column,row:2*e.row-t.row})),a=[];for(let e=0;e<4;e++)a.push(to(i.map(e=>({column:$a((t.column+e.column)/2-n),row:$a((t.row+e.row)/2-r)})))),i=i.map(e=>({column:e.row,row:-e.column}));return a}function uo(e,t){let n=new Set;for(let t=0;t<e.length;t++){let r=e.filter((e,n)=>n!==t);oo(r)&&n.add(ao(r))}return t.filter(e=>n.has(ao(e.squares))).map(e=>e.id)}function fo(e=Da){let t=e.map(e=>{let t=eo(e.grid),n=t.length,r=lo(t,co(e.id,n,e.grid));return{source:e,size:n,rotationStates:r,squares:r[0]??[]}}),n={};for(let{source:e,size:r,rotationStates:i,squares:a}of t){let o=t.filter(e=>e.size===r-1).map(e=>({id:e.source.id,squares:e.squares}));n[e.id]={id:e.id,size:r,squares:a,rotationStates:i,kickTableId:so(e.id,r),isInStartingDeck:e.isInStartingDeck,trimResults:r===3?[]:uo(a,o)}}return n}var po=3,mo={id:`avalanche`,name:`Avalanche`,theme:`typing`,price:6,description:`Each cascade step gives +3 mult instead of +2`,modifier:{adjustRules:e=>{e.mult.cascadeStep=po}}},ho=1,go={id:`deep-pockets`,name:`Deep Pockets`,theme:`control`,price:7,description:`+1 swap slot`,modifier:{adjustRules:e=>{e.swapSlotCount+=ho}}},_o=30,vo={id:`midas`,name:`Midas`,theme:`typing`,price:6,description:`Golden squares give +30 pts instead of +20`,modifier:{adjustRules:e=>{e.pts.goldenBonus=_o}}},yo=5,bo={id:`monochrome`,name:`Monochrome`,theme:`color`,price:7,description:`Mono-color rows give +5 mult instead of +3`,modifier:{adjustRules:e=>{e.mult.monoColorRow=yo}}},xo=.1,So={id:`prospector`,name:`Prospector`,theme:`typing`,price:8,description:`Each drawn card has a 10% chance to be Golden for that draw`,modifier:{hooks:{onDraw:(e,t)=>(!e.typings.includes(`golden`)&&t.random.next()<xo&&(e.typings.push(`golden`),e.temporaryTypings.push(`golden`)),[])}}},Co=4,wo=3e3,To={id:`sandglass`,name:`Sandglass`,theme:`time`,price:6,description:`+3 seconds for every 4-row clear`,modifier:{hooks:{onCleared:e=>e.rows.length>=Co?[{type:`addTime`,amount:wo,source:`Sandglass`}]:[]}}},Eo=2,Do={id:`spyglass`,name:`Spyglass`,theme:`control`,price:5,description:`+2 preview queue slots`,modifier:{adjustRules:e=>{e.previewSlotCount+=Eo}}},Oo=1.5,ko=2,Ao={id:`thrill-seeker`,name:`Thrill Seeker`,theme:`speed`,price:7,description:`Gravity 50% faster; +2 mult on every clear`,modifier:{adjustRules:e=>{e.gravityRowsPerSecond*=Oo},hooks:{onScore:e=>(e.mult.push({label:`Thrill Seeker`,amount:ko}),[])}}},jo={[To.id]:To,[bo.id]:bo,[mo.id]:mo,[vo.id]:vo,[So.id]:So,[go.id]:go,[Do.id]:Do,[Ao.id]:Ao},Mo=`classic`,No={classic:{id:`classic`,name:`Classic`,description:`Every shape in five colours. No typings.`,colors:[`red`,`orange`,`yellow`,`blue`,`purple`],typingsByColor:{},hidden:!0},heavy:{id:`heavy`,name:`Heavy`,description:`Random 3 to 5 square shapes. Two random colours are Heavy, one is Steel.`,colors:[`red`,`orange`,`yellow`,`blue`,`purple`],typingsByColor:{},randomTypings:[{typing:`heavy`,colorCount:2},{typing:`steel`,colorCount:1}],randomShapes:{minSquares:3,maxSquares:5}},desaturated:{id:`desaturated`,name:`Desaturated`,description:`Three random colours, random 3 to 5 square shapes. Easy colour rows.`,colors:[`red`,`orange`,`yellow`,`blue`,`purple`],typingsByColor:{},randomColorCount:3,randomShapes:{minSquares:3,maxSquares:5}},random:{id:`random`,name:`Random`,description:`Random shapes of 3 to 5 squares in random colours. New every run.`,colors:[`red`,`orange`,`yellow`,`blue`,`purple`],typingsByColor:{},randomShapes:{minSquares:3,maxSquares:5}}};function Po(e,t,n){let r=e[t];return typeof r==`number`?r:n}var Fo={clockPaused:{id:`clockPaused`,createModifier:()=>({adjustRules:e=>{e.isClockPaused=!0}})},gravityMultiplier:{id:`gravityMultiplier`,createModifier:e=>{let t=Po(e,`factor`,1);return{adjustRules:e=>{e.gravityRowsPerSecond*=t}}}}},Io={golden:{id:`golden`,name:`Golden`,addTypingPrice:6,isClearable:!0,fallsIndependently:!1,overlaySprite:`overlay_shimmer`},steel:{id:`steel`,name:`Steel`,addTypingPrice:5,isClearable:!1,fallsIndependently:!1,overlaySprite:`overlay_rivets`},heavy:{id:`heavy`,name:`Heavy`,addTypingPrice:4,isClearable:!0,fallsIndependently:!0,overlaySprite:`overlay_weight`},hourglass:{id:`hourglass`,name:`Hourglass`,addTypingPrice:5,isClearable:!0,fallsIndependently:!1,overlaySprite:`overlay_hourglass`},glass:{id:`glass`,name:`Glass`,addTypingPrice:5,isClearable:!0,fallsIndependently:!1,overlaySprite:`overlay_glass`},prism:{id:`prism`,name:`Prism`,addTypingPrice:8,isClearable:!0,fallsIndependently:!1,overlaySprite:`overlay_prism`},bomb:{id:`bomb`,name:`Bomb`,addTypingPrice:7,isClearable:!0,fallsIndependently:!1,overlaySprite:`overlay_fuse`},seed:{id:`seed`,name:`Seed`,addTypingPrice:6,isClearable:!0,fallsIndependently:!1,overlaySprite:`overlay_sprout`},magnet:{id:`magnet`,name:`Magnet`,addTypingPrice:6,isClearable:!0,fallsIndependently:!1,overlaySprite:`overlay_magnet`},lucky:{id:`lucky`,name:`Lucky`,addTypingPrice:4,isClearable:!0,fallsIndependently:!1,overlaySprite:`overlay_clover`},rush:{id:`rush`,name:`Rush`,addTypingPrice:5,isClearable:!0,fallsIndependently:!1,overlaySprite:`overlay_streak`}};function Lo(e){if(Array.isArray(e))return e.map(e=>Lo(e));if(typeof e==`object`&&e){let t={};for(let[n,r]of Object.entries(e))t[n]=Lo(r);return t}return e}function Ro(e){if(typeof e==`object`&&e&&!Object.isFrozen(e)){Object.freeze(e);for(let t of Object.values(e))Ro(t)}return e}function zo(){return{shapes:fo(),typings:Lo(Io),relics:Lo(jo),consumables:Lo(Qa),bosses:Lo(Ua),timedEffects:Lo(Fo),startingDecks:Lo(No),sets:Lo(ka),baseRules:Lo(Oa),terrain:Lo(Ma)}}function Bo(){return Ro(zo())}var Vo=1e-4,Ho=.005,Uo=class{ctx;output;noiseBuffer=null;constructor(e,t){this.ctx=e,this.output=t}tone(e){let t=this.ctx.currentTime+(e.delay??0),n=t+e.duration,r=Math.min(e.attack??Ho,e.duration/2),i=this.ctx.createOscillator();i.type=e.wave,i.frequency.setValueAtTime(e.freq,t),e.freqEnd!==void 0&&i.frequency.exponentialRampToValueAtTime(Math.max(1,e.freqEnd),n);let a=this.envelope(t,r,n,e.volume);i.connect(a),i.start(t),i.stop(n+.02)}noise(e){let t=this.ctx.currentTime+(e.delay??0),n=t+e.duration,r=this.ctx.createBufferSource();r.buffer=this.whiteNoise();let i=this.ctx.createBiquadFilter();i.type=`lowpass`,i.frequency.setValueAtTime(e.cutoff,t),e.cutoffEnd!==void 0&&i.frequency.exponentialRampToValueAtTime(Math.max(20,e.cutoffEnd),n);let a=this.envelope(t,Ho,n,e.volume);r.connect(i).connect(a),r.start(t),r.stop(n+.02)}envelope(e,t,n,r){let i=this.ctx.createGain();return i.gain.setValueAtTime(Vo,e),i.gain.linearRampToValueAtTime(Math.max(Vo,r),e+t),i.gain.exponentialRampToValueAtTime(Vo,n),i.connect(this.output),i}whiteNoise(){if(this.noiseBuffer)return this.noiseBuffer;let e=this.ctx.createBuffer(1,this.ctx.sampleRate,this.ctx.sampleRate),t=e.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return this.noiseBuffer=e,e}};function Wo(e,t){return e*2**(t/12)}var R={maxClearPitch:14,clearPitchPerRow:3,clearPitchPerCombo:2,cascadePitchPerStep:2,tallyPitchPerTick:1,multPitchPerStep:2,maxTheatrePitch:14,shatterPitchPerCombo:2,comboScale:[0,2,4,5,7,9,11],maxComboPitch:24,minRepeatGap:.03,musicLookahead:.25,forgeRiseSeconds:.5,forgeMoneyDelay:.3,crystalPitch:12,lavaBurnPitch:-7,heavyPitchPerSquare:-1,minHeavyPitch:-5};function Go(e){let t=[],n=(e,n=0,r=0)=>{t.push({name:e,pitch:n,delay:r})};for(let t of e){let e=`side`in t&&t.side===`boss`;switch(t.type){case`pieceLocked`:e||n(t.place.wasHardDropped?`hardDrop`:`lock`);break;case`rowsCleared`:{if(e)break;let{rows:r}=t.event;if(t.event.cause===`cascade`)n(`cascadeStep`,Math.min(R.maxClearPitch,t.event.cascadeStep*R.cascadePitchPerStep));else{let e=(r.length-1)*R.clearPitchPerRow+t.event.comboStep*R.clearPitchPerCombo;n(`lineClear`,Math.min(R.maxClearPitch,e)),t.event.comboStep>0&&n(`shatter`,Math.min(R.maxClearPitch,t.event.comboStep*R.shatterPitchPerCombo))}t.event.steelRowCount>(t.event.forgedRows?.length??0)&&n(`steelClank`);break}case`rowsForged`:if(e)break;n(`forgeImpact`),t.money>0&&n(`money`,0,R.forgeMoneyDelay);break;case`terrainDug`:if(e)break;t.money>0&&n(`money`),t.crystal>0&&n(`shatter`,R.crystalPitch);break;case`heavySettled`:e||n(`heavyThud`,Math.max(R.minHeavyPitch,(t.moves.length-1)*R.heavyPitchPerSquare));break;case`lavaBurned`:e||n(`garbageLanded`,R.lavaBurnPitch);break;case`swapped`:e||n(`swap`);break;case`consumableUsed`:n(`consumable`);break;case`garbageQueued`:n(e?`garbageSent`:`garbageQueued`);break;case`garbageLanded`:e||n(`garbageLanded`);break;case`specialAttack`:n(`specialAttack`);break;case`bossDefeated`:n(`bossDefeated`);break;case`levelEnded`:n(t.cleared?`levelClear`:`levelFail`);break;case`toppedOut`:e||n(`levelFail`)}}return t}function Ko(e){switch(e.kind){case`tick`:return{name:`tally`,pitch:Math.min(R.maxTheatrePitch,e.index*R.tallyPitchPerTick),delay:0};case`mult`:return{name:`multHit`,pitch:Math.min(R.maxTheatrePitch,e.index*R.multPitchPerStep),delay:0};case`total`:return{name:`totalThud`,pitch:e.tier,delay:0}}}function qo(e){let t=R.comboScale,n=Math.max(0,e-2),r=(t[n%t.length]??0)+12*Math.floor(n/t.length);return Math.min(R.maxComboPitch,r)}function Jo(e){switch(e.type){case`move`:return`move`;case`rotate`:return`rotate`;case`softDrop`:return e.isPressed?`softDrop`:null;default:return null}}function Yo(){let e=globalThis,t=e.AudioContext??e.webkitAudioContext;return t?new t:null}var Xo={menu:{stepSeconds:.3,root:220,notes:[0,null,7,null,12,null,7,null,3,null,7,null,10,null,7,null],bass:[0,0,-4,-2]},level:{stepSeconds:.16,root:220,notes:[0,7,12,7,3,7,10,7,0,7,12,15,10,7,3,7],bass:[0,-4,-7,-2]},boss:{stepSeconds:.14,root:196,notes:[0,3,7,3,0,3,8,3,0,3,7,10,8,7,3,1],bass:[0,0,-4,1]},shop:{stepSeconds:.28,root:262,notes:[0,null,4,null,7,null,11,null,9,null,7,null,4,null,2,null],bass:[0,-3,-7,-5]}},Zo=class{factory;ctx=null;master=null;musicBus=null;sfxBus=null;sfx=null;musicSynth=null;volumes={master:.8,music:.5,sfx:.8};lastPlayed=new Map;musicScene=`none`;musicStep=0;musicNextAt=0;isUnavailable=!1;constructor(e=Yo){this.factory=e}get isReady(){return this.ctx!==null&&this.ctx.state===`running`}unlock(){try{!this.ctx&&!this.isUnavailable&&this.create(),this.ctx&&this.ctx.state!==`running`&&this.ctx.resume().catch(()=>void 0)}catch{this.isUnavailable=!0}}suspend(){try{this.ctx?.state===`running`&&this.ctx.suspend().catch(()=>void 0)}catch{}}setVolumes(e){this.volumes={...e},this.applyVolumes()}play(e,t=0,n=0){let r=this.ctx,i=this.sfx;if(!(!r||!i||this.volumes.sfx<=0||this.volumes.master<=0))try{let a=r.currentTime,o=this.lastPlayed.get(e);if(n===0&&o!==void 0&&a-o<R.minRepeatGap)return;n===0&&this.lastPlayed.set(e,a),$o(i,e,t,n)}catch{}}handleEvents(e){if(this.sfx)for(let t of Go(e))this.play(t.name,t.pitch,t.delay)}handleInput(e){let t=Jo(e);t&&this.play(t)}setMusic(e){e!==this.musicScene&&(this.musicScene=e,this.musicStep=0,this.musicNextAt=0)}update(){let e=this.ctx,t=this.musicSynth;if(!(!e||!t||this.musicScene===`none`||this.volumes.music<=0||e.state!==`running`))try{let n=Xo[this.musicScene],r=e.currentTime;for(this.musicNextAt<r&&(this.musicNextAt=r+.05);this.musicNextAt<r+R.musicLookahead;){let e=this.musicNextAt-r,i=this.musicStep%n.notes.length,a=n.notes[i];if(a!=null&&t.tone({wave:`triangle`,freq:Wo(n.root,a),delay:e,duration:n.stepSeconds*1.8,volume:.12,attack:.01}),i%4==0){let r=n.bass[i/4]??0;t.tone({wave:`sine`,freq:Wo(n.root/2,r),delay:e,duration:n.stepSeconds*4,volume:.2,attack:.02})}this.musicStep+=1,this.musicNextAt+=n.stepSeconds}}catch{}}create(){let e=this.factory();e?(this.ctx=e,this.master=e.createGain(),this.master.connect(e.destination),this.musicBus=e.createGain(),this.musicBus.connect(this.master),this.sfxBus=e.createGain(),this.sfxBus.connect(this.master),this.sfx=new Uo(e,this.sfxBus),this.musicSynth=new Uo(e,this.musicBus),this.applyVolumes()):this.isUnavailable=!0}applyVolumes(){try{this.master&&(this.master.gain.value=this.volumes.master),this.musicBus&&(this.musicBus.gain.value=this.volumes.music),this.sfxBus&&(this.sfxBus.gain.value=this.volumes.sfx)}catch{}}},Qo=440;function $o(e,t,n,r){let i=e=>Wo(Qo,e+n);switch(t){case`move`:e.tone({wave:`square`,freq:i(12),delay:r,duration:.03,volume:.06});break;case`rotate`:e.tone({wave:`square`,freq:i(7),freqEnd:i(14),delay:r,duration:.05,volume:.07});break;case`softDrop`:e.tone({wave:`triangle`,freq:i(-5),freqEnd:i(-12),delay:r,duration:.06,volume:.08});break;case`lock`:e.tone({wave:`triangle`,freq:i(-12),freqEnd:i(-19),delay:r,duration:.08,volume:.25}),e.noise({delay:r,duration:.05,volume:.08,cutoff:1800});break;case`hardDrop`:e.noise({delay:r,duration:.14,volume:.25,cutoff:3e3,cutoffEnd:200}),e.tone({wave:`sine`,freq:i(-17),freqEnd:i(-29),delay:r,duration:.16,volume:.4});break;case`lineClear`:[0,4,7,12].forEach((t,n)=>e.tone({wave:`square`,freq:i(t),delay:r+n*.045,duration:.12,volume:.1}));break;case`cascadeStep`:e.tone({wave:`triangle`,freq:i(-5),freqEnd:i(2),delay:r,duration:.12,volume:.18}),e.noise({delay:r,duration:.1,volume:.06,cutoff:900});break;case`forgeRise`:{let t=R.forgeRiseSeconds;e.tone({wave:`sawtooth`,freq:i(-24),freqEnd:i(-5),delay:r,duration:t,volume:.12,attack:t*.8}),e.tone({wave:`square`,freq:i(-17),freqEnd:i(2),delay:r,duration:t,volume:.06,attack:t*.8}),e.noise({delay:r,duration:t,volume:.1,cutoff:300,cutoffEnd:5e3});break}case`forgeImpact`:e.tone({wave:`sine`,freq:i(-33),freqEnd:i(-45),delay:r,duration:.45,volume:.6}),e.noise({delay:r,duration:.35,volume:.4,cutoff:6e3,cutoffEnd:120}),[12,19,24,28,31].forEach((t,n)=>e.tone({wave:`triangle`,freq:i(t),delay:r+.02+n*.03,duration:.9,volume:.09})),e.tone({wave:`square`,freq:i(36),delay:r+.05,duration:.5,volume:.04});break;case`steelClank`:e.noise({delay:r,duration:.04,volume:.14,cutoff:9e3,cutoffEnd:3e3}),e.tone({wave:`square`,freq:i(19),delay:r,duration:.05,volume:.05}),e.tone({wave:`triangle`,freq:i(28),delay:r,duration:.4,volume:.07}),e.tone({wave:`triangle`,freq:i(33.5),delay:r,duration:.3,volume:.05});break;case`heavyThud`:e.tone({wave:`sine`,freq:i(-24),freqEnd:i(-34),delay:r,duration:.2,volume:.45}),e.noise({delay:r,duration:.16,volume:.28,cutoff:700,cutoffEnd:90});break;case`scorePop`:e.tone({wave:`sine`,freq:i(19),delay:r,duration:.09,volume:.15}),e.tone({wave:`sine`,freq:i(24),delay:r+.05,duration:.12,volume:.12});break;case`tally`:e.tone({wave:`square`,freq:i(12),delay:r,duration:.025,volume:.05});break;case`multHit`:e.tone({wave:`square`,freq:i(7),delay:r,duration:.07,volume:.09}),e.tone({wave:`square`,freq:i(14),delay:r+.02,duration:.09,volume:.07}),e.noise({delay:r,duration:.03,volume:.06,cutoff:5e3});break;case`totalThud`:{let t=n;e.tone({wave:`sine`,freq:Wo(Qo,-26-t),freqEnd:Wo(Qo,-38-t),delay:r,duration:.22+t*.05,volume:.45+t*.05}),e.noise({delay:r,duration:.12+t*.03,volume:.18+t*.03,cutoff:900,cutoffEnd:120}),t>=2&&[0,4,7,12].forEach((n,i)=>e.tone({wave:`triangle`,freq:Wo(Qo,12+n+(t-2)*2),delay:r+.03+i*.03,duration:.25,volume:.07})),t>=4&&e.tone({wave:`square`,freq:Wo(Qo,24),freqEnd:Wo(Qo,31),delay:r+.15,duration:.3,volume:.05});break}case`shatter`:e.noise({delay:r,duration:.18,volume:.14,cutoff:3e3+n*350,cutoffEnd:600}),e.tone({wave:`triangle`,freq:i(24),freqEnd:i(31),delay:r,duration:.08,volume:.05});break;case`comboUp`:e.tone({wave:`sine`,freq:i(12),delay:r,duration:.28,volume:.16,attack:.003}),e.tone({wave:`triangle`,freq:i(24),delay:r,duration:.16,volume:.06,attack:.003});break;case`comboBreak`:e.tone({wave:`sawtooth`,freq:i(0),freqEnd:i(-12),delay:r,duration:.22,volume:.06}),e.noise({delay:r,duration:.2,volume:.05,cutoff:1200,cutoffEnd:200});break;case`introLevel`:[0,7,12].forEach((t,n)=>e.tone({wave:`square`,freq:i(t),delay:r+n*.06,duration:.14,volume:.07}));break;case`introFinale`:[0,4,7,12].forEach((t,n)=>e.tone({wave:`square`,freq:i(t),delay:r+n*.07,duration:.12,volume:.08})),[12,16,19,24].forEach(t=>e.tone({wave:`triangle`,freq:i(t),delay:r+.3,duration:.6,volume:.07})),e.noise({delay:r+.3,duration:.25,volume:.06,cutoff:7e3,cutoffEnd:2e3});break;case`introBoss`:[0,.32].forEach(t=>{e.tone({wave:`sine`,freq:i(-31),freqEnd:i(-38),delay:r+t,duration:.3,volume:.5}),e.noise({delay:r+t,duration:.16,volume:.2,cutoff:700,cutoffEnd:100})}),[-12,-9,-5].forEach(t=>e.tone({wave:`sawtooth`,freq:i(t),delay:r+.62,duration:.5,volume:.06}));break;case`countdown`:e.tone({wave:`square`,freq:i(5),delay:r,duration:.05,volume:.06});break;case`countdownUrgent`:e.tone({wave:`sine`,freq:i(-29),freqEnd:i(-34),delay:r,duration:.12,volume:.4}),e.tone({wave:`square`,freq:i(12),delay:r,duration:.06,volume:.08});break;case`finalBlow`:e.tone({wave:`sine`,freq:i(-36),freqEnd:i(-48),delay:r,duration:1.2,volume:.7}),e.noise({delay:r,duration:.9,volume:.4,cutoff:4e3,cutoffEnd:60}),e.tone({wave:`triangle`,freq:i(12),freqEnd:i(36),delay:r+.5,duration:.9,volume:.06,attack:.6});break;case`targetMet`:[0,4,7,12,16].forEach((t,n)=>e.tone({wave:`square`,freq:i(t+12),delay:r+n*.05,duration:.18,volume:.07}));break;case`money`:e.tone({wave:`square`,freq:i(19),delay:r,duration:.07,volume:.08}),e.tone({wave:`square`,freq:i(24),delay:r+.07,duration:.18,volume:.08});break;case`buy`:[12,16,19,24].forEach((t,n)=>e.tone({wave:`square`,freq:i(t),delay:r+n*.04,duration:.1,volume:.07}));break;case`refuse`:e.tone({wave:`sawtooth`,freq:i(-10),delay:r,duration:.09,volume:.08}),e.tone({wave:`sawtooth`,freq:i(-11),delay:r+.1,duration:.14,volume:.08});break;case`swap`:e.tone({wave:`triangle`,freq:i(5),freqEnd:i(0),delay:r,duration:.06,volume:.12}),e.tone({wave:`triangle`,freq:i(0),freqEnd:i(5),delay:r+.05,duration:.06,volume:.12});break;case`consumable`:e.tone({wave:`sine`,freq:i(0),freqEnd:i(24),delay:r,duration:.25,volume:.15});break;case`garbageQueued`:e.tone({wave:`sawtooth`,freq:i(-14),delay:r,duration:.1,volume:.1}),e.tone({wave:`sawtooth`,freq:i(-14),delay:r+.13,duration:.1,volume:.1});break;case`garbageSent`:e.tone({wave:`square`,freq:i(0),freqEnd:i(12),delay:r,duration:.12,volume:.05});break;case`garbageLanded`:e.noise({delay:r,duration:.25,volume:.25,cutoff:600,cutoffEnd:80}),e.tone({wave:`sine`,freq:i(-24),delay:r,duration:.25,volume:.35});break;case`specialAttack`:e.tone({wave:`sawtooth`,freq:i(-12),freqEnd:i(-24),delay:r,duration:.5,volume:.15}),e.tone({wave:`sawtooth`,freq:i(-11),freqEnd:i(-23),delay:r,duration:.5,volume:.12});break;case`bossDefeated`:[0,4,7,12,16,19,24].forEach((t,n)=>e.tone({wave:`square`,freq:i(t),delay:r+n*.07,duration:.3,volume:.1}));break;case`levelClear`:[0,7,12,16].forEach((t,n)=>e.tone({wave:`triangle`,freq:i(t),delay:r+n*.1,duration:.35,volume:.18}));break;case`levelFail`:[0,-3,-6,-12].forEach((t,n)=>e.tone({wave:`triangle`,freq:i(t-5),delay:r+n*.14,duration:.3,volume:.18}));break;case`menuMove`:e.tone({wave:`square`,freq:i(17),delay:r,duration:.025,volume:.05});break;case`menuSelect`:e.tone({wave:`square`,freq:i(12),delay:r,duration:.05,volume:.07}),e.tone({wave:`square`,freq:i(19),delay:r+.05,duration:.07,volume:.07});break;case`menuBack`:e.tone({wave:`square`,freq:i(12),freqEnd:i(5),delay:r,duration:.07,volume:.06});break;case`pause`:e.tone({wave:`triangle`,freq:i(7),delay:r,duration:.08,volume:.12}),e.tone({wave:`triangle`,freq:i(0),delay:r+.08,duration:.12,volume:.12})}}var z={ink:723474,letterbox:526093,night:1315366,deep:1841715,well:855065,grid:1513003,spawn:1183778,slate:2762824,slateLight:3815266,frame:5920400,frameLight:0x9a96d0,mist:0xa29fc8,white:0xf6f3ff,goldLight:0xfff0a0,gold:0xffc93a,goldDark:0xb8730f,good:6283402,goodDark:2062916,warn:0xff5a4e,warnDark:8000548,warnHot:0xffb4a6,money:0xffd84a,cyan:6478079,cyanDark:1923722,magenta:0xd05ee0,magentaDark:4854864,amber:0xf2a23a,metalLight:0xc4cad8,metal:8028822,metalDark:3817296,skinLight:1578e4,skin:0xc8906a,skinDark:8014394},es={red:{light:0xe898a6,base:0xd9546a,dark:3280407,mark:1771533},orange:{light:0xecb99d,base:0xe08a5c,dark:3414284,mark:1838599},yellow:{light:0xe8d49c,base:0xd8b85a,dark:3286538,mark:1774853},green:{light:9227968,base:4173462,dark:599585,mark:333074},blue:{light:9810650,base:5210050,dark:858159,mark:462106},purple:{light:0xc2a6de,base:0x9a6ac8,dark:2101298,mark:1116443}},ts={light:0xaeabc0,base:7828622,dark:4539226,mark:2894398},ns={light:7104644,base:4867935,dark:2762810,mark:1381151},rs={light:9073768,base:6179654,dark:3483688,mark:1708564},is={light:0xe6fbff,base:7330047,dark:4870856,mark:1843034},as={light:0xfff0a0,base:0xff8a2a,dark:0xc2321e,mark:2757138},os={time:z.cyan,color:0x9a6ac8,typing:z.gold,control:z.good,speed:z.warn,deck:z.amber},ss={ember:0xc2410c,molten:0xff7a1a,hot:0xffc46b,white:0xfffaf0},cs=[ss.white,ss.hot,ss.molten,ss.ember,z.goldLight],ls=[z.white,z.goldLight,z.gold,z.cyan];function us(e){return[e>>16&255,e>>8&255,e&255]}function ds(e,t,n){let r=us(e),i=us(t),a=0;for(let e=0;e<3;e++)a=a<<8|Math.round((r[e]??0)+((i[e]??0)-(r[e]??0))*n);return a}var fs={totalMs:2100,freezeMs:160,slowUntilMs:1150,slowScale:.3,rampUntilMs:1550,rowStepMs:12,coinsAtMs:40,coins:16,flashFadeMs:120};function ps(e,t){if(t||e>=fs.rampUntilMs)return 1;if(e<fs.freezeMs)return 0;if(e<fs.slowUntilMs)return fs.slowScale;let n=(e-fs.slowUntilMs)/(fs.rampUntilMs-fs.slowUntilMs);return fs.slowScale+(1-fs.slowScale)*n}function ms(e,t,n,r){return e===`bossFight`?{title:`BOSS FIGHT`,subtext:r.toUpperCase(),color:z.warn,sting:`introBoss`}:t>=2?{title:`FINAL LEVEL`,subtext:`REACH ${n}`,color:z.gold,sting:`introFinale`}:{title:`LEVEL ${t}`,subtext:`REACH ${n}`,color:z.cyan,sting:`introLevel`}}function hs(e,t){return t<e&&t>0&&t<=10?t:0}var B={a:0,b:1,x:2,y:3,leftShoulder:4,rightShoulder:5,leftTrigger:6,rightTrigger:7,back:8,start:9,up:12,down:13,left:14,right:15},gs={0:`A`,1:`B`,2:`X`,3:`Y`,4:`LB`,5:`RB`,6:`LT`,7:`RT`,8:`Back`,9:`Start`,10:`LS`,11:`RS`,12:`Up`,13:`Down`,14:`Left`,15:`Right`},_s={[B.left]:`moveLeft`,[B.right]:`moveRight`,[B.down]:`softDrop`,[B.up]:`hardDrop`,[B.a]:`rotateCw`,[B.b]:`rotateCcw`,[B.leftShoulder]:`swap`,[B.rightShoulder]:`swap2`,[B.leftTrigger]:`consumable1`,[B.rightTrigger]:`consumable2`,[B.back]:`inspect`,[B.start]:`pause`},vs={triggerThreshold:.5,stickThreshold:.6,menuRepeatDelay:300,menuRepeatInterval:90},ys=17;function bs(e){let t=[];for(let n=0;n<ys;n++){let r=e.buttons[n];t.push(r!==void 0&&(r.pressed||r.value>=vs.triggerThreshold))}let n=e.axes[0]??0,r=e.axes[1]??0;return Math.abs(n)>=Math.abs(r)?(n<=-vs.stickThreshold&&(t[B.left]=!0),n>=vs.stickThreshold&&(t[B.right]=!0)):(r<=-vs.stickThreshold&&(t[B.up]=!0),r>=vs.stickThreshold&&(t[B.down]=!0)),t}function xs(e,t){let n=[],r=[],i=Math.max(e.length,t.length);for(let a=0;a<i;a++){let i=e[a]===!0,o=t[a]===!0;o&&!i?n.push(a):i&&!o&&r.push(a)}return{pressed:n,released:r}}var Ss={[B.a]:{kind:`select`},[B.b]:{kind:`back`},[B.start]:{kind:`back`}},Cs=[[B.up,{kind:`move`,direction:`up`}],[B.down,{kind:`move`,direction:`down`}],[B.left,{kind:`move`,direction:`left`}],[B.right,{kind:`move`,direction:`right`}]],ws=class{hub;bindings;previous=[];menuHeld=null;menuRepeatMs=0;constructor(e,t=_s){this.hub=e,this.bindings=t}setBindings(e){for(let e=0;e<this.previous.length;e++)this.hub.release(`pad:${e}`);this.bindings=e}poll(e,t,n){let r=e.find(e=>e!==null&&e.connected),i=r?bs(r):[],{pressed:a,released:o}=xs(this.previous,i);this.previous=i;for(let e of o)this.hub.release(`pad:${e}`);if(n)for(let e of a){let t=this.bindings[String(e)];t&&this.hub.press(t,`pad:${e}`)}return{menuKeys:this.menuKeys(i,a,t),pressed:a}}menuKeys(e,t,n){let r=[];for(let e of t){let t=Ss[e];t&&r.push(t)}let i=Cs.find(([e])=>t.includes(e));if(i)this.menuHeld=i[0],this.menuRepeatMs=vs.menuRepeatDelay,r.push(i[1]);else if(this.menuHeld!==null){if(e[this.menuHeld]!==!0)this.menuHeld=null;else if(this.menuRepeatMs-=n,this.menuRepeatMs<=0){this.menuRepeatMs+=vs.menuRepeatInterval;let e=Cs.find(([e])=>e===this.menuHeld);e&&r.push(e[1])}}return r}};function Ts(){return{held:[],nextRepeatAt:null}}function Es(e,t,n,r){let i=e.held[e.held.length-1],a=[];if(i===void 0||e.nextRepeatAt===null)return a;for(;n?e.nextRepeatAt<=t:e.nextRepeatAt<t;)a.push({at:e.nextRepeatAt,type:`move`,direction:i}),e.nextRepeatAt+=r.autoRepeatInterval;return a}function Ds(e,t,n,r){if(e.held.includes(t))return[];let i=Es(e,n,!1,r);return e.held.push(t),e.nextRepeatAt=n+r.autoRepeatDelay,i.push({at:n,type:`move`,direction:t}),i}function Os(e,t,n,r){if(!e.held.includes(t))return[];let i=e.held[e.held.length-1]===t,a=i?Es(e,n,!1,r):[];return e.held=e.held.filter(e=>e!==t),e.held.length===0?e.nextRepeatAt=null:i&&(e.nextRepeatAt=n+r.autoRepeatDelay),a}function ks(e,t,n){return Es(e,t,!0,n)}function As(e){e.held=[],e.nextRepeatAt=null}var js=[`moveLeft`,`moveRight`,`rotateCw`,`rotateCcw`,`softDrop`,`hardDrop`,`swap`,`swap2`,`consumable1`,`consumable2`,`inspect`,`pause`,`confirm`,`restart`];function Ms(e){return e===`pause`||e===`confirm`||e===`restart`}function Ns(e,t,n){if(e===`softDrop`)return[{at:n,type:`softDrop`,isPressed:t}];if(!t)return[];switch(e){case`rotateCw`:return[{at:n,type:`rotate`,direction:1}];case`rotateCcw`:return[{at:n,type:`rotate`,direction:-1}];case`hardDrop`:return[{at:n,type:`hardDrop`}];case`swap`:return[{at:n,type:`swap`,slotIndex:0}];case`swap2`:return[{at:n,type:`swap`,slotIndex:1}];case`consumable1`:return[{at:n,type:`useConsumable`,slotIndex:0}];case`consumable2`:return[{at:n,type:`useConsumable`,slotIndex:1}];default:return[]}}var Ps=Object.freeze([]),Fs=class{clock;onCommand;timing;queue=[];repeat=Ts();held=new Map;isEnabled=!0;interceptor=null;listener=null;constructor(e,t,n=Fa){this.clock=e,this.onCommand=t,this.timing=n}setTiming(e){this.timing={autoRepeatDelay:e.autoRepeatDelay,autoRepeatInterval:e.autoRepeatInterval}}setEnabled(e){e||this.releaseAll(),this.isEnabled=e}get enabled(){return this.isEnabled}setInterceptor(e){this.interceptor=e}press(e,t){if(Ms(e)){this.onCommand(e);return}if(!this.isEnabled||this.held.has(t)||this.interceptor?.(e))return;let n=this.isHeld(e);this.held.set(t,e),n||this.emit(e,!0)}release(e){let t=this.held.get(e);t!==void 0&&(this.held.delete(e),this.isEnabled&&!this.isHeld(t)&&this.emit(t,!1))}tap(e){this.press(e,`tap`),this.release(`tap`)}drain(e){let t=this.isEnabled&&this.repeat.held.length>0&&this.repeat.nextRepeatAt!==null;if(this.queue.length===0&&!t)return Ps;let n=this.queue;if(this.queue=[],t)for(let t of ks(this.repeat,e,this.timing))this.listener?.(t),n.push(t);return n}releaseAll(){let e=this.isHeld(`softDrop`);this.held.clear(),As(this.repeat),this.queue=[],e&&this.isEnabled&&this.queue.push({at:this.clock(),type:`softDrop`,isPressed:!1})}isHeld(e){for(let t of this.held.values())if(t===e)return!0;return!1}emit(e,t){let n=this.clock(),r;if(e===`moveLeft`||e===`moveRight`){let i=e===`moveLeft`?-1:1;r=t?Ds(this.repeat,i,n,this.timing):Os(this.repeat,i,n,this.timing)}else r=Ns(e,t,n);for(let e of r)this.listener?.(e),this.queue.push(e)}},Is={ArrowLeft:`moveLeft`,ArrowRight:`moveRight`,ArrowUp:`rotateCw`,KeyX:`rotateCw`,KeyZ:`rotateCcw`,ArrowDown:`softDrop`,Space:`hardDrop`,KeyC:`swap`,ShiftLeft:`swap`,ShiftRight:`swap`,KeyV:`swap2`,Digit1:`consumable1`,Digit2:`consumable2`,KeyI:`inspect`,Escape:`pause`,Enter:`confirm`,NumpadEnter:`confirm`,KeyR:`restart`},Ls=class{hub;bindings;onKeyDown=e=>{this.handleKey(e,!0)};onKeyUp=e=>{this.handleKey(e,!1)};onBlur=()=>{this.hub.releaseAll()};constructor(e,t=Is){this.hub=e,this.bindings=t}setBindings(e){this.hub.releaseAll(),this.bindings=e}attach(e){e.addEventListener(`keydown`,this.onKeyDown),e.addEventListener(`keyup`,this.onKeyUp),e.addEventListener(`blur`,this.onBlur)}detach(e){e.removeEventListener(`keydown`,this.onKeyDown),e.removeEventListener(`keyup`,this.onKeyUp),e.removeEventListener(`blur`,this.onBlur)}handleKey(e,t){let n=this.bindings[e.code];if(!n||(e.preventDefault(),t&&e.repeat))return;let r=`key:${e.code}`;t?this.hub.press(n,r):this.hub.release(r)}},Rs={ArrowUp:{kind:`move`,direction:`up`},ArrowDown:{kind:`move`,direction:`down`},ArrowLeft:{kind:`move`,direction:`left`},ArrowRight:{kind:`move`,direction:`right`},KeyW:{kind:`move`,direction:`up`},KeyS:{kind:`move`,direction:`down`},KeyA:{kind:`move`,direction:`left`},KeyD:{kind:`move`,direction:`right`},Enter:{kind:`select`},NumpadEnter:{kind:`select`},Space:{kind:`select`},Escape:{kind:`back`},Backspace:{kind:`back`}};function zs(e){let t=/^(?:Digit|Numpad)([1-9])$/.exec(e);return t?{kind:`number`,value:Number(t[1])}:Rs[e]??null}var Bs=[`tap`,`swipeDown`,`swipeUp`],Vs={tap:`rotateCw`,swipeDown:`hardDrop`,swipeUp:null},Hs=[`rotateCw`,`rotateCcw`,`hardDrop`,`swap`,`swap2`,null],Us={tapSlopCells:.5,tapMaxMs:250,dragCellsPerColumn:1,softDropStartCells:1,swipeMinCells:2,swipeMinCellsPerSecond:20,swipeWindowMs:80};function Ws(e){return{start:e,anchorX:e.x,axis:`undecided`,isSoftDropping:!1,recent:[e]}}function Gs(e,t,n,r=Us){for(e.recent.push(t);e.recent.length>2&&(e.recent[1]?.t??t.t)<t.t-r.swipeWindowMs;)e.recent.shift();let i=t.x-e.start.x,a=t.y-e.start.y;if(e.axis===`undecided`){if(Math.abs(i)<r.tapSlopCells*n&&Math.abs(a)<r.tapSlopCells*n)return[];e.axis=Math.abs(i)>=Math.abs(a)?`horizontal`:a>0?`down`:`up`}let o=[];if(e.axis===`horizontal`){let i=r.dragCellsPerColumn*n;for(;t.x-e.anchorX>=i;)e.anchorX+=i,o.push(`moveRight`);for(;e.anchorX-t.x>=i;)e.anchorX-=i,o.push(`moveLeft`)}else e.axis===`down`&&!e.isSoftDropping&&a>=r.softDropStartCells*n&&(e.isSoftDropping=!0,o.push(`softDropStart`));return o}function Ks(e,t,n,r=Us){let i=Gs(e,t,n,r);return e.axis===`undecided`?(t.t-e.start.t<=r.tapMaxMs&&i.push(`tap`),i):(e.isSoftDropping&&(e.isSoftDropping=!1,i.push(`softDropEnd`)),e.axis===`down`&&qs(e,t,n,r,1)&&i.push(`swipeDown`),e.axis===`up`&&qs(e,t,n,r,-1)&&i.push(`swipeUp`),i)}function qs(e,t,n,r,i){if(i*(t.y-e.start.y)<r.swipeMinCells*n)return!1;let a=e.recent[0],o=a&&a.t<t.t?a:e.start,s=Math.max(1,t.t-o.t);return i*(t.y-o.y)/n/s*1e3>=r.swipeMinCellsPerSecond}var Js=`touch:softDrop`;function Ys(e,t,n=Vs){switch(t){case`softDropStart`:e.press(`softDrop`,Js);break;case`softDropEnd`:e.release(Js);break;case`moveLeft`:case`moveRight`:e.tap(t);break;default:{let r=n[t];r&&e.tap(r)}}}var Xs=`touch:inspect`,Zs=class{hub;cellPx;isActive;gesture=null;pointerId=-1;isMouse=!1;wasActiveAtDown=!1;hasSeenTouch=!1;onIdleTap=null;inspectArea=null;inspectPointerId=-1;bindings=Vs;onDown=e=>{e.pointerType===`touch`&&(this.hasSeenTouch=!0),this.gesture||this.inspectPointerId!==-1||(this.isActive()&&this.inspectArea?.(e.clientX,e.clientY)?(this.inspectPointerId=e.pointerId,this.hub.press(`inspect`,Xs)):(this.pointerId=e.pointerId,this.isMouse=e.pointerType===`mouse`,this.wasActiveAtDown=this.isActive(),this.gesture=Ws(this.sample(e))))};onMove=e=>{if(this.gesture&&e.pointerId===this.pointerId&&this.isPlaying())for(let t of Gs(this.gesture,this.sample(e),this.cellPx()))Ys(this.hub,t,this.bindings)};onUp=e=>{if(e.pointerId===this.inspectPointerId){this.inspectPointerId=-1,this.hub.release(Xs);return}let t=this.gesture;if(!t||e.pointerId!==this.pointerId)return;this.gesture=null;let n=Ks(t,this.sample(e),this.cellPx());if(this.isPlaying())for(let e of n)Ys(this.hub,e,this.bindings);else!this.wasActiveAtDown&&!this.isActive()&&n.includes(`tap`)&&this.onIdleTap?.()};onCancel=()=>{this.gesture=null,this.inspectPointerId=-1,this.hub.release(Xs),this.hub.release(Js)};constructor(e,t,n){this.hub=e,this.cellPx=t,this.isActive=n}setBindings(e){this.bindings=e}attach(e){e.style.touchAction=`none`,e.addEventListener(`pointerdown`,this.onDown),e.addEventListener(`pointermove`,this.onMove),e.addEventListener(`pointerup`,this.onUp),e.addEventListener(`pointercancel`,this.onCancel)}isPlaying(){return!this.isMouse&&this.wasActiveAtDown&&this.isActive()}sample(e){return{x:e.clientX,y:e.clientY,t:e.timeStamp}}},Qs={extension:{type:l.Environment,name:`browser`,priority:-1},test:()=>!0,load:async()=>{await fa(()=>import(`./browserAll-BTHwTYjI.js`),__vite__mapDeps([0,1,2,3]),import.meta.url)}},$s={extension:{type:l.Environment,name:`webworker`,priority:0},test:()=>typeof self<`u`&&self.WorkerGlobalScope!==void 0,load:async()=>{await fa(()=>import(`./webworkerAll-CUMZRT-f.js`),__vite__mapDeps([4,1,2,3]),import.meta.url)}};function ec(e,t,n){let{width:r,height:i}=n.orig,a=n.trim;if(a){let n=a.width,o=a.height;e.minX=a.x-t._x*r,e.maxX=e.minX+n,e.minY=a.y-t._y*i,e.maxY=e.minY+o}else e.minX=-t._x*r,e.maxX=e.minX+r,e.minY=-t._y*i,e.maxY=e.minY+i}var tc=class extends mr{constructor(e){super(e),this.canBundle=!0,this.allowChildren=!1,this._roundPixels=0,this._lastUsed=-1,this._gpuData=Object.create(null),this.autoGarbageCollect=!0,this._gcLastUsed=-1,this._bounds=new hn(0,1,0,0),this._boundsDirty=!0,this.autoGarbageCollect=e.autoGarbageCollect??!0}get bounds(){return this._boundsDirty&&=(this.updateBounds(),!1),this._bounds}get roundPixels(){return!!this._roundPixels}set roundPixels(e){this._roundPixels=+!!e}containsPoint(e){let t=this.bounds,{x:n,y:r}=e;return n>=t.minX&&n<=t.maxX&&r>=t.minY&&r<=t.maxY}onViewUpdate(){if(this._didViewChangeTick++,this._boundsDirty=!0,this.didViewUpdate)return;this.didViewUpdate=!0;let e=this.renderGroup||this.parentRenderGroup;e&&e.onChildViewUpdate(this)}unload(){this.emit(`unload`,this);for(let e in this._gpuData)this._gpuData[e]?.destroy();this._gpuData=Object.create(null),this.onViewUpdate()}destroy(e){this.unload(),super.destroy(e),this._bounds=null}collectRenderablesSimple(e,t,n){let{renderPipes:r}=t;r.blendMode.pushBlendMode(this,this.groupBlendMode,e);let i=r[this.renderPipeId];i?.addRenderable&&i.addRenderable(this,e),this.didViewUpdate=!1;let a=this.children,o=a.length;for(let r=0;r<o;r++)a[r].collectRenderables(e,t,n);r.blendMode.popBlendMode(e)}},nc=class e extends tc{constructor(e=N.EMPTY){e instanceof N&&(e={texture:e});let{texture:t=N.EMPTY,anchor:n,roundPixels:r,width:i,height:a,...o}=e;super({label:`Sprite`,...o}),this.renderPipeId=`sprite`,this.batched=!0,this._visualBounds={minX:0,maxX:1,minY:0,maxY:0},this._anchor=new $t({_onUpdate:()=>{this.onViewUpdate()}}),n?this.anchor=n:t.defaultAnchor&&(this.anchor=t.defaultAnchor),this.texture=t,this.allowChildren=!1,this.roundPixels=r??!1,i!==void 0&&(this.width=i),a!==void 0&&(this.height=a)}static from(t,n=!1){return t instanceof N?new e(t):new e(N.from(t,n))}set texture(e){e||=N.EMPTY;let t=this._texture;t!==e&&(t&&t.dynamic&&t.off(`update`,this.onViewUpdate,this),e.dynamic&&e.on(`update`,this.onViewUpdate,this),this._texture=e,this._width&&this._setWidth(this._width,this._texture.orig.width),this._height&&this._setHeight(this._height,this._texture.orig.height),this.onViewUpdate())}get texture(){return this._texture}get visualBounds(){return ec(this._visualBounds,this._anchor,this._texture),this._visualBounds}get sourceBounds(){return A(`8.6.1`,`Sprite.sourceBounds is deprecated, use visualBounds instead.`),this.visualBounds}updateBounds(){let e=this._anchor,t=this._texture,n=this._bounds,{width:r,height:i}=t.orig;n.minX=-e._x*r,n.maxX=n.minX+r,n.minY=-e._y*i,n.maxY=n.minY+i}destroy(e=!1){if(super.destroy(e),typeof e==`boolean`?e:e?.texture){let t=typeof e==`boolean`?e:e?.textureSource;this._texture.destroy(t)}this._texture=null,this._visualBounds=null,this._bounds=null,this._anchor=null}get anchor(){return this._anchor}set anchor(e){typeof e==`number`?this._anchor.set(e):this._anchor.copyFrom(e)}get width(){return Math.abs(this.scale.x)*this._texture.orig.width}set width(e){this._setWidth(e,this._texture.orig.width),this._width=e}get height(){return Math.abs(this.scale.y)*this._texture.orig.height}set height(e){this._setHeight(e,this._texture.orig.height),this._height=e}getSize(e){return e||={},e.width=Math.abs(this.scale.x)*this._texture.orig.width,e.height=Math.abs(this.scale.y)*this._texture.orig.height,e}setSize(e,t){typeof e==`object`?(t=e.height??e.width,e=e.width):t??=e,e!==void 0&&this._setWidth(e,this._texture.orig.width),t!==void 0&&this._setHeight(t,this._texture.orig.height)}},rc=new hn;function ic(e,t,n){let r=rc;e.measurable=!0,bn(e,n,r),t.addBoundsMask(r),e.measurable=!1}function ac(e,t,n){let r=_n.get();e.measurable=!0;let i=gn.get().identity();On(e,r,oc(e,n,i)),e.measurable=!1,t.addBoundsMask(r),gn.return(i),_n.return(r)}function oc(e,t,n){return e?(e!==t&&(oc(e.parent,t,n),e.updateLocalTransform(),n.append(e.localTransform)),n):(k(`Mask bounds, renderable is not inside the root container`),n)}var sc=class{constructor(e){this.priority=0,this.inverse=!1,this.channel=`red`,this.pipe=`alphaMask`,e?.mask&&this.init(e.mask)}init(e){this.mask=e,this.renderMaskToTexture=!(e instanceof nc),this.mask.renderable=this.renderMaskToTexture,this.mask.includeInBuild=!this.renderMaskToTexture,this.mask.measurable=!1}reset(){this.mask!==null&&(this.mask.measurable=!0,this.mask=null)}addBounds(e,t){this.inverse||ic(this.mask,e,t)}addLocalBounds(e,t){ac(this.mask,e,t)}containsPoint(e,t){return t(this.mask,e)}destroy(){this.reset()}static test(e){return e instanceof nc}};sc.extension=l.MaskEffect;var cc=class{constructor(e){this.priority=0,this.pipe=`colorMask`,e?.mask&&this.init(e.mask)}init(e){this.mask=e}destroy(){}static test(e){return typeof e==`number`}};cc.extension=l.MaskEffect;var lc=class{constructor(e){this.priority=0,this.pipe=`stencilMask`,e?.mask&&this.init(e.mask)}init(e){this.mask=e,this.mask.includeInBuild=!1,this.mask.measurable=!1}reset(){this.mask!==null&&(this.mask.measurable=!0,this.mask.includeInBuild=!0,this.mask=null)}addBounds(e,t){ic(this.mask,e,t)}addLocalBounds(e,t){ac(this.mask,e,t)}containsPoint(e,t){return t(this.mask,e)}destroy(){this.reset()}static test(e){return e instanceof mr}};lc.extension=l.MaskEffect;var uc={createCanvas:(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n},createImage:()=>new Image,getCanvasRenderingContext2D:()=>CanvasRenderingContext2D,getWebGLRenderingContext:()=>WebGLRenderingContext,getNavigator:()=>navigator,getBaseUrl:()=>document.baseURI??window.location.href,getFontFaceSet:()=>document.fonts,fetch:(e,t)=>fetch(e,t),parseXML:e=>new DOMParser().parseFromString(e,`text/xml`)},dc={get(){return uc},set(e){uc=e}},fc=class extends De{constructor(e){e.resource||=dc.get().createCanvas(),e.width||(e.width=e.resource.width,e.autoDensity||(e.width/=e.resolution)),e.height||(e.height=e.resource.height,e.autoDensity||(e.height/=e.resolution)),super(e),this.uploadMethodId=`image`,this.autoDensity=e.autoDensity,this.resizeCanvas(),this.transparent=!!e.transparent}resizeCanvas(){this.autoDensity&&`style`in this.resource&&(this.resource.style.width=`${this.width}px`,this.resource.style.height=`${this.height}px`),(this.resource.width!==this.pixelWidth||this.resource.height!==this.pixelHeight)&&(this.resource.width=this.pixelWidth,this.resource.height=this.pixelHeight)}resize(e=this.width,t=this.height,n=this._resolution){let r=super.resize(e,t,n);return r&&this.resizeCanvas(),r}static test(e){return globalThis.HTMLCanvasElement&&e instanceof HTMLCanvasElement||globalThis.OffscreenCanvas&&e instanceof OffscreenCanvas}get context2D(){return this._context2D||=this.resource.getContext(`2d`)}};fc.extension=l.TextureSource;var pc=class extends De{constructor(e){super(e),this.uploadMethodId=`image`,this.autoGarbageCollect=!0}static test(e){return globalThis.HTMLImageElement&&e instanceof HTMLImageElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||globalThis.VideoFrame&&e instanceof VideoFrame}};pc.extension=l.TextureSource;var mc=(e=>(e[e.INTERACTION=50]=`INTERACTION`,e[e.HIGH=25]=`HIGH`,e[e.NORMAL=0]=`NORMAL`,e[e.LOW=-25]=`LOW`,e[e.UTILITY=-50]=`UTILITY`,e))(mc||{}),hc=class{constructor(e,t=null,n=0,r=!1){this.next=null,this.previous=null,this._destroyed=!1,this._fn=e,this._context=t,this.priority=n,this._once=r}match(e,t=null){return this._fn===e&&this._context===t}emit(e){this._fn&&(this._context?this._fn.call(this._context,e):this._fn(e));let t=this.next;return this._once&&this.destroy(!0),this._destroyed&&(this.next=null),t}connect(e){this.previous=e,e.next&&(e.next.previous=this),this.next=e.next,e.next=this}destroy(e=!1){this._destroyed=!0,this._fn=null,this._context=null,this.previous&&(this.previous.next=this.next),this.next&&(this.next.previous=this.previous);let t=this.next;return this.next=e?null:t,this.previous=null,t}},gc=class e{constructor(){this.autoStart=!1,this.deltaTime=1,this.lastTime=-1,this.speed=1,this.started=!1,this._requestId=null,this._maxElapsedMS=100,this._minElapsedMS=0,this._protected=!1,this._lastFrame=-1,this._head=new hc(null,null,1/0),this.deltaMS=1/e.targetFPMS,this.elapsedMS=1/e.targetFPMS,this._tick=e=>{this._requestId=null,this.started&&(this.update(e),this.started&&this._requestId===null&&this._head.next&&(this._requestId=requestAnimationFrame(this._tick)))}}_requestIfNeeded(){this._requestId===null&&this._head.next&&(this.lastTime=performance.now(),this._lastFrame=this.lastTime,this._requestId=requestAnimationFrame(this._tick))}_cancelIfNeeded(){this._requestId!==null&&(cancelAnimationFrame(this._requestId),this._requestId=null)}_startIfPossible(){this.started?this._requestIfNeeded():this.autoStart&&this.start()}add(e,t,n=mc.NORMAL){return this._addListener(new hc(e,t,n))}addOnce(e,t,n=mc.NORMAL){return this._addListener(new hc(e,t,n,!0))}_addListener(e){let t=this._head.next,n=this._head;if(!t)e.connect(n);else{for(;t;){if(e.priority>t.priority){e.connect(n);break}n=t,t=t.next}e.previous||e.connect(n)}return this._startIfPossible(),this}remove(e,t){let n=this._head.next;for(;n;)n=n.match(e,t)?n.destroy():n.next;return this._head.next||this._cancelIfNeeded(),this}get count(){if(!this._head)return 0;let e=0,t=this._head;for(;t=t.next;)e++;return e}start(){this.started||(this.started=!0,this._requestIfNeeded())}stop(){this.started&&(this.started=!1,this._cancelIfNeeded())}destroy(){if(!this._protected){this.stop();let e=this._head.next;for(;e;)e=e.destroy(!0);this._head.destroy(),this._head=null}}update(t=performance.now()){let n;if(t>this.lastTime){if(n=this.elapsedMS=t-this.lastTime,n>this._maxElapsedMS&&(n=this._maxElapsedMS),n*=this.speed,this._minElapsedMS){let e=t-this._lastFrame|0;if(e<this._minElapsedMS)return;this._lastFrame=t-e%this._minElapsedMS}this.deltaMS=n,this.deltaTime=this.deltaMS*e.targetFPMS;let r=this._head,i=r.next;for(;i;)i=i.emit(this);r.next||this._cancelIfNeeded()}else this.deltaTime=this.deltaMS=this.elapsedMS=0;this.lastTime=t}get FPS(){return 1e3/this.elapsedMS}get minFPS(){return 1e3/this._maxElapsedMS}set minFPS(t){let n=Math.min(Math.max(0,t)/1e3,e.targetFPMS);this._maxElapsedMS=1/n,this._minElapsedMS&&t>this.maxFPS&&(this.maxFPS=t)}get maxFPS(){return this._minElapsedMS?Math.round(1e3/this._minElapsedMS):0}set maxFPS(e){e===0?this._minElapsedMS=0:(e<this.minFPS&&(this.minFPS=e),this._minElapsedMS=1/(e/1e3))}static get shared(){if(!e._shared){let t=e._shared=new e;t.autoStart=!0,t._protected=!0}return e._shared}static get system(){if(!e._system){let t=e._system=new e;t.autoStart=!0,t._protected=!0}return e._system}};gc.targetFPMS=.06;var _c=gc,vc;async function yc(){return vc??=(async()=>{let e=dc.get().createCanvas(1,1).getContext(`webgl`);if(!e)return`premultiply-alpha-on-upload`;let t=await new Promise(e=>{let t=document.createElement(`video`);t.onloadeddata=()=>e(t),t.onerror=()=>e(null),t.autoplay=!1,t.crossOrigin=`anonymous`,t.preload=`auto`,t.src=`data:video/webm;base64,GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQJChYECGFOAZwEAAAAAAAHTEU2bdLpNu4tTq4QVSalmU6yBoU27i1OrhBZUrmtTrIHGTbuMU6uEElTDZ1OsggEXTbuMU6uEHFO7a1OsggG97AEAAAAAAABZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVSalmoCrXsYMPQkBNgIRMYXZmV0GETGF2ZkSJiEBEAAAAAAAAFlSua8yuAQAAAAAAAEPXgQFzxYgAAAAAAAAAAZyBACK1nIN1bmSIgQCGhVZfVlA5g4EBI+ODhAJiWgDglLCBArqBApqBAlPAgQFVsIRVuYEBElTDZ9Vzc9JjwItjxYgAAAAAAAAAAWfInEWjh0VOQ09ERVJEh49MYXZjIGxpYnZweC12cDlnyKJFo4hEVVJBVElPTkSHlDAwOjAwOjAwLjA0MDAwMDAwMAAAH0O2dcfngQCgwqGggQAAAIJJg0IAABAAFgA4JBwYSgAAICAAEb///4r+AAB1oZ2mm+6BAaWWgkmDQgAAEAAWADgkHBhKAAAgIABIQBxTu2uRu4+zgQC3iveBAfGCAXHwgQM=`,t.load()});if(!t)return`premultiply-alpha-on-upload`;let n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n);let r=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.NONE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t);let i=new Uint8Array(4);return e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,i),e.deleteFramebuffer(r),e.deleteTexture(n),e.getExtension(`WEBGL_lose_context`)?.loseContext(),i[0]<=i[3]?`premultiplied-alpha`:`premultiply-alpha-on-upload`})(),vc}var bc=class e extends De{constructor(t){super(t),this.isReady=!1,this.uploadMethodId=`video`,t={...e.defaultOptions,...t},this._autoUpdate=!0,this._isConnectedToTicker=!1,this._updateFPS=t.updateFPS||0,this._msToNextUpdate=0,this.autoPlay=t.autoPlay!==!1,this.alphaMode=t.alphaMode??`premultiply-alpha-on-upload`,this._videoFrameRequestCallback=this._videoFrameRequestCallback.bind(this),this._videoFrameRequestCallbackHandle=null,this._load=null,this._resolve=null,this._reject=null,this._onCanPlay=this._onCanPlay.bind(this),this._onCanPlayThrough=this._onCanPlayThrough.bind(this),this._onError=this._onError.bind(this),this._onPlayStart=this._onPlayStart.bind(this),this._onPlayStop=this._onPlayStop.bind(this),this._onSeeked=this._onSeeked.bind(this),this._onLoadedMetadata=this._onLoadedMetadata.bind(this),t.autoLoad!==!1&&this.load()}updateFrame(){if(!this.destroyed){if(this._updateFPS){let e=_c.shared.elapsedMS*this.resource.playbackRate;this._msToNextUpdate=Math.floor(this._msToNextUpdate-e)}(!this._updateFPS||this._msToNextUpdate<=0)&&(this._msToNextUpdate=this._updateFPS?Math.floor(1e3/this._updateFPS):0),this.isValid&&this.update()}}_videoFrameRequestCallback(){this.updateFrame(),this._videoFrameRequestCallbackHandle=this.destroyed?null:this.resource.requestVideoFrameCallback(this._videoFrameRequestCallback)}get isValid(){return!!this.resource.videoWidth&&!!this.resource.videoHeight}async load(){if(this._load)return this._load;let e=this.resource,t=this.options;return(e.readyState===e.HAVE_ENOUGH_DATA||e.readyState===e.HAVE_FUTURE_DATA)&&e.width&&e.height&&(e.complete=!0),e.addEventListener(`play`,this._onPlayStart),e.addEventListener(`pause`,this._onPlayStop),e.addEventListener(`seeked`,this._onSeeked),this._isSourceReady()?this._mediaReady():(t.preload||e.addEventListener(`canplay`,this._onCanPlay),e.addEventListener(`canplaythrough`,this._onCanPlayThrough),e.addEventListener(`error`,this._onError,!0)),this.isValid||e.addEventListener(`loadedmetadata`,this._onLoadedMetadata),this.alphaMode=await yc(),this._load=new Promise((n,r)=>{this.isValid?n(this):(this._resolve=n,this._reject=r,t.preloadTimeoutMs!==void 0&&(this._preloadTimeout=setTimeout(()=>{this._onError(new ErrorEvent(`Preload exceeded timeout of ${t.preloadTimeoutMs}ms`))})),e.load())}),this._load}_onError(e){this.resource.removeEventListener(`error`,this._onError,!0),this.emit(`error`,e),this._reject&&(this._reject(e),this._reject=null,this._resolve=null)}_isSourcePlaying(){let e=this.resource;return!e.paused&&!e.ended}_isSourceReady(){return this.resource.readyState>2}_onPlayStart(){this._configureAutoUpdate()}_onPlayStop(){this._configureAutoUpdate()}_onSeeked(){this._autoUpdate&&!this._isSourcePlaying()&&(this._msToNextUpdate=0,this.updateFrame(),this._msToNextUpdate=0)}_onLoadedMetadata(){this.isValid&&this._mediaReady()}_onCanPlay(){this.resource.removeEventListener(`canplay`,this._onCanPlay),this._mediaReady()}_onCanPlayThrough(){this.resource.removeEventListener(`canplaythrough`,this._onCanPlayThrough),this._preloadTimeout&&=(clearTimeout(this._preloadTimeout),void 0),this._mediaReady()}_mediaReady(){let e=this.resource;this.isValid&&(this.isReady=!0,this.resize(e.videoWidth,e.videoHeight)),this._msToNextUpdate=0,this.updateFrame(),this._msToNextUpdate=0,this._resolve&&this.isValid&&(this._resolve(this),this._resolve=null,this._reject=null),this._isSourcePlaying()?this._onPlayStart():this.autoPlay&&this.resource.play()}destroy(){this._configureAutoUpdate();let e=this.resource;e&&(e.removeEventListener(`play`,this._onPlayStart),e.removeEventListener(`pause`,this._onPlayStop),e.removeEventListener(`seeked`,this._onSeeked),e.removeEventListener(`canplay`,this._onCanPlay),e.removeEventListener(`canplaythrough`,this._onCanPlayThrough),e.removeEventListener(`loadedmetadata`,this._onLoadedMetadata),e.removeEventListener(`error`,this._onError,!0),e.pause(),e.src=``,e.load()),super.destroy()}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,this._configureAutoUpdate())}get updateFPS(){return this._updateFPS}set updateFPS(e){e!==this._updateFPS&&(this._updateFPS=e,this._configureAutoUpdate())}_configureAutoUpdate(){this._autoUpdate&&this._isSourcePlaying()?!this._updateFPS&&this.resource.requestVideoFrameCallback?(this._isConnectedToTicker&&(_c.shared.remove(this.updateFrame,this),this._isConnectedToTicker=!1,this._msToNextUpdate=0),this._videoFrameRequestCallbackHandle===null&&(this._videoFrameRequestCallbackHandle=this.resource.requestVideoFrameCallback(this._videoFrameRequestCallback))):(this._videoFrameRequestCallbackHandle!==null&&(this.resource.cancelVideoFrameCallback(this._videoFrameRequestCallbackHandle),this._videoFrameRequestCallbackHandle=null),this._isConnectedToTicker||(_c.shared.add(this.updateFrame,this),this._isConnectedToTicker=!0,this._msToNextUpdate=0)):(this._videoFrameRequestCallbackHandle!==null&&(this.resource.cancelVideoFrameCallback(this._videoFrameRequestCallbackHandle),this._videoFrameRequestCallbackHandle=null),this._isConnectedToTicker&&(_c.shared.remove(this.updateFrame,this),this._isConnectedToTicker=!1,this._msToNextUpdate=0))}static test(e){return globalThis.HTMLVideoElement&&e instanceof HTMLVideoElement}};bc.extension=l.TextureSource,bc.defaultOptions={...De.defaultOptions,autoLoad:!0,autoPlay:!0,updateFPS:0,crossorigin:!0,loop:!1,muted:!0,playsinline:!0,preload:!1},bc.MIME_TYPES={ogv:`video/ogg`,mov:`video/quicktime`,m4v:`video/mp4`};var xc=bc,Sc=(e,t,n=!1)=>(Array.isArray(e)||(e=[e]),t?e.map(e=>typeof e==`string`||n?t(e):e):e),Cc=new class{constructor(){this._parsers=[],this._cache=new Map,this._cacheMap=new Map}reset(){this._cacheMap.clear(),this._cache.clear()}has(e){return this._cache.has(e)}get(e){let t=this._cache.get(e);return t||k(`[Assets] Asset id ${e} was not found in the Cache`),t}set(e,t){let n=Sc(e),r;for(let e=0;e<this.parsers.length;e++){let i=this.parsers[e];if(i.test(t)){r=i.getCacheableAssets(n,t);break}}let i=new Map(Object.entries(r||{}));r||n.forEach(e=>{i.set(e,t)});let a=[...i.keys()],o={cacheKeys:a,keys:n};n.forEach(e=>{this._cacheMap.set(e,o)}),a.forEach(e=>{let n=r?r[e]:t;this._cache.has(e)&&this._cache.get(e)!==n&&k(`[Cache] already has key:`,e),this._cache.set(e,i.get(e))})}remove(e){if(!this._cacheMap.has(e)){k(`[Assets] Asset id ${e} was not found in the Cache`);return}let t=this._cacheMap.get(e);t.cacheKeys.forEach(e=>{this._cache.delete(e)}),t.keys.forEach(e=>{this._cacheMap.delete(e)})}get parsers(){return this._parsers}},wc=[];f.handleByList(l.TextureSource,wc);function Tc(e={}){let t=e&&e.resource,n=t?e.resource:e,r=t?e:{resource:e};for(let e=0;e<wc.length;e++){let t=wc[e];if(t.test(n))return new t(r)}throw Error(`Could not find a source type for resource: ${r.resource}`)}function Ec(e={},t=!1){let n=e&&e.resource,r=n?e.resource:e,i=n?e:{resource:e};if(!t&&Cc.has(r))return Cc.get(r);let a=new N({source:Tc(i)});return a.on(`destroy`,()=>{Cc.has(r)&&Cc.remove(r)}),t||Cc.set(r,a),a}N.from=function(e,t=!1){return typeof e==`string`?Cc.get(e):e instanceof De?new N({source:e}):Ec(e,t)},De.from=Tc,f.add(sc,cc,lc,xc,pc,fc,Jn);var Dc=(e=>(e[e.Low=0]=`Low`,e[e.Normal=1]=`Normal`,e[e.High=2]=`High`,e))(Dc||{});function Oc(e){if(typeof e!=`string`)throw TypeError(`Path must be a string. Received ${JSON.stringify(e)}`)}function kc(e){return e.split(`?`)[0].split(`#`)[0]}function Ac(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function jc(e,t,n){return e.replace(new RegExp(Ac(t),`g`),n)}function Mc(e,t){let n=``,r=0,i=-1,a=0,o=-1;for(let s=0;s<=e.length;++s){if(s<e.length)o=e.charCodeAt(s);else if(o===47)break;else o=47;if(o===47){if(i!==s-1&&a!==1){if(i!==s-1&&a===2){if(n.length<2||r!==2||n.charCodeAt(n.length-1)!==46||n.charCodeAt(n.length-2)!==46){if(n.length>2){let e=n.lastIndexOf(`/`);if(e!==n.length-1){e===-1?(n=``,r=0):(n=n.slice(0,e),r=n.length-1-n.lastIndexOf(`/`)),i=s,a=0;continue}}else if(n.length===2||n.length===1){n=``,r=0,i=s,a=0;continue}}t&&(n.length>0?n+=`/..`:n=`..`,r=2)}else n.length>0?n+=`/${e.slice(i+1,s)}`:n=e.slice(i+1,s),r=s-i-1}i=s,a=0}else o===46&&a!==-1?++a:a=-1}return n}var Nc={toPosix(e){return jc(e,`\\`,`/`)},isUrl(e){return/^https?:/.test(this.toPosix(e))},isDataUrl(e){return/^data:([a-z]+\/[a-z0-9-+.]+(;[a-z0-9-.!#$%*+.{}|~`]+=[a-z0-9-.!#$%*+.{}()_|~`]+)*)?(;base64)?,([a-z0-9!$&',()*+;=\-._~:@\/?%\s<>]*?)$/i.test(e)},isBlobUrl(e){return e.startsWith(`blob:`)},hasProtocol(e){return/^[^/:]+:/.test(this.toPosix(e))},getProtocol(e){Oc(e),e=this.toPosix(e);let t=/^file:\/\/\//.exec(e);if(t)return t[0];let n=/^[^/:]+:\/{0,2}/.exec(e);return n?n[0]:``},toAbsolute(e,t,n){if(Oc(e),this.isDataUrl(e)||this.isBlobUrl(e))return e;let r=kc(this.toPosix(t??dc.get().getBaseUrl())),i=kc(this.toPosix(n??this.rootname(r)));return e=this.toPosix(e),e.startsWith(`/`)?Nc.join(i,e.slice(1)):this.isAbsolute(e)?e:this.join(r,e)},normalize(e){if(Oc(e),e.length===0)return`.`;if(this.isDataUrl(e)||this.isBlobUrl(e))return e;e=this.toPosix(e);let t=``,n=e.startsWith(`/`);this.hasProtocol(e)&&(t=this.rootname(e),e=e.slice(t.length));let r=e.endsWith(`/`);return e=Mc(e,!1),e.length>0&&r&&(e+=`/`),n?`/${e}`:t+e},isAbsolute(e){return Oc(e),e=this.toPosix(e),this.hasProtocol(e)?!0:e.startsWith(`/`)},join(...e){if(e.length===0)return`.`;let t;for(let n=0;n<e.length;++n){let r=e[n];if(Oc(r),r.length>0){if(t===void 0)t=r;else{let i=e[n-1]??``;this.joinExtensions.includes(this.extname(i).toLowerCase())?t+=`/../${r}`:t+=`/${r}`}}}return t===void 0?`.`:this.normalize(t)},dirname(e){if(Oc(e),e.length===0)return`.`;e=this.toPosix(e);let t=e.charCodeAt(0),n=t===47,r=-1,i=!0,a=this.getProtocol(e),o=e;e=e.slice(a.length);for(let n=e.length-1;n>=1;--n)if(t=e.charCodeAt(n),t===47){if(!i){r=n;break}}else i=!1;return r===-1?n?`/`:this.isUrl(o)?a+e:a:n&&r===1?`//`:a+e.slice(0,r)},rootname(e){Oc(e),e=this.toPosix(e);let t=``;if(t=e.startsWith(`/`)?`/`:this.getProtocol(e),this.isUrl(e)){let n=e.indexOf(`/`,t.length);t=n===-1?e:e.slice(0,n),t.endsWith(`/`)||(t+=`/`)}return t},basename(e,t){Oc(e),t&&Oc(t),e=kc(this.toPosix(e));let n=0,r=-1,i=!0,a;if(t!==void 0&&t.length>0&&t.length<=e.length){if(t.length===e.length&&t===e)return``;let o=t.length-1,s=-1;for(a=e.length-1;a>=0;--a){let c=e.charCodeAt(a);if(c===47){if(!i){n=a+1;break}}else s===-1&&(i=!1,s=a+1),o>=0&&(c===t.charCodeAt(o)?--o===-1&&(r=a):(o=-1,r=s))}return n===r?r=s:r===-1&&(r=e.length),e.slice(n,r)}for(a=e.length-1;a>=0;--a)if(e.charCodeAt(a)===47){if(!i){n=a+1;break}}else r===-1&&(i=!1,r=a+1);return r===-1?``:e.slice(n,r)},extname(e){Oc(e),e=kc(this.toPosix(e));let t=-1,n=0,r=-1,i=!0,a=0;for(let o=e.length-1;o>=0;--o){let s=e.charCodeAt(o);if(s===47){if(!i){n=o+1;break}}else r===-1&&(i=!1,r=o+1),s===46?t===-1?t=o:a!==1&&(a=1):t!==-1&&(a=-1)}return t===-1||r===-1||a===0||a===1&&t===r-1&&t===n+1?``:e.slice(t,r)},parse(e){Oc(e);let t={root:``,dir:``,base:``,ext:``,name:``};if(e.length===0)return t;e=kc(this.toPosix(e));let n=e.charCodeAt(0),r=this.isAbsolute(e),i;t.root=this.rootname(e),i=r||this.hasProtocol(e)?1:0;let a=-1,o=0,s=-1,c=!0,l=e.length-1,u=0;for(;l>=i;--l)if(n=e.charCodeAt(l),n===47){if(!c){o=l+1;break}}else s===-1&&(c=!1,s=l+1),n===46?a===-1?a=l:u!==1&&(u=1):a!==-1&&(u=-1);return a===-1||s===-1||u===0||u===1&&a===s-1&&a===o+1?s!==-1&&(t.base=t.name=o===0&&r?e.slice(1,s):e.slice(o,s)):(o===0&&r?(t.name=e.slice(1,a),t.base=e.slice(1,s)):(t.name=e.slice(o,a),t.base=e.slice(o,s)),t.ext=e.slice(a,s)),t.dir=this.dirname(e),t},sep:`/`,delimiter:`:`,joinExtensions:[`.html`]};function Pc(e,t,n,r,i){let a=t[n];for(let o=0;o<a.length;o++){let s=a[o];n<t.length-1?Pc(e.replace(r[n],s),t,n+1,r,i):i.push(e.replace(r[n],s))}}function Fc(e){let t=e.match(/\{(.*?)\}/g),n=[];if(t){let r=[];t.forEach(e=>{let t=e.substring(1,e.length-1).split(`,`);r.push(t)}),Pc(e,r,0,t,n)}else n.push(e);return n}var Ic=e=>!Array.isArray(e),Lc=class{constructor(){this._defaultBundleIdentifierOptions={connector:`-`,createBundleAssetId:(e,t)=>`${e}${this._bundleIdConnector}${t}`,extractAssetIdFromBundle:(e,t)=>t.replace(`${e}${this._bundleIdConnector}`,``)},this._bundleIdConnector=this._defaultBundleIdentifierOptions.connector,this._createBundleAssetId=this._defaultBundleIdentifierOptions.createBundleAssetId,this._extractAssetIdFromBundle=this._defaultBundleIdentifierOptions.extractAssetIdFromBundle,this._assetMap={},this._preferredOrder=[],this._parsers=[],this._resolverHash={},this._bundles={}}setBundleIdentifier(e){if(this._bundleIdConnector=e.connector??this._bundleIdConnector,this._createBundleAssetId=e.createBundleAssetId??this._createBundleAssetId,this._extractAssetIdFromBundle=e.extractAssetIdFromBundle??this._extractAssetIdFromBundle,this._extractAssetIdFromBundle(`foo`,this._createBundleAssetId(`foo`,`bar`))!==`bar`)throw Error(`[Resolver] GenerateBundleAssetId are not working correctly`)}prefer(...e){e.forEach(e=>{this._preferredOrder.push(e),e.priority||=Object.keys(e.params)}),this._resolverHash={}}set basePath(e){this._basePath=e}get basePath(){return this._basePath}set rootPath(e){this._rootPath=e}get rootPath(){return this._rootPath}get parsers(){return this._parsers}reset(){this.setBundleIdentifier(this._defaultBundleIdentifierOptions),this._assetMap={},this._preferredOrder=[],this._resolverHash={},this._rootPath=null,this._basePath=null,this._manifest=null,this._bundles={},this._defaultSearchParams=null}setDefaultSearchParams(e){if(typeof e==`string`)this._defaultSearchParams=e;else{let t=e;this._defaultSearchParams=Object.keys(t).map(e=>`${encodeURIComponent(e)}=${encodeURIComponent(t[e])}`).join(`&`)}}getAlias(e){let{alias:t,src:n}=e;return Sc(t||n,e=>typeof e==`string`?e:Array.isArray(e)?e.map(e=>e?.src??e):e?.src?e.src:e,!0)}removeAlias(e,t){this._assetMap[e]&&(t&&t!==this._resolverHash[e]||(delete this._resolverHash[e],delete this._assetMap[e]))}addManifest(e){this._manifest&&k(`[Resolver] Manifest already exists, this will be overwritten`),this._manifest=e,e.bundles.forEach(e=>{this.addBundle(e.name,e.assets)})}addBundle(e,t){let n=[],r=t;Array.isArray(t)||(r=Object.entries(t).map(([e,t])=>typeof t==`string`||Array.isArray(t)?{alias:e,src:t}:{alias:e,...t})),r.forEach(t=>{let r=t.src,i=t.alias,a;if(typeof i==`string`){let t=this._createBundleAssetId(e,i);n.push(t),a=[i,t]}else{let t=i.map(t=>this._createBundleAssetId(e,t));n.push(...t),a=[...i,...t]}this.add({...t,alias:a,src:r})}),this._bundles[e]=n}add(e){let t=[];Array.isArray(e)?t.push(...e):t.push(e);let n=e=>{this.hasKey(e)&&k(`[Resolver] already has key: ${e} overwriting`)};Sc(t).forEach(e=>{let{src:t}=e,{data:r,format:i,loadParser:a,parser:o}=e,s=Sc(t).map(e=>typeof e==`string`?Fc(e):Array.isArray(e)?e:[e]),c=this.getAlias(e);Array.isArray(c)?c.forEach(n):n(c);let l=[],u=e=>({src:e,...this._parsers.find(t=>t.test(e))?.parse(e)});s.forEach(t=>{t.forEach(t=>{let n={};if(typeof t==`object`?(r=t.data??r,i=t.format??i,(t.loadParser||t.parser)&&(a=t.loadParser??a,o=t.parser??o),n={...u(t.src),...t}):n=u(t),!c)throw Error(`[Resolver] alias is undefined for this asset: ${n.src}`);n=this._buildResolvedAsset(n,{aliases:c,data:r,format:i,loadParser:a,parser:o,progressSize:e.progressSize}),l.push(n)})}),c.forEach(e=>{this._assetMap[e]=l})})}resolveBundle(e){let t=Ic(e);e=Sc(e);let n={};return e.forEach(e=>{let t=this._bundles[e];if(t){let r=this.resolve(t),i={};for(let t in r){let n=r[t];i[this._extractAssetIdFromBundle(e,t)]=n}n[e]=i}}),t?n[e[0]]:n}resolveUrl(e){let t=this.resolve(e);if(typeof e!=`string`){let e={};for(let n in t)e[n]=t[n].src;return e}return t.src}resolve(e){let t=Ic(e);e=Sc(e);let n={};return e.forEach(e=>{if(!this._resolverHash[e]){if(this._assetMap[e]){let t=this._assetMap[e],n=this._getPreferredOrder(t);n?.priority.forEach(e=>{n.params[e].forEach(n=>{let r=t.filter(t=>t[e]?t[e]===n:!1);r.length&&(t=r)})}),this._resolverHash[e]=t[0]}else this._resolverHash[e]=this._buildResolvedAsset({alias:[e],src:e},{})}n[e]=this._resolverHash[e]}),t?n[e[0]]:n}hasKey(e){return!!this._assetMap[e]}hasBundle(e){return!!this._bundles[e]}_getPreferredOrder(e){for(let t=0;t<e.length;t++){let n=e[t],r=this._preferredOrder.find(e=>e.params.format.includes(n.format));if(r)return r}return this._preferredOrder[0]}_appendDefaultSearchParams(e){return this._defaultSearchParams?`${e}${/\?/.test(e)?`&`:`?`}${this._defaultSearchParams}`:e}_buildResolvedAsset(e,t){let{aliases:n,data:r,loadParser:i,parser:a,format:o,progressSize:s}=t;return(this._basePath||this._rootPath)&&(e.src=Nc.toAbsolute(e.src,this._basePath,this._rootPath)),e.alias=n??e.alias??[e.src],e.src=this._appendDefaultSearchParams(e.src),e.data={...r||{},...e.data},e.loadParser=i??e.loadParser,e.parser=a??e.parser,e.format=o??e.format??Rc(e.src),s!==void 0&&(e.progressSize=s),e}};Lc.RETINA_PREFIX=/@([0-9\.]+)x/;function Rc(e){return e.split(`.`).pop().split(`?`).shift().split(`#`).shift()}var zc=(e,t)=>{let n=t.split(`?`)[1];return n&&(e+=`?${n}`),e},Bc=class e{constructor(e,t){this.linkedSheets=[];let n=e;e?.source instanceof De&&(n={texture:e,data:t});let{texture:r,data:i,cachePrefix:a=``}=n;this.cachePrefix=a,this._texture=r instanceof N?r:null,this.textureSource=r.source,this.textures={},this.animations={},this.data=i;let o=parseFloat(i.meta.scale);o?(this.resolution=o,r.source.resolution=this.resolution):this.resolution=r.source._resolution,this._frames=this.data.frames,this._frameKeys=Object.keys(this._frames),this._batchIndex=0,this._callback=null}parse(){return new Promise(t=>{this._callback=t,this._batchIndex=0,this._frameKeys.length<=e.BATCH_SIZE?(this._processFrames(0),this._processAnimations(),this._parseComplete()):this._nextBatch()})}parseSync(){return this._processFrames(0,!0),this._processAnimations(),this.textures}_processFrames(t,n=!1){let r=t,i=n?1/0:e.BATCH_SIZE;for(;r-t<i&&r<this._frameKeys.length;){let e=this._frameKeys[r],t=this._frames[e],n=t.frame;if(n){let r=null,i=null,a=t.trimmed!==!1&&t.sourceSize?t.sourceSize:t.frame,o=new pn(0,0,Math.floor(a.w)/this.resolution,Math.floor(a.h)/this.resolution);r=t.rotated?new pn(Math.floor(n.x)/this.resolution,Math.floor(n.y)/this.resolution,Math.floor(n.h)/this.resolution,Math.floor(n.w)/this.resolution):new pn(Math.floor(n.x)/this.resolution,Math.floor(n.y)/this.resolution,Math.floor(n.w)/this.resolution,Math.floor(n.h)/this.resolution),t.trimmed!==!1&&t.spriteSourceSize&&(i=new pn(Math.floor(t.spriteSourceSize.x)/this.resolution,Math.floor(t.spriteSourceSize.y)/this.resolution,Math.floor(n.w)/this.resolution,Math.floor(n.h)/this.resolution)),this.textures[e]=new N({source:this.textureSource,frame:r,orig:o,trim:i,rotate:t.rotated?2:0,defaultAnchor:t.anchor,defaultBorders:t.borders,label:e.toString()})}r++}}_processAnimations(){let e=this.data.animations||{};for(let t in e){this.animations[t]=[];for(let n=0;n<e[t].length;n++){let r=e[t][n];this.animations[t].push(this.textures[r])}}}_parseComplete(){let e=this._callback;this._callback=null,this._batchIndex=0,e.call(this,this.textures)}_nextBatch(){this._processFrames(this._batchIndex*e.BATCH_SIZE),this._batchIndex++,setTimeout(()=>{this._batchIndex*e.BATCH_SIZE<this._frameKeys.length?this._nextBatch():(this._processAnimations(),this._parseComplete())},0)}destroy(e=!1){for(let e in this.textures)this.textures[e].destroy();this._frames=null,this._frameKeys=null,this.data=null,this.textures=null,e&&(this._texture?.destroy(),this.textureSource.destroy()),this._texture=null,this.textureSource=null,this.linkedSheets=[]}};Bc.BATCH_SIZE=1e3;var Vc=Bc,Hc=[`jpg`,`png`,`jpeg`,`avif`,`webp`,`basis`,`etc2`,`bc7`,`bc6h`,`bc5`,`bc4`,`bc3`,`bc2`,`bc1`,`eac`,`astc`];function Uc(e,t,n){let r={};if(e.forEach(e=>{r[e]=t}),Object.keys(t.textures).forEach(e=>{r[`${t.cachePrefix}${e}`]=t.textures[e]}),!n){let n=Nc.dirname(e[0]);t.linkedSheets.forEach((e,i)=>{let a=Uc([`${n}/${t.data.meta.related_multi_packs[i]}`],e,!0);Object.assign(r,a)})}return r}var Wc={extension:l.Asset,cache:{test:e=>e instanceof Vc,getCacheableAssets:(e,t)=>Uc(e,t,!1)},resolver:{extension:{type:l.ResolveParser,name:`resolveSpritesheet`},test:e=>{let t=e.split(`?`)[0].split(`.`),n=t.pop(),r=t.pop();return n===`json`&&Hc.includes(r)},parse:e=>{let t=e.split(`.`);return{resolution:parseFloat(Lc.RETINA_PREFIX.exec(e)?.[1]??`1`),format:t[t.length-2],src:e}}},loader:{name:`spritesheetLoader`,id:`spritesheet`,extension:{type:l.LoadParser,priority:Dc.Normal,name:`spritesheetLoader`},async testParse(e,t){return Nc.extname(t.src).toLowerCase()===`.json`&&!!e.frames},async parse(e,t,n){let{texture:r,imageFilename:i,textureOptions:a,cachePrefix:o}=t?.data??{},s=Nc.dirname(t.src);s&&s.lastIndexOf(`/`)!==s.length-1&&(s+=`/`);let c;if(r instanceof N)c=r;else{let r=zc(s+(i??e.meta.image),t.src);c=(await n.load([{src:r,data:a}]))[r]}let l=new Vc({texture:c.source,data:e,cachePrefix:o});await l.parse();let u=e?.meta?.related_multi_packs;if(Array.isArray(u)){let e=[];for(let r of u){if(typeof r!=`string`)continue;let i=s+r;t.data?.ignoreMultiPack||(i=zc(i,t.src),e.push(n.load({src:i,data:{textureOptions:a,ignoreMultiPack:!0}})))}let r=await Promise.all(e);l.linkedSheets=r,r.forEach(e=>{e.linkedSheets=[l].concat(l.linkedSheets.filter(t=>t!==e))})}return l},async unload(e,t,n){await n.unload(e.textureSource._sourceOrigin),e.destroy(!1)}}};f.add(Wc);function Gc(e){return e.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm,``)}var Kc=RegExp(`(?:layout\\s*\\(\\s*location\\s*=\\s*(\\d+)\\s*\\)\\s*)?\\bout\\s+(?:(?:highp|mediump|lowp)\\s+)?\\w+\\s+\\w+\\s*(?:\\[\\s*(\\d+)\\s*\\])?\\s*;`,`g`);function qc(e){if(!e.includes(`#version 300 es`))return e.includes(`gl_FragData`)?null:1;let t=Gc(e),n=0,r;for(;(r=Kc.exec(t))!==null;){let e=r[1]===void 0?0:parseInt(r[1],10),t=r[2]===void 0?1:parseInt(r[2],10);n|=(1<<t)-1<<e}return Kc.lastIndex=0,n||(/\bout\b/.test(t)?null:0)}var Jc;function Yc(){return(!Jc||Jc?.isContextLost())&&(Jc=dc.get().createCanvas().getContext(`webgl`,{})),Jc}var Xc;function Zc(){if(!Xc){Xc=`mediump`;let e=Yc();e&&e.getShaderPrecisionFormat&&(Xc=e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision?`highp`:`mediump`)}return Xc}function Qc(e,t,n){return t?e:n?(e=e.replace(`out vec4 finalColor;`,``),`

        #ifdef GL_ES // This checks if it is WebGL1
        #define in varying
        #define finalColor gl_FragColor
        #define texture texture2D
        #endif
        ${e}
        `):`

        #ifdef GL_ES // This checks if it is WebGL1
        #define in attribute
        #define out varying
        #endif
        ${e}
        `}var $c=/\buniform\s+([iu]?sampler\w+)/g,el=/\bprecision\s+\w+\s+([iu]?sampler\w+)\s*;/g,tl={sampler2D:`lowp`,samplerCube:`lowp`};function nl(e,t,n){let r=n?t.maxSupportedFragmentPrecision:t.maxSupportedVertexPrecision;if(e.substring(0,9)!==`precision`){let i=n?t.requestedFragmentPrecision:t.requestedVertexPrecision;i===`highp`&&r!==`highp`&&(i=`mediump`),e=`precision ${i} float;
${e}`}else r!==`highp`&&e.substring(0,15)===`precision highp`&&(e=e.replace(`precision highp`,`precision mediump`));let i=t.maxSupportedFragmentPrecision===`highp`?`highp`:`mediump`;return rl(e,i)}function rl(e,t){let n=new Set,r=``;for(let[,t]of e.matchAll(el))n.add(t);for(let[,i]of e.matchAll($c))n.has(i)||(n.add(i),r+=`precision ${tl[i]??t} ${i};
`);return r+e}function il(e,t){return t?`#version 300 es
${e}`:e}var al={},ol={};function sl(e,{name:t=`pixi-program`},n=!0){t=t.replace(/\s+/g,`-`),t+=n?`-fragment`:`-vertex`;let r=n?al:ol;return r[t]?(r[t]++,t+=`-${r[t]}`):r[t]=1,e.indexOf(`#define SHADER_NAME`)===-1?`#define SHADER_NAME ${t}
${e}`:e}function cl(e,t){return t?e.replace(`#version 300 es`,``):e}var ll={stripVersion:cl,ensurePrecision:nl,addProgramDefines:Qc,setProgramName:sl,insertVersion:il},ul=Object.create(null),dl=class e{constructor(t){t={...e.defaultOptions,...t};let n=t.fragment.indexOf(`#version 300 es`)!==-1,r={stripVersion:n,ensurePrecision:{requestedFragmentPrecision:t.preferredFragmentPrecision,requestedVertexPrecision:t.preferredVertexPrecision,maxSupportedVertexPrecision:`highp`,maxSupportedFragmentPrecision:Zc()},setProgramName:{name:t.name},addProgramDefines:n,insertVersion:n},i=t.fragment,a=t.vertex;Object.keys(ll).forEach(e=>{let t=r[e];i=ll[e](i,t,!0),a=ll[e](a,t,!1)}),this.fragment=i,this.vertex=a,this.transformFeedbackVaryings=t.transformFeedbackVaryings,this._key=se(`${this.vertex}:${this.fragment}`,`gl-program`)}get fragmentOutputMask(){return this._fragmentOutputMask===void 0&&(this._fragmentOutputMask=qc(this.fragment)),this._fragmentOutputMask}destroy(){this.fragment=null,this.vertex=null,this._attributeData=null,this._uniformData=null,this._uniformBlockData=null,this.transformFeedbackVaryings=null,ul[this._cacheKey]=null}static from(t){let n=`${t.vertex}:${t.fragment}`;return ul[n]||(ul[n]=new e(t),ul[n]._cacheKey=n),ul[n]}};dl.defaultOptions={preferredVertexPrecision:`highp`,preferredFragmentPrecision:`mediump`};var fl=dl,pl={f32:`float32`,"vec2<f32>":`float32x2`,"vec3<f32>":`float32x3`,"vec4<f32>":`float32x4`,vec2f:`float32x2`,vec3f:`float32x3`,vec4f:`float32x4`,i32:`sint32`,"vec2<i32>":`sint32x2`,"vec3<i32>":`sint32x3`,"vec4<i32>":`sint32x4`,vec2i:`sint32x2`,vec3i:`sint32x3`,vec4i:`sint32x4`,u32:`uint32`,"vec2<u32>":`uint32x2`,"vec3<u32>":`uint32x3`,"vec4<u32>":`uint32x4`,vec2u:`uint32x2`,vec3u:`uint32x3`,vec4u:`uint32x4`,bool:`uint32`,"vec2<bool>":`uint32x2`,"vec3<bool>":`uint32x3`,"vec4<bool>":`uint32x4`},ml=/@location\((\d+)\)\s+([a-zA-Z0-9_]+)\s*:\s*([a-zA-Z0-9_<>]+)(?:,|\s|\)|$)/g;function hl(e,t){let n;for(;(n=ml.exec(e))!==null;){let e=pl[n[3]]??`float32`;t[n[2]]={location:parseInt(n[1],10),format:e,stride:Re(e).stride,offset:0,instance:!1,start:0}}ml.lastIndex=0}function gl({source:e,entryPoint:t}){let n={},r=Gc(e),i=r.indexOf(`fn ${t}(`);if(i===-1)return n;let a=r.indexOf(`->`,i);if(a===-1)return n;let o=r.substring(i,a);if(hl(o,n),Object.keys(n).length===0){let e=o.match(/\(\s*\w+\s*:\s*(\w+)/);if(e){let t=e[1],i=RegExp(`struct\\s+${t}\\s*\\{([^}]+)\\}`,`s`),a=r.match(i);a&&hl(a[1],n)}}return n}var _l=/@location\(\s*(\d+)\s*\)/g;function vl(e){let t=0,n;for(;(n=_l.exec(e))!==null;)t|=1<<parseInt(n[1],10);return _l.lastIndex=0,t}function yl({source:e,entryPoint:t}){if(!t)return null;let n=Gc(e),r=RegExp(`fn\\s+${t}\\s*\\(`).exec(n);if(!r)return null;let i=1,a=r.index+r[0].length;for(;a<n.length&&i>0;){let e=n[a++];e===`(`?i++:e===`)`&&i--}let o=n.indexOf(`{`,a);if(o===-1)return null;let s=n.substring(a,o).trim();if(!s.startsWith(`->`))return 0;let c=s.substring(2).trim();if(c.startsWith(`@builtin`))return 0;if(c.startsWith(`@location`))return vl(c);if(!/^\w+$/.test(c))return null;let l=RegExp(`struct\\s+${c}\\s*\\{([^}]*)\\}`).exec(n);return l?vl(l[1]):null}function bl(e){let t=/(^|[^/])@(group|binding)\(\d+\)[^;]+;/g,n=/@group\((\d+)\)/,r=/@binding\((\d+)\)/,i=/var(<[^>]+>)? (\w+)/,a=/:\s*([\w<>]+)/,o=/struct\s+(\w+)\s*{([^}]+)}/g,s=/(\w+)\s*:\s*([\w\<\>]+)/g,c=/struct\s+(\w+)/,l=e.match(t)?.map(e=>{let t=e.match(i),o=t?.[1]??``,s;return o===`<uniform>`?s=`uniform`:o.startsWith(`<storage`)&&(s=`storage`),{group:parseInt(e.match(n)[1],10),binding:parseInt(e.match(r)[1],10),name:t[2],accessMode:s,type:e.match(a)[1]}});return l?{groups:l,structs:e.match(o)?.map(e=>{let t=e.match(c)[1],n=e.match(s).reduce((e,t)=>{let[n,r]=t.split(`:`);return e[n.trim()]=r.trim(),e},{});return n?{name:t,members:n}:null}).filter(({name:e})=>l.some(t=>t.type===e||t.type.includes(`<${e}>`)))??[]}:{groups:[],structs:[]}}var V=(e=>(e[e.VERTEX=1]=`VERTEX`,e[e.FRAGMENT=2]=`FRAGMENT`,e[e.COMPUTE=4]=`COMPUTE`,e))(V||{});function xl(e){return e.endsWith(`<u32>`)?`uint`:e.endsWith(`<i32>`)?`sint`:`float`}function Sl({groups:e}){let t=[];for(let n=0;n<e.length;n++){let r=e[n];t[r.group]||(t[r.group]=[]),r.accessMode===`uniform`?t[r.group].push({binding:r.binding,visibility:V.VERTEX|V.FRAGMENT,buffer:{type:`uniform`}}):r.accessMode===`storage`?t[r.group].push({binding:r.binding,visibility:V.VERTEX|V.FRAGMENT,buffer:{type:`read-only-storage`}}):r.type===`sampler`?t[r.group].push({binding:r.binding,visibility:V.VERTEX|V.FRAGMENT,sampler:{type:`filtering`}}):r.type===`sampler_comparison`?t[r.group].push({binding:r.binding,visibility:V.VERTEX|V.FRAGMENT,sampler:{type:`comparison`}}):r.type===`texture_2d`||r.type.startsWith(`texture_2d<`)?t[r.group].push({binding:r.binding,visibility:V.VERTEX|V.FRAGMENT,texture:{sampleType:xl(r.type),viewDimension:`2d`,multisampled:!1}}):r.type===`texture_depth_2d`?t[r.group].push({binding:r.binding,visibility:V.VERTEX|V.FRAGMENT,texture:{sampleType:`depth`,viewDimension:`2d`,multisampled:!1}}):r.type===`texture_depth_2d_array`?t[r.group].push({binding:r.binding,visibility:V.VERTEX|V.FRAGMENT,texture:{sampleType:`depth`,viewDimension:`2d-array`,multisampled:!1}}):r.type===`texture_2d_array`||r.type.startsWith(`texture_2d_array<`)?t[r.group].push({binding:r.binding,visibility:V.VERTEX|V.FRAGMENT,texture:{sampleType:xl(r.type),viewDimension:`2d-array`,multisampled:!1}}):r.type===`texture_3d`||r.type.startsWith(`texture_3d<`)?t[r.group].push({binding:r.binding,visibility:V.VERTEX|V.FRAGMENT,texture:{sampleType:xl(r.type),viewDimension:`3d`,multisampled:!1}}):(r.type===`texture_cube`||r.type.startsWith(`texture_cube<`))&&t[r.group].push({binding:r.binding,visibility:V.VERTEX|V.FRAGMENT,texture:{sampleType:xl(r.type),viewDimension:`cube`,multisampled:!1}})}for(let e=0;e<t.length;e++)t[e]||(t[e]=[]);return t}function Cl({groups:e}){let t=[];for(let n=0;n<e.length;n++){let r=e[n];t[r.group]||(t[r.group]={}),t[r.group][r.name]=r.binding}return t}function wl(e,t){let n=new Set,r=new Set;return{structs:[...e.structs,...t.structs].filter(e=>!n.has(e.name)&&(n.add(e.name),!0)),groups:[...e.groups,...t.groups].filter(e=>{let t=`${e.name}-${e.binding}`;return!r.has(t)&&(r.add(t),!0)})}}var Tl=Object.create(null),El=class e{constructor(e){this._layoutKey=0,this._attributeLocationsKey=0;let{fragment:t,vertex:n,layout:r,gpuLayout:i,name:a}=e;if(this.name=a,this.fragment=t,this.vertex=n,t.source===n.source){let e=bl(t.source);this.structsAndGroups=e}else{let e=bl(n.source),r=bl(t.source);this.structsAndGroups=wl(e,r)}this.layout=r??Cl(this.structsAndGroups),this.gpuLayout=i??Sl(this.structsAndGroups),this.autoAssignGlobalUniforms=this.layout[0]?.globalUniforms!==void 0,this.autoAssignLocalUniforms=this.layout[1]?.localUniforms!==void 0,this._generateProgramKey()}_generateProgramKey(){let{vertex:e,fragment:t}=this,n=e.source+t.source+e.entryPoint+t.entryPoint;this._layoutKey=se(n,`program`)}get attributeData(){return this._attributeData??=gl(this.vertex),this._attributeData}get fragmentOutputMask(){return this._fragmentOutputMask===void 0&&(this._fragmentOutputMask=yl(this.fragment)),this._fragmentOutputMask}destroy(){this.gpuLayout=null,this.layout=null,this.structsAndGroups=null,this.fragment=null,this.vertex=null,Tl[this._cacheKey]=null}static from(t){let n=`${t.vertex.source}:${t.fragment.source}:${t.fragment.entryPoint}:${t.vertex.entryPoint}`;return Tl[n]||(Tl[n]=new e(t),Tl[n]._cacheKey=n),Tl[n]}};function Dl(e,t){let n=Math.imul(t+0x9e3779b9,0x85ebca6b)^Math.imul(e+1,0xc2b2ae35);return n^=n>>>16,n=Math.imul(n,0x7feb352d),n^=n>>>15,n=Math.imul(n,0x846ca68b),n^n>>>16}function Ol(e,t){let n=Math.imul(t+0x7f4a7c15,668265263)^Math.imul(e+374761393,0x9e3779b1);return n^=n>>>15,n=Math.imul(n,739982445),n^=n>>>12,n=Math.imul(n,695872825),n^n>>>15}var kl=class{constructor(e){this.resources=Object.create(null),this._resourceKeysValue=null,this._touchKeysValue=null,this._keyLow=0,this._keyHigh=0,this._gpuEntry=null,this._gpuEntryLayoutKey=-1,this._keyedIds=[],this.layout=null;let t=0;for(let n in e){t===0&&!/^\d/.test(n)&&(this.layout={}),this.layout&&(this.layout[n]=t);let r=e[n];r&&this.setResource(r,t),t++}}get _resourceKeys(){return this._resourceKeysValue??=Object.keys(this.resources).map(Number),this._resourceKeysValue}setResource(e,t){typeof t==`string`&&(t=this._bindingOf(t));let n=this.resources[t];e!==n&&(n&&n.off?.(`change`,this.onResourceChange,this),e.on?.(`change`,this.onResourceChange,this),this.setResourceUnwatched(e,t))}setResourceUnwatched(e,t){let n=this.resources[t];if(e===n)return;let r=e._resourceId;n?._resourceType!==e._resourceType&&(this._touchKeysValue=null),n===void 0?(this._resourceKeysValue=null,this._keyLow^=Dl(t,r),this._keyHigh^=Ol(t,r),this._keyedIds[t]=r,this._gpuEntry=null):this._keyedIds[t]!==r&&this._rekey(t,r),this.resources[t]=e}_rekey(e,t){let n=this._keyedIds[e];this._keyLow^=Dl(e,n)^Dl(e,t),this._keyHigh^=Ol(e,n)^Ol(e,t),this._keyedIds[e]=t,this._gpuEntry=null}getResource(e){return this.resources[typeof e==`string`?this._bindingOf(e):e]}_bindingOf(e){let t=this.layout?.[e];if(t===void 0)throw Error(`[BindGroup] no binding named '${e}' in this group`);return t}_touch(e){let t=this.resources,n=this._touchKeys;for(let r=0;r<n.length;r++){let i=t[n[r]];i&&(i._gcLastUsed=e)}}get _touchKeys(){return this._touchKeysValue??=this._resourceKeys.filter(e=>this.resources[e]?._resourceType!==`textureSampler`),this._touchKeysValue}destroy(){let e=this.resources;for(let t in e)e[t]?.off?.(`change`,this.onResourceChange,this);this.resources=null,this._resourceKeysValue=null,this._touchKeysValue=null,this._gpuEntry=null}onResourceChange(e){let t=this.resources;if(!t)return;let n=this._resourceKeys,r=e.destroyed;for(let i=0;i<n.length;i++){let a=n[i];t[a]===e&&(r&&(t[a]=null),this._rekey(a,r?-1:e._resourceId))}r&&k(`[BindGroup] a '${e._resourceType}' was destroyed while still bound to a shader. Remove it from the shader before destroying it.`)}},Al=(e=>(e[e.WEBGL=1]=`WEBGL`,e[e.WEBGPU=2]=`WEBGPU`,e[e.CANVAS=4]=`CANVAS`,e[e.BOTH=3]=`BOTH`,e))(Al||{}),jl=class e{constructor(e){this.data={...e};let t=Object.keys(e).sort().map(t=>`${t}:${e[t]}`).join(`|`);this.id=se(t,`shader-overrides`)}static from(t){return t instanceof e?t:new e(t)}},Ml=class e extends h{constructor(e){super(),this.uid=_(`shader`),this._uniformBindMap=Object.create(null),this._ownedBindGroups=[],this._destroyed=!1;let{gpuProgram:t,glProgram:n,groups:r,resources:i,compatibleRenderers:a,groupMap:o,overrides:s}=e;this._overrides=s?jl.from(s):null,this.gpuProgram=t,this.glProgram=n,a===void 0&&(a=0,t&&(a|=Al.WEBGPU),n&&(a|=Al.WEBGL)),this.compatibleRenderers=a;let c={};if(o)for(let e in o)for(let t in o[e]){let n=o[e][t];c[n]={group:Number(e),binding:Number(t),name:n}}if(!i&&!r&&(i={}),i&&r)throw Error(`[Shader] Cannot have both resources and groups`);if(!t&&r&&!o)throw Error(`[Shader] No group map or WebGPU shader provided - consider using resources instead.`);if(t&&r&&!o){let e=t.structsAndGroups.groups;o={},e.forEach(e=>{o[e.group]=o[e.group]||{},o[e.group][e.binding]=e.name,c[e.name]=e})}else if(i){r={},o||={},t&&t.structsAndGroups.groups.forEach(e=>{o[e.group]=o[e.group]||{},o[e.group][e.binding]=e.name,c[e.name]=e});let e=0;for(let a in i)c[a]||(t&&!n&&k(`[Shader] the resource '${a}' matches no binding in the WGSL source \u2014 is the name correct?`),r[99]||(r[99]=new kl,this._ownedBindGroups.push(r[99])),c[a]={group:99,binding:e,name:a},o[99]=o[99]||{},o[99][e]=a,e++);for(let e in i){let t=e,n=i[e];!n.source&&!n._resourceType&&(n=new fe(n));let a=c[t];a&&(r[a.group]||(r[a.group]=new kl,this._ownedBindGroups.push(r[a.group])),r[a.group].setResource(n,a.binding))}}this.groups=r,this._uniformBindMap=o,this.resources=this._buildResourceAccessor(r,c)}addResource(e,t,n){var r,i;(r=this._uniformBindMap)[t]||(r[t]={}),(i=this._uniformBindMap[t])[n]||(i[n]=e),this.groups[t]||(this.groups[t]=new kl,this._ownedBindGroups.push(this.groups[t]))}_buildResourceAccessor(e,t){let n={};for(let r in t){let i=t[r];Object.defineProperty(n,i.name,{get(){let t=e[i.group];return t.getResource(t.layout?t.layout[i.name]:i.binding)},set(t){let n=e[i.group];n.setResource(t,n.layout?n.layout[i.name]:i.binding)}})}return n}destroy(e=!1){this._destroyed||(this._destroyed=!0,this.emit(`destroy`,this),e&&(this.gpuProgram?.destroy(),this.glProgram?.destroy()),this.gpuProgram=null,this.glProgram=null,this.removeAllListeners(),this._uniformBindMap=null,this._ownedBindGroups.forEach(e=>{e.destroy()}),this._ownedBindGroups=null,this.resources=null,this.groups=null,this._overrides=null)}static from(t){let{gpu:n,gl:r,...i}=t,a,o;return n&&(a=El.from(n)),r&&(o=fl.from(r)),new e({gpuProgram:a,glProgram:o,...i})}},Nl={normal:0,add:1,multiply:2,screen:3,overlay:4,erase:5,"normal-npm":6,"add-npm":7,"screen-npm":8,min:9,max:10},Pl={BLEND:0,OFFSET:1,CULLING:2,DEPTH_TEST:3,WINDING:4,DEPTH_MASK:5},{BLEND:Fl,OFFSET:Il,CULLING:Ll,DEPTH_TEST:Rl,WINDING:zl,DEPTH_MASK:Bl}=Pl,Vl=class e{constructor(){this.data=0,this.blendMode=`normal`,this.polygonOffset=0,this.blend=!0,this.depthMask=!0}get blend(){return!!(this.data&1<<Fl)}set blend(e){!!(this.data&1<<Fl)!==e&&(this.data^=1<<Fl)}get offsets(){return!!(this.data&1<<Il)}set offsets(e){!!(this.data&1<<Il)!==e&&(this.data^=1<<Il)}set cullMode(e){e===`none`?this.culling=!1:(this.culling=!0,this.clockwiseFrontFace=e===`front`)}get cullMode(){return this.culling?this.clockwiseFrontFace?`front`:`back`:`none`}get culling(){return!!(this.data&1<<Ll)}set culling(e){!!(this.data&1<<Ll)!==e&&(this.data^=1<<Ll)}get depthTest(){return!!(this.data&1<<Rl)}set depthTest(e){!!(this.data&1<<Rl)!==e&&(this.data^=1<<Rl)}get depthMask(){return!!(this.data&1<<Bl)}set depthMask(e){!!(this.data&1<<Bl)!==e&&(this.data^=1<<Bl)}get clockwiseFrontFace(){return!!(this.data&1<<zl)}set clockwiseFrontFace(e){!!(this.data&1<<zl)!==e&&(this.data^=1<<zl)}get blendMode(){return this._blendMode}set blendMode(e){this.blend=e!==`none`,this._blendMode=e,this._blendModeId=Nl[e]||0}get polygonOffset(){return this._polygonOffset}set polygonOffset(e){this.offsets=!!e,this._polygonOffset=e}toString(){return`[pixi.js/core:State blendMode=${this.blendMode} clockwiseFrontFace=${this.clockwiseFrontFace} culling=${this.culling} depthMask=${this.depthMask} polygonOffset=${this.polygonOffset}]`}static for2d(){let t=new e;return t.depthTest=!1,t.depthMask=!1,t.blend=!0,t}};Vl.default2d=Vl.for2d();var Hl=Vl,Ul;function Wl(e){return Ul===void 0&&(Ul=(()=>{let t={stencil:!0,failIfMajorPerformanceCaveat:e??mi.defaultOptions.failIfMajorPerformanceCaveat};try{if(!dc.get().getWebGLRenderingContext())return!1;let e=dc.get().createCanvas().getContext(`webgl`,t),n=!!e?.getContextAttributes()?.stencil;if(e){let t=e.getExtension(`WEBGL_lose_context`);t&&t.loseContext()}return e=null,n}catch{return!1}})()),Ul}var Gl;async function Kl(e={}){return Gl===void 0&&(Gl=await(async()=>{let t=dc.get().getNavigator().gpu;if(!t)return!1;try{return await(await t.requestAdapter(e)).requestDevice(),!0}catch{return!1}})()),Gl}var ql=[`webgl`,`webgpu`,`canvas`];async function Jl(e){let t=[];e.preference?Array.isArray(e.preference)?t=e.preference.slice():(t.push(e.preference),ql.forEach(n=>{n!==e.preference&&t.push(n)})):t=ql.slice();let n,r={};for(let i=0;i<t.length;i++){let a=t[i];if(a===`webgpu`&&await Kl()){let{WebGPURenderer:t}=await fa(async()=>{let{WebGPURenderer:e}=await import(`./WebGPURenderer-B_juV0FW.js`);return{WebGPURenderer:e}},__vite__mapDeps([5,6,7,3]),import.meta.url);n=t,r={...e,...e.webgpu};break}if(a===`webgl`&&Wl(e.failIfMajorPerformanceCaveat??mi.defaultOptions.failIfMajorPerformanceCaveat)){let{WebGLRenderer:t}=await fa(async()=>{let{WebGLRenderer:e}=await import(`./WebGLRenderer-CENOkKfN.js`);return{WebGLRenderer:e}},__vite__mapDeps([8,6,7,3]),import.meta.url);n=t,r={...e,...e.webgl};break}if(a===`canvas`){let{CanvasRenderer:t}=await fa(async()=>{let{CanvasRenderer:e}=await import(`./CanvasRenderer-DBNyET3d.js`);return{CanvasRenderer:e}},__vite__mapDeps([9,7,3,2]),import.meta.url);n=t,r={...e,...e.canvasOptions};break}}if(delete r.webgpu,delete r.webgl,delete r.canvasOptions,!n)throw Error(`No available renderer for the current environment`);let i=new n;return await i.init(r),i}var Yl=`8.23.0`,Xl=class{static init(){globalThis.__PIXI_APP_INIT__?.(this,Yl)}static destroy(){}};Xl.extension=l.Application;var Zl=class{constructor(e){this._renderer=e}init(){globalThis.__PIXI_RENDERER_INIT__?.(this._renderer,Yl)}destroy(){this._renderer=null}};Zl.extension={type:[l.WebGLSystem,l.WebGPUSystem],name:`initHook`,priority:-10};var Ql=class{static init(e){Object.defineProperty(this,"resizeTo",{configurable:!0,set(e){globalThis.removeEventListener(`resize`,this.queueResize),this._resizeTo=e,e&&(globalThis.addEventListener(`resize`,this.queueResize),this.resize())},get(){return this._resizeTo}}),this.queueResize=()=>{this._resizeTo&&(this._cancelResize(),this._resizeId=requestAnimationFrame(()=>this.resize()))},this._cancelResize=()=>{this._resizeId&&=(cancelAnimationFrame(this._resizeId),null)},this.resize=()=>{if(!this._resizeTo)return;this._cancelResize();let e,t;if(this._resizeTo===globalThis.window)e=globalThis.innerWidth,t=globalThis.innerHeight;else{let{clientWidth:n,clientHeight:r}=this._resizeTo;e=n,t=r}this.renderer.resize(e,t),this.render()},this._resizeId=null,this._resizeTo=null,this.resizeTo=e.resizeTo||null}static destroy(){globalThis.removeEventListener(`resize`,this.queueResize),this._cancelResize(),this._cancelResize=null,this.queueResize=null,this.resizeTo=null,this.resize=null}};Ql.extension=l.Application;var $l=class{static init(e){e=Object.assign({autoStart:!0,sharedTicker:!1},e),Object.defineProperty(this,"ticker",{configurable:!0,set(e){this._ticker&&this._ticker.remove(this.render,this),this._ticker=e,e&&e.add(this.render,this,mc.LOW)},get(){return this._ticker}}),this.stop=()=>{this._ticker.stop()},this.start=()=>{this._ticker.start()},this._ticker=null,this.ticker=e.sharedTicker?_c.shared:new _c,e.autoStart&&this.start()}static destroy(){if(this._ticker){let e=this._ticker;this.ticker=null,e.destroy()}}};$l.extension=l.Application,f.add(Ql),f.add($l);var eu=class e{constructor(...e){this.stage=new mr,e[0]!==void 0&&A(_e,`Application constructor options are deprecated, please use Application.init() instead.`)}async init(t){t={...t},this.stage||=new mr,this.renderer=await Jl(t),e._plugins.forEach(e=>{e.init.call(this,t)})}render(){this.renderer.render({container:this.stage})}get canvas(){return this.renderer.canvas}get view(){return A(_e,`Application.view is deprecated, please use Application.canvas instead.`),this.renderer.canvas}get screen(){return this.renderer.screen}get domContainerRoot(){return this.renderer.renderPipes.dom?._domElement}destroy(t=!1,n=!1){let r=e._plugins.slice(0);r.reverse(),r.forEach(e=>{e.destroy.call(this)}),this.stage.destroy(n),this.stage=null,this.renderer.destroy(t),this.renderer=null}};eu._plugins=[];var tu=eu;f.handleByList(l.Application,tu._plugins),f.add(Xl);var nu={a:7,c:6,h:1,l:2,m:2,q:4,s:4,t:2,v:1,z:0},ru=/([astvzqmhlc])([^astvzqmhlc]*)/gi,iu=/-?[0-9]*\.?[0-9]+(?:e[-+]?\d+)?/gi;function au(e){let t=[];return e.replace(ru,(e,n,r)=>{let i=n.toLowerCase(),a=n,o=ou(r);for(i===`m`&&o.length>2&&(t.push([a,...o.splice(0,2)]),i=`l`,a=a===`m`?`l`:`L`);;){if(o.length===nu[i])return t.push([a,...o]),``;if(o.length<nu[i])throw Error(`malformed path data`);t.push([a,...o.splice(0,nu[i])])}}),t}function ou(e){let t=e.match(iu);return t?t.map(Number):[]}function su(e,t){let n=au(e),r=[],i=null,a=0,o=0;for(let e=0;e<n.length;e++){let s=n[e],c=s[0],l=s;switch(c){case`M`:a=l[1],o=l[2],t.moveTo(a,o);break;case`m`:a+=l[1],o+=l[2],t.moveTo(a,o);break;case`H`:a=l[1],t.lineTo(a,o);break;case`h`:a+=l[1],t.lineTo(a,o);break;case`V`:o=l[1],t.lineTo(a,o);break;case`v`:o+=l[1],t.lineTo(a,o);break;case`L`:a=l[1],o=l[2],t.lineTo(a,o);break;case`l`:a+=l[1],o+=l[2],t.lineTo(a,o);break;case`C`:a=l[5],o=l[6],t.bezierCurveTo(l[1],l[2],l[3],l[4],a,o);break;case`c`:t.bezierCurveTo(a+l[1],o+l[2],a+l[3],o+l[4],a+l[5],o+l[6]),a+=l[5],o+=l[6];break;case`S`:a=l[3],o=l[4],t.bezierCurveToShort(l[1],l[2],a,o);break;case`s`:t.bezierCurveToShort(a+l[1],o+l[2],a+l[3],o+l[4]),a+=l[3],o+=l[4];break;case`Q`:a=l[3],o=l[4],t.quadraticCurveTo(l[1],l[2],a,o);break;case`q`:t.quadraticCurveTo(a+l[1],o+l[2],a+l[3],o+l[4]),a+=l[3],o+=l[4];break;case`T`:a=l[1],o=l[2],t.quadraticCurveToShort(a,o);break;case`t`:a+=l[1],o+=l[2],t.quadraticCurveToShort(a,o);break;case`A`:a=l[6],o=l[7],t.arcToSvg(l[1],l[2],l[3],l[4],l[5],a,o);break;case`a`:a+=l[6],o+=l[7],t.arcToSvg(l[1],l[2],l[3],l[4],l[5],a,o);break;case`Z`:case`z`:t.closePath(),r.length>0&&(i=r.pop(),i?(a=i.startX,o=i.startY):(a=0,o=0)),i=null;break;default:k(`Unknown SVG path command: ${c}`)}c!==`Z`&&c!==`z`&&i===null&&(i={startX:a,startY:o},r.push(i))}return t}var cu=class e{constructor(e=0,t=0,n=0){this.type=`circle`,this.x=e,this.y=t,this.radius=n}clone(){return new e(this.x,this.y,this.radius)}contains(e,t){if(this.radius<=0)return!1;let n=this.radius*this.radius,r=this.x-e,i=this.y-t;return r*=r,i*=i,r+i<=n}strokeContains(e,t,n,r=.5){if(this.radius===0)return!1;let i=this.x-e,a=this.y-t,o=this.radius,s=(1-r)*n,c=Math.sqrt(i*i+a*a);return c<=o+s&&c>o-(n-s)}getBounds(e){return e||=new pn,e.x=this.x-this.radius,e.y=this.y-this.radius,e.width=this.radius*2,e.height=this.radius*2,e}copyFrom(e){return this.x=e.x,this.y=e.y,this.radius=e.radius,this}copyTo(e){return e.copyFrom(this),e}toString(){return`[pixi.js/math:Circle x=${this.x} y=${this.y} radius=${this.radius}]`}},lu=class e{constructor(e=0,t=0,n=0,r=0){this.type=`ellipse`,this.x=e,this.y=t,this.halfWidth=n,this.halfHeight=r}clone(){return new e(this.x,this.y,this.halfWidth,this.halfHeight)}contains(e,t){if(this.halfWidth<=0||this.halfHeight<=0)return!1;let n=(e-this.x)/this.halfWidth,r=(t-this.y)/this.halfHeight;return n*=n,r*=r,n+r<=1}strokeContains(e,t,n,r=.5){let{halfWidth:i,halfHeight:a}=this;if(i<=0||a<=0)return!1;let o=n*(1-r),s=n-o,c=i-s,l=a-s,u=i+o,d=a+o,f=e-this.x,p=t-this.y;return f*f/(u*u)+p*p/(d*d)>1?!1:c<=0||l<=0||f*f/(c*c)+p*p/(l*l)>1}getBounds(e){return e||=new pn,e.x=this.x-this.halfWidth,e.y=this.y-this.halfHeight,e.width=this.halfWidth*2,e.height=this.halfHeight*2,e}copyFrom(e){return this.x=e.x,this.y=e.y,this.halfWidth=e.halfWidth,this.halfHeight=e.halfHeight,this}copyTo(e){return e.copyFrom(this),e}toString(){return`[pixi.js/math:Ellipse x=${this.x} y=${this.y} halfWidth=${this.halfWidth} halfHeight=${this.halfHeight}]`}};function uu(e){let t=e.length;if(t<6)return 1;let n=0;for(let r=0,i=e[t-2],a=e[t-1];r<t;r+=2){let t=e[r],o=e[r+1];n+=(t-i)*(o+a),i=t,a=o}return n<0?-1:1}function du(e,t,n,r,i,a){let o=e-n,s=t-r,c=i-n,l=a-r,u=o*c+s*l,d=c*c+l*l,f=-1;d!==0&&(f=u/d);let p,m;f<0?(p=n,m=r):f>1?(p=i,m=a):(p=n+f*c,m=r+f*l);let h=e-p,g=t-m;return h*h+g*g}var fu,pu,mu=class e{constructor(...e){this.type=`polygon`;let t=Array.isArray(e[0])?e[0]:e;if(typeof t[0]!=`number`){let e=[];for(let n=0,r=t.length;n<r;n++)e.push(t[n].x,t[n].y);t=e}this.points=t,this.closePath=!0}isClockwise(){let e=0,t=this.points,n=t.length;for(let r=0;r<n;r+=2){let i=t[r],a=t[r+1],o=t[(r+2)%n],s=t[(r+3)%n];e+=(o-i)*(s+a)}return e<0}containsPolygon(e){let t=this.getBounds(fu),n=e.getBounds(pu);if(!t.containsRect(n))return!1;let r=e.points;for(let e=0;e<r.length;e+=2){let t=r[e],n=r[e+1];if(!this.contains(t,n))return!1}return!0}clone(){let t=this.points.slice(),n=new e(t);return n.closePath=this.closePath,n}contains(e,t){let n=!1,r=this.points.length/2;for(let i=0,a=r-1;i<r;a=i++){let r=this.points[i*2],o=this.points[i*2+1],s=this.points[a*2],c=this.points[a*2+1];o>t!=c>t&&e<(s-r)*((t-o)/(c-o))+r&&(n=!n)}return n}strokeContains(e,t,n,r=.5){let{points:i}=this,a=n*(r===.5?r:(r-.5)*uu(i)+.5),o=n-a,s=a*a,c=o*o,l=i.length-(this.closePath?0:2);for(let n=0;n<l;n+=2){let r=i[n],a=i[n+1],o=i[(n+2)%i.length],l=i[(n+3)%i.length];if(du(e,t,r,a,o,l)<=(Math.sign((o-r)*(t-a)-(l-a)*(e-r))<0?s:c))return!0}return!1}getBounds(e){e||=new pn;let t=this.points,n=1/0,r=-1/0,i=1/0,a=-1/0;for(let e=0,o=t.length;e<o;e+=2){let o=t[e],s=t[e+1];n=o<n?o:n,r=o>r?o:r,i=s<i?s:i,a=s>a?s:a}return e.x=n,e.width=r-n,e.y=i,e.height=a-i,e}copyFrom(e){return this.points=e.points.slice(),this.closePath=e.closePath,this}copyTo(e){return e.copyFrom(this),e}toString(){return`[pixi.js/math:PolygoncloseStroke=${this.closePath}points=${this.points.reduce((e,t)=>`${e}, ${t}`,``)}]`}get lastX(){return this.points[this.points.length-2]}get lastY(){return this.points[this.points.length-1]}get x(){return A(`8.11.0`,`Polygon.lastX is deprecated, please use Polygon.lastX instead.`),this.points[this.points.length-2]}get y(){return A(`8.11.0`,`Polygon.y is deprecated, please use Polygon.lastY instead.`),this.points[this.points.length-1]}get startX(){return this.points[0]}get startY(){return this.points[1]}},hu=(e,t,n,r,i,a,o)=>{let s=e-n,c=t-r,l=Math.sqrt(s*s+c*c);return l>=i-a&&l<=i+o},gu=class e{constructor(e=0,t=0,n=0,r=0,i=20){this.type=`roundedRectangle`,this.x=e,this.y=t,this.width=n,this.height=r,this.radius=i}getBounds(e){return e||=new pn,e.x=this.x,e.y=this.y,e.width=this.width,e.height=this.height,e}clone(){return new e(this.x,this.y,this.width,this.height,this.radius)}copyFrom(e){return this.x=e.x,this.y=e.y,this.width=e.width,this.height=e.height,this.radius=e.radius,this}copyTo(e){return e.copyFrom(this),e}contains(e,t){if(this.width<=0||this.height<=0)return!1;if(e>=this.x&&e<=this.x+this.width&&t>=this.y&&t<=this.y+this.height){let n=Math.max(0,Math.min(this.radius,Math.min(this.width,this.height)/2));if(t>=this.y+n&&t<=this.y+this.height-n||e>=this.x+n&&e<=this.x+this.width-n)return!0;let r=e-(this.x+n),i=t-(this.y+n),a=n*n;if(r*r+i*i<=a||(r=e-(this.x+this.width-n),r*r+i*i<=a)||(i=t-(this.y+this.height-n),r*r+i*i<=a)||(r=e-(this.x+n),r*r+i*i<=a))return!0}return!1}strokeContains(e,t,n,r=.5){let{x:i,y:a,width:o,height:s}=this,c=Math.max(0,Math.min(this.radius,Math.min(o,s)/2)),l=n*(1-r),u=n-l,d=i+c,f=a+c,p=o-c*2,m=s-c*2,h=i+o,g=a+s;return(e>=i-l&&e<=i+u||e>=h-u&&e<=h+l)&&t>=f&&t<=f+m||(t>=a-l&&t<=a+u||t>=g-u&&t<=g+l)&&e>=d&&e<=d+p||e<d&&t<f&&hu(e,t,d,f,c,u,l)||e>h-c&&t<f&&hu(e,t,h-c,f,c,u,l)||e>h-c&&t>g-c&&hu(e,t,h-c,g-c,c,u,l)||e<d&&t>g-c&&hu(e,t,d,g-c,c,u,l)}toString(){return`[pixi.js/math:RoundedRectangle x=${this.x} y=${this.y}width=${this.width} height=${this.height} radius=${this.radius}]`}};function _u(e,t,n,r){if(n??=0,r??=Math.min(e.byteLength-n,t.byteLength),!(n&7)&&!(r&7)){let i=r/8;new Float64Array(t,0,i).set(new Float64Array(e,n,i))}else if(!(n&3)&&!(r&3)){let i=r/4;new Float32Array(t,0,i).set(new Float32Array(e,n,i))}else new Uint8Array(t).set(new Uint8Array(e,n,r))}var vu={normal:`normal-npm`,add:`add-npm`,screen:`screen-npm`},yu=(e=>(e[e.DISABLED=0]=`DISABLED`,e[e.RENDERING_MASK_ADD=1]=`RENDERING_MASK_ADD`,e[e.MASK_ACTIVE=2]=`MASK_ACTIVE`,e[e.INVERSE_MASK_ACTIVE=3]=`INVERSE_MASK_ACTIVE`,e[e.RENDERING_MASK_REMOVE=4]=`RENDERING_MASK_REMOVE`,e[e.NONE=5]=`NONE`,e))(yu||{});function bu(e,t){return t.alphaMode===`no-premultiply-alpha`&&vu[e]||e}var xu=`precision mediump float;
void main(void){
float test = 0.1;
%forloop%
gl_FragColor = vec4(0.0);
}`;function Su(e){let t=``;for(let n=0;n<e;++n)n>0&&(t+=`
else `),n<e-1&&(t+=`if(test == ${n}.0){}`);return t}function Cu(e,t){if(e===0)throw Error("Invalid value of `0` passed to `checkMaxIfStatementsInShader`");let n=t.createShader(t.FRAGMENT_SHADER);try{for(;;){let r=xu.replace(/%forloop%/gi,Su(e));if(t.shaderSource(n,r),t.compileShader(n),!t.getShaderParameter(n,t.COMPILE_STATUS))e=e/2|0;else break}}finally{t.deleteShader(n)}return e}var wu=null;function Tu(){if(wu)return wu;let e=Yc();return wu=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),wu=Cu(wu,e),e.getExtension(`WEBGL_lose_context`)?.loseContext(),wu}var Eu=class{constructor(){this.ids=Object.create(null),this.textures=[],this.count=0}clear(){for(let e=0;e<this.count;e++){let t=this.textures[e];this.textures[e]=null,this.ids[t.uid]=null}this.count=0}},Du=class{constructor(){this.renderPipeId=`batch`,this.action=`startBatch`,this.start=0,this.size=0,this.textures=new Eu,this.blendMode=`normal`,this.topology=`triangle-strip`,this.canBundle=!0}destroy(){this.textures=null,this.gpuBindGroup=null,this.bindGroup=null,this.batcher=null,this.elements=null}},Ou=[],ku=0;en.register({clear:()=>{if(Ou.length>0)for(let e of Ou)e&&e.destroy();Ou.length=0,ku=0}});function Au(){return ku>0?Ou[--ku]:new Du}function ju(e){e.elements=null,Ou[ku++]=e}var Mu=0,Nu=class e{constructor(t){this.uid=_(`batcher`),this.dirty=!0,this.batchIndex=0,this.batches=[],this._elements=[],t={...e.defaultOptions,...t},t.maxTextures||(A(`v8.8.0`,`maxTextures is a required option for Batcher now, please pass it in the options`),t.maxTextures=Tu());let{maxTextures:n,attributesInitialSize:r,indicesInitialSize:i}=t;this.attributeBuffer=new yi(r*4),this.indexBuffer=new Uint16Array(i),this.maxTextures=n}begin(){this.elementSize=0,this.elementStart=0,this.indexSize=0,this.attributeSize=0;for(let e=0;e<this.batchIndex;e++)ju(this.batches[e]);this.batchIndex=0,this._batchIndexStart=0,this._batchIndexSize=0,this.dirty=!0}add(e){this._elements[this.elementSize++]=e,e._indexStart=this.indexSize,e._attributeStart=this.attributeSize,e._batcher=this,this.indexSize+=e.indexSize,this.attributeSize+=e.attributeSize*this.vertexSize}checkAndUpdateTexture(e,t){let n=e._batch.textures.ids[t._source.uid];return!n&&n!==0?!1:(e._textureId=n,e.texture=t,!0)}updateElement(e){this.dirty=!0;let t=this.attributeBuffer;e.packAsQuad?this.packQuadAttributes(e,t.float32View,t.uint32View,e._attributeStart,e._textureId):this.packAttributes(e,t.float32View,t.uint32View,e._attributeStart,e._textureId)}break(e){let t=this._elements;if(!t[this.elementStart])return;let n=Au(),r=n.textures;r.clear();let i=t[this.elementStart],a=bu(i.blendMode,i.texture._source),o=i.topology;this.attributeSize*4>this.attributeBuffer.size&&this._resizeAttributeBuffer(this.attributeSize*4),this.indexSize>this.indexBuffer.length&&this._resizeIndexBuffer(this.indexSize);let s=this.attributeBuffer.float32View,c=this.attributeBuffer.uint32View,l=this.indexBuffer,u=this._batchIndexSize,d=this._batchIndexStart,f=`startBatch`,p=[],m=this.maxTextures;for(let i=this.elementStart;i<this.elementSize;++i){let h=t[i];t[i]=null;let g=h.texture._source,_=bu(h.blendMode,g),v=a!==_||o!==h.topology;g._batchTick===Mu&&!v?(h._textureId=g._textureBindLocation,u+=h.indexSize,h.packAsQuad?(this.packQuadAttributes(h,s,c,h._attributeStart,h._textureId),this.packQuadIndex(l,h._indexStart,h._attributeStart/this.vertexSize)):(this.packAttributes(h,s,c,h._attributeStart,h._textureId),this.packIndex(h,l,h._indexStart,h._attributeStart/this.vertexSize)),h._batch=n,p.push(h)):((r.count>=m||v)&&(this._finishBatch(n,d,u-d,r,a,o,e,f,p),f=`renderBatch`,d=u,a=_,o=h.topology,n=Au(),r=n.textures,r.clear(),p=[],++Mu),g._batchTick=Mu,h._textureId=g._textureBindLocation=r.count,r.ids[g.uid]=r.count,r.textures[r.count++]=g,h._batch=n,p.push(h),u+=h.indexSize,h.packAsQuad?(this.packQuadAttributes(h,s,c,h._attributeStart,h._textureId),this.packQuadIndex(l,h._indexStart,h._attributeStart/this.vertexSize)):(this.packAttributes(h,s,c,h._attributeStart,h._textureId),this.packIndex(h,l,h._indexStart,h._attributeStart/this.vertexSize)))}r.count>0&&(this._finishBatch(n,d,u-d,r,a,o,e,f,p),d=u,++Mu),this.elementStart=this.elementSize,this._batchIndexStart=d,this._batchIndexSize=u}_finishBatch(e,t,n,r,i,a,o,s,c){e.gpuBindGroup=null,e.bindGroup=null,e.action=s,e.batcher=this,e.textures=r,e.blendMode=i,e.topology=a,e.start=t,e.size=n,e.elements=c,++Mu,this.batches[this.batchIndex++]=e,o.add(e)}finish(e){this.break(e)}ensureAttributeBuffer(e){e*4<=this.attributeBuffer.size||this._resizeAttributeBuffer(e*4)}ensureIndexBuffer(e){e<=this.indexBuffer.length||this._resizeIndexBuffer(e)}_resizeAttributeBuffer(e){let t=new yi(Math.max(e,this.attributeBuffer.size*2));_u(this.attributeBuffer.rawBinaryData,t.rawBinaryData),this.attributeBuffer=t}_resizeIndexBuffer(e){let t=this.indexBuffer,n=Math.max(e,t.length*1.5);n+=n%2;let r=n>65535?new Uint32Array(n):new Uint16Array(n);if(r.BYTES_PER_ELEMENT!==t.BYTES_PER_ELEMENT)for(let e=0;e<t.length;e++)r[e]=t[e];else _u(t.buffer,r.buffer);this.indexBuffer=r}packQuadIndex(e,t,n){e[t]=n+0,e[t+1]=n+1,e[t+2]=n+2,e[t+3]=n+0,e[t+4]=n+2,e[t+5]=n+3}packIndex(e,t,n,r){let i=e.indices,a=e.indexSize,o=e.indexOffset,s=e.attributeOffset;for(let e=0;e<a;e++)t[n++]=r+i[e+o]-s}destroy(e={}){if(this.batches!==null){for(let e=0;e<this.batchIndex;e++)ju(this.batches[e]);this.batches=null,this.geometry.destroy(!0),this.geometry=null,e.shader&&(this.shader?.destroy(),this.shader=null);for(let e=0;e<this._elements.length;e++)this._elements[e]&&(this._elements[e]._batch=null);this._elements=null,this.indexBuffer=null,this.attributeBuffer.destroy(),this.attributeBuffer=null}}};Nu.defaultOptions={maxTextures:null,attributesInitialSize:4,indicesInitialSize:6};var Pu=Nu,Fu=new Float32Array(1),Iu=new Uint32Array(1),Lu=class extends vi{constructor(){let e=new y({data:Fu,label:`attribute-batch-buffer`,usage:v.VERTEX|v.COPY_DST,shrinkToFit:!1}),t=new y({data:Iu,label:`index-batch-buffer`,usage:v.INDEX|v.COPY_DST,shrinkToFit:!1});super({attributes:{aPosition:{buffer:e,format:`float32x2`,stride:24,offset:0},aUV:{buffer:e,format:`float32x2`,stride:24,offset:8},aColor:{buffer:e,format:`unorm8x4`,stride:24,offset:16},aTextureIdAndRound:{buffer:e,format:`uint16x2`,stride:24,offset:20}},indexBuffer:t})}};function Ru(e,t,n){if(e)for(let r in e){let i=t[r.toLocaleLowerCase()];if(i){let t=e[r];r===`header`&&(t=t.replace(/@in\s+[^;]+;\s*/g,``).replace(/@out\s+[^;]+;\s*/g,``)),n&&i.push(`//----${n}----//`),i.push(t)}else k(`${r} placement hook does not exist in shader`)}}var zu=/\{\{(.*?)\}\}/g;function Bu(e){let t={};return(e.match(zu)?.map(e=>e.replace(/[{()}]/g,``))??[]).forEach(e=>{t[e]=[]}),t}function Vu(e,t){let n,r=/@in\s+([^;]+);/g;for(;(n=r.exec(e))!==null;)t.push(n[1])}function Hu(e,t,n=!1){let r=[];Vu(t,r),e.forEach(e=>{e.header&&Vu(e.header,r)});let i=r;n&&i.sort();let a=i.map((e,t)=>`       @location(${t}) ${e},`).join(`
`),o=t.replace(/@in\s+[^;]+;\s*/g,``);return o=o.replace(`{{in}}`,`
${a}
`),o}function Uu(e,t){let n,r=/@out\s+([^;]+);/g;for(;(n=r.exec(e))!==null;)t.push(n[1])}function Wu(e){let t=/\b(\w+)\s*:/g.exec(e);return t?t[1]:``}function Gu(e){return e.replace(/@.*?\s+/g,``)}function Ku(e,t){let n=[];Uu(t,n),e.forEach(e=>{e.header&&Uu(e.header,n)});let r=0,i=n.sort().map(e=>e.indexOf(`builtin`)>-1?e:`@location(${r++}) ${e}`).join(`,
`),a=n.sort().map(e=>`       var ${Gu(e)};`).join(`
`),o=`return VSOutput(
            ${n.sort().map(e=>` ${Wu(e)}`).join(`,
`)});`,s=t.replace(/@out\s+[^;]+;\s*/g,``);return s=s.replace(`{{struct}}`,`
${i}
`),s=s.replace(`{{start}}`,`
${a}
`),s=s.replace(`{{return}}`,`
${o}
`),s}function qu(e,t){let n=e;for(let e in t){let r=t[e];n=r.join(`
`).length?n.replace(`{{${e}}}`,`//-----${e} START-----//
${r.join(`
`)}
//----${e} FINISH----//`):n.replace(`{{${e}}}`,``)}return n}var Ju=Object.create(null),Yu=new Map,Xu=0;function Zu({template:e,bits:t}){let n=ed(e,t);if(Ju[n])return Ju[n];let{vertex:r,fragment:i}=$u(e,t);return Ju[n]=td(r,i,t),Ju[n]}function Qu({template:e,bits:t}){let n=ed(e,t);return Ju[n]||(Ju[n]=td(e.vertex,e.fragment,t)),Ju[n]}function $u(e,t){let n=t.map(e=>e.vertex).filter(e=>!!e),r=t.map(e=>e.fragment).filter(e=>!!e),i=Hu(n,e.vertex,!0);i=Ku(n,i);let a=Hu(r,e.fragment,!0);return{vertex:i,fragment:a}}function ed(e,t){return t.map(e=>(Yu.has(e)||Yu.set(e,Xu++),Yu.get(e))).sort((e,t)=>e-t).join(`-`)+e.vertex+e.fragment}function td(e,t,n){let r=Bu(e),i=Bu(t);return n.forEach(e=>{Ru(e.vertex,r,e.name),Ru(e.fragment,i,e.name)}),{vertex:qu(e,r),fragment:qu(t,i)}}var nd=`
    @in aPosition: vec2<f32>;
    @in aUV: vec2<f32>;

    @out @builtin(position) vPosition: vec4<f32>;
    @out vUV : vec2<f32>;
    @out vColor : vec4<f32>;

    {{header}}

    struct VSOutput {
        {{struct}}
    };

    @vertex
    fn main( {{in}} ) -> VSOutput {

        var worldTransformMatrix = globalUniforms.uWorldTransformMatrix;
        var modelMatrix = mat3x3<f32>(
            1.0, 0.0, 0.0,
            0.0, 1.0, 0.0,
            0.0, 0.0, 1.0
          );
        var position = aPosition;
        var uv = aUV;

        {{start}}

        vColor = vec4<f32>(1., 1., 1., 1.);

        {{main}}

        vUV = uv;

        var modelViewProjectionMatrix = globalUniforms.uProjectionMatrix * worldTransformMatrix * modelMatrix;

        vPosition =  vec4<f32>((modelViewProjectionMatrix *  vec3<f32>(position, 1.0)).xy, 0.0, 1.0);

        vColor *= globalUniforms.uWorldColorAlpha;

        {{end}}

        {{return}}
    };
`,rd=`
    @in vUV : vec2<f32>;
    @in vColor : vec4<f32>;

    {{header}}

    @fragment
    fn main(
        {{in}}
      ) -> @location(0) vec4<f32> {

        {{start}}

        var outColor:vec4<f32>;

        {{main}}

        var finalColor:vec4<f32> = outColor * vColor;

        {{end}}

        return finalColor;
      };
`,id=`
    in vec2 aPosition;
    in vec2 aUV;

    out vec4 vColor;
    out vec2 vUV;

    {{header}}

    void main(void){

        mat3 worldTransformMatrix = uWorldTransformMatrix;
        mat3 modelMatrix = mat3(
            1.0, 0.0, 0.0,
            0.0, 1.0, 0.0,
            0.0, 0.0, 1.0
          );
        vec2 position = aPosition;
        vec2 uv = aUV;

        {{start}}

        vColor = vec4(1.);

        {{main}}

        vUV = uv;

        mat3 modelViewProjectionMatrix = uProjectionMatrix * worldTransformMatrix * modelMatrix;

        gl_Position = vec4((modelViewProjectionMatrix * vec3(position, 1.0)).xy, 0.0, 1.0);

        vColor *= uWorldColorAlpha;

        {{end}}
    }
`,ad=`

    in vec4 vColor;
    in vec2 vUV;

    out vec4 finalColor;

    {{header}}

    void main(void) {

        {{start}}

        vec4 outColor;

        {{main}}

        finalColor = outColor * vColor;

        {{end}}
    }
`,od={name:`global-uniforms-bit`,vertex:{header:`
        struct GlobalUniforms {
            uProjectionMatrix:mat3x3<f32>,
            uWorldTransformMatrix:mat3x3<f32>,
            uWorldColorAlpha: vec4<f32>,
            uResolution: vec2<f32>,
        }

        @group(0) @binding(0) var<uniform> globalUniforms : GlobalUniforms;
        `}},sd={name:`global-uniforms-bit`,vertex:{header:`
          uniform mat3 uProjectionMatrix;
          uniform mat3 uWorldTransformMatrix;
          uniform vec4 uWorldColorAlpha;
          uniform vec2 uResolution;
        `}};function cd({bits:e,name:t}){let n=Zu({template:{fragment:rd,vertex:nd},bits:[od,...e]});return El.from({name:t,vertex:{source:n.vertex,entryPoint:`main`},fragment:{source:n.fragment,entryPoint:`main`}})}function ld({bits:e,name:t}){return new fl({name:t,...Qu({template:{vertex:id,fragment:ad},bits:[sd,...e]})})}var ud={name:`color-bit`,vertex:{header:`
            @in aColor: vec4<f32>;
        `,main:`
            vColor *= vec4<f32>(aColor.rgb * aColor.a, aColor.a);
        `}},dd={name:`color-bit`,vertex:{header:`
            in vec4 aColor;
        `,main:`
            vColor *= vec4(aColor.rgb * aColor.a, aColor.a);
        `}},fd={};function pd(e){let t=[];if(e===1)t.push(`@group(1) @binding(0) var textureSource1: texture_2d<f32>;`),t.push(`@group(1) @binding(1) var textureSampler1: sampler;`);else{let n=0;for(let r=0;r<e;r++)t.push(`@group(1) @binding(${n++}) var textureSource${r+1}: texture_2d<f32>;`),t.push(`@group(1) @binding(${n++}) var textureSampler${r+1}: sampler;`)}return t.join(`
`)}function md(e){let t=[];if(e===1)t.push(`outColor = textureSampleGrad(textureSource1, textureSampler1, vUV, uvDx, uvDy);`);else{t.push(`switch vTextureId {`);for(let n=0;n<e;n++)n===e-1?t.push(`  default:{`):t.push(`  case ${n}:{`),t.push(`      outColor = textureSampleGrad(textureSource${n+1}, textureSampler${n+1}, vUV, uvDx, uvDy);`),t.push(`      break;}`);t.push(`}`)}return t.join(`
`)}function hd(e){return fd[e]||(fd[e]={name:`texture-batch-bit`,vertex:{header:`
                @in aTextureIdAndRound: vec2<u32>;
                @out @interpolate(flat) vTextureId : u32;
            `,main:`
                vTextureId = aTextureIdAndRound.y;
            `,end:`
                if(aTextureIdAndRound.x == 1)
                {
                    vPosition = vec4<f32>(roundPixels(vPosition.xy, globalUniforms.uResolution), vPosition.zw);
                }
            `},fragment:{header:`
                @in @interpolate(flat) vTextureId: u32;

                ${pd(e)}
            `,main:`
                var uvDx = dpdx(vUV);
                var uvDy = dpdy(vUV);

                ${md(e)}
            `}}),fd[e]}var gd={};function _d(e){let t=[];for(let n=0;n<e;n++)n>0&&t.push(`else`),n<e-1&&t.push(`if(vTextureId < ${n}.5)`),t.push(`{`),t.push(`	outColor = texture(uTextures[${n}], vUV);`),t.push(`}`);return t.join(`
`)}function vd(e){return gd[e]||(gd[e]={name:`texture-batch-bit`,vertex:{header:`
                in vec2 aTextureIdAndRound;
                out float vTextureId;

            `,main:`
                vTextureId = aTextureIdAndRound.y;
            `,end:`
                if(aTextureIdAndRound.x == 1.)
                {
                    gl_Position.xy = roundPixels(gl_Position.xy, uResolution);
                }
            `},fragment:{header:`
                in float vTextureId;

                uniform sampler2D uTextures[${e}];

            `,main:`

                ${_d(e)}
            `}}),gd[e]}var yd={name:`round-pixels-bit`,vertex:{header:`
            fn roundPixels(position: vec2<f32>, targetSize: vec2<f32>) -> vec2<f32>
            {
                return (floor(((position * 0.5 + 0.5) * targetSize) + 0.5) / targetSize) * 2.0 - 1.0;
            }
        `}},bd={name:`round-pixels-bit`,vertex:{header:`
            vec2 roundPixels(vec2 position, vec2 targetSize)
            {
                return (floor(((position * 0.5 + 0.5) * targetSize) + 0.5) / targetSize) * 2.0 - 1.0;
            }
        `}},xd={};function Sd(e){let t=xd[e];if(t)return t;let n=new Int32Array(e);for(let t=0;t<e;t++)n[t]=t;return t=xd[e]=new fe({uTextures:{value:n,type:`i32`,size:e}},{isStatic:!0}),t}var Cd=class extends Ml{constructor(e){let t=ld({name:`batch`,bits:[dd,vd(e),bd]}),n=cd({name:`batch`,bits:[ud,hd(e),yd]});super({glProgram:t,gpuProgram:n,resources:{batchSamplers:Sd(e)}}),this.maxTextures=e}},wd=null,Td=class e extends Pu{constructor(t){super(t),this.geometry=new Lu,this.name=e.extension.name,this.vertexSize=6,wd??=new Cd(t.maxTextures),this.shader=wd}packAttributes(e,t,n,r,i){let a=i<<16|e.roundPixels&65535,o=e.transform,s=o.a,c=o.b,l=o.c,u=o.d,d=o.tx,f=o.ty,{positions:p,uvs:m}=e,h=e.color,g=e.attributeOffset,_=g+e.attributeSize;for(let e=g;e<_;e++){let i=e*2,o=p[i],g=p[i+1];t[r++]=s*o+l*g+d,t[r++]=u*g+c*o+f,t[r++]=m[i],t[r++]=m[i+1],n[r++]=h,n[r++]=a}}packQuadAttributes(e,t,n,r,i){let a=e.texture,o=e.transform,s=o.a,c=o.b,l=o.c,u=o.d,d=o.tx,f=o.ty,p=e.bounds,m=p.maxX,h=p.minX,g=p.maxY,_=p.minY,v=a.uvs,y=e.color,b=i<<16|e.roundPixels&65535;t[r+0]=s*h+l*_+d,t[r+1]=u*_+c*h+f,t[r+2]=v.x0,t[r+3]=v.y0,n[r+4]=y,n[r+5]=b,t[r+6]=s*m+l*_+d,t[r+7]=u*_+c*m+f,t[r+8]=v.x1,t[r+9]=v.y1,n[r+10]=y,n[r+11]=b,t[r+12]=s*m+l*g+d,t[r+13]=u*g+c*m+f,t[r+14]=v.x2,t[r+15]=v.y2,n[r+16]=y,n[r+17]=b,t[r+18]=s*h+l*g+d,t[r+19]=u*g+c*h+f,t[r+20]=v.x3,t[r+21]=v.y3,n[r+22]=y,n[r+23]=b}_updateMaxTextures(e){this.shader.maxTextures!==e&&(wd=new Cd(e),this.shader=wd)}destroy(){this.shader=null,super.destroy()}};Td.extension={type:[l.Batcher],name:`default`};var Ed=Td,Dd={};function Od(e,t,n){let r=0x811c9dc5;for(let n=0;n<t;n++)r^=e[n].uid,r=Math.imul(r,16777619),r>>>=0;return Dd[r]||kd(e,t,r,n)}function kd(e,t,n,r){let i={},a=0;for(let n=0;n<r;n++){let r=n<t?e[n]:N.EMPTY.source;i[a++]=r.source,i[a++]=r.style}let o=new kl(i);return Dd[n]=o,o}var Ad=class{constructor(e){this.items=Object.create(null);let{renderer:t,type:n,onUnload:r,priority:i,name:a}=e;this._renderer=t,t.gc.addResourceHash(this,`items`,n,i??0),this._onUnload=r,this.name=a}add(e){return!this.items[e.uid]&&(this.items[e.uid]=e,e.once(`unload`,this.remove,this),e._gcLastUsed=this._renderer.gc.now,!0)}remove(e,...t){if(!this.items[e.uid])return;let n=e._gpuData[this._renderer.uid];n&&(this._onUnload?.(e,...t),e.off(`unload`,this.remove,this),n.destroy(),e._gpuData[this._renderer.uid]=null,this.items[e.uid]=null)}removeAll(...e){Object.values(this.items).forEach(t=>t&&this.remove(t,...e))}destroy(...e){this.removeAll(...e),this.items=Object.create(null),this._renderer=null,this._onUnload=null}},jd=class{constructor(){this.instructions=new Ln}init(e){let t=e.maxTextures;this.batcher?this.batcher._updateMaxTextures(t):this.batcher=this._createBatcher(t),this.instructions.reset()}destroy(){this.batcher.destroy(),this.instructions.destroy(),this.batcher=null,this.instructions=null}},Md=class{constructor(){this.batches=[]}reset(){this.batches&&this.batches.forEach(e=>{nn.return(e)}),this.graphicsData&&nn.return(this.graphicsData),this.isBatchable=!1,this.context=null,this.batches.length=0,this.graphicsData=null}destroy(){this.reset(),this.batches=null}},Nd=class{constructor(e,t){this._renderer=e,this._managedContexts=new Ad({renderer:e,type:`resource`,name:t})}getContextRenderData(e){return this._getGpuData(e).graphicsData||this._initContextRenderData(e)}updateGpuContext(e){let t=!!this._getGpuData(e),n=this._getGpuData(e)||this._initContext(e);if(e.dirty||!t){t&&(n.reset(),n.context=e),this._buildContextData(e,n);let r=e.batchMode;n.isBatchable=e.customShader||r===`no-batch`?!1:r!==`auto`||this._getGeometrySize(n).attributes<400,e.dirty=!1}return n}getGpuContext(e){return this._getGpuData(e)||this._initContext(e)}_getGpuData(e){return e._gpuData[this._renderer.uid]}_initContextRenderData(e){let t=this._renderer.limits.maxBatchableTextures,n=this._getGpuData(e),r=this._getRenderData(t,n),{batches:i}=n;n.graphicsData=r;let{attributes:a,indices:o}=this._getGeometrySize(n);for(let e=0;e<i.length;e++)i[e].applyTransform=!1;let s=r.batcher;s.ensureAttributeBuffer(a),s.ensureIndexBuffer(o),s.begin();for(let e=0;e<i.length;e++)s.add(i[e]);s.finish(r.instructions);let c=s.geometry;c.indexBuffer.setDataWithSize(s.indexBuffer,s.indexSize,!0),c.buffers[0].setDataWithSize(s.attributeBuffer.float32View,s.attributeSize,!0);let l=s.batches;for(let e=0;e<s.batchIndex;e++){let n=l[e];n.bindGroup=Od(n.textures.textures,n.textures.count,t)}return r}_initContext(e){let t=this._createGpuContext();return t.context=e,e._gpuData[this._renderer.uid]=t,this._managedContexts.add(e),t}destroy(){this._managedContexts.destroy(),this._renderer=null}};function Pd(e,t,n,r,i,a,o,s=null){let c=0;n*=t,i*=a;let l=s.a,u=s.b,d=s.c,f=s.d,p=s.tx,m=s.ty;for(;c<o;){let o=e[n],s=e[n+1];r[i]=l*o+d*s+p,r[i+1]=u*o+f*s+m,i+=a,n+=t,c++}}function Fd(e,t,n,r){let i=0;for(t*=n;i<r;)e[t]=0,e[t+1]=0,t+=n,i++}function Id(e,t,n,r,i){let a=t.a,o=t.b,s=t.c,c=t.d,l=t.tx,u=t.ty;n||=0,r||=2,i||=e.length/r-n;let d=n*r;for(let t=0;t<i;t++){let t=e[d],n=e[d+1];e[d]=a*t+s*n+l,e[d+1]=o*t+c*n+u,d+=r}}var Ld=new j,Rd=class{constructor(){this.packAsQuad=!1,this.topology=`triangle-list`,this.applyTransform=!0,this.roundPixels=0,this._batcher=null,this._batch=null}get blendMode(){return this.renderable&&this.applyTransform?this.renderable.groupBlendMode:`normal`}get color(){let e=this.baseColor,t=e>>16|e&65280|(e&255)<<16,n=this.renderable;return n?Cn(t,n.groupColor)+(this.alpha*n.groupAlpha*255<<24):t+(this.alpha*255<<24)}get transform(){return this.renderable?.groupTransform||Ld}reset(){this.applyTransform=!0,this.renderable=null,this.topology=`triangle-list`}destroy(){this.renderable=null,this.texture=null,this._batcher=null,this._batch=null}},zd=class extends Rd{constructor(){super(...arguments),this.batcherName=`default`}get uvs(){return this.geometryData.uvs}get positions(){return this.geometryData.vertices}get indices(){return this.geometryData.indices}copyTo(e){e.indexOffset=this.indexOffset,e.indexSize=this.indexSize,e.attributeOffset=this.attributeOffset,e.attributeSize=this.attributeSize,e.baseColor=this.baseColor,e.alpha=this.alpha,e.texture=this.texture,e.geometryData=this.geometryData,e.topology=this.topology}destroy(){super.destroy(),this.geometryData=null}},Bd={extension:{type:l.ShapeBuilder,name:`circle`},build(e,t){let n,r,i,a,o,s;if(e.type===`circle`){let t=e;if(o=s=t.radius,o<=0)return!1;n=t.x,r=t.y,i=a=0}else if(e.type===`ellipse`){let t=e;if(o=t.halfWidth,s=t.halfHeight,o<=0||s<=0)return!1;n=t.x,r=t.y,i=a=0}else{let t=e,c=t.width/2,l=t.height/2;n=t.x+c,r=t.y+l,o=s=Math.max(0,Math.min(t.radius,Math.min(c,l))),i=c-o,a=l-s}if(i<0||a<0)return!1;let c=Math.ceil(2.3*Math.sqrt(o+s)),l=c*8+(i?4:0)+(a?4:0);if(l===0)return!1;if(c===0)return t[0]=t[6]=n+i,t[1]=t[3]=r+a,t[2]=t[4]=n-i,t[5]=t[7]=r-a,!0;let u=0,d=c*4+(i?2:0)+2,f=d,p=l,m=i+o,h=a,g=n+m,_=n-m,v=r+h;if(t[u++]=g,t[u++]=v,t[--d]=v,t[--d]=_,a){let e=r-h;t[f++]=_,t[f++]=e,t[--p]=e,t[--p]=g}for(let e=1;e<c;e++){let l=Math.PI/2*(e/c),m=i+Math.cos(l)*o,h=a+Math.sin(l)*s,g=n+m,_=n-m,v=r+h,y=r-h;t[u++]=g,t[u++]=v,t[--d]=v,t[--d]=_,t[f++]=_,t[f++]=y,t[--p]=y,t[--p]=g}m=i,h=a+s,g=n+m,_=n-m,v=r+h;let y=r-h;return t[u++]=g,t[u++]=v,t[--p]=y,t[--p]=g,i&&(t[u++]=_,t[u++]=v,t[--p]=y,t[--p]=_),!0},triangulate(e,t,n,r,i,a){if(e.length===0)return;let o=0,s=0;for(let t=0;t<e.length;t+=2)o+=e[t],s+=e[t+1];o/=e.length/2,s/=e.length/2;let c=r;t[c*n]=o,t[c*n+1]=s;let l=c++;for(let r=0;r<e.length;r+=2)t[c*n]=e[r],t[c*n+1]=e[r+1],r>0&&(i[a++]=c,i[a++]=l,i[a++]=c-1),c++;i[a++]=l+1,i[a++]=l,i[a++]=c-1}},Vd={...Bd,extension:{...Bd.extension,name:`ellipse`}},Hd={...Bd,extension:{...Bd.extension,name:`roundedRectangle`}},Ud=1e-4,Wd=1e-4;function Gd(e,t,n,r,i,a,o,s){let c=e-n*i,l=t-r*i,u=e+n*a,d=t+r*a,f,p;o?(f=r,p=-n):(f=-r,p=n);let m=c+f,h=l+p,g=u+f,_=d+p;return s.push(m,h),s.push(g,_),2}function Kd(e,t,n,r,i,a,o,s){let c=n-e,l=r-t,u=Math.atan2(c,l),d=Math.atan2(i-e,a-t);s&&u<d?u+=Math.PI*2:!s&&u>d&&(d+=Math.PI*2);let f=u,p=d-u,m=Math.abs(p),h=Math.sqrt(c*c+l*l),g=(15*m*Math.sqrt(h)/Math.PI|0)+1,_=p/g;if(f+=_,s){o.push(e,t),o.push(n,r);for(let n=1,r=f;n<g;n++,r+=_)o.push(e,t),o.push(e+Math.sin(r)*h,t+Math.cos(r)*h);o.push(e,t),o.push(i,a)}else{o.push(n,r),o.push(e,t);for(let n=1,r=f;n<g;n++,r+=_)o.push(e+Math.sin(r)*h,t+Math.cos(r)*h),o.push(e,t);o.push(i,a),o.push(e,t)}return g*2}function qd(e,t,n,r,i,a){let o=Ud;if(e.length===0)return;let s=t,c=s.alignment;if(t.alignment!==.5){let t=uu(e);n&&(t*=-1),c=(c-.5)*t+.5}let l=new Yt(e[0],e[1]),u=new Yt(e[e.length-2],e[e.length-1]),d=r,f=Math.abs(l.x-u.x)<o&&Math.abs(l.y-u.y)<o;if(d){e=e.slice(),f&&(e.pop(),e.pop(),u.set(e[e.length-2],e[e.length-1]));let t=(l.x+u.x)*.5,n=(u.y+l.y)*.5;e.unshift(t,n),e.push(t,n)}let p=i,m=e.length/2,h=e.length,g=p.length/2,_=s.width/2,v=_*_,y=s.miterLimit*s.miterLimit,b=e[0],x=e[1],S=e[2],C=e[3],ee=0,te=0,w=-(x-C),T=b-S,E=0,D=0,ne=Math.sqrt(w*w+T*T);w/=ne,T/=ne,w*=_,T*=_;let re=c,O=(1-re)*2,k=re*2;d||(s.cap===`round`?h+=Kd(b-w*(O-k)*.5,x-T*(O-k)*.5,b-w*O,x-T*O,b+w*k,x+T*k,p,!0)+2:s.cap===`square`&&(h+=Gd(b,x,w,T,O,k,!0,p))),p.push(b-w*O,x-T*O),p.push(b+w*k,x+T*k);for(let t=1;t<m-1;++t){b=e[(t-1)*2],x=e[(t-1)*2+1],S=e[t*2],C=e[t*2+1],ee=e[(t+1)*2],te=e[(t+1)*2+1],w=-(x-C),T=b-S,ne=Math.sqrt(w*w+T*T),w/=ne,T/=ne,w*=_,T*=_,E=-(C-te),D=S-ee,ne=Math.sqrt(E*E+D*D),E/=ne,D/=ne,E*=_,D*=_;let n=S-b,r=x-C,i=S-ee,a=te-C,o=n*i+r*a,c=r*i-a*n,l=c<0;if(Math.abs(c)<.001*Math.abs(o)){p.push(S-w*O,C-T*O),p.push(S+w*k,C+T*k),o>=0&&(s.join===`round`?h+=Kd(S,C,S-w*O,C-T*O,S-E*O,C-D*O,p,!1)+4:h+=2,p.push(S-E*k,C-D*k),p.push(S+E*O,C+D*O));continue}let u=(-w+b)*(-T+C)-(-w+S)*(-T+x),d=(-E+ee)*(-D+C)-(-E+S)*(-D+te),f=(n*d-i*u)/c,m=(a*u-r*d)/c,g=(f-S)*(f-S)+(m-C)*(m-C),re=S+(f-S)*O,ie=C+(m-C)*O,ae=S-(f-S)*k,oe=C-(m-C)*k,se=Math.min(n*n+r*r,i*i+a*a),ce=l?O:k;g<=se+ce*ce*v?s.join===`bevel`||g/v>y?(l?(p.push(re,ie),p.push(S+w*k,C+T*k),p.push(re,ie),p.push(S+E*k,C+D*k)):(p.push(S-w*O,C-T*O),p.push(ae,oe),p.push(S-E*O,C-D*O),p.push(ae,oe)),h+=2):s.join===`round`?l?(p.push(re,ie),p.push(S+w*k,C+T*k),h+=Kd(S,C,S+w*k,C+T*k,S+E*k,C+D*k,p,!0)+4,p.push(re,ie),p.push(S+E*k,C+D*k)):(p.push(S-w*O,C-T*O),p.push(ae,oe),h+=Kd(S,C,S-w*O,C-T*O,S-E*O,C-D*O,p,!1)+4,p.push(S-E*O,C-D*O),p.push(ae,oe)):(p.push(re,ie),p.push(ae,oe)):(p.push(S-w*O,C-T*O),p.push(S+w*k,C+T*k),s.join===`round`?h+=l?Kd(S,C,S+w*k,C+T*k,S+E*k,C+D*k,p,!0)+2:Kd(S,C,S-w*O,C-T*O,S-E*O,C-D*O,p,!1)+2:s.join===`miter`&&g/v<=y&&(l?(p.push(ae,oe),p.push(ae,oe)):(p.push(re,ie),p.push(re,ie)),h+=2),p.push(S-E*O,C-D*O),p.push(S+E*k,C+D*k),h+=2)}b=e[(m-2)*2],x=e[(m-2)*2+1],S=e[(m-1)*2],C=e[(m-1)*2+1],w=-(x-C),T=b-S,ne=Math.sqrt(w*w+T*T),w/=ne,T/=ne,w*=_,T*=_,p.push(S-w*O,C-T*O),p.push(S+w*k,C+T*k),d||(s.cap===`round`?h+=Kd(S-w*(O-k)*.5,C-T*(O-k)*.5,S-w*O,C-T*O,S+w*k,C+T*k,p,!1)+2:s.cap===`square`&&(h+=Gd(S,C,w,T,O,k,!1,p)));let ie=Wd*Wd;for(let e=g;e<h+g-2;++e)b=p[e*2],x=p[e*2+1],S=p[(e+1)*2],C=p[(e+1)*2+1],ee=p[(e+2)*2],te=p[(e+2)*2+1],Math.abs(b*(C-te)+S*(te-x)+ee*(x-C))<ie||a.push(e,e+1,e+2)}function Jd(e,t,n,r){let i=Ud;if(e.length===0)return;let a=e[0],o=e[1],s=e[e.length-2],c=e[e.length-1],l=t||Math.abs(a-s)<i&&Math.abs(o-c)<i,u=n,d=e.length/2,f=u.length/2;for(let t=0;t<d;t++)u.push(e[t*2]),u.push(e[t*2+1]);for(let e=0;e<d-1;e++)r.push(f+e,f+e+1);l&&r.push(f+d-1,f)}function Yd(e,t,n,r,i,a,o){let s=li(e,t,2);if(!s)return;for(let e=0;e<s.length;e+=3)a[o++]=s[e]+i,a[o++]=s[e+1]+i,a[o++]=s[e+2]+i;let c=i*r;for(let t=0;t<e.length;t+=2)n[c]=e[t],n[c+1]=e[t+1],c+=r}var Xd=[],Zd={extension:{type:l.ShapeBuilder,name:`polygon`},build(e,t){for(let n=0;n<e.points.length;n++)t[n]=e.points[n];return!0},triangulate(e,t,n,r,i,a){Yd(e,Xd,t,n,r,i,a)}},Qd={extension:{type:l.ShapeBuilder,name:`rectangle`},build(e,t){let n=e,r=n.x,i=n.y,a=n.width,o=n.height;return a>0&&o>0&&(t[0]=r,t[1]=i,t[2]=r+a,t[3]=i,t[4]=r+a,t[5]=i+o,t[6]=r,t[7]=i+o,!0)},triangulate(e,t,n,r,i,a){let o=0;r*=n,t[r+o]=e[0],t[r+o+1]=e[1],o+=n,t[r+o]=e[2],t[r+o+1]=e[3],o+=n,t[r+o]=e[6],t[r+o+1]=e[7],o+=n,t[r+o]=e[4],t[r+o+1]=e[5],o+=n;let s=r/n;i[a++]=s,i[a++]=s+1,i[a++]=s+2,i[a++]=s+1,i[a++]=s+3,i[a++]=s+2}},$d={extension:{type:l.ShapeBuilder,name:`triangle`},build(e,t){return t[0]=e.x,t[1]=e.y,t[2]=e.x2,t[3]=e.y2,t[4]=e.x3,t[5]=e.y3,!0},triangulate(e,t,n,r,i,a){let o=0;r*=n,t[r+o]=e[0],t[r+o+1]=e[1],o+=n,t[r+o]=e[2],t[r+o+1]=e[3],o+=n,t[r+o]=e[4],t[r+o+1]=e[5];let s=r/n;i[a++]=s,i[a++]=s+1,i[a++]=s+2}},ef=[{offset:0,color:`white`},{offset:1,color:`black`}],tf=class e{constructor(...t){this.uid=_(`fillGradient`),this._tick=0,this.type=`linear`,this.colorStops=[];let n=of(t);n={...n.type===`radial`?e.defaultRadialOptions:e.defaultLinearOptions,...he(n)},this._textureSize=n.textureSize,this._wrapMode=n.wrapMode,n.type===`radial`?(this.center=n.center,this.outerCenter=n.outerCenter??this.center,this.innerRadius=n.innerRadius,this.outerRadius=n.outerRadius,this.scale=n.scale,this.rotation=n.rotation):(this.start=n.start,this.end=n.end),this.textureSpace=n.textureSpace,this.type=n.type,n.colorStops.forEach(e=>{this.addColorStop(e.offset,e.color)})}addColorStop(e,t){return this.colorStops.push({offset:e,color:Ht.shared.setValue(t).toHexa()}),this}buildLinearGradient(){if(this.texture)return;let{x:e,y:t}=this.start,{x:n,y:r}=this.end,i=n-e,a=r-t,o=i<0||a<0;if(this._wrapMode===`clamp-to-edge`){if(i<0){let t=e;e=n,n=t,i*=-1}if(a<0){let e=t;t=r,r=e,a*=-1}}let s=this.colorStops.length?this.colorStops:ef,c=this._textureSize,{canvas:l,context:u}=af(c,1),d=o?u.createLinearGradient(this._textureSize,0,0,0):u.createLinearGradient(0,0,this._textureSize,0);rf(d,s),u.fillStyle=d,u.fillRect(0,0,c,1),this.texture=new N({source:new pc({resource:l,addressMode:this._wrapMode})});let f=Math.sqrt(i*i+a*a),p=Math.atan2(a,i),m=new j;m.scale(f/c,1),m.rotate(p),m.translate(e,t),this.textureSpace===`local`&&m.scale(c,c),this.transform=m}buildGradient(){this.texture||this._tick++,this.type===`linear`?this.buildLinearGradient():this.buildRadialGradient()}buildRadialGradient(){if(this.texture)return;let e=this.colorStops.length?this.colorStops:ef,t=this._textureSize,{canvas:n,context:r}=af(t,t),{x:i,y:a}=this.center,{x:o,y:s}=this.outerCenter,c=this.innerRadius,l=this.outerRadius,u=o-l,d=s-l,f=t/(l*2),p=(i-u)*f,m=(a-d)*f,h=r.createRadialGradient(p,m,c*f,(o-u)*f,(s-d)*f,l*f);rf(h,e),r.fillStyle=e[e.length-1].color,r.fillRect(0,0,t,t),r.fillStyle=h,r.translate(p,m),r.rotate(this.rotation),r.scale(1,this.scale),r.translate(-p,-m),r.fillRect(0,0,t,t),this.texture=new N({source:new pc({resource:n,addressMode:this._wrapMode})});let g=new j;this.textureSpace===`local`?g.scale(2*l,2*l):g.scale(1/f,1/f),g.translate(u,d),this.transform=g}destroy(){this.texture?.destroy(!0),this.texture=null,this.transform=null,this.colorStops=[],this.start=null,this.end=null,this.center=null,this.outerCenter=null}get styleKey(){return`fill-gradient-${this.uid}-${this._tick}`}};tf.defaultLinearOptions={start:{x:0,y:0},end:{x:0,y:1},colorStops:[],textureSpace:`local`,type:`linear`,textureSize:256,wrapMode:`clamp-to-edge`},tf.defaultRadialOptions={center:{x:.5,y:.5},innerRadius:0,outerRadius:.5,colorStops:[],scale:1,rotation:0,textureSpace:`local`,type:`radial`,textureSize:256,wrapMode:`clamp-to-edge`};var nf=tf;function rf(e,t){for(let n=0;n<t.length;n++){let r=t[n];e.addColorStop(r.offset,r.color)}}function af(e,t){let n=dc.get().createCanvas(e,t);return{canvas:n,context:n.getContext(`2d`)}}function of(e){let t=e[0]??{};return(typeof t==`number`||e[1])&&(A(`8.5.2`,`use options object instead`),t={type:`linear`,start:{x:e[0],y:e[1]},end:{x:e[2],y:e[3]},textureSpace:e[4],textureSize:e[5]??nf.defaultLinearOptions.textureSize}),t}var sf=new j,cf=new pn,lf=new j;function uf(e,t,n,r){let i=t.matrix?e.copyFrom(t.matrix).invert():e.identity();if(t.textureSpace===`local`){let e=n.getBounds(cf);t.width&&e.pad(t.width);let{x:r,y:a}=e,o=1/e.width,s=1/e.height,c=-r*o,l=-a*s,u=i.a,d=i.b,f=i.c,p=i.d;i.a*=o,i.b*=o,i.c*=s,i.d*=s,i.tx=c*u+l*f+i.tx,i.ty=c*d+l*p+i.ty}else if(t.texture.rotate){let{uvs:e,orig:n}=t.texture;i.scale(1/n.width,1/n.height),i.prepend(lf.set(e.x1-e.x0,e.y1-e.y0,e.x3-e.x0,e.y3-e.y0,e.x0,e.y0))}else i.translate(t.texture.frame.x,t.texture.frame.y),i.scale(1/t.texture.source.width,1/t.texture.source.height);let a=t.texture.source.style;return!(t.fill instanceof nf)&&a.addressMode===`clamp-to-edge`&&(a.addressMode=`repeat`,a.update()),r&&i.append(sf.copyFrom(r).invert()),i}var df={};f.handleByMap(l.ShapeBuilder,df),f.add(Qd,Zd,$d,Bd,Vd,Hd);var ff=new pn,pf=new j;function mf(e,t){let{geometryData:n,batches:r}=t;r.length=0,n.indices.length=0,n.vertices.length=0,n.uvs.length=0;for(let t=0;t<e.instructions.length;t++){let i=e.instructions[t];if(i.action===`texture`)hf(i.data,r,n);else if(i.action===`fill`||i.action===`stroke`){let e=i.action===`stroke`,t=i.data.path.shapePath,a=i.data.style,o=i.data.hole;e&&o&&gf(o.shapePath,a,!0,r,n),o&&(t.shapePrimitives[t.shapePrimitives.length-1].holes=o.shapePath.shapePrimitives),gf(t,a,e,r,n)}}}function hf(e,t,n){let r=[],i=df.rectangle,a=ff;a.x=e.dx,a.y=e.dy,a.width=e.dw,a.height=e.dh;let o=e.transform;if(!i.build(a,r))return;let{vertices:s,uvs:c,indices:l}=n,u=l.length,d=s.length/2;o&&Id(r,o),i.triangulate(r,s,2,d,l,u);let f=e.image,p=f.uvs;c.push(p.x0,p.y0,p.x1,p.y1,p.x3,p.y3,p.x2,p.y2);let m=nn.get(zd);m.indexOffset=u,m.indexSize=l.length-u,m.attributeOffset=d,m.attributeSize=s.length/2-d,m.baseColor=e.style,m.alpha=e.alpha,m.texture=f,m.geometryData=n,t.push(m)}function gf(e,t,n,r,i){let{vertices:a,uvs:o,indices:s}=i;e.shapePrimitives.forEach(({shape:e,transform:c,holes:l})=>{let u=[],d=df[e.type];if(!d.build(e,u))return;let f=s.length,p=a.length/2,m=`triangle-list`;if(c&&Id(u,c),n){let n=e.closePath??!0,r=t;r.pixelLine?(Jd(u,n,a,s),m=`line-list`):qd(u,r,!1,n,a,s)}else if(l){let e=[],t=u.slice();_f(l).forEach(n=>{e.push(t.length/2),t.push(...n)}),Yd(t,e,a,2,p,s,f)}else d.triangulate(u,a,2,p,s,f);let h=o.length/2,g=t.texture;if(g!==N.WHITE){let n=uf(pf,t,e,c);Pd(a,2,p,o,h,2,a.length/2-p,n)}else Fd(o,h,2,a.length/2-p);let _=nn.get(zd);_.indexOffset=f,_.indexSize=s.length-f,_.attributeOffset=p,_.attributeSize=a.length/2-p,_.baseColor=t.color,_.alpha=t.alpha,_.texture=g,_.geometryData=i,_.topology=m,r.push(_)})}function _f(e){let t=[];for(let n=0;n<e.length;n++){let r=e[n].shape,i=[];df[r.type].build(r,i)&&t.push(i)}return t}var vf=class extends Md{constructor(){super(...arguments),this.geometryData={vertices:[],uvs:[],indices:[]}}reset(){super.reset(),this.geometryData.indices.length=0,this.geometryData.vertices.length=0,this.geometryData.uvs.length=0}destroy(){super.destroy(),this.geometryData=null}},yf=class extends jd{get geometry(){return A(ve,`GraphicsContextRenderData#geometry is deprecated, please use batcher.geometry instead.`),this.batcher.geometry}_createBatcher(e){return new Ed({maxTextures:e})}},bf=class e extends Nd{constructor(e){super(e,`graphicsContext`)}init(t){e.defaultOptions.bezierSmoothness=t?.bezierSmoothness??e.defaultOptions.bezierSmoothness}_createGpuContext(){return new vf}_buildContextData(e,t){mf(e,t)}_getGeometrySize(e){let{vertices:t,indices:n}=e.geometryData;return{attributes:t.length,indices:n.length}}_getRenderData(e){return nn.get(yf,{maxTextures:e})}};bf.extension={type:[l.WebGLSystem,l.WebGPUSystem],name:`graphicsContext`},bf.defaultOptions={bezierSmoothness:.5};var xf=bf,Sf=8,Cf=1.1920929e-7,wf=1;function Tf(e,t,n,r,i,a,o,s,c,l){let u=(wf-Math.min(.99,Math.max(0,l??xf.defaultOptions.bezierSmoothness)))/1;return u*=u,Ef(t,n,r,i,a,o,s,c,e,u),e}function Ef(e,t,n,r,i,a,o,s,c,l){Df(e,t,n,r,i,a,o,s,c,l,0),c.push(o,s)}function Df(e,t,n,r,i,a,o,s,c,l,u){if(u>Sf)return;let d=(e+n)/2,f=(t+r)/2,p=(n+i)/2,m=(r+a)/2,h=(i+o)/2,g=(a+s)/2,_=(d+p)/2,v=(f+m)/2,y=(p+h)/2,b=(m+g)/2,x=(_+y)/2,S=(v+b)/2;if(u>0){let u=o-e,d=s-t,f=Math.abs((n-o)*d-(r-s)*u),p=Math.abs((i-o)*d-(a-s)*u);if(f>Cf&&p>Cf){if((f+p)*(f+p)<=l*(u*u+d*d)){c.push(x,S);return}}else if(f>Cf){if(f*f<=l*(u*u+d*d)){c.push(x,S);return}}else if(p>Cf){if(p*p<=l*(u*u+d*d)){c.push(x,S);return}}else if(u=x-(e+o)/2,d=S-(t+s)/2,u*u+d*d<=l){c.push(x,S);return}}Df(e,t,d,f,_,v,x,S,c,l,u+1),Df(x,S,y,b,h,g,o,s,c,l,u+1)}var Of=8,kf=1.1920929e-7,Af=1;function jf(e,t,n,r,i,a,o,s){let c=(Af-Math.min(.99,Math.max(0,s??xf.defaultOptions.bezierSmoothness)))/1;return c*=c,Mf(t,n,r,i,a,o,e,c),e}function Mf(e,t,n,r,i,a,o,s){Nf(o,e,t,n,r,i,a,s,0),o.push(i,a)}function Nf(e,t,n,r,i,a,o,s,c){if(c>Of)return;let l=(t+r)/2,u=(n+i)/2,d=(r+a)/2,f=(i+o)/2,p=(l+d)/2,m=(u+f)/2,h=a-t,g=o-n,_=Math.abs((r-a)*g-(i-o)*h);if(_>kf){if(_*_<=s*(h*h+g*g)){e.push(p,m);return}}else if(h=p-(t+a)/2,g=m-(n+o)/2,h*h+g*g<=s){e.push(p,m);return}Nf(e,t,n,l,u,p,m,s,c+1),Nf(e,p,m,d,f,a,o,s,c+1)}function Pf(e,t,n,r,i,a,o,s){let c=Math.abs(i-a);(!o&&i>a||o&&a>i)&&(c=2*Math.PI-c),s||=Math.max(6,Math.floor(6*r**(1/3)*(c/Math.PI))),s=Math.max(s,3);let l=c/s,u=i;l*=o?-1:1;for(let i=0;i<s+1;i++){let i=Math.cos(u),a=Math.sin(u),o=t+i*r,s=n+a*r;e.push(o,s),u+=l}}function Ff(e,t,n,r,i,a){let o=e[e.length-2],s=e[e.length-1]-n,c=o-t,l=i-n,u=r-t,d=Math.abs(s*u-c*l);if(d<1e-8||a===0){(e[e.length-2]!==t||e[e.length-1]!==n)&&e.push(t,n);return}let f=s*s+c*c,p=l*l+u*u,m=s*l+c*u,h=a*Math.sqrt(f)/d,g=a*Math.sqrt(p)/d,_=h*m/f,v=g*m/p,y=h*u+g*c,b=h*l+g*s,x=c*(g+_),S=s*(g+_),C=u*(h+v),ee=l*(h+v),te=Math.atan2(S-b,x-y),w=Math.atan2(ee-b,C-y);Pf(e,y+t,b+n,a,te,w,c*l>u*s)}var If=Math.PI*2,Lf={centerX:0,centerY:0,ang1:0,ang2:0},Rf=({x:e,y:t},n,r,i,a,o,s,c)=>{e*=n,t*=r;let l=i*e-a*t,u=a*e+i*t;return c.x=l+o,c.y=u+s,c};function zf(e,t){let n=t===-1.5707963267948966?-.551915024494:4/3*Math.tan(t/4),r=t===1.5707963267948966?.551915024494:n,i=Math.cos(e),a=Math.sin(e),o=Math.cos(e+t),s=Math.sin(e+t);return[{x:i-a*r,y:a+i*r},{x:o+s*r,y:s-o*r},{x:o,y:s}]}var Bf=(e,t,n,r)=>{let i=e*r-t*n<0?-1:1,a=e*n+t*r;return a>1&&(a=1),a<-1&&(a=-1),i*Math.acos(a)},Vf=(e,t,n,r,i,a,o,s,c,l,u,d,f)=>{let p=i**2,m=a**2,h=u**2,g=d**2,_=p*m-p*g-m*h;_<0&&(_=0),_/=p*g+m*h,_=Math.sqrt(_)*(o===s?-1:1);let v=_*i/a*d,y=_*-a/i*u,b=l*v-c*y+(e+n)/2,x=c*v+l*y+(t+r)/2,S=(u-v)/i,C=(d-y)/a,ee=(-u-v)/i,te=(-d-y)/a,w=Bf(1,0,S,C),T=Bf(S,C,ee,te);s===0&&T>0&&(T-=If),s===1&&T<0&&(T+=If),f.centerX=b,f.centerY=x,f.ang1=w,f.ang2=T};function Hf(e,t,n,r,i,a,o,s=0,c=0,l=0){if(a===0||o===0)return;let u=Math.sin(s*If/360),d=Math.cos(s*If/360),f=d*(t-r)/2+u*(n-i)/2,p=-u*(t-r)/2+d*(n-i)/2;if(f===0&&p===0)return;a=Math.abs(a),o=Math.abs(o);let m=f**2/a**2+p**2/o**2;m>1&&(a*=Math.sqrt(m),o*=Math.sqrt(m)),Vf(t,n,r,i,a,o,c,l,u,d,f,p,Lf);let{ang1:h,ang2:g}=Lf,{centerX:_,centerY:v}=Lf,y=Math.abs(g)/(If/4);Math.abs(1-y)<1e-7&&(y=1);let b=Math.max(Math.ceil(y),1);g/=b;let x=e[e.length-2],S=e[e.length-1],C={x:0,y:0};for(let t=0;t<b;t++){let t=zf(h,g),{x:n,y:r}=Rf(t[0],a,o,d,u,_,v,C),{x:i,y:s}=Rf(t[1],a,o,d,u,_,v,C),{x:c,y:l}=Rf(t[2],a,o,d,u,_,v,C);Tf(e,x,S,n,r,i,s,c,l),x=c,S=l,h+=g}}function Uf(e,t,n){let r=(e,t)=>{let n=t.x-e.x,r=t.y-e.y,i=Math.sqrt(n*n+r*r);return{len:i,nx:n/i,ny:r/i}},i=(t,n)=>{t===0?e.moveTo(n.x,n.y):e.lineTo(n.x,n.y)},a=t[t.length-1];for(let o=0;o<t.length;o++){let s=t[o%t.length],c=s.radius??n;if(c<=0){i(o,s),a=s;continue}let l=t[(o+1)%t.length],u=r(s,a),d=r(s,l);if(u.len<1e-4||d.len<1e-4){i(o,s),a=s;continue}let f=Math.asin(u.nx*d.ny-u.ny*d.nx),p=1,m=!1;u.nx*d.nx-u.ny*-d.ny<0?f<0?f=Math.PI+f:(f=Math.PI-f,p=-1,m=!0):f>0&&(p=-1,m=!0);let h=f/2,g,_=Math.abs(Math.cos(h)*c/Math.sin(h));_>Math.min(u.len/2,d.len/2)?(_=Math.min(u.len/2,d.len/2),g=Math.abs(_*Math.sin(h)/Math.cos(h))):g=c;let v=s.x+d.nx*_+-d.ny*g*p,y=s.y+d.ny*_+d.nx*g*p,b=Math.atan2(u.ny,u.nx)+Math.PI/2*p,x=Math.atan2(d.ny,d.nx)-Math.PI/2*p;o===0&&e.moveTo(v+Math.cos(b)*g,y+Math.sin(b)*g),e.arc(v,y,g,b,x,m),a=s}}function Wf(e,t,n,r){let i=(e,t)=>Math.sqrt((e.x-t.x)**2+(e.y-t.y)**2),a=(e,t,n)=>({x:e.x+(t.x-e.x)*n,y:e.y+(t.y-e.y)*n}),o=t.length;for(let s=0;s<o;s++){let c=t[(s+1)%o],l=c.radius??n;if(l<=0){s===0?e.moveTo(c.x,c.y):e.lineTo(c.x,c.y);continue}let u=t[s],d=t[(s+2)%o],f=i(u,c),p;p=f<1e-4?c:a(c,u,Math.min(f/2,l)/f);let m=i(d,c),h;h=m<1e-4?c:a(c,d,Math.min(m/2,l)/m),s===0?e.moveTo(p.x,p.y):e.lineTo(p.x,p.y),e.quadraticCurveTo(c.x,c.y,h.x,h.y,r)}}var Gf=new pn,Kf=class{constructor(e){this.shapePrimitives=[],this._currentPoly=null,this._bounds=new hn,this._graphicsPath2D=e,this.signed=e.checkForHoles}moveTo(e,t){return this.startPoly(e,t),this}lineTo(e,t){this._ensurePoly();let n=this._currentPoly.points,r=n[n.length-2],i=n[n.length-1];return(r!==e||i!==t)&&n.push(e,t),this}arc(e,t,n,r,i,a){return this._ensurePoly(!1),Pf(this._currentPoly.points,e,t,n,r,i,a),this}arcTo(e,t,n,r,i){return this._ensurePoly(),Ff(this._currentPoly.points,e,t,n,r,i),this}arcToSvg(e,t,n,r,i,a,o){return Hf(this._currentPoly.points,this._currentPoly.lastX,this._currentPoly.lastY,a,o,e,t,n,r,i),this}bezierCurveTo(e,t,n,r,i,a,o){this._ensurePoly();let s=this._currentPoly;return Tf(this._currentPoly.points,s.lastX,s.lastY,e,t,n,r,i,a,o),this}quadraticCurveTo(e,t,n,r,i){this._ensurePoly();let a=this._currentPoly;return jf(this._currentPoly.points,a.lastX,a.lastY,e,t,n,r,i),this}closePath(){return this.endPoly(!0),this}addPath(e,t){this.endPoly(),t&&!t.isIdentity()&&(e=e.clone(!0),e.transform(t));let n=this.shapePrimitives,r=n.length;for(let t=0;t<e.instructions.length;t++){let n=e.instructions[t];this[n.action](...n.data)}if(e.checkForHoles&&n.length-r>1){let e=null;for(let t=r;t<n.length;t++){let r=n[t];if(r.shape.type===`polygon`){let i=r.shape,a=e?.shape;a&&a.containsPolygon(i)?(e.holes||(e.holes=[]),e.holes.push(r),n.copyWithin(t,t+1),n.length--,t--):e=r}}}return this}finish(e=!1){this.endPoly(e)}rect(e,t,n,r,i){return this.drawShape(new pn(e,t,n,r),i),this}circle(e,t,n,r){return this.drawShape(new cu(e,t,n),r),this}poly(e,t,n){let r=new mu(e);return r.closePath=t,this.drawShape(r,n),this}regularPoly(e,t,n,r,i=0,a){r=Math.max(r|0,3);let o=-1*Math.PI/2+i,s=Math.PI*2/r,c=[];for(let i=0;i<r;i++){let r=o-i*s;c.push(e+n*Math.cos(r),t+n*Math.sin(r))}return this.poly(c,!0,a),this}roundPoly(e,t,n,r,i,a=0,o){if(r=Math.max(r|0,3),i<=0)return this.regularPoly(e,t,n,r,a);let s=n*Math.sin(Math.PI/r)-.001;i=Math.min(i,s);let c=-1*Math.PI/2+a,l=Math.PI*2/r,u=(r-2)*Math.PI/r/2;for(let a=0;a<r;a++){let r=a*l+c,s=e+n*Math.cos(r),d=t+n*Math.sin(r),f=r+Math.PI+u,p=r-Math.PI-u,m=s+i*Math.cos(f),h=d+i*Math.sin(f),g=s+i*Math.cos(p),_=d+i*Math.sin(p);a===0?this.moveTo(m,h):this.lineTo(m,h),this.quadraticCurveTo(s,d,g,_,o)}return this.closePath()}roundShape(e,t,n=!1,r){return e.length<3?this:(n?Wf(this,e,t,r):Uf(this,e,t),this.closePath())}filletRect(e,t,n,r,i){if(i===0)return this.rect(e,t,n,r);let a=Math.min(n,r)/2,o=Math.min(a,Math.max(-a,i)),s=e+n,c=t+r,l=o<0?-o:0,u=Math.abs(o);return this.moveTo(e,t+u).arcTo(e+l,t+l,e+u,t,u).lineTo(s-u,t).arcTo(s-l,t+l,s,t+u,u).lineTo(s,c-u).arcTo(s-l,c-l,e+n-u,c,u).lineTo(e+u,c).arcTo(e+l,c-l,e,c-u,u).closePath()}chamferRect(e,t,n,r,i,a){if(i<=0)return this.rect(e,t,n,r);let o=Math.min(i,Math.min(n,r)/2),s=e+n,c=t+r,l=[e+o,t,s-o,t,s,t+o,s,c-o,s-o,c,e+o,c,e,c-o,e,t+o];for(let e=l.length-1;e>=2;e-=2)l[e]===l[e-2]&&l[e-1]===l[e-3]&&l.splice(e-1,2);return this.poly(l,!0,a)}ellipse(e,t,n,r,i){return this.drawShape(new lu(e,t,n,r),i),this}roundRect(e,t,n,r,i,a){return this.drawShape(new gu(e,t,n,r,i),a),this}drawShape(e,t){return this.endPoly(),this.shapePrimitives.push({shape:e,transform:t}),this}startPoly(e,t){let n=this._currentPoly;return n&&this.endPoly(),n=new mu,n.points.push(e,t),this._currentPoly=n,this}endPoly(e=!1){let t=this._currentPoly;return t&&t.points.length>2&&(t.closePath=e,this.shapePrimitives.push({shape:t})),this._currentPoly=null,this}_ensurePoly(e=!0){if(!this._currentPoly&&(this._currentPoly=new mu,e)){let e=this.shapePrimitives[this.shapePrimitives.length-1];if(e){let t=e.shape.x,n=e.shape.y;if(e.transform&&!e.transform.isIdentity()){let r=e.transform,i=t;t=r.a*t+r.c*n+r.tx,n=r.b*i+r.d*n+r.ty}this._currentPoly.points.push(t,n)}else this._currentPoly.points.push(0,0)}}buildPath(){let e=this._graphicsPath2D;this.shapePrimitives.length=0,this._currentPoly=null;for(let t=0;t<e.instructions.length;t++){let n=e.instructions[t];this[n.action](...n.data)}this.finish()}get bounds(){let e=this._bounds;e.clear();let t=this.shapePrimitives;for(let n=0;n<t.length;n++){let r=t[n],i=r.shape.getBounds(Gf);r.transform?e.addRect(i,r.transform):e.addRect(i)}return e}},qf=class e{constructor(e,t=!1){this.instructions=[],this.uid=_(`graphicsPath`),this._dirty=!0,this.checkForHoles=t,typeof e==`string`?su(e,this):this.instructions=e?.slice()??[]}get shapePath(){return this._shapePath||=new Kf(this),this._dirty&&(this._dirty=!1,this._shapePath.buildPath()),this._shapePath}addPath(e,t){return e=e.clone(),this.instructions.push({action:`addPath`,data:[e,t]}),this._dirty=!0,this}arc(...e){return this.instructions.push({action:`arc`,data:e}),this._dirty=!0,this}arcTo(...e){return this.instructions.push({action:`arcTo`,data:e}),this._dirty=!0,this}arcToSvg(...e){return this.instructions.push({action:`arcToSvg`,data:e}),this._dirty=!0,this}bezierCurveTo(...e){return this.instructions.push({action:`bezierCurveTo`,data:e}),this._dirty=!0,this}bezierCurveToShort(e,t,n,r,i){let a=this.instructions[this.instructions.length-1],o=this.getLastPoint(Yt.shared),s=0,c=0;if(!a||a.action!==`bezierCurveTo`)s=o.x,c=o.y;else{s=a.data[2],c=a.data[3];let e=o.x,t=o.y;s=e+(e-s),c=t+(t-c)}return this.instructions.push({action:`bezierCurveTo`,data:[s,c,e,t,n,r,i]}),this._dirty=!0,this}closePath(){return this.instructions.push({action:`closePath`,data:[]}),this._dirty=!0,this}ellipse(...e){return this.instructions.push({action:`ellipse`,data:e}),this._dirty=!0,this}lineTo(...e){return this.instructions.push({action:`lineTo`,data:e}),this._dirty=!0,this}moveTo(...e){return this.instructions.push({action:`moveTo`,data:e}),this}quadraticCurveTo(...e){return this.instructions.push({action:`quadraticCurveTo`,data:e}),this._dirty=!0,this}quadraticCurveToShort(e,t,n){let r=this.instructions[this.instructions.length-1],i=this.getLastPoint(Yt.shared),a=0,o=0;if(!r||r.action!==`quadraticCurveTo`)a=i.x,o=i.y;else{a=r.data[0],o=r.data[1];let e=i.x,t=i.y;a=e+(e-a),o=t+(t-o)}return this.instructions.push({action:`quadraticCurveTo`,data:[a,o,e,t,n]}),this._dirty=!0,this}rect(e,t,n,r,i){return this.instructions.push({action:`rect`,data:[e,t,n,r,i]}),this._dirty=!0,this}circle(e,t,n,r){return this.instructions.push({action:`circle`,data:[e,t,n,r]}),this._dirty=!0,this}roundRect(...e){return this.instructions.push({action:`roundRect`,data:e}),this._dirty=!0,this}poly(...e){return this.instructions.push({action:`poly`,data:e}),this._dirty=!0,this}regularPoly(...e){return this.instructions.push({action:`regularPoly`,data:e}),this._dirty=!0,this}roundPoly(...e){return this.instructions.push({action:`roundPoly`,data:e}),this._dirty=!0,this}roundShape(...e){return this.instructions.push({action:`roundShape`,data:e}),this._dirty=!0,this}filletRect(...e){return this.instructions.push({action:`filletRect`,data:e}),this._dirty=!0,this}chamferRect(...e){return this.instructions.push({action:`chamferRect`,data:e}),this._dirty=!0,this}star(e,t,n,r,i,a,o){i||=r/2;let s=-1*Math.PI/2+a,c=n*2,l=Math.PI*2/c,u=[];for(let n=0;n<c;n++){let a=n%2?i:r,o=n*l+s;u.push(e+a*Math.cos(o),t+a*Math.sin(o))}return this.poly(u,!0,o),this}clone(t=!1){let n=new e;if(n.checkForHoles=this.checkForHoles,!t)n.instructions=this.instructions.slice();else for(let e=0;e<this.instructions.length;e++){let t=this.instructions[e];n.instructions.push({action:t.action,data:t.data.slice()})}return n}clear(){return this.instructions.length=0,this._dirty=!0,this}transform(e){if(e.isIdentity())return this;let t=e.a,n=e.b,r=e.c,i=e.d,a=e.tx,o=e.ty,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0;for(let h=0;h<this.instructions.length;h++){let g=this.instructions[h],_=g.data;switch(g.action){case`moveTo`:case`lineTo`:s=_[0],c=_[1],_[0]=t*s+r*c+a,_[1]=n*s+i*c+o;break;case`bezierCurveTo`:l=_[0],u=_[1],d=_[2],f=_[3],s=_[4],c=_[5],_[0]=t*l+r*u+a,_[1]=n*l+i*u+o,_[2]=t*d+r*f+a,_[3]=n*d+i*f+o,_[4]=t*s+r*c+a,_[5]=n*s+i*c+o;break;case`quadraticCurveTo`:l=_[0],u=_[1],s=_[2],c=_[3],_[0]=t*l+r*u+a,_[1]=n*l+i*u+o,_[2]=t*s+r*c+a,_[3]=n*s+i*c+o;break;case`arcToSvg`:s=_[5],c=_[6],p=_[0],m=_[1],_[0]=t*p+r*m,_[1]=n*p+i*m,_[5]=t*s+r*c+a,_[6]=n*s+i*c+o;break;case`circle`:_[4]=Jf(_[3],e);break;case`rect`:_[4]=Jf(_[4],e);break;case`ellipse`:_[8]=Jf(_[8],e);break;case`roundRect`:_[5]=Jf(_[5],e);break;case`addPath`:_[0].transform(e);break;case`poly`:_[2]=Jf(_[2],e);break;case`regularPoly`:case`chamferRect`:_[5]=Jf(_[5],e);break;case`closePath`:break;default:k(`unknown transform action`,g.action)}}return this._dirty=!0,this}get bounds(){return this.shapePath.bounds}getLastPoint(e){let t=this.instructions.length-1,n=this.instructions[t];if(!n)return e.x=0,e.y=0,e;for(;n.action===`closePath`;){if(t--,t<0)return e.x=0,e.y=0,e;n=this.instructions[t]}switch(n.action){case`moveTo`:case`lineTo`:e.x=n.data[0],e.y=n.data[1];break;case`quadraticCurveTo`:e.x=n.data[2],e.y=n.data[3];break;case`bezierCurveTo`:e.x=n.data[4],e.y=n.data[5];break;case`arc`:case`arcToSvg`:e.x=n.data[5],e.y=n.data[6];break;case`addPath`:n.data[0].getLastPoint(e)}return e}};function Jf(e,t){return e?e.prepend(t):t.clone()}function Yf(e,t,n){let r=e.getAttribute(t);return r?Number(r):n}function Xf(e,t){let n=e.querySelectorAll(`defs`);for(let e=0;e<n.length;e++){let r=n[e];for(let e=0;e<r.children.length;e++){let n=r.children[e];switch(n.nodeName.toLowerCase()){case`lineargradient`:t.defs[n.id]=ep(n);break;case`radialgradient`:t.defs[n.id]=tp(n)}}}}function Zf(e,t,n){let r=e.getAttribute(t);if(r?.trim().endsWith(`%`)){let e=Number(r.trim().slice(0,-1));return Number.isNaN(e)?n:e/100}return Yf(e,t,n)}function Qf(e){return(e.getAttribute(`gradientUnits`)||`objectBoundingBox`)===`objectBoundingBox`?`local`:`global`}function $f(e){let t=[];for(let n=0;n<e.children.length;n++){let r=e.children[n],i=Zf(r,`offset`,0),a=Ht.shared.setValue(r.getAttribute(`stop-color`)).toNumber();t.push({offset:i,color:a})}return t}function ep(e){let t=Zf(e,`x1`,0),n=Zf(e,`y1`,0),r=Zf(e,`x2`,1),i=Zf(e,`y2`,0);return new nf({type:`linear`,start:{x:t,y:n},end:{x:r,y:i},textureSpace:Qf(e),colorStops:$f(e)})}function tp(e){let t=Zf(e,`cx`,.5),n=Zf(e,`cy`,.5),r=Zf(e,`r`,.5),i=Zf(e,`fx`,t),a=Zf(e,`fy`,n),o=Zf(e,`fr`,0);return new nf({type:`radial`,center:{x:i,y:a},innerRadius:o,outerCenter:{x:t,y:n},outerRadius:r,textureSpace:Qf(e),colorStops:$f(e)})}function np(e){let t=e.match(/url\s*\(\s*['"]?\s*#([^'"\s)]+)\s*['"]?\s*\)/i);return t?t[1]:``}var rp={fill:{type:`paint`,default:0},"fill-opacity":{type:`number`,default:1},stroke:{type:`paint`,default:0},"stroke-width":{type:`number`,default:1},"stroke-opacity":{type:`number`,default:1},"stroke-linecap":{type:`string`,default:`butt`},"stroke-linejoin":{type:`string`,default:`miter`},"stroke-miterlimit":{type:`number`,default:10},"stroke-dasharray":{type:`string`,default:`none`},"stroke-dashoffset":{type:`number`,default:0},opacity:{type:`number`,default:1}};function ip(e,t){let n=e.getAttribute(`style`),r={},i={},a={strokeStyle:r,fillStyle:i,useFill:!1,useStroke:!1};for(let n in rp){let r=e.getAttribute(n);r&&ap(t,a,n,r.trim())}if(n){let e=n.split(`;`);for(let n=0;n<e.length;n++){let[r,i]=e[n].trim().split(`:`);rp[r]&&ap(t,a,r,i.trim())}}return{strokeStyle:a.useStroke?r:null,fillStyle:a.useFill?i:null,useFill:a.useFill,useStroke:a.useStroke}}function ap(e,t,n,r){switch(n){case`stroke`:if(r!==`none`){if(r.startsWith(`url(`)){let n=np(r);t.strokeStyle.fill=e.defs[n]}else t.strokeStyle.color=Ht.shared.setValue(r).toNumber();t.useStroke=!0}break;case`stroke-width`:t.strokeStyle.width=Number(r);break;case`fill`:if(r!==`none`){if(r.startsWith(`url(`)){let n=np(r);t.fillStyle.fill=e.defs[n]}else t.fillStyle.color=Ht.shared.setValue(r).toNumber();t.useFill=!0}break;case`fill-opacity`:t.fillStyle.alpha=Number(r);break;case`stroke-opacity`:t.strokeStyle.alpha=Number(r);break;case`opacity`:t.fillStyle.alpha=Number(r),t.strokeStyle.alpha=Number(r)}}function op(e){if(e.length<=2)return!0;let t=e.map(e=>e.area).sort((e,t)=>t-e),[n,r]=t,i=t[t.length-1],a=n/r,o=r/i;return!(a>3&&o<2)}function sp(e){return e.split(/(?=[Mm])/).filter(e=>e.trim().length>0)}function cp(e){let t=e.match(/[-+]?[0-9]*\.?[0-9]+/g);if(!t||t.length<4)return 0;let n=t.map(Number),r=[],i=[];for(let e=0;e<n.length;e+=2)e+1<n.length&&(r.push(n[e]),i.push(n[e+1]));if(r.length===0||i.length===0)return 0;let a=Math.min(...r),o=Math.max(...r),s=Math.min(...i),c=Math.max(...i);return(o-a)*(c-s)}function lp(e,t){let n=new qf(e,!1);for(let e of n.instructions)t.instructions.push(e)}function up(e,t){if(typeof e==`string`){let t=document.createElement(`div`);t.innerHTML=e.trim(),e=t.querySelector(`svg`)}let n={context:t,defs:{},path:new qf};Xf(e,n);let r=e.children,{fillStyle:i,strokeStyle:a}=ip(e,n);for(let e=0;e<r.length;e++){let t=r[e];t.nodeName.toLowerCase()!==`defs`&&dp(t,n,i,a)}return t}function dp(e,t,n,r){let i=e.children,{fillStyle:a,strokeStyle:o}=ip(e,t);a&&n?n={...n,...a}:a&&(n=a),o&&r?r={...r,...o}:o&&(r=o);let s=!n&&!r;s&&(n={color:0});let c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,ee;switch(e.nodeName.toLowerCase()){case`path`:{x=e.getAttribute(`d`);let i=e.getAttribute(`fill-rule`),a=sp(x),o=i===`evenodd`,s=a.length>1;if(o&&s){let e=a.map(e=>({path:e,area:cp(e)}));if(e.sort((e,t)=>t.area-e.area),a.length>3||!op(e))for(let i=0;i<e.length;i++){let a=e[i],o=i===0;t.context.beginPath();let s=new qf(void 0,!0);lp(a.path,s),t.context.path(s),o?(n&&t.context.fill(n),r&&t.context.stroke(r)):t.context.cut()}else for(let i=0;i<e.length;i++){let a=e[i],o=i%2==1;t.context.beginPath();let s=new qf(void 0,!0);lp(a.path,s),t.context.path(s),o?t.context.cut():(n&&t.context.fill(n),r&&t.context.stroke(r))}}else S=new qf(x,!i||i===`evenodd`),t.context.path(S),n&&t.context.fill(n),r&&t.context.stroke(r);break}case`circle`:m=Yf(e,`cx`,0),h=Yf(e,`cy`,0),g=Yf(e,`r`,0),t.context.ellipse(m,h,g,g),n&&t.context.fill(n),r&&t.context.stroke(r);break;case`rect`:c=Yf(e,`x`,0),l=Yf(e,`y`,0),C=Yf(e,`width`,0),ee=Yf(e,`height`,0),_=Yf(e,`rx`,0),v=Yf(e,`ry`,0),_||v?t.context.roundRect(c,l,C,ee,_||v):t.context.rect(c,l,C,ee),n&&t.context.fill(n),r&&t.context.stroke(r);break;case`ellipse`:m=Yf(e,`cx`,0),h=Yf(e,`cy`,0),_=Yf(e,`rx`,0),v=Yf(e,`ry`,0),t.context.beginPath(),t.context.ellipse(m,h,_,v),n&&t.context.fill(n),r&&t.context.stroke(r);break;case`line`:u=Yf(e,`x1`,0),d=Yf(e,`y1`,0),f=Yf(e,`x2`,0),p=Yf(e,`y2`,0),t.context.beginPath(),t.context.moveTo(u,d),t.context.lineTo(f,p),r&&t.context.stroke(r);break;case`polygon`:b=e.getAttribute(`points`),y=b.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number),t.context.poly(y,!0),n&&t.context.fill(n),r&&t.context.stroke(r);break;case`polyline`:b=e.getAttribute(`points`),y=b.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number),t.context.poly(y,!1),r&&t.context.stroke(r);break;case`g`:case`svg`:break;default:k(`[SVG parser] <${e.nodeName}> elements unsupported`)}s&&(n=null);for(let e=0;e<i.length;e++)dp(i[e],t,n,r)}function fp(e){return e.texture!==void 0}var pp={repeat:{addressModeU:`repeat`,addressModeV:`repeat`},"repeat-x":{addressModeU:`repeat`,addressModeV:`clamp-to-edge`},"repeat-y":{addressModeU:`clamp-to-edge`,addressModeV:`repeat`},"no-repeat":{addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}},mp=class{constructor(e,t){this.uid=_(`fillPattern`),this._tick=0,this.transform=new j;let n=fp(e)?e:{texture:e,repetition:t};this.texture=n.texture,this.textureSpace=n.textureSpace??`global`;let r=n.repetition;r&&(this.texture.source.style.addressModeU=pp[r].addressModeU,this.texture.source.style.addressModeV=pp[r].addressModeV)}setTransform(e){if(e){if(this.transform.equals(e))return;this.transform.copyFrom(e)}else{if(this.transform.isIdentity())return;this.transform.identity()}this._tick++}get texture(){return this._texture}set texture(e){this._texture!==e&&(this._texture=e,this._tick++)}get styleKey(){return`fill-pattern-${this.uid}-${this._tick}`}destroy(){this.texture.destroy(!0),this.texture=null}};function hp(e){return Ht.isColorLike(e)}function gp(e){return e instanceof mp}function _p(e){return e instanceof nf}function vp(e){return e instanceof N}function yp(e,t,n){let r=Ht.shared.setValue(t??0);return e.color=r.toNumber(),e.alpha=r.alpha===1?n.alpha:r.alpha,e.texture=N.WHITE,{...n,...e}}function bp(e,t,n){return e.texture=t,{...n,...e}}function xp(e,t,n){return e.fill=t,e.color=0xffffff,e.texture=t.texture,e.matrix=t.transform,e.textureSpace=t.textureSpace,{...n,...e}}function Sp(e,t,n){return t.buildGradient(),e.fill=t,e.color=0xffffff,e.texture=t.texture,e.matrix=t.transform,e.textureSpace=t.textureSpace,{...n,...e}}function Cp(e,t){let n={...t,...e},r=Ht.shared.setValue(n.color);return n.alpha*=r.alpha,n.color=r.toNumber(),n}function wp(e,t){if(e==null)return null;let n={},r=e;return hp(e)?yp(n,e,t):vp(e)?bp(n,e,t):gp(e)?xp(n,e,t):_p(e)?Sp(n,e,t):r.fill&&gp(r.fill)?xp(r,r.fill,t):r.fill&&_p(r.fill)?Sp(r,r.fill,t):Cp(r,t)}function Tp(e,t){let{width:n,alignment:r,miterLimit:i,cap:a,join:o,pixelLine:s,...c}=t,l=wp(e,c);return l?{width:n,alignment:r,miterLimit:i,cap:a,join:o,pixelLine:s,...l}:null}function Ep(e,t){let n=1,r=e.shapePath.shapePrimitives;for(let e=0;e<r.length;e++){let i=r[e].shape;if(i.type!==`polygon`)continue;let a=i.points,o=a.length;if(o<6)continue;let s=i.closePath;for(let e=0;e<o;e+=2){if(!s&&(e===0||e===o-2))continue;let r=(e-2+o)%o,i=(e+2)%o,c=a[r],l=a[r+1],u=a[e],d=a[e+1],f=a[i],p=a[i+1],m=c-u,h=l-d,g=f-u,_=p-d,v=m*m+h*h,y=g*g+_*_;if(v<1e-12||y<1e-12)continue;let b=(m*g+h*_)/Math.sqrt(v*y);b<-1?b=-1:b>1&&(b=1);let x=Math.sqrt((1-b)*.5);if(x<1e-6)continue;let S=Math.min(1/x,t);S>n&&(n=S)}}return n}var Dp=new Yt,Op=new j,kp=class e extends h{constructor(){super(...arguments),this._gpuData=Object.create(null),this.autoGarbageCollect=!0,this._gcLastUsed=-1,this.uid=_(`graphicsContext`),this.dirty=!0,this.batchMode=`auto`,this.instructions=[],this.destroyed=!1,this._activePath=new qf,this._transform=new j,this._fillStyle={...e.defaultFillStyle},this._strokeStyle={...e.defaultStrokeStyle},this._stateStack=[],this._tick=0,this._bounds=new hn,this._boundsDirty=!0}clone(){let t=new e;return t.batchMode=this.batchMode,t.instructions=this.instructions.slice(),t._activePath=this._activePath.clone(),t._transform=this._transform.clone(),t._fillStyle={...this._fillStyle},t._strokeStyle={...this._strokeStyle},t._stateStack=this._stateStack.slice(),t._bounds=this._bounds.clone(),t._boundsDirty=!0,t}get fillStyle(){return this._fillStyle}set fillStyle(t){this._fillStyle=wp(t,e.defaultFillStyle)}get strokeStyle(){return this._strokeStyle}set strokeStyle(t){this._strokeStyle=Tp(t,e.defaultStrokeStyle)}setFillStyle(t){return this._fillStyle=wp(t,e.defaultFillStyle),this}setStrokeStyle(t){return this._strokeStyle=wp(t,e.defaultStrokeStyle),this}texture(e,t,n,r,i,a){return this.instructions.push({action:`texture`,data:{image:e,dx:n||0,dy:r||0,dw:i||e.frame.width,dh:a||e.frame.height,transform:this._transform.clone(),alpha:this._fillStyle.alpha,style:t||t===0?Ht.shared.setValue(t).toNumber():0xffffff}}),this.onUpdate(),this}beginPath(){return this._activePath=new qf,this}fill(t,n){let r,i=this.instructions[this.instructions.length-1];return r=this._tick===0&&i?.action===`stroke`?i.data.path:this._activePath.clone(),r&&(t!=null&&(n!==void 0&&typeof t==`number`&&(A(_e,`GraphicsContext.fill(color, alpha) is deprecated, use GraphicsContext.fill({ color, alpha }) instead`),t={color:t,alpha:n}),this._fillStyle=wp(t,e.defaultFillStyle)),this.instructions.push({action:`fill`,data:{style:this.fillStyle,path:r}}),this.onUpdate(),this._initNextPathLocation(),this._tick=0),this}_initNextPathLocation(){let{x:e,y:t}=this._activePath.getLastPoint(Yt.shared);this._activePath.clear(),this._activePath.moveTo(e,t)}stroke(t){let n,r=this.instructions[this.instructions.length-1];return n=this._tick===0&&r?.action===`fill`?r.data.path:this._activePath.clone(),n&&(t!=null&&(this._strokeStyle=Tp(t,e.defaultStrokeStyle)),this.instructions.push({action:`stroke`,data:{style:this.strokeStyle,path:n}}),this.onUpdate(),this._initNextPathLocation(),this._tick=0),this}cut(){for(let e=0;e<2;e++){let t=this.instructions[this.instructions.length-1-e],n=this._activePath.clone();if(t&&(t.action===`stroke`||t.action===`fill`)){if(t.data.hole)t.data.hole.addPath(n);else{t.data.hole=n;break}}}return this._initNextPathLocation(),this}arc(e,t,n,r,i,a){this._tick++;let o=this._transform;return this._activePath.arc(o.a*e+o.c*t+o.tx,o.b*e+o.d*t+o.ty,n,r,i,a),this}arcTo(e,t,n,r,i){this._tick++;let a=this._transform;return this._activePath.arcTo(a.a*e+a.c*t+a.tx,a.b*e+a.d*t+a.ty,a.a*n+a.c*r+a.tx,a.b*n+a.d*r+a.ty,i),this}arcToSvg(e,t,n,r,i,a,o){this._tick++;let s=this._transform;return this._activePath.arcToSvg(e,t,n,r,i,s.a*a+s.c*o+s.tx,s.b*a+s.d*o+s.ty),this}bezierCurveTo(e,t,n,r,i,a,o){this._tick++;let s=this._transform;return this._activePath.bezierCurveTo(s.a*e+s.c*t+s.tx,s.b*e+s.d*t+s.ty,s.a*n+s.c*r+s.tx,s.b*n+s.d*r+s.ty,s.a*i+s.c*a+s.tx,s.b*i+s.d*a+s.ty,o),this}closePath(){return this._tick++,this._activePath?.closePath(),this}ellipse(e,t,n,r){return this._tick++,this._activePath.ellipse(e,t,n,r,this._transform.clone()),this}circle(e,t,n){return this._tick++,this._activePath.circle(e,t,n,this._transform.clone()),this}path(e){return this._tick++,this._activePath.addPath(e,this._transform.clone()),this}lineTo(e,t){this._tick++;let n=this._transform;return this._activePath.lineTo(n.a*e+n.c*t+n.tx,n.b*e+n.d*t+n.ty),this}moveTo(e,t){this._tick++;let n=this._transform,r=this._activePath.instructions,i=n.a*e+n.c*t+n.tx,a=n.b*e+n.d*t+n.ty;return r.length===1&&r[0].action===`moveTo`?(r[0].data[0]=i,r[0].data[1]=a,this):(this._activePath.moveTo(i,a),this)}quadraticCurveTo(e,t,n,r,i){this._tick++;let a=this._transform;return this._activePath.quadraticCurveTo(a.a*e+a.c*t+a.tx,a.b*e+a.d*t+a.ty,a.a*n+a.c*r+a.tx,a.b*n+a.d*r+a.ty,i),this}rect(e,t,n,r){return this._tick++,this._activePath.rect(e,t,n,r,this._transform.clone()),this}roundRect(e,t,n,r,i){return this._tick++,this._activePath.roundRect(e,t,n,r,i,this._transform.clone()),this}poly(e,t){return this._tick++,this._activePath.poly(e,t,this._transform.clone()),this}regularPoly(e,t,n,r,i=0,a){return this._tick++,this._activePath.regularPoly(e,t,n,r,i,a),this}roundPoly(e,t,n,r,i,a){return this._tick++,this._activePath.roundPoly(e,t,n,r,i,a),this}roundShape(e,t,n,r){return this._tick++,this._activePath.roundShape(e,t,n,r),this}filletRect(e,t,n,r,i){return this._tick++,this._activePath.filletRect(e,t,n,r,i),this}chamferRect(e,t,n,r,i,a){return this._tick++,this._activePath.chamferRect(e,t,n,r,i,a),this}star(e,t,n,r,i=0,a=0){return this._tick++,this._activePath.star(e,t,n,r,i,a,this._transform.clone()),this}svg(e){return this._tick++,up(e,this),this}restore(){let e=this._stateStack.pop();return e&&(this._transform=e.transform,this._fillStyle=e.fillStyle,this._strokeStyle=e.strokeStyle),this}save(){return this._stateStack.push({transform:this._transform.clone(),fillStyle:{...this._fillStyle},strokeStyle:{...this._strokeStyle}}),this}getTransform(){return this._transform}resetTransform(){return this._transform.identity(),this}rotate(e){return this._transform.rotate(e),this}scale(e,t=e){return this._transform.scale(e,t),this}setTransform(e,t,n,r,i,a){return e instanceof j?(this._transform.set(e.a,e.b,e.c,e.d,e.tx,e.ty),this):(this._transform.set(e,t,n,r,i,a),this)}transform(e,t,n,r,i,a){return e instanceof j?(this._transform.append(e),this):(Op.set(e,t,n,r,i,a),this._transform.append(Op),this)}translate(e,t=e){return this._transform.translate(e,t),this}clear(){return this._activePath.clear(),this.instructions.length=0,this.resetTransform(),this.onUpdate(),this}onUpdate(){this._boundsDirty=!0,this.dirty=!0,this.emit(`update`,this,16)}get bounds(){if(!this._boundsDirty)return this._bounds;this._boundsDirty=!1;let e=this._bounds;e.clear();for(let t=0;t<this.instructions.length;t++){let n=this.instructions[t],r=n.action;if(r===`fill`){let t=n.data;e.addBounds(t.path.bounds)}else if(r===`texture`){let t=n.data;e.addFrame(t.dx,t.dy,t.dx+t.dw,t.dy+t.dh,t.transform)}if(r===`stroke`){let t=n.data,r=t.style.alignment,i=t.style.width*(1-r);t.style.join===`miter`&&(i*=Ep(t.path,t.style.miterLimit));let a=t.path.bounds;e.addFrame(a.minX-i,a.minY-i,a.maxX+i,a.maxY+i)}}return e.isValid||e.set(0,0,0,0),e}containsPoint(e){if(!this.bounds.containsPoint(e.x,e.y))return!1;let t=this.instructions,n=!1;for(let r=0;r<t.length;r++){let i=t[r],a=i.data,o=a.path;if(!i.action||!o)continue;let s=a.style,c=o.shapePath.shapePrimitives;for(let t=0;t<c.length;t++){let r=c[t].shape;if(!s||!r)continue;let o=c[t].transform,l=o?o.applyInverse(e,Dp):e;if(i.action===`fill`)n=r.contains(l.x,l.y);else{let e=s;n=r.strokeContains(l.x,l.y,e.width,e.alignment)}let u=a.hole;if(u){let e=u.shapePath?.shapePrimitives;if(e)for(let t=0;t<e.length;t++)e[t].shape.contains(l.x,l.y)&&(n=!1)}if(n)return!0}}return n}unload(){this.emit(`unload`,this);for(let e in this._gpuData)this._gpuData[e]?.destroy();this._gpuData=Object.create(null)}destroy(e=!1){if(!this.destroyed){if(this.destroyed=!0,this._stateStack.length=0,this._transform=null,this.unload(),this.emit(`destroy`,this),this.removeAllListeners(),typeof e==`boolean`?e:e?.texture){let t=typeof e==`boolean`?e:e?.textureSource;this._fillStyle.texture&&(this._fillStyle.fill&&`uid`in this._fillStyle.fill?this._fillStyle.fill.destroy():this._fillStyle.texture.destroy(t)),this._strokeStyle.texture&&(this._strokeStyle.fill&&`uid`in this._strokeStyle.fill?this._strokeStyle.fill.destroy():this._strokeStyle.texture.destroy(t))}this._fillStyle=null,this._strokeStyle=null,this.instructions=null,this._activePath=null,this._bounds=null,this._stateStack=null,this.customShader=null,this._transform=null}}};kp.defaultFillStyle={color:0xffffff,alpha:1,texture:N.WHITE,matrix:null,fill:null,textureSpace:`local`},kp.defaultStrokeStyle={width:1,color:0xffffff,alpha:1,alignment:.5,miterLimit:10,cap:`butt`,join:`miter`,texture:N.WHITE,matrix:null,fill:null,textureSpace:`local`,pixelLine:!1};var Ap=kp,jp=class{constructor(){this.isBatchable=!1}reset(){this.isBatchable=!1,this.context=null,this.graphicsData&&=(this.graphicsData.destroy(),null)}destroy(){this.reset()}},Mp=class{constructor(){this.instructions=new Ln}init(){this.instructions.reset()}destroy(){this.instructions.destroy(),this.instructions=null}},Np=class e{constructor(e){this._renderer=e,this._managedContexts=new Ad({renderer:e,type:`resource`,name:`graphicsContext`})}init(t){e.defaultOptions.bezierSmoothness=t?.bezierSmoothness??e.defaultOptions.bezierSmoothness}getContextRenderData(e){return this.getGpuContext(e).graphicsData||this._initContextRenderData(e)}updateGpuContext(e){let t=e._gpuData,n=!!t[this._renderer.uid],r=t[this._renderer.uid]||this._initContext(e);return(e.dirty||!n)&&(n&&r.reset(),r.isBatchable=!1,e.dirty=!1),r}getGpuContext(e){return e._gpuData[this._renderer.uid]||this._initContext(e)}_initContextRenderData(e){let t=new Mp,n=this.getGpuContext(e);return n.graphicsData=t,t.init(),t}_initContext(e){let t=new jp;return t.context=e,e._gpuData[this._renderer.uid]=t,this._managedContexts.add(e),t}destroy(){this._managedContexts.destroy(),this._renderer=null}};Np.extension={type:[l.CanvasSystem],name:`graphicsContext`},Np.defaultOptions={bezierSmoothness:.5};var Pp=Np,Fp=class{constructor(e,t){this.state=Hl.for2d(),this.renderer=e,this._adaptor=t,this.renderer.runners.contextChange.add(this),this._managedGraphics=new Ad({renderer:e,type:`renderable`,priority:-1,name:`graphics`})}contextChange(){this._adaptor.contextChange(this.renderer)}validateRenderable(e){return!1}addRenderable(e,t){this._managedGraphics.add(e),this.renderer.renderPipes.batch.break(t),t.add(e)}updateRenderable(e){}execute(e){e.isRenderable&&this._adaptor.execute(this,e)}destroy(){this._managedGraphics.destroy(),this.renderer=null,this._adaptor.destroy(),this._adaptor=null}};Fp.extension={type:[l.CanvasPipes],name:`graphics`};function Ip(e,t,n){let r=(e>>24&255)/255;t[n++]=(e&255)/255*r,t[n++]=(e>>8&255)/255*r,t[n++]=(e>>16&255)/255*r,t[n++]=r}var Lp=class{constructor(){this.batches=[],this.batched=!1}destroy(){this.batches.forEach(e=>{nn.return(e)}),this.batches.length=0}},Rp=class{constructor(e,t,n){this.state=Hl.for2d(),this.renderer=e,this._adaptor=t,this.renderer.runners.contextChange.add(this),this._managedGraphics=new Ad({renderer:e,type:`renderable`,priority:-1,name:n})}contextChange(){this._adaptor.contextChange(this.renderer)}validateRenderable(e){let t=e.context,n=!!e._gpuData,r=this._contextSystem.updateGpuContext(t);return!!(r.isBatchable||n!==r.isBatchable)}addRenderable(e,t){let n=this._contextSystem.updateGpuContext(e.context);(e.didViewUpdate||!e._gpuData[this.renderer.uid])&&this._rebuild(e),n.isBatchable?this._addToBatcher(e,t):(this.renderer.renderPipes.batch.break(t),t.add(e))}updateRenderable(e){let t=this._getGpuDataForRenderable(e).batches;for(let e=0;e<t.length;e++){let n=t[e];n._batcher.updateElement(n)}}execute(e){if(!e.isRenderable)return;let t=this.renderer,n=e.context;if(!this._contextSystem.getGpuContext(n).batches.length)return;let r=n.customShader||this._adaptor.shader;this.state.blendMode=e.groupBlendMode;let i=r.resources.localUniforms.uniforms;i.uTransformMatrix=e.groupTransform,i.uRound=t._roundPixels|e._roundPixels,Ip(e.groupColorAlpha,i.uColor,0),this._adaptor.execute(this,e)}_rebuild(e){let t=this._getGpuDataForRenderable(e),n=this._contextSystem.updateGpuContext(e.context);t.destroy(),n.isBatchable&&this._updateBatchesForRenderable(e,t)}_addToBatcher(e,t){let n=this.renderer.renderPipes.batch,r=this._getGpuDataForRenderable(e).batches;for(let e=0;e<r.length;e++){let i=r[e];n.addToBatch(i,t)}}_getGpuDataForRenderable(e){return e._gpuData[this.renderer.uid]||this._initGpuDataForRenderable(e)}_initGpuDataForRenderable(e){let t=new Lp;return e._gpuData[this.renderer.uid]=t,this._managedGraphics.add(e),t}_updateBatchesForRenderable(e,t){let n=this._contextSystem.getGpuContext(e.context),r=this.renderer._roundPixels|e._roundPixels;t.batches=n.batches.map(t=>{let n=nn.get(this._batchableClass);return t.copyTo(n),n.renderable=e,n.roundPixels=r,n})}destroy(){this._managedGraphics.destroy(),this.renderer=null,this._adaptor.destroy(),this._adaptor=null,this.state=null}},zp=class extends Rp{constructor(e,t){super(e,t,`graphics`),this._batchableClass=zd}get _contextSystem(){return this.renderer.graphicsContext}};zp.extension={type:[l.WebGLPipes,l.WebGPUPipes],name:`graphics`},f.add(Fp),f.add(zp),f.add(Pp),f.add(xf);var Bp=class e extends tc{constructor(e){e instanceof Ap&&(e={context:e});let{context:t,roundPixels:n,...r}=e||{};super({label:`Graphics`,...r}),this.renderPipeId=`graphics`,t?this.context=t:(this.context=this._ownedContext=new Ap,this.context.autoGarbageCollect=this.autoGarbageCollect),this.didViewUpdate=!0,this.allowChildren=!1,this.roundPixels=n??!1}set context(e){e!==this._context&&(this._context&&(this._context.off(`update`,this.onViewUpdate,this),this._context.off(`unload`,this.unload,this)),this._context=e,this._context.on(`update`,this.onViewUpdate,this),this._context.on(`unload`,this.unload,this),this.onViewUpdate())}get context(){return this._context}get bounds(){return this._context.bounds}updateBounds(){}containsPoint(e){return this._context.containsPoint(e)}destroy(e){this._ownedContext&&!e?this._ownedContext.destroy(e):(e===!0||e?.context===!0)&&this._context.destroy(e),this._context?.off(`update`,this.onViewUpdate,this),this._context?.off(`unload`,this.unload,this),this._ownedContext=null,this._context=null,super.destroy(e)}_onTouch(e){this._gcLastUsed=e,this._context._gcLastUsed=e}_callContextMethod(e,t){return this.context[e](...t),this}setFillStyle(...e){return this._callContextMethod(`setFillStyle`,e)}setStrokeStyle(...e){return this._callContextMethod(`setStrokeStyle`,e)}fill(...e){return this._callContextMethod(`fill`,e)}stroke(...e){return this._callContextMethod(`stroke`,e)}texture(...e){return this._callContextMethod(`texture`,e)}beginPath(){return this._callContextMethod(`beginPath`,[])}cut(){return this._callContextMethod(`cut`,[])}arc(...e){return this._callContextMethod(`arc`,e)}arcTo(...e){return this._callContextMethod(`arcTo`,e)}arcToSvg(...e){return this._callContextMethod(`arcToSvg`,e)}bezierCurveTo(...e){return this._callContextMethod(`bezierCurveTo`,e)}closePath(){return this._callContextMethod(`closePath`,[])}ellipse(...e){return this._callContextMethod(`ellipse`,e)}circle(...e){return this._callContextMethod(`circle`,e)}path(...e){return this._callContextMethod(`path`,e)}lineTo(...e){return this._callContextMethod(`lineTo`,e)}moveTo(...e){return this._callContextMethod(`moveTo`,e)}quadraticCurveTo(...e){return this._callContextMethod(`quadraticCurveTo`,e)}rect(...e){return this._callContextMethod(`rect`,e)}roundRect(...e){return this._callContextMethod(`roundRect`,e)}poly(...e){return this._callContextMethod(`poly`,e)}regularPoly(...e){return this._callContextMethod(`regularPoly`,e)}roundPoly(...e){return this._callContextMethod(`roundPoly`,e)}roundShape(...e){return this._callContextMethod(`roundShape`,e)}filletRect(...e){return this._callContextMethod(`filletRect`,e)}chamferRect(...e){return this._callContextMethod(`chamferRect`,e)}star(...e){return this._callContextMethod(`star`,e)}svg(...e){return this._callContextMethod(`svg`,e)}restore(...e){return this._callContextMethod(`restore`,e)}save(){return this._callContextMethod(`save`,[])}getTransform(){return this.context.getTransform()}resetTransform(){return this._callContextMethod(`resetTransform`,[])}rotateTransform(...e){return this._callContextMethod(`rotate`,e)}scaleTransform(...e){return this._callContextMethod(`scale`,e)}setTransform(...e){return this._callContextMethod(`setTransform`,e)}transform(...e){return this._callContextMethod(`transform`,e)}translateTransform(...e){return this._callContextMethod(`translate`,e)}clear(){return this._callContextMethod(`clear`,[])}get fillStyle(){return this._context.fillStyle}set fillStyle(e){this._context.fillStyle=e}get strokeStyle(){return this._context.strokeStyle}set strokeStyle(e){this._context.strokeStyle=e}clone(t=!1){return t?new e(this._context.clone()):(this._ownedContext=null,new e(this._context))}lineStyle(e,t,n){A(_e,`Graphics#lineStyle is no longer needed. Use Graphics#setStrokeStyle to set the stroke style.`);let r={};return e&&(r.width=e),t&&(r.color=t),n&&(r.alpha=n),this.context.strokeStyle=r,this}beginFill(e,t){A(_e,`Graphics#beginFill is no longer needed. Use Graphics#fill to fill the shape with the desired style.`);let n={};return e!==void 0&&(n.color=e),t!==void 0&&(n.alpha=t),this.context.fillStyle=n,this}endFill(){A(_e,`Graphics#endFill is no longer needed. Use Graphics#fill to fill the shape with the desired style.`),this.context.fill();let e=this.context.strokeStyle;return(e.width!==Ap.defaultStrokeStyle.width||e.color!==Ap.defaultStrokeStyle.color||e.alpha!==Ap.defaultStrokeStyle.alpha)&&this.context.stroke(),this}drawCircle(...e){return A(_e,`Graphics#drawCircle has been renamed to Graphics#circle`),this._callContextMethod(`circle`,e)}drawEllipse(...e){return A(_e,`Graphics#drawEllipse has been renamed to Graphics#ellipse`),this._callContextMethod(`ellipse`,e)}drawPolygon(...e){return A(_e,`Graphics#drawPolygon has been renamed to Graphics#poly`),this._callContextMethod(`poly`,e)}drawRect(...e){return A(_e,`Graphics#drawRect has been renamed to Graphics#rect`),this._callContextMethod(`rect`,e)}drawRoundedRect(...e){return A(_e,`Graphics#drawRoundedRect has been renamed to Graphics#roundRect`),this._callContextMethod(`roundRect`,e)}drawStar(...e){return A(_e,`Graphics#drawStar has been renamed to Graphics#star`),this._callContextMethod(`star`,e)}};f.add(Qs,$s);function Vp(e=Ia.width,t=Ia.height,n=Ia.spawnBufferRows){return{width:e,height:t,spawnBufferRows:n,cells:Array(e*(t+n)).fill(null),lockedColumns:[]}}function Hp(e){return e.height+e.spawnBufferRows}function H(e,t,n){return n*e.width+t}function Up(e,t){return t.column>=0&&t.column<e.width&&t.row>=0&&t.row<Hp(e)}function Wp(e,t){return Up(e,t)?e.cells[H(e,t.column,t.row)]??null:null}function Gp(e,t,n){if(!Up(e,t))throw Error(`setCell: (${t.column}, ${t.row}) is off the board`);e.cells[H(e,t.column,t.row)]=n}function Kp(e,t,n){let r=e.lockedColumns;for(let e=0;e<r.length;e++){let i=r[e];if(i.column===t&&n<i.until)return!0}return!1}function qp(e,t,n){return Up(e,t)&&Wp(e,t)===null&&!Kp(e,t.column,n)}function Jp(e,t,n){return(e.rotationStates[t]??e.squares).map(e=>({column:n.column+e.column,row:n.row+e.row}))}function Yp(e,t,n){for(let r of t)if(!qp(e,r,n))return!0;return!1}function Xp(e,t,n,r,i,a){let o=Hp(e),s=t.rotationStates[n]??t.squares;for(let t=0;t<s.length;t++){let n=s[t],c=r+n.column,l=i+n.row;if(c<0||c>=e.width||l<0||l>=o||(e.cells[H(e,c,l)]??null)!==null||Kp(e,c,a))return!0}return!1}function Zp(e,t,n){for(let r of t){if(Wp(e,r)!==null)throw Error(`lockSquares: (${r.column}, ${r.row}) is filled`);Gp(e,r,{...n,typings:[...n.typings]})}}function Qp(e){let t=[];for(let n=0;n<Hp(e);n++){let r=!0;for(let t=0;t<e.width;t++)if(e.cells[H(e,t,n)]==null){r=!1;break}r&&t.push(n)}return t}var $p=()=>!1;function em(e,t,n=$p){let r=new Set(t),i=Hp(e);for(let t=0;t<e.width;t++){let a=0;for(let o=0;o<=i;o++){let s=o<i?e.cells[H(e,t,o)]:null;(o===i||s!=null&&n(s,o))&&(tm(e,t,a,o,r),a=o+1)}}}function tm(e,t,n,r,i){let a=n;for(let o=n;o<r;o++)i.has(o)||(a!==o&&(e.cells[H(e,t,a)]=e.cells[H(e,t,o)]??null),a++);for(;a<r;a++)e.cells[H(e,t,a)]=null}function nm(e,t){switch(e){case`golden`:return`+${t.pts.goldenBonus} pts per square cleared.`;case`steel`:return`Never clears. Its row gets +${t.mult.steelRow} mult.`;case`heavy`:return`Drops straight down on its own to land.`;case`hourglass`:return`+${Math.round(t.hourglass.timePerSquare/1e3)} s on the clock per square cleared.`;default:return null}}function rm(e,t){let n=nm(e,t);if(n===null)return[];switch(e){case`steel`:return[n,`A full row of Steel FORGES: jackpot!`];case`heavy`:return[n,`Fills gaps below it; can chain clears.`];default:return[n]}}function im(e,t,n){for(let r of e)if(!t.has(r)&&nm(r,n)!==null)return r;return null}var am={small:{lineHeight:7,glyphHeight:6,spacing:1},large:{lineHeight:9,glyphHeight:8,spacing:1}},om=[215,183,8592,8593,8594,8595],sm=[...Array.from({length:95},(e,t)=>32+t),...om];function cm(e){return e.split(`/`)}var lm={" ":`../../../../..`,"!":`#/#/#/./#`,'"':`#.#/#.#/.../.../...`,"#":`#.#/###/#.#/###/#.#`,$:`.#./.##/#../..#/##./.#.`,"%":`#.#/..#/.#./#../#.#`,"&":`.#./#.#/.#./#.#/.##`,"'":`#/#/./.`,"(":`.#/#./#./#./.#`,")":`#./.#/.#/.#/#.`,"*":`.../#.#/.#./#.#/...`,"+":`.../.#./###/.#./...`,",":`././././#/#`,"-":`.../.../###/.../...`,".":`././././#`,"/":`..#/..#/.#./#../#..`,0:`###/#.#/#.#/#.#/###`,1:`.#./##./.#./.#./###`,2:`##./..#/.#./#../###`,3:`##./..#/.#./..#/##.`,4:`#.#/#.#/###/..#/..#`,5:`###/#../##./..#/##.`,6:`.##/#../###/#.#/###`,7:`###/..#/.#./.#./.#.`,8:`###/#.#/###/#.#/###`,9:`###/#.#/###/..#/##.`,":":`./#/./#/.`,";":`./#/./#/#`,"<":`..#/.#./#../.#./..#`,"=":`.../###/.../###/...`,">":`#../.#./..#/.#./#..`,"?":`##./..#/.#./.../.#.`,"@":`.#./#.#/###/#../.##`,A:`.#./#.#/###/#.#/#.#`,B:`##./#.#/##./#.#/##.`,C:`.##/#../#../#../.##`,D:`##./#.#/#.#/#.#/##.`,E:`###/#../##./#../###`,F:`###/#../##./#../#..`,G:`.##/#../#.#/#.#/.##`,H:`#.#/#.#/###/#.#/#.#`,I:`###/.#./.#./.#./###`,J:`..#/..#/..#/#.#/.#.`,K:`#.#/#.#/##./#.#/#.#`,L:`#../#../#../#../###`,M:`#...#/##.##/#.#.#/#...#/#...#`,N:`#..#/##.#/#.##/#..#/#..#`,O:`.#./#.#/#.#/#.#/.#.`,P:`##./#.#/##./#../#..`,Q:`.#./#.#/#.#/##./.##`,R:`##./#.#/##./#.#/#.#`,S:`.##/#../.#./..#/##.`,T:`###/.#./.#./.#./.#.`,U:`#.#/#.#/#.#/#.#/###`,V:`#.#/#.#/#.#/#.#/.#.`,W:`#...#/#...#/#.#.#/##.##/#...#`,X:`#.#/#.#/.#./#.#/#.#`,Y:`#.#/#.#/.#./.#./.#.`,Z:`###/..#/.#./#../###`,"[":`##/#./#./#./##`,"\\":`#../#../.#./..#/..#`,"]":`##/.#/.#/.#/##`,"^":`.#./#.#/.../.../...`,_:`.../.../.../.../###`,"`":`#./.#/../../..`,a:`.../.##/#.#/#.#/.##`,b:`#../##./#.#/#.#/##.`,c:`.../.##/#../#../.##`,d:`..#/.##/#.#/#.#/.##`,e:`.../.#./###/#../.##`,f:`.##/.#./###/.#./.#.`,g:`.../.##/#.#/.##/..#/##.`,h:`#../##./#.#/#.#/#.#`,i:`#/./#/#/#`,j:`.#/../.#/.#/.#/#.`,k:`#../#.#/##./#.#/#.#`,l:`#./#./#./#./.#`,m:`...../####./#.#.#/#.#.#/#.#.#`,n:`.../##./#.#/#.#/#.#`,o:`.../.#./#.#/#.#/.#.`,p:`.../##./#.#/##./#../#..`,q:`.../.##/#.#/.##/..#/..#`,r:`.../#.#/##./#../#..`,s:`.../.##/#../..#/##.`,t:`.#./###/.#./.#./..#`,u:`.../#.#/#.#/#.#/.##`,v:`.../#.#/#.#/#.#/.#.`,w:`...../#...#/#.#.#/#.#.#/.#.#.`,x:`.../#.#/.#./#.#/#.#`,y:`.../#.#/#.#/.##/..#/##.`,z:`.../###/.##/#../###`,"{":`.##/.#./##./.#./.##`,"|":`#/#/#/#/#`,"}":`##./.#./.##/.#./##.`,"~":`..../.#.#/#.#./..../....`,"×":`.../#.#/.#./#.#/...`,"·":`./././#/./.`,"←":`...../.#.../#####/.#.../.....`,"↑":`.#./###/.#./.#./.#.`,"→":`...../...#./#####/...#./.....`,"↓":`.#./.#./.#./###/.#.`},um={" ":`.../.../.../.../.../.../...`,"!":`##/##/##/##/##/../##`,'"':`##.##/##.##/#..#./...../...../...../.....`,"#":`.#.#./.#.#./#####/.#.#./#####/.#.#./.#.#.`,$:`..#../.####/#.#../.###./..#.#/####./..#..`,"%":`##..#/##..#/...#./..#../.#.../#..##/#..##`,"&":`.##../#..#./#.#../.#.../#.#.#/#..#./.##.#`,"'":`##/##/#./../../../..`,"(":`..#/.#./#../#../#../.#./..#`,")":`#../.#./..#/..#/..#/.#./#..`,"*":`...../#.#.#/.###./#####/.###./#.#.#/.....`,"+":`...../..#../..#../#####/..#../..#../.....`,",":`../../../../../##/##/#.`,"-":`..../..../..../####/..../..../....`,".":`../../../../../##/##`,"/":`....#/....#/...#./..#../.#.../#..../#....`,0:`.###./#...#/#..##/#.#.#/##..#/#...#/.###.`,1:`..#../.##../..#../..#../..#../..#../.###.`,2:`.###./#...#/....#/...#./..#../.#.../#####`,3:`####./....#/....#/.###./....#/....#/####.`,4:`...#./..##./.#.#./#..#./#####/...#./...#.`,5:`#####/#..../####./....#/....#/#...#/.###.`,6:`..##./.#.../#..../####./#...#/#...#/.###.`,7:`#####/....#/...#./..#../.#.../.#.../.#...`,8:`.###./#...#/#...#/.###./#...#/#...#/.###.`,9:`.###./#...#/#...#/.####/....#/...#./.##..`,":":`../##/##/../##/##/..`,";":`../##/##/../##/##/.#/#.`,"<":`...#/..#./.#../#.../.#../..#./...#`,"=":`..../..../####/..../####/..../....`,">":`#.../.#../..#./...#/..#./.#../#...`,"?":`.###./#...#/....#/...#./..#../...../..#..`,"@":`.###./#...#/#.###/#.#.#/#.###/#..../.###.`,A:`.###./#...#/#...#/#####/#...#/#...#/#...#`,B:`####./#...#/#...#/####./#...#/#...#/####.`,C:`.###./#...#/#..../#..../#..../#...#/.###.`,D:`####./#...#/#...#/#...#/#...#/#...#/####.`,E:`#####/#..../#..../####./#..../#..../#####`,F:`#####/#..../#..../####./#..../#..../#....`,G:`.###./#...#/#..../#.###/#...#/#...#/.####`,H:`#...#/#...#/#...#/#####/#...#/#...#/#...#`,I:`###/.#./.#./.#./.#./.#./###`,J:`..###/...#./...#./...#./...#./#..#./.##..`,K:`#...#/#..#./#.#../##.../#.#../#..#./#...#`,L:`#..../#..../#..../#..../#..../#..../#####`,M:`#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#`,N:`#...#/##..#/#.#.#/#..##/#...#/#...#/#...#`,O:`.###./#...#/#...#/#...#/#...#/#...#/.###.`,P:`####./#...#/#...#/####./#..../#..../#....`,Q:`.###./#...#/#...#/#...#/#.#.#/#..#./.##.#`,R:`####./#...#/#...#/####./#.#../#..#./#...#`,S:`.###./#...#/#..../.###./....#/#...#/.###.`,T:`#####/..#../..#../..#../..#../..#../..#..`,U:`#...#/#...#/#...#/#...#/#...#/#...#/.###.`,V:`#...#/#...#/#...#/#...#/.#.#./.#.#./..#..`,W:`#...#/#...#/#...#/#.#.#/#.#.#/##.##/#...#`,X:`#...#/#...#/.#.#./..#../.#.#./#...#/#...#`,Y:`#...#/#...#/.#.#./..#../..#../..#../..#..`,Z:`#####/....#/...#./..#../.#.../#..../#####`,"[":`###/#../#../#../#../#../###`,"\\":`#..../#..../.#.../..#../...#./....#/....#`,"]":`###/..#/..#/..#/..#/..#/###`,"^":`..#../.#.#./#...#/...../...../...../.....`,_:`...../...../...../...../...../...../#####`,"`":`#./.#/../../../../..`,"{":`..##/.#../.#../#.../.#../.#../..##`,"|":`#/#/#/#/#/#/#`,"}":`##../..#./..#./...#/..#./..#./##..`,"~":`...../...../.##.#/#.##./...../...../.....`,"×":`...../#...#/.#.#./..#../.#.#./#...#/.....`,"·":`../../../##/##/../..`,"←":`......./..#..../.#...../#######/.#...../..#..../.......`,"↑":`..#../.###./#.#.#/..#../..#../..#../..#..`,"→":`......./....#../.....#./#######/.....#./....#../.......`,"↓":`..#../..#../..#../..#../#.#.#/.###./..#..`};function dm(e,t){let n=new Map;for(let[r,i]of Object.entries(e)){let e=cm(i),a=e[0]?.length??0;for(;e.length<t;)e.push(`.`.repeat(a));n.set(r.codePointAt(0)??0,e)}return n}var fm={small:dm(lm,am.small.glyphHeight),large:dm(um,am.large.glyphHeight)},pm=63,mm=97,hm=122,gm=32;function _m(e,t){let n=fm[e];return n.has(t)?t:t>=mm&&t<=hm&&n.has(t-gm)?t-gm:pm}function vm(e,t){return fm[e].get(_m(e,t))?.[0]?.length??0}function ym(e,t){return bm(e,0,e.length,t)}function bm(e,t,n,r){let i=am[r].spacing,a=0;for(let o=t;o<n;o++)a+=vm(r,e.charCodeAt(o))+(o>t?i:0);return a}function xm(e,t,n){let r=[],i=``;for(let a of e.split(/\s+/).filter(Boolean)){let e=i?`${i} ${a}`:a;ym(e,t)<=n?i=e:(i&&r.push(i),i=Sm(a,t,n))}return i&&r.push(i),r}function Sm(e,t,n){let r=e.length;for(;r>1&&ym(e.slice(0,r),t)>n;)r--;return e.slice(0,r)}var Cm=[...L,`garbage`,`stone`,`rock`,...Wa],wm=[`overlay_rivets`,`overlay_weight`,`overlay_hourglass`,`overlay_shimmer`,`overlay_glass`,`overlay_arrow`],Tm=[`panel`,`panelDark`,`well`,`board`,`cursor`,`chip`,`banner`,`track`,`card`,`gold`],Em=[`sandglass`,`monochrome`,`avalanche`,`midas`,`prospector`,`deep-pockets`,`spyglass`,`thrill-seeker`],Dm=[`stopwatch`,`sweep`,`paint`,`shuffle`],Om=[`golden`,`steel`,`heavy`,`hourglass`];function km(e,t){return`tile_${e}_${t}`}function Am(e,t){return`${t}_${e}`}function jm(e,t){return`shine_${e}_${t+1}`}function Mm(e){return 2*(e-1)+2}function Nm(e,t){return`ghost_${e}_${t}`}function Pm(e,t){return`shadow_${e}_${t}`}function Fm(e){return`temp_${e}`}function Im(e,t){return`${e}_${t}`}function Lm(e){return`nine_${e}`}function Rm(e,t){return`icon_${e}_${t}`}function zm(e,t,n){return`font_${e}_${n?`o_`:``}${t}`}var U=0xffffff,W={Plain:0,Shadow:1,Outline:2},Bm=10,Vm=723474,Hm=class{atlas;container=new mr;sprites=[];used=0;shown=0;constructor(e){this.atlas=e}begin(){this.used=0}end(){for(let e=this.used;e<this.shown;e++){let t=this.sprites[e];t&&(t.visible=!1)}this.shown=this.used}draw(e,t,n,r=U,i=1,a=1,o=1){let s=this.sprites[this.used];s||(s=new nc,s.roundPixels=!0,this.sprites.push(s),this.container.addChild(s)),this.used+=1,s.texture!==e&&(s.texture=e),s.position.set(t,n),s.scale.set(a/4,o/4),s.tint=r,s.alpha=i,s.visible=!0}drawArt(e,t,n,r=U,i=1,a=1){this.draw(e,t,n,r,i,a,a)}rect(e,t,n,r,i,a=1){n<=0||r<=0||this.draw(this.atlas.px,e,t,i,a,n*4,r*4)}outline(e,t,n,r,i,a=1){this.rect(e,t,n,1,i,a),this.rect(e,t+r-1,n,1,i,a),this.rect(e,t+1,1,r-2,i,a),this.rect(e+n-1,t+1,1,r-2,i,a)}nine(e,t,n,r,i,a=U,o=1){let{corner:s,parts:c}=this.atlas.nines[e],l=r-2*s,u=i-2*s,d=t+r-s,f=n+i-s,p=c;u>0&&l>0&&this.draw(p[4],t+s,n+s,a,o,l*4,u*4),this.draw(p[0],t,n,a,o),this.draw(p[2],d,n,a,o),this.draw(p[6],t,f,a,o),this.draw(p[8],d,f,a,o),l>0&&(this.draw(p[1],t+s,n,a,o,l*4,1),this.draw(p[7],t+s,f,a,o,l*4,1)),u>0&&(this.draw(p[3],t,n+s,a,o,1,u*4),this.draw(p[5],d,n+s,a,o,1,u*4))}text(e,t,n,r,i,a=0,o=1,s=W.Plain,c=1){let l=am[r],u=s===W.Outline?this.atlas.glyphs[r].outlined:this.atlas.glyphs[r].plain,d=s===W.Outline?o:0,f=0,p=0,m=n;for(let n=0;n<=e.length;n++){if(n<e.length&&e.charCodeAt(n)!==Bm)continue;let h=bm(e,p,n,r)*o;f=Math.max(f,h);let g=Math.round(t-h*a);for(let t=p;t<n;t++){let n=_m(r,e.charCodeAt(t)),a=u.get(n);a&&n!==32&&(s===W.Shadow&&this.draw(a,g+o,m+o,Vm,c,o,o),this.draw(a,g-d,m-d,i,c,o,o)),g+=(vm(r,n)+l.spacing)*o}p=n+1,m+=l.lineHeight*o}return f}},Um=[[`steel`,`overlay_rivets`],[`heavy`,`overlay_weight`],[`hourglass`,`overlay_hourglass`],[`golden`,`overlay_shimmer`],[`glass`,`overlay_glass`]],Wm=[[`heavy`,`overlay_arrow`]],Gm=[`overlay_shimmer`,`overlay_weight`,`overlay_rivets`],Km=1e3,qm=24,Jm=-4,Ym=35;function Xm(e,t,n,r,i,a){return Array.from({length:i},(o,s)=>{let c=a+s/i*Math.PI*2;return[e+Math.cos(c)*n,t+Math.sin(c)*r]})}function Zm(){let e=[];for(let t=0;t<=14;t++){let n=-.55+t/14*(Math.PI+1.1);e.push([16+Math.cos(n)*10.5,19.5+Math.sin(n)*10])}return e.push([16,2.5]),e}Xm(16,16,13.2,13.2,16,Math.PI/16),Zm(),Xm(16,16,9.5,14,18,Math.PI/18);var Qm={red:[2.5,2.25],orange:[2.5,1.75],yellow:[2.5,2.5],green:[2.5,2.75],blue:[2.5,2.25],purple:[2.5,2.5]};function $m(e,t,n,r=8){let i=((e-(t-n)*Ym)%Km+Km)%Km,a=Jm+Math.floor(i/Km*qm);return a+1>=0&&a<=2*(r-1)?a:null}function eh(e){return(e%400+400)%400<200}function th(e,t,n){return e===`none`||t<=0||n<=0?0:Math.min(1,t/n)}var nh=1e3,rh=.55,ih=.28,ah=260;function G(e,t){return e.y+(e.height-1-t)*8}function oh(e,t,n,r,i,a,o,s,c=1){let l=e.atlas.tiles[i];if(t.kind!==`block`||t.color===null)e.drawArt(l.base[sh(t)],n,r,U,c),t.terrain===`lava`&&e.rect(n,r,i,i,as.light,c*ih*(.5+.5*Math.sin(s/ah+a*1.7+o)));else{for(let i=0;i<Gm.length;i++){let a=Gm[i];a&&ch(t.typings,a)&&e.drawArt(l.overlay[a],n,r,U,c)}e.drawArt(l.base[t.color],n,r,U,c);for(let u=0;u<Um.length;u++){let d=Um[u];if(!d||!t.typings.includes(d[0]))continue;let f=d[0],p=d[1];if(Gm.includes(p)||e.drawArt(l.overlay[p],n,r,U,c),f===`golden`){let t=$m(s,a,o,i),u=t===null?void 0:l.shine[t+1];u&&e.drawArt(u,n,r,U,c)}}for(let i=0;i<Wm.length;i++){let a=Wm[i];a&&t.typings.includes(a[0])&&e.drawArt(l.overlay[a[1]],n,r,U,c)}}}function sh(e){return e.kind===`terrain`?e.terrain??`rock`:e.kind===`stone`?`stone`:`garbage`}function ch(e,t){for(let n=0;n<Um.length;n++){let r=Um[n];if(r&&r[1]===t&&e.includes(r[0]))return!0}return!1}function lh(e,t,n,r){let i=t.board,a=Math.min(Hp(i),i.height+n.spawnRows),o={column:0,row:0},s=e.atlas.tiles[8].shadow;for(let t=0;t<a;t++){o.row=t;for(let r=0;r<i.width;r++){o.column=r;let a=Wp(i,o);a&&a.kind===`block`&&a.color!==null&&e.drawArt(s[a.color],n.x+r*8,G(n,t))}}for(let t=0;t<a;t++){o.row=t;for(let a=0;a<i.width;a++){o.column=a;let s=Wp(i,o);s&&oh(e,s,n.x+a*8,G(n,t),8,a,t,r)}}}var uh={column:0,row:0};function dh(e,t,n,r,i){for(let a=0;a<t.length;a++){let o=t[a];if(uh.column=n+o.column,uh.row=r+o.row,!qp(e.board,uh,i))return!1}return!0}function fh(e,t,n){let r=e.pieces.active;if(!r)return 0;let i=t.rotationStates[r.rotation]??t.squares,a=r.position.row;for(;dh(e,i,r.position.column,a-1,n);)a--;return a}var ph=8,mh=.22,hh={count:0,columns:new Int16Array(ph),dropRows:new Int16Array(ph),rows:new Int16Array(ph),isHeavyDrop:!1,isResting:!1};function gh(e,t){for(let n=0;n<e.length;n++){let r=e[n];if(r&&t.typings[r]?.fallsIndependently===!0)return!0}return!1}function _h(e,t,n){let r=e.pieces.active,i=r?t.shapes[r.card.shapeId]:void 0;if(!r||!i)return null;let a=i.rotationStates[r.rotation]??i.squares,o=hh,s=fh(e,i,n);o.count=Math.min(a.length,ph),o.isHeavyDrop=!1,o.isResting=s===r.position.row;for(let e=0;e<o.count;e++){let t=a[e];o.columns[e]=r.position.column+t.column,o.dropRows[e]=s+t.row,o.rows[e]=s+t.row}if(!gh(r.card.typings,t))return o;let c=0;for(let t=0;t<o.count;t++){let t=-1;for(let e=0;e<o.count;e++)c&1<<e||(t<0||o.rows[e]<o.rows[t])&&(t=e);if(t<0)break;c|=1<<t;let n=o.columns[t],r=o.rows[t];for(;r>0&&vh(e,n,r-1,t);)r--;r!==o.rows[t]&&(o.isHeavyDrop=!0),o.rows[t]=r}return o}function vh(e,t,n,r){if(uh.column=t,uh.row=n,Wp(e.board,uh))return!1;let i=hh;for(let e=0;e<i.count;e++)if(e!==r&&i.columns[e]===t&&i.rows[e]===n)return!1;return!0}function yh(e,t,n,r,i){let a=t.pieces.active,o=_h(t,n,i);if(!a||!o)return null;if(o.isResting&&!o.isHeavyDrop)return o;let s=es[a.card.color].light,c=e.atlas.tiles[8];for(let t=0;t<o.count;t++){let n=r.x+o.columns[t]*8,i=G(r,o.dropRows[t]),l=G(r,o.rows[t]);o.isHeavyDrop&&i>=r.y&&o.rows[t]!==o.dropRows[t]&&e.drawArt(c.ghost[a.card.color],n,i,s,mh),l<r.y||(e.drawArt(c.ghost[a.card.color],n,l,s,rh),o.isHeavyDrop&&e.drawArt(c.overlay.overlay_arrow,n,l,U,rh))}return o}function bh(e,t,n,r,i,a,o,s,c){let l=t.pieces.active,u=l?n.shapes[l.card.shapeId]:void 0;if(!l||!u)return;let d=u.rotationStates[l.rotation]??u.squares,f=0;if(dh(t,d,l.position.column,l.position.row-1,o)){let e=(t.isSoftDropping?r.softDropFactor:1)*i,n=r.gravityRowsPerSecond*e*10/nh;f=Math.min(.99,l.fallProgress+n*s)}let p=a.y-a.spawnRows*8,m=l.card.temporaryTypings.length>0&&eh(c),h=e.atlas.tiles[8].shadow[l.card.color];for(let t=0;t<d.length;t++){let n=d[t],r=Math.round(G(a,l.position.row+n.row-f));r>=p&&e.drawArt(h,a.x+(l.position.column+n.column)*8+.75,r+1)}for(let t=0;t<d.length;t++){let n=d[t],r=l.position.column+n.column,i=l.position.row+n.row,o=Math.round(G(a,i-f));if(o<p)continue;let s=a.x+r*8;oh(e,Sh(l.card),s,o,8,r,i,c),m&&e.drawArt(e.atlas.tiles[8].temp,s,o)}}var xh={kind:`block`,color:`red`,typings:[]};function Sh(e){return xh.color=e.color,xh.typings=e.typings,xh}function Ch(e,t,n,r,i,a,o,s,c,l=!1,u=1){let d=n.rotationStates[0]??n.squares;if(d.length===0)return;let f=1/0,p=-1/0,m=1/0,h=-1/0;for(let e=0;e<d.length;e++){let t=d[e];f=Math.min(f,t.column),p=Math.max(p,t.column),m=Math.min(m,t.row),h=Math.max(h,t.row)}let g=i+Math.floor((o-(p-f+1)*r)/2),_=a+Math.floor((s-(h-m+1)*r)/2);for(let n=0;n<d.length;n++){let i=d[n],a=g+(i.column-f)*r,o=_+(h-i.row)*r;oh(e,t,a,o,r,i.column-f,i.row,c,u),l&&e.drawArt(e.atlas.tiles[r].temp,a,o,U,u)}}function wh(e,t,n){let r=t.height*8;e.rect(t.x,t.y-t.spawnRows*8,n,t.spawnRows*8,z.spawn,.75),Eh(e,t.x-3,t.y-3,n+6,r+6),e.nine(`board`,t.x-3,t.y-3,n+6,r+6),e.rect(t.x,t.y,n,r,z.well);for(let i=1;i<n/8;i++)e.rect(t.x+i*8,t.y,1,r,z.grid);for(let r=1;r<t.height;r++)e.rect(t.x,t.y+r*8,n,1,z.grid);for(let r=1;r<n/8;r++)for(let n=1;n<t.height;n++)e.rect(t.x+r*8,t.y+n*8,1,1,z.slate)}var Th=[[3,4,.18],[2,3,.22],[1,2,.3]];function Eh(e,t,n,r,i){for(let a=0;a<Th.length;a++){let o=Th[a],s=o[0],c=o[1],l=o[2];e.rect(t+s,n+c,r,i,z.ink,l)}}var Dh=.85;function Oh(e,t,n,r,i,a=1){e.rect(t+1,n+1,r-2,i-2,z.well,Dh*a)}function kh(e,t,n){let r=e.atlas.frame(`bgTile`);for(let i=0;i<n;i+=16)for(let n=0;n<t;n+=16)e.draw(r,n,i)}var Ah=90,jh=16,Mh=24,Nh=.45;function Ph(e,t,n){let r=[];for(let i of t)for(let t=0;t<e.width;t++){let a=Wp(e,{column:t,row:i});a&&a.kind===`block`&&a.typings.some(e=>n.typings[e]?.isClearable===!1)&&r.push({column:t,row:i})}return r}function Fh(e){let t=0;for(let n of e)t=Math.max(t,n.from.row-n.to.row);return t}var Ih=class{streaks=Array.from({length:jh},()=>({isLive:!1,column:0,fromRow:0,toRow:0,age:0}));glints=Array.from({length:Mh},()=>({isLive:!1,column:0,row:0,age:0}));heavyDropped(e){for(let t of e){let e=this.streaks.find(e=>!e.isLive)??this.streaks[0];if(!e)return;e.isLive=!0,e.column=t.to.column,e.fromRow=t.from.row,e.toRow=t.to.row,e.age=0}}steelRang(e){for(let t of e){let e=this.glints.find(e=>!e.isLive)??this.glints[0];if(!e)return;e.isLive=!0,e.column=t.column,e.row=t.row,e.age=0}}reset(){for(let e of this.streaks)e.isLive=!1;for(let e of this.glints)e.isLive=!1}draw(e,t,n){for(let r=0;r<this.streaks.length;r++){let i=this.streaks[r];if(!i.isLive)continue;if(i.age+=n,i.age>=220){i.isLive=!1;continue}let a=1-i.age/220,o=t.x+i.column*8,s=Math.max(t.y-t.spawnRows*8,G(t,i.fromRow)),c=G(t,i.toRow),l=c-s;for(let t=0;t<3;t++){let n=s+Math.floor(l*t/3),r=s+Math.floor(l*(t+1)/3)-n,i=a*Nh*((t+1)/3);e.rect(o+1,n,6,r,z.metal,i),e.rect(o+3,n,2,r,z.metalLight,i)}i.age<Ah&&e.rect(o,c,8,8,U,.6*(1-i.age/Ah))}let r=e.atlas.tiles[8].shine,i=Mm(8);for(let a=0;a<this.glints.length;a++){let o=this.glints[a];if(!o.isLive)continue;if(o.age+=n,o.age>=260){o.isLive=!1;continue}let s=o.age/260,c=t.x+o.column*8,l=G(t,o.row);s<.3&&e.rect(c,l,8,8,U,.55*(1-s/.3));let u=r[Math.floor(s*i)];u&&e.drawArt(u,c,l,U,1)}}};function Lh(e){let{content:t,run:n}=e,r=[],i=e.side!==`boss`;for(let e of i?n.relics:[]){let n=t.relics[e.relicId];n&&r.push(n.modifier)}let a=i&&e.bossId?t.bosses[e.bossId]:void 0;if(a){r.push(a.ruleTwist);let t=a.phases??[],n=Math.min(e.bossPhase??0,t.length);for(let e=0;e<n;e++){let n=t[e];n&&r.push(n.ruleTwist)}}for(let n of e.activeEffects??[]){let e=t.timedEffects[n.effectId];e&&r.push(e.createModifier(n.params))}return r}function Rh(e){return{...e,pts:{...e.pts,colorMultiplier:{...e.pts.colorMultiplier}},mult:{...e.mult,rowCountMultipliers:[...e.mult.rowCountMultipliers]},terrain:{...e.terrain},hourglass:{...e.hourglass},garbage:{...e.garbage}}}function zh(e){let{content:t,run:n}=e,r=Rh(t.baseRules),i=t.sets.find(t=>t.setNumber===e.setNumber);i&&(r.gravityRowsPerSecond=i.gravityRowsPerSecond,r.garbage.pointsPerGarbageRow=i.pointsPerGarbageRow),e.side!==`boss`&&(r.previewSlotCount+=n.upgrades.extraPreviewSlots,r.levelDuration+=n.upgrades.extraLevelTime);let a={run:n,isCascading:e.isCascading??!1};for(let t of Lh(e))t.adjustRules?.(r,a);return r}var Bh=new WeakMap;function Vh(e,t){let{run:n}=t;if(e.content!==t.content||e.run!==n||e.setNumber!==t.setNumber||e.bossId!==(t.bossId??null)||e.bossPhase!==(t.bossPhase??0)||e.side!==(t.side??`player`)||e.isCascading!==(t.isCascading??!1)||e.extraPreviewSlots!==n.upgrades.extraPreviewSlots||e.extraLevelTime!==n.upgrades.extraLevelTime||e.relicIds.length!==n.relics.length)return!1;for(let t=0;t<n.relics.length;t++)if(e.relicIds[t]!==n.relics[t]?.relicId)return!1;let r=t.activeEffects??[];if(e.effects.length!==r.length)return!1;for(let t=0;t<r.length;t++)if(e.effects[t]!==r[t])return!1;return!0}function Hh(e,t){let n=Bh.get(e);if(n&&Vh(n,t))return n;let{run:r}=t,i={rules:zh(t),modifiers:Lh(t),content:t.content,run:r,setNumber:t.setNumber,bossId:t.bossId??null,bossPhase:t.bossPhase??0,side:t.side??`player`,isCascading:t.isCascading??!1,relicIds:r.relics.map(e=>e.relicId),extraPreviewSlots:r.upgrades.extraPreviewSlots,extraLevelTime:r.upgrades.extraLevelTime,effects:[...t.activeEffects??[]]};return Bh.set(e,i),i}var Uh=12,Wh=4294967296;function Gh(e){let t=0x6a09e667,n=0xbb67ae85,r=0x3c6ef372,i=0xa54ff53a;for(let a=0;a<e.length;a++){let o=e.charCodeAt(a);t=n^Math.imul(t^o,597399067),n=r^Math.imul(n^o,0xab0e9789),r=i^Math.imul(r^o,951274213),i=t^Math.imul(i^o,0xa1e38b93)}return t=Math.imul(r^t>>>18,597399067),n=Math.imul(i^n>>>22,0xab0e9789),r=Math.imul(t^r>>>17,951274213),i=Math.imul(n^i>>>19,0xa1e38b93),t^=n^r^i,n^=t,r^=t,i^=t,[t>>>0,n>>>0,r>>>0,i>>>0]}function Kh(e){let t=(e[0]??0)|0,n=(e[1]??0)|0,r=(e[2]??0)|0,i=(e[3]??0)|0,a=(t+n|0)+i|0;return i=i+1|0,t=n^n>>>9,n=r+(r<<3)|0,r=r<<21|r>>>11,r=r+a|0,e[0]=t>>>0,e[1]=n>>>0,e[2]=r>>>0,e[3]=i>>>0,a>>>0}function qh(e){let t=Gh(e);for(let e=0;e<Uh;e++)Kh(t);return t}function Jh(e){return{draws:qh(`${e}:draws`),shop:qh(`${e}:shop`),bosses:qh(`${e}:bosses`),ai:qh(`${e}:ai`),effects:qh(`${e}:effects`)}}function Yh(e){if(e.length!==4)throw Error(`Random state must have 4 elements, got ${e.length}`);let t=()=>Kh(e)/Wh;return{next:t,integer(e,n){if(!(n>e))throw Error(`integer(${e}, ${n}): max must be above min`);return Math.floor(t()*(n-e))+e},pick(e){if(e.length===0)throw Error(`pick: items must not be empty`);return e[Math.floor(t()*e.length)]}}}function Xh(e){return Yh(qh(e))}function Zh(e,t){let n=e.randomStreams[t],r=Qh.get(n);return r||(r=Yh(n),Qh.set(n,r)),r}var Qh=new WeakMap;function $h(e){let t={kind:`terrain`,color:null,typings:[],cardId:null,drawId:null,placedAt:0};return e&&(t.terrain=e),t}function eg(e,t){return e?.kind===`terrain`&&e.terrain===t}function tg(e,t,n){let{layouts:r}=e;return r.length===0?null:r[Math.min(Math.max(0,(t-1)*2+(n-1)),r.length-1)]??null}function ng(e,t){return e.bottomGaps+t*e.gapsAddedPerRow}function rg(e,t){for(let n=e.length-1;n>0;n--){let r=t.integer(0,n+1),i=e[n];e[n]=e[r],e[r]=i}}function ig(e,t,n,r){let{width:i}=e,a=Math.min(n.rows,Hp(e)),o=Array.from({length:i},(e,t)=>t);rg(o,r);let s=[],c=[],l=Math.ceil(a/2);for(let n=0;n<a;n++){let r=new Set(o.slice(0,Math.min(i-1,ng(t,n))));for(let t=0;t<i;t++){let i={column:t,row:n};e.cells[H(e,t,n)]=r.has(t)?null:$h(null),r.has(t)||(n<l?c:s).push(i)}}rg(c,r);let u=c.splice(0,n.crystal),d=[...c,...s];rg(d,r);let f=[[`crystal`,u],[`ore`,d.splice(0,n.ore)],[`lava`,d.splice(0,n.lava)]];for(let[t,n]of f)for(let r of n)e.cells[H(e,r.column,r.row)]=$h(t);let p=[];for(let t=0;t<a;t++)for(let n=0;n<i;n++){let r=e.cells[H(e,n,t)];r&&p.push({...r,typings:[],column:n,row:t})}return p}function ag(e,t,n,r,i){let a=tg(t.terrain,r,i);return a?ig(e,t.terrain,a,Xh(`${n}:terrain:${r}:${i}`)):[]}function og(e){let t=[],n=Hp(e);for(let r=1;r<n;r++)for(let n=0;n<e.width;n++){let i=e.cells[H(e,n,r)];i&&i.kind!==`terrain`&&eg(e.cells[H(e,n,r-1)],`lava`)&&(t.push({...i,typings:[...i.typings],column:n,row:r}),e.cells[H(e,n,r)]=null)}return t}function sg(e){let t={ore:0,crystal:0,lava:0};for(let n of e)n.kind===`terrain`&&n.terrain&&(t[n.terrain]+=1);return t}function cg(){return{ore:0,money:0,crystal:0,lava:0,burned:0}}function lg(e){let{deck:t,random:n,queue:r,cardOverrides:i={},modifiers:a=[]}=e,o=n.pick(t),s=i[o.id],c={id:r.nextDrawId,cardId:o.id,shapeId:o.shapeId,color:s?.color??o.color,typings:[...o.typings,...s?.addedTypings??[]],temporaryTypings:[]};r.nextDrawId++;let l=[],u;for(let t of a){let n=t.hooks?.onDraw;if(n){if(!u){if(!e.getContext)throw Error(`rollDraw: a modifier has onDraw but no getContext was given`);u=e.getContext()}l.push(...n(c,u))}}return{draw:c,commands:l}}function ug(e){return e.previewSlotCount+1}function dg(e,t,n){let r=[];for(;e.upcomingDraws.length<t;){let t=n();e.upcomingDraws.push(t.draw),r.push(...t.commands)}return r}var fg=Object.freeze([]);function pg(e,t){let n=null,r=Hp(e);for(let i=1;i<r;i++)for(let r=0;r<e.width;r++){let a=e.cells[H(e,r,i)];if(!a||!t(a))continue;let o=i;for(;o>0&&e.cells[H(e,r,o-1)]==null;)o--;o!==i&&(e.cells[H(e,r,o)]=a,e.cells[H(e,r,i)]=null,n??=[],n.push({from:{column:r,row:i},to:{column:r,row:o}}))}return n??fg}var mg=`Forged`,hg=`golden`;function gg(e){let t=ja.multipliers;return t[Math.max(0,Math.min(e,t.length-1))]??1}function _g(e){return Math.max(0,e)*ja.moneyPerRow}function vg(e){return!e.typings.includes(`golden`)&&(e.typings.push(hg),e.temporaryTypings.push(hg),!0)}function yg(e,t){xg(e,(e.oreDrawsRemaining??0)+Math.max(0,t)),bg(e,0)}function bg(e,t){let n=e.oreDrawsRemaining??0;if(n<=0)return;let r=e.pieces.upcomingDraws;for(let e=Math.max(0,t);e<r.length&&n>0;e++){let t=r[e];t&&vg(t)&&--n}xg(e,n)}function xg(e,t){t>0?e.oreDrawsRemaining=t:delete e.oreDrawsRemaining}function Sg(e,t){let n=e.mult.rowCountMultipliers;return n[Math.max(0,Math.min(t,n.length-1))]??0}function Cg(e,t,n){n!==0&&e.push({label:t,amount:n})}function wg(e,t){let{perSquare:n,goldenBonus:r,glassMultiplier:i,colorMultiplier:a}=t.pts,o=0,s=0,c=0,l=0,u=0;for(let t of e.clearedSquares){let e=n*(t.color===null?1:a[t.color]),d=t.typings.includes(`golden`)?r:0;o+=e,t.typings.includes(`golden`)&&(s+=d,c+=1),t.typings.includes(`glass`)&&(l+=(e+d)*(i-1),u+=1)}let d=[],f=e.clearedSquares.length;return f>0&&d.push({label:`${f} ${f===1?`square`:`squares`}`,amount:o}),Cg(d,`Golden ×${c}`,s),Cg(d,`Glass ×${u}`,l),d}function Tg(e,t){let{monoColorRow:n,steelRow:r,comboStep:i,cascadeStep:a,crystalSquare:o}=t.mult,s=[],c=sg(e.clearedSquares).crystal;return Cg(s,`Mono-color row ×${e.monoColorRowCount}`,n*e.monoColorRowCount),Cg(s,`Steel row ×${e.steelRowCount}`,r*e.steelRowCount),Cg(s,`Crystal ×${c}`,o*c),Cg(s,`Combo ${e.comboStep}`,i*e.comboStep),Cg(s,`Cascade ${e.cascadeStep}`,a*e.cascadeStep),s}function Eg(e){let t=e.pts.reduce((e,t)=>e+t.amount,0),n=e.mult.reduce((e,t)=>e+t.amount,0);return Math.floor(t*(1+n)*e.rowCountMultiplier*(e.forgeMultiplier??1))}function Dg(e,t,n,r){let i={rowsCleared:e.rows.length,squaresCleared:e.clearedSquares.length,pts:wg(e,t),mult:Tg(e,t),rowCountMultiplier:Sg(t,e.rows.length),total:0},a=e.forgedRows?.length??0;a>0&&(i.forgeMultiplier=gg(a));let o=r?A_(n,`onScore`,i,e,r):[];return i.total=Eg(i),{breakdown:i,commands:o}}function Og(e,t){return e.typings.every(e=>t.typings[e]?.isClearable!==!1)}function kg(e,t){return e.typings.some(e=>t.typings[e]?.fallsIndependently===!0)}var Ag=new WeakMap;function jg(e){let t=Ag.get(e);return t||(t=t=>kg(t,e),Ag.set(e,t)),t}function Mg(e,t){return pg(e,jg(t))}function Ng(e,t,n){for(let r=0;r<e.width;r++){let i=e.cells[H(e,r,t)];if(!i||i.kind!==`block`||Og(i,n))return!1}return!0}function Pg(e,t){return Qp(e).filter(n=>{for(let r=0;r<e.width;r++){let i=e.cells[H(e,r,n)];if(i&&Og(i,t))return!0}return Ng(e,n,t)})}function Fg(e,t,n){let r=new Set(t.filter(t=>Ng(e,t,n)));em(e,t,(e,t)=>!r.has(t)&&!Og(e,n))}function Ig(e,t){let n=null;for(let r=0;r<e.width;r++){let i=e.cells[H(e,r,t)];if(!i||i.kind!==`block`||i.color===null)return!1;if(n===null)n=i.color;else if(i.color!==n)return!1}return!0}function Lg(e,t,n,r){let i=[],a=[],o=0,s=0;for(let r of t){let t=Ng(e,r,n);t&&a.push(r);let c=!1;for(let a=0;a<e.width;a++){let o=e.cells[H(e,a,r)];if(!o)continue;let s=Og(o,n);(s||t)&&i.push({...o,typings:[...o.typings],column:a,row:r}),s||(c=!0)}c&&o++,Ig(e,r)&&s++}let c={rows:[...t],clearedSquares:i,steelRowCount:o,monoColorRowCount:s,...r};return a.length>0&&(c.forgedRows=a),c}function Rg(e,t){let n=e.clearedSquares.filter(e=>e.typings.includes(`hourglass`)).length;return n===0?[]:[{type:`addTime`,amount:n*t.hourglass.timePerSquare,source:`Hourglass`}]}function zg(e,t,n){let{target:r,rules:i,modifiers:a,content:o}=e,s=r.field,c=Lg(s.board,t,o,n),l=q_(r,i,o),{breakdown:u,commands:d}=Dg(c,i,a,l),f=z_(r,d);s.totalScore+=u.total,s.bestClear=Math.max(s.bestClear,u.total);let p=Hg(r,c,u,f),m=Bg(r,c,i,f);Fg(s.board,t,o),f.push(...z_(r,Rg(c,i))),f.push(...z_(r,A_(a,`onCleared`,c,u,l)));let h=[...Mg(s.board,o)],g=Vg(r,o,h);return{event:c,breakdown:u,popups:f,heavyMoves:h,forge:p,terrain:m||g.length>0?{...m??{ore:0,crystal:0,lava:0,money:0,squares:[]},burned:g}:null}}function Bg(e,t,n,r){let i=t.clearedSquares.filter(e=>e.kind===`terrain`&&e.terrain!==void 0);if(i.length===0)return null;let a=sg(i),o=a.ore*n.terrain.oreMoneyPerSquare;o>0&&r.push(...z_(e,[{type:`addMoney`,amount:o,source:`Ore`}]));let s=e.stage.kind===`scoreLevel`?e.stage.terrainLoot:void 0;return s&&(s.ore+=a.ore,s.crystal+=a.crystal,s.lava+=a.lava,s.money+=o),{...a,money:o,squares:i}}function Vg(e,t,n){let r=e.field.board,i=[];for(let e=og(r);e.length>0;e=og(r))i.push(...e),n.push(...Mg(r,t));let a=e.stage.kind===`scoreLevel`?e.stage.terrainLoot:void 0;return a&&(a.burned+=i.length),i}function Hg(e,t,n,r){let i=t.forgedRows??[];if(i.length===0)return null;let a=_g(i.length);a>0&&r.push(...z_(e,[{type:`addMoney`,amount:a,source:mg}]));let o=ja.oreDraws;return o>0&&yg(e.field,o),{rows:[...i],multiplier:n.forgeMultiplier??1,money:a,oreDraws:o}}function Ug(e){let{target:t,content:n,causingDrawId:r}=e,i=t.field,a=Pg(i.board,n);if(a.length===0)return i.comboStep=0,[];let o=zg(e,a,{cause:`placement`,comboStep:i.comboStep,cascadeStep:0,causingDrawId:r});return i.comboStep+=1,i.resolution={phase:`clearing`,delayRemaining:e.rules.clearDelay},[o]}function Wg(e){let{target:t,content:n}=e,r=t.field,i={cascadeStarted:!1,startPopups:[],clear:null,cascadeEnded:null,endPopups:[]},a=Pg(r.board,n);if(a.length===0){if(r.cascade.isActive){let a=r.cascade.step;r.cascade={isActive:!1,step:0};let{rules:o,modifiers:s}=e.getRules();i.endPopups=z_(t,A_(s,`onCascadeEnd`,q_(t,o,n))),i.cascadeEnded={steps:a}}return r.resolution={phase:`none`,delayRemaining:0},i}if(!r.cascade.isActive){r.cascade={isActive:!0,step:0};let{rules:a,modifiers:o}=e.getRules();i.startPopups=z_(t,A_(o,`onCascadeStart`,q_(t,a,n))),i.cascadeStarted=!0}r.cascade.step+=1;let{rules:o,modifiers:s}=e.getRules();return i.clear=zg({target:t,rules:o,modifiers:s,content:n,causingDrawId:null},a,{cause:`cascade`,comboStep:Math.max(0,r.comboStep-1),cascadeStep:r.cascade.step,causingDrawId:null}),r.resolution={phase:`cascading`,delayRemaining:o.cascadeStepDelay},i}function Gg(...e){return Object.freeze(e.map(([e,t])=>Object.freeze({column:e,row:t})))}var Kg=Gg([0,0]),qg=Object.freeze({"0>1":Gg([0,0],[-1,0],[-1,1],[0,-2],[-1,-2]),"1>0":Gg([0,0],[1,0],[1,-1],[0,2],[1,2]),"1>2":Gg([0,0],[1,0],[1,-1],[0,2],[1,2]),"2>1":Gg([0,0],[-1,0],[-1,1],[0,-2],[-1,-2]),"2>3":Gg([0,0],[1,0],[1,1],[0,-2],[1,-2]),"3>2":Gg([0,0],[-1,0],[-1,-1],[0,2],[-1,2]),"3>0":Gg([0,0],[-1,0],[-1,-1],[0,2],[-1,2]),"0>3":Gg([0,0],[1,0],[1,1],[0,-2],[1,-2])}),Jg=Object.freeze({"0>1":Gg([0,0],[-2,0],[1,0],[-2,-1],[1,2]),"1>0":Gg([0,0],[2,0],[-1,0],[2,1],[-1,-2]),"1>2":Gg([0,0],[-1,0],[2,0],[-1,2],[2,-1]),"2>1":Gg([0,0],[1,0],[-2,0],[1,-2],[-2,1]),"2>3":Gg([0,0],[2,0],[-1,0],[2,1],[-1,-2]),"3>2":Gg([0,0],[-2,0],[1,0],[-2,-1],[1,2]),"3>0":Gg([0,0],[1,0],[-2,0],[1,-2],[-2,1]),"0>3":Gg([0,0],[-1,0],[2,0],[-1,2],[2,-1])}),Yg=Gg([0,0],[-1,0],[1,0],[0,1],[-2,0],[2,0]);function Xg(e,t,n){switch(e){case`generic`:return Yg;case`none`:return Kg;case`srsJLSTZ`:return qg[`${t}>${n}`]??Kg;case`srsI`:return Jg[`${t}>${n}`]??Kg;default:throw Error(`Unknown kick table: ${e}`)}}var Zg=1e9,Qg=1e3,$g=`generic`;function e_(e,t){let n=e.shapes[t];if(!n)throw Error(`Unknown shape: ${t}`);return n}function t_(e,t){return Jp(e_(t,e.card.shapeId),e.rotation,e.position)}function n_(e,t){let n=t.rotationStates[0]??t.squares,r=1/0,i=-1/0,a=1/0;for(let e of n)r=Math.min(r,e.column),i=Math.max(i,e.column),a=Math.min(a,e.row);let o=i-r+1;return{column:Math.floor((e.width-o)/2)-r,row:e.height-a}}function r_(e,t,n){return{card:e,position:t,rotation:0,fallProgress:0,lockDelayRemaining:n.lockDelay,swapsUsed:0,lockResetsUsed:0}}function i_(e,t,n,r,i){let a=e_(r,t.shapeId),o=n_(e.board,a);return Yp(e.board,Jp(a,0,o),i)?(e.pieces.active=null,e.hasToppedOut=!0,!1):(e.pieces.active=r_(t,o,n),!0)}function a_(e,t,n,r,i,a){return!Xp(e.board,e_(i,t.card.shapeId),n,r.column,r.row,a)}function o_(e,t,n){let r=e.pieces.active;return r?Xp(e.board,e_(t,r.card.shapeId),r.rotation,r.position.column,r.position.row-1,n):!1}function s_(e,t,n){!t||e.lockResetsUsed>=n.maxLockResets||(e.lockDelayRemaining=n.lockDelay,e.lockResetsUsed++)}function c_(e,t,n,r,i){let a=e.pieces.active;if(!a)return!1;let o={column:a.position.column+t,row:a.position.row};if(!a_(e,a,a.rotation,o,r,i))return!1;let s=o_(e,r,i);return a.position=o,s_(a,s,n),!0}function l_(e,t,n,r,i){let a=e.pieces.active;if(!a)return!1;let o=e_(r,a.card.shapeId),s=a.rotation,c=(s+t+4)%4,l=o_(e,r,i);for(let t of Xg(o.kickTableId,s,c)){let o={column:a.position.column+t.column,row:a.position.row+t.row};if(a_(e,a,c,o,r,i))return a.rotation=c,a.position=o,s_(a,l,n),!0}return!1}var u_=Object.freeze({rowsDropped:0,isLockDue:!1}),d_=Object.freeze({rowsDropped:0,isLockDue:!0});function f_(e,t,n,r,i){let a=e.pieces.active;if(!a)return u_;let o=e.isSoftDropping?t.softDropFactor:1,s=a.fallProgress+t.gravityRowsPerSecond*o*r/Qg;a.fallProgress=Math.round(s*Zg)/Zg;let c=0;for(;a.fallProgress>=1&&!o_(e,n,i);)a.position={column:a.position.column,row:a.position.row-1},--a.fallProgress,a.lockDelayRemaining=t.lockDelay,c++;return o_(e,n,i)&&(a.fallProgress=0,c===0&&(a.lockDelayRemaining=Math.max(0,a.lockDelayRemaining-r))),c===0?a.lockDelayRemaining<=0?d_:u_:{rowsDropped:c,isLockDue:a.lockDelayRemaining<=0}}function p_(e,t,n,r){let i=e.pieces.active;if(!i||!t.isHardDropEnabled)return null;let a=0;for(;!o_(e,n,r);)i.position.row--,a++;if(a>0){let e={column:i.position.column,row:i.position.row};i.position.row+=a,i.position=e}return i.fallProgress=0,a}function m_(e,t,n,r=!1){let i=e.pieces.active;if(!i)return null;let a=t_(i,t);return Zp(e.board,a,{kind:`block`,color:i.card.color,typings:i.card.typings,cardId:i.card.cardId,drawId:i.card.id,placedAt:n}),e.pieces.active=null,{card:i.card,wasHardDropped:r,squares:a}}function h_(e,t,n,r,i,a){let o={swapped:!1,usedNextDraw:!1},s=e.pieces.active;if(!s||!n.isSwapEnabled||s.swapsUsed>=n.swapsPerPiece||t<0||t>=e.pieces.swapSlots.length)return o;let c=e.pieces.swapSlots[t]??null,l=c??a;if(!l)return o;let u={...r_(l,s.position,n),swapsUsed:s.swapsUsed+1,lockResetsUsed:s.lockResetsUsed},d=e_(r,l.shapeId),f=(n.swapRestartsFromTop?[n_(e.board,d)]:Xg($g,0,0).map(e=>({column:s.position.column+e.column,row:s.position.row+e.row}))).find(t=>a_(e,u,0,t,r,i));return f?(u.position={column:f.column,row:f.row},e.pieces.swapSlots[t]=s.card,e.pieces.active=u,{swapped:!0,usedNextDraw:c===null}):o}var g_=16;function __(e,t,n){let r=n.garbage.pointsPerGarbageRow;if(e.attackMeterPoints+=Math.max(0,t),r<=0)return 0;let i=Math.floor(e.attackMeterPoints/r);return e.attackMeterPoints-=i*r,i}function v_(e,t){let n=t*g_;for(let t of[...e.player.garbageQueue,...e.boss.garbageQueue])t.id>=n&&(n=t.id+1);return n}function y_(e,t,n,r,i,a,o=null){if(n<1)return null;let s={id:v_(e,r),rowCount:n,gapColumn:o,landsAt:r+i.garbage.landingDelay,source:a};return t.garbageQueue.push(s),s}function b_(e,t){let n=[],r=t;for(let t of e.garbageQueue){if(r<=0)break;let e=Math.min(r,t.rowCount);t.rowCount-=e,r-=e,n.push({attackId:t.id,rows:e,isEmptied:t.rowCount===0})}return e.garbageQueue=e.garbageQueue.filter(e=>e.rowCount>0),n}function x_(e,t,n){let r=t*n.hourglass.garbageDelayPerSquare;if(r<=0||e.garbageQueue.length===0)return 0;for(let t of e.garbageQueue)t.landsAt+=r;return r}function S_(e){return e.filter(e=>e.typings.includes(`hourglass`)).length}function C_(e){return{kind:`garbage`,color:null,typings:[],cardId:null,drawId:null,placedAt:e}}function w_(e,t,n){let{width:r,cells:i}=e,a=(Hp(e)-1)*r;for(let e=a;e<a+r;e++)if(i[e])return!1;i.copyWithin(r,0,a);for(let e=0;e<r;e++)i[e]=e===t?null:C_(n);return!0}function T_(e,t,n){let r=e.pieces.active;if(!r)return!0;let i=Hp(e.board);for(let a=0;a<i;a++){let i={column:r.position.column,row:r.position.row+a};if(!Yp(e.board,t_({...r,position:i},t),n))return r.position=i,!0}return!1}var E_=Object.freeze({rows:0,toppedOut:!1});function D_(e,t){let n=e.garbageQueue;for(let e=0;e<n.length;e++)if(n[e].landsAt<=t)return!0;return!1}function O_(e,t,n,r){if(!D_(e,t))return E_;let i={rows:0,toppedOut:!1},a=e.garbageQueue.filter(e=>e.landsAt<=t);e.garbageQueue=e.garbageQueue.filter(e=>e.landsAt>t);for(let r of a){for(let a=0;a<r.rowCount;a++){let a=r.gapColumn??n.integer(0,e.board.width);if(!w_(e.board,a,t)){i.toppedOut=!0;break}i.rows++}if(i.toppedOut)break}return!i.toppedOut&&!T_(e,r,t)&&(i.toppedOut=!0),i.toppedOut&&(e.hasToppedOut=!0,e.pieces.active=null),i}var k_=1e3;function A_(e,t,...n){let r=[];for(let i of e){let e=i.hooks?.[t];e&&r.push(...e(...n))}return r}function j_(e,t,n){return`${e<0?`-`:`+`}${t}${Math.abs(e)}${n}`}function M_(e,t,n){let r=e.field.pieces.active;if(!r||(r.card.color=t,n===`draw`))return;let i=r.card.cardId;if(n===`stage`)(e.stage.cardOverrides[i]??={}).color=t;else{let n=e.run.deck.find(e=>e.id===i);n&&(n.color=t);let r=e.stage.cardOverrides[i];r?.color!==void 0&&(r.color=t)}let{upcomingDraws:a,swapSlots:o}=e.field.pieces;for(let e of[...a,...o])e&&e.cardId===i&&(e.color=t)}function N_(e,t,n){let r=e.field,i=r.pieces.active;if(!i)return[];let{content:a,rules:o,modifiers:s}=n,{draw:c,commands:l}=lg({deck:e.run.deck,random:Zh(e.run,`draws`),queue:r.pieces,cardOverrides:e.stage.cardOverrides,modifiers:s,getContext:()=>q_(e,o,a)}),u=e_(a,c.shapeId),d=t?n_(r.board,u):{...i.position};return Yp(r.board,Jp(u,0,d),e.now)||(r.pieces.active=r_(c,d,o)),z_(e,l,n)}function P_(e,t,n,r){let i=e.field;if(t<0||t>=Hp(i.board))return;let{content:a,rules:o,modifiers:s}=r;if(n){let n=zg({target:e,rules:o,modifiers:s,content:a,causingDrawId:null},[t],{cause:`sweep`,comboStep:0,cascadeStep:0,causingDrawId:null});r.clears.push(n)}else Fg(i.board,[t],a),Mg(i.board,a);i.resolution={phase:`clearing`,delayRemaining:o.clearDelay}}function F_(e,t,n){if(e.stage.kind!==`bossFight`||!e.opponent)return null;let r=y_(e.stage,e.opponent,t,e.now,n.rules,`specialAttack`);return r&&n.attacks?.push({type:`garbageQueued`,attack:r}),r}function I_(e,t){let n=new Set;for(let r of Object.values(t.shapes))for(let t of Jp(r,0,n_(e.board,r)))n.add(t.column);return n}function L_(e,t,n){let r=e.opponent;if(!r)return null;let i=r.board,a=I_(r,n.content),o=r.pieces.active;if(o)for(let e of t_(o,n.content))a.add(e.column);let s=[];for(let t=1;t<i.width-1;t++)!a.has(t)&&!Kp(i,t,e.now)&&s.push(t);if(s.length===0)return null;let c={column:Zh(e.run,`bosses`).pick(s),until:e.now+t};return i.lockedColumns=i.lockedColumns.filter(t=>e.now<t.until),i.lockedColumns.push(c),n.attacks?.push({type:`columnLocked`,lock:c}),c}function R_(e,t){if(!e)throw Error(`Effect command '${t}' needs a CommandEnvironment`);return e}function z_(e,t,n){let r=[];for(let i of t)switch(i.type){case`addTime`:if(e.stage.kind!==`scoreLevel`)break;e.stage.timeRemaining+=i.amount,r.push({source:i.source,text:j_(i.amount/k_,``,`s`)});break;case`addMoney`:e.run.money=Math.max(0,e.run.money+i.amount),r.push({source:i.source,text:j_(i.amount,`$`,``)});break;case`addCard`:{let t=`card-${e.run.nextCardNumber}`;e.run.nextCardNumber+=1,e.run.deck.push({...i.card,typings:[...i.card.typings],id:t}),r.push({source:i.source,text:`+1 card`});break}case`addCardTyping`:if(i.lasts===`run`){let t=e.run.deck.find(e=>e.id===i.cardId);if(!t)break;t.typings.includes(i.typing)||t.typings.push(i.typing)}else{let t=e.stage.cardOverrides[i.cardId]??={},n=t.addedTypings??=[];n.includes(i.typing)||n.push(i.typing)}r.push({source:i.source,text:`+${i.typing}`});break;case`startEffect`:{let t={...i.effect,id:e.field.nextEffectId};e.field.nextEffectId+=1,e.field.activeEffects.push(t),r.push({source:t.source,text:t.source});break}case`recolorActiveCard`:M_(e,i.color,i.lasts);break;case`replaceActivePiece`:r.push(...N_(e,i.restartFromTop,R_(n,i.type)));break;case`clearRow`:P_(e,i.row,i.scores,R_(n,i.type));break;case`sendGarbage`:{let t=F_(e,i.rowCount,R_(n,i.type));t&&r.push({source:i.source,text:`+${t.rowCount} garbage`});break}case`lockRandomColumn`:L_(e,i.duration,R_(n,i.type));break;case`removeSquare`:case`convertRandomSquares`:case`shiftBoard`:throw Error(`Effect command '${i.type}' is not in the slice`)}return r}var B_=Object.freeze([]);function V_(e,t,n){for(let r=0;r<e.length;r++)if(H_(e[r],t,n))return!0;return!1}function H_(e,t,n){let r=e.endsWhen;return`at`in r?r.at<=t:n!==void 0&&r.event===n}function U_(e,t,n){if(!V_(e.activeEffects,t,n))return B_;let r=[],i=[];for(let a of e.activeEffects)(H_(a,t,n)?r:i).push(a);return e.activeEffects=i,r}var W_=4;function G_(e,t,n){if(n<=0)return U_(e,t);let r=U_(e,t,`clear`);return n<W_?r:[...r,...U_(e,t,`fourRowClear`)]}function K_(e){return{board:Vp(),pieces:{active:null,swapSlots:Array(e.swapSlotCount).fill(null),upcomingDraws:[],nextDrawId:0},comboStep:0,cascade:{isActive:!1,step:0},activeEffects:[],nextEffectId:0,hasToppedOut:!1,isSoftDropping:!1,resolution:{phase:`none`,delayRemaining:0},totalScore:0,bestClear:0,attackMeterPoints:0,garbageQueue:[]}}function q_(e,t,n){return{run:e.run,stage:e.stage,owner:e.field,rules:t,random:Zh(e.run,`effects`),content:n}}function J_(e){return e.stage.kind===`bossFight`&&e.field===e.stage.boss}function Y_(e,t,n){let r=n.pick(t),i=n.pick(L),a={id:e.nextDrawId,cardId:`boss:${r}`,shapeId:r,color:i,typings:[],temporaryTypings:[]};return e.nextDrawId++,a}function X_(e,t,n){let r=e.stage,i=r.kind===`bossFight`?n.bosses[r.bossId]:void 0;if(!i)throw Error(`refillBossDraws: not a boss fight with a known boss`);let a=Zh(e.run,`bosses`),o=e.field.pieces,s=o.upcomingDraws.length;dg(o,ug(t),()=>({draw:Y_(o,i.pieceShapeIds,a),commands:[]})),bg(e.field,s)}var Z_=Object.freeze([]);function Q_(e,t,n,r){if(e.field.pieces.upcomingDraws.length>=ug(t))return Z_;if(J_(e))return X_(e,t,n),[];let i=Zh(e.run,`draws`),a=e.field.pieces,o=a.upcomingDraws.length,s=dg(a,ug(t),()=>lg({deck:e.run.deck,random:i,queue:a,cardOverrides:e.stage.cardOverrides,modifiers:r,getContext:()=>q_(e,t,n)}));return bg(e.field,o),z_(e,s)}function $_(e,t,n,r){let i=e.field.pieces.swapSlots,a=Math.max(0,t.swapSlotCount);for(i.length>a&&(i.length=a);i.length<a;)i.push(null);return Q_(e,t,n,r)}function e1(e,t,n,r){let i=Q_(e,t,n,r),a=e.field.pieces.upcomingDraws.shift();if(!a)return{drawId:null,spawned:!1,popups:[...i]};let o=Q_(e,t,n,r),s=[...i,...o],c=i_(e.field,a,t,n,e.now);return{drawId:a.id,spawned:c,popups:s}}function t1(e,t,n){let r=t.sets[e.setNumber-1];if(!r)throw Error(`createScoreLevel: no set ${e.setNumber}`);let i=zh({content:t,run:e,setNumber:e.setNumber}),[a,o]=r.scoreTargets,s={kind:`scoreLevel`,levelInSet:n,target:n===1?a:o,score:0,elapsed:0,timeRemaining:i.levelDuration,player:K_(i),clearLog:[],cardOverrides:{}};e.hasTerrain===!0&&ag(s.player.board,t,e.seed,e.setNumber,n).length>0&&(s.terrainLoot=cg());let c={run:e,stage:s,field:s.player,now:0};z_(c,A_(Lh({content:t,run:e,setNumber:e.setNumber}),`onStageStart`,q_(c,i,t)));let l={content:t,run:e,setNumber:e.setNumber,activeEffects:s.player.activeEffects},u=zh(l),d=Lh(l);return $_(c,u,t,d),e1(c,u,t,d),s}function n1(e,t,n,r){let i=r===`player`?n.player:n.boss;return{content:t,run:e,setNumber:e.setNumber,bossId:n.bossId,bossPhase:n.boss.phase,activeEffects:i.activeEffects,isCascading:i.cascade.isActive,side:r}}function r1(e,t){let n=e.revealedBossId,r=n?t.bosses[n]:void 0;if(!n||!r)throw Error(`createBossFight: unknown boss ${String(n)}`);let i=r.specialAttack.trigger,a={...K_(zh({content:t,run:e,setNumber:e.setNumber,side:`boss`})),ai:{plannedPlacement:null,thinkTimeRemaining:r.aiProfile.thinkTime},specialAttackCooldown:i.kind===`cooldown`?i.interval:0,clearsSinceSpecialAttack:0,phase:0},o={kind:`bossFight`,bossId:n,elapsed:0,player:K_(zh({content:t,run:e,setNumber:e.setNumber,bossId:n})),boss:a,cardOverrides:{}},s={run:e,stage:o,field:o.player,opponent:o.boss,now:0},c={run:e,stage:o,field:o.boss,opponent:o.player,now:0},l=n1(e,t,o,`player`),u=q_(s,zh(l),t);z_(s,A_(Lh(l),`onStageStart`,u));for(let[n,r]of[[s,`player`],[c,`boss`]]){let i=n1(e,t,o,r),a=zh(i),s=Lh(i);$_(n,a,t,s),e1(n,a,t,s)}return o}var i1=class{stage=null;elapsed=-1;rules=null;lookup(e,t){return e===this.stage&&t===this.elapsed?this.rules:null}store(e,t,n){return this.stage=e,this.elapsed=t,this.rules=n,n}},a1=Ia.width*8,o1=Ia.height*8,K=(216-a1)/2,s1=(216-a1)/2,c1={top:0,right:0,bottom:0,left:0};function l1(e,t,n=1,r=c1,i=0){let a=n>0?n:1,o=e-r.left-r.right,s=t-r.top-r.bottom-i,c=Math.min(o/216,s/384),l=Math.max(1,Math.floor(c*a))/a;return{scale:l,offsetX:Math.floor(r.left+(o-216*l)/2),offsetY:Math.floor(r.top+(s-384*l)/2)}}var q=Ia.width*8,u1=Ia.height*8,d1=(216-2*q)/2,f1=d1+q,p1=66+u1,m1={x:5,y:6,size:32},h1=m1.x+m1.size+6,g1={x:h1+10,y:34,width:216-h1-14,height:5},_1=2,v1=p1+2,y1={width:32,height:20},b1=2,x1=2,S1=v1+3+2,C1=S1+7,w1=C1+y1.height;function T1(e){return e===`player`?d1:f1}function E1(e){return e===`player`?d1-_1-7:f1+q+_1}function D1(e){for(let t=e.cells.length-1;t>=0;t--)if(e.cells[t])return Math.floor(t/e.width)+1;return 0}function O1(e,t){return e*3<t?`calm`:e*3<t*2?`strained`:`cracking`}function k1(e,t,n){if(n<=0)return 1;let r=e.landsAt-t;return Math.min(1,Math.max(0,1-r/n))}function A1(e,t,n,r,i,a=[]){let o=0,s=0;for(let c=0;c<e.length;c++){let l=e[c],u=i-s;if(u<=1)break;let d=l.rowCount*8,f=Math.min(d,u)-1;s+=f+1;let p=a[o]??{attackId:0,y:0,height:0,rows:0,fill:0};p.attackId=l.id,p.y=r-s,p.height=f,p.rows=l.rowCount,p.fill=k1(l,t,n),a[o++]=p}return a.length=o,a}function j1(e){return e.reduce((e,t)=>e+t.rowCount,0)}function M1(e,t){return t<=0?0:Math.min(1,Math.max(0,e/t))}function N1(e,t,n){return e.kind===`cooldown`?e.interval<=0?1:Math.min(1,Math.max(0,1-t/e.interval)):e.clearCount<=0?1:Math.min(1,Math.max(0,n/e.clearCount))}function P1(e,t){return Math.max(0,Math.ceil((e.until-t)/1e3))}function F1(e,t){let n=y1.width+b1,r=Math.max(0,Math.min(2,e)),i=Math.max(0,Math.min(3,t)),a=Array.from({length:r},(e,t)=>x1+t*n),o=216-x1-i*n+b1;return{swapX:a,previewX:Array.from({length:i},(e,t)=>o+t*n)}}var I1=6,L1={warden:`No swap slot`,clockmaker:`Gravity ×2 each 37s; 4-row resets`},R1={amplitude:1,durationMs:160},z1={amplitude:2,durationMs:300},B1={amplitude:4,durationMs:650},V1={amplitude:1,durationMs:200},H1=[null,null,{amplitude:1,durationMs:180},{amplitude:2,durationMs:260},{amplitude:3,durationMs:380}],U1=.2,W1=40;function G1(e){return e>=4?z1:e>=2?R1:null}function K1(e){return H1[Math.min(Math.max(0,e),H1.length-1)]??null}function q1(e,t,n){if(e<0||e>=t.durationMs||t.amplitude<=0)return 0;let r=1-e/t.durationMs;return r<U1?0:(Math.floor((e+W1/2*n)/W1)%2==0?1:-1)*Math.ceil(t.amplitude*r)}var J1=class{spec=null;age=0;x=0;y=0;start(e){let t=this.spec;t&&t.amplitude>e.amplitude&&this.age<t.durationMs||(this.spec=e,this.age=0)}stop(){this.spec=null,this.x=0,this.y=0}update(e){let t=this.spec;t&&(this.age+=e,this.x=q1(this.age,t,0),this.y=q1(this.age,t,1),this.age>=t.durationMs&&this.stop())}},Y1=class{a=[];b=[];formats=[];labels=[];get(e,t,n,r){let i=this.labels[e];if(i!==void 0&&this.a[e]===t&&this.b[e]===n&&this.formats[e]===r)return i;let a=r(t,n);return this.a[e]=t,this.b[e]=n,this.formats[e]=r,this.labels[e]=a,a}};function X1(e){return e.toLocaleString(`en-US`)}function Z1(e){let t=Math.ceil(Math.max(0,e)/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}var Q1=650,$1=600,e0=350,t0=250,n0=1600,r0=300,i0=300,a0=.75,o0=160,s0=18,c0=10,l0=8,u0=10,d0={stage:0,money:1,gravity:2,garbagePlayer:3,garbageBoss:4,score:5,lock:10},f0=[`player`,`boss`],p0={player:{x:T1(`player`),y:66,height:u1/8,spawnRows:3},boss:{x:T1(`boss`),y:66,height:u1/8,spawnRows:3}},m0={column:0,row:0},h0={calm:z.frameLight,strained:z.amber,cracking:z.warn};function g0(e){let t=1;for(let n of e.activeEffects){let e=n.params.factor;n.effectId===`gravityMultiplier`&&typeof e==`number`&&(t*=e)}return t}function _0(e){return e===`player`?`boss`:`player`}function v0(e){return`SET ${e} · BOSS`}function y0(e){return`$${e}`}function b0(e){return String(e)}function x0(e){return`GRAVITY ×${e}`}function S0(e){return`${X1(e)} pts`}var C0=class{feedback;forge;background;layer;container=new mr;flies=Array.from({length:c0},()=>({isLive:!1,text:``,color:0,fromX:0,fromY:0,toX:0,toY:0,age:0,life:1}));garbageBars={player:[],boss:[]};rowFlashes=Array.from({length:l0},()=>({isLive:!1,side:`player`,rows:[],age:0}));landFlash={player:0,boss:0};bannerAge=null;bannerText=``;hitAge=null;clockMs=0;playerRules=new i1;bossRules=new i1;labels=new Y1;specialLines=new Map;twistLines=new Map;constructor(e,t,n){this.feedback=t,this.forge=n,this.background=new Hm(e),this.layer=new Hm(e),this.container.addChild(this.background.container,this.layer.container),this.drawBackground()}reset(){for(let e of this.flies)e.isLive=!1;for(let e of this.rowFlashes)e.isLive=!1;this.landFlash.player=0,this.landFlash.boss=0,this.bannerAge=null,this.hitAge=null}handleEvents(e,t){for(let n of e)switch(n.type){case`garbageQueued`:{let e=_0(n.side),t=`+${n.rows} row${n.rows===1?``:`s`}`,r=n.side===`boss`?z.good:z.warn;this.addFly(t,r,T1(e)+q/2,126,this.effectX(n.side),p1-24,Q1),n.side===`boss`&&this.hitPortrait();break}case`garbageCancelled`:{let e=this.effectX(n.side);this.addFly(`-${n.rows}`,z.cyan,e,p1-30,e,p1-50,$1);break}case`garbageLanded`:{this.landFlash[n.side]=e0;let e=p1-n.rows*8;this.feedback.burst(T1(n.side),e-2,q,4,10+n.rows*4,[ts.light,ts.base,z.white],70),n.side===`player`?this.feedback.jolt(V1):this.hitPortrait();break}case`rowsCleared`:{let e=n.side;if(!e)break;this.addRowFlash(e,n.event.rows),this.sparkRows(e,n.event.rows,n.event.clearedSquares,n.event.cascadeStep>0),e===`player`&&this.feedback.jolt(G1(n.event.rows.length));break}case`specialAttack`:{let e=t.bosses[n.bossId]?.name??n.bossId;this.bannerText=`${e.toUpperCase()}\n${n.description}`,this.bannerAge=0,this.feedback.jolt(R1);break}case`bossDefeated`:this.feedback.burst(T1(`boss`),66,q,u1,80,ls,160)}}render(e,t,n,r,i){let a=e.currentStage;if(a.kind!==`bossFight`)return;this.clockMs+=i;let o=this.layer;o.begin();let s=this.playerRules.lookup(a,a.elapsed)??this.playerRules.store(a,a.elapsed,Hh(a.player,n1(e,t,a,`player`)).rules),c=this.bossRules.lookup(a,a.elapsed)??this.bossRules.store(a,a.elapsed,Hh(a.boss,n1(e,t,a,`boss`)).rules),l=t.bosses[a.bossId];this.drawField(`player`,a.player,s,t,a,n,s.isGhostPieceShown||r),this.drawField(`boss`,a.boss,c,t,a,n,!1),this.drawRowFlashes(a,i),this.drawHeader(e,a,l,i),this.drawStrip(a.player,s,t);let u=g0(a.player);if(u>1){let e=this.labels.get(d0.gravity,u,0,x0);o.text(e,T1(`player`)+q-1,44,`small`,z.warn,1,1,W.Shadow)}this.drawFlies(i),this.drawBanner(i),o.end()}drawBackground(){let e=this.background;e.begin(),Eh(e,1,1,214,40),e.nine(`panelDark`,1,1,214,40);let t=q*2;e.rect(d1,42,t,24,z.spawn,.7),e.outline(d1-2,64,t+4,u1+4,z.ink),e.outline(d1-1,65,t+2,u1+2,z.metal),e.rect(d1-1,65,t+2,1,z.metalLight);for(let t of f0){let n=T1(t);e.rect(n,66,q,u1,t===`boss`?1183004:z.well);for(let t=1;t<q/8;t++)e.rect(n+t*8,66,1,u1,z.grid);for(let t=1;t<u1/8;t++)e.rect(n,66+t*8,q,1,z.grid);e.nine(`track`,E1(t)-1,65,9,u1+2),e.nine(`track`,n-1,v1-1,q+2,5)}e.rect(T1(`boss`)-1,66,2,u1,z.ink),e.rect(T1(`boss`),66,1,u1,z.metalDark),e.text(`YOU`,T1(`player`)+2,44,`small`,z.mist,0,1,W.Shadow),e.text(`BOSS`,T1(`boss`)+q-2,44,`small`,z.magenta,1,1,W.Shadow),e.nine(`track`,g1.x-1,g1.y-1,g1.width+2,g1.height+2),e.draw(e.atlas.frame(Rm(`misc`,`star`)),h1,g1.y-2),e.end()}effectX(e){return e===`player`?T1(e)+s0:T1(e)+q-s0}drawField(e,t,n,r,i,a,o){let s=this.layer,c=p0[e],l=c.x,u=e===`player`?this.forge.frozenField:null;lh(s,u??t,c,this.clockMs),u?this.forge.drawGlow(s,c,t.board.width,8):this.drawClearFlash(e,t,n),o&&yh(s,t,r,c,i.elapsed),bh(s,t,r,n,g0(t),c,i.elapsed,a,this.clockMs),this.drawLocks(l,t,i.elapsed),this.drawGarbage(e,t,n,i.elapsed);let d=M1(t.attackMeterPoints,n.garbage.pointsPerGarbageRow);if(d>0){let t=e===`player`?z.good:z.magenta,n=Math.max(1,Math.floor(q*d));s.rect(l,v1,n,3,t),s.rect(l,v1,n,1,U,.35)}let f=this.landFlash[e];f>0&&s.rect(l,66,q,u1,z.warn,f/e0*.4),t.hasToppedOut&&s.rect(l,66,q,u1,z.ink,.55)}drawClearFlash(e,t,n){let{phase:r,delayRemaining:i}=t.resolution,a=th(r,i,r===`cascading`?n.cascadeStepDelay:n.clearDelay);if(a<=0)return;let o=t.board,s=p0[e];for(let e=0;e<o.height;e++){let t=!0;m0.row=e;for(let e=0;e<o.width&&t;e++)m0.column=e,Wp(o,m0)||(t=!1);t&&this.layer.rect(s.x,G(s,e),q,8,U,a*.85)}}drawLocks(e,t,n){let r=this.layer.atlas.frame(`hatch`);for(let i=0;i<t.board.lockedColumns.length;i++){let a=t.board.lockedColumns[i];if(P1(a,n)<=0)continue;let o=e+a.column*8;this.layer.rect(o,66,8,u1,z.warn,.15);for(let e=66;e<p1;e+=8)this.layer.draw(r,o,e,z.warn,.8)}}drawGarbage(e,t,n,r){if(t.garbageQueue.length===0)return;let i=this.layer,a=E1(e),o=A1(t.garbageQueue,r,n.garbage.landingDelay,p1,u1,this.garbageBars[e]),s=Math.floor(this.clockMs/o0)%2==0;for(let e=0;e<o.length;e++){let t=o[e];i.rect(a,t.y,7,t.height,z.warnDark);let n=Math.round(t.height*t.fill),r=t.fill>=a0&&s?z.warnHot:z.warn;n>0&&(i.rect(a,t.y+t.height-n,7,n,r),i.rect(a,t.y+t.height-n,1,n,U,.3))}let c=o[o.length-1];if(c){let n=this.labels.get(e===`player`?d0.garbagePlayer:d0.garbageBoss,j1(t.garbageQueue),0,b0);i.text(n,a+3+1,Math.max(66,c.y-8),`small`,z.warnHot,.5,1,W.Outline)}}drawRowFlashes(e,t){for(let n=0;n<this.rowFlashes.length;n++){let r=this.rowFlashes[n];if(!r.isLive)continue;if(r.age+=t,r.age>=t0){r.isLive=!1;continue}let i=1-r.age/t0,a=p0[r.side],o=e[r.side].board.height;for(let e=0;e<r.rows.length;e++){let t=r.rows[e];t<o&&this.layer.rect(a.x,G(a,t),q,8,U,i*.85)}}for(let e of f0)this.landFlash[e]=Math.max(0,this.landFlash[e]-t)}drawHeader(e,t,n,r){let i=this.layer;i.text(this.labels.get(d0.stage,e.setNumber,0,v0),h1,4,`small`,z.mist),i.draw(i.atlas.frame(Rm(`misc`,`coin`)),203,3),i.text(this.labels.get(d0.money,e.money-this.forge.heldMoney,0,y0),201,4,`small`,z.money,1,1,W.Shadow),i.text(n?.name??t.bossId,h1,11,`large`,z.white,0,1,W.Shadow),i.text(this.twistLine(t.bossId),h1,20,`small`,z.warn,0,1,W.Shadow),n&&i.text(this.specialLine(n),h1,27,`small`,z.mist);let a=t.player.totalScore-this.forge.heldPoints;if(i.text(this.labels.get(d0.score,a,0,S0),211,11,`small`,z.goldLight,1,1,W.Shadow),this.drawPortrait(t,n,r),n){let e=N1(n.specialAttack.trigger,t.boss.specialAttackCooldown,t.boss.clearsSinceSpecialAttack),r=Math.floor(g1.width*e),a=e>=a0&&Math.floor(this.clockMs/o0)%2==0;r>0&&(i.rect(g1.x,g1.y,r,g1.height,a?z.warnHot:z.amber),i.rect(g1.x,g1.y,r,1,U,.4))}let o=0;for(let e=0;e<f0.length;e++){let n=f0[e];for(let e=0;e<t[n].board.lockedColumns.length;e++){let r=t[n].board.lockedColumns[e],a=P1(r,t.elapsed);if(a<=0||o>=u0)continue;let s=this.labels.get(d0.lock+o,a,0,b0);o++,i.draw(i.atlas.frame(Rm(`misc`,`lock`)),T1(n)+r.column*8,49),i.text(s,T1(n)+r.column*8+4,58,`small`,z.warnHot,.5,1,W.Outline)}}}drawPortrait(e,t,n){let r=this.layer,i=O1(D1(e.boss.board),e.boss.board.height),a=0,o=0;if(this.hitAge!==null){if(this.hitAge+=n,this.hitAge>=i0)this.hitAge=null;else{let e=1-this.hitAge/i0;o=e*e,a=this.feedback.isReducedMotion?0:Math.round(3*e)*(Math.floor(this.hitAge/50)%2==0?1:-1)}}let s=+(i===`cracking`&&!this.feedback.isReducedMotion&&Math.floor(this.clockMs/o0)%2==0),{x:c,y:l,size:u}=m1;r.outline(c-2,l-2,u+4,u+4,z.ink),r.outline(c-1,l-1,u+2,u+2,h0[i]);let d=r.atlas.portrait(t?.portraitSprite??`boss_generic`,i);r.draw(d,c+a+s,l),o>0&&r.rect(c,l,u,u,U,.7*o)}drawStrip(e,t,n){let r=this.layer,i=t.isSwapEnabled,a=F1(i?e.pieces.swapSlots.length:1,t.previewSlotCount);for(let t=0;t<a.swapX.length;t++){let o=a.swapX[t]??0;r.nine(`well`,o-1,C1-1,y1.width+2,y1.height+2);let s=e.pieces.swapSlots[t],c=s?n.shapes[s.shapeId]:void 0;i&&s&&c&&Ch(r,Sh(s),c,I1,o,C1,y1.width,y1.height,this.clockMs,s.temporaryTypings.length>0)}let o=a.swapX[0];o!==void 0&&(r.text(`SWAP`,o,S1,`small`,z.mist,0,1,W.Shadow),i||(r.draw(r.atlas.frame(`noSwap`),o+Math.floor((y1.width-16)/2),C1+4,U,.8),r.text(`LOCKED`,o+y1.width/2,C1+7,`small`,z.warnHot,.5,1,W.Outline)));for(let t=0;t<a.previewX.length;t++){let i=a.previewX[t]??0;r.nine(`well`,i-1,C1-1,y1.width+2,y1.height+2);let o=e.pieces.upcomingDraws[t],s=o?n.shapes[o.shapeId]:void 0;o&&s&&Ch(r,Sh(o),s,I1,i,C1,y1.width,y1.height,this.clockMs,o.temporaryTypings.length>0)}let s=a.previewX[0];s===void 0?r.text(`NEXT -`,214,S1,`small`,z.mist,1,1,W.Shadow):r.text(`NEXT`,s,S1,`small`,z.mist,0,1,W.Shadow)}hitPortrait(){this.hitAge=0,this.feedback.burst(m1.x,m1.y+4,m1.size,m1.size-8,10,ls,60)}sparkRows(e,t,n,r){let i=p0[e],a=e===`player`?2:1;for(let r of n){let n=i.x+r.column*8,o=G(i,r.row);if(r.kind!==`block`||!r.color){this.feedback.burst(n,o,8,8,a,[ts.light,ts.base,ts.dark],50);continue}let s=es[r.color];this.feedback.shatter(n+4,o+4,a*2,[s.light,s.base,z.white],60+t.length*20,e===`player`?r.column%2:0)}if(r||t.length>=4)for(let n of t)this.feedback.burst(i.x,G(i,n),q,8,e===`player`?8:4,ls,150)}addRowFlash(e,t){let n=this.rowFlashes.find(e=>!e.isLive)??this.rowFlashes[0];n&&(n.isLive=!0,n.side=e,n.rows=t,n.age=0)}addFly(e,t,n,r,i,a,o){let s=this.flies.find(e=>!e.isLive)??this.flies[0];s&&Object.assign(s,{isLive:!0,text:e,color:t,fromX:n,fromY:r,toX:i,toY:a,age:0,life:o})}drawFlies(e){for(let t=0;t<this.flies.length;t++){let n=this.flies[t];if(!n.isLive)continue;if(n.age+=e,n.age>=n.life){n.isLive=!1;continue}let r=n.age/n.life,i=1-(1-r)*(1-r),a=r<.7?1:(1-r)/.3,o=Math.round(n.fromX+(n.toX-n.fromX)*i),s=Math.round(n.fromY+(n.toY-n.fromY)*i);this.layer.text(n.text,o,s-3,`large`,n.color,.5,1,W.Outline,a)}}drawBanner(e){let t=this.bannerAge;if(t===null)return;if(t>=n0){this.bannerAge=null;return}this.bannerAge=t+e;let n=Math.min(1,(n0-t)/r0);this.layer.nine(`banner`,0,150,216,24,U,.92*n),this.layer.text(this.bannerText,108,153,`large`,z.white,.5,1,W.Outline,n)}twistLine(e){let t=this.twistLines.get(e);return t===void 0&&(t=Sm(L1[e]??``,`small`,216-h1-4),this.twistLines.set(e,t)),t}specialLine(e){let t=this.specialLines.get(e.id);return t===void 0&&(t=Sm(`Special: ${e.specialAttack.description}`,`small`,216-h1-4),this.specialLines.set(e.id,t)),t}};function J(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,982451653);return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/4294967296}var w0=[`far`,`mid`,`near`,`air`],T0={far:.25,mid:.55,near:1,air:0},E0={sky:657432,haze:2301e3,teal:5822672,violet:0x9a6ac8,rose:0xd9546a,rim:8382688,near:460300,shaft:0xcfe8ff,mote:0xd2f0ff},D0={outline:1184287,dark:3422796,mid:5462894,light:8029334,hi:0xaab3bf,moss:4160076,mossLight:8701034};function O0(e,t){let n={...D0};for(let r of Object.keys(n))n[r]=ds(D0[r],e,t);return n}var k0={amethyst:{outline:2756421,dark:4857198,shadow:7091616,base:0x9a6ac8,light:0xc2a6de,highlight:0xeadcff,white:0xffffff,back:5949695},ruby:{outline:3803158,dark:7213606,shadow:0xa82338,base:0xd9546a,light:0xf09aa6,highlight:0xffd8dc,white:0xffffff,back:9071871},aqua:{outline:535084,dark:0xf4a4c,shadow:2062966,base:4173462,light:9232584,highlight:0xd8fff0,white:0xffffff,back:9075967}};function A0(e,t,n){let r={...e};for(let i of Object.keys(r))i!==`white`&&i!==`back`&&(r[i]=ds(e[i],t,n));return r}var j0={x:-.55,y:-.83};function M0(e,t,n=!1){let r=Math.hypot(e,t)||1,i=(e*j0.x+t*j0.y)/r;return n&&(i=i*.6-.35),i>.55?3:i>.1?2:+(i>-.45)}var N0=.35,P0=.65;function F0(e,t,n,r,i){if(i){e.x=0,e.y=0;return}let a=t/1e3,o=Math.sin(a*.21)*N0+Math.max(-1,Math.min(1,r))*P0,s=Math.sin(a*.13)*N0,c=1-Math.exp(-2.5*n/1e3);e.x+=(o-e.x)*c,e.y+=(s-e.y)*c}function I0(e,t,n={x:0,y:0}){let r=6*T0[e];return n.x=-t.x*r,n.y=-t.y*r,n}function L0(e,t,n,r,i,a={x:0,y:0,alpha:0}){let o=t/1e3,s=.3+e.z*1.4;return a.x=R0(e.x-n.x*6*s+Math.sin(o*.6+e.phase)*1.5,r),a.y=R0(e.y-o*(1+e.z*2.5)-n.y*6*s,i),a.alpha=(.15+e.z*.35)*(.6+.4*Math.sin(o*2+e.phase)),a}function R0(e,t){return(e%t+t)%t}var Y=.5,z0=110,B0=40;function V0(e){return`#${e.toString(16).padStart(6,`0`)}`}function H0(e,t){let[n,r,i]=us(e);return`rgba(${n},${r},${i},${t})`}function U0(e,t){let n=document.createElement(`canvas`);n.width=Math.ceil(e),n.height=Math.ceil(t);let r=n.getContext(`2d`);if(!r)throw Error(`2D canvas unavailable`);return[n,r]}function W0(e,t){e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.closePath()}function G0(e,t,n){W0(e,t),e.fillStyle=V0(n),e.fill()}function K0(e,t,n,r,i,a,o,s=!1){let c=7+Math.floor(J(a,1,1)*3),l=([e,t])=>[e,s?2*n-t:t],u=[];for(let e=0;e<c;e++){let o=Math.PI+e/(c-1)*Math.PI,s=.78+J(a,e,2)*.26;u.push(l([t+Math.cos(o)*r*s,n+Math.sin(o)*i*s]))}u.push(l([t+r*.92,n]),l([t-r*.92,n]));let d=l([t-r*(.12+J(a,3,3)*.2),n-i*(.55+J(a,4,4)*.15)]),f=[o.dark,o.mid,o.light,o.hi];for(let t=0;t<u.length;t++){let n=u[t],r=u[(t+1)%u.length],i=M0((n[0]+r[0])/2-d[0],(n[1]+r[1])/2-d[1],s);G0(e,[d,n,r],f[i])}e.lineWidth=Y,e.strokeStyle=V0(o.hi);for(let n=0;n<u.length-2;n++){let i=u[n];i[1]<d[1]!==s&&i[0]<t+r*.5&&(e.beginPath(),e.moveTo(d[0],d[1]),e.lineTo(i[0],i[1]),e.stroke())}if(e.strokeStyle=V0(o.outline),e.lineWidth=Y*1.5,W0(e,u),e.stroke(),J(a,5,5)<.6){e.lineWidth=Y,e.beginPath();let o=t+r*.2,c=s?n+i*.3:n-i*.3;e.moveTo(o,c);for(let t=0;t<3;t++)o+=(J(a,t,6)-.3)*r*.25,c+=(s?-1:1)*i*.12,e.lineTo(o,c);e.stroke()}if(J(a,6,6)<.5){let o=t+(J(a,7,7)-.5)*r,c=s?n+i*.35:n-i*.35;e.fillStyle=V0(0xffc93a),e.fillRect(o,c,Y*2,Y*2),e.fillStyle=V0(0xfff0a0),e.fillRect(o,c,Y,Y)}}function q0(e,t,n,r,i){e.lineWidth=Y;for(let a=0;a<4;a++){let o=(3+J(i,a,9)*4)*Y,s=(a-1.5)*1.6*Y;e.strokeStyle=V0(a%2?r.mossLight:r.moss),e.beginPath(),e.moveTo(t+s,n),e.lineTo(t+s+(a-1.5)*1.2*Y,n-o),e.stroke()}}function J0(e,t,n,r,i,a,o=!1,s=!0){let c=[[0,1],[r*.75,.62],[-r*.7,.45],[r*1.15,.32]];for(let s of[2,3,0,1]){if(s>=2&&J(i,s,12)<.35)continue;let[l,u]=c[s];K0(e,t+l*(.8+J(i,s,13)*.3),n,r*u,r*u*(.72+J(i,s,14)*.3),i*7+s,a,o)}s&&!o&&J(i,8,8)<.7&&q0(e,t+r*.4,n,a,i)}function Y0(e,t,n,r,i,a,o){e.save(),e.translate(t,n),e.rotate(a);let s=[-r,0],c=[r,0],l=[-r,-i+1.5*r],u=[r,-i+1.3*r],d=[.1*r,-i],f=[-.3*r,-i+1.15*r],p=[-.3*r,0],m=[.35*r,-i+1.1*r],h=[.35*r,0];G0(e,[s,l,f,p],o.light),G0(e,[l,d,f],o.highlight),G0(e,[p,f,m,h],o.base),G0(e,[f,d,m],o.light),G0(e,[h,m,u,c],o.shadow),G0(e,[m,d,u],o.base),G0(e,[[-r,0],[-r,-i*.14],[r,-i*.18],[r,0]],o.dark);let g=(t,n,r)=>{e.strokeStyle=V0(n),e.lineWidth=r,e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.stroke()};g([p,f,d],o.highlight,Y),g([l,f],o.highlight,Y),g([h,m,d],o.shadow,Y),g([[r-Y*.9,-i*.12],[u[0]-Y*.9,u[1]+Y]],o.back,Y*1.2),e.fillStyle=V0(o.white),e.save(),e.translate(-.65*r,-i+1.9*r),e.rotate(-.35),e.fillRect(0,0,Y,Math.max(Y*2,i*.22)),e.restore(),e.fillRect(-.05*r,-i+.55*r,Y,Y),e.strokeStyle=V0(o.outline),e.lineWidth=Y*1.4,W0(e,[s,l,d,u,c]),e.stroke(),e.restore()}function X0(e,t,n,r,i,a,o=0){let s=e=>J(i,e,41)-.5;e.save(),e.translate(t,n),e.rotate(o),Y0(e,-.08*r,0,.2*r,r*(.95+s(0)*.15),-.22+s(1)*.15,a),Y0(e,.28*r,0,.16*r,r*(.62+s(2)*.12),.38+s(3)*.15,a),Y0(e,-.36*r,0,.17*r,r*.34,-.95,a),Y0(e,.08*r,0,.17*r,r*.3,.12,a),e.restore()}function Z0(e,t){let n=e.getContext(`2d`);if(!n)return;let r=n.getImageData(0,0,e.width,e.height),i=r.data,a=t.map(us);for(let e=0;e<i.length;e+=4){if((i[e+3]??0)<z0){i[e+3]=0;continue}let t=a[0],n=1/0;for(let r of a){let a=((i[e]??0)-r[0])**2+((i[e+1]??0)-r[1])**2+((i[e+2]??0)-r[2])**2;a<n&&(n=a,t=r)}i[e]=t[0],i[e+1]=t[1],i[e+2]=t[2],i[e+3]=255}n.putImageData(r,0,0)}function Q0(e,t){let[n,r]=U0((e+12)*2,(t+12)*2);return r.scale(2,2),r.translate(6,6),[n,r]}function $0(e,t,n,r){let[i,a]=Q0(e,t);return r(a),Z0(i,n),i}function ev(...e){return e.flatMap(e=>Object.values(e))}function tv(e,t,n,r,i,a){let o=e.createRadialGradient(t,n,0,t,n,r);o.addColorStop(0,H0(i,a)),o.addColorStop(1,H0(i,0)),e.fillStyle=o,e.fillRect(t-r,n-r,r*2,r*2)}function nv(e,t){let[n,r]=Q0(e,t),i=r.createLinearGradient(0,-6,0,t+6);i.addColorStop(0,V0(E0.sky)),i.addColorStop(.6,V0(ds(E0.sky,E0.haze,.6))),i.addColorStop(1,V0(E0.haze)),r.fillStyle=i,r.fillRect(-6,-6,e+12,t+12),tv(r,e*.18,t*.86,65,E0.teal,.2),tv(r,e*.85,t*.55,55,E0.violet,.2),tv(r,e*.5,t*1.05,75,E0.rose,.2);let a=O0(E0.haze,.62),o=$0(e,t,ev(a),n=>{for(let r=0;r<9;r++)J0(n,-6+r*(e+12)/8,t*.62+J(r,0,31)*10,18+J(r,1,31)*10,40+r,a,!1,!1);for(let r=0;r<10;r++)J0(n,-6+r*(e+12)/9,t+6,22+J(r,2,31)*12,60+r,a,!1,!1);for(let t=0;t<10;t++)J0(n,-6+t*(e+12)/9,-1,15+J(t,3,31)*10,80+t,a,!0,!1)});r.save(),r.setTransform(1,0,0,1,0,0),r.drawImage(o,0,0),r.restore();let s=r.createLinearGradient(0,0,0,t);return s.addColorStop(0,H0(E0.sky,.35)),s.addColorStop(1,H0(E0.haze,.15)),r.fillStyle=s,r.fillRect(-6,-6,e+12,t+12),n}function rv(e,t){let n=O0(E0.haze,.1),r=[k0.amethyst,k0.ruby,k0.aqua],i=[],a=$0(e,t,ev(n,...r,{gold:0xffc93a,goldLight:0xfff0a0}),a=>{for(let o of[-1,1])for(let s=-11,c=0;s<t+6;c++){let t=12+J(c,o,21)*8,l=1+J(c,o,22)*6,u=o<0?l:e-l;if(J0(a,u,s+t*.7,t,100+c+(o>0?50:0),n),J(c,o,23)<.4){let e=r[Math.floor(J(c,o,25)*r.length)],n=u-o*t*.5,l=s+t*.3,d=10+J(c,o,24)*5;X0(a,n,l,d,c+o*9,e,o*-.9),i.push([n-o*d*.4,l-d*.2,d*1.4,e.base])}s+=t*.62}for(let r=0;r<9;r++)J0(a,-6+r*(e+12)/8,t-46+J(r,4,25)*6,9+J(r,5,25)*6,200+r,n);for(let r=0;r<12;r++)J0(a,-6+r*(e+12)/11,t+2,9+J(r,6,25)*8,220+r,n);for(let[n,r]of[[e*.32,k0.amethyst],[e*.7,k0.aqua]])X0(a,n,t-18,13,Math.round(n),r),i.push([n,t-26,20,r.base])}),[o,s]=Q0(e,t);for(let[e,t,n,r]of i)tv(s,e,t,n,r,.35);return s.save(),s.setTransform(1,0,0,1,0,0),s.drawImage(a,0,0),s.restore(),o}function iv(e,t){let n=O0(E0.near,.5),r=A0(k0.aqua,E0.near,.25),i=$0(e,t,ev(n,r,{gold:0xffc93a,goldLight:0xfff0a0}),i=>{J0(i,2,t+8,30,301,n),J0(i,e-5,t+10,32,302,n),J0(i,e*.5+10,t+16,18,305,n),X0(i,16,t-15,14,5,r,.15)}),[a,o]=U0(i.width,i.height);o.drawImage(i,0,0),o.globalCompositeOperation=`destination-out`,o.drawImage(i,-1,1),o.globalCompositeOperation=`source-in`,o.fillStyle=H0(E0.rim,.8),o.fillRect(0,0,a.width,a.height);let[s,c]=U0(i.width,i.height);return c.drawImage(i,0,0),c.globalCompositeOperation=`source-atop`,c.drawImage(a,0,0),s}function av(e,t){let[n,r]=Q0(e,t);r.globalCompositeOperation=`lighter`;for(let[n,i,a]of[[e*.22,18,.045],[e*.5,10,.035],[e*.8,22,.04]]){r.save(),r.translate(n,-6),r.rotate(.32);let e=r.createLinearGradient(0,0,0,t);e.addColorStop(0,H0(E0.shaft,a*2)),e.addColorStop(1,H0(E0.shaft,0)),r.fillStyle=e,r.fillRect(-i/2,0,i,t*1.2),r.restore()}r.globalCompositeOperation=`source-over`;let i=r.createRadialGradient(e/2,t/2,Math.min(e,t)*.45,e/2,t/2,Math.max(e,t)*.75);return i.addColorStop(0,`rgba(0,0,0,0)`),i.addColorStop(1,`rgba(4,3,10,0.55)`),r.fillStyle=i,r.fillRect(-6,-6,e+12,t+12),n}function ov(e,t){let n=Array.from({length:B0},(n,r)=>({x:J(r,1,77)*e,y:J(r,2,77)*t,z:J(r,3,77),phase:J(r,4,77)*Math.PI*2}));return{layers:{far:nv(e,t),mid:rv(e,t),near:iv(e,t),air:av(e,t)},motes:n}}var sv=[`far`,`mid`],cv=1;function lv(e){let t={};for(let n of w0)t[n]=new N({source:new fc({resource:e.layers[n],scaleMode:`nearest`})});return{layers:t,paint:e}}var uv=class{textures;width;height;back=new mr;front=new mr;sprites=[];offset={x:0,y:0};mote={x:0,y:0,alpha:0};motes;camera={x:0,y:0};constructor(e,t,n,r,i=w0){this.textures=t,this.width=n,this.height=r;for(let e of i){let n=new nc(t.layers[e]);n.scale.set(.5),n.position.set(-6,-6),this.sprites.push({layer:e,sprite:n}),(sv.includes(e)?this.back:this.front).addChild(n)}this.motes=new Hm(e),i.includes(`air`)&&this.front.addChild(this.motes.container)}update(e,t,n,r){F0(this.camera,e,t,n,r);for(let e=0;e<this.sprites.length;e++){let{layer:t,sprite:n}=this.sprites[e],r=I0(t,this.camera,this.offset);n.position.set(-6+r.x,-6+r.y)}if(!this.motes.container.parent)return;let i=r?0:e;this.motes.begin();let a=this.textures.paint.motes;for(let e=0;e<a.length;e++){let t=a[e],n=L0(t,i,this.camera,this.width,this.height,this.mote),r=cv*(.5+t.z*.5);this.motes.rect(n.x,n.y,r,r,E0.mote,n.alpha)}this.motes.end()}},dv=1300,fv=60,pv=150,mv=34,hv=272,gv={x:88,y:314,width:40,height:40},_v=30,vv=6,yv={width:10,height:10},bv={x:0,y:0,width:0,height:0};function xv(e,t,n={}){return{kind:e,rect:t,squares:n.squares??0,flicker:n.flicker??0,pop:n.pop??0,widthShare:n.widthShare??1}}function Sv(e){let t=1-Cv(e);return 1-t*t*t}function Cv(e){return Math.min(1,Math.max(0,e))}function wv(e,t,n){return Math.round(e+(t-e)*n)}function Tv(e,t,n){return{x:wv(e.x,t.x,n),y:wv(e.y,t.y,n),width:wv(e.width,t.width,n),height:wv(e.height,t.height,n)}}function Ev(e){let t=Math.max(1,Math.ceil(e/6));return{columns:6,rows:t,cardWidth:34,cardHeight:Math.min(mv,Math.floor((hv-(t-1))/t)),left:3,top:26}}function Dv(e){if(e.length===0)return[];let t=[0],n=new Set([0]);for(let r=0;r<t.length;r++){let i=e[t[r]??0];if(i)for(let r=0;r<e.length;r++){let a=e[r];a&&!n.has(r)&&Math.abs(a.column-i.column)+Math.abs(a.row-i.row)===1&&(n.add(r),t.push(r))}}for(let r=0;r<e.length;r++)n.has(r)||t.push(r);return t}var Ov=class{isReducedMotion;layout;elapsed=0;isSkipped=!1;starts;locks;generatedAt;shuffleAt;totalMs;constructor(e,t=!1){this.isReducedMotion=t;let n=e.length;this.layout=Ev(n);let r=n>1?Math.min(30,dv/(n-1)):0;this.starts=e.map((e,t)=>400+t*r),this.locks=e.map((e,t)=>(this.starts[t]??0)+140+90+Math.max(1,e)*45),this.generatedAt=Math.max(400,...this.locks)+90,this.shuffleAt=this.generatedAt+600,this.totalMs=this.shuffleAt+160+260+220+90+220+320,t&&(this.elapsed=this.generatedAt)}get count(){return this.starts.length}get time(){return this.elapsed}get isDone(){return this.isSkipped||!this.isReducedMotion&&this.elapsed>=this.totalMs}get isGenerated(){return this.elapsed>=this.generatedAt}get isShuffling(){return this.elapsed>=this.shuffleAt}lockedCount(){let e=0;for(let t of this.locks)t<=this.elapsed&&e++;return e}skip(){this.isSkipped=!0}update(e){if(e<=0||this.isDone||this.isReducedMotion)return[];let t=this.elapsed,n=Math.min(this.totalMs,t+e);return this.elapsed=n,this.cuesBetween(t,n)}cuesBetween(e,t){let n=[[0,`boxOpen`],...this.locks.map(e=>[e,`cardLock`])],r=this.shuffleAt+160+260;return n.push([r,`riffle`],[r+220+90,`riffle`],[this.totalMs-pv,`boxClose`]),n.sort((e,t)=>e[0]-t[0]),n.filter(([n])=>n===0?e===0&&t>0:n>e&&n<=t).map(([,e])=>e)}lidOpen(){let e=this.elapsed;if(e<400)return Sv(e/400);let t=this.totalMs-pv;return!this.isReducedMotion&&e>t?1-Sv((e-t)/pv):1}slot(e){let{columns:t,cardWidth:n,cardHeight:r,left:i,top:a}=this.layout,o=Math.floor(e/t),s=Math.min(t,this.count-o*t);return{x:i+Math.floor((t-s)*(n+1)/2)+e%t*(n+1),y:a+o*(r+1),width:n,height:r}}pose(e){let t=this.elapsed,n=this.starts[e]??0,r=this.locks[e]??0,i=this.slot(e);if(t<n)return xv(`hidden`,bv);if(t<n+140)return xv(`back`,Tv(this.mouth(),i,Sv((t-n)/140)));if(t<n+140+90){let e=(t-n-140)/90;return xv(e<.5?`back`:`blank`,i,{widthShare:Math.abs(1-2*e)})}if(t<r){let r=t-n-140-90;return xv(`growing`,i,{squares:Math.floor(r/45)+1,flicker:Math.floor((t-n)/50)+e})}return t<this.shuffleAt?xv(`face`,i,{pop:Math.max(0,1-(t-r)/90)}):this.shufflePose(e,t-this.shuffleAt,i)}shufflePose(e,t,n){let r=this.count;if(t<160){let e=t/160,r=Math.abs(1-2*e);return xv(e<.5?`face`:`back`,n,{widthShare:r})}t-=160;let i=e%2==0?`left`:`right`,a=Math.floor(e/2);if(t<260)return xv(`back`,Tv(n,this.stack(i,a),Sv(t/260)));if(t-=260,t<220)return xv(`back`,this.hop(this.stack(i,a),this.stack(`middle`,e),e,r,t));t-=220;let o=Math.ceil(r/2),s=e<o?`left`:`right`,c=e<o?e:e-o;if(t<90)return xv(`back`,Tv(this.stack(`middle`,e),this.stack(s,c),Sv(t/90)));t-=90;let l=Math.min(r-1,2*c+(s===`left`?0:1));if(t<220)return xv(`back`,this.hop(this.stack(s,c),this.stack(`middle`,l),l,r,t));t-=220;let u=Sv(t/170);return xv(`back`,Tv(this.stack(`middle`,l),this.mouth(),u))}hop(e,t,n,r,i){return Tv(e,t,Sv((i-(r>1?n/(r-1)*160:0))/fv))}stack(e,t){let{cardWidth:n,cardHeight:r}=this.layout,i=108+(e===`left`?-30:e===`right`?_v:0),a=Math.floor(t/vv);return{x:Math.round(i-n/2)+a,y:150-a,width:n,height:r}}mouth(){return{x:Math.round(gv.x+gv.width/2-yv.width/2),y:gv.y+2,width:yv.width,height:yv.height}}},kv=.72,Av=8,jv=2,Mv={kind:`block`,color:null,typings:[]},Nv={x:0,y:0,width:0,height:0},Pv=new Map;function Fv(e){let t=Pv.get(e.id);return t||(t=Dv(e.rotationStates[0]??e.squares),Pv.set(e.id,t)),t}function Iv(e){let t=Math.max(1,Math.round(e.rect.width*e.widthShare));return Nv.x=e.rect.x+Math.floor((e.rect.width-t)/2),Nv.y=e.rect.y,Nv.width=t,Nv.height=e.rect.height,Nv}function Lv(e,t){let{x:n,y:r,width:i,height:a}=t;if(i<1||a<1)return;if(i<Av||a<Av){e.rect(n,r,i,a,z.ink),i>2&&a>2&&e.rect(n+1,r+1,i-2,a-2,z.slateLight);return}if(e.nine(`panelDark`,n,r,i,a),i<12)return;e.outline(n+3,r+3,i-6,a-6,z.goldDark);let o=n+Math.floor(i/2),s=r+Math.floor(a/2);e.rect(o-1,s-3,2,6,z.gold),e.rect(o-3,s-1,6,2,z.gold),e.rect(o-2,s-2,4,4,z.gold),e.rect(o-1,s-2,1,1,z.goldLight),e.rect(o-2,s-1,1,1,z.goldLight)}function Rv(e,t,n=!1){let{x:r,y:i,width:a,height:o}=t;a<1||o<1||(a<Av?e.rect(r,i,a,o,z.frameLight):(e.nine(n?`gold`:`card`,r,i,a,o),a>=10&&o>=10&&e.nine(`well`,r+2,i+2,a-4,o-4)))}function zv(e,t,n,r,i){let a=t.rotationStates[0]??t.squares;if(a.length===0)return;let o=1/0,s=-1/0,c=1/0,l=-1/0;for(let e of a)o=Math.min(o,e.column),s=Math.max(s,e.column),c=Math.min(c,e.row),l=Math.max(l,e.row);let u=n.x+Math.floor((n.width-(s-o+1)*6)/2),d=n.y+Math.floor((n.height-(l-c+1)*6)/2),f=Fv(t);for(let t=0;t<r&&t<f.length;t++){let n=a[f[t]??0];n&&oh(e,Mv,u+(n.column-o)*6,d+(l-n.row)*6,6,n.column-o,n.row,i)}}function Bv(e,t,n,r,i,a){r<3||i<3||(e.rect(t+1,n,r-2,i,z.ink),e.rect(t,n+1,r,i-2,z.ink),e.rect(t+1,n+1,r-2,i-2,a))}function Vv(e,t,n){let{x:r,y:i,width:a,height:o}=gv;e.rect(r+2,i+o,a-2,2,z.ink,.5);let s=Math.round(15*Math.max(0,t*2-1));if(s>=3)for(let t=0;t<=s;t++){let n=Math.floor((s-t)/3),o=i-s+t;e.rect(r+n,o,a-2*n,1,z.ink),t>0&&e.rect(r+n+1,o,a-2*n-2,1,t===1?z.frame:z.slate)}if(Bv(e,r,i,a,o,z.frame),e.rect(r+1,i+1,1,o-2,z.frameLight),e.rect(r+a-2,i+1,1,o-2,z.slateLight),e.rect(r+2,i+o-3,a-4,2,z.slateLight),t>.5){e.rect(r+2,i+1,a-4,3,z.ink);for(let t=0;t<3;t++)e.rect(r+4,i+2+t,a-8,1,t===0?z.goldDark:z.slate)}let c=r+Math.floor(a/2),l=i+21;for(let[t,n]of[[-5,0],[-1,0],[3,0],[-1,4]])e.rect(c+t,l+n,3,3,z.gold),e.rect(c+t,l+n,1,1,z.goldLight),e.rect(c+t+2,l+n+2,1,1,z.goldDark);e.text(n,c,i+o-10,`small`,z.goldLight,.5,1,W.Shadow);let u=Math.round(15*Math.max(0,1-t*2));u>=3&&(Bv(e,r-1,i-2,a+2,u+2,z.frame),e.rect(r,i-1,a,1,z.frameLight),e.rect(r,i+u-1,a,1,z.slateLight),u>=8&&e.rect(c-3,i+u-1,6,2,z.ink))}function Hv(e,t,n,r){let{reveal:i,cards:a,colors:o}=t,s=e.atlas.frame(`bgTile`);for(let t=0;t<384;t+=16)for(let n=0;n<216;n+=16)e.draw(s,n,t);e.rect(0,0,216,384,z.ink,kv);let c=i.isShuffling?`SHUFFLING`:i.isGenerated?`YOUR DECK`:`GENERATING`;e.text(c,108,5,`large`,z.gold,.5,1,W.Outline),i.isShuffling||e.text(`${i.lockedCount()} / ${i.count} cards`,108,16,`small`,z.mist,.5,1,W.Shadow);for(let t=0;t<a.length;t++){let s=a[t],c=s?n.shapes[s.shapeId]:void 0;if(!s||!c)continue;let l=i.pose(t);switch(l.kind){case`hidden`:break;case`back`:Lv(e,Iv(l));break;case`blank`:Rv(e,Iv(l));break;case`growing`:Rv(e,l.rect),Mv.color=o.length>0?o[l.flicker%o.length]??s.color:s.color,Mv.typings=[],zv(e,c,l.rect,l.squares,r);break;case`face`:{let t=Iv(l);t.y-=Math.round(jv*l.pop),Rv(e,t,l.pop>.35),l.widthShare>.9&&(Mv.color=s.color,Mv.typings=s.typings,zv(e,c,t,1/0,r)),l.pop>0&&e.rect(t.x+3,t.y+3,t.width-6,t.height-6,U,l.pop*.25);break}}}Vv(e,i.lidOpen(),t.name),i.isReducedMotion?Math.floor(r/500)%2==0&&e.text(`Tap or Enter to continue`,108,368,`small`,z.goldLight,.5,1,W.Shadow):e.text(`Tap or Enter to skip`,108,368,`small`,z.mist,.5,1,W.Shadow)}var Uv=260,Wv=1e3,Gv=class{capacity;x;y;vx;vy;age;life;color;size;gravity;next=0;seed;constructor(e,t=1){this.capacity=e,this.x=new Float32Array(e),this.y=new Float32Array(e),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.age=new Float32Array(e),this.life=new Float32Array(e),this.color=new Uint32Array(e),this.size=new Uint8Array(e),this.gravity=new Float32Array(e),this.seed=t>>>0||1}random(){let e=this.seed;return e^=e<<13,e^=e>>>17,e^=e<<5,this.seed=e>>>0,this.seed/4294967296}spawn(e,t,n,r,i,a,o,s=Uv){let c=-1;for(let e=0;e<this.capacity;e++){let t=(this.next+e)%this.capacity;if(this.life[t]===0){c=t;break}}return c<0&&(c=this.next),this.next=(c+1)%this.capacity,this.x[c]=e,this.y[c]=t,this.vx[c]=n,this.vy[c]=r,this.age[c]=0,this.life[c]=i,this.color[c]=a,this.size[c]=o,this.gravity[c]=s,c}update(e){let t=e/Wv;for(let n=0;n<this.capacity;n++){let r=this.life[n]??0;if(r===0)continue;let i=(this.age[n]??0)+e;i>=r?this.life[n]=0:(this.age[n]=i,this.vy[n]=(this.vy[n]??0)+(this.gravity[n]??Uv)*t,this.x[n]=(this.x[n]??0)+(this.vx[n]??0)*t,this.y[n]=(this.y[n]??0)+(this.vy[n]??0)*t)}}isAlive(e){return(this.life[e]??0)>0}aliveCount(){let e=0;for(let t=0;t<this.capacity;t++)(this.life[t]??0)>0&&e++;return e}clear(){this.life.fill(0)}burst(e,t,n,r,i,a,o){for(let s=0;s<i;s++){let i=a[Math.floor(this.random()*a.length)]??0xffffff,s=this.random(),c=s<.2?3:s<.75?2:1;this.spawn(e+this.random()*n,t+this.random()*r,(this.random()-.5)*90,-o*(.4+this.random()*.8),350+this.random()*350,i,c)}}shatter(e,t,n,r,i,a){for(let a=0;a<n;a++){let n=this.random()*Math.PI*2,a=i*(.4+this.random()*.9),o=r[Math.floor(this.random()*r.length)]??0xffffff;this.spawn(e+(this.random()-.5)*5,t+(this.random()-.5)*5,Math.cos(n)*a,Math.sin(n)*a-i*.6,450+this.random()*450,o,this.random()<.7?2:1)}for(let n=0;n<a;n++)this.spawn(e+(this.random()-.5)*8,t+(this.random()-.5)*8,0,-8,350+this.random()*250,r[0]??0xffffff,3,0)}},Kv=[`shard_0`,`shard_1`,`shard_2`,`shard_3`],qv=90,Jv=.75,Yv=2.125,Xv=.5,Zv=.25;function Qv(e,t){return t?Math.floor(e*Zv):e}var $v=class{shake=new J1;particles=new Gv(480,3107613);isReducedMotion=!1;jolt(e){e&&!this.isReducedMotion&&this.shake.start(e)}burst(e,t,n,r,i,a,o){let s=Qv(i,this.isReducedMotion);s>0&&this.particles.burst(e,t,n,r,s,a,o)}shatter(e,t,n,r,i,a){let o=Qv(n,this.isReducedMotion);o>0&&this.particles.shatter(e,t,o,r,i,Qv(a,this.isReducedMotion))}twinkle(e,t,n){this.isReducedMotion||this.particles.spawn(e,t,0,0,260,n,3,0)}update(e){this.shake.update(e),this.particles.update(e)}reset(){this.shake.stop(),this.particles.clear()}drawParticles(e){let t=this.particles,n=e.atlas.frame(`sparkle`),r=Kv.map(t=>e.atlas.frame(t));for(let i=0;i<t.capacity;i++){if(!t.isAlive(i))continue;let a=t.life[i]??1,o=1-(t.age[i]??0)/a,s=o<.25?o/.25:1,c=t.x[i]??0,l=t.y[i]??0,u=t.size[i]??1,d=t.color[i]??0xffffff;if(u===3)e.drawArt(n,c-Yv,l-Yv,d,s);else if(u===2){let n=r[(i+Math.floor((t.age[i]??0)/qv))%r.length];n&&e.drawArt(n,c-Jv,l-Jv,d,s)}else e.rect(c,l,Xv,Xv,d,s)}}},ey={byRows:[0,30,50,75,110],perCombo:8,maxComboSteps:6,cascadeShare:.6,maxMs:160};function ty(e,t,n){if(e<=0)return 0;let r=((ey.byRows[Math.min(e,ey.byRows.length-1)]??0)+Math.min(Math.max(0,t),ey.maxComboSteps)*ey.perCombo)*(n?ey.cascadeShare:1);return Math.round(Math.min(ey.maxMs,r))}var ny=class{left=0;hold(e){this.left=Math.max(this.left,e)}get isHeld(){return this.left>0}consume(e){let t=Math.min(this.left,Math.max(0,e));return this.left-=t,e-t}clear(){this.left=0}},ry=[3,5,8,12,16,20],iy=110,ay=220,oy=520,sy={width:48,height:36},cy=[z.warn,0xff9a3c,z.gold,z.goldLight],ly=80;function uy(e,t){return t>e&&t>=2?`up`:e>=2&&t<e?`break`:null}function dy(e){return ry.includes(e)}function fy(e){let t=1;for(let n of ry){if(e<n)return{from:t,to:n};t=n}return{from:t,to:null}}function py(e,t){return e>=12?cy[Math.floor(t/ly)%cy.length]??z.warn:e>=8?z.warn:e>=5?0xff9a3c:z.gold}var my=class{combo=0;pulseAge=1/0;isMilestone=!1;breakAge=1/0;brokenAt=0;clock=0;label=``;isReducedMotion=!1;step(e){this.combo=e,this.label=String(e),this.pulseAge=0,this.isMilestone=dy(e),this.breakAge=1/0}break(){this.combo<1||(this.brokenAt=this.combo,this.combo=0,this.breakAge=0)}reset(){this.combo=0,this.pulseAge=1/0,this.breakAge=1/0}update(e){this.clock+=e,this.pulseAge+=e,this.breakAge+=e}draw(e,t,n){let r=Math.round(t-sy.width/2);if(this.combo>=1){let i=this.isMilestone?ay:iy,a=!this.isReducedMotion&&this.pulseAge<i,o=py(this.combo,this.clock);e.nine(`panelDark`,r,n,sy.width,sy.height,0xffffff,.85);let s=Math.max(.25,1-this.pulseAge/400);e.rect(r+1,n+1,sy.width-2,1,o,s),e.rect(r+1,n+sy.height-2,sy.width-2,1,o,s),e.text(`COMBO`,t,n+3,`small`,a?z.white:z.mist,.5,1,W.Shadow);let c=a?this.isMilestone?4:3:2,l=ym(this.label,`large`)*c>sy.width+8?2:c;e.text(this.label,t,n+12-(l-2)*4,`large`,a?z.white:o,.5,l,W.Outline);let u=fy(this.combo),d=u.to===null?1:(this.combo-u.from)/(u.to-u.from),f=sy.width-8;e.rect(r+4,n+sy.height-6,f,2,z.ink,.8),d>0&&e.rect(r+4,n+sy.height-6,Math.max(1,Math.round(f*d)),2,o)}else if(this.breakAge<oy){let i=this.breakAge/oy,a=1-i,o=this.isReducedMotion?0:Math.round(i*i*10);e.nine(`panelDark`,r,n,sy.width,sy.height,0xffffff,.85*a),e.text(`BREAK`,t,n+3,`small`,z.warn,.5,1,W.Shadow,a),e.text(String(this.brokenAt),t,n+12+o,`large`,z.frame,.5,2,W.Outline,a)}}},hy=2,gy=30,_y=.45,vy=.8,yy=.2,by=.72,xy=.55,Sy=3,Cy=[1,.7,.25,.7],wy=60,Ty=4;function Ey(e){return e?0:500}function Dy(e){return Math.max(0,Math.min(1,e))}function Oy(e){let t=Dy(e);return t<_y?ds(ss.ember,ss.molten,t/_y):t<vy?ds(ss.molten,ss.hot,(t-_y)/.35000000000000003):ds(ss.hot,ss.white,(t-vy)/.19999999999999996)}function ky(e){let t=Dy(e);return yy+by*t*t}function Ay(e){return Dy((Dy(e)-xy)/.44999999999999996)}function jy(e,t){return e<=0?0:Math.max(1,Qv(Math.min(16,e*hy),t))}function My(e,t){return t>0?`×${e}  +$${t}`:`×${e}`}function Ny(e,t,n,r,i,a,o){let s=Dy(e),c=s*s,l=t+a,u=Math.min(n,i)+(n-i)*.35-gy,d=(1-c)*(1-c),f=2*(1-c)*c,p=c*c;return o.x=d*t+f*l+p*r,o.y=d*n+f*u+p*i,o}function Py(e,t,n,r){let i=e.slice(),a=(e,n,r)=>{let a=n*t+e;a>=0&&a<i.length&&(i[a]=r)};if(n){let{card:e}=n,t={kind:`block`,color:e.color,typings:e.typings,cardId:e.cardId,drawId:e.id,placedAt:0};for(let e of n.squares)a(e.column,e.row,t)}for(let e of r)a(e.column,e.row,e);return i}var Fy={points:0,money:0};function Iy(e,t){let n=0;for(let t of e)t.type===`rowsCleared`&&t.side!==`boss`&&(n+=t.breakdown.total);return{points:n,money:t.money}}function Ly(e){for(let t of e)if(t.type===`rowsForged`&&t.side!==`boss`)return t;return null}function Ry(e){for(let t of e)if(t.type===`pieceLocked`&&t.side!==`boss`)return t.place;return null}var zy=class{frozen=null;rows=[];glowAge=0;glowMs=500;heldPointsValue=0;heldMoneyValue=0;coinLive;coinFromX;coinFromY;coinToX;coinToY;coinSwing;coinAge;point={x:0,y:0};arrivals=0;constructor(){this.coinLive=new Uint8Array(16),this.coinFromX=new Float32Array(16),this.coinFromY=new Float32Array(16),this.coinToX=new Float32Array(16),this.coinToY=new Float32Array(16),this.coinSwing=new Float32Array(16),this.coinAge=new Float32Array(16)}beginGlow(e,t,n,r,i=Fy){this.frozen={...e,board:{...e.board,cells:t}},this.heldPointsValue=i.points,this.heldMoneyValue=i.money,this.rows=[...n],this.glowAge=0,this.glowMs=Math.max(1,r)}endGlow(){this.frozen=null,this.rows=[],this.heldPointsValue=0,this.heldMoneyValue=0}get heldPoints(){return this.frozen?this.heldPointsValue:0}get heldMoney(){return this.frozen?this.heldMoneyValue:0}get isGlowing(){return this.frozen!==null}get frozenField(){return this.frozen}get progress(){return Dy(this.glowAge/this.glowMs)}get glowRows(){return this.rows}update(e){this.frozen&&(this.glowAge+=e);for(let t=0;t<this.coinLive.length;t++){if(!this.coinLive[t])continue;let n=(this.coinAge[t]??0)+e;this.coinAge[t]=n,n>=650&&(this.coinLive[t]=0,this.arrivals++)}}drawGlow(e,t,n,r){if(!this.frozen)return;let i=this.progress,a=Oy(i),o=ky(i),s=Ay(i),c=Math.floor(this.glowAge/45)%2==0?1:.88,l=n*r;for(let n of this.rows){if(n>=t.height)continue;let i=G(t,n);e.rect(t.x-1,i-Sy,l+2,r+6,ss.molten,.3*o*c),e.rect(t.x,i,l,r,a,o*c),s>0&&e.rect(t.x,i+2,l,r-4,U,s*c),e.rect(t.x,i-1,l,1,ss.hot,o),e.rect(t.x,i+r,l,1,ss.hot,o)}}launchCoins(e,t,n,r,i,a){let o=0;for(let s=0;s<this.coinLive.length&&o<a;s++){if(this.coinLive[s])continue;let c=a>1?o/(a-1):.5;this.coinLive[s]=1,this.coinFromX[s]=e+n*c,this.coinFromY[s]=t,this.coinToX[s]=r,this.coinToY[s]=i,this.coinSwing[s]=(o%2==0?-1:1)*(12+o%3*8),this.coinAge[s]=-o*40,o++}}takeArrivals(){let e=this.arrivals;return this.arrivals=0,e}drawCoins(e){let t=e.atlas.frame(Rm(`misc`,`coin`));for(let n=0;n<this.coinLive.length;n++){let r=this.coinAge[n]??0;if(!this.coinLive[n]||r<0)continue;let i=Ny(r/650,this.coinFromX[n]??0,this.coinFromY[n]??0,this.coinToX[n]??0,this.coinToY[n]??0,this.coinSwing[n]??0,this.point),a=Cy[Math.floor(r/wy+n)%Cy.length]??1;e.draw(t,Math.round(i.x-Ty*a),Math.round(i.y-Ty),U,1,a,1)}}reset(){this.endGlow(),this.coinLive.fill(0),this.arrivals=0}},By=`data:image/png;base64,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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwHz+F3v/Lwr2b/WKAAAAAElFTkSuQmCC`,Vy=`{
 "width": 1024,
 "height": 1024,
 "frames": {
  "bgTile": {
   "x": 262,
   "y": 132,
   "w": 64,
   "h": 64
  },
  "boss_clockmaker_calm": {
   "x": 2,
   "y": 2,
   "w": 128,
   "h": 128
  },
  "boss_clockmaker_cracking": {
   "x": 132,
   "y": 2,
   "w": 128,
   "h": 128
  },
  "boss_clockmaker_strained": {
   "x": 262,
   "y": 2,
   "w": 128,
   "h": 128
  },
  "boss_generic_calm": {
   "x": 392,
   "y": 2,
   "w": 128,
   "h": 128
  },
  "boss_generic_cracking": {
   "x": 522,
   "y": 2,
   "w": 128,
   "h": 128
  },
  "boss_generic_strained": {
   "x": 652,
   "y": 2,
   "w": 128,
   "h": 128
  },
  "boss_warden_calm": {
   "x": 782,
   "y": 2,
   "w": 128,
   "h": 128
  },
  "boss_warden_cracking": {
   "x": 2,
   "y": 132,
   "w": 128,
   "h": 128
  },
  "boss_warden_strained": {
   "x": 132,
   "y": 132,
   "w": 128,
   "h": 128
  },
  "font_large_100": {
   "x": 806,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_101": {
   "x": 812,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_102": {
   "x": 818,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_103": {
   "x": 824,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_104": {
   "x": 830,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_105": {
   "x": 836,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_106": {
   "x": 842,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_107": {
   "x": 848,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_108": {
   "x": 854,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_109": {
   "x": 860,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_110": {
   "x": 866,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_111": {
   "x": 872,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_112": {
   "x": 878,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_113": {
   "x": 884,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_114": {
   "x": 890,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_115": {
   "x": 896,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_116": {
   "x": 902,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_117": {
   "x": 908,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_118": {
   "x": 914,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_119": {
   "x": 920,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_120": {
   "x": 926,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_121": {
   "x": 932,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_122": {
   "x": 938,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_123": {
   "x": 310,
   "y": 448,
   "w": 16,
   "h": 32
  },
  "font_large_124": {
   "x": 852,
   "y": 448,
   "w": 4,
   "h": 32
  },
  "font_large_125": {
   "x": 328,
   "y": 448,
   "w": 16,
   "h": 32
  },
  "font_large_126": {
   "x": 532,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_183": {
   "x": 772,
   "y": 448,
   "w": 8,
   "h": 32
  },
  "font_large_215": {
   "x": 554,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_32": {
   "x": 562,
   "y": 448,
   "w": 12,
   "h": 32
  },
  "font_large_33": {
   "x": 782,
   "y": 448,
   "w": 8,
   "h": 32
  },
  "font_large_34": {
   "x": 576,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_35": {
   "x": 598,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_36": {
   "x": 620,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_37": {
   "x": 642,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_38": {
   "x": 664,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_39": {
   "x": 792,
   "y": 448,
   "w": 8,
   "h": 32
  },
  "font_large_40": {
   "x": 576,
   "y": 448,
   "w": 12,
   "h": 32
  },
  "font_large_41": {
   "x": 590,
   "y": 448,
   "w": 12,
   "h": 32
  },
  "font_large_42": {
   "x": 686,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_43": {
   "x": 708,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_44": {
   "x": 802,
   "y": 448,
   "w": 8,
   "h": 32
  },
  "font_large_45": {
   "x": 346,
   "y": 448,
   "w": 16,
   "h": 32
  },
  "font_large_46": {
   "x": 812,
   "y": 448,
   "w": 8,
   "h": 32
  },
  "font_large_47": {
   "x": 730,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_48": {
   "x": 752,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_49": {
   "x": 774,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_50": {
   "x": 796,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_51": {
   "x": 818,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_52": {
   "x": 840,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_53": {
   "x": 862,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_54": {
   "x": 884,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_55": {
   "x": 906,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_56": {
   "x": 928,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_57": {
   "x": 950,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_58": {
   "x": 822,
   "y": 448,
   "w": 8,
   "h": 32
  },
  "font_large_59": {
   "x": 832,
   "y": 448,
   "w": 8,
   "h": 32
  },
  "font_large_60": {
   "x": 364,
   "y": 448,
   "w": 16,
   "h": 32
  },
  "font_large_61": {
   "x": 382,
   "y": 448,
   "w": 16,
   "h": 32
  },
  "font_large_62": {
   "x": 400,
   "y": 448,
   "w": 16,
   "h": 32
  },
  "font_large_63": {
   "x": 972,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_64": {
   "x": 994,
   "y": 346,
   "w": 20,
   "h": 32
  },
  "font_large_65": {
   "x": 2,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_66": {
   "x": 24,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_67": {
   "x": 46,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_68": {
   "x": 68,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_69": {
   "x": 90,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_70": {
   "x": 112,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_71": {
   "x": 134,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_72": {
   "x": 156,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_73": {
   "x": 604,
   "y": 448,
   "w": 12,
   "h": 32
  },
  "font_large_74": {
   "x": 178,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_75": {
   "x": 200,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_76": {
   "x": 222,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_77": {
   "x": 244,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_78": {
   "x": 266,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_79": {
   "x": 288,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_80": {
   "x": 310,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_81": {
   "x": 332,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_82": {
   "x": 354,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_83": {
   "x": 376,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_84": {
   "x": 398,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_85": {
   "x": 420,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_8592": {
   "x": 240,
   "y": 346,
   "w": 28,
   "h": 32
  },
  "font_large_8593": {
   "x": 442,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_8594": {
   "x": 270,
   "y": 346,
   "w": 28,
   "h": 32
  },
  "font_large_8595": {
   "x": 464,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_86": {
   "x": 486,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_87": {
   "x": 508,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_88": {
   "x": 530,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_89": {
   "x": 552,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_90": {
   "x": 574,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_91": {
   "x": 618,
   "y": 448,
   "w": 12,
   "h": 32
  },
  "font_large_92": {
   "x": 596,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_93": {
   "x": 632,
   "y": 448,
   "w": 12,
   "h": 32
  },
  "font_large_94": {
   "x": 618,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_95": {
   "x": 640,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_large_96": {
   "x": 842,
   "y": 448,
   "w": 8,
   "h": 32
  },
  "font_large_97": {
   "x": 944,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_98": {
   "x": 950,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_99": {
   "x": 956,
   "y": 508,
   "w": 4,
   "h": 0
  },
  "font_large_o_100": {
   "x": 442,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_101": {
   "x": 456,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_102": {
   "x": 470,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_103": {
   "x": 484,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_104": {
   "x": 498,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_105": {
   "x": 512,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_106": {
   "x": 526,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_107": {
   "x": 540,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_108": {
   "x": 554,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_109": {
   "x": 568,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_110": {
   "x": 582,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_111": {
   "x": 596,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_112": {
   "x": 610,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_113": {
   "x": 624,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_114": {
   "x": 638,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_115": {
   "x": 652,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_116": {
   "x": 666,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_117": {
   "x": 680,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_118": {
   "x": 694,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_119": {
   "x": 708,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_120": {
   "x": 722,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_121": {
   "x": 736,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_122": {
   "x": 750,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_123": {
   "x": 2,
   "y": 304,
   "w": 24,
   "h": 40
  },
  "font_large_o_124": {
   "x": 434,
   "y": 304,
   "w": 12,
   "h": 40
  },
  "font_large_o_125": {
   "x": 28,
   "y": 304,
   "w": 24,
   "h": 40
  },
  "font_large_o_126": {
   "x": 470,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_183": {
   "x": 290,
   "y": 304,
   "w": 16,
   "h": 40
  },
  "font_large_o_215": {
   "x": 500,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_32": {
   "x": 158,
   "y": 304,
   "w": 20,
   "h": 40
  },
  "font_large_o_33": {
   "x": 308,
   "y": 304,
   "w": 16,
   "h": 40
  },
  "font_large_o_34": {
   "x": 530,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_35": {
   "x": 560,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_36": {
   "x": 590,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_37": {
   "x": 620,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_38": {
   "x": 650,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_39": {
   "x": 326,
   "y": 304,
   "w": 16,
   "h": 40
  },
  "font_large_o_40": {
   "x": 180,
   "y": 304,
   "w": 20,
   "h": 40
  },
  "font_large_o_41": {
   "x": 202,
   "y": 304,
   "w": 20,
   "h": 40
  },
  "font_large_o_42": {
   "x": 680,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_43": {
   "x": 710,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_44": {
   "x": 344,
   "y": 304,
   "w": 16,
   "h": 40
  },
  "font_large_o_45": {
   "x": 54,
   "y": 304,
   "w": 24,
   "h": 40
  },
  "font_large_o_46": {
   "x": 362,
   "y": 304,
   "w": 16,
   "h": 40
  },
  "font_large_o_47": {
   "x": 740,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_48": {
   "x": 770,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_49": {
   "x": 800,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_50": {
   "x": 830,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_51": {
   "x": 860,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_52": {
   "x": 890,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_53": {
   "x": 920,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_54": {
   "x": 950,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_55": {
   "x": 980,
   "y": 132,
   "w": 28,
   "h": 40
  },
  "font_large_o_56": {
   "x": 2,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_57": {
   "x": 32,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_58": {
   "x": 380,
   "y": 304,
   "w": 16,
   "h": 40
  },
  "font_large_o_59": {
   "x": 398,
   "y": 304,
   "w": 16,
   "h": 40
  },
  "font_large_o_60": {
   "x": 80,
   "y": 304,
   "w": 24,
   "h": 40
  },
  "font_large_o_61": {
   "x": 106,
   "y": 304,
   "w": 24,
   "h": 40
  },
  "font_large_o_62": {
   "x": 132,
   "y": 304,
   "w": 24,
   "h": 40
  },
  "font_large_o_63": {
   "x": 62,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_64": {
   "x": 92,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_65": {
   "x": 122,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_66": {
   "x": 152,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_67": {
   "x": 182,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_68": {
   "x": 212,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_69": {
   "x": 242,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_70": {
   "x": 272,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_71": {
   "x": 302,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_72": {
   "x": 332,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_73": {
   "x": 224,
   "y": 304,
   "w": 20,
   "h": 40
  },
  "font_large_o_74": {
   "x": 362,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_75": {
   "x": 392,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_76": {
   "x": 422,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_77": {
   "x": 452,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_78": {
   "x": 482,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_79": {
   "x": 512,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_80": {
   "x": 542,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_81": {
   "x": 572,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_82": {
   "x": 602,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_83": {
   "x": 632,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_84": {
   "x": 662,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_85": {
   "x": 692,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_8592": {
   "x": 394,
   "y": 132,
   "w": 36,
   "h": 40
  },
  "font_large_o_8593": {
   "x": 722,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_8594": {
   "x": 432,
   "y": 132,
   "w": 36,
   "h": 40
  },
  "font_large_o_8595": {
   "x": 752,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_86": {
   "x": 782,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_87": {
   "x": 812,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_88": {
   "x": 842,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_89": {
   "x": 872,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_90": {
   "x": 902,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_91": {
   "x": 246,
   "y": 304,
   "w": 20,
   "h": 40
  },
  "font_large_o_92": {
   "x": 932,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_93": {
   "x": 268,
   "y": 304,
   "w": 20,
   "h": 40
  },
  "font_large_o_94": {
   "x": 962,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_95": {
   "x": 992,
   "y": 262,
   "w": 28,
   "h": 40
  },
  "font_large_o_96": {
   "x": 416,
   "y": 304,
   "w": 16,
   "h": 40
  },
  "font_large_o_97": {
   "x": 764,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_98": {
   "x": 778,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_large_o_99": {
   "x": 792,
   "y": 508,
   "w": 12,
   "h": 8
  },
  "font_small_100": {
   "x": 170,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_101": {
   "x": 184,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_102": {
   "x": 198,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_103": {
   "x": 212,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_104": {
   "x": 226,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_105": {
   "x": 292,
   "y": 508,
   "w": 4,
   "h": 24
  },
  "font_small_106": {
   "x": 212,
   "y": 508,
   "w": 8,
   "h": 24
  },
  "font_small_107": {
   "x": 240,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_108": {
   "x": 222,
   "y": 508,
   "w": 8,
   "h": 24
  },
  "font_small_109": {
   "x": 2,
   "y": 482,
   "w": 20,
   "h": 24
  },
  "font_small_110": {
   "x": 254,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_111": {
   "x": 268,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_112": {
   "x": 282,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_113": {
   "x": 296,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_114": {
   "x": 310,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_115": {
   "x": 324,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_116": {
   "x": 338,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_117": {
   "x": 352,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_118": {
   "x": 366,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_119": {
   "x": 24,
   "y": 482,
   "w": 20,
   "h": 24
  },
  "font_small_120": {
   "x": 380,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_121": {
   "x": 394,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_122": {
   "x": 408,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_123": {
   "x": 422,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_124": {
   "x": 298,
   "y": 508,
   "w": 4,
   "h": 24
  },
  "font_small_125": {
   "x": 436,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_126": {
   "x": 134,
   "y": 482,
   "w": 16,
   "h": 24
  },
  "font_small_183": {
   "x": 304,
   "y": 508,
   "w": 4,
   "h": 24
  },
  "font_small_215": {
   "x": 450,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_32": {
   "x": 232,
   "y": 508,
   "w": 8,
   "h": 24
  },
  "font_small_33": {
   "x": 310,
   "y": 508,
   "w": 4,
   "h": 24
  },
  "font_small_34": {
   "x": 464,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_35": {
   "x": 478,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_36": {
   "x": 492,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_37": {
   "x": 506,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_38": {
   "x": 520,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_39": {
   "x": 316,
   "y": 508,
   "w": 4,
   "h": 24
  },
  "font_small_40": {
   "x": 242,
   "y": 508,
   "w": 8,
   "h": 24
  },
  "font_small_41": {
   "x": 252,
   "y": 508,
   "w": 8,
   "h": 24
  },
  "font_small_42": {
   "x": 534,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_43": {
   "x": 548,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_44": {
   "x": 322,
   "y": 508,
   "w": 4,
   "h": 24
  },
  "font_small_45": {
   "x": 562,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_46": {
   "x": 328,
   "y": 508,
   "w": 4,
   "h": 24
  },
  "font_small_47": {
   "x": 576,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_48": {
   "x": 590,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_49": {
   "x": 604,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_50": {
   "x": 618,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_51": {
   "x": 632,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_52": {
   "x": 646,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_53": {
   "x": 660,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_54": {
   "x": 674,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_55": {
   "x": 688,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_56": {
   "x": 702,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_57": {
   "x": 716,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_58": {
   "x": 334,
   "y": 508,
   "w": 4,
   "h": 24
  },
  "font_small_59": {
   "x": 340,
   "y": 508,
   "w": 4,
   "h": 24
  },
  "font_small_60": {
   "x": 730,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_61": {
   "x": 744,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_62": {
   "x": 758,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_63": {
   "x": 772,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_64": {
   "x": 786,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_65": {
   "x": 800,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_66": {
   "x": 814,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_67": {
   "x": 828,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_68": {
   "x": 842,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_69": {
   "x": 856,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_70": {
   "x": 870,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_71": {
   "x": 884,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_72": {
   "x": 898,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_73": {
   "x": 912,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_74": {
   "x": 926,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_75": {
   "x": 940,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_76": {
   "x": 954,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_77": {
   "x": 46,
   "y": 482,
   "w": 20,
   "h": 24
  },
  "font_small_78": {
   "x": 152,
   "y": 482,
   "w": 16,
   "h": 24
  },
  "font_small_79": {
   "x": 968,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_80": {
   "x": 982,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_81": {
   "x": 996,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_82": {
   "x": 1010,
   "y": 482,
   "w": 12,
   "h": 24
  },
  "font_small_83": {
   "x": 2,
   "y": 508,
   "w": 12,
   "h": 24
  },
  "font_small_84": {
   "x": 16,
   "y": 508,
   "w": 12,
   "h": 24
  },
  "font_small_85": {
   "x": 30,
   "y": 508,
   "w": 12,
   "h": 24
  },
  "font_small_8592": {
   "x": 68,
   "y": 482,
   "w": 20,
   "h": 24
  },
  "font_small_8593": {
   "x": 44,
   "y": 508,
   "w": 12,
   "h": 24
  },
  "font_small_8594": {
   "x": 90,
   "y": 482,
   "w": 20,
   "h": 24
  },
  "font_small_8595": {
   "x": 58,
   "y": 508,
   "w": 12,
   "h": 24
  },
  "font_small_86": {
   "x": 72,
   "y": 508,
   "w": 12,
   "h": 24
  },
  "font_small_87": {
   "x": 112,
   "y": 482,
   "w": 20,
   "h": 24
  },
  "font_small_88": {
   "x": 86,
   "y": 508,
   "w": 12,
   "h": 24
  },
  "font_small_89": {
   "x": 100,
   "y": 508,
   "w": 12,
   "h": 24
  },
  "font_small_90": {
   "x": 114,
   "y": 508,
   "w": 12,
   "h": 24
  },
  "font_small_91": {
   "x": 262,
   "y": 508,
   "w": 8,
   "h": 24
  },
  "font_small_92": {
   "x": 128,
   "y": 508,
   "w": 12,
   "h": 24
  },
  "font_small_93": {
   "x": 272,
   "y": 508,
   "w": 8,
   "h": 24
  },
  "font_small_94": {
   "x": 142,
   "y": 508,
   "w": 12,
   "h": 24
  },
  "font_small_95": {
   "x": 156,
   "y": 508,
   "w": 12,
   "h": 24
  },
  "font_small_96": {
   "x": 282,
   "y": 508,
   "w": 8,
   "h": 24
  },
  "font_small_97": {
   "x": 170,
   "y": 508,
   "w": 12,
   "h": 24
  },
  "font_small_98": {
   "x": 184,
   "y": 508,
   "w": 12,
   "h": 24
  },
  "font_small_99": {
   "x": 198,
   "y": 508,
   "w": 12,
   "h": 24
  },
  "font_small_o_100": {
   "x": 662,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_small_o_101": {
   "x": 684,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_small_o_102": {
   "x": 706,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_small_o_103": {
   "x": 728,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_small_o_104": {
   "x": 750,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_small_o_105": {
   "x": 646,
   "y": 448,
   "w": 12,
   "h": 32
  },
  "font_small_o_106": {
   "x": 418,
   "y": 448,
   "w": 16,
   "h": 32
  },
  "font_small_o_107": {
   "x": 772,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_small_o_108": {
   "x": 436,
   "y": 448,
   "w": 16,
   "h": 32
  },
  "font_small_o_109": {
   "x": 300,
   "y": 346,
   "w": 28,
   "h": 32
  },
  "font_small_o_110": {
   "x": 794,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_small_o_111": {
   "x": 816,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_small_o_112": {
   "x": 838,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_small_o_113": {
   "x": 860,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_small_o_114": {
   "x": 882,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_small_o_115": {
   "x": 904,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_small_o_116": {
   "x": 926,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_small_o_117": {
   "x": 948,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_small_o_118": {
   "x": 970,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_small_o_119": {
   "x": 330,
   "y": 346,
   "w": 28,
   "h": 32
  },
  "font_small_o_120": {
   "x": 992,
   "y": 380,
   "w": 20,
   "h": 32
  },
  "font_small_o_121": {
   "x": 2,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_122": {
   "x": 24,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_123": {
   "x": 46,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_124": {
   "x": 660,
   "y": 448,
   "w": 12,
   "h": 32
  },
  "font_small_o_125": {
   "x": 68,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_126": {
   "x": 480,
   "y": 346,
   "w": 24,
   "h": 32
  },
  "font_small_o_183": {
   "x": 674,
   "y": 448,
   "w": 12,
   "h": 32
  },
  "font_small_o_215": {
   "x": 90,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_32": {
   "x": 454,
   "y": 448,
   "w": 16,
   "h": 32
  },
  "font_small_o_33": {
   "x": 688,
   "y": 448,
   "w": 12,
   "h": 32
  },
  "font_small_o_34": {
   "x": 112,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_35": {
   "x": 134,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_36": {
   "x": 156,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_37": {
   "x": 178,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_38": {
   "x": 200,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_39": {
   "x": 702,
   "y": 448,
   "w": 12,
   "h": 32
  },
  "font_small_o_40": {
   "x": 472,
   "y": 448,
   "w": 16,
   "h": 32
  },
  "font_small_o_41": {
   "x": 490,
   "y": 448,
   "w": 16,
   "h": 32
  },
  "font_small_o_42": {
   "x": 222,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_43": {
   "x": 244,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_44": {
   "x": 716,
   "y": 448,
   "w": 12,
   "h": 32
  },
  "font_small_o_45": {
   "x": 266,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_46": {
   "x": 730,
   "y": 448,
   "w": 12,
   "h": 32
  },
  "font_small_o_47": {
   "x": 288,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_48": {
   "x": 310,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_49": {
   "x": 332,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_50": {
   "x": 354,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_51": {
   "x": 376,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_52": {
   "x": 398,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_53": {
   "x": 420,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_54": {
   "x": 442,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_55": {
   "x": 464,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_56": {
   "x": 486,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_57": {
   "x": 508,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_58": {
   "x": 744,
   "y": 448,
   "w": 12,
   "h": 32
  },
  "font_small_o_59": {
   "x": 758,
   "y": 448,
   "w": 12,
   "h": 32
  },
  "font_small_o_60": {
   "x": 530,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_61": {
   "x": 552,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_62": {
   "x": 574,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_63": {
   "x": 596,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_64": {
   "x": 618,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_65": {
   "x": 640,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_66": {
   "x": 662,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_67": {
   "x": 684,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_68": {
   "x": 706,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_69": {
   "x": 728,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_70": {
   "x": 750,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_71": {
   "x": 772,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_72": {
   "x": 794,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_73": {
   "x": 816,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_74": {
   "x": 838,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_75": {
   "x": 860,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_76": {
   "x": 882,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_77": {
   "x": 360,
   "y": 346,
   "w": 28,
   "h": 32
  },
  "font_small_o_78": {
   "x": 506,
   "y": 346,
   "w": 24,
   "h": 32
  },
  "font_small_o_79": {
   "x": 904,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_80": {
   "x": 926,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_81": {
   "x": 948,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_82": {
   "x": 970,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_83": {
   "x": 992,
   "y": 414,
   "w": 20,
   "h": 32
  },
  "font_small_o_84": {
   "x": 2,
   "y": 448,
   "w": 20,
   "h": 32
  },
  "font_small_o_85": {
   "x": 24,
   "y": 448,
   "w": 20,
   "h": 32
  },
  "font_small_o_8592": {
   "x": 390,
   "y": 346,
   "w": 28,
   "h": 32
  },
  "font_small_o_8593": {
   "x": 46,
   "y": 448,
   "w": 20,
   "h": 32
  },
  "font_small_o_8594": {
   "x": 420,
   "y": 346,
   "w": 28,
   "h": 32
  },
  "font_small_o_8595": {
   "x": 68,
   "y": 448,
   "w": 20,
   "h": 32
  },
  "font_small_o_86": {
   "x": 90,
   "y": 448,
   "w": 20,
   "h": 32
  },
  "font_small_o_87": {
   "x": 450,
   "y": 346,
   "w": 28,
   "h": 32
  },
  "font_small_o_88": {
   "x": 112,
   "y": 448,
   "w": 20,
   "h": 32
  },
  "font_small_o_89": {
   "x": 134,
   "y": 448,
   "w": 20,
   "h": 32
  },
  "font_small_o_90": {
   "x": 156,
   "y": 448,
   "w": 20,
   "h": 32
  },
  "font_small_o_91": {
   "x": 508,
   "y": 448,
   "w": 16,
   "h": 32
  },
  "font_small_o_92": {
   "x": 178,
   "y": 448,
   "w": 20,
   "h": 32
  },
  "font_small_o_93": {
   "x": 526,
   "y": 448,
   "w": 16,
   "h": 32
  },
  "font_small_o_94": {
   "x": 200,
   "y": 448,
   "w": 20,
   "h": 32
  },
  "font_small_o_95": {
   "x": 222,
   "y": 448,
   "w": 20,
   "h": 32
  },
  "font_small_o_96": {
   "x": 544,
   "y": 448,
   "w": 16,
   "h": 32
  },
  "font_small_o_97": {
   "x": 244,
   "y": 448,
   "w": 20,
   "h": 32
  },
  "font_small_o_98": {
   "x": 266,
   "y": 448,
   "w": 20,
   "h": 32
  },
  "font_small_o_99": {
   "x": 288,
   "y": 448,
   "w": 20,
   "h": 32
  },
  "hatch": {
   "x": 448,
   "y": 304,
   "w": 32,
   "h": 32
  },
  "icon_item_paint": {
   "x": 482,
   "y": 304,
   "w": 32,
   "h": 32
  },
  "icon_item_shuffle": {
   "x": 516,
   "y": 304,
   "w": 32,
   "h": 32
  },
  "icon_item_stopwatch": {
   "x": 550,
   "y": 304,
   "w": 32,
   "h": 32
  },
  "icon_item_sweep": {
   "x": 584,
   "y": 304,
   "w": 32,
   "h": 32
  },
  "icon_misc_clock": {
   "x": 618,
   "y": 304,
   "w": 32,
   "h": 32
  },
  "icon_misc_coin": {
   "x": 652,
   "y": 304,
   "w": 32,
   "h": 32
  },
  "icon_misc_item": {
   "x": 686,
   "y": 304,
   "w": 32,
   "h": 32
  },
  "icon_misc_lock": {
   "x": 720,
   "y": 304,
   "w": 32,
   "h": 32
  },
  "icon_misc_relic": {
   "x": 754,
   "y": 304,
   "w": 32,
   "h": 32
  },
  "icon_misc_star": {
   "x": 788,
   "y": 304,
   "w": 32,
   "h": 32
  },
  "icon_relic_avalanche": {
   "x": 822,
   "y": 304,
   "w": 32,
   "h": 32
  },
  "icon_relic_deep-pockets": {
   "x": 856,
   "y": 304,
   "w": 32,
   "h": 32
  },
  "icon_relic_midas": {
   "x": 890,
   "y": 304,
   "w": 32,
   "h": 32
  },
  "icon_relic_monochrome": {
   "x": 924,
   "y": 304,
   "w": 32,
   "h": 32
  },
  "icon_relic_prospector": {
   "x": 958,
   "y": 304,
   "w": 32,
   "h": 32
  },
  "icon_relic_sandglass": {
   "x": 2,
   "y": 346,
   "w": 32,
   "h": 32
  },
  "icon_relic_spyglass": {
   "x": 36,
   "y": 346,
   "w": 32,
   "h": 32
  },
  "icon_relic_thrill-seeker": {
   "x": 70,
   "y": 346,
   "w": 32,
   "h": 32
  },
  "icon_typing_golden": {
   "x": 104,
   "y": 346,
   "w": 32,
   "h": 32
  },
  "icon_typing_heavy": {
   "x": 138,
   "y": 346,
   "w": 32,
   "h": 32
  },
  "icon_typing_hourglass": {
   "x": 172,
   "y": 346,
   "w": 32,
   "h": 32
  },
  "icon_typing_steel": {
   "x": 206,
   "y": 346,
   "w": 32,
   "h": 32
  },
  "nine_banner": {
   "x": 346,
   "y": 508,
   "w": 17,
   "h": 17,
   "slice": 8
  },
  "nine_board": {
   "x": 858,
   "y": 448,
   "w": 25,
   "h": 25,
   "slice": 12
  },
  "nine_card": {
   "x": 885,
   "y": 448,
   "w": 25,
   "h": 25,
   "slice": 12
  },
  "nine_chip": {
   "x": 365,
   "y": 508,
   "w": 17,
   "h": 17,
   "slice": 8
  },
  "nine_cursor": {
   "x": 912,
   "y": 448,
   "w": 25,
   "h": 25,
   "slice": 12
  },
  "nine_gold": {
   "x": 939,
   "y": 448,
   "w": 25,
   "h": 25,
   "slice": 12
  },
  "nine_panel": {
   "x": 966,
   "y": 448,
   "w": 25,
   "h": 25,
   "slice": 12
  },
  "nine_panelDark": {
   "x": 993,
   "y": 448,
   "w": 25,
   "h": 25,
   "slice": 12
  },
  "nine_track": {
   "x": 431,
   "y": 508,
   "w": 9,
   "h": 9,
   "slice": 4
  },
  "nine_well": {
   "x": 384,
   "y": 508,
   "w": 17,
   "h": 17,
   "slice": 8
  },
  "noSwap": {
   "x": 328,
   "y": 132,
   "w": 64,
   "h": 48
  },
  "px": {
   "x": 403,
   "y": 508,
   "w": 12,
   "h": 12
  },
  "spark": {
   "x": 417,
   "y": 508,
   "w": 12,
   "h": 12
  }
 }
}
`,Hy=`data:image/png;base64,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`,Uy=`{
 "width": 512,
 "height": 256,
 "frames": {
  "crack": {
   "x": 2,
   "y": 2,
   "w": 32,
   "h": 32
  },
  "ghost_6_blue": {
   "x": 104,
   "y": 104,
   "w": 24,
   "h": 24
  },
  "ghost_6_green": {
   "x": 130,
   "y": 104,
   "w": 24,
   "h": 24
  },
  "ghost_6_orange": {
   "x": 156,
   "y": 104,
   "w": 24,
   "h": 24
  },
  "ghost_6_purple": {
   "x": 182,
   "y": 104,
   "w": 24,
   "h": 24
  },
  "ghost_6_red": {
   "x": 208,
   "y": 104,
   "w": 24,
   "h": 24
  },
  "ghost_6_yellow": {
   "x": 234,
   "y": 104,
   "w": 24,
   "h": 24
  },
  "ghost_8_blue": {
   "x": 36,
   "y": 2,
   "w": 32,
   "h": 32
  },
  "ghost_8_green": {
   "x": 70,
   "y": 2,
   "w": 32,
   "h": 32
  },
  "ghost_8_orange": {
   "x": 104,
   "y": 2,
   "w": 32,
   "h": 32
  },
  "ghost_8_purple": {
   "x": 138,
   "y": 2,
   "w": 32,
   "h": 32
  },
  "ghost_8_red": {
   "x": 172,
   "y": 2,
   "w": 32,
   "h": 32
  },
  "ghost_8_yellow": {
   "x": 206,
   "y": 2,
   "w": 32,
   "h": 32
  },
  "overlay_arrow_6": {
   "x": 260,
   "y": 104,
   "w": 24,
   "h": 24
  },
  "overlay_arrow_8": {
   "x": 240,
   "y": 2,
   "w": 32,
   "h": 32
  },
  "overlay_glass_6": {
   "x": 286,
   "y": 104,
   "w": 24,
   "h": 24
  },
  "overlay_glass_8": {
   "x": 274,
   "y": 2,
   "w": 32,
   "h": 32
  },
  "overlay_hourglass_6": {
   "x": 312,
   "y": 104,
   "w": 24,
   "h": 24
  },
  "overlay_hourglass_8": {
   "x": 308,
   "y": 2,
   "w": 32,
   "h": 32
  },
  "overlay_rivets_6": {
   "x": 338,
   "y": 104,
   "w": 24,
   "h": 24
  },
  "overlay_rivets_8": {
   "x": 342,
   "y": 2,
   "w": 32,
   "h": 32
  },
  "overlay_shimmer_6": {
   "x": 364,
   "y": 104,
   "w": 24,
   "h": 24
  },
  "overlay_shimmer_8": {
   "x": 376,
   "y": 2,
   "w": 32,
   "h": 32
  },
  "overlay_weight_6": {
   "x": 390,
   "y": 104,
   "w": 24,
   "h": 24
  },
  "overlay_weight_8": {
   "x": 410,
   "y": 2,
   "w": 32,
   "h": 32
  },
  "shadow_6_blue": {
   "x": 416,
   "y": 104,
   "w": 24,
   "h": 24
  },
  "shadow_6_green": {
   "x": 442,
   "y": 104,
   "w": 24,
   "h": 24
  },
  "shadow_6_orange": {
   "x": 468,
   "y": 104,
   "w": 24,
   "h": 24
  },
  "shadow_6_purple": {
   "x": 2,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "shadow_6_red": {
   "x": 28,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "shadow_6_yellow": {
   "x": 54,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "shadow_8_blue": {
   "x": 444,
   "y": 2,
   "w": 32,
   "h": 32
  },
  "shadow_8_green": {
   "x": 478,
   "y": 2,
   "w": 32,
   "h": 32
  },
  "shadow_8_orange": {
   "x": 2,
   "y": 36,
   "w": 32,
   "h": 32
  },
  "shadow_8_purple": {
   "x": 36,
   "y": 36,
   "w": 32,
   "h": 32
  },
  "shadow_8_red": {
   "x": 70,
   "y": 36,
   "w": 32,
   "h": 32
  },
  "shadow_8_yellow": {
   "x": 104,
   "y": 36,
   "w": 32,
   "h": 32
  },
  "shard_0": {
   "x": 255,
   "y": 164,
   "w": 6,
   "h": 6
  },
  "shard_1": {
   "x": 263,
   "y": 164,
   "w": 6,
   "h": 6
  },
  "shard_2": {
   "x": 271,
   "y": 164,
   "w": 6,
   "h": 6
  },
  "shard_3": {
   "x": 279,
   "y": 164,
   "w": 6,
   "h": 6
  },
  "shine_6_0": {
   "x": 80,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "shine_6_1": {
   "x": 106,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "shine_6_10": {
   "x": 132,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "shine_6_11": {
   "x": 158,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "shine_6_2": {
   "x": 184,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "shine_6_3": {
   "x": 210,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "shine_6_4": {
   "x": 236,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "shine_6_5": {
   "x": 262,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "shine_6_6": {
   "x": 288,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "shine_6_7": {
   "x": 314,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "shine_6_8": {
   "x": 340,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "shine_6_9": {
   "x": 366,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "shine_8_0": {
   "x": 138,
   "y": 36,
   "w": 32,
   "h": 32
  },
  "shine_8_1": {
   "x": 172,
   "y": 36,
   "w": 32,
   "h": 32
  },
  "shine_8_10": {
   "x": 206,
   "y": 36,
   "w": 32,
   "h": 32
  },
  "shine_8_11": {
   "x": 240,
   "y": 36,
   "w": 32,
   "h": 32
  },
  "shine_8_12": {
   "x": 274,
   "y": 36,
   "w": 32,
   "h": 32
  },
  "shine_8_13": {
   "x": 308,
   "y": 36,
   "w": 32,
   "h": 32
  },
  "shine_8_14": {
   "x": 342,
   "y": 36,
   "w": 32,
   "h": 32
  },
  "shine_8_15": {
   "x": 376,
   "y": 36,
   "w": 32,
   "h": 32
  },
  "shine_8_2": {
   "x": 410,
   "y": 36,
   "w": 32,
   "h": 32
  },
  "shine_8_3": {
   "x": 444,
   "y": 36,
   "w": 32,
   "h": 32
  },
  "shine_8_4": {
   "x": 478,
   "y": 36,
   "w": 32,
   "h": 32
  },
  "shine_8_5": {
   "x": 2,
   "y": 70,
   "w": 32,
   "h": 32
  },
  "shine_8_6": {
   "x": 36,
   "y": 70,
   "w": 32,
   "h": 32
  },
  "shine_8_7": {
   "x": 70,
   "y": 70,
   "w": 32,
   "h": 32
  },
  "shine_8_8": {
   "x": 104,
   "y": 70,
   "w": 32,
   "h": 32
  },
  "shine_8_9": {
   "x": 138,
   "y": 70,
   "w": 32,
   "h": 32
  },
  "sparkle": {
   "x": 236,
   "y": 164,
   "w": 17,
   "h": 17
  },
  "temp_6": {
   "x": 392,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "temp_8": {
   "x": 172,
   "y": 70,
   "w": 32,
   "h": 32
  },
  "tile_6_blue": {
   "x": 418,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "tile_6_crystal": {
   "x": 444,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "tile_6_garbage": {
   "x": 470,
   "y": 138,
   "w": 24,
   "h": 24
  },
  "tile_6_green": {
   "x": 2,
   "y": 164,
   "w": 24,
   "h": 24
  },
  "tile_6_lava": {
   "x": 28,
   "y": 164,
   "w": 24,
   "h": 24
  },
  "tile_6_orange": {
   "x": 54,
   "y": 164,
   "w": 24,
   "h": 24
  },
  "tile_6_ore": {
   "x": 80,
   "y": 164,
   "w": 24,
   "h": 24
  },
  "tile_6_purple": {
   "x": 106,
   "y": 164,
   "w": 24,
   "h": 24
  },
  "tile_6_red": {
   "x": 132,
   "y": 164,
   "w": 24,
   "h": 24
  },
  "tile_6_rock": {
   "x": 158,
   "y": 164,
   "w": 24,
   "h": 24
  },
  "tile_6_stone": {
   "x": 184,
   "y": 164,
   "w": 24,
   "h": 24
  },
  "tile_6_yellow": {
   "x": 210,
   "y": 164,
   "w": 24,
   "h": 24
  },
  "tile_8_blue": {
   "x": 206,
   "y": 70,
   "w": 32,
   "h": 32
  },
  "tile_8_crystal": {
   "x": 240,
   "y": 70,
   "w": 32,
   "h": 32
  },
  "tile_8_garbage": {
   "x": 274,
   "y": 70,
   "w": 32,
   "h": 32
  },
  "tile_8_green": {
   "x": 308,
   "y": 70,
   "w": 32,
   "h": 32
  },
  "tile_8_lava": {
   "x": 342,
   "y": 70,
   "w": 32,
   "h": 32
  },
  "tile_8_orange": {
   "x": 376,
   "y": 70,
   "w": 32,
   "h": 32
  },
  "tile_8_ore": {
   "x": 410,
   "y": 70,
   "w": 32,
   "h": 32
  },
  "tile_8_purple": {
   "x": 444,
   "y": 70,
   "w": 32,
   "h": 32
  },
  "tile_8_red": {
   "x": 478,
   "y": 70,
   "w": 32,
   "h": 32
  },
  "tile_8_rock": {
   "x": 2,
   "y": 104,
   "w": 32,
   "h": 32
  },
  "tile_8_stone": {
   "x": 36,
   "y": 104,
   "w": 32,
   "h": 32
  },
  "tile_8_yellow": {
   "x": 70,
   "y": 104,
   "w": 32,
   "h": 32
  }
 }
}
`;function Wy(){return JSON.parse(Vy)}function Gy(){return JSON.parse(Uy)}var Ky=class e{data;px;tiles;glyphs;nines;textures=new Map;constructor(e,t,n,r){this.data=t;for(let[n,r]of Object.entries(t.frames))this.textures.set(n,this.cut(e,r.x,r.y,r.w,r.h));for(let[e,t]of Object.entries(r.frames))this.textures.set(e,this.cut(n,t.x,t.y,t.w,t.h));let i=this.frameData(`px`);this.px=this.cut(e,i.x+1,i.y+1,1,1);let a=e=>({base:Object.fromEntries(Cm.map(t=>[t,this.frame(km(e,t))])),overlay:Object.fromEntries(wm.map(t=>[t,this.frame(Am(e,t))])),shine:Array.from({length:Mm(e)},(t,n)=>this.frame(jm(e,n-1))),ghost:Object.fromEntries(L.map(t=>[t,this.frame(Nm(e,t))])),shadow:Object.fromEntries(L.map(t=>[t,this.frame(Pm(e,t))])),temp:this.frame(Fm(e))});this.tiles={8:a(8),6:a(6)};let o=(e,t)=>new Map(sm.map(n=>[n,this.frame(zm(e,n,t))]));this.glyphs={small:{plain:o(`small`,!1),outlined:o(`small`,!0)},large:{plain:o(`large`,!1),outlined:o(`large`,!0)}},this.nines=Object.fromEntries(Tm.map(t=>[t,this.nineParts(e,t)]))}static async load(){let t=new Image;t.src=By;let n=new Image;n.src=Hy,await Promise.all([t.decode(),n.decode()]);let r=new pc({resource:t,scaleMode:`linear`,resolution:1}),i=new pc({resource:n,scaleMode:`linear`,resolution:1});return new e(r,Wy(),i,Gy())}frame(e){let t=this.textures.get(e);if(!t)throw Error(`Atlas has no frame "${e}"; run npm run atlas`);return t}has(e){return this.textures.has(e)}portrait(e,t){let n=Im(e,t);return this.textures.get(n)??this.frame(Im(`boss_generic`,t))}frameData(e){let t=this.data.frames[e];if(!t)throw Error(`Atlas has no frame "${e}"; run npm run atlas`);return t}cut(e,t,n,r,i){return new N({source:e,frame:new pn(t,n,r,i)})}nineParts(e,t){let n=this.frameData(Lm(t)),r=n.slice??1,i=[],a=[0,r,r+1],o=[r,1,r];for(let t=0;t<3;t++)for(let r=0;r<3;r++)i.push(this.cut(e,n.x+(a[r]??0),n.y+(a[t]??0),o[r]??1,o[t]??1));return{corner:r/4,parts:i}}};function qy(e,t){if(ym(e,`small`)<=t)return e;let n=e.split(/\s+/).filter(e=>ym(e,`small`)<=t).reduce((e,t)=>t.length>e.length?t:e,``);return n.length>=4?n:`${Sm(e,`small`,t-2)}.`}var Jy=76+o1+5,Yy=18,Xy=1,Zy=2,Qy=5,$y=Math.floor(208/Qy),e2=Jy+Yy+3,t2=14,n2=e2+t2+3,r2=[`1`,`2`],i2=new Set(Em),a2=new Set(Dm),o2=class{labels=new Map;draw(e,t,n,r){let i=e.atlas;for(let a=0;a<10;a++){let o=t.relics[a],s=o?n.relics[o.relicId]:void 0,c=Zy+a%Qy*($y+Xy),l=r+Jy+Math.floor(a/Qy)*19;if(!s){a<Qy&&(Oh(e,c,l,$y,Yy,.7),e.nine(`well`,c,l,$y,Yy,U,.45));continue}Eh(e,c,l,$y,Yy),e.nine(`chip`,c,l,$y,Yy),e.rect(c+1,l+2,1,14,os[s.theme]);let u=i2.has(s.id)?i.frame(Rm(`relic`,s.id)):i.frame(Rm(`misc`,`relic`));e.draw(u,c+Math.floor(($y-8)/2),l+2),e.text(this.label(s),c+$y/2,l+11,`small`,z.white,.5,1,W.Shadow)}for(let a=0;a<t.consumableSlots.length&&a<r2.length;a++){let o=t.consumableSlots[a],s=Zy+a*107,c=r+e2;if(Eh(e,s,c,105,t2),Oh(e,s,c,105,t2),e.nine(o?`panel`:`well`,s,c,105,t2,U,o?1:.6),e.nine(`chip`,s+2,c+2,10,10),e.text(r2[a]??``,s+7,c+4,`small`,z.goldLight,.5),!o){e.text(`empty`,s+16,c+4,`small`,z.frame);continue}let l=a2.has(o)?i.frame(Rm(`item`,o)):i.frame(Rm(`misc`,`item`));e.draw(l,s+15,c+3),e.text(n.consumables[o]?.name??o,s+26,c+4,`small`,z.white,0,1,W.Shadow)}}label(e){let t=this.labels.get(e.id);return t===void 0&&(t=qy(e.name,$y-4),this.labels.set(e.id,t)),t}},s2=1625,c2={ptsMs:240,multStepMs:150,totalGapMs:110,maxRevealMs:760,minMultStepMs:60,quickFactor:.25,tickMs:45,multFlashMs:110},l2=[.15,.3,.6,1.2],u2=1e3,d2=[z.white,z.gold,z.goldLight,0xff9a3c,z.white],f2=[z.warn,0xff9a3c,z.gold,z.good,z.cyan,z.magenta],p2=70,m2=1250,h2=300,g2=160,_2=10,v2=4,y2=16,b2=80,x2=25,S2={x:90,y:92},C2=5,w2=4,T2=9,E2=2e3,D2=3,O2=44,k2=208,A2=6;function j2(e){return e.toLocaleString(`en-US`,{maximumFractionDigits:2})}function M2(e){let t=e.pts.reduce((e,t)=>e+t.amount,0),n=e.mult.reduce((e,t)=>e+t.amount,0),r=e.forgeMultiplier??1,i=(1+n)*e.rowCountMultiplier*r,a=[],o=1,s=e.mult.map(e=>(o+=e.amount,a.push(j2(o)),{text:`${e.label} +${j2(e.amount)} mult`,kind:`mult`,step:a.length-1}));e.rowCountMultiplier!==1&&(o*=e.rowCountMultiplier,a.push(j2(o)),s.push({text:`${e.rowsCleared} rows ×${j2(e.rowCountMultiplier)}`,kind:`rows`,step:a.length-1}));let c=[];r!==1&&(a.push(j2(i)),c.push({text:`FORGED ×${j2(r)}`,kind:`forge`,step:a.length-1}));let l=[...c,...e.pts.map(e=>({text:`${e.label} +${j2(e.amount)}`,kind:`pts`})),...s];return{pts:j2(t),mult:j2(i),total:j2(e.total),sources:l,ptsValue:t,multSteps:a}}function N2(e,t){let n=t?c2.quickFactor:1,r=c2.maxRevealMs-c2.ptsMs-c2.totalGapMs,i=e>0?Math.max(c2.minMultStepMs,Math.min(c2.multStepMs,r/e)):0,a=c2.ptsMs*n,o=Array.from({length:e},(e,t)=>Math.round(a+(t+1)*i*n));return{ptsEnd:a,multAt:o,totalAt:Math.round((o[o.length-1]??a)+c2.totalGapMs*n),ticks:t?0:Math.floor(c2.ptsMs/c2.tickMs)}}function P2(e,t,n){let r=e/(t>0?t:u2),i=0;for(let e of l2)r>=e&&i++;return Math.max(i,n>=4?2:+(n>=2))}function F2(e,t,n){if(n<=0||t>=n)return e;let r=Math.max(0,t/n);return Math.round(e*(1-(1-r)*(1-r)))}function I2(e){return e>=3?3:2}function L2(e){let t=M2(e);return{headline:`${t.pts} × ${t.mult} = ${t.total}`,lines:t.sources.map(e=>e.text)}}function R2(e,t,n){return e>=t?0:n>0?Math.min(1,(t-e)/n):1}function z2(e,t,n=D2){if(t||e>=140)return n;let r=1-Math.max(0,e)/140;return n+Math.round(2*r)}var B2=class{pool=Array.from({length:T2},()=>({isLive:!1,isBreakdown:!1,isLeaving:!1,age:0,life:0,rise:0,x:0,y:0,text:``,parts:null,width:0,tier:0,plan:{ptsEnd:0,multAt:[],totalAt:0,ticks:0},shownPts:0,ptsText:``,isBanner:!1,subtext:``,color:z.gold,restScale:D2}));onBeat=null;target=0;originX=S2.x;isReducedMotion=!1;setOriginX(e=S2.x){this.originX=e}setReducedMotion(e){this.isReducedMotion=e}setTarget(e){this.target=e}isRevealing(){return this.pool.some(e=>e.isLive&&e.isBreakdown&&!e.isLeaving&&e.age<e.plan.totalAt)}showBreakdown(e,t=!1){for(let e=0;e<this.pool.length;e++){let t=this.pool[e];t.isLive&&t.isBreakdown&&!t.isLeaving&&(t.isLeaving=!0,t.y=this.currentY(t),t.age=0,t.life=g2,t.rise=_2)}let n=M2(e),r=this.take(),i=P2(e.total,this.target,e.rowsCleared),a=ym(`${n.pts} × ${n.mult}`,`large`),o=ym(n.total,`large`)*I2(i),s=N2(n.multSteps.length,t),c=Math.max(a,o);for(let e=0;e<Math.min(n.sources.length,C2);e++)c=Math.max(c,ym(n.sources[e]?.text??``,`small`));Object.assign(r,{isBreakdown:!0,life:s.totalAt+s2,rise:this.isReducedMotion?0:v2,x:this.originX,y:S2.y,text:n.sources.length>C2?`+${n.sources.length-C2} more`:``,parts:n,width:c+8+2,tier:i,plan:s,shownPts:s.ptsEnd>0?0:n.ptsValue,ptsText:s.ptsEnd>0?`0`:n.pts,isBanner:!1,subtext:``})}showBanner(e,t,n=z.gold,r=this.originX){for(let e of this.pool)e.isLive&&e.isBanner&&(e.isLive=!1);let i=this.take();Object.assign(i,{isBreakdown:!1,life:E2,rise:this.isReducedMotion?0:A2,x:r,y:O2,text:e,parts:null,width:0,tier:0,isBanner:!0,subtext:t,color:n,restScale:Math.max(1,Math.min(D2,Math.floor(k2/Math.max(1,ym(e,`large`)))))})}showEffect(e){let t=this.take();Object.assign(t,{isBreakdown:!1,life:m2,rise:this.isReducedMotion?0:y2,x:this.originX,y:S2.y+86,text:e,parts:null,width:0,tier:0,isBanner:!1,subtext:``})}clear(){for(let e of this.pool)e.isLive=!1}update(e){for(let t=0;t<this.pool.length;t++){let n=this.pool[t];if(!n.isLive)continue;let r=n.age;n.age+=e,n.isBreakdown&&!n.isLeaving&&this.fireBeats(n,r,n.age),n.age>=n.life&&(n.isLive=!1)}}fireBeats(e,t,n){let r=this.onBeat,i=e.plan;if(r){for(let e=0;e<i.ticks;e++){let a=e*i.ptsEnd/i.ticks;a>=t&&a<n&&!(e===0&&t>0)&&r({kind:`tick`,index:e})}i.multAt.forEach((e,i)=>{e>t&&e<=n&&r({kind:`mult`,index:i})}),i.totalAt>t&&i.totalAt<=n&&r({kind:`total`,tier:e.tier,x:e.x,y:e.y+w2+10+8})}}draw(e){for(let t=0;t<this.pool.length;t++){let n=this.pool[t];if(!n.isLive)continue;let r=R2(n.age,n.life,n.isLeaving?n.life:h2)*(n.isLeaving?.5:1),i=this.currentY(n);n.parts?this.drawBreakdown(e,n,n.parts,i,r):n.isBanner?this.drawBanner(e,n,i,r):e.text(n.text,n.x,i,`small`,z.goldLight,.5,2,W.Outline,r)}}drawBreakdown(e,t,n,r,i){let a=t.plan,o=t.isLeaving?1/0:t.age,s=Math.min(n.sources.length,C2),c=+(n.sources.length>C2),l=am.small.lineHeight,u=I2(t.tier),d=8*u,f=17+d+(s+c)*l+(s>0?2:0),p=Math.round(t.x-t.width/2);e.nine(`panelDark`,p,r,t.width,f,0xffffff,.88*i);let m=F2(n.ptsValue,o,a.ptsEnd);m!==t.shownPts&&(t.shownPts=m,t.ptsText=m===n.ptsValue?n.pts:j2(m));let h=0;for(;h<a.multAt.length&&(a.multAt[h]??0)<=o;)h++;let g=n.multSteps.length===0?n.mult:h===0?`1`:n.multSteps[h-1]??n.mult,_=h>0&&!this.isReducedMotion&&o-(a.multAt[h-1]??0)<c2.multFlashMs,v=ym(t.ptsText,`large`),y=ym(` × `,`large`),b=ym(g,`large`),x=Math.round(t.x-(v+y+b+2)/2),S=r+w2;if(x+=e.text(t.ptsText,x,S,`large`,z.cyan,0,1,W.Outline,i)+1,x+=e.text(` × `,x,S,`large`,z.white,0,1,W.Outline,i)+1,e.text(g,x,S-+!!_,`large`,_?z.white:z.warn,0,1,W.Outline,i),o>=a.totalAt){let r=o-a.totalAt,s=!this.isReducedMotion&&r<b2+t.tier*x2?t.tier>=4?2:1:0,c=t.tier>=4?f2[Math.floor(r/p2)%f2.length]??z.white:d2[t.tier]??z.white;e.text(n.total,t.x,S+10-s*4,`large`,c,.5,u+s,W.Outline,i)}let C=n.sources.filter(e=>e.kind===`pts`).length,ee=S+10+d+2;for(let r=0;r<s;r++){let s=n.sources[r];if(!s)continue;let c=s.step;if(o>=(c===void 0?r*a.ptsEnd/Math.max(1,C):a.multAt[c]??a.totalAt)){let n=s.kind===`pts`?0xa8e8ff:s.kind===`mult`?z.warnHot:s.kind===`forge`?z.gold:z.goldLight;e.text(s.text,t.x,ee,`small`,n,.5,1,W.Outline,i)}ee+=l}c&&o>=a.totalAt&&e.text(t.text,t.x,ee,`small`,z.mist,.5,1,W.Outline,i)}drawBanner(e,t,n,r){let i=z2(t.age,this.isReducedMotion,t.restScale),a=am.large.lineHeight*i,o=am.large.lineHeight*t.restScale,s=Math.round(n+(o-a)/2),c=!this.isReducedMotion&&t.age<200&&Math.floor(t.age/40)%2==0;e.text(t.text,t.x,s,`large`,c?z.white:t.color,.5,i,W.Outline,r),t.subtext&&e.text(t.subtext,t.x,n+o+2,`small`,z.goldLight,.5,2,W.Outline,r)}currentY(e){let t=e.life>0?Math.min(1,e.age/e.life):0;return Math.round(e.y-e.rise*t)}take(){let e=this.pool.find(e=>!e.isLive);return e||=this.pool.reduce((e,t)=>t.age/t.life>e.age/e.life?t:e),e.isLive=!0,e.isLeaving=!1,e.age=0,e}},V2=90,H2=1.25,U2=150,W2=50,G2=30,K2=480,q2=110,J2=.4,Y2=8,X2=900,Z2=140,Q2=150,$2=60,e4=100,t4=22,n4=250;function r4(e){return Math.min(1,Math.max(0,e))}var i4={phase:`empty`,progress:0,squares:0,flicker:0,chars:0,reelStep:0,pop:0,price:0,detailChars:0},a4={...i4,phase:`done`,progress:1,pop:0,price:1},o4=class{isReroll;reelNames;elapsed=0;isSkipped;times;headingStarts;headingLengths;lockTimes;goodsAt;readyAt;totalMs;constructor(e,t={}){let n=t.isReroll??!1;this.isReroll=n,this.isSkipped=t.isReducedMotion??!1,this.reelNames=t.reelNames??[];let r=n?H2:1,i=e=>e/r;this.goodsAt=n?140:450;let a=0,o=0,s=0,c=this.goodsAt,l=[];this.times=e.map((e,t)=>e.slots.map((e,n)=>{let r,u,d,f;switch(e.style){case`card`:r=this.goodsAt+i(a++*U2),u=r+i(110+Math.max(1,e.size)*45),d=u+i(80),f=Math.max(u+i(160),d+i(e.detail*G2));break;case`line`:r=this.goodsAt+i(K2+o++*q2),u=r+i(90+e.size*16),d=r+i(90+J2*e.size*16),f=Math.max(u+i(160),d+i(e.detail*Y2));break;case`service`:r=this.goodsAt+i(X2+s++*Z2),u=r+i(610),d=u,f=Math.max(u+i(160),d+i(e.detail*Y2));break;case`fade`:return l.push([t,n]),{style:e.style,start:0,lock:0,detailStart:0,end:0}}return c=Math.max(c,u),{style:e.style,start:r,lock:u,detailStart:d,end:f}}));let u=Math.max(this.goodsAt,c-i(e4));l.forEach(([e,t],n)=>{let r=u+i(n*$2),a=r+i(Q2),o=this.times[e];o&&(o[t]={style:`fade`,start:r,lock:a,detailStart:a,end:a})});let d=this.times.flat();this.lockTimes=d.filter(e=>e.style!==`fade`).map(e=>e.lock),this.lockTimes.sort((e,t)=>e-t),this.readyAt=Math.max(u,...d.filter(e=>e.style===`fade`).map(e=>e.end)),this.totalMs=Math.max(this.readyAt,...d.map(e=>e.end)),this.headingLengths=e.map(e=>e.heading),this.headingStarts=e.map((e,t)=>e.heading>0?this.times[t]?.[0]?.start??this.goodsAt:null)}get time(){return this.elapsed}get isDone(){return this.isSkipped||this.elapsed>=this.totalMs}skip(){this.isSkipped=!0}update(e){if(e<=0||this.isDone)return[];let t=this.elapsed;return this.elapsed=Math.min(this.totalMs,t+e),this.cuesBetween(t,this.elapsed)}cuesBetween(e,t){let n=this.lockTimes.length,r=this.lockTimes.map((e,t)=>[e,{kind:`lock`,step:t+1,steps:n}]);return this.isReroll||r.push([150,{kind:`shutter`,step:0,steps:n}]),r.push([this.readyAt,{kind:`done`,step:n,steps:n}]),r.sort((e,t)=>e[0]-t[0]),r.filter(([n])=>n>e&&n<=t).map(([,e])=>e)}shutterOpen(){return this.isReroll||this.isDone?1:Sv((this.elapsed-150)/420)}isSignOpen(){return this.elapsed>=V2}clearSweep(){return!this.isReroll||this.isDone||this.elapsed>=140?null:this.elapsed/140}heading(e){let t=this.headingStarts[e];if(this.isDone||t==null)return{phase:`done`,chars:0,rule:1};let n=this.elapsed-t,r=this.headingLengths[e]??0;return n<0?{phase:`hidden`,chars:0,rule:0}:n>=Math.max(r*t4,n4)?{phase:`done`,chars:r,rule:1}:{phase:`decoding`,chars:Math.floor(n/t4),rule:Sv(n/n4)}}pose(e,t){let n=this.times[e]?.[t];if(!n||this.isDone)return a4;let r=this.elapsed;if(r>=n.end)return a4;if(r<n.start)return i4;let i=this.isReroll?H2:1,a=(r-n.start)*i,o=r<n.detailStart?0:Math.floor((r-n.detailStart)*i/(n.style===`card`?G2:Y2)),s={...i4,detailChars:o};if(r>=n.lock){let e=(r-n.lock)*i;return n.style===`fade`?a4:{...s,phase:`locked`,progress:1,pop:r4(1-e/140),price:r4(e/160)}}switch(n.style){case`card`:return a<110?{...s,phase:`flip`,progress:a/110}:{...s,phase:`grow`,squares:Math.floor((a-110)/45)+1,flicker:Math.floor(a/W2)+t};case`line`:return a<90?{...s,phase:`wipe`,progress:Sv(a/90)}:{...s,phase:`decode`,chars:Math.floor((a-90)/16)};case`service`:{if(a<90)return{...s,phase:`wipe`,progress:Sv(a/90)};let e=r4((a-90)/520);return{...s,phase:`reel`,progress:e,reelStep:Math.floor(14*Sv(e))}}case`fade`:return{...s,phase:`fade`,progress:r4(a/Q2)}}}},X={title:`large`,body:`small`,small:`small`},s4=4,c4=17,l4=11,u4=2,d4=50,f4=10,p4=7,m4=17,h4=24;function g4(e,t){let n=c4+e*9+u4,r=t-14-u4;return{titleTop:s4,headerTop:c4,listTop:n,listHeight:r-u4-n,footerTop:r}}function _4(e,t){return xm(e,X.small,t-8)}function v4(e,t){switch(e.kind){case`card`:return d4;case`line`:return f4+_4(e.detail,t).length*p4+u4+1;case`deck`:return f4+_4(e.detail,t).length*p4+22+u4+1;case`chip`:return m4;case`swatch`:return h4}}function y4(e,t){let n=[],r=0;for(let i of e){let e=null;i.heading!==void 0&&(e=r,r+=l4);let a=i.items.length,o=i.items.some(e=>e.kind===`chip`),s=a>0?Math.floor((t-u4*(a-1))/a):t,c=i.items.map((e,t)=>o?{x:26+t*15,y:r,width:15,height:m4}:{x:t*(s+u4),y:r,width:s,height:0}),l=i.items.reduce((e,n,r)=>Math.max(e,v4(n,c[r]?.width??t)),0);for(let e of c)e.height=l;n.push({headingTop:e,itemsTop:r,itemsHeight:l,items:c}),r+=l+u4}return{rows:n,contentHeight:r}}function b4(e){return Math.max(1,Math.floor((e-26)/15))}function x4(e,t,n){for(let r=0;r<e.rows.length;r++){let i=e.rows[r]?.items??[];for(let e=0;e<i.length;e++){let a=i[e];if(a&&t>=a.x&&t<a.x+a.width&&n>=a.y&&n<a.y+a.height)return{row:r,column:e}}}return null}function S4(e){switch(e){case`normal`:return 1;case`unaffordable`:return .6;case`disabled`:return .45;case`sold`:return .35}}var C4=`ABCDEFGHJKMNPQRSTUVWXYZ0123456789`,w4=3,T4=40,E4=6,D4=5,O4={width:64,height:20},k4=2,A4={kind:`block`,color:null,typings:[]},j4=new Map;function M4(e){let t=j4.get(e.id);return t||(t=Dv(e.rotationStates[0]??e.squares),j4.set(e.id,t)),t}function N4(e,t,n){let r=Math.floor(t/T4),i=``;for(let t=0;t<e;t++)i+=C4[(r*7+t*13+n*5+r*t)%33]??`#`;return i}function P4(e,t,n,r,i,a,o,s,c,l=0){if(n>=t.length){e.text(t,r,i,X.small,a,l,1,o,s);return}let u=t.slice(0,Math.max(0,n)),d=N4(Math.min(w4,t.length-u.length),c,t.length+n);if(l===0){let t=e.text(u,r,i,X.small,a,0,1,o,s);e.text(d,r+t,i,X.small,z.gold,0,1,o,s)}else e.text(u+d,r,i,X.small,a,l,1,o,s)}function F4(e,t){if(t>=1)return e;let n=/^\$(\d+)/.exec(e);return n?`$${Math.round(Number(n[1])*Math.max(0,t))}`:e}function I4(e,t){e.nine(`well`,t.x,t.y,t.width,t.height,U,.55);for(let n=t.x+4;n<t.x+t.width-5;n+=4)e.rect(n,t.y+2,2,1,z.slateLight,.8),e.rect(n,t.y+t.height-3,2,1,z.slateLight,.8)}function L4(e,t,n){n<=0||(e.outline(t.x,t.y,t.width,t.height,z.gold,Math.min(1,n*1.6)),e.outline(t.x+1,t.y+1,t.width-2,t.height-2,z.goldLight,n),e.rect(t.x+2,t.y+2,t.width-4,t.height-4,U,n*.22))}function R4(e,t,n,r,i,a,o,s,c){let l=t.rotationStates[0]??t.squares;if(l.length===0)return;let u=1/0,d=-1/0,f=1/0,p=-1/0;for(let e of l)u=Math.min(u,e.column),d=Math.max(d,e.column),f=Math.min(f,e.row),p=Math.max(p,e.row);let m=n+Math.floor((i-(d-u+1)*6)/2),h=r+Math.floor((a-(p-f+1)*6)/2),g=M4(t);for(let t=0;t<o&&t<g.length;t++){let n=l[g[t]??0];n&&oh(e,A4,m+(n.column-u)*6,h+(p-n.row)*6,6,n.column-u,n.row,s,c)}}function z4(e,t,n,r,i,a){if(r.phase===`flip`){I4(e,n);let t=Math.max(1,Math.round(n.width*Math.abs(1-2*r.progress))),i={x:n.x+Math.floor((n.width-t)/2),y:n.y,width:t,height:n.height};r.progress<.5?Lv(e,i):e.nine(`card`,i.x,i.y,i.width,i.height);return}let o=r.phase===`locked`,s=o?S4(t.state):1,c=n.y-(o?Math.round(k4*r.pop):0),l=n.x+n.width/2;e.nine(`card`,n.x,c,n.width,n.height,U,s),e.nine(`well`,n.x+3,c+3,n.width-6,30,U,s);let u=i.shapes[t.card.shapeId];if(u){if(o){let e=Sh(t.card);A4.color=e.color,A4.typings=e.typings}else A4.color=L[r.flicker%L.length]??t.card.color,A4.typings=[];R4(e,u,n.x+3,c+3,n.width-6,30,o?1/0:r.squares,a,s)}if(!o){let t=c+4+Math.floor(a/30)%28;e.rect(n.x+4,t,n.width-8,1,z.goldLight,.35),e.text(`$?`,l,c+32+2,`large`,z.slateLight,.5,1,W.Shadow);return}let d=t.state===`unaffordable`?z.warn:z.money;e.text(F4(t.price,r.price),l,c+32+2,`large`,d,.5,1,W.Shadow,s),r.detailChars>0&&P4(e,t.caption,r.detailChars,l,c+32+10,z.mist,W.Plain,s,a,.5),L4(e,{x:n.x,y:c,width:n.width,height:n.height},r.pop)}function B4(e,t,n,r,i,a){let o=S4(t.state)*(r.phase===`fade`?r.progress:1);if(r.phase===`wipe`){I4(e,n),e.nine(`panel`,n.x,n.y,Math.max(8,wv(8,n.width,r.progress)),n.height,U,o);return}r.phase===`fade`&&I4(e,n),e.nine(`panel`,n.x,n.y,n.width,n.height,U,o);let s=n.x+4,c=n.x+n.width-4;if(r.phase===`reel`){let o=Math.max(0,i.indexOf(t.label)),l=Math.max(1,i.length),u=i[((o-14+r.reelStep)%l+l)%l]??t.label,d=r.progress<.85?Math.floor(a/35)%2:0;e.rect(n.x+2,n.y+2,n.width-4,1,z.ink,.6),e.text(u,s,n.y+3+d,X.body,z.goldDark,0,1,W.Shadow),e.text(`>`,c,n.y+3,X.body,z.gold,1,1,W.Shadow);return}r.phase===`decode`?P4(e,t.label,r.chars,s,n.y+3,z.white,W.Shadow,o,a):e.text(t.label,s,n.y+3,X.body,z.white,0,1,W.Shadow,o);let l=r.phase===`fade`?1/0:r.detailChars;if(_4(t.detail,n.width).forEach((t,r)=>{l<=0||(P4(e,t,l,s,n.y+11+r*7,z.mist,W.Plain,o,a),l-=t.length)}),t.price&&(r.phase===`locked`||r.phase===`fade`)){let i=t.state===`unaffordable`?z.warn:z.money;e.text(F4(t.price,r.phase===`fade`?1:r.price),c,n.y+3,X.body,i,1,1,W.Shadow,o)}r.phase===`locked`&&L4(e,n,r.pop)}function V4(e,t,n,r,i,a,o){if(r.phase===`done`)return!1;if(r.phase===`empty`)return I4(e,n),!0;if(t.kind===`card`)z4(e,t,n,r,a,o);else if(t.kind===`line`)B4(e,t,n,r,i.reelNames,o);else return!1;return!0}function H4(e,t,n,r,i,a){if(i.phase===`done`)return!1;if(i.phase===`hidden`)return e.rect(0,n+8,r,1,z.frame,.35),!0;P4(e,t,i.chars,1,n+1,z.gold,W.Shadow,1,a);let o=Math.round(r*i.rule);return e.rect(0,n+8,o,1,z.frame),e.rect(0,n+9,o,1,z.ink,.6),!0}function U4(e,t,n,r){if(n>=1)return;let{x:i,y:a,width:o}=t,s=Math.round(t.height*(1-n));if(s<=0)return;let c=a+s-D4;for(let t=a;t<c;t+=E4){let n=Math.min(E4,c-t);e.rect(i,t,o,n,z.slateLight),e.rect(i,t,o,1,z.frame),n>3&&e.rect(i+1,t+2,o-2,1,z.slate),n===E4&&e.rect(i,t+E4-1,o,1,z.ink)}e.rect(i,a,2,s,z.ink),e.rect(i+o-2,a,2,s,z.ink);for(let t=a+2;t<c;t+=12)e.rect(i+4,t,1,1,z.frameLight),e.rect(i+o-5,t,1,1,z.frameLight);if(c>=a){e.rect(i,c,o,D4,z.goldDark),e.rect(i,c,o,1,z.gold),e.rect(i,c+D4-1,o,1,z.ink);let t=i+Math.floor(o/2)-8;e.rect(t,c+1,16,3,z.ink),e.rect(t+1,c+2,14,1,z.goldLight)}let l=Math.min(c-O4.height-10,a+Math.floor(t.height/2)-10);if(l-8>=a){let t=i+Math.floor((o-O4.width)/2);e.rect(t+10,l-8,1,8,z.ink),e.rect(t+O4.width-11,l-8,1,8,z.ink),e.nine(`panelDark`,t,l,O4.width,O4.height),e.outline(t+2,l+2,O4.width-4,O4.height-4,z.goldDark),e.text(r?`OPEN`:`CLOSED`,t+O4.width/2,l+6,`large`,r?z.gold:z.mist,.5,1,W.Outline)}e.rect(i,a+s,o,2,z.ink,.5)}function W4(e,t,n){let r=t.y+Math.round(t.height*n);e.rect(t.x,r-3,t.width,3,z.goldLight,.12),e.rect(t.x,r,t.width,1,z.goldLight,.7)}function G4(e,t){if(!e.some(e=>e>0))return{row:0,column:0};let n=Math.min(Math.max(0,t.row),e.length-1);if((e[n]??0)===0){let t=e.findIndex((e,t)=>t>n&&e>0),r=n-1;for(;r>0&&(e[r]??0)===0;)r--;n=t>=0?t:r}let r=e[n]??0;return{row:n,column:Math.min(Math.max(0,t.column),r-1)}}function K4(e,t,n){let r=G4(e,t);switch(n){case`left`:return{row:r.row,column:Math.max(0,r.column-1)};case`right`:return{row:r.row,column:Math.min((e[r.row]??1)-1,r.column+1)};case`up`:case`down`:{let t=n===`up`?-1:1;for(let n=r.row+t;n>=0&&n<e.length;n+=t){let t=e[n]??0;if(t>0)return{row:n,column:Math.min(r.column,t-1)}}return r}}}function q4(e,t,n,r,i,a=4){let o=n;return e-a<o?o=e-a:t+a>o+r&&(o=t+a-r),J4(o,r,i)}function J4(e,t,n){return Math.round(Math.min(Math.max(0,n-t),Math.max(0,e)))}var Y4=208,X4=4,Z4=.25,Q4=4,$4=.72,e3=600;function t3(e){switch(e){case`text`:return z.white;case`dim`:return z.mist;case`good`:return z.good;case`warn`:return z.warn;case`money`:return z.money}}var n3={id:`single`,size:3,squares:[{column:0,row:0}],rotationStates:[[{column:0,row:0}]],kickTableId:``,isInStartingDeck:!1,trimResults:[]},r3=2,i3=.94,a3=class{container=new mr;onTap=null;chrome;list;cursorLayer;front;listMask=new Bp;listHolder=new mr;hitArea=new Bp;layout={rows:[],contentHeight:0};frame=g4(0,384);maskedFor=-1;builtKey=``;revealedCursor=``;scroll=0;dragStartY=null;dragStartScroll=0;wasDragged=!1;clockMs=0;reveal=null;cave=null;isStill=!1;constructor(e){this.chrome=new Hm(e),this.list=new Hm(e),this.cursorLayer=new Hm(e),this.front=new Hm(e),this.chrome.container.eventMode=`static`,this.chrome.container.on(`wheel`,e=>this.onWheel(e)),this.hitArea.eventMode=`static`,this.hitArea.cursor=`pointer`,this.hitArea.on(`pointertap`,e=>this.onListTap(e)),this.hitArea.on(`wheel`,e=>this.onWheel(e)),this.hitArea.on(`pointerdown`,e=>this.onDragStart(e)),this.hitArea.on(`globalpointermove`,e=>this.onDragMove(e)),this.hitArea.on(`pointerup`,()=>this.dragStartY=null),this.hitArea.on(`pointerupoutside`,()=>this.dragStartY=null),this.listHolder.mask=this.listMask,this.listHolder.addChild(this.list.container,this.cursorLayer.container),this.container.addChild(this.chrome.container,this.listMask,this.listHolder,this.front.container,this.hitArea),this.container.visible=!1}setCave(e){this.cave=e,this.container.addChildAt(e.front,0),this.container.addChildAt(e.back,0)}update(e,t,n=0){if(this.container.visible=e!==null,!e){this.builtKey=``;return}this.clockMs+=n,this.cave&&(this.cave.back.visible=!e.isOverlay,this.cave.front.visible=!e.isOverlay,e.isOverlay||this.cave.update(this.clockMs,n,0,this.isStill)),this.frame=g4(e.header.length,384),this.maskedFor!==e.header.length&&(this.maskedFor=e.header.length,this.listMask.clear().rect(0,this.frame.listTop,216,this.frame.listHeight).fill(0xffffff),this.hitArea.clear().rect(0,this.frame.listTop,216,this.frame.listHeight).fill({color:0xffffff,alpha:.001})),this.drawChrome(e),this.reveal=e.reveal&&!e.reveal.isDone?e.reveal:null;let r=this.reveal?``:JSON.stringify([e.rows,e.header.length,e.isOverlay]);(this.reveal||r!==this.builtKey)&&(this.builtKey=r,this.rebuildList(e.rows,t),this.revealedCursor=``),this.reveal?(this.cursorLayer.begin(),this.cursorLayer.end(),this.reveal.isReroll||(this.scroll=0)):this.drawCursor(e.cursor),this.listHolder.position.set(4,this.frame.listTop-Math.round(this.scroll)),this.drawFront(e)}drawChrome(e){let{frame:t}=this,n=this.chrome;if(n.begin(),e.isOverlay)n.rect(0,0,216,384,z.ink,$4);else if(!this.cave)kh(n,216,384);else{let e=t.listTop-1,r=t.footerTop-3-e;Eh(n,r3,e,212,r),n.rect(r3,e,212,r,z.well,i3),n.nine(`well`,r3,e,212,r)}n.nine(`panelDark`,0,0,216,t.listTop-1),n.text(e.title,5,t.titleTop+1,X.title,z.gold,0,1,W.Outline),n.rect(4,t.titleTop+10,ym(e.title,X.title),1,z.goldDark);for(let r=0;r<e.header.length;r++){let i=e.header[r];if(!i)continue;let a=t.headerTop+r*9;n.text(i.left,5,a,X.body,t3(i.tone),0,1,W.Shadow),i.right&&n.text(i.right,211,a,X.body,t3(i.rightTone),1,1,W.Shadow)}n.end()}drawFront(e){let{frame:t}=this,n=this.front;if(n.begin(),this.reveal){let e={x:r3,y:t.listTop-1,width:212,height:t.footerTop-3-(t.listTop-1)};U4(n,e,this.reveal.shutterOpen(),this.reveal.isSignOpen());let r=this.reveal.clearSweep();r!==null&&W4(n,e,r)}n.nine(`panelDark`,0,t.footerTop-3,216,384-t.footerTop+3),n.text(e.footer,5,t.footerTop,X.small,t3(e.footerTone),0,1,W.Shadow);let r=Math.max(0,this.layout.contentHeight-t.listHeight),i=Math.floor(this.clockMs/300)%2;this.scroll>0&&n.text(`↑`,211,t.listTop+1-i,`small`,z.gold,.5,1,W.Outline),this.scroll<r-1&&n.text(`↓`,211,t.footerTop-10+i,`small`,z.gold,.5,1,W.Outline),n.end()}rebuildList(e,t){this.layout=y4(e,Y4),this.scroll=J4(this.scroll,this.frame.listHeight,this.layout.contentHeight);let n=this.list;n.begin(),e.forEach((e,r)=>{let i=this.layout.rows[r];if(!i)return;let a=this.reveal?.heading(r);e.heading!==void 0&&i.headingTop!==null&&!(a&&H4(n,e.heading,i.headingTop,Y4,a,this.clockMs))&&(n.text(e.heading,1,i.headingTop+1,X.body,z.gold,0,1,W.Shadow),n.rect(0,i.headingTop+8,Y4,1,z.frame),n.rect(0,i.headingTop+9,Y4,1,z.ink,.6));let o=e.shapeId===void 0?void 0:t.shapes[e.shapeId];o&&this.drawSilhouette(o,2,i.itemsTop+i.itemsHeight/2),e.items.forEach((e,a)=>{let o=i.items[a];o&&(this.reveal&&V4(n,e,o,this.reveal.pose(r,a),this.reveal,t,this.clockMs)||this.drawItem(e,o,t))})}),n.end()}drawItem(e,t,n){let r=this.list,i=S4(e.state),a=e.state===`unaffordable`?z.warn:z.money,o=t.x+t.width/2;switch(e.kind){case`card`:{r.nine(`card`,t.x,t.y,t.width,t.height,U,i),r.nine(`well`,t.x+3,t.y+3,t.width-6,30,U,i);let s=n.shapes[e.card.shapeId];s&&Ch(r,Sh(e.card),s,6,t.x+3,t.y+3,t.width-6,30,0,!1,i),r.text(e.price,o,t.y+32+2,`large`,a,.5,1,W.Shadow,i),r.text(e.caption,o,t.y+32+10,X.small,z.mist,.5,1,W.Plain,i),e.state===`sold`&&this.stamp(`SOLD`,o,t.y+16-3);break}case`line`:if(r.nine(`panel`,t.x,t.y,t.width,t.height,U,i),r.text(e.label,t.x+4,t.y+3,X.body,z.white,0,1,W.Shadow,i),e.price){let n=e.state===`sold`?`SOLD`:e.price;r.text(n,t.x+t.width-4,t.y+3,X.body,e.state===`sold`?z.warn:a,1,1,W.Shadow,i)}_4(e.detail,t.width).forEach((e,n)=>{r.text(e,t.x+4,t.y+11+n*7,X.small,z.mist,0,1,W.Plain,i)});break;case`deck`:{r.nine(`panel`,t.x,t.y,t.width,t.height,U,i),r.text(e.label,t.x+4,t.y+3,X.body,z.white,0,1,W.Shadow,i),e.price&&r.text(e.price,t.x+t.width-4,t.y+3,X.body,z.mist,1,1,W.Shadow,i);let a=_4(e.detail,t.width);a.forEach((e,n)=>{r.text(e,t.x+4,t.y+11+n*7,X.small,z.mist,0,1,W.Plain,i)}),this.drawDeckPreview(e.pieces,t.x+4,t.y+11+a.length*7+1,t.width-8,n,i);break}case`chip`:Ch(r,Sh(e.card),n3,8,t.x,t.y+1,t.width,8,0,!1,i),e.count>1&&r.text(`×${e.count}`,o,t.y+10,X.small,z.mist,.5,1,W.Plain,i);break;case`swatch`:{r.nine(`panel`,t.x,t.y,t.width,t.height,U,i);let n=r.atlas.tiles[8].base[e.color];r.drawArt(n,Math.round(o-8),t.y+2,U,i,2),r.text(e.label,o,t.y+19,X.small,es[e.color].light,.5,1,W.Shadow,i);break}}}drawDeckPreview(e,t,n,r,i,a){let o=this.list;if(o.nine(`well`,t,n,r,22,U,a),e.length===0)return;let s=Math.floor((r-4)/e.length);e.forEach((e,r)=>{let c=i.shapes[e.shapeId];c&&Ch(o,Sh(e),c,8,t+2+r*s,n+2,s,18,0,!1,a)})}drawSilhouette(e,t,n){let r=e.rotationStates[0]??e.squares,i=1/0,a=-1/0,o=1/0;for(let e of r)i=Math.min(i,e.column),a=Math.max(a,e.row),o=Math.min(o,e.row);let s=Math.round(n-(a-o+1)*Q4/2);for(let e of r)this.list.rect(t+(e.column-i)*Q4,s+(a-e.row)*Q4,3,3,z.mist)}stamp(e,t,n){this.list.text(e,t,n,`large`,z.warn,.5,1,W.Outline)}drawCursor(e){let t=this.cursorLayer;t.begin();let n=this.layout.rows[e.row],r=n?.items[e.column];if(n&&r){let i=`${e.row}:${e.column}`;if(i!==this.revealedCursor){this.revealedCursor=i;let e=n.headingTop??r.y;this.scroll=q4(e,r.y+r.height,this.scroll,this.frame.listHeight,this.layout.contentHeight)}let a=1+Math.floor(this.clockMs/(e3/2))%2;t.rect(r.x,r.y,r.width,r.height,z.gold,.08),t.nine(`cursor`,r.x-a,r.y-a,r.width+a*2,r.height+a*2)}t.end()}onListTap(e){if(this.wasDragged)return;let t=this.container.toLocal(e.global);if(t.y<this.frame.listTop||t.y>this.frame.listTop+this.frame.listHeight)return;let n=x4(this.layout,t.x-4,t.y-this.frame.listTop+this.scroll);n&&this.onTap?.(n)}onDragStart(e){this.dragStartY=this.container.toLocal(e.global).y,this.dragStartScroll=this.scroll,this.wasDragged=!1}onDragMove(e){if(this.dragStartY===null)return;let t=this.container.toLocal(e.global).y-this.dragStartY;!this.wasDragged&&Math.abs(t)<X4||(this.wasDragged=!0,this.scroll=J4(this.dragStartScroll-t,this.frame.listHeight,this.layout.contentHeight),this.listHolder.y=this.frame.listTop-Math.round(this.scroll))}onWheel(e){this.scroll=J4(this.scroll+e.deltaY*Z4,this.frame.listHeight,this.layout.contentHeight),this.listHolder.y=this.frame.listTop-Math.round(this.scroll)}},o3=6973056,s3=4,Z={width:40,height:28},c3=4,l3=86,u3=1e4,d3=5,f3=.85,p3=.3,m3=250,h3=8,g3=2,_3=Z.height+12,v3=[`C`,`V`],y3=w1+4-Jy,b3=5,x3=.1,S3={stage:0,money:1,clock:2,score:3,timing:4},Q={x:K,y:76,height:o1/8,spawnRows:s3},C3=[...L,`garbage`,`stone`,`rock`,...Wa],w3={column:0,row:0},T3=.9,E3=220,D3=4,O3=8,k3=280,A3={x:205,y:9},j3=6,M3=7,N3={x:207,y:7},P3=5,F3=6,I3=110,L3=l3+2*(Z.height+12)+6,R3=140,z3=u1/8,B3=6,V3=4,H3=4,U3=2,W3=5e3,G3=200,K3=44,q3=K+a1+4,J3=184,Y3=100,X3=8,Z3=new Set(Om);function Q3(e,t){for(let n=0;n<e.length;n++){let r=e[n];if(r&&t.typings[r]?.isClearable===!1)return!0}return!1}function $3(e,t){return t>=2?`SET ${e} · FINAL LEVEL`:`SET ${e} · LEVEL ${t}`}function e6(e){return`$${e}`}function t6(e){return Z1(e*1e3)}function n6(e,t){return`${X1(e)} / ${X1(t)}`}function r6(e,t){return`render ${(e/100).toFixed(2)}ms  frame ${(t/10).toFixed(1)}ms`}function i6(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var a6=class e{app;screen=new mr;world=new mr;levelBackground;levelLayer;hudLayer;fxLayer;overlayLayer;debugLayer;hud=new o2;feedback=new $v;forge=new zy;typingFx=new Ih;typingTipShown=null;steelTag={mult:NaN,text:``};labels=new Y1;rowFlashes=Array.from({length:h3},()=>({isLive:!1,rows:[],age:0}));snapshot=new Uint8Array(400);snapshotWidth=10;lockGlints=Array.from({length:D3},()=>({isLive:!1,columns:new Int16Array(O3),rows:new Int16Array(O3),count:0,age:0}));twinkleWait=k3;twinkleSeed=523124044;clockMs=0;renderMs=0;frameMs=0;levelRules=new i1;lastRenderMs=0;popups=new B2;onBeat=null;onTargetMet=null;hitStopTimer=new ny;comboMeter=new my;shownScore=0;lastStageKind=`scoreLevel`;clockPunchAge=1/0;clockPunchSeconds=0;killAge=1/0;killRealAge=1/0;killRows=0;isKillCoinsOut=!1;menu;boss;cave;backdrop;constructor(e,t){this.app=e,this.levelBackground=new Hm(t),this.levelLayer=new Hm(t),this.hudLayer=new Hm(t),this.fxLayer=new Hm(t),this.overlayLayer=new Hm(t),this.debugLayer=new Hm(t),this.menu=new a3(t),this.boss=new C0(t,this.feedback,this.forge);let n=lv(ov(216,384));this.cave=new uv(t,n,216,384),this.menu.setCave(new uv(t,n,216,384,[`far`,`mid`,`air`])),this.drawLevelBackground(),this.popups.onBeat=e=>{e.kind===`total`&&this.scoreLanded(e.tier,e.x,e.y),this.onBeat?.(e)},this.world.addChild(this.cave.back,this.levelBackground.container,this.levelLayer.container,this.boss.container,this.cave.front,this.hudLayer.container,this.fxLayer.container),this.screen.addChild(this.world,this.overlayLayer.container,this.debugLayer.container,this.menu.container),this.backdrop=new nc(n.layers.far),this.backdrop.tint=o3,e.stage.addChild(this.backdrop,this.screen),this.setReducedMotion(i6())}static async create(t){Te.defaultOptions.scaleMode=`nearest`;let n=new tu;await n.init({background:z.letterbox,antialias:!1,roundPixels:!0,autoDensity:!0,resolution:window.devicePixelRatio||1,autoStart:!1,width:window.innerWidth,height:window.innerHeight}),n.ticker.stop(),t.appendChild(n.canvas);let r=await Ky.load(),i=new e(n,r);return i.resize(window.innerWidth,window.innerHeight),i}get reducedMotion(){return this.feedback.isReducedMotion}setReducedMotion(e){this.feedback.isReducedMotion=e,this.popups.setReducedMotion(e),this.comboMeter.isReducedMotion=e,this.menu.isStill=e,e&&this.feedback.shake.stop()}resize(e,t,n=l1(e,t)){this.app.renderer.resize(e,t),this.screen.scale.set(n.scale),this.screen.position.set(n.offsetX,n.offsetY);let r=this.backdrop.texture,i=Math.max(e/r.width,t/r.height);this.backdrop.scale.set(i),this.backdrop.position.set((e-r.width*i)/2,n.offsetY+(384*n.scale-r.height*i)/2)}render(e,t,n=t){let r=performance.now(),{run:i,content:a}=e,o=i.currentStage;this.clockMs+=t;let s=this.hitStopTimer.consume(t);this.feedback.update(s),this.comboMeter.update(t),this.updateForge(t,o.kind===`bossFight`),this.updateKill(t,n),this.clockPunchAge+=t,this.world.position.set(this.feedback.shake.x,this.feedback.shake.y);let c=o.kind===`bossFight`;if(this.lastStageKind=o.kind,this.popups.setTarget(o.kind===`scoreLevel`?o.target:0),this.cave.update(this.clockMs,s,this.cameraFocus(e),this.feedback.isReducedMotion),this.levelLayer.begin(),o.kind===`scoreLevel`){let n=o.player,r=this.levelRules.lookup(o,o.elapsed)??this.levelRules.store(o,o.elapsed,Hh(n,{content:a,run:i,setNumber:i.setNumber,activeEffects:n.activeEffects,isCascading:n.cascade.isActive}).rules);this.drawLevel(e,o,n,r,s,t),this.takeSnapshot(this.forge.frozenField??n)}this.levelLayer.end(),this.levelBackground.container.visible=!c,this.levelLayer.container.visible=!c,this.boss.container.visible=c,c&&this.boss.render(i,a,e.alpha,e.isGhostForced,s),this.hudLayer.begin(),o.kind!==`shop`&&this.hud.draw(this.hudLayer,i,a,c?y3:0),this.hudLayer.end(),this.popups.setOriginX(c?d1+q/2:void 0),this.popups.update(t),this.fxLayer.begin(),Number.isFinite(this.killRealAge)&&this.killRows>0&&this.drawKill(this.fxLayer),this.feedback.drawParticles(this.fxLayer),this.forge.drawCoins(this.fxLayer),Number.isFinite(this.killRealAge)&&this.killRows===0&&this.drawKill(this.fxLayer),this.popups.draw(this.fxLayer),this.fxLayer.end(),this.drawOverlay(e.overlay,e.deckReveal??null,a),this.menu.update(e.menu,a,t),this.drawDebug(e.debugText,c,t),this.app.render(),this.lastRenderMs=performance.now()-r,this.renderMs+=(this.lastRenderMs-this.renderMs)*x3}flashRows(e,t=0){let n=this.rowFlashes.find(e=>!e.isLive)??this.rowFlashes[0];n&&(n.isLive=!0,n.rows=e,n.age=0),this.feedback.jolt(G1(e.length));for(let n of e)this.shatterRow(n,e.length,t)}hitStop(e){this.hitStopTimer.hold(e)}comboUp(e){this.comboMeter.step(e),dy(e)&&this.lastStageKind===`scoreLevel`&&this.feedback.burst(s1/2-20,L3+10,40,14,10+e,ls,120)}comboBreak(){this.comboMeter.break()}resetFeel(){this.comboMeter.reset(),this.hitStopTimer.clear(),this.shownScore=0,this.killAge=1/0,this.killRealAge=1/0,this.clockPunchAge=1/0,this.typingFx.reset()}stageIntro(e){this.popups.showBanner(e.title,e.subtext,e.color,108)}clockTick(e){this.clockPunchAge=0,this.clockPunchSeconds=e}bossKill(e){this.killAge=0,this.killRealAge=0,this.killRows=0,this.isKillCoinsOut=!1,this.feedback.jolt(B1),this.popups.showBanner(`VICTORY!`,e,z.gold,108)}updateKill(e,t){if(!Number.isFinite(this.killAge))return;this.killAge+=e,this.killRealAge+=t;let n=Math.min(z3,Math.floor(this.killAge/fs.rowStepMs));for(;this.killRows<n;this.killRows++){let e=66+this.killRows*8;this.feedback.burst(f1,e,q,8,7,[ts.light,ts.base,z.white,z.gold,z.magenta],90)}!this.isKillCoinsOut&&this.killAge>=fs.coinsAtMs&&(this.isKillCoinsOut=!0,this.forge.launchCoins(f1,66+u1/2,q,N3.x,N3.y,fs.coins),this.feedback.burst(f1,106,q,60,50,ls,200)),this.killAge>fs.totalMs&&(this.killAge=1/0)}drawKill(e){if(!Number.isFinite(this.killRealAge)||this.lastStageKind!==`bossFight`)return;let t=Math.min(z3,this.killRows);if(t>0&&e.rect(f1,66,q,Math.min(p1-66,t*8),z.ink,.75),this.feedback.isReducedMotion)return;let n=this.killRealAge<fs.freezeMs?.85:Number.isFinite(this.killAge)?Math.max(0,.85*(1-this.killAge/fs.flashFadeMs)):0;n>0&&e.rect(0,0,216,384,U,n)}scoreLanded(e,t,n){this.feedback.jolt(K1(e)),e>=2&&this.feedback.burst(t-30,n-6,60,12,(e-1)*B3,ls,60+e*25)}pieceLocked(e){let t=this.lockGlints.find(e=>!e.isLive)??this.lockGlints[0];if(t){t.isLive=!0,t.age=0,t.count=Math.min(e.squares.length,O3);for(let n=0;n<t.count;n++)t.columns[n]=e.squares[n]?.column??0,t.rows[n]=e.squares[n]?.row??0}if(!e.wasHardDropped)return;let n=es[e.card.color];for(let t of e.squares)this.feedback.burst(K+t.column*8,G(Q,t.row)+8-2,8,2,1,[n.light,z.mist],40)}terrainDug(e){for(let t of e){if(t.row>=Q.height)continue;let e=K+t.column*8,n=G(Q,t.row);t.terrain===`ore`?(this.feedback.burst(e,n,8,8,j3,[z.goldLight,z.gold,z.goldDark,z.white],120),this.forge.launchCoins(e,n+4,8,A3.x,A3.y,1)):t.terrain===`crystal`?this.feedback.shatter(e+4,n+4,8,[is.light,is.base,is.dark,z.white],130,3):t.terrain===`lava`&&this.feedback.burst(e,n,8,8,j3,[as.light,as.base,as.dark],90)}}lavaBurned(e){for(let t of e){if(t.row>=Q.height+Q.spawnRows)continue;let e=K+t.column*8,n=G(Q,t.row);this.feedback.burst(e,n,8,8,M3,[as.light,as.base,as.dark,z.mist,ts.dark],70)}e.length>0&&this.feedback.jolt(G1(1))}heavyDropped(e){if(e.length!==0){this.typingFx.heavyDropped(e);for(let t of e)t.to.row>=Q.height||this.feedback.burst(K+t.to.column*8-1,G(Q,t.to.row)+8-2,10,2,V3,[z.mist,z.metal,ts.light],45);Fh(e)>=U3&&this.feedback.jolt(G1(2))}}steelRang(e){if(e.length!==0){this.typingFx.steelRang(e);for(let t of e)t.row>=Q.height||this.feedback.burst(K+t.column*8,G(Q,t.row),8,8,H3,[z.white,z.metalLight,z.goldLight],110)}}get isTypingTipShowing(){return this.typingTipShown!==null}showTypingTip(e,t,n){let r=nm(e,n);r!==null&&(this.typingTipShown={typing:e,title:`NEW: ${t.toUpperCase()}`,text:r,age:0})}beginForgeHold(e,t,n,r,i){this.forge.beginGlow(e,t,n,r,i)}endForgeHold(){this.forge.endGlow()}forgeImpact(e,t,n,r){let i=r?p0.player:Q,a=r?q:a1,o=r?N3:A3,s=jy(t,this.feedback.isReducedMotion);for(let t of e){if(t>=i.height)continue;let n=G(i,t);this.feedback.burst(i.x,n,a,8,70,cs,150);for(let e=i.x+4;e<i.x+a;e+=8)this.feedback.shatter(e,n+4,3,cs,110,1);let r=Math.ceil(s/Math.max(1,e.length));this.forge.launchCoins(i.x,n+4,a,o.x,o.y,r),s-=r}this.feedback.jolt(B1),this.popups.showBanner(`FORGED!`,My(n,t))}updateForge(e,t){this.forge.update(e);let n=t?N3:A3;for(let e=this.forge.takeArrivals();e>0;e--)this.feedback.twinkle(n.x-2+e%3,n.y-2,z.goldLight);if(!this.forge.isGlowing||e<=0)return;let r=t?p0.player:Q,i=t?q:a1,a=1+Math.round(this.forge.progress*3);for(let e of this.forge.glowRows)e<r.height&&this.feedback.burst(r.x,G(r,e),i,2,a,cs,30+60*this.forge.progress)}cameraFocus(e){let t=e.run.currentStage;if(t.kind!==`scoreLevel`)return 0;let n=t.player.pieces.active;return n?(n.position.column+1)/t.player.board.width*2-1:0}drawLevelBackground(){let e=this.levelBackground;e.begin(),Eh(e,2,2,212,40),e.nine(`panelDark`,2,2,212,40),e.nine(`track`,K-1,36,a1+2,6),wh(e,Q,a1),e.text(`SWAP`,s1/2,l3-8,`small`,z.mist,.5,1,W.Shadow),e.text(`NEXT`,216-s1/2,l3-8,`small`,z.mist,.5,1,W.Shadow),e.end()}drawLevel(e,t,n,r,i,a){let o=this.levelLayer,s=this.forge.frozenField;this.drawDanger(s??n),lh(o,s??n,Q,this.clockMs),this.typingFx.draw(o,Q,i),this.drawLockGlints(n,i),this.twinkleStack(n,i);for(let e=0;e<n.board.lockedColumns.length;e++){let r=n.board.lockedColumns[e];if(t.elapsed>=r.until)continue;let i=K+r.column*8;o.rect(i,76,8,o1,z.warn,.15);for(let e=76;e<76+o1;e+=8)o.draw(o.atlas.frame(`hatch`),i,e,z.warn,.7)}s?this.forge.drawGlow(o,Q,n.board.width,8):this.drawClearFlash(n,r,i);let c=r.isGhostPieceShown||e.isGhostForced?yh(o,n,e.content,Q,t.elapsed):null;s||this.drawSteelTags(n,r,e.content,c),bh(o,n,e.content,r,1,Q,t.elapsed,e.alpha,this.clockMs),this.drawSide(n,r,e.content),this.drawTypingTip(a),e.isInspecting&&this.drawInspect(n,r,e.content),this.comboMeter.draw(o,s1/2,L3),this.drawHud(e.run,t,a)}drawSteelTags(e,t,n,r){let i=t.mult.steelRow;if(i<=0)return;this.steelTag.mult!==i&&(this.steelTag={mult:i,text:`+${i}`});let a=this.levelLayer,o=e.board,s=w3;for(let e=0;e<o.height;e++){s.row=e;let t=!1,i=0;for(let e=0;e<o.width;e++){s.column=e;let r=Wp(o,s);r&&(i++,!t&&r.kind===`block`&&Q3(r.typings,n)&&(t=!0))}if(!t)continue;if(r)for(let t=0;t<r.count;t++)r.rows[t]===e&&i++;let c=r!==null&&i>=o.width,l=c&&!this.feedback.isReducedMotion?Math.round(Math.sin(this.clockMs/90)):0;a.text(this.steelTag.text,q3,G(Q,e)+1+l,`small`,c?z.goldLight:z.metalLight,0,1,W.Shadow,c?1:.85)}}drawTypingTip(e){let t=this.typingTipShown;if(!t)return;if(t.age+=e,t.age>=W3){this.typingTipShown=null;return}let n=Math.min(1,t.age/G3,(W3-t.age)/G3),r=this.levelLayer,i=Math.min(208,Math.max(ym(t.title,`small`)+18,ym(t.text,`small`)+12)),a=Math.round((216-i)/2);r.nine(`panelDark`,a,K3,i,27,U,n),Z3.has(t.typing)&&r.draw(r.atlas.frame(Rm(`typing`,t.typing)),a+6,K3+4,U,n),r.text(t.title,a+17,K3+5,`small`,z.goldLight,0,1,W.Shadow,n),r.text(t.text,a+6,K3+16,`small`,z.white,0,1,W.Shadow,n)}drawInspect(e,t,n){let r=t.previewSlotCount>0?e.pieces.upcomingDraws[0]:void 0,i=r??e.pieces.active?.card;if(!i)return;let a=n.shapes[i.shapeId],o=this.levelLayer,s=34;for(let e of i.typings)s+=11+rm(e,t).length*X3+2;i.typings.length===0&&(s+=10);let c=Math.round((216-J3)/2);o.rect(K,76-Q.spawnRows*8,a1,o1+Q.spawnRows*8,z.ink,.45),Eh(o,c,Y3,J3,s),o.nine(`panelDark`,c,Y3,J3,s),a&&Ch(o,Sh(i),a,6,c+4,Y3+3,40,26,this.clockMs),o.text(r?`NEXT PIECE`:`THIS PIECE`,c+48,Y3+8,`small`,z.goldLight,0,1,W.Shadow),o.text(i.typings.length===0?`No typings`:i.typings.map(e=>n.typings[e]?.name??e).join(` + `),c+48,Y3+18,`small`,z.mist,0,1,W.Shadow);let l=Y3+34;i.typings.length===0&&o.text(`A plain gem: clears and scores as usual.`,c+6,l,`small`,z.white,0,1,W.Shadow);for(let e of i.typings){Z3.has(e)&&o.draw(o.atlas.frame(Rm(`typing`,e)),c+6,l-1),o.text((n.typings[e]?.name??e).toUpperCase(),c+17,l,`small`,z.goldLight,0,1,W.Shadow),l+=11;for(let n of rm(e,t))o.text(n,c+8,l,`small`,z.white,0,1,W.Shadow),l+=X3;l+=2}}drawDanger(e){if(D1(e.board)<e.board.height-b3)return;let t=Math.floor(this.clockMs/250)%2*.08+.1;this.levelLayer.rect(K,76,a1,b3*8,z.warn,t)}drawSide(e,t,n){let r=this.levelLayer,i=(s1-Z.width)/2,a=Math.max(1,Math.min(e.pieces.swapSlots.length,g3));for(let t=0;t<a;t++){let o=l3+t*_3;Eh(r,i-1,o-1,Z.width+2,Z.height+2),Oh(r,i-1,o-1,Z.width+2,Z.height+2),r.nine(`well`,i-1,o-1,Z.width+2,Z.height+2);let s=e.pieces.swapSlots[t],c=s?n.shapes[s.shapeId]:void 0;s&&c&&Ch(r,Sh(s),c,6,i,o,Z.width,Z.height,this.clockMs,s.temporaryTypings.length>0),a>1&&r.text(v3[t]??``,s1/2,o+Z.height+3,`small`,z.mist,.5,1,W.Shadow)}let o=Math.min(t.previewSlotCount,d3),s=216-s1+(s1-Z.width)/2;for(let t=0;t<d3;t++){let i=l3+t*(Z.height+c3);t<o&&Eh(r,s-1,i-1,Z.width+2,Z.height+2),Oh(r,s-1,i-1,Z.width+2,Z.height+2,t<o?1:.5),r.nine(`well`,s-1,i-1,Z.width+2,Z.height+2,U,t<o?1:.25);let a=t<o?e.pieces.upcomingDraws[t]:void 0,c=a?n.shapes[a.shapeId]:void 0;a&&c&&Ch(r,Sh(a),c,6,s,i,Z.width,Z.height,this.clockMs,a.temporaryTypings.length>0,t===0?1:.85)}}drawHud(e,t,n){let r=this.levelLayer;r.text(this.labels.get(S3.stage,e.setNumber,t.levelInSet,$3),7,6,`small`,z.mist),r.draw(r.atlas.frame(Rm(`misc`,`coin`)),201,5),r.text(this.labels.get(S3.money,e.money-this.forge.heldMoney,0,e6),199,6,`small`,z.money,1,1,W.Shadow);let i=Math.ceil(Math.max(0,t.timeRemaining)/1e3),a=t.timeRemaining<=u3,o=a?Math.floor(t.timeRemaining/500)%2==0?z.warnHot:z.warn:z.white,s=this.labels.get(S3.clock,i,0,t6),c=ym(s,`large`)*2;r.draw(r.atlas.frame(Rm(`misc`,`clock`)),Math.round(108-c/2)-12,14);let l=a&&!this.feedback.isReducedMotion&&this.clockPunchAge<R3,u=l?this.clockPunchSeconds<=5?2:1:0;r.text(s,108,10-u*4,`large`,l?z.white:o,.5,2+u,W.Outline);let d=this.rollScore(t.score-this.forge.heldPoints,t.target,n),f=d>=t.target;r.text(this.labels.get(S3.score,d,t.target,n6),108,27,`small`,f?z.good:z.white,.5,1,W.Shadow);let p=t.target>0?Math.min(1,d/t.target):1,m=Math.floor(a1*p);m>0&&(r.rect(K,37,m,4,f?z.good:z.gold),r.rect(K,37,m,1,U,.45),r.rect(K,40,m,1,f?z.goodDark:z.goldDark))}rollScore(e,t,n){let r=this.shownScore;if(e<r)this.shownScore=e;else if(e>r&&!this.popups.isRevealing()){let t=e-r,i=Math.ceil(t*Math.min(1,n/I3));this.shownScore=t<=2?e:Math.min(e,r+Math.max(1,i))}return t>0&&r<t&&this.shownScore>=t&&this.onTargetMet?.(),this.shownScore}drawClearFlash(e,t,n){let r=this.levelLayer,{phase:i,delayRemaining:a}=e.resolution,o=th(i,a,i===`cascading`?t.cascadeStepDelay:t.clearDelay),s=e.board;if(o>0){let e=w3;for(let t=0;t<s.height;t++){e.row=t;let n=!0;for(let i=0;i<s.width;i++)e.column=i,Wp(s,e)?r.rect(K+i*8,G(Q,t),8,8,U,o*p3):n=!1;if(!n)continue;let i=G(Q,t);r.rect(K,i,a1,8,U,o*p3);let a=r.atlas.frame(`crack`);for(let e=0;e<s.width;e++)r.drawArt(a,K+e*8,i,U,T3)}if(i===`cascading`&&Math.floor((this.clockMs-n)/60)!==Math.floor(this.clockMs/60)){let e=G(Q,Math.min(s.height,D1(s))-1);this.feedback.burst(K,e,a1,6,2,ls,60)}}for(let e=0;e<this.rowFlashes.length;e++){let t=this.rowFlashes[e];if(!t.isLive)continue;if(t.age+=n,t.age>=m3){t.isLive=!1;continue}let i=1-t.age/m3;for(let e=0;e<t.rows.length;e++){let n=t.rows[e];n<s.height&&r.rect(K,G(Q,n),a1,8,U,i*f3)}}}takeSnapshot(e){let t=e.board;this.snapshotWidth=t.width;let n=Math.min(Hp(t),Math.floor(this.snapshot.length/t.width)),r=w3;for(let e=0;e<n;e++){r.row=e;for(let n=0;n<t.width;n++){r.column=n;let i=Wp(t,r),a=0;i&&(a=C3.indexOf(i.kind===`block`&&i.color?i.color:sh(i))+1),this.snapshot[e*t.width+n]=a}}}shatterRow(e,t,n){let r=this.snapshotWidth,i=G(Q,e),a=Math.min(t,4),o=Math.min(Math.max(0,n),F3);for(let t=0;t<r;t++){let n=this.snapshot[e*r+t]??0,s=n>0?C3[n-1]:void 0,c=K+t*8;if(s===void 0||s===`garbage`||s===`stone`||s===`rock`){let e=s===`stone`?ns:s===`rock`?rs:ts;this.feedback.burst(c,i,8,8,3,[e.light,e.base,e.dark],50);continue}if(s===`ore`||s===`crystal`||s===`lava`){this.feedback.burst(c,i,8,8,3,[rs.light,rs.base,rs.dark],50);continue}let l=es[s],u=[l.light,l.base,ds(l.base,l.dark,.22),z.white];this.feedback.shatter(c+4,i+4,P3+a+Math.floor(o/2),u,55+a*20+o*10,t%2+ +(o>=3))}(t>=4||o>=2)&&this.feedback.burst(K,i,a1,8,(t>=4?6:0)+o*2,ls,170+o*15)}drawLockGlints(e,t){let n=this.levelLayer,r=n.atlas.tiles[8].shine,i=w3;for(let a=0;a<this.lockGlints.length;a++){let o=this.lockGlints[a];if(!o.isLive)continue;if(o.age+=t,o.age>=E3){o.isLive=!1;continue}let s=Math.floor(o.age/E3*Mm(8));for(let t=0;t<o.count;t++){i.column=o.columns[t]??0,i.row=o.rows[t]??0;let a=Wp(e.board,i),c=r[s-(i.column-i.row)+o.columns[0]-o.rows[0]];a&&a.kind===`block`&&c&&n.drawArt(c,K+i.column*8,G(Q,i.row))}}}twinkleStack(e,t){if(this.twinkleWait-=t,this.twinkleWait>0)return;this.twinkleWait=k3;let n=this.twinkleSeed;n^=n<<13,n^=n>>>17,n^=n<<5,this.twinkleSeed=n>>>0;let r=e.board,i=w3,a=this.twinkleSeed%(r.width*r.height);i.column=a%r.width,i.row=Math.floor(a/r.width);let o=Wp(r,i);if(!o||o.kind!==`block`||!o.color)return;let[s,c]=Qm[o.color];this.feedback.twinkle(K+i.column*8+s,G(Q,i.row)+c,U)}drawOverlay(e,t,n){let r=this.overlayLayer;if(r.begin(),t&&Hv(r,t,n,this.clockMs),e){r.rect(0,0,216,384,z.ink,.72);let t=ym(e.title,`large`),n=t*2<=192?2:1,i=t*n;for(let t of e.lines)i=Math.max(i,ym(t,`small`));i=Math.min(208,i+16);let a=12+9*n+6+e.lines.length*8+6,o=Math.round((216-i)/2),s=Math.round((384-a)/2);r.nine(`panel`,o,s,i,a),r.text(e.title,108,s+7,`large`,z.gold,.5,n,W.Outline);let c=s+8+9*n;r.rect(o+6,c,i-12,1,z.goldDark),r.rect(o+6,c+1,i-12,1,z.ink,.5);let l=Math.floor(this.clockMs/500)%2==0;for(let t=0;t<e.lines.length;t++){let n=e.lines[t]??``,i=t===e.lines.length-1&&n!==``;(!i||l)&&r.text(n,108,c+6+t*8,`small`,i?z.goldLight:z.white,.5,1,W.Shadow)}}r.end()}drawDebug(e,t,n){let r=this.debugLayer;if(r.begin(),e!==null){this.frameMs+=(n-this.frameMs)*x3;let i=this.labels.get(S3.timing,Math.round(this.renderMs*100),Math.round(this.frameMs*10),r6),a=n2+(t?y3:0);r.text(i,3,a,`small`,z.good,0,1,W.Outline),r.text(e,3,a+7,`small`,z.mist,0,1,W.Outline,.85)}r.end()}},o6=[[1,0],[-1,0],[0,1],[0,-1]];function s6(e){return`card-${e}`}function c6(e,t=Mo){let n=e.startingDecks[t];if(!n)throw Error(`Unknown starting deck "${t}"`);return n}function l6(e,t,n){let r=[...e.keys()],i=new Set;for(;i.size<Math.min(t,e.length);){let e=n.integer(0,r.length);i.add(r[e]),r.splice(e,1)}return e.filter((e,t)=>i.has(t))}function u6(e,t){if(e.randomColorCount===void 0&&!e.randomTypings?.length)return e;let n=Xh(`${t}:deckColors`),r=e.randomColorCount===void 0?[...e.colors]:l6(e.colors,e.randomColorCount,n),i={};for(let t of r){let n=e.typingsByColor[t];n&&(i[t]=[...n])}for(let{typing:t,colorCount:a}of e.randomTypings??[]){let e=r.filter(e=>i[e]===void 0);for(let r of l6(e,a,n))i[r]=[t]}let{randomColorCount:a,randomTypings:o,...s}=e;return{...s,colors:r,typingsByColor:i}}function d6(e,t){let n=[{column:0,row:0}],r=new Set([`0,0`]);for(;n.length<e;){let e=t.pick(n),[i,a]=t.pick(o6),o={column:e.column+i,row:e.row+a},s=`${o.column},${o.row}`;r.has(s)||(r.add(s),n.push(o))}return n}function f6(e,t,n,r){let{minSquares:i,maxSquares:a}=e.randomShapes??{minSquares:4,maxSquares:4},o=new Map,s=new Map;for(let e of Object.values(t.shapes))o.set(ao(e.squares),e.id),s.set(e.size,[...s.get(e.size)??[],e]);let c=[];for(let t=0;t<n;t++){let t=r.integer(i,a+1),n=o.get(ao(d6(t,r))),l=s.get(t),u=n??(l?r.pick(l).id:void 0);if(u===void 0)throw Error(`Starting deck "${e.id}": no ${t}-square shape in content`);c.push({shapeId:u,color:r.pick(e.colors)})}return c}function p6(e,t,n=Mo,r=n){let i=u6(c6(e,n),r),a=[],o=t,s=(e,t)=>{let n=[...i.typingsByColor[t]??[]];a.push({id:s6(o),shapeId:e,color:t,typings:n,isCurse:!1,origin:`starting`}),o++};if(i.randomShapes){let t=Object.values(e.shapes).filter(e=>e.isInStartingDeck).length,n=Xh(`${r}:startingDeck`);for(let r of f6(i,e,t*i.colors.length,n))s(r.shapeId,r.color);return{deck:a,nextCardNumber:o}}for(let t of Object.values(e.shapes))if(t.isInStartingDeck)for(let e of i.colors)s(t.id,e);return{deck:a,nextCardNumber:o}}var m6=null;function h6(){if(typeof document>`u`)return{top:0,right:0,bottom:0,left:0};m6||(m6=document.createElement(`div`),Object.assign(m6.style,{position:`fixed`,visibility:`hidden`,pointerEvents:`none`,paddingTop:`env(safe-area-inset-top)`,paddingRight:`env(safe-area-inset-right)`,paddingBottom:`env(safe-area-inset-bottom)`,paddingLeft:`env(safe-area-inset-left)`}),document.body.appendChild(m6));let e=getComputedStyle(m6),t=e=>Number.parseFloat(e)||0;return{top:t(e.paddingTop),right:t(e.paddingRight),bottom:t(e.paddingBottom),left:t(e.paddingLeft)}}function g6(){return typeof window.matchMedia==`function`&&window.matchMedia(`(pointer: coarse)`).matches}function _6(){return l1(window.innerWidth,window.innerHeight,window.devicePixelRatio||1,h6(),g6()?56:0)}var v6=Object.freeze({typings:Object.freeze([`golden`,`steel`,`heavy`,`hourglass`]),relics:Object.freeze([`sandglass`,`monochrome`,`avalanche`,`midas`,`prospector`,`deep-pockets`,`spyglass`,`thrill-seeker`]),consumables:Object.freeze([`stopwatch`,`sweep`,`paint`,`shuffle`]),bosses:Object.freeze([`warden`,`clockmaker`])});function y6(e){if(Array.isArray(e))return`[${e.map(e=>typeof e==`function`||e===void 0?`null`:y6(e)).join(`,`)}]`;if(typeof e==`object`&&e){let t=[];for(let n of Object.keys(e).sort()){let r=e[n];typeof r!=`function`&&r!==void 0&&t.push(`${JSON.stringify(n)}:${y6(r)}`)}return`{${t.join(`,`)}}`}return JSON.stringify(e)??`null`}function b6(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(16).padStart(8,`0`)}function x6(e){return b6(y6(e))}var S6=[`addTyping`,`recolor`,`removeCard`,`addPreviewSlot`,`addLevelTime`],C6={addPreviewSlot:!0,addLevelTime:!0};function w6(e,t,n){let r=[...e],i=[];for(;i.length<t&&r.length>0;){let[e]=r.splice(n.integer(0,r.length),1);i.push(e)}return i}function T6(e){return v6.typings.filter(t=>e.typings[t]!==void 0)}function E6(e,t){let{cardPrice:n,cardPriceBySquareCount:r,typedCardSurcharge:i}=Aa.shop,a=(r[e]??n.max)+(t?i:0);return Math.min(n.max,Math.max(n.min,a))}function D6(e,t){let n=Object.values(e.shapes),r=T6(e),i=[];for(let e=0;e<Aa.shop.cardOfferCount;e++){let e=t.pick(n),a=t.pick(L),o=t.next()<Aa.shop.typedCardChance&&r.length>0,s=o?[t.pick(r)]:[];i.push({item:{shapeId:e.id,color:a,typings:s,isCurse:!1,origin:`shop`},price:E6(e.squares.length,o),isSold:!1})}return i}function O6(e,t,n){let r=new Set(e.relics.map(e=>e.relicId));return w6(v6.relics.filter(e=>t.relics[e]!==void 0&&!r.has(e)),Aa.shop.relicOfferCount,n).map(e=>({item:e,price:t.relics[e]?.price??Aa.shop.relicPrice.max,isSold:!1}))}function k6(e,t){return w6(v6.consumables.filter(t=>e.consumables[t]!==void 0),Aa.shop.consumableOfferCount,t).map(t=>({item:t,price:e.consumables[t]?.price??Aa.shop.consumablePrice.max,isSold:!1}))}function A6(e,t){let n=Xh(`${e.seed}:services:${e.stageResults.length}:${t}`),r=new Set(w6(S6,Aa.shop.serviceOfferCount,n));return S6.filter(e=>r.has(e))}function j6(e,t,n){let r=Zh(t,`shop`);e.cardOffers=D6(n,r),e.relicOffers=O6(t,n,r),e.consumableOffers=k6(n,r),e.services=A6(t,e.rerollCount)}function M6(e,t){let n={kind:`shop`,cardOffers:[],relicOffers:[],consumableOffers:[],services:[],rerollCount:0,upcomingBossId:e.stageIndex<2?e.revealedBossId:null};return j6(n,e,t),n}function N6(e){return Aa.shop.reroll.base+Aa.shop.reroll.step*e.rerollCount}function P6(e,t,n,r){if(!S6.includes(n)||e.currentStage.kind===`shop`&&!e.currentStage.services.includes(n))return null;if(n===`addTyping`)return r===void 0||!T6(t).includes(r)?null:t.typings[r]?.addTypingPrice??null;let i=Aa.shop.services[n],a=C6[n]?e.servicePurchaseCounts[n]??0:0;return i+Aa.shop.risingPriceStep*a}function $(e){return{ok:!1,reason:e}}var F6={ok:!0};function I6(e,t,n){e.money-=n,e.servicePurchaseCounts[t]=(e.servicePurchaseCounts[t]??0)+1}function L6(e,t){return e.deck.find(e=>e.id===t)}function R6(e,t,n,r){if(r.service===`trim`)return $(`Trim is not in the slice`);if(!t.services.includes(r.service))return $(`That service is not in this shop`);let i=P6(e,n,r.service,r.service===`addTyping`?r.typing:void 0);if(i===null)return $(`That typing is not for sale`);if(e.money<i)return $(`Not enough money`);switch(r.service){case`addTyping`:{let t=L6(e,r.cardId);if(!t)return $(`No such card`);if(t.typings.includes(r.typing))return $(`The card already has that typing`);t.typings.push(r.typing);break}case`recolor`:{let t=L6(e,r.cardId);if(!t)return $(`No such card`);if(!L.includes(r.color))return $(`No such color`);if(t.color===r.color)return $(`The card is already that color`);t.color=r.color;break}case`removeCard`:{let t=e.deck.findIndex(e=>e.id===r.cardId);if(t<0)return $(`No such card`);if(e.deck.length<=1)return $(`Cannot remove the last card`);e.deck.splice(t,1);break}case`addPreviewSlot`:e.upgrades.extraPreviewSlots+=1;break;case`addLevelTime`:e.upgrades.extraLevelTime+=Aa.shop.levelTimePerBuy}return I6(e,r.service,i),F6}function z6(e,t,n){let r=e.currentStage;if(e.outcome)return $(`The run is over`);if(r.kind!==`shop`)return $(`Not in the shop`);switch(n.type){case`buyCard`:{let t=r.cardOffers[n.offerIndex];return!t||t.isSold?$(`That card is not for sale`):e.money<t.price?$(`Not enough money`):(e.deck.push({...t.item,typings:[...t.item.typings],id:s6(e.nextCardNumber)}),e.nextCardNumber+=1,e.money-=t.price,t.isSold=!0,F6)}case`buyRelic`:{let i=r.relicOffers[n.offerIndex];if(!i||i.isSold)return $(`That relic is not for sale`);if(e.money<i.price)return $(`Not enough money`);if(e.relics.some(e=>e.relicId===i.item))return $(`You already have that relic`);let a=zh({content:t,run:e,setNumber:e.setNumber}).relicSlotCount,o=-1;if(e.relics.length>=a){if(n.replacingRelicId===void 0)return $(`Relic slots are full: choose a relic to give up`);if(o=e.relics.findIndex(e=>e.relicId===n.replacingRelicId),o<0)return $(`You do not have the relic to give up`)}return o>=0&&e.relics.splice(o,1),e.relics.push({relicId:i.item,counters:{}}),e.money-=i.price,i.isSold=!0,F6}case`buyConsumable`:{let t=r.consumableOffers[n.offerIndex];if(!t||t.isSold)return $(`That consumable is not for sale`);if(e.money<t.price)return $(`Not enough money`);let i=e.consumableSlots.indexOf(null);return i<0?$(`Consumable slots are full`):(e.consumableSlots[i]=t.item,e.money-=t.price,t.isSold=!0,F6)}case`reroll`:{let n=N6(r);return e.money<n?$(`Not enough money`):(e.money-=n,r.rerollCount+=1,j6(r,e,t),F6)}case`useService`:return R6(e,r,t,n);case`leave`:return $(`Leaving is handled by leaveShop`)}}var B6=10;function V6(e,t){let n=[...e];for(let e=n.length-1;e>0;e--){let r=t.integer(0,e+1),i=n[e];n[e]=n[r],n[r]=i}return n}function H6(e){return v6.bosses.filter(t=>e.bosses[t]?.tier===`standard`)}function U6(e,t){let n=n=>(t.bosses[n]?.earliestSet??1)<=e.setNumber;if(!e.bossDeck.some(n)){let n=H6(t).filter(t=>!e.bossDeck.includes(t));e.bossDeck.push(...V6(n,Zh(e,`bosses`)))}let r=e.bossDeck.findIndex(n);if(r<0)return e.revealedBossId=null,null;let i=e.bossDeck.splice(0,r),a=e.bossDeck.shift()??null;return e.bossDeck.push(...i),e.revealedBossId=a,a}function W6(e,t,n=Mo,r={}){let{deck:i,nextCardNumber:a}=p6(t,0,n,e),o=H6(t),s={schemaVersion:4,seed:e,contentVersion:x6(t),startingDeckId:n,randomStreams:Jh(e),setNumber:1,stageIndex:0,currentStage:{kind:`shop`,cardOffers:[],relicOffers:[],consumableOffers:[],services:[],rerollCount:0,upcomingBossId:null},money:0,deck:i,nextCardNumber:a,relics:[],consumableSlots:Array(t.baseRules.consumableSlotCount).fill(null),upgrades:{extraPreviewSlots:0,extraLevelTime:0},servicePurchaseCounts:{},bossDeck:[],revealedBossId:null,stageResults:[],outcome:null};return r.hasTerrain===!0&&(s.hasTerrain=!0),s.bossDeck=V6(o,Zh(s,`bosses`)),U6(s,t),s.currentStage=t1(s,t,1),s}function G6(e,t){let{dollarsPerTenPercent:n,cap:r}=Aa.rollover;if(e<=t)return 0;if(t<=0)return r;let i=Math.floor((e-t)*B6/t);return Math.min(r,i*n)}function K6(e){if(e.currentStage.kind!==`scoreLevel`)throw Error(`Expected a score level, got ${e.currentStage.kind}`);return e.currentStage}function q6(e){let t=K6(e);if(t.timeRemaining=0,U_(t.player,t.elapsed,`stageEnd`),t.score<t.target)return e.outcome={result:`lost`,reason:`missedTarget`,setNumber:e.setNumber,stageIndex:e.stageIndex},!1;let n={setNumber:e.setNumber,stageIndex:e.stageIndex,kind:`scoreLevel`,score:t.score,target:t.target,duration:t.elapsed,moneyEarned:{clearReward:Aa.clearReward,rollover:G6(t.score,t.target),other:0},bestClear:t.player.bestClear};return e.stageResults.push(n),e.money+=n.moneyEarned.clearReward+n.moneyEarned.rollover,!0}function J6(e){let t=e.stageResults.at(-1);return e.outcome===null&&e.currentStage.kind!==`shop`&&t!==void 0&&t.setNumber===e.setNumber&&t.stageIndex===e.stageIndex}function Y6(e,t){if(e.outcome)throw Error(`endBossStage: the run is over`);if(e.stageIndex!==2)throw Error(`endBossStage: stage ${e.stageIndex} is not the boss`);return t.isWon?(e.stageResults.push({setNumber:e.setNumber,stageIndex:2,kind:`bossFight`,score:t.score,target:null,duration:t.duration,moneyEarned:{clearReward:Aa.bossReward,rollover:0,other:0},bestClear:t.bestClear}),e.money+=Aa.bossReward,e.setNumber>=Na.sliceFinalSet&&(e.outcome={result:`won`,reason:`sliceComplete`,setNumber:e.setNumber,stageIndex:2}),!0):(e.outcome={result:`lost`,reason:`toppedOut`,setNumber:e.setNumber,stageIndex:e.stageIndex},!1)}function X6(e,t){if(!J6(e))throw Error(`enterShop: the current stage has not finished, or the run is over`);let n=M6(e,t);return e.currentStage=n,n}function Z6(e,t){e.setNumber+=1,e.stageIndex=0,U6(e,t);let n=t1(e,t,1);return e.currentStage=n,n}function Q6(e,t,n={}){if(e.outcome)throw Error(`leaveShop: the run is over`);if(e.currentStage.kind!==`shop`)throw Error(`leaveShop: expected the shop, got ${e.currentStage.kind}`);if(e.stageIndex===2)return Z6(e,t);if(e.stageIndex===0){e.stageIndex=1;let n=t1(e,t,2);return e.currentStage=n,n}if(e.stageIndex=2,!(n.stubBoss??Na.isBossStageStubbed)){let n=r1(e,t);return e.currentStage=n,n}if(Y6(e,{isWon:!0,score:0,duration:0,bestClear:0}),e.outcome)return e.currentStage;let r=M6(e,t);return e.currentStage=r,r}var $6=3,eb=2,tb=[[`golden`],[`steel`],[`heavy`],[`hourglass`],[],[`heavy`,`steel`],[`golden`],[`steel`],[`heavy`],[`hourglass`],[],[`golden`,`hourglass`],[`heavy`,`steel`]];function nb(e,t,n,r){let i={id:s6(e.nextCardNumber),shapeId:t,color:n,typings:r,isCurse:!1,origin:`starting`};return e.nextCardNumber+=1,i}function rb(e,t){let n=Yh(Jh(`${e.seed}:devdeck`).draws);return Object.keys(t.shapes).map(t=>nb(e,t,n.pick(L),[]))}function ib(e,t){let n=[],r=Object.values(t.shapes).filter(e=>e.isInStartingDeck).map(e=>e.id);for(let t of r)for(let r of L){let i=tb[n.length%tb.length]??[];n.push(nb(e,t,r,[...i]))}return n}function ab(e){return e===`pentominoes`||e===`typings`?e:null}function ob(e){return e===`forge`?e:null}function sb(e,t){let n=e.pieces.active;if(!n)throw Error(`setupForgeScenario: no active piece`);n.card.typings.includes(`steel`)||n.card.typings.push(`steel`);let r={...e,pieces:{...e.pieces,active:{...n,position:{...n.position}}}};p_(r,t.baseRules,t,0);let i=t_(r.pieces.active??n,t),a=Math.min(...i.map(e=>e.row)),o=new Set(i.map(e=>e.column)),s=new Set(i.filter(e=>e.row===a).map(e=>e.column)),c=e.board.width;for(let t=0;t<c;t++){if(s.has(t))continue;let n=L[t%L.length]??`red`;Gp(e.board,{column:t,row:a},{kind:`block`,color:n,typings:[`steel`],cardId:null,drawId:null,placedAt:0})}for(let t=1;t<=eb;t++)for(let n=0;n<c;n++){if(!(n<$6-t+1||n>=c-($6-t+1))||o.has(n))continue;let r=L[(n+t*2)%L.length]??`blue`;Gp(e.board,{column:n,row:a+t},{kind:`block`,color:r,typings:[],cardId:null,drawId:null,placedAt:0})}return a}function cb(e,t,n){let r=!1;n.deck===`pentominoes`?(e.deck=rb(e,t),r=!0):n.deck===`typings`&&(e.deck=ib(e,t),r=!0),n.previewSlots!==null&&(e.upgrades.extraPreviewSlots=Math.max(0,n.previewSlots-t.baseRules.previewSlotCount),r=!0),r&&e.currentStage.kind===`scoreLevel`&&(e.currentStage=t1(e,t,e.currentStage.levelInSet)),n.scenario===`forge`&&e.currentStage.kind===`scoreLevel`&&sb(e.currentStage.player,t)}var lb=2,ub=4,db=[90,200],fb={light:1,medium:2,heavy:3};function pb(e){let t=null,n=e=>{(t===null||fb[e]>fb[t])&&(t=e)};for(let t of e)`side`in t&&t.side===`boss`||(t.type===`rowsForged`?n(`heavy`):t.type===`pieceLocked`&&t.place.wasHardDropped?n(`light`):t.type===`rowsCleared`&&t.event.cause!==`cascade`&&t.event.rows.length>=lb?n(t.event.rows.length>=ub?`heavy`:`medium`):t.type===`garbageLanded`&&n(`medium`));return t}function mb(e){for(let t of e)if(t.type===`rowsForged`&&t.side!==`boss`)return db;return[]}var hb=`block-roguelike:`,gb=class e{storage;memory=new Map;constructor(t=e.defaultStorage()){this.storage=t}static defaultStorage(){try{return typeof localStorage>`u`?null:localStorage}catch{return null}}read(e){try{let t=this.storage?.getItem(hb+e);if(t!=null)return Promise.resolve(t)}catch{}return Promise.resolve(this.memory.get(e)??null)}write(e,t){this.memory.set(e,t);try{this.storage?.setItem(hb+e,t)}catch{}return Promise.resolve()}},_b=class{primary;fallback;constructor(e,t=new gb){this.primary=e,this.fallback=t}async read(e){try{return await this.primary.read(e)}catch{return this.fallback.read(e)}}async write(e,t){try{await this.primary.write(e,t)}catch{await this.fallback.write(e,t)}}},vb=[[0,[]],[1,[1]],[2,[1,1]],[-1,[-1]],[3,[1,1,1]]];function yb(e,t,n=0){let r=Hp(e),{cells:i,width:a}=e,o=[],s=0,c=0,l=0;for(let e=0;e<a;e++){let t=r;for(;t>0&&i[(t-1)*a+e]==null;)t--;for(let n=e;n<(t-1)*a+e;n+=a)i[n]??s++;o.push(t),c+=t,t>l&&(l=t)}let u=0,d=0;for(let e=0;e<a;e++){let t=o[e]??0,n=e>0?o[e-1]??0:r,i=e<a-1?o[e+1]??0:r;e>0&&(u+=Math.abs(t-n)),d=Math.max(d,Math.min(n,i)-t)}let f=t.rowsCleared,p=f[Math.min(n,f.length-1)]??0;return t.aggregateHeight*c+t.holes*s+t.bumpiness*u+t.maxHeight*l+t.wellDepth*Math.min(d,t.wellDepthCap)+p}function bb(e,t,n,r){let{board:i}=e,a=Hp(i);for(let o=0;o<t.length;o++){let s=t[o],c=n+s.column,l=r+s.row;if(c<0||c>=i.width||l<0||l>=a||i.cells[H(i,c,l)]!=null||e.lockedColumns[c])return!1}return!0}function xb(e,t){let{content:n}=e,r=e.scratch,i=e.board.cells;for(let e=0;e<i.length;e++)r.cells[e]=i[e]??null;for(let n=0;n<t.length;n++)r.cells[t[n]]=e.square;e.hasHeavy&&Mg(r,n);let a=0,o=Pg(r,n);for(;o.length>0&&(a+=o.length,Fg(r,o,n),e.hasHeavy&&Mg(r,n).length);)o=Pg(r,n);return{rowsCleared:a,score:yb(r,e.weights,a)}}function Sb(e,t){return e-t}function Cb(e,t){let n=0;for(let r=0;r<e.length;r++)n=n*(t+1)+e[r]+1;return n}function wb(e,t,n,r,i=La.placementWeights.stacker){let a=e.pieces.active;if(!a||!t.isHardDropEnabled)return[];let o=e.board,s=e_(n,a.card.shapeId),c={kind:`block`,color:a.card.color,typings:a.card.typings,cardId:a.card.cardId,drawId:a.card.id,placedAt:r},l=[];for(let e=0;e<o.width;e++)l.push(Kp(o,e,r));let u={board:o,piece:a,content:n,lockedColumns:l,hasHeavy:kg(c,n)||o.cells.some(e=>e!=null&&kg(e,n)),square:c,weights:i,scratch:{...o,cells:o.cells.slice(),lockedColumns:[...o.lockedColumns]}},d={...e,pieces:{...e.pieces,active:null}},f=[],p=new Map,m=(e,t,n)=>{let r=s.rotationStates[e.rotation]??s.squares,{column:i}=e.position,a=e.position.row;for(;bb(u,r,i,a-1);)a--;let c=r.map(e=>H(o,i+e.column,a+e.row)).sort(Sb),l=Cb(c,o.cells.length),d=Math.abs(t)+Math.abs(n),m=p.get(l);if(m!==void 0){let r=f[m];r&&Math.abs(r.turns)+Math.abs(r.shift)>d&&(r.turns=t,r.shift=n,r.rotation=e.rotation,r.position={column:i,row:a});return}p.set(l,f.length);let{rowsCleared:h,score:g}=xb(u,c);f.push({turns:t,shift:n,rotation:e.rotation,position:{column:i,row:a},rowsCleared:h,score:g})};for(let[e,i]of vb){let o={...a};if(d.pieces.active=o,!i.every(e=>l_(d,e,t,n,r)))continue;let s={rotation:o.rotation,position:o.position};m(o,e,0);for(let i of[-1,1]){o.rotation=s.rotation,o.position=s.position;let a=0;for(;c_(d,i,t,n,r);)a+=i,m(o,e,a)}}let h=e=>Math.abs(e.turns)+Math.abs(e.shift);return f.sort((e,t)=>t.score-e.score||h(e)-h(t))}function Tb(e,t){let n=[],r=e.turns<0?-1:1;for(let i=0;i<Math.abs(e.turns);i++)n.push({at:t,type:`rotate`,direction:r});for(let r=0;r<Math.abs(e.shift);r++)n.push({at:t,type:`move`,direction:e.shift<0?-1:1});return n.push({at:t,type:`hardDrop`}),n}function Eb(e,t){let n=Math.min(1,Math.max(0,t));return{...e,thinkTime:Math.max(0,Math.round(e.thinkTime*(Pa.aiThinkTimeSkillBase-n))),mistakeRate:e.mistakeRate*(1-n)}}var Db=Object.freeze([]);function Ob(e){return-(e+1)}function kb(e){let t=Pa.aiInputIntervalMs;return Math.floor(e/t)!==Math.floor((e-10)/t)}function Ab(e,t,n,r,i){let{ai:a}=e.boss,o=e.boss.pieces.active;if(a.thinkTimeRemaining=0,!o)return;let s=t.isHardDropEnabled?t:{...t,isHardDropEnabled:!0},c=wb(e.boss,s,n,e.elapsed,La.placementWeights[i.playStyle]),l=r.next()<i.mistakeRate,u=0;l&&c.length>1&&(u=r.integer(1,Math.min(c.length,Pa.aiMistakeCandidates+1)));let d=c[u];d&&(a.plannedPlacement={column:d.position.column,rotation:d.rotation},a.thinkTimeRemaining=Ob(o.card.id))}function jb(e,t,n,r,i=Pa.defaultAiSkill){let a=e.boss,{ai:o}=a,s=a.pieces.active,c=n.bosses[e.bossId];if(!s||!c||a.hasToppedOut)return Db;let l=e.elapsed;if(o.plannedPlacement&&o.thinkTimeRemaining!==Ob(s.card.id)&&(o.plannedPlacement=null,o.thinkTimeRemaining=0),!o.plannedPlacement){let s=null;if(o.thinkTimeRemaining<=0){if(a.isSoftDropping&&(s={at:l,type:`softDrop`,isPressed:!1}),o.thinkTimeRemaining=Eb(c.aiProfile,i).thinkTime,o.thinkTimeRemaining>0)return s?[s]:Db}else if(o.thinkTimeRemaining-=10,o.thinkTimeRemaining>0)return Db;Ab(e,t,n,r,Eb(c.aiProfile,i));let u=o.plannedPlacement?Mb(e,t,l):Db;return s?[s,...u]:u}return kb(l)?Mb(e,t,l):Db}function Mb(e,t,n){let r=e.boss,{ai:i}=r,a=r.pieces.active,o=i.plannedPlacement;if(!a||!o)return Db;let s=(o.rotation-a.rotation+4)%4;if(s!==0)return[{at:n,type:`rotate`,direction:s===3?-1:1}];let c=o.column-a.position.column;return c===0?t.isHardDropEnabled?(i.plannedPlacement=null,i.thinkTimeRemaining=0,[{at:n,type:`hardDrop`}]):r.isSoftDropping?Db:[{at:n,type:`softDrop`,isPressed:!0}]:[{at:n,type:`move`,direction:c<0?-1:1}]}function Nb(e,t){let n=Pb.get(e);n||(n=new Map,Pb.set(e,n));let r=n.get(t);if(!r){let i=e.sets.find(e=>e.setNumber===t)?.bossAiSkill;r=(e,t,n,r)=>jb(e,t,n,r,i),n.set(t,r)}return r}var Pb=new WeakMap;function Fb(e){let t=e.currentStage;return e.outcome===null&&t.kind===`scoreLevel`&&t.timeRemaining>0&&!t.player.hasToppedOut}function Ib(e){let t=e.currentStage;return e.outcome===null&&t.kind===`bossFight`&&!t.player.hasToppedOut&&!t.boss.hasToppedOut}function Lb(e){return Fb(e)||Ib(e)}function Rb(e){return Lb(e.run)}function zb(e,t){e.events.push(e.side&&!(`side`in t)?{...t,side:e.side}:t)}function Bb(e){let{rulesInput:t,field:n,stage:r}=e;t.activeEffects=n.activeEffects,t.isCascading=n.cascade.isActive,r.kind===`bossFight`&&(t.bossPhase=r.boss.phase);let i=Hh(n,t);e.rules=i.rules,e.modifiers=i.modifiers}function Vb(e,t){for(let n of t)zb(e,{type:`effectPopup`,source:n.source,text:n.text})}function Hb(e){let t=e1(e.target,e.rules,e.content,e.modifiers);if(Vb(e,t.popups),t.spawned&&t.drawId!==null)zb(e,{type:`pieceSpawned`,drawId:t.drawId});else if(e.field.hasToppedOut){let t=e.run;e.stage.kind===`scoreLevel`&&(t.outcome={result:`lost`,reason:`toppedOut`,setNumber:t.setNumber,stageIndex:t.stageIndex}),zb(e,{type:`toppedOut`})}}function Ub(e,t){t.length>0&&zb(e,{type:`heavySettled`,moves:[...t]})}function Wb(e,t){if(zb(e,{type:`rowsCleared`,event:t.event,breakdown:t.breakdown}),t.forge){let{rows:n,multiplier:r,money:i,oreDraws:a}=t.forge,o=new Set(n),s=t.event.clearedSquares.filter(e=>o.has(e.row));zb(e,{type:`rowsForged`,rows:[...n],count:n.length,multiplier:r,money:i,oreDraws:a,squares:s})}if(t.terrain&&t.terrain.squares.length>0){let{ore:n,crystal:r,lava:i,money:a,squares:o}=t.terrain;zb(e,{type:`terrainDug`,ore:n,crystal:r,lava:i,money:a,squares:[...o]})}Vb(e,t.popups),Ub(e,t.heavyMoves),t.terrain&&t.terrain.burned.length>0&&zb(e,{type:`lavaBurned`,squares:[...t.terrain.burned]}),G_(e.field,e.target.now,t.event.rows.length),e.bookClear(e,t)}function Gb(e,t){e.stage.kind===`scoreLevel`&&(e.stage.score+=t.breakdown.total,e.stage.clearLog.push(t.breakdown))}function Kb(e,t){let{stage:n,field:r,target:i}=e,a=i.opponent;if(n.kind!==`bossFight`||!a||!e.side)return;for(let n of b_(r,t.event.rows.length))zb(e,{type:`garbageCancelled`,side:e.side,attackId:n.attackId,rows:n.rows});let o=x_(r,S_(t.event.clearedSquares),e.rules);o>0&&zb(e,{type:`garbageDelayed`,side:e.side,delay:o});let s=y_(n,a,__(r,t.breakdown.total,e.rules),i.now,e.rules,`attackMeter`);s&&qb(e,{type:`garbageQueued`,attack:s}),r===n.boss&&(n.boss.clearsSinceSpecialAttack+=1)}function qb(e,t){let n=e.side===`boss`?`player`:`boss`;if(t.type===`garbageQueued`){let{id:r,rowCount:i,landsAt:a,source:o}=t.attack;zb(e,{type:`garbageQueued`,side:n,attackId:r,rows:i,landsAt:a,source:o})}else zb(e,{type:`columnLocked`,side:n,column:t.lock.column,until:t.lock.until})}function Jb(e){let t=e.field,n=()=>(Bb(e),{rules:e.rules,modifiers:e.modifiers});for(;t.resolution.phase!==`none`&&t.resolution.delayRemaining<=0;){let t=Wg({target:e.target,content:e.content,getRules:n});t.cascadeStarted&&zb(e,{type:`cascadeStarted`}),Vb(e,t.startPopups),t.clear&&Wb(e,t.clear),t.cascadeEnded&&zb(e,{type:`cascadeEnded`,steps:t.cascadeEnded.steps}),Vb(e,t.endPopups),Bb(e)}t.resolution.phase===`none`&&!t.pieces.active&&Hb(e)}function Yb(e,t){let{target:n}=e;zb(e,{type:`pieceLocked`,place:t});let r=[...Mg(e.field.board,e.content)],i=Vg(n,e.content,r);Ub(e,r),i.length>0&&zb(e,{type:`lavaBurned`,squares:i});let a=q_(n,e.rules,e.content);Vb(e,z_(n,A_(e.modifiers,`onPlace`,t,a)));let o=Ug({target:n,rules:e.rules,modifiers:e.modifiers,content:e.content,causingDrawId:t.card.id});for(let t of o)Wb(e,t);Bb(e),Jb(e)}function Xb(e,t){return e===`none`?!0:e===`color`?typeof t==`string`:typeof t==`object`}function Zb(e,t){let n={content:e.content,rules:e.rules,modifiers:e.modifiers,clears:[],attacks:[]};Vb(e,z_(e.target,t,n));for(let t of n.clears)Wb(e,t);for(let t of n.attacks??[])qb(e,t);Bb(e)}function Qb(e,t,n){let{run:r,content:i,target:a}=e;if(e.side===`boss`)return;let o=r.consumableSlots[t],s=o?i.consumables[o]:void 0;if(!o||!s||!Xb(s.target.kind,n))return;let c=s.activate(q_(a,e.rules,i),n);c.length!==0&&(r.consumableSlots[t]=null,zb(e,{type:`consumableUsed`,consumableId:o,slotIndex:t}),Zb(e,c))}function $b(e,t){let{field:n,rules:r,content:i,target:a}=e,o=a.now;switch(t.type){case`move`:c_(n,t.direction,r,i,o);break;case`rotate`:l_(n,t.direction,r,i,o);break;case`softDrop`:n.isSoftDropping=t.isPressed;break;case`hardDrop`:{if(p_(n,r,i,o)===null)break;let t=m_(n,i,o,!0);t&&Yb(e,t);break}case`swap`:{let s=h_(n,t.slotIndex,r,i,o,n.pieces.upcomingDraws[0]??null);if(!s.swapped)break;s.usedNextDraw&&(n.pieces.upcomingDraws.shift(),Vb(e,Q_(a,r,i,e.modifiers))),zb(e,{type:`swapped`,slotIndex:t.slotIndex});break}case`useConsumable`:Qb(e,t.slotIndex,t.picked)}}function e8(e,t){let{field:n,content:r}=e,i=e.target.now;for(let n=0;n<t.length;n++)Rb(e)&&$b(e,t[n]);if(U_(n,i).length>0&&Bb(e),t8(n,i)&&(n.board.lockedColumns=n.board.lockedColumns.filter(e=>i<e.until)),Rb(e)&&Vb(e,$_(e.target,e.rules,r,e.modifiers)),Rb(e)){if(n.resolution.phase!==`none`)n.resolution.delayRemaining=Math.max(0,n.resolution.delayRemaining-10),Jb(e);else if(!n.pieces.active)Hb(e);else if(f_(n,e.rules,r,10,i).isLockDue){let t=m_(n,r,i,!1);t&&Yb(e,t)}}}function t8(e,t){let n=e.board.lockedColumns;for(let e=0;e<n.length;e++)if(n[e].until<=t)return!0;return!1}function n8(e){if(!r8(e.modifiers,`onTick`))return;let t=q_(e.target,e.rules,e.content);Vb(e,z_(e.target,A_(e.modifiers,`onTick`,10,t)))}function r8(e,t){for(let n=0;n<e.length;n++)if(e[n].hooks?.[t])return!0;return!1}var i8=new WeakMap;function a8(e,t,n,r,i){let{run:a,stage:o,content:s,events:c}=e,l=o.elapsed,u=i8.get(t);return u&&u.stage===o&&u.side===n&&u.target.opponent===r?(u.run=a,u.content=s,u.events=c,u.bookClear=i,u.target.run=a,u.target.now=l,u.rulesInput.content=s,u.rulesInput.run=a,u.rulesInput.setNumber=a.setNumber):(u={run:a,stage:o,content:s,events:c,field:t,side:n,target:r?{run:a,stage:o,field:t,opponent:r,now:l}:{run:a,stage:o,field:t,now:l},rulesInput:o.kind===`bossFight`&&n!==null?n1(a,s,o,n):{content:s,run:a,setNumber:a.setNumber,activeEffects:t.activeEffects,isCascading:t.cascade.isActive},rules:s.baseRules,modifiers:[],bookClear:i},i8.set(t,u)),Bb(u),u}var o8=Object.freeze({due:Object.freeze([]),pending:Object.freeze([])});function s8(e,t){if(e.length===0)return o8;let n=[],r=[];for(let i of e)(i.at>t?r:n).push(i);return{due:n,pending:r}}function c8(e,t,n,r){let i=[],a=a8({run:e,stage:t,content:r,events:i},t.player,null,void 0,Gb),{due:o,pending:s}=s8(n,t.elapsed);if(e8(a,o),e.outcome)return{events:i,pendingInputs:s};if(a.rules.isClockPaused||(t.timeRemaining=Math.max(0,t.timeRemaining-10)),t.timeRemaining>0&&n8(a),t.elapsed+=10,t.timeRemaining<=0){let n=q6(e);i.push({type:`levelEnded`,cleared:n,score:t.score,target:t.target})}return{events:i,pendingInputs:s}}function l8(e){let{run:t,stage:n}=e;if(n.kind!==`bossFight`)return!1;let r=n.player.hasToppedOut;if(!r&&!n.boss.hasToppedOut)return!1;n.elapsed=e.target.now+10,U_(n.player,n.elapsed,`stageEnd`),U_(n.boss,n.elapsed,`stageEnd`);let i=n.player.totalScore;return Y6(t,{isWon:!r,score:i,duration:n.elapsed,bestClear:n.player.bestClear}),r||e.events.push({type:`bossDefeated`,bossId:n.bossId,score:i,duration:n.elapsed}),!0}function u8(e){let{stage:t,content:n}=e;if(t.kind!==`bossFight`)return;let r=n.bosses[t.bossId];if(!r)return;let i=r.specialAttack,a=i.trigger,o;a.kind===`cooldown`?(o=t.boss.specialAttackCooldown<=0,o&&(t.boss.specialAttackCooldown=a.interval),t.boss.specialAttackCooldown-=10):(o=t.boss.clearsSinceSpecialAttack>=a.clearCount,o&&(t.boss.clearsSinceSpecialAttack=0)),o&&(e.events.push({type:`specialAttack`,bossId:t.bossId,description:i.description}),Zb(e,i.execute(q_(e.target,e.rules,n))))}function d8(e){let t=O_(e.field,e.target.now,Zh(e.run,`bosses`),e.content);t.rows>0&&zb(e,{type:`garbageLanded`,side:e.side??`player`,rows:t.rows}),t.toppedOut&&zb(e,{type:`toppedOut`})}function f8(e,t,n,r,i){let a=[],o={run:e,stage:t,content:r,events:a},s=a8(o,t.player,`player`,t.boss,Kb),c=a8(o,t.boss,`boss`,t.player,Kb),{due:l,pending:u}=s8(n,t.elapsed),d={events:a,pendingInputs:u};return e8(s,l),l8(s)||(e8(c,s8((i.bossInputs??Nb(r,e.setNumber))(t,c.rules,r,Zh(e,`ai`)),t.elapsed).due),l8(s))||(u8(c),l8(s))||(d8(s),d8(c),l8(s))||(n8(s),n8(c),t.elapsed+=10),d}function p8(e,t,n,r={}){let i=e.currentStage;return i.kind===`scoreLevel`&&Fb(e)?c8(e,i,t,n):i.kind===`bossFight`&&Ib(e)?f8(e,i,t,n,r):{events:[],pendingInputs:[...t]}}function m8(e,t=20,n=La.placementWeights.stacker){let r=-1,i=0;return a=>{let o=a.currentStage;if(o.kind===`shop`||a.outcome)return[];let s=o.player.pieces.active;if(!s||(s.card.id!==r&&(r=s.card.id,i=0),i++<t))return[];let c=zh(o.kind===`bossFight`?n1(a,e,o,`player`):{content:e,run:a,setNumber:a.setNumber,activeEffects:o.player.activeEffects}),[l]=wb(o.player,c,e,o.elapsed,n);return l?Tb(l,o.elapsed):[]}}function h8(e,t,n,r){let i=e+Math.max(0,t),a=Math.floor(i/n),o=Math.min(a,r),s=i-a*n,c=(a-o)*n;return{steps:o,remainderMs:s,alpha:s/n,droppedMs:c}}function g8(e){return`${e.shapeId}|${e.color}|${[...e.typings].sort().join(`+`)}`}function _8(e,t,n,r=()=>`normal`){let i=Object.keys(t.shapes),a=new Map;for(let t of e){let e=a.get(t.shapeId)??new Map;a.set(t.shapeId,e);let n=g8(t);e.set(n,[...e.get(n)??[],t])}let o=e=>{let t=i.indexOf(e);return t<0?i.length:t},s=[],c=[];for(let e of[...a.keys()].sort((e,t)=>o(e)-o(t))){let t=[...a.get(e)?.values()??[]].sort((e,t)=>{let n=e[0],r=t[0],i=L.indexOf(n.color)-L.indexOf(r.color);return i===0?g8(n).localeCompare(g8(r)):i});for(let i=0;i<t.length;i+=n){let a=t.slice(i,i+n);s.push({...i===0?{shapeId:e}:{},items:a.map(t=>{let n=t[0];return{kind:`chip`,card:{shapeId:e,color:n.color,typings:n.typings},count:t.length,state:r(t)}})}),c.push(a)}}return{rows:s,cards:c}}function v8(e,t){let n=e.typings.map(e=>t.typings[e]?.name??e);return`${e.shapeId} ${e.color}${n.length>0?`, ${n.join(` + `)}`:``}`}function y8(e,t,n,r){let i=_8(e,t,r),a=G4(i.rows.map(e=>e.items.length),n),o=i.cards[a.row]?.[a.column],s=o?.[0],c=s?`${v8(s,t)}${o.length>1?` (x${o.length})`:``}`:``;return{title:`DECK`,header:[{left:`${e.length} cards`,right:``,tone:`text`,rightTone:`dim`}],rows:i.rows,cursor:a,footer:`${c}\nEsc: back`,footerTone:`dim`,isOverlay:!1}}var b8=208;function x8(e,t){return e.at-t.at}var S8=[`Resume`,`Deck`,`Settings`],C8=class{run;content;input;renderer;isDemo;audio;pendingInputs=[];cellsBeforeStep=[];carriedMs=0;alpha=0;menu=null;demoPolicy=null;hold=null;lastCombo=0;lastSeconds=1/0;debugLog=[];onOpenSettings=null;onEvents=null;lastStepsMs=0;lastStepCount=0;constructor(e,t,n,r,i,a=null){this.run=e,this.content=t,this.input=n,this.renderer=r,this.isDemo=i,this.audio=a}get isMenuOpen(){return this.menu!==null}begin(){this.input.setInterceptor(e=>this.intercept(e)),this.demoPolicy=this.isDemo?m8(this.content,Math.round(La.demoThinkMs/10)):null,this.renderer.popups.clear(),this.renderer.resetFeel(),this.lastCombo=0,this.lastSeconds=1/0,this.dropHold(),this.pendingInputs=[],this.carriedMs=0,this.alpha=0,this.menu=null,this.input.setEnabled(!0)}end(){this.dropHold(),this.pendingInputs=[],this.carriedMs=0,this.alpha=0,this.menu=null,this.input.setEnabled(!1)}get isHolding(){return this.hold!==null}frame(e){if(this.menu)return!1;if(this.hold)return this.hold.remainingMs-=e,this.hold.remainingMs>0?!1:(this.releaseHold(),!Lb(this.run));let t=Ey(this.renderer.reducedMotion),n=h8(this.carriedMs,e,10,25);if(this.carriedMs=n.remainderMs,this.alpha=n.alpha,n.steps>0){let e=this.nextStepTime()+(n.steps-1)*10,r=this.input.drain(e),i=r.length===0?this.pendingInputs:[...this.pendingInputs,...r].sort(x8),a=0,o=0;for(let e=0;e<n.steps;e++){if(this.demoPolicy){let e=this.demoPolicy(this.run);e.length>0&&(i=[...i,...e])}let e=t>0?this.playerCells():null,n=performance.now(),r=p8(this.run,i,this.content);a+=performance.now()-n,o++,i=r.pendingInputs;let s=e?Ly(r.events):null;if(e&&s&&Lb(this.run)){this.startHold(r.events,s,e,t);break}if(this.deliver(r.events),!Lb(this.run)||this.hold)break}this.lastStepsMs=a,this.lastStepCount=o,this.pendingInputs=i,this.watchClock()}return!Lb(this.run)}deliver(e){this.audio?.handleEvents(e),this.handleEvents(e),this.onEvents?.(e),this.watchCombo(),this.startClearStop(e)}startClearStop(e){if(this.hold||this.renderer.reducedMotion||!Lb(this.run))return;let t=0;for(let n of e)n.type!==`rowsCleared`||`side`in n&&n.side===`boss`||(t=Math.max(t,ty(n.event.rows.length,n.event.comboStep,n.event.cause===`cascade`)));t<=0||(this.hold={remainingMs:t,events:null},this.renderer.hitStop(t),this.carriedMs=0)}watchClock(){let e=this.run.currentStage;if(e.kind!==`scoreLevel`||!Lb(this.run))return;let t=Math.ceil(Math.max(0,e.timeRemaining)/1e3),n=hs(this.lastSeconds,t);this.lastSeconds=t,n!==0&&(this.renderer.clockTick(n),this.audio?.play(n<=5?`countdownUrgent`:`countdown`,5-Math.min(n,5)))}watchCombo(){let e=this.run.currentStage;if(e.kind===`shop`)return;let t=e.player.comboStep,n=uy(this.lastCombo,t);this.lastCombo=t,n===`up`?(this.renderer.comboUp(t-1),this.audio?.play(`comboUp`,qo(t))):n===`break`&&(this.renderer.comboBreak(),this.audio?.play(`comboBreak`))}playerCells(){let e=this.run.currentStage;if(e.kind===`shop`)return null;let t=e.player.board.cells,n=this.cellsBeforeStep;n.length=t.length;for(let e=0;e<t.length;e++)n[e]=t[e]??null;return n}startHold(e,t,n,r){let i=this.run.currentStage;if(i.kind===`shop`)return;let a=Py(n,i.player.board.width,Ry(e),t.squares);this.renderer.beginForgeHold(i.player,a,t.rows,r,Iy(e,t)),this.audio?.play(`forgeRise`),this.hold={remainingMs:r,events:e},this.carriedMs=0}releaseHold(){let e=this.hold;e&&(this.hold=null,this.carriedMs=0,e.events&&(this.renderer.endForgeHold(),this.deliver(e.events)))}dropHold(){this.hold?.events&&this.renderer.endForgeHold(),this.hold=null}reactToForge(e){this.renderer.forgeImpact(e.rows,e.money,e.multiplier,this.run.currentStage.kind===`bossFight`)}pause(){return!this.menu&&(this.openMenu({kind:`pause`,cursor:{row:0,column:0}}),!0)}handleMenuKey(e){let t=this.menu;if(t)switch(e.kind){case`move`:t.cursor=K4(this.rowLengths(),t.cursor,e.direction);break;case`select`:this.select();break;case`back`:t.kind===`deck`?this.menu={kind:`pause`,cursor:{row:1,column:0}}:this.closeMenu();break;case`number`:t.kind===`paint`&&e.value<=L.length&&(t.cursor={row:0,column:e.value-1},this.select())}}handleTap(e){this.menu&&(this.menu.cursor=G4(this.rowLengths(),e),this.select())}menuView(){let e=this.menu;if(!e)return null;switch(e.kind){case`pause`:return{title:`PAUSED`,header:[],rows:S8.map(e=>({items:[{kind:`line`,label:e,price:``,detail:``,state:`normal`}]})),cursor:e.cursor,footer:`Enter: pick  Esc: resume`,footerTone:`dim`,isOverlay:!0};case`deck`:{let t=y8(this.run.deck,this.content,e.cursor,b4(b8));return e.cursor=t.cursor,t}case`paint`:{let t=L[e.cursor.column]??``;return{title:`PAINT`,header:[{left:`Recolor this piece's card`,right:``,tone:`text`,rightTone:`dim`}],rows:[{items:L.map((e,t)=>({kind:`swatch`,color:e,label:String(t+1),state:`normal`}))}],cursor:e.cursor,footer:`${t}\nArrows/1-6, Enter: paint  Esc: cancel`,footerTone:`dim`,isOverlay:!0}}}}debugFinish(){let e=this.run.currentStage;e.kind!==`scoreLevel`||this.menu||(e.score=Math.max(e.score,e.target),e.timeRemaining=Math.min(e.timeRemaining,10))}debugLose(){}nextStepTime(){let e=this.run.currentStage;return e.kind===`shop`?0:e.elapsed}intercept(e){if(e!==`consumable1`&&e!==`consumable2`)return!1;let t=e===`consumable1`?0:1,n=this.run.consumableSlots[t],r=n?this.content.consumables[n]:void 0,i=this.run.currentStage;return r?.target.kind!==`color`||i.kind===`shop`||!i.player.pieces.active?!1:(this.openMenu({kind:`paint`,slotIndex:t,cursor:{row:0,column:L.indexOf(i.player.pieces.active.card.color)}}),!0)}select(){let e=this.menu;if(e){if(e.kind===`pause`){let t=S8[e.cursor.row];t===`Deck`?this.menu={kind:`deck`,cursor:{row:0,column:0}}:t===`Settings`?this.onOpenSettings?.():this.closeMenu()}else if(e.kind===`paint`){let t=L[e.cursor.column];t&&(this.pendingInputs=[...this.pendingInputs,{at:this.nextStepTime(),type:`useConsumable`,slotIndex:e.slotIndex,picked:t}]),this.closeMenu()}}}rowLengths(){return this.menuView()?.rows.map(e=>e.items.length)??[]}openMenu(e){this.menu=e,this.input.setEnabled(!1)}closeMenu(){this.menu=null,this.carriedMs=0,this.input.setEnabled(!0)}handleEvents(e){for(let t of e)if(!(`side`in t&&t.side===`boss`)){if(t.type===`rowsCleared`){if(this.renderer.flashRows(t.event.rows,t.event.comboStep),t.event.steelRowCount>0&&t.side===void 0){let e=this.run.currentStage;e.kind!==`shop`&&this.renderer.steelRang(Ph(e.player.board,t.event.rows,this.content))}this.renderer.popups.showBreakdown(t.breakdown,t.event.cause===`cascade`);let{headline:e}=L2(t.breakdown);this.debugLog.push(`${t.breakdown.rowsCleared}r ${e}  ${t.breakdown.mult.map(e=>e.label).join(`, `)}`),this.debugLog.length>6&&this.debugLog.shift()}else t.type===`rowsForged`?this.reactToForge(t):t.type===`terrainDug`&&t.side===void 0?this.renderer.terrainDug(t.squares):t.type===`lavaBurned`&&t.side===void 0?this.renderer.lavaBurned(t.squares):t.type===`heavySettled`&&t.side===void 0?this.renderer.heavyDropped(t.moves):t.type===`pieceLocked`&&t.side===void 0?this.renderer.pieceLocked(t.place):t.type===`effectPopup`&&this.renderer.popups.showEffect(t.text)}}},w8=class extends C8{begin(){super.begin(),this.renderer.boss.reset()}end(){super.end(),this.renderer.boss.reset()}debugFinish(){this.dropGarbage(`boss`)}debugLose(){this.dropGarbage(`player`)}handleEvents(e){this.renderer.boss.handleEvents(e,this.content);for(let t of e)`side`in t&&t.side===`boss`||(t.type===`rowsCleared`?(this.renderer.popups.showBreakdown(t.breakdown,t.event.cause===`cascade`),this.debugLog.push(`${t.breakdown.rowsCleared}r ${L2(t.breakdown).headline}`),this.debugLog.length>6&&this.debugLog.shift()):t.type===`rowsForged`?this.reactToForge(t):t.type===`effectPopup`&&this.renderer.popups.showEffect(t.text))}dropGarbage(e){let t=this.run.currentStage;if(t.kind!==`bossFight`||this.isMenuOpen)return;let n=t[e];n.garbageQueue.push({id:v_(t,t.elapsed),rowCount:Hp(n.board),gapColumn:0,landsAt:t.elapsed,source:`attackMeter`})}},T8=3;function E8(e){let t=(e.rotationStates[0]??e.squares).map(e=>e.column);return Math.max(...t)-Math.min(...t)+1}function D8(e,t){let n=u6(e,e.id);if(n.randomShapes)return O8(n,t);let r=Object.values(t.shapes).filter(e=>e.isInStartingDeck),i=r.filter(e=>e.size===4&&E8(e)<=T8),a=i.length>0?i:r;if(a.length===0||n.colors.length===0)return[];let o=[];for(let e=0;e<5;e++){let t=a[e%a.length],r=n.colors[e%n.colors.length]??`red`;o.push({shapeId:t.id,color:r,typings:[...n.typingsByColor[r]??[]]})}return o}function O8(e,t){let{minSquares:n,maxSquares:r}=e.randomShapes??{minSquares:4,maxSquares:4},i=[];for(let e=r;e>=n;e--){let n=Object.values(t.shapes).filter(t=>t.size===e&&E8(t)<=T8);n.length>0&&i.push(n)}if(i.length===0||e.colors.length===0)return[];let a=[];for(let t=0;t<5;t++){let n=i[t%i.length],r=n[Math.floor(t/i.length)*3%n.length],o=e.colors[t*2%e.colors.length]??`red`;a.push({shapeId:r.id,color:o,typings:[...e.typingsByColor[o]??[]]})}return a}function k8(e,t){let{deck:n}=p6(t,0,e),r=new Set(n.map(e=>e.color)).size,i=new Map;for(let e of n)for(let t of e.typings)i.set(t,(i.get(t)??0)+1);let a=[...i].sort((e,t)=>t[1]-e[1]).map(([e,n])=>`${n} ${t.typings[e]?.name??e}`);return`${n.length} cards, ${r} colours${a.length>0?`: ${a.join(`, `)}`:``}`}var A8=class{deckIds;cursor;rows;summaries;constructor(e,t=Mo){this.deckIds=Object.keys(e.startingDecks).filter(t=>!e.startingDecks[t]?.hidden),this.cursor={row:Math.max(0,this.deckIds.indexOf(t)),column:0},this.rows=this.deckIds.map((t,n)=>{let r=e.startingDecks[t],{deck:i}=p6(e,0,t);return{...n===0?{heading:`Pick a starting deck`}:{},items:[{kind:`deck`,label:`${n+1}  ${r.name}`,price:`${i.length} cards`,detail:r.description,pieces:D8(r,e),state:`normal`}]}}),this.summaries=this.deckIds.map(t=>k8(t,e))}get selectedDeckId(){return this.deckIds[this.cursor.row]??this.deckIds[0]??`classic`}handleKey(e){switch(e.kind){case`move`:return this.cursor=K4(this.rowLengths(),this.cursor,e.direction),null;case`select`:return this.selectedDeckId;case`number`:{let t=this.deckIds[e.value-1];return t===void 0?null:(this.cursor={row:e.value-1,column:0},t)}case`back`:return null}}handleTap(e){return this.cursor=G4(this.rowLengths(),e),this.selectedDeckId}view(){return{title:`NEW RUN`,header:[],rows:this.rows,cursor:this.cursor,footer:`${this.summaries[this.cursor.row]??``}\nEnter: start run`,footerTone:`dim`,isOverlay:!1}}rowLengths(){return this.deckIds.map(()=>1)}},j8=`settings`,M8={autoRepeatDelay:{min:50,max:400,step:10},autoRepeatInterval:{min:10,max:150,step:5},masterVolume:{min:0,max:100,step:10},musicVolume:{min:0,max:100,step:10},sfxVolume:{min:0,max:100,step:10}};function N8(e,t){let n=Object.fromEntries(js.map(e=>[e,[]]));for(let[r,i]of Object.entries(e))n[i].push(t(r));return n}function P8(){return{keyBindings:N8(Is,e=>e),padBindings:N8(_s,Number),touchBindings:{...Vs},autoRepeatDelay:Fa.autoRepeatDelay,autoRepeatInterval:Fa.autoRepeatInterval,masterVolume:80,musicVolume:50,sfxVolume:80,isReducedMotion:!1,isTerrainOn:!0,startingDeckId:Mo,seenTypings:[]}}function F8(e,t){let{min:n,max:r,step:i}=M8[e],a=n+Math.round((t-n)/i)*i;return Math.min(r,Math.max(n,a))}function I8(e,t,n){let r={...t};if(typeof e!=`object`||!e)return r;let i=e;for(let e of js){let t=i[e];Array.isArray(t)&&(r[e]=t.filter(n))}return r}function L8(e){return typeof e==`string`&&e.length>0}function R8(e){return typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<32}function z8(e){return typeof e==`string`&&Object.hasOwn(Io,e)}function B8(e){let t={...Vs};if(typeof e!=`object`||!e)return t;let n=e;for(let e of Bs){let r=n[e];Hs.includes(r)&&(t[e]=r)}return t}function V8(e){let t=P8();if(e===null)return t;let n;try{n=JSON.parse(e)}catch{return t}if(typeof n!=`object`||!n)return t;let r=n;t.keyBindings=I8(r.keyBindings,t.keyBindings,L8),t.padBindings=I8(r.padBindings,t.padBindings,R8),t.touchBindings=B8(r.touchBindings);for(let e of Object.keys(M8)){let n=r[e];typeof n==`number`&&Number.isFinite(n)&&(t[e]=F8(e,n))}let i=r.version;typeof i==`number`&&i<2&&t.musicVolume===0&&(t.musicVolume=50),typeof r.isReducedMotion==`boolean`&&(t.isReducedMotion=r.isReducedMotion),typeof r.isTerrainOn==`boolean`&&(t.isTerrainOn=r.isTerrainOn),L8(r.startingDeckId)&&(t.startingDeckId=r.startingDeckId);let a=r.seenTypings;return Array.isArray(a)&&(t.seenTypings=[...new Set(a.filter(z8))]),t}function H8(e){return JSON.stringify({version:2,...e})}async function U8(e){try{return V8(await e.read(j8))}catch{return P8()}}async function W8(e,t){try{await e.write(j8,H8(t))}catch{}}function G8(e){let t={};for(let n of js)for(let r of e.keyBindings[n])t[r]??=n;return t}function K8(e){let t={};for(let n of js)for(let r of e.padBindings[n])t[String(r)]??=n;return t}function q8(e){return e.touchBindings}function J8(e,t,n=1){let r=Hs,i=r[(r.indexOf(e.touchBindings[t])+n+r.length)%r.length]??null;return{...e,touchBindings:{...e.touchBindings,[t]:i}}}function Y8(e){return{autoRepeatDelay:e.autoRepeatDelay,autoRepeatInterval:e.autoRepeatInterval}}function X8(e,t,n){let r={...e.keyBindings};for(let e of js)r[e]=r[e].filter(e=>e!==n);return r[t]=[n],{...e,keyBindings:r}}function Z8(e,t,n){let r={...e.padBindings};for(let e of js)r[e]=r[e].filter(e=>e!==n);return r[t]=[n],{...e,padBindings:r}}function Q8(e,t,n){return{...e,[t]:F8(t,e[t]+n*M8[t].step)}}var $8={moveLeft:`Move left`,moveRight:`Move right`,rotateCw:`Rotate`,rotateCcw:`Rotate ccw`,softDrop:`Soft drop`,hardDrop:`Hard drop`,swap:`Swap`,swap2:`Swap 2`,consumable1:`Item 1`,consumable2:`Item 2`,inspect:`Inspect`,pause:`Pause`,confirm:`Confirm`,restart:`New run`},ex={tap:`Tap`,swipeDown:`Swipe down`,swipeUp:`Swipe up`};function tx(e){return e?$8[e]:`Nothing`}var nx=js.filter(e=>e!==`confirm`&&e!==`restart`),rx=[{name:`masterVolume`,label:`Volume`,unit:`%`,heading:`Sound`},{name:`sfxVolume`,label:`Effects`,unit:`%`},{name:`musicVolume`,label:`Music`,unit:`%`},{name:`autoRepeatDelay`,label:`Delay`,unit:`ms`,heading:`Auto-repeat`},{name:`autoRepeatInterval`,label:`Repeat`,unit:`ms`}],ix={masterVolume:`Overall volume`,sfxVolume:`Sound effect volume`,musicVolume:`Music volume (0 = off)`,autoRepeatDelay:`Wait before a held move repeats`,autoRepeatInterval:`Time between repeated moves`},ax={ArrowLeft:`←`,ArrowRight:`→`,ArrowUp:`↑`,ArrowDown:`↓`};function ox(e){let t=ax[e];if(t)return t;let n=/^(?:Key|Digit)(.)$/.exec(e);return n?.[1]?n[1]:e===`Escape`?`Esc`:e.startsWith(`Shift`)?`Shift`:e.startsWith(`Control`)?`Ctrl`:e.startsWith(`Numpad`)?`Num${e.slice(6)}`:e}function sx(e){return gs[e]??`B${e}`}function cx(e,t=``){return{kind:`line`,label:e,price:t,detail:``,state:`normal`}}var lx=class{settings;onChange;isOverlay;cursor={row:0,column:0};capture=null;message=``;constructor(e,t,n=!1){this.settings=e,this.onChange=t,this.isOverlay=n}get capturing(){return this.capture?.device??null}handleKey(e){switch(e.kind){case`move`:return this.cursor=K4(this.rowLengths(),this.cursor,e.direction),this.message=``,`stay`;case`select`:return this.select();case`back`:return`close`;case`number`:return`stay`}}handleTap(e){return this.capture?`stay`:(this.cursor=G4(this.rowLengths(),e),this.select())}captureKey(e){let t=this.capture;t?.device===`key`&&(this.capture=null,e===`Escape`?this.message=`Cancelled`:(this.change(X8(this.settings,t.action,e)),this.message=`${$8[t.action]}: ${ox(e)}`))}capturePad(e){let t=this.capture;t?.device===`pad`&&(this.capture=null,this.change(Z8(this.settings,t.action,e)),this.message=`${$8[t.action]}: ${sx(e)}`)}cancelCapture(){this.capture&&(this.message=`Cancelled`),this.capture=null}view(){let{rows:e}=this.build();return this.cursor=G4(e.map(e=>e.items.length),this.cursor),{title:`SETTINGS`,header:[],rows:e,cursor:this.cursor,footer:this.footer(),footerTone:this.capture?`warn`:this.message?`good`:`dim`,isOverlay:this.isOverlay}}footer(){if(this.capture)return`Press ${this.capture.device===`key`?`a key`:`a button`} for ${$8[this.capture.action]}\n${this.capture.device===`key`?`Esc`:`Esc/tap`}: cancel`;if(this.message)return this.message;let e=this.actionAt(this.cursor);return e?.kind===`step`?`${ix[e.name]}\nEnter: change  Esc: back`:e?.kind===`remap`?`Enter, then press the new ${e.device===`key`?`key`:`button`}\nEsc: back`:e?.kind===`touch`?`What a ${ex[e.gesture].toLowerCase()} does on a touch screen\nEnter: change  Esc: back`:`Enter: pick  Esc: back`}build(){let e=[],t=[],n=(n,r)=>{e.push(n),t.push(r)},r=this.settings;for(let{name:e,label:t,unit:i,heading:a}of rx){let o=M8[e],s=r[e];n({...a===void 0?{}:{heading:a},items:[cx(t,`${s}${i}`),{...cx(`  −`),state:s<=o.min?`disabled`:`normal`},{...cx(`  +`),state:s>=o.max?`disabled`:`normal`}]},[{kind:`step`,name:e,direction:1,wrap:!0},{kind:`step`,name:e,direction:-1,wrap:!1},{kind:`step`,name:e,direction:1,wrap:!1}])}return n({heading:`Display`,items:[cx(`Reduced motion`,r.isReducedMotion?`On`:`Off`)]},[{kind:`toggleMotion`}]),n({heading:`Gameplay`,items:[cx(`Terrain boards (new runs)`,r.isTerrainOn?`On`:`Off`)]},[{kind:`toggleTerrain`}]),js.forEach((e,t)=>{let i=this.capture?.device===`key`&&this.capture.action===e?`...`:[...new Set(r.keyBindings[e].map(ox))].join(` `)||`-`;n({...t===0?{heading:`Keyboard`}:{},items:[cx($8[e],i)]},[{kind:`remap`,device:`key`,action:e}])}),nx.forEach((e,t)=>{let i=this.capture?.device===`pad`&&this.capture.action===e?`...`:r.padBindings[e].map(sx).join(` `)||`-`;n({...t===0?{heading:`Controller`}:{},items:[cx($8[e],i)]},[{kind:`remap`,device:`pad`,action:e}])}),Bs.forEach((e,t)=>{n({...t===0?{heading:`Touch`}:{},items:[cx(ex[e],tx(r.touchBindings[e]))]},[{kind:`touch`,gesture:e,direction:1}])}),n({heading:``,items:[cx(`Reset to defaults`)]},[{kind:`reset`}]),n({items:[cx(`Back`)]},[{kind:`back`}]),{rows:e,actions:t}}actionAt(e){return this.build().actions[e.row]?.[e.column]}rowLengths(){return this.build().rows.map(e=>e.items.length)}select(){let e=this.actionAt(this.cursor);switch(this.message=``,e?.kind){case`step`:{let t=M8[e.name],n=this.settings[e.name]>=t.max;return e.wrap&&n?this.change({...this.settings,[e.name]:t.min}):this.change(Q8(this.settings,e.name,e.direction)),`stay`}case`toggleMotion`:return this.change({...this.settings,isReducedMotion:!this.settings.isReducedMotion}),`stay`;case`toggleTerrain`:return this.change({...this.settings,isTerrainOn:!this.settings.isTerrainOn}),`stay`;case`remap`:return this.capture=e,`stay`;case`touch`:return this.change(J8(this.settings,e.gesture,e.direction)),`stay`;case`reset`:return this.change(P8()),this.message=`Defaults restored`,`stay`;case`back`:return`close`;case void 0:return`stay`}}change(e){this.settings=e,this.onChange(e)}};function ux(e,t){let n=e.currentStage;if(n.kind!==`shop`||e.outcome)return null;let r=zh({content:t,run:e,setNumber:e.setNumber}).relicSlotCount;if(e.relics.length<r){let t=new Set(e.relics.map(e=>e.relicId)),r=n.relicOffers.findIndex(n=>!n.isSold&&n.price<=e.money&&!t.has(n.item));if(r>=0)return{type:`buyRelic`,offerIndex:r}}if(e.consumableSlots.includes(null)){let t=n.consumableOffers.findIndex(t=>!t.isSold&&t.price<=e.money);if(t>=0)return{type:`buyConsumable`,offerIndex:t}}return null}var dx=S6.filter(e=>e!==`trim`),fx=2200,px=40,mx=208,hx=40,gx={golden:`+20 pts per square cleared`,steel:`Never clears; its row gets +2 mult`,heavy:`Squares fall on their own; can cascade`,hourglass:`+2 s on the clock per square cleared`},_x={addTyping:`ADD A TYPING`,recolor:`RECOLOR`,removeCard:`REMOVE A CARD`,view:`DECK`};function vx(e,t){return e.length<=t?e:`${e.slice(0,t-1)}…`}function yx(e,t=`text`,n=``,r=`money`){return{left:e,right:n,tone:t,rightTone:r}}function bx(e,t,n,r=!1){return e?`sold`:r?`disabled`:t>n?`unaffordable`:`normal`}function xx(e,t,n){let r=[],i=[],a=(e,t)=>{r.push(e),i.push(t)},{money:o}=e;a({heading:`CARDS`,items:t.cardOffers.map(e=>({kind:`card`,card:e.item,price:`$${e.price}`,caption:e.item.typings.map(e=>n.typings[e]?.name??e).join(` `)||e.item.shapeId,state:bx(e.isSold,e.price,o)}))},t.cardOffers.map((e,t)=>({kind:`card`,index:t})));let s=N6(t);a({items:[{kind:`line`,label:`Reroll offers`,price:`$${s}`,detail:``,state:bx(!1,s,o)}]},[{kind:`reroll`}]);let c=zh({content:n,run:e,setNumber:e.setNumber}).relicSlotCount;t.relicOffers.forEach((t,r)=>{let i=n.relics[t.item];a({...r===0?{heading:`RELICS  ${e.relics.length}/${c}`}:{},items:[{kind:`line`,label:i?.name??t.item,price:`$${t.price}`,detail:i?.description??``,state:bx(t.isSold,t.price,o)}]},[{kind:`relic`,index:r}])}),t.relicOffers.length===0&&a({heading:`RELICS`,items:[]},[]);let l=e.consumableSlots.includes(null);return t.consumableOffers.forEach((e,t)=>{let r=n.consumables[e.item];a({...t===0?{heading:l?`ITEMS`:`ITEMS  (slots full)`}:{},items:[{kind:`line`,label:r?.name??e.item,price:`$${e.price}`,detail:r?.description??``,state:bx(e.isSold,e.price,o,!l)}]},[{kind:`consumable`,index:t}])}),dx.filter(e=>t.services.includes(e)).forEach((t,r)=>{let i=Sx(e,n,t);a({...r===0?{heading:`SERVICES`}:{},items:[i]},[{kind:`service`,service:t}])}),a({items:[{kind:`line`,label:`Deck (${e.deck.length})`,price:``,detail:``,state:`normal`},{kind:`line`,label:`Leave >`,price:``,detail:``,state:`normal`}]},[{kind:`deck`},{kind:`leave`}]),{rows:r,actions:i}}function Sx(e,t,n){let r=zh({content:t,run:e,setNumber:e.setNumber});if(n===`addTyping`){let n=v6.typings.map(n=>P6(e,t,`addTyping`,n)).filter(e=>e!==null),r=Math.min(...n),i=Math.max(...n);return{kind:`line`,label:`Add a typing`,price:r===i?`$${r}`:`$${r}-${i}`,detail:`Pick a card, then a typing`,state:bx(!1,r,e.money)}}let i=P6(e,t,n)??0,[a,o]={recolor:[`Recolor a card`,`Pick a card, then a color`],removeCard:[`Remove a card`,`Deck has ${e.deck.length} cards`],addPreviewSlot:[`+1 preview slot`,`Next pieces shown: ${r.previewSlotCount}`],addLevelTime:[`+${Aa.shop.levelTimePerBuy/1e3} s per level`,`Levels last ${Math.round(r.levelDuration/1e3)} s`]}[n];return{kind:`line`,label:a,price:`$${i}`,detail:o,state:bx(!1,i,e.money,n===`removeCard`&&e.deck.length<=1)}}var Cx=class{run;content;isDemo;stack=[{mode:{kind:`browse`},cursor:{row:0,column:0}}];get isOnMainList(){return this.stack.length===1}toast=null;toastMs=0;demoMs=0;demoSteps=0;onResult=null;onRevealCue=null;reveal=null;isRevealOn=!1;isReducedMotion=!1;constructor(e,t,n=!1,r=null){this.run=e,this.content=t,this.isDemo=n,r&&this.showToast(r.text,r.tone)}playReveal(e){this.isRevealOn=!0,this.isReducedMotion=e,this.startReveal(!1)}get isRevealing(){return this.reveal!==null}skipReveal(){this.reveal?.skip(),this.reveal=null}startReveal(e){if(!this.isRevealOn||this.isReducedMotion)return;let t=xx(this.run,this.shop(),this.content),n=t.rows.map((e,n)=>({heading:e.heading?.length??0,slots:e.items.map((e,r)=>{let i=t.actions[n]?.[r]?.kind;if(e.kind===`card`)return{style:`card`,size:this.content.shapes[e.card.shapeId]?.squares.length??1,detail:e.caption.length};if(e.kind!==`line`||i===`deck`||i===`leave`)return{style:`fade`,size:0,detail:0};let a=_4(e.detail,mx).join(``).length;return{style:i===`service`?`service`:`line`,size:e.label.length,detail:a}})})),r=dx.map(e=>{let t=Sx(this.run,this.content,e);return t.kind===`line`?t.label:e});this.reveal=new o4(n,{isReroll:e,reelNames:r})}update(e){if(this.toast&&(this.toastMs-=e,this.toastMs<=0&&(this.toast=null)),this.reveal){for(let t of this.reveal.update(e))this.onRevealCue?.(t);return this.reveal.isDone&&(this.reveal=null),`stay`}return!this.isDemo||(this.demoMs+=e,this.demoMs<700)?`stay`:(this.demoMs=0,this.demoStep())}handleKey(e){if(this.reveal)return this.skipReveal(),`stay`;let t=this.top();switch(e.kind){case`move`:return t.cursor=K4(this.rowLengths(),t.cursor,e.direction),`stay`;case`select`:return this.select();case`back`:return this.back(),`stay`;case`number`:return t.mode.kind===`pickColor`&&e.value<=L.length?(t.cursor={row:0,column:e.value-1},this.select()):`stay`}}handleTap(e){return this.reveal?(this.skipReveal(),`stay`):(this.top().cursor=G4(this.rowLengths(),e),this.select())}view(){let e=this.top(),t=this.page(e.mode);e.cursor=G4(t.rows.map(e=>e.items.length),e.cursor);let{title:n,header:r,hint:i}=this.chrome(e.mode,e.cursor);return{title:n,header:r,rows:t.rows,cursor:e.cursor,footer:this.toast?.text??i,footerTone:this.toast?.tone??`dim`,isOverlay:!1,reveal:e.mode.kind===`browse`?this.reveal??void 0:void 0}}top(){return this.stack[this.stack.length-1]}shop(){let e=this.run.currentStage;if(e.kind!==`shop`)throw Error(`ShopScene: the run is not in the shop`);return e}rowLengths(){return this.page(this.top().mode).rows.map(e=>e.items.length)}page(e){switch(e.kind){case`browse`:return xx(this.run,this.shop(),this.content);case`pickCard`:return this.deckPage(e.purpose);case`pickTyping`:return this.typingPage(e.cardId);case`pickColor`:return this.colorPage(e.cardId);case`replaceRelic`:return this.replacePage()}}deckPage(e){let t=v6.typings.length,n=_8(this.run.deck,this.content,b4(mx),n=>{let r=n[0];return e===`addTyping`&&r&&r.typings.length>=t||e===`removeCard`&&this.run.deck.length<=1?`disabled`:`normal`});return{...n,actions:n.cards}}typingPage(e){let t=this.run.deck.find(t=>t.id===e),n=v6.typings.filter(e=>this.content.typings[e]);return{rows:n.map(e=>{let n=P6(this.run,this.content,`addTyping`,e)??0,r=t?.typings.includes(e)??!1;return{items:[{kind:`line`,label:`${this.content.typings[e]?.name??e}${r?` (has it)`:``}`,price:`$${n}`,detail:gx[e]??``,state:bx(!1,n,this.run.money,r)}]}}),actions:n.map(e=>[e])}}colorPage(e){let t=this.run.deck.find(t=>t.id===e),n=P6(this.run,this.content,`recolor`)??0;return{rows:[{items:L.map((e,r)=>({kind:`swatch`,color:e,label:String(r+1),state:bx(!1,n,this.run.money,t?.color===e)}))}],actions:[[...L]]}}replacePage(){let e=this.run.relics.map(e=>{let t=this.content.relics[e.relicId];return{items:[{kind:`line`,label:t?.name??e.relicId,price:``,detail:t?.description??``,state:`normal`}]}});return e.push({items:[{kind:`line`,label:`Cancel`,price:``,detail:``,state:`normal`}]}),{rows:e,actions:[...this.run.relics.map(e=>[e.relicId]),[null]]}}chrome(e,t){let n=`$${this.run.money}`;switch(e.kind){case`browse`:return{title:`SHOP`,header:this.browseHeader(),hint:this.browseHint(t)};case`pickCard`:{let r=this.deckPage(e.purpose).cards[t.row]?.[t.column],i=r?.[0],a=i?`${v8(i,this.content)}${r.length>1?` (x${r.length})`:``}`:``,o=e.purpose===`view`?`Esc: back`:`Enter: pick  Esc: back`,s=e.purpose===`removeCard`?` $${P6(this.run,this.content,`removeCard`)??0}`:``;return{title:_x[e.purpose],header:[yx(e.purpose===`view`?`${this.run.deck.length} cards`:`Pick a card${s}`,`text`,n)],hint:`${a}\n${o}`}}case`pickTyping`:{let t=this.run.deck.find(t=>t.id===e.cardId);return{title:`ADD A TYPING`,header:[yx(t?v8(t,this.content):``,`text`,n)],hint:`Enter: add  Esc: back`}}case`pickColor`:{let r=this.run.deck.find(t=>t.id===e.cardId),i=P6(this.run,this.content,`recolor`)??0,a=L[t.column]??``;return{title:`RECOLOR`,header:[yx(r?v8(r,this.content):``,`text`,n),yx(`Recolor costs $${i}`,`dim`)],hint:`${a}\n1-6 or Enter: pick  Esc: back`}}case`replaceRelic`:{let t=this.shop().relicOffers[e.offerIndex];return{title:`RELICS FULL`,header:[yx(`Give up one for ${t?this.content.relics[t.item]?.name??t.item:``}`,`text`,n)],hint:`Enter: give it up  Esc: cancel`}}}}browseHeader(){let e=this.run,t=this.shop(),n=e.stageIndex===0?`next: level 2`:e.stageIndex===1?`next: boss`:`next: set ${e.setNumber+1}`,r=t.upcomingBossId?this.content.bosses[t.upcomingBossId]?.name:null,i=e.relics.map(e=>this.content.relics[e.relicId]?.name??e.relicId),a=e.consumableSlots.map((e,t)=>`${t+1}:${e?this.content.consumables[e]?.name??e:`-`}`);return[yx(`Set ${e.setNumber}, ${n}`,`dim`,`$${e.money}`),r?yx(`Boss: ${r}`,`warn`):yx(`Boss beaten`,`good`),yx(vx(`Relics: ${i.length>0?i.join(`, `):`none`}`,hx),`text`),yx(vx(`Items: ${a.join(`  `)}`,hx),`text`)]}browseHint(e){let t=xx(this.run,this.shop(),this.content).actions[e.row]?.[e.column],n=`Arrows: move  Enter: pick  Esc: to Leave`;if(t?.kind===`card`){let e=this.shop().cardOffers[t.index];if(e)return`${v8(e.item,this.content)}\n${n}`}return n}select(){let e=this.top(),t=e.mode,n=this.page(t).actions[e.cursor.row]?.[e.cursor.column];if(n===void 0)return`stay`;switch(t.kind){case`browse`:return this.selectBrowse(n);case`pickCard`:{let e=n[0];return!e||t.purpose===`view`||(t.purpose===`addTyping`?this.push({kind:`pickTyping`,cardId:e.id}):t.purpose===`recolor`?this.push({kind:`pickColor`,cardId:e.id}):this.apply({type:`useService`,service:`removeCard`,cardId:e.id},`Removed ${v8(e,this.content)}`,!0)),`stay`}case`pickTyping`:{let e=n,r=this.content.typings[e]?.name??e;return this.apply({type:`useService`,service:`addTyping`,cardId:t.cardId,typing:e},`Added ${r}`,!0),`stay`}case`pickColor`:{let e=n;return this.apply({type:`useService`,service:`recolor`,cardId:t.cardId,color:e},`Recolored to ${e}`,!0),`stay`}case`replaceRelic`:{let e=n;if(e===null)return this.back(),`stay`;let r=this.shop().relicOffers[t.offerIndex],i=r?this.content.relics[r.item]?.name??r.item:`relic`;return this.apply({type:`buyRelic`,offerIndex:t.offerIndex,replacingRelicId:e},`Bought ${i}`,!0),`stay`}}}selectBrowse(e){let t=this.shop();switch(e.kind){case`card`:{let n=t.cardOffers[e.index];this.apply({type:`buyCard`,offerIndex:e.index},n?`Bought ${v8(n.item,this.content)}`:`Bought`);break}case`relic`:{let n=t.relicOffers[e.index],r=zh({content:this.content,run:this.run,setNumber:this.run.setNumber}).relicSlotCount;n!==void 0&&!n.isSold&&n.price<=this.run.money&&this.run.relics.length>=r?this.push({kind:`replaceRelic`,offerIndex:e.index}):this.apply({type:`buyRelic`,offerIndex:e.index},`Bought ${n?this.content.relics[n.item]?.name??n.item:`relic`}`);break}case`consumable`:{let n=t.consumableOffers[e.index];this.apply({type:`buyConsumable`,offerIndex:e.index},`Bought ${n?this.content.consumables[n.item]?.name??n.item:`item`}`);break}case`reroll`:this.apply({type:`reroll`},`Offers rerolled`)&&this.startReveal(!0);break;case`service`:e.service===`addTyping`||e.service===`recolor`||e.service===`removeCard`?this.push({kind:`pickCard`,purpose:e.service}):this.apply({type:`useService`,service:e.service},e.service===`addPreviewSlot`?`Preview slot added`:`Level time added`);break;case`deck`:this.push({kind:`pickCard`,purpose:`view`});break;case`leave`:return`leave`}return`stay`}apply(e,t,n=!1){let r=z6(this.run,this.content,e);return this.onResult?.(r.ok),r.ok?(this.showToast(t,`good`),n&&this.stack.splice(1),!0):(this.showToast(r.reason,`warn`),!1)}push(e){let t=e.kind===`pickColor`?this.run.deck.find(t=>t.id===e.cardId):void 0,n=t?L.findIndex(e=>e!==t.color):0;this.stack.push({mode:e,cursor:{row:0,column:n}}),this.toast=null}back(){if(this.stack.length>1){this.stack.pop();return}let e=this.rowLengths(),t=e.length-1;this.top().cursor={row:t,column:(e[t]??1)-1}}showToast(e,t){this.toast={text:e,tone:t},this.toastMs=fx}demoStep(){if(this.demoSteps+=1,this.stack.length>1)return this.back(),`stay`;let e=this.demoSteps>px?null:ux(this.run,this.content),t=this.findBrowseItem(e),n=this.top();return t?n.cursor.row!==t.row||n.cursor.column!==t.column?(n.cursor=t,`stay`):this.select():`leave`}findBrowseItem(e){let{actions:t}=xx(this.run,this.shop(),this.content);for(let n=0;n<t.length;n++){let r=t[n]??[];for(let t=0;t<r.length;t++){let i=r[t];if(e===null?i?.kind===`leave`:e.type===`buyRelic`&&i?.kind===`relic`&&i.index===e.offerIndex||e.type===`buyConsumable`&&i?.kind===`consumable`&&i.index===e.offerIndex)return{row:n,column:t}}}return null}};function wx(e,t,...n){let r=new Set;for(let i of n)if(t===`keyboard`)for(let t of e.keyBindings[i])r.add(ox(t));else for(let t of e.padBindings[i])r.add(sx(t));return[...r].join(`/`)||`-`}function Tx(e){let t=[];for(let n of Bs){let r=e.touchBindings[n];r&&t.push(`${ex[n]}: ${$8[r]}`)}return t}function Ex(e,t){if(t===`touch`)return[`Drag sideways: move`,`Drag down slowly: soft drop`,...Tx(e),`Buttons: swap, items, pause`,`Hold NEXT to inspect`];let n=(...n)=>wx(e,t,...n);return[`${n(`moveLeft`)}/${n(`moveRight`)} move   ${n(`softDrop`)} soft drop`,`${n(`rotateCw`)} rotate   ${n(`rotateCcw`)} rotate ccw`,`${n(`hardDrop`)} hard drop`,`${n(`swap`)} swap  ${n(`swap2`)} swap 2`,`${n(`consumable1`,`consumable2`)} items   ${n(`pause`)} pause`,`hold ${n(`inspect`)} to inspect NEXT`]}function Dx(e,t){if(t===`touch`)return[`Drag: move   Drag down: soft drop`,Tx(e).join(`   `)];let n=(...n)=>wx(e,t,...n);return[`${n(`moveLeft`)}/${n(`moveRight`)} move  ${n(`softDrop`)} soft  ${n(`rotateCw`)} rotate`,`${n(`hardDrop`)} drop  ${n(`swap`)} swap  ${n(`pause`)} pause`]}function Ox(e){return e===`controller`?`A: start   Back: settings`:e===`touch`?`Tap: start`:`Enter: start   O: settings`}var kx=[`swap`,`swap2`,`consumable1`,`consumable2`,`pause`,`settings`,`back`],Ax=44,jx=6,Mx=class{row;buttons=new Map;lastKey=``;constructor(e,t){this.row=document.createElement(`div`),Object.assign(this.row.style,{position:`fixed`,display:`none`,gap:`${jx}px`,justifyContent:`center`,zIndex:`10`,touchAction:`none`,userSelect:`none`,webkitUserSelect:`none`});for(let e of kx){let n=document.createElement(`button`);n.type=`button`,n.dataset.touchButton=e,Object.assign(n.style,{flex:`1 1 0`,height:`${Ax}px`,minWidth:`0`,padding:`0 4px`,font:`bold 12px monospace`,color:`#e8e8e8`,background:`rgba(34, 34, 46, 0.85)`,border:`2px solid #5a5a78`,borderRadius:`6px`,touchAction:`none`,overflow:`hidden`,whiteSpace:`nowrap`,textOverflow:`ellipsis`,userSelect:`none`,webkitUserSelect:`none`}),n.style.setProperty(`-webkit-touch-callout`,`none`),n.style.setProperty(`-webkit-tap-highlight-color`,`transparent`),n.addEventListener(`contextmenu`,e=>e.preventDefault()),n.addEventListener(`pointerdown`,n=>{n.preventDefault(),n.stopPropagation(),t(e)}),this.buttons.set(e,n),this.row.appendChild(n)}e.appendChild(this.row)}update(e){let t=e?JSON.stringify([e.buttons,window.innerWidth,window.innerHeight]):``;if(t===this.lastKey)return;if(this.lastKey=t,!e||Object.keys(e.buttons).length===0){this.row.style.display=`none`;return}for(let[t,n]of this.buttons){let r=e.buttons[t];n.style.display=r===void 0?`none`:`block`,r!==void 0&&(n.textContent=r)}let n=_6(),r=216*n.scale,i=n.offsetY+384*n.scale,a=Math.min(i+jx,window.innerHeight-h6().bottom-Ax-jx);Object.assign(this.row.style,{display:`flex`,left:`${n.offsetX}px`,width:`${r}px`,top:`${a}px`})}},Nx=.05,Px=1e3,Fx=12,Ix=2e3,Lx=2e4,Rx=10,zx=[`Resume`,`Settings`],Bx=`KeyO`,Vx=.5;function Hx(e){return`Dug  ${e.ore} ore +$${e.money}  ${e.crystal} crystal`}var Ux=class e{renderer;content;options;settings;store;run;level;shop=null;phase=`deckSelect`;finaleMs=null;isBossDown=!1;deckSelect;reveal=null;revealColors=[];lastFrameAt=null;fps=0;input;seenTypings;keyboard;gamepad;touch;touchControls;audio=new Zo;screenMs=0;settingsScreen=null;wasMenuUpAtPointerDown=!1;shopPause=null;isCoarsePointer;lastDevice=`keyboard`;isSystemReducedMotion;perf;constructor(e,t,n,r,i,a){this.renderer=e,this.content=t,this.options=n,this.settings=r,this.store=i,this.input=new Fs(()=>this.level.nextStepTime(),e=>this.onCommand(e)),this.input.listener=e=>this.audio.handleInput(e),this.seenTypings=new Set(r.seenTypings),this.input.setEnabled(!1),this.keyboard=new Ls(this.input),this.gamepad=new ws(this.input),this.touch=new Zs(this.input,()=>8*_6().scale,()=>this.phase===`playing`&&!this.isMenuUp()),this.touch.onIdleTap=()=>this.onIdleTap(),this.touch.inspectArea=(e,t)=>this.isOverNextColumn(e,t),window.addEventListener(`pointerdown`,()=>this.wasMenuUpAtPointerDown=this.isMenuUp(),{capture:!0}),this.touchControls=new Mx(document.body,e=>this.onTouchButton(e)),this.isCoarsePointer=typeof window.matchMedia==`function`&&window.matchMedia(`(pointer: coarse)`).matches,this.isCoarsePointer&&(this.lastDevice=`touch`),this.isSystemReducedMotion=e.reducedMotion,e.onBeat=e=>{let t=Ko(e);this.audio.play(t.name,t.pitch,t.delay),e.kind===`total`&&e.tier>=3&&this.options.haptics?.impact(e.tier>=4?`heavy`:`medium`).catch(()=>void 0)},e.onTargetMet=()=>{this.audio.play(`targetMet`),e.popups.showEffect(`TARGET MET!`)},this.perf=n.isDebug?{render:[],steps:[],stepCounts:[]}:null,this.perf&&(window.blockRoguelikePerf=this.perf),this.applySettings(r),this.deckSelect=this.createDeckSelect(),this.run=this.createRun(),this.level=this.sceneForStage(),e.menu.onTap=e=>this.onMenuTap(e),this.touch.attach(a.querySelector(`canvas`)??a)}static async start(t,n){let r=n.store??new gb,[i,a]=await Promise.all([a6.create(t),U8(r)]),o=new e(i,Bo(),n,a,r,t);for(let e of[`pointerdown`,`keydown`,`touchend`])window.addEventListener(e,()=>o.audio.unlock(),{capture:!0});window.addEventListener(`pointerdown`,e=>o.noteTouch(e),{capture:!0}),window.addEventListener(`keydown`,o.onKeyDown),o.keyboard.attach(window);let s=()=>i.resize(window.innerWidth,window.innerHeight,_6());s(),window.addEventListener(`resize`,s),window.addEventListener(`orientationchange`,s),window.addEventListener(`contextmenu`,e=>e.preventDefault());let c=e=>{e.cancelable&&e.preventDefault()};for(let e of[`touchstart`,`touchmove`,`selectstart`,`gesturestart`,`dblclick`])document.addEventListener(e,c,{passive:!1});return document.addEventListener(`visibilitychange`,()=>{document.hidden?(o.pause(),o.audio.suspend()):o.audio.unlock()}),window.requestAnimationFrame(o.loop),o}frame(e){e>0&&(this.fps+=(1e3/e-this.fps)*Nx),this.pollGamepad(e);let t=this.isMenuUp();this.phase===`playing`?this.finaleMs===null?this.isInspecting()||(this.level.frame(e)?this.isBossDown?this.startFinale():this.endLevel():this.teachTypings()):(this.finaleMs+=e,this.finaleMs>=fs.totalMs&&(this.finaleMs=null,this.endLevel())):this.phase===`generating`?this.advanceReveal(e):this.phase===`shop`?t&&(this.shopPause||this.settingsScreen)||this.shop?.update(e)!==`leave`||this.leaveShop():this.options.isDemo&&!this.settingsScreen&&this.advanceDemoScreen(e),this.options.isDebug&&(document.body.dataset.scene=`${this.settingsScreen?`settings`:this.phase}:${this.run.currentStage.kind}`),this.audio.setMusic(this.musicScene()),this.audio.update(),this.touchControls.update(this.touchView()),this.renderer.render({run:this.run,content:this.content,alpha:this.level.alpha,isGhostForced:this.options.isGhostForced,isInspecting:this.isInspecting(),overlay:this.settingsScreen?null:this.overlay(),debugText:this.options.isDebug?this.debugText():null,menu:this.menuView(),deckReveal:this.revealView()},this.level.isMenuOpen||this.shopPause?0:e*(this.finaleMs===null?1:ps(this.finaleMs,this.renderer.reducedMotion)),e),this.perf&&this.recordPerf(this.perf)}isInspecting(){return this.phase===`playing`&&this.finaleMs===null&&this.run.currentStage.kind===`scoreLevel`&&this.input.isHeld(`inspect`)}teachTypings(){let e=this.run.currentStage;if(e.kind!==`scoreLevel`||this.options.isDemo||this.renderer.isTypingTipShowing)return;let t=e.player.pieces,n=this.seenTypings,r=this.content.baseRules,i=(t.active?im(t.active.card.typings,n,r):null)??(t.upcomingDraws[0]?im(t.upcomingDraws[0].typings,n,r):null);if(i===null)return;n.add(i);let a=zh({content:this.content,run:this.run,setNumber:this.run.setNumber,activeEffects:e.player.activeEffects,isCascading:e.player.cascade.isActive});this.renderer.showTypingTip(i,this.content.typings[i]?.name??i,a),this.audio.play(`menuSelect`),this.settings={...this.settings,seenTypings:[...n]},W8(this.store,this.settings)}isOverNextColumn(e,t){if(this.run.currentStage.kind!==`scoreLevel`)return!1;let n=_6(),r=(e-n.offsetX)/n.scale,i=(t-n.offsetY)/n.scale;return r>=216-s1&&r<216&&i>=76&&i<76+o1}recordPerf(e){e.render.push(this.renderer.lastRenderMs),e.render.length>Lx&&e.render.shift(),this.phase===`playing`&&this.level.lastStepCount!==0&&(e.steps.push(this.level.lastStepsMs),e.stepCounts.push(this.level.lastStepCount),this.level.lastStepCount=0,e.steps.length>Lx&&(e.steps.shift(),e.stepCounts.shift()))}playHaptic(e){let t=this.options.haptics;if(!t)return;let n=pb(e);n&&t.impact(n).catch(()=>void 0);for(let n of mb(e))window.setTimeout(()=>t.impact(`heavy`).catch(()=>void 0),n)}pause(){this.phase===`playing`&&this.finaleMs===null?this.level.pause()&&this.audio.play(`pause`):this.phase===`shop`&&!this.shopPause&&!this.settingsScreen&&(this.shopPause={row:0,column:0},this.audio.play(`pause`))}loop=e=>{let t=this.lastFrameAt===null?0:Math.min(Px,e-this.lastFrameAt);this.lastFrameAt=e,this.frame(t),window.requestAnimationFrame(this.loop)};isMenuUp(){return this.settingsScreen!==null||this.phase===`deckSelect`||this.phase===`shop`||this.phase===`playing`&&this.level.isMenuOpen}onKeyDown=e=>{if(this.lastDevice=`keyboard`,this.settingsScreen?.capturing===`key`){e.preventDefault(),e.stopImmediatePropagation(),e.repeat||this.settingsScreen.captureKey(e.code);return}if(this.options.isDebug&&e.code===`KeyK`&&this.phase===`playing`){this.level.debugFinish();return}if(this.options.isDebug&&e.code===`KeyL`&&this.phase===`playing`){this.level.debugLose();return}if(this.options.isDebug&&e.code===`KeyM`){this.run.money+=Rx;return}if(e.code===Bx&&this.phase===`ready`&&!this.settingsScreen){e.preventDefault(),e.stopImmediatePropagation(),this.openSettings();return}let t=this.isMenuUp()?zs(e.code):null;t&&(e.preventDefault(),e.stopImmediatePropagation(),e.repeat&&t.kind!==`move`||this.routeMenuKey(t))};pollGamepad(e){let t=typeof navigator<`u`&&typeof navigator.getGamepads==`function`?navigator.getGamepads():[],n=this.isMenuUp(),r=this.gamepad.poll(t,e,this.phase===`playing`&&!n);r.pressed.length>0&&(this.audio.unlock(),this.lastDevice=`controller`);let i=this.settingsScreen;if(i?.capturing===`pad`){let e=r.pressed[0];e!==void 0&&i.capturePad(e)}else if(i?.capturing!==`key`){if(n){if(this.phase===`shop`&&!this.shopPause&&!i&&r.pressed.includes(B.start)){this.pause();return}for(let e of r.menuKeys)this.routeMenuKey(e)}else this.phase===`ready`&&r.pressed.includes(B.back)?this.openSettings():this.phase!==`playing`&&(r.pressed.includes(B.a)||r.pressed.includes(B.start))&&this.onCommand(`confirm`)}}routeMenuKey(e){if(this.audio.play(e.kind===`move`?`menuMove`:e.kind===`back`?`menuBack`:`menuSelect`),this.settingsScreen)this.settingsScreen.handleKey(e)===`close`&&this.closeSettings();else if(this.phase===`deckSelect`){let t=this.deckSelect.handleKey(e);t!==null&&this.pickDeck(t)}else this.phase===`shop`?this.shopPause?this.handleShopPauseKey(e):this.shop?.handleKey(e)===`leave`&&this.leaveShop():this.phase===`playing`&&this.level.handleMenuKey(e)}onMenuTap(e){this.audio.play(`menuSelect`),this.settingsScreen?this.settingsScreen.capturing?this.settingsScreen.cancelCapture():this.settingsScreen.handleTap(e)===`close`&&this.closeSettings():this.phase===`deckSelect`?this.pickDeck(this.deckSelect.handleTap(e)):this.phase===`shop`?this.shopPause?(this.shopPause=G4([1,1],e),this.handleShopPauseKey({kind:`select`})):this.shop?.handleTap(e)===`leave`&&this.leaveShop():this.phase===`playing`&&this.level.handleTap(e)}onIdleTap(){this.isMenuUp()||this.wasMenuUpAtPointerDown||(this.phase===`generating`||this.phase===`ready`||this.phase===`cleared`||this.phase===`over`)&&this.onCommand(`confirm`)}onTouchButton(e){switch(this.audio.unlock(),e){case`pause`:this.pause();break;case`settings`:this.openSettings();break;case`back`:this.phase===`shop`&&!this.settingsScreen&&!this.shopPause&&this.shop?.isRevealing===!0?this.shop.skipReveal():this.phase===`shop`&&!this.settingsScreen&&!this.shopPause&&this.shop?.isOnMainList===!0?this.leaveShop():this.routeMenuKey({kind:`back`});break;default:this.input.tap(e)}}handleShopPauseKey(e){let t=this.shopPause;t&&(e.kind===`move`?this.shopPause=K4([1,1],t,e.direction):e.kind===`back`?this.shopPause=null:e.kind===`select`&&(zx[t.row]===`Settings`?this.openSettings():this.shopPause=null))}openSettings(){if(this.settingsScreen)return;let e=this.phase===`playing`;this.settingsScreen=new lx(this.settings,e=>this.changeSettings(e),e)}closeSettings(){this.settingsScreen=null}changeSettings(e){this.applySettings(e),W8(this.store,e)}applySettings(e){this.settings=e,this.keyboard.setBindings(G8(e)),this.gamepad.setBindings(K8(e)),this.touch.setBindings(q8(e)),this.input.setTiming(Y8(e)),this.audio.setVolumes({master:e.masterVolume/100,music:e.musicVolume/100,sfx:e.sfxVolume/100}),this.renderer.setReducedMotion(e.isReducedMotion||this.isSystemReducedMotion)}noteTouch(e){e.pointerType===`touch`&&(this.lastDevice=`touch`)}menuView(){return this.settingsScreen?this.settingsScreen.view():this.phase===`deckSelect`?this.deckSelect.view():this.phase===`shop`?this.shopPause?{title:`PAUSED`,header:[],rows:zx.map(e=>({items:[{kind:`line`,label:e,price:``,detail:``,state:`normal`}]})),cursor:this.shopPause,footer:`Enter: pick  Esc: resume`,footerTone:`dim`,isOverlay:!1}:this.shop?.view()??null:this.phase===`playing`?this.level.menuView():null}touchView(){let e=this.touch.hasSeenTouch||this.isCoarsePointer;if(e&&this.isMenuUp()&&this.phase!==`deckSelect`)return{buttons:{back:this.phase===`shop`&&!this.settingsScreen&&!this.shopPause&&this.shop?.isOnMainList===!0?`LEAVE SHOP`:`BACK`}};if(this.settingsScreen)return null;if(this.phase===`ready`)return{buttons:{settings:`SETTINGS`}};if(this.phase!==`playing`||!e||this.level.isMenuOpen)return null;let t=e=>{let t=this.run.consumableSlots[e],n=t?this.content.consumables[t]?.name:void 0;return n?n.toUpperCase():`ITEM ${e+1}`},n=this.run.currentStage;return{buttons:{swap:`SWAP`,...n.kind!==`shop`&&n.player.pieces.swapSlots.length>1?{swap2:`SWAP 2`}:{},consumable1:t(0),consumable2:t(1),pause:`II`}}}musicScene(){return this.phase===`shop`?`shop`:this.phase===`playing`?this.run.currentStage.kind===`bossFight`?`boss`:`level`:`menu`}onCommand(e){if(!this.settingsScreen)switch(this.phase){case`deckSelect`:e===`confirm`&&this.pickDeck(this.deckSelect.selectedDeckId);break;case`playing`:e===`pause`&&this.pause();break;case`generating`:e===`confirm`&&this.endReveal();break;case`ready`:e===`confirm`&&this.beginLevel();break;case`cleared`:e===`confirm`&&this.openShop();break;case`shop`:e===`pause`&&this.pause();break;case`over`:(e===`confirm`||e===`restart`)&&(this.deckSelect=this.createDeckSelect(),this.screenMs=0,this.phase=`deckSelect`)}}createDeckSelect(){return new A8(this.content,this.options.isDemo?Mo:this.settings.startingDeckId)}pickDeck(e){if(e!==this.settings.startingDeckId&&!this.options.isDemo&&this.changeSettings({...this.settings,startingDeckId:e}),this.run=this.createRun(e),this.level=this.sceneForStage(),this.renderer.popups.clear(),this.screenMs=0,c6(this.content,e).randomShapes!==void 0&&!this.options.isDemo){let e=this.run.deck.map(e=>this.content.shapes[e.shapeId]?.size??1);this.reveal=new Ov(e,this.renderer.reducedMotion),this.revealColors=[...new Set(this.run.deck.map(e=>e.color))],this.phase=`generating`}else this.phase=`ready`}advanceReveal(e){let t=this.reveal;if(!t)this.endReveal();else{for(let n of t.update(e))n===`boxOpen`?this.audio.play(`swap`):n===`riffle`?this.audio.play(`rotate`):n===`boxClose`?this.audio.play(`lock`):this.audio.play(`move`,Math.round(Fx*t.lockedCount()/Math.max(1,t.count)));t.isDone&&this.endReveal()}}endReveal(){this.reveal?.skip(),this.reveal=null,this.screenMs=0,this.phase=`ready`}revealView(){if(this.phase!==`generating`||!this.reveal)return null;let e=c6(this.content,this.run.startingDeckId);return{reveal:this.reveal,cards:this.run.deck,colors:this.revealColors,name:e.name.toUpperCase()}}beginLevel(){this.screenMs=0,this.lastFrameAt=null,this.level.begin(),this.phase=`playing`,this.finaleMs=null,this.isBossDown=!1;let e=this.run.currentStage;if(e.kind===`shop`)return;let t=ms(e.kind,e.kind===`scoreLevel`?e.levelInSet:0,e.kind===`scoreLevel`?X1(e.target):``,this.bossName());this.renderer.stageIntro(t),this.audio.play(t.sting)}startFinale(){this.isBossDown=!1,this.finaleMs=0;let e=this.run.stageResults.at(-1),t=e?.kind===`bossFight`?e.moneyEarned.clearReward:0;this.renderer.bossKill(t>0?`+$${t}`:``),this.audio.play(`finalBlow`),this.options.haptics?.impact(`heavy`).catch(()=>void 0)}endLevel(){this.level.end(),this.phase=this.run.outcome?`over`:`cleared`,this.phase===`cleared`&&this.audio.play(`money`,0,Vx),this.screenMs=0}openShop(){X6(this.run,this.content),this.shop=new Cx(this.run,this.content,this.options.isDemo),this.shop.onResult=e=>this.audio.play(e?`buy`:`refuse`),this.shop.onRevealCue=e=>{e.kind===`shutter`?this.audio.play(`swap`):e.kind===`done`?this.audio.play(`lock`):this.audio.play(`move`,Math.round(Fx*e.step/Math.max(1,e.steps)))},this.shop.playReveal(this.renderer.reducedMotion),this.shopPause=null,this.phase=`shop`}leaveShop(){Q6(this.run,this.content),this.screenMs=0,this.shop=null,this.shopPause=null,this.level=this.sceneForStage(),this.phase=`ready`}sceneForStage(){let e=new(this.run.currentStage.kind===`bossFight`?w8:C8)(this.run,this.content,this.input,this.renderer,this.options.isDemo,this.audio);return e.onOpenSettings=()=>this.openSettings(),e.onEvents=e=>{this.playHaptic(e),e.some(e=>e.type===`bossDefeated`)&&(this.isBossDown=!0)},e}advanceDemoScreen(e){this.screenMs+=e,this.screenMs<Ix||(this.screenMs=0,this.onCommand(`confirm`))}createRun(e=Mo){let t=W6(this.options.seed??String(Date.now()),this.content,e,{hasTerrain:this.options.terrain??this.settings.isTerrainOn});return cb(t,this.content,this.options.dev),t}overlay(){let e=this.run,t=e.currentStage;switch(this.phase){case`deckSelect`:case`generating`:return null;case`ready`:return t.kind===`bossFight`?this.bossReadyOverlay(t.bossId):{title:`SET ${e.setNumber}  LEVEL ${e.stageIndex+1}`,lines:[`Reach ${t.kind===`scoreLevel`?X1(t.target):`?`} pts`,``,...Ex(this.settings,this.lastDevice),``,Ox(this.lastDevice)]};case`playing`:case`shop`:return null;case`cleared`:{let n=e.stageResults.at(-1);if(n?.kind===`bossFight`)return{title:`BOSS DEFEATED +$${n.moneyEarned.clearReward}`,lines:[`${this.bossName()} topped out`,``,`Your points  ${X1(n.score)}`,`Money $${e.money}`,``,`Enter: shop`]};let r=n?.moneyEarned.clearReward??0,i=n?.moneyEarned.rollover??0,a=t.kind===`scoreLevel`?t.terrainLoot:void 0,o=a?[Hx(a),...a.burned>0?[`Lava burned ${a.burned}`]:[]]:[];return{title:`LEVEL CLEARED`,lines:[`Score   ${X1(n?.score??0)}`,`Target  ${X1(n?.target??0)}`,``,`Clear reward  +$${r}`,`Rollover      +$${i}`,`Total         +$${r+i}`,...o,``,`Money $${e.money}`,``,`Enter: shop`]}}case`over`:{let n=e.outcome?.reason;if(n===`sliceComplete`){let t=e.stageResults.filter(e=>e.kind===`scoreLevel`).length,n=e.stageResults.at(-1);return{title:`SLICE COMPLETE`,lines:[...n?.kind===`bossFight`?[`Boss defeated +$${n.moneyEarned.clearReward}`]:[],`All ${Na.sliceFinalSet} sets beaten`,`${t} levels cleared`,`Relics ${e.relics.length}  Deck ${e.deck.length}`,`Money $${e.money}`,``,`Enter or R: new run`]}}let r=t.kind===`scoreLevel`?`${X1(t.score)} / ${X1(t.target)}`:t.kind===`bossFight`?`Beaten by ${this.bossName()}`:``;return{title:n===`toppedOut`?`TOPPED OUT`:`TARGET MISSED`,lines:[r,`Set ${e.setNumber}, ${e.stageIndex===2?`boss`:`level ${e.stageIndex+1}`}`,`Money $${e.money}`,``,`Enter or R: new run`]}}}}bossReadyOverlay(e){let t=this.content.bosses[e];return{title:`SET ${this.run.setNumber}  BOSS`,lines:[this.bossName(),`Twist: ${L1[e]??`?`}`,`Special: ${t?.specialAttack.description??`?`}`,``,`Clears send garbage rows.`,`Top out the boss to win.`,``,...Dx(this.settings,this.lastDevice),``,Ox(this.lastDevice)]}}bossName(){let e=this.run.currentStage,t=e.kind===`bossFight`?e.bossId:this.run.revealedBossId;return(t?this.content.bosses[t]?.name:void 0)??`the boss`}debugText(){return[`seed ${this.run.seed}  ${Math.round(this.fps)} fps  t=${this.level.nextStepTime()}  K win L lose M $`,...this.level.debugLog].join(`
`)}};function Wx(e){if(e===null)return null;let t=Number.parseInt(e,10);return Number.isFinite(t)&&t>=0?t:null}var Gx=new URLSearchParams(window.location.search),Kx=new Set(window.location.hash.replace(/^#/,``).split(`-`).filter(Boolean)),qx=Kx.has(`pentominoes`)?`pentominoes`:Kx.has(`typings`)?`typings`:null,Jx=Gx.get(`terrain`),Yx=Jx===`1`||Kx.has(`terrain`)?!0:Jx===`0`||Kx.has(`noterrain`)?!1:null,Xx=Kx.has(`forge`)?`forge`:null,Zx=document.getElementById(`game`)??document.body;Sa();var Qx=Ta();Ux.start(Zx,{seed:Gx.get(`seed`),dev:{deck:ab(Gx.get(`deck`)??qx),previewSlots:Wx(Gx.get(`preview`)),scenario:ob(Gx.get(`dev`)??Xx)},isGhostForced:Gx.get(`ghost`)===`1`||Kx.has(`ghost`),terrain:Yx,isDebug:Gx.get(`debug`)===`1`||Kx.has(`debug`),isDemo:Gx.get(`demo`)===`1`||Kx.has(`demo`),...Qx.saveStore?{store:new _b(Qx.saveStore)}:{},...Qx.haptics?{haptics:Qx.haptics}:{}}).then(e=>{Qx.onAppStateChange?.(t=>{t||e.pause()})});export{On as $,kl as A,_ as At,Ji as B,Zl as C,fe as Ct,Ml as D,ne as Dt,Hl as E,k as Et,fc as F,mr as G,mi as H,dc as I,Zn as J,cr as K,nc as L,fl as M,l as Mt,_c as N,f as Nt,jl as O,y as Ot,mc as P,M as Q,ma as R,_u as S,pe as St,Pl as T,ie as Tt,di as U,vi as V,ui as W,Xn as X,N as Y,qn as Z,dd as _,De as _t,uf as a,pn as at,Cu as b,ye as bt,Ad as c,nn as ct,Sd as d,Yt as dt,En as et,yd as f,Ht as ft,ud as g,Re as gt,vd as h,Ze as ht,df as i,hn as it,El as j,h as jt,Al as k,v as kt,Od as l,en as lt,hd as m,tt as mt,Ip as n,Cn as nt,nf as o,cn as ot,bd as p,ot as pt,sr as q,mp as r,bn as rt,qd as s,an as st,Bp as t,Tn as tt,Ed as u,j as ut,ld as v,A as vt,Yl as w,se as wt,yu as x,me as xt,cd as y,_e as yt,ha as z};