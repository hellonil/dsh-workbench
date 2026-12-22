window.__ModuleLoader__.load({id:`@hellonil/dsh-workbench`,factory:e=>{var t={exports:{}},n=t.exports;Object.defineProperty(n,Symbol.toStringTag,{value:`Module`});let r=e("zod"),i=e("react/jsx-runtime"),a=e("react"),o=e("@deepseek-ai/dsh-client-ui-primitives"),s=e("@deepseek-ai/dsh-client-store");function c(e,t){return new l(e,t)}var l=class{spec;zod;index;constructor(e,t){this.spec=e,this.zod=t}get package(){return this.spec.package}get descriptors(){return this.resolve().descriptors}get methods(){return this.resolve().methods}resolve(){if(this.index!==void 0)return this.index;let e=this.zod,t=[],n=Object.create(null);for(let[r,i]of Object.entries(this.spec.methods)){let a=r.indexOf(`/`),o=r.slice(0,a),s=r.slice(a+1),c=i.parameters.map(e=>({...e,wire:e.wire??e.name})),l={...i,id:`${this.spec.package}#${r}`,namespace:o,method:s,parameters:c,result:i.result.description===void 0?i.result:new f(i.result)};if(i.invocation.kind===`direct`){let t=[];n[r]=Object.assign(l,{input(n){let r=n?.strict===!0;return t[+!!r]??=new d(c,r,e)},invoke(e,t,n){let r=t,a=c.map(e=>r[e.wire]);i.cancellation!==void 0&&a.push(n);let l=Reflect.get(e,o);return Reflect.get(l,s).apply(l,a)}})}t.push(l)}return this.index={descriptors:t,methods:n}}};function u(e){return e.source===`json`&&e.acceptsUndefined===!0}var d=class{parameters;strict;zod;schema;projection;constructor(e,t,n){this.parameters=e,this.strict=t,this.zod=n}codec(e){return this.strict?e.strictCodec:e.codec}create=()=>this.schema??=this.zod.strictObject(Object.fromEntries(this.parameters.map(e=>{let t=this.codec(e).create();return[e.wire,u(e)?t.optional():t.nonoptional()]})));get jsonSchema(){return this.project().jsonSchema}get jsonSchemaError(){return this.project().jsonSchemaError}project(){if(this.projection!==void 0)return this.projection;let e=this.parameters.find(e=>this.codec(e).jsonSchema===void 0);return e===void 0?this.projection={jsonSchema:{type:`object`,properties:Object.fromEntries(this.parameters.map(e=>[e.wire,{...this.codec(e).jsonSchema,...e.description===void 0?{}:{description:e.description}}])),required:this.parameters.filter(e=>!u(e)).map(e=>e.wire),additionalProperties:!1}}:this.projection={jsonSchemaError:this.codec(e).jsonSchemaError??`No JSON Schema for parameter ${e.wire}`}}},f=class{spec;projection;constructor(e){this.spec=e}get mode(){return this.spec.mode}get typeSymbol(){return this.spec.typeSymbol}get create(){return this.spec.create}get decode(){return this.spec.decode}get encode(){return this.spec.encode}get description(){return this.spec.description}get jsonSchemaError(){return this.spec.jsonSchemaError}get jsonSchema(){if(this.projection===void 0){let e=this.spec.jsonSchema;this.projection={value:e===void 0?void 0:{...e,description:this.spec.description}}}return this.projection.value}};let p,m=()=>p??=r.z.string(),h,g=()=>h??=r.z.string(),_,v=()=>_??=r.z.string(),y,b=()=>y??=r.z.string(),x,S=()=>x??=r.z.number(),C,w=()=>C??=r.z.string(),T,E=()=>T??=r.z.object({title:r.z.string(),notes:r.z.array(r.z.string()),assignedTags:r.z.array(r.z.object({name:r.z.string(),description:r.z.string()})),candidates:r.z.array(r.z.object({name:r.z.string(),description:r.z.string()}))}),D,O=()=>D??=r.z.array(r.z.number()),k,A=()=>k??=r.z.string(),ee,j=()=>ee??=r.z.string(),M,te=()=>M??=r.z.array(r.z.object({id:r.z.string(),name:r.z.string(),models:r.z.array(r.z.object({id:r.z.string(),name:r.z.string()}))})),N,ne=()=>N??=r.z.object({mode:r.z.union([r.z.literal(`dsh`),r.z.literal(`jev`)]),endpoint:r.z.string(),model:r.z.string(),key:r.z.string().optional(),selection:r.z.object({provider:r.z.string(),model:r.z.string()}).optional()}),re,P=()=>re??=r.z.array(r.z.string()),ie,ae=()=>ie??=r.z.object({mode:r.z.union([r.z.literal(`dsh`),r.z.literal(`jev`)]),endpoint:r.z.string(),model:r.z.string(),key:r.z.string().optional(),selection:r.z.object({provider:r.z.string(),model:r.z.string()}).optional()}),oe,se=()=>oe??=r.z.object({mode:r.z.union([r.z.literal(`dsh`),r.z.literal(`jev`)]),endpoint:r.z.string(),model:r.z.string(),keyConfigured:r.z.boolean(),dshProvider:r.z.string(),dshModel:r.z.string(),selection:r.z.object({provider:r.z.string(),model:r.z.string()}).optional()}),ce,le=()=>ce??=r.z.object({mode:r.z.union([r.z.literal(`dsh`),r.z.literal(`jev`)]),endpoint:r.z.string(),model:r.z.string(),keyConfigured:r.z.boolean(),dshProvider:r.z.string(),dshModel:r.z.string(),selection:r.z.object({provider:r.z.string(),model:r.z.string()}).optional()}),ue,F=()=>ue??=r.z.string(),de,fe=()=>de??=r.z.string(),pe,me=()=>pe??=r.z.number(),he,ge=()=>he??=r.z.strictObject({title:r.z.string(),notes:r.z.array(r.z.string()),assignedTags:r.z.array(r.z.strictObject({name:r.z.string(),description:r.z.string()})),candidates:r.z.array(r.z.strictObject({name:r.z.string(),description:r.z.string()}))}),_e,I=()=>_e??=r.z.string(),L,ve=()=>L??=r.z.strictObject({mode:r.z.union([r.z.literal(`dsh`),r.z.literal(`jev`)]),endpoint:r.z.string(),model:r.z.string(),key:r.z.string().optional(),selection:r.z.strictObject({provider:r.z.string(),model:r.z.string()}).optional()}),ye,be=c({package:`dsh-auto-todo`,methods:{"autoTodoModel/boardApply":{service:`autoTodoModel`,description:`Apply one validated operation to the latest host board.`,invocation:{kind:`direct`},parameters:[{name:`operation`,source:`json`,codec:{mode:`strict`,typeSymbol:`dsh-auto-todo#autoTodoModel/boardApply:operation`,create:m,jsonSchema:{type:`string`}},strictCodec:{mode:`strict`,typeSymbol:`dsh-auto-todo#autoTodoModel/boardApply:operation`,create:F,jsonSchema:{type:`string`}}}],result:{mode:`strict`,typeSymbol:`dsh-auto-todo#autoTodoModel/boardApply:result`,create:g,jsonSchema:{type:`string`}},sourceLocation:{file:`packages/auto-todo/src/index.ts`,line:88,column:9}},"autoTodoModel/boardImport":{service:`autoTodoModel`,description:`Import a legacy client board once; the existing host board wins subsequent imports.`,invocation:{kind:`direct`},parameters:[{name:`snapshot`,source:`json`,codec:{mode:`strict`,typeSymbol:`dsh-auto-todo#autoTodoModel/boardImport:snapshot`,create:v,jsonSchema:{type:`string`}},strictCodec:{mode:`strict`,typeSymbol:`dsh-auto-todo#autoTodoModel/boardImport:snapshot`,create:fe,jsonSchema:{type:`string`}}}],result:{mode:`strict`,typeSymbol:`dsh-auto-todo#autoTodoModel/boardImport:result`,create:b,jsonSchema:{type:`string`}},sourceLocation:{file:`packages/auto-todo/src/index.ts`,line:82,column:9}},"autoTodoModel/boardSnapshot":{service:`autoTodoModel`,description:`Read a committed board only when it changed since the previous client snapshot.`,invocation:{kind:`direct`},parameters:[{name:`revision`,source:`json`,codec:{mode:`strict`,typeSymbol:`dsh-auto-todo#autoTodoModel/boardSnapshot:revision`,create:S,jsonSchema:{type:`number`}},strictCodec:{mode:`strict`,typeSymbol:`dsh-auto-todo#autoTodoModel/boardSnapshot:revision`,create:me,jsonSchema:{type:`number`}}}],result:{mode:`strict`,typeSymbol:`dsh-auto-todo#autoTodoModel/boardSnapshot:result`,create:w,jsonSchema:{type:`string`}},sourceLocation:{file:`packages/auto-todo/src/index.ts`,line:76,column:9}},"autoTodoModel/classify":{service:`autoTodoModel`,description:`Select existing tags for one task using its title, tags and notes.`,invocation:{kind:`direct`},parameters:[{name:`task`,description:`task text and candidate tags in board order.`,source:`json`,codec:{mode:`strict`,typeSymbol:`dsh-auto-todo/types#TaskClassification`,create:E,jsonSchema:{type:`object`,properties:{title:{type:`string`},notes:{type:`array`,items:{type:`string`}},assignedTags:{type:`array`,items:{type:`object`,properties:{name:{type:`string`},description:{type:`string`}},required:[`name`,`description`],additionalProperties:!0}},candidates:{type:`array`,items:{type:`object`,properties:{name:{type:`string`},description:{type:`string`}},required:[`name`,`description`],additionalProperties:!0}}},required:[`title`,`notes`,`assignedTags`,`candidates`],additionalProperties:!0}},strictCodec:{mode:`strict`,typeSymbol:`dsh-auto-todo/types#TaskClassification`,create:ge,jsonSchema:{type:`object`,properties:{title:{type:`string`},notes:{type:`array`,items:{type:`string`}},assignedTags:{type:`array`,items:{type:`object`,properties:{name:{type:`string`},description:{type:`string`}},required:[`name`,`description`],additionalProperties:!1}},candidates:{type:`array`,items:{type:`object`,properties:{name:{type:`string`},description:{type:`string`}},required:[`name`,`description`],additionalProperties:!1}}},required:[`title`,`notes`,`assignedTags`,`candidates`],additionalProperties:!1}}}],cancellation:{parameter:`signal`},result:{mode:`strict`,typeSymbol:`dsh-auto-todo#autoTodoModel/classify:result`,create:O,description:`zero or more indexes into the candidate tags.`,jsonSchema:{type:`array`,items:{type:`number`}}},sourceLocation:{file:`packages/auto-todo/src/index.ts`,line:234,column:9}},"autoTodoModel/describeTag":{service:`autoTodoModel`,description:`Draft a tag description using the DSH text model.`,invocation:{kind:`direct`},parameters:[{name:`content`,description:`tag name, existing description and tagged task titles.`,source:`json`,codec:{mode:`strict`,typeSymbol:`dsh-auto-todo#autoTodoModel/describeTag:content`,create:A,jsonSchema:{type:`string`}},strictCodec:{mode:`strict`,typeSymbol:`dsh-auto-todo#autoTodoModel/describeTag:content`,create:I,jsonSchema:{type:`string`}}}],cancellation:{parameter:`signal`},result:{mode:`strict`,typeSymbol:`dsh-auto-todo#autoTodoModel/describeTag:result`,create:j,description:`one description in the tag's language.`,jsonSchema:{type:`string`}},sourceLocation:{file:`packages/auto-todo/src/index.ts`,line:269,column:9}},"autoTodoModel/dshModels":{service:`autoTodoModel`,invocation:{kind:`direct`},parameters:[],result:{mode:`strict`,typeSymbol:`dsh-auto-todo#autoTodoModel/dshModels:result`,create:te,jsonSchema:{type:`array`,items:{type:`object`,properties:{id:{type:`string`},name:{type:`string`},models:{type:`array`,items:{type:`object`,properties:{id:{type:`string`},name:{type:`string`}},required:[`id`,`name`],additionalProperties:!0}}},required:[`id`,`name`,`models`],additionalProperties:!0}}},sourceLocation:{file:`packages/auto-todo/src/index.ts`,line:163,column:9}},"autoTodoModel/models":{service:`autoTodoModel`,description:`List models using the entered settings, or the saved key for the same endpoint.`,invocation:{kind:`direct`},parameters:[{name:`request`,description:`endpoint and optional key entered in the form.`,source:`json`,codec:{mode:`strict`,typeSymbol:`dsh-auto-todo/types#TaskModelUpdate`,create:ne,jsonSchema:{type:`object`,properties:{mode:{type:`string`,enum:[`dsh`,`jev`]},endpoint:{type:`string`},model:{type:`string`},key:{type:`string`},selection:{type:`object`,properties:{provider:{type:`string`},model:{type:`string`}},required:[`provider`,`model`],additionalProperties:!0}},required:[`mode`,`endpoint`,`model`],additionalProperties:!0}},strictCodec:{mode:`strict`,typeSymbol:`dsh-auto-todo/types#TaskModelUpdate`,create:ve,jsonSchema:{type:`object`,properties:{mode:{type:`string`,enum:[`dsh`,`jev`]},endpoint:{type:`string`},model:{type:`string`},key:{type:`string`},selection:{type:`object`,properties:{provider:{type:`string`},model:{type:`string`}},required:[`provider`,`model`],additionalProperties:!1}},required:[`mode`,`endpoint`,`model`],additionalProperties:!1}}}],cancellation:{parameter:`signal`},result:{mode:`strict`,typeSymbol:`dsh-auto-todo#autoTodoModel/models:result`,create:P,description:`available model names.`,jsonSchema:{type:`array`,items:{type:`string`}}},sourceLocation:{file:`packages/auto-todo/src/index.ts`,line:202,column:9}},"autoTodoModel/save":{service:`autoTodoModel`,description:`Save the model route and its endpoint-bound credential.`,invocation:{kind:`direct`},parameters:[{name:`request`,description:`settings and an optional replacement key.`,source:`json`,codec:{mode:`strict`,typeSymbol:`dsh-auto-todo/types#TaskModelUpdate`,create:ae,jsonSchema:{type:`object`,properties:{mode:{type:`string`,enum:[`dsh`,`jev`]},endpoint:{type:`string`},model:{type:`string`},key:{type:`string`},selection:{type:`object`,properties:{provider:{type:`string`},model:{type:`string`}},required:[`provider`,`model`],additionalProperties:!0}},required:[`mode`,`endpoint`,`model`],additionalProperties:!0}},strictCodec:{mode:`strict`,typeSymbol:`dsh-auto-todo/types#TaskModelUpdate`,create:()=>ye??=r.z.strictObject({mode:r.z.union([r.z.literal(`dsh`),r.z.literal(`jev`)]),endpoint:r.z.string(),model:r.z.string(),key:r.z.string().optional(),selection:r.z.strictObject({provider:r.z.string(),model:r.z.string()}).optional()}),jsonSchema:{type:`object`,properties:{mode:{type:`string`,enum:[`dsh`,`jev`]},endpoint:{type:`string`},model:{type:`string`},key:{type:`string`},selection:{type:`object`,properties:{provider:{type:`string`},model:{type:`string`}},required:[`provider`,`model`],additionalProperties:!1}},required:[`mode`,`endpoint`,`model`],additionalProperties:!1}}}],result:{mode:`strict`,typeSymbol:`dsh-auto-todo/types#TaskModelSettings`,create:se,description:`committed settings with the key omitted.`,jsonSchema:{type:`object`,properties:{mode:{type:`string`,enum:[`dsh`,`jev`]},endpoint:{type:`string`},model:{type:`string`},keyConfigured:{type:`boolean`},dshProvider:{type:`string`},dshModel:{type:`string`},selection:{type:`object`,properties:{provider:{type:`string`},model:{type:`string`}},required:[`provider`,`model`],additionalProperties:!0}},required:[`mode`,`endpoint`,`model`,`keyConfigured`,`dshProvider`,`dshModel`],additionalProperties:!0}},sourceLocation:{file:`packages/auto-todo/src/index.ts`,line:141,column:9}},"autoTodoModel/settings":{service:`autoTodoModel`,description:`Read the model settings and current DSH default.`,invocation:{kind:`direct`},parameters:[],result:{mode:`strict`,typeSymbol:`dsh-auto-todo/types#TaskModelSettings`,create:le,description:`settings and whether a JEV key is saved.`,jsonSchema:{type:`object`,properties:{mode:{type:`string`,enum:[`dsh`,`jev`]},endpoint:{type:`string`},model:{type:`string`},keyConfigured:{type:`boolean`},dshProvider:{type:`string`},dshModel:{type:`string`},selection:{type:`object`,properties:{provider:{type:`string`},model:{type:`string`}},required:[`provider`,`model`],additionalProperties:!0}},required:[`mode`,`endpoint`,`model`,`keyConfigured`,`dshProvider`,`dshModel`],additionalProperties:!0}},sourceLocation:{file:`packages/auto-todo/src/index.ts`,line:131,column:9}}}},r.z);function xe({size:e,className:t}){return(0,i.jsxs)(`svg`,{width:e,height:e,className:t,viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,children:[(0,i.jsx)(`rect`,{x:`4`,y:`4`,width:`16`,height:`11`,rx:`2`,stroke:`currentColor`,strokeWidth:`1.7`}),(0,i.jsx)(`path`,{d:`M10 4v11M4 18.5h16M7 18.5V21m10-2.5V21`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`})]})}function Se({size:e,className:t}){return(0,i.jsxs)(`svg`,{width:e,height:e,className:t,viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,children:[(0,i.jsx)(`rect`,{x:`5`,y:`8`,width:`14`,height:`11`,rx:`3`,stroke:`currentColor`,strokeWidth:`1.7`}),(0,i.jsx)(`path`,{d:`M12 4v4M9 13h.01M15 13h.01M9.5 16.5h5`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`}),(0,i.jsx)(`path`,{d:`M5 12H3.5M20.5 12H19`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`})]})}let Ce=[`P1`,`P2`,`P3`,`P4`],we=new Intl.DateTimeFormat(`en-CA`,{timeZone:`Asia/Shanghai`,year:`numeric`,month:`2-digit`,day:`2-digit`});function R(e=Date.now()){let t=we.formatToParts(e);return[`year`,`month`,`day`].map(e=>t.find(t=>t.type===e)?.value).join(`-`)}function Te(e){return{version:1,seq:0,viewedDate:e,listHeight:360,tasks:[],groups:[],tags:[],inspiration:[]}}function z(e){return e?.version===1&&typeof e.viewedDate==`string`&&typeof e.seq==`number`&&typeof e.listHeight==`number`&&Array.isArray(e.tasks)&&Array.isArray(e.groups)&&Array.isArray(e.tags)&&Array.isArray(e.inspiration)}function Ee(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function B(e,t){let[n=NaN,r=NaN,i=NaN]=e.split(`-`).map(Number);return Ee(new Date(n,r-1,i+t).getTime())}function V(e){let[t=NaN,n=NaN,r=NaN]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}function De(e){let t=V(e);return t===0||t===6}function Oe(e){return B(e,-V(e))}function ke(e,t){return e*e+t*t>36}function Ae(e,t){if(t<=0)return`middle`;let n=e/t;return n<.28?`before`:n>.72?`after`:`middle`}function je(e,t,n,r){let i=e.filter(e=>e!==t),a=i.indexOf(n);return a<0?i.length:r===`before`?a:a+1}function Me(e,t){let n=Math.max(80,Math.floor(t*.7));return Math.max(80,Math.min(n,Math.round(e)))}function Ne(e,t){return e.seq+=1,`${t}${e.seq}`}function Pe(e,t){return e!==`weekday`||!De(t)}function H(e,t){return e.column===`optional`||U(e,t)}function U(e,t){return e.skippedDates.includes(t)?!1:e.extraDates.includes(t)?!0:t<e.start||e.due!==null&&t>e.due||e.due===null&&e.recurrence===`none`&&t!==e.start?!1:Pe(e.recurrence,t)}function Fe(e){return e.priority??`P3`}function W(e){return e.inboxCompletedOn===void 0?e.completedDates.reduce((t,n)=>U(e,n)&&(t===null||n>t)?n:t,null):e.inboxCompletedOn}function G(e,t){return e.column===`optional`?W(e)!==null:e.completedDates.includes(t)}function Ie(e,t){return e.column===`optional`?`inbox`:t}function Le(e,t){return e.runs?.[Ie(e,t)]}function Re(e,t){if(e.column===`optional`||!H(e,t))return!1;let n=e.extraDates.filter(e=>e!==t),r=n.reduce((e,t)=>t<e?t:e,e.start),i=e.due??e.start,a=n.reduce((e,t)=>t>e?t:e,i);for(let n=r;n<=a;n=B(n,1))if(n!==t&&H(e,n))return!1;if(e.due===null&&e.recurrence!==`none`){for(let n=1;n<=14;n+=1)if(H(e,B(t,n)))return!1}return!0}function ze(e,t){e.skippedDates=e.skippedDates.filter(e=>e!==t),e.extraDates=[...new Set([...e.extraDates,t])]}function Be(e,t){e.extraDates=e.extraDates.filter(e=>e!==t),e.skippedDates=[...new Set([...e.skippedDates,t])]}function K(e,t){let n=e.tasks.filter(e=>e.column===t&&e.groupId===null).map(e=>({kind:`task`,order:e.order,task:e})),r=e.groups.filter(e=>e.column===t).map(e=>({kind:`group`,order:e.order,group:e}));return[...n,...r].sort((e,t)=>e.order-t.order||(e.kind===`group`?1:-1))}function q(e){e.forEach((e,t)=>{e.kind===`task`?e.task.order=t:e.group.order=t})}function J(e,t){q(K(e,t))}function Y(e,t){return e.tasks.filter(e=>e.groupId===t).sort((e,t)=>e.order-t.order)}function Ve(e){for(let t of[...e.groups]){let n=Y(e,t.id);if(n.length>1)continue;let r=n[0];r!==void 0&&(r.groupId=null,r.column=t.column,r.order=t.order),e.groups=e.groups.filter(e=>e.id!==t.id)}}function He(e){let t={column:e.column,groupId:e.groupId};return e.groupId=null,t}function Ue(e,t,n,r,i,a){let o=n.trim();if(o===``)return null;let s=Ne(e,`t`),c=K(e,t),l={id:s,title:o,column:t,start:r,due:null,time:null,recurrence:`none`,tagIds:[...i],notes:[],completedDates:[],...t===`optional`?{inboxCompletedOn:null}:{},priority:`P3`,skippedDates:[],extraDates:[],order:0,groupId:null,createdAt:a};return e.tasks.push(l),q([{kind:`task`,order:0,task:l},...c]),s}function We(e,t,n,r,i=R()){let a=e.tasks.find(e=>e.id===t);a===void 0||!H(a,n)||(a.column===`optional`?a.inboxCompletedOn=r?W(a)??i:null:Ge(a,n,r))}function Ge(e,t,n){let r=e.completedDates.includes(t);n&&!r&&e.completedDates.push(t),!n&&r&&(e.completedDates=e.completedDates.filter(e=>e!==t))}function Ke(e,t,n){if(e.column!==t)if(t===`optional`)e.inboxCompletedOn=U(e,n)&&G(e,n)?n:null,e.column=t;else{let r=G(e,n);e.column=t,H(e,n)||ze(e,n),Ge(e,n,r)}}function qe(e,t,n,r={source:`human`,now:Date.now()}){let i=e.tasks.find(e=>e.id===t);if(i===void 0)return;let a=n.start??i.start,o=n.due===void 0?i.due:n.due;if(o!==null&&a>o)return;if(n.title!==void 0){let e=n.title.trim();e!==``&&(i.title=e)}if(n.workspaceId!==void 0&&(i.workspaceId=n.workspaceId),n.start!==void 0&&(i.start=n.start),n.due!==void 0&&(i.due=n.due),n.time!==void 0&&(i.time=n.time===``?null:n.time),n.recurrence!==void 0&&(i.recurrence=n.recurrence),n.priority!==void 0&&(i.priority=n.priority),n.column!==void 0&&n.column!==i.column&&lt(e,{kind:`task`,id:t},{kind:`insert`,column:n.column,index:0},r.date??R(r.now)),n.tagIds!==void 0){let t=new Set(e.tags.map(e=>e.id));i.tagIds=[...new Set(n.tagIds.filter(e=>t.has(e)))]}if(n.details!==void 0){let e={...i.details};for(let t of[`background`,`nextStep`,`acceptanceCriteria`,`blockedReason`]){let r=n.details[t];r!==void 0&&(r.trim()===``?delete e[t]:e[t]=r.trim())}Object.keys(e).length===0?delete i.details:i.details=e}let s=n.progressEntry?.trim();s&&(i.progress??=[]).push({at:r.now,source:r.source,text:s})}function Je(e,t,n){let r=e.tasks.find(e=>e.id===t),i=n.trim();r===void 0||i===``||r.notes.push({id:Ne(e,`n`),text:i})}function Ye(e,t,n,r){let i=e.tasks.find(e=>e.id===t);if(i===void 0)return;let a=r.trim();if(a===``){i.notes=i.notes.filter(e=>e.id!==n);return}let o=i.notes.find(e=>e.id===n);o!==void 0&&(o.text=a)}function Xe(e,t,n){let r=e.tasks.find(e=>e.id===t);r!==void 0&&(r.notes=r.notes.filter(e=>e.id!==n))}function Ze(e,t,n){let r=e.tasks.find(e=>e.id===t);r===void 0||!e.tags.some(e=>e.id===n)||(r.tagIds=r.tagIds.includes(n)?r.tagIds.filter(e=>e!==n):[...r.tagIds,n])}function Qe(e,t){let n=t.name.trim();if(n===``)return null;let r=t.id===void 0?void 0:e.tags.find(e=>e.id===t.id);if(r===void 0){let r=Ne(e,`g`);return e.tags.push({id:r,name:n,color:t.color,description:t.description.trim(),pinned:!1}),r}return r.name=n,r.color=t.color,r.description=t.description.trim(),r.id}function X(e,t){e.tags=e.tags.filter(e=>e.id!==t);for(let n of e.tasks)n.tagIds=n.tagIds.filter(e=>e!==t)}function $e(e,t){let n=e.tags.find(e=>e.id===t);n!==void 0&&(n.pinned=!n.pinned)}function et(e,t){let n=e.tasks.find(e=>e.id===t);if(n===void 0)return;let r=n.column;e.tasks=e.tasks.filter(e=>e.id!==t),Ve(e),J(e,r)}function tt(e,t,n){let r=e.tasks.find(e=>e.id===t);r!==void 0&&(e.inspiration.push({id:Ne(e,`i`),title:r.title,body:r.notes.map(e=>e.text).join(`
`),status:`normal`,movedAt:n}),et(e,t))}function nt(e,t,n){let r=e.inspiration.find(e=>e.id===t);r!==void 0&&(r.status=n)}function rt(e,t,n,r,i){let a=He(t);Ke(t,n,i);let o=K(e,n).filter(e=>e.kind!==`task`||e.task.id!==t.id),s=Math.max(0,Math.min(r,o.length));o.splice(s,0,{kind:`task`,order:0,task:t}),q(o),a.column!==n&&J(e,a.column),Ve(e)}function it(e,t,n){let r=e.tasks.find(e=>e.id===t);if(r===void 0)return;let i=new Set(n);for(let t of e.tags)i.has(t.id)&&!r.tagIds.includes(t.id)&&r.tagIds.push(t.id)}function at(e,t,n){if(t!==n)for(let r of e.tasks)r.column!==`must`||!H(r,t)||G(r,t)||ze(r,n)}function ot(e,t){for(let n of[...e.tasks])n.column!==`must`||!H(n,t)||(Re(n,t)?et(e,n.id):Be(n,t))}function st(e,t,n){let r=e.groups.find(e=>e.id===t),i=n.trim();r===void 0||i===``||(r.title=i)}function ct(e,t){let n=e.groups.find(e=>e.id===t);if(n===void 0)return;let r=Y(e,n.id),i=K(e,n.column).filter(e=>e.kind!==`group`||e.group.id!==n.id),a=K(e,n.column).findIndex(e=>e.kind===`group`&&e.group.id===n.id);for(let e of r)e.groupId=null,e.column=n.column;let o=r.map(e=>({kind:`task`,order:0,task:e}));i.splice(a,0,...o),e.groups=e.groups.filter(e=>e.id!==n.id),q(i)}function lt(e,t,n,r=e.viewedDate){if(t.kind===`group`){if(n.kind!==`insert`&&n.kind!==`append`)return;let i=e.groups.find(e=>e.id===t.id);if(i===void 0)return;let a=i.column;i.column=n.column;for(let t of e.tasks)t.groupId===i.id&&Ke(t,n.column,r);let o=K(e,n.column).filter(e=>e.kind!==`group`||e.group.id!==i.id),s=n.kind===`append`?o.length:Math.max(0,Math.min(n.index,o.length));o.splice(s,0,{kind:`group`,order:0,group:i}),q(o),a!==n.column&&J(e,a);return}let i=e.tasks.find(e=>e.id===t.id);if(i===void 0)return;if(n.kind===`pair`){Z(e,i,n.taskId,r);return}if(n.kind===`join`){ut(e,i,n.groupId,r);return}if(n.kind===`child`){dt(e,i,n.groupId,n.index,r);return}let a=n.kind===`append`?1e4:n.index;rt(e,i,n.column,a,r)}function Z(e,t,n,r){let i=e.tasks.find(e=>e.id===n);if(i===void 0||i.id===t.id||i.groupId!==null)return;let a=He(t),o=i.column,s={id:Ne(e,`p`),title:``,column:o,order:a.groupId===null&&a.column===o?Math.min(t.order,i.order):i.order};e.groups.push(s),(a.groupId===null&&a.column===o&&t.order<=i.order?[t,i]:[i,t]).forEach((e,t)=>{e.groupId=s.id,Ke(e,o,r),e.order=t}),J(e,o),a.column!==o&&J(e,a.column),Ve(e)}function ut(e,t,n,r){e.groups.find(e=>e.id===n)!==void 0&&dt(e,t,n,Y(e,n).filter(e=>e.id!==t.id).length,r)}function dt(e,t,n,r,i){let a=e.groups.find(e=>e.id===n);if(a===void 0)return;let o=He(t);t.groupId=a.id,Ke(t,a.column,i);let s=Y(e,a.id).filter(e=>e.id!==t.id),c=Math.max(0,Math.min(r,s.length));s.splice(c,0,t),s.forEach((e,t)=>{e.order=t}),J(e,a.column),o.column!==a.column&&J(e,o.column),Ve(e)}function ft(e,t){e.viewedDate=t}function pt(e,t,n){e.listHeight=Me(t,n)}function mt(e,t){let n=Te(t);e.version=n.version,e.seq=n.seq,e.viewedDate=n.viewedDate,e.listHeight=n.listHeight,e.tasks=n.tasks,e.groups=n.groups,e.tags=n.tags,e.inspiration=n.inspiration}function ht(e,t,n,r){let i=e=>r.length===0||e.tagIds.some(e=>r.includes(e)),a=[];for(let r of K(e,t)){if(r.kind===`task`){H(r.task,n)&&i(r.task)&&a.push({kind:`task`,task:r.task});continue}let t=Y(e,r.group.id).filter(e=>H(e,n));t.length===0||!t.some(i)||a.push({kind:`group`,group:r.group,tasks:t})}return a}function gt(e,t,n,r){return ht(e,t,n,r).length>0?null:ht(e,t,n,[]).length===0?`empty`:`filtered`}function _t(e,t){let n=new Set;for(let r of e.tasks)if(H(r,t))for(let e of r.tagIds)n.add(e);return e.tags.filter(e=>e.pinned||n.has(e.id))}function vt(e,t){return e.tasks.filter(e=>e.column===`must`&&H(e,t)&&!G(e,t)).length}function yt(e,t,n){let r=bt(e);if(r===null)return[];let i=n;for(let t of e.tasks)t.column===`must`&&t.due!==null&&t.due>i&&(i=t.due);let a=[];for(let n=r;n<=i;n=B(n,1)){if(n===t)continue;let r=vt(e,n);r>0&&a.push({date:n,count:r})}return a}function bt(e){let t=null;for(let n of e.tasks){if(n.column!==`must`)continue;let e=n.extraDates.reduce((e,t)=>t<e?t:e,n.start);(t===null||e<t)&&(t=e)}return t}function xt(e,t){let n=e.tasks.filter(e=>e.column===`must`&&H(e,t));return{done:n.filter(e=>G(e,t)).length,total:n.length}}function St(e){return e.notes.flatMap(e=>e.text.split(`
`))}function Ct(e){let t=St(e);return t[0]?.trim()===`AI任务`?t.slice(1).join(`
`).trim():``}let wt=/(?:(?:凌晨|早上|上午|中午|下午|晚上|傍晚)\s*)?\d{1,2}\s*[:：]\s*\d{2}|(?:凌晨|早上|上午|中午|下午|晚上|傍晚)\s*\d{1,2}\s*点(?:半)?|\d{1,2}\s*点半/gu;function Tt(e){let t=[],n=0;for(let r of e.matchAll(wt)){if(r.index===void 0)continue;let i=r.index;i>n&&t.push({text:e.slice(n,i),time:!1}),t.push({text:r[0],time:!0}),n=i+r[0].length}return(n<e.length||t.length===0)&&t.push({text:e.slice(n),time:!1}),t}function Et(){let e=globalThis.crypto.getRandomValues(new Uint8Array(16));e[6]=e[6]&15|64,e[8]=e[8]&63|128;let t=Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``);return`${t.slice(0,8)}-${t.slice(8,12)}-${t.slice(12,16)}-${t.slice(16,20)}-${t.slice(20)}`}function Dt(e){return e?e.waiting?`waiting`:e.running?`running`:e.queued?`queued`:e.outcome??`finished`:`unknown`}function Ot(e){let t=new Map,n=e.workspaceList,r,i=[],a=!1;async function o(t,n){let{signal:r}=n.abort;function i(e){if(!(r.aborted||e===n.status)){n.status=e;for(let t of n.listeners)t(e)}}let a=e.statusSource,o=null,s=()=>{let e=a?.getSnapshot().get(t);e?.pendingInteraction||o?.waiting?i(`waiting`):e?.running===!0?i(`running`):e?.running===!1&&!o?.queued?i(o?.outcome??`finished`):i(Dt(o))},c=a?.subscribe(s);for(c&&r.addEventListener(`abort`,c,{once:!0}),s();!r.aborted;){try{o=await e.readState(t,r)}catch{o=null}if(s(),r.aborted)break;await new Promise(e=>{let t=setTimeout(i,n.status===`finished`?12e3:2e3);function i(){clearTimeout(t),r.removeEventListener(`abort`,i),e()}r.addEventListener(`abort`,i,{once:!0})})}}return{list:{getSnapshot(){let e=n?.getSnapshot();if(!e||e.state===`error`)return null;if(!(e.state===`loading`||e.phase===`pending`)){if(e!==r){let t=new Set(e.archivedSessionIds);i=t.size?e.items.map(e=>({...e,sessionIds:e.sessionIds?.filter(e=>!t.has(e))??[]})):e.items,r=e}return i}},subscribe(e){return n?.subscribe(e)??(()=>{})}},...e.sessions?{sessions:e.sessions}:{},start:e.start,open:e.open,watch(e,n){if(a)return n(`unknown`),()=>{};let r=t.get(e);r||(r={abort:new AbortController,listeners:new Set,status:`unknown`},t.set(e,r),o(e,r));let i=r;return i.listeners.add(n),n(i.status),()=>{i.listeners.delete(n),!i.listeners.size&&t.get(e)===i&&(t.delete(e),i.abort.abort())}},dispose(){a=!0;for(let e of t.values())e.abort.abort();t.clear()}}}let kt={byId:{}},At={getSnapshot:()=>kt,subscribe:()=>()=>{}};function jt(e,t){let[n,r]=(0,a.useState)();return(0,a.useEffect)(()=>{if(!e||!t)return;let n=!0,i=t.watch(e,t=>{n&&r({sessionId:e,status:t})});return()=>{n=!1,i()}},[t,e]),e?n?.sessionId===e?n.status:`unknown`:void 0}function Mt(e,t){let n=jt(e?.status===`submitted`?e.sessionId:void 0,t);return e?.status===`failed`?`failed`:e?n??`unknown`:void 0}function Nt(e){return(0,i.jsx)(Pt,{...e},`${e.task.id}:${Ie(e.task,e.date)}`)}function Pt({task:e,date:t,t:n,execution:r,render:o}){let s=(0,a.useId)(),[c,l]=(0,a.useState)(!1),[u,d]=(0,a.useState)(),[f,p]=(0,a.useState)(),[m,h]=(0,a.useState)(``),[g,_]=(0,a.useState)(!1),[v,y]=(0,a.useState)(),[b,x]=(0,a.useState)(!1),[S,C]=(0,a.useState)(),w=(0,a.useRef)(!1),T=(0,a.useRef)(!1),E=(0,a.useRef)(null),D=(0,a.useRef)(null),O=Le(e,t),k=S&&(!O||S.requestId===O.requestId&&O.status===`starting`||(S.startedAt??0)>(O.startedAt??0))?S:O,A=k?.sessionId,ee=Mt(k,r),j=(0,a.useSyncExternalStore)(r.list.subscribe,r.list.getSnapshot),M=k===void 0||k.status===`failed`,te=e.workspaceId??j?.find(e=>e.title===`default-workspace`)?.workspaceId,N=A&&k?k.workspaceId:u??te??``,ne=j?.find(e=>e.workspaceId===N),re=ne?.sessionIds??[],P=A??(f?.workspaceId===N?f.sessionId:void 0),ie=!!(P&&!A&&!re.includes(P)),ae=!!(ne&&!ie&&m.trim()),oe=c&&r.sessions||At,{byId:se}=(0,a.useSyncExternalStore)(oe.subscribe,oe.getSnapshot),ce=e=>se[e]?.title?.trim()||se[e]?.displayTitle?.trim()||e,le=jt(c&&M&&!ie?P:void 0,r);(0,a.useEffect)(()=>{c?D.current?.focus():!g&&T.current&&(T.current=!1,E.current?.focus())},[c,g]);let ue=g?`unknown`:v?v.kind===`failed`?`failed`:`unknown`:le??ee,F=!g&&(v?.kind??(k?.status===`failed`?`failed`:void 0));function de(){T.current=!0,l(!1),p(void 0),!g&&E.current&&!E.current.disabled&&E.current.focus()}function fe(){if(A)try{r.open(A),x(!1)}catch{x(!0)}}return o(ue,(0,i.jsx)(`button`,{ref:E,type:`button`,"data-no-drag":!0,className:`dsh-auto-todo-iconBtn dsh-auto-todo-runToggle`,disabled:g||!M&&!A,"aria-label":n(M?`run.configure`:`run.open`),title:n(M?`run.configure`:`run.open`),"aria-expanded":M?c:void 0,"aria-controls":c&&M?s:void 0,onClick:()=>{if(!M){fe();return}if(c){de();return}y(void 0),m||h(e.title),l(!0)},children:(0,i.jsx)(Wt,{children:(0,i.jsx)(`path`,{d:`M8 5.5v13l10-6.5z`})})}),(F||b||A&&M||c&&M)&&(0,i.jsxs)(`div`,{"data-no-drag":!0,className:`dsh-auto-todo-runDetails`,children:[F&&(0,i.jsxs)(`span`,{role:`alert`,children:[n(`run.${F}`),v?.detail&&` · ${v.detail}`]}),b&&(0,i.jsx)(`span`,{role:`alert`,children:n(`run.openFailed`)}),A&&M&&(0,i.jsx)(`button`,{type:`button`,className:`dsh-auto-todo-today`,onClick:fe,children:n(`run.open`)}),c&&M&&(0,i.jsxs)(`form`,{id:s,className:`dsh-auto-todo-runForm`,onSubmit:n=>{n.preventDefault(),!(w.current||!ae)&&(w.current=!0,_(!0),y(void 0),(async()=>{let n=!1;try{let i=Et();n=!0;let a=await r.start({taskId:e.id,date:t,workspaceId:N,text:m.trim(),requestId:i,...P?{sessionId:P}:{}});C(a),a.status!==`failed`&&de()}catch(e){let t=e,r=typeof t?.code==`string`?t.code:void 0,i=!n||r===`autoTodo/executionInvalid`||r===`autoTodo/executionUnavailable`||r===`autoTodo/executionForbidden`||r===`gateway/bad-request`,a=n&&typeof t?.message==`string`?t.message.slice(0,240):void 0;y({kind:i?`failed`:`uncertain`,...a?{detail:a}:{}})}finally{w.current=!1,_(!1)}})())},onKeyDown:e=>{e.key===`Escape`&&!e.nativeEvent.isComposing&&!g&&(e.stopPropagation(),de())},children:[(0,i.jsxs)(`label`,{className:`dsh-auto-todo-fieldLabel`,children:[n(`run.workspace`),(0,i.jsxs)(`select`,{ref:D,className:`dsh-auto-todo-field`,value:N,disabled:g||!!A||!j?.length,onChange:e=>{d(e.target.value),p(void 0),y(void 0)},children:[(0,i.jsx)(`option`,{value:``,children:n(`run.selectWorkspace`)}),j?.map(e=>(0,i.jsx)(`option`,{value:e.workspaceId,title:e.path,children:e.title&&j.some(t=>t.workspaceId!==e.workspaceId&&t.title===e.title)?`${e.title} — ${e.path}`:e.title||e.path},e.workspaceId))]})]}),!j?.length&&(0,i.jsx)(`span`,{role:`status`,children:n(j===null?`run.workspaceUnavailable`:j===void 0?`run.loading`:`run.noWorkspaces`)}),(0,i.jsxs)(`label`,{className:`dsh-auto-todo-fieldLabel`,children:[n(`run.session`),(0,i.jsxs)(`select`,{className:`dsh-auto-todo-field`,value:P??``,disabled:g||!!A||!ne,onChange:e=>{let t=e.target.value;p(t?{workspaceId:N,sessionId:t}:void 0),y(void 0)},children:[(0,i.jsx)(`option`,{value:``,children:n(`run.newSession`)}),P&&!re.includes(P)&&(0,i.jsx)(`option`,{value:P,disabled:!0,children:ie?n(`run.sessionUnavailable`):ce(P)}),re.map(e=>(0,i.jsx)(`option`,{value:e,children:ce(e)},e))]})]}),(0,i.jsxs)(`label`,{className:`dsh-auto-todo-fieldLabel`,children:[n(`run.text`),(0,i.jsx)(`textarea`,{className:`dsh-auto-todo-field`,rows:3,maxLength:32e3,value:m,disabled:g,onChange:e=>{h(e.target.value)}})]}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-runActions`,children:[(0,i.jsx)(`button`,{type:`button`,className:`dsh-auto-todo-today`,disabled:g,onClick:de,children:n(`run.cancel`)}),(0,i.jsx)(`button`,{type:`submit`,className:`dsh-auto-todo-today`,disabled:g||!ae,children:n(`run.execute`)})]})]})]}),!!F)}let Ft=[`white`,`orange`,`amber`,`green`,`cyan`,`blue`,`violet`,`pink`,`red`],It=new Set([`#ffffff`,`#fa6710`,`#f79410`,`#14c370`,`#15b8a4`]);function Lt(e){return e.startsWith(`#`)?{className:``,style:{background:e,color:It.has(e.toLowerCase())?`#141414`:`#ffffff`}}:Ft.includes(e)?{className:`dsh-auto-todo-swatch-${e}`}:{className:``}}function Rt(e,t){e.key!==`Enter`||e.shiftKey||e.nativeEvent.isComposing||(e.preventDefault(),t())}function zt({label:e,value:t,onChange:n,onSubmit:r}){return(0,i.jsx)(`input`,{"aria-label":e,placeholder:e,value:t,onChange:e=>{n(e.target.value)},onKeyDown:e=>{Rt(e,()=>{r(t)})}})}function Bt({task:e,done:t}){return t?(0,i.jsx)(`span`,{className:`dsh-auto-todo-doneTitle`,children:e.title}):(0,i.jsx)(`span`,{children:Tt(e.title).map((e,t)=>(0,i.jsx)(`span`,{className:e.time?`dsh-auto-todo-time`:void 0,children:e.text},`${t}-${e.text}`))})}function Vt({status:e,launchFailed:t,t:n,showLabel:r}){let a=e??`idle`,o=a===`succeeded`?`finished`:a,s=n(t?`run.failed`:`run.${a===`failed`?`sessionFailed`:a}`),c=o===`waiting`?`!`:o===`finished`?`−`:o===`failed`?`×`:void 0,l=(0,i.jsxs)(`span`,{className:`dsh-auto-todo-taskState`,"data-tone":o,"aria-hidden":r?!0:void 0,role:!r&&e!==void 0?`status`:void 0,title:r?void 0:s,children:[c&&(0,i.jsx)(`span`,{"aria-hidden":`true`,children:c}),!r&&(0,i.jsx)(`span`,{className:`dsh-auto-todo-stateLabel`,children:s})]});return r?(0,i.jsxs)(`span`,{role:`status`,className:`dsh-auto-todo-pill dsh-auto-todo-drawerState`,children:[l,s]}):l}function Ht(e){let{task:t,date:n,t:r,execution:a}=e,o=G(t,n),s=Fe(t),c=!o&&!!t.details?.blockedReason?.trim(),l=e.tags.filter(e=>t.tagIds.includes(e.id)),u=e.onOpen!==void 0,d=t.recurrence===`none`?null:r(t.recurrence===`daily`?`recurrence.daily`:`recurrence.weekday`),f=(0,i.jsx)(`span`,{className:`dsh-auto-todo-pill dsh-auto-todo-priority`,"data-priority":s,"aria-label":`${r(`edit.priority`)}: ${s}`,children:s}),p=l.map(e=>{let t=Lt(e.color);return(0,i.jsx)(`span`,{className:`dsh-auto-todo-pill dsh-auto-todo-taskTag ${t.className}`,style:t.style,children:e.name},e.id)});function m(n,a,s,l=!1){let m=e.activity,h=(u||e.workspaceLabel!==void 0||n!==void 0)&&(0,i.jsx)(Vt,{status:n,launchFailed:l,t:r});return(0,i.jsxs)(`div`,{className:`dsh-auto-todo-row ${e.collapsed?`dsh-auto-todo-collapsed`:``} ${e.paired===void 0?``:`dsh-auto-todo-pair`}`,"data-row":!0,"data-kind":`task`,"data-id":t.id,"data-task-summary":u?`true`:void 0,"data-selected":e.selected?`true`:void 0,"data-draggable":e.onPointerDown===void 0?void 0:`true`,"data-column":t.column,"data-child":e.child?`true`:void 0,"data-group":t.groupId??void 0,onPointerDown:e.onPointerDown,onContextMenu:e.onMenu,children:[(0,i.jsx)(`button`,{type:`button`,role:`checkbox`,"aria-label":t.title,"aria-checked":o,"data-no-drag":!0,className:`dsh-auto-todo-box`,onClick:e.onToggle,children:(0,i.jsx)(`span`,{className:`dsh-auto-todo-boxMark`,"aria-hidden":`true`,children:(0,i.jsx)(`svg`,{viewBox:`0 0 16 16`,fill:`currentColor`,"aria-hidden":`true`,children:(0,i.jsx)(`path`,{d:`M1.5 8.4 3.5 6.4 6.2 9.1 12.4 2.9 14.5 5 6.2 13.3Z`})})})}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-taskText`,children:[(0,i.jsx)(`div`,{className:`dsh-auto-todo-taskPrimary`,children:e.onOpen===void 0?(0,i.jsx)(Bt,{task:t,done:o}):(0,i.jsx)(`button`,{type:`button`,className:`dsh-auto-todo-taskTitle`,"aria-haspopup":`dialog`,"aria-expanded":!!e.selected,"aria-label":r(`details.open`,{title:t.title}),onClick:t=>{t.detail===0&&e.onOpen?.()},children:(0,i.jsx)(Bt,{task:t,done:o})})}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-taskAttributes`,children:[u?(0,i.jsxs)(`span`,{className:`dsh-auto-todo-taskSchedule`,children:[(0,i.jsxs)(Wt,{children:[(0,i.jsx)(`circle`,{cx:`12`,cy:`12`,r:`8`}),(0,i.jsx)(`path`,{d:`M12 7v5l3 2`})]}),(0,i.jsxs)(`span`,{children:[d!==null&&(0,i.jsxs)(i.Fragment,{children:[d,` · `]}),(0,i.jsx)(`time`,{dateTime:t.start,children:t.start}),t.time&&(0,i.jsxs)(i.Fragment,{children:[` `,(0,i.jsx)(`time`,{dateTime:t.time,children:t.time})]}),t.due&&(0,i.jsxs)(i.Fragment,{children:[` · `,r(`edit.due`),` `,(0,i.jsx)(`time`,{dateTime:t.due,children:t.due})]})]})]}):d!==null&&(0,i.jsx)(`span`,{className:`dsh-auto-todo-pill`,children:d}),f,p,c&&(0,i.jsx)(`span`,{className:`dsh-auto-todo-pill dsh-auto-todo-blocked`,children:r(`details.blocked`)}),m&&(0,i.jsx)(`span`,{className:m===`classifying`?`dsh-auto-todo-status`:`dsh-auto-todo-fail`,role:`status`,children:r(`status.${m}`)})]}),(h||e.workspaceLabel)&&(0,i.jsxs)(`div`,{className:`dsh-auto-todo-taskMeta`,children:[h,e.workspaceLabel&&(0,i.jsx)(`span`,{className:`dsh-auto-todo-pill`,children:e.workspaceLabel})]})]}),e.onCopy!==void 0&&Ut(t)&&(0,i.jsx)(`button`,{type:`button`,className:`dsh-auto-todo-iconBtn`,"data-no-drag":!0,"aria-label":e.copied?r(`copy.copied`):r(`copy.copy`),onClick:e.onCopy,children:e.copied?(0,i.jsx)(Kt,{}):(0,i.jsx)(Gt,{})}),a,s,e.paired!==void 0&&(0,i.jsxs)(`div`,{className:`dsh-auto-todo-pairBox`,children:[(0,i.jsx)(`span`,{children:e.paired}),(0,i.jsx)(`span`,{children:t.title})]})]})}return a===void 0?m():(0,i.jsx)(Nt,{execution:a,task:t,date:n,t:r,render:m})}function Ut(e){return e.notes[0]?.text.split(`
`)[0]?.trim()===`AI任务`}function Wt({children:e}){return(0,i.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`18`,height:`18`,"aria-hidden":`true`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,children:e})}function Gt(){return(0,i.jsxs)(Wt,{children:[(0,i.jsx)(`rect`,{x:`8`,y:`8`,width:`11`,height:`11`,rx:`2`}),(0,i.jsx)(`path`,{d:`M5 15V5h10`})]})}function Kt(){return(0,i.jsx)(Wt,{children:(0,i.jsx)(`path`,{d:`M5 12.5 9.5 17 19 7`})})}function qt({t:e}){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(xe,{size:16,className:`dsh-auto-todo-sidebarIcon`}),e(`panel`)]})}let Jt={getSnapshot:()=>void 0,subscribe:()=>()=>{}};function Yt({useBoard:e,useActivity:t,now:n,actions:r,tasks:o,execution:s,sessionId:c,t:l}){let u=s?.list??Jt,d=(0,a.useSyncExternalStore)(u.subscribe,u.getSnapshot),f=c===void 0?void 0:d?.find(e=>e.sessionIds?.includes(c)),p=d?.find(e=>e.title===`default-workspace`),m=e(e=>e),h=t(e=>e),[g,_]=(0,a.useState)(()=>R(n())),[v,y]=(0,a.useState)(``);if((0,a.useEffect)(()=>{let e=()=>{_(R(n()))},t=window.setInterval(e,3e4);return window.addEventListener(`focus`,e),()=>{window.clearInterval(t),window.removeEventListener(`focus`,e)}},[n]),!z(m))return null;let b=ht(m,`must`,g,[]).flatMap(e=>e.kind===`task`?[e.task]:e.tasks).filter(e=>e.workspaceId==null||e.workspaceId===p?.workspaceId||e.workspaceId===f?.workspaceId);return(0,i.jsx)(`section`,{className:`dsh-auto-todo-sidebar`,"aria-label":l(`sidebar.today`),children:(0,i.jsxs)(`div`,{className:`dsh-auto-todo-column`,children:[(0,i.jsx)(zt,{label:l(`add.must`),value:v,onChange:y,onSubmit:e=>{if(e.trim()===``)return;let t=n(),r=R(t);o.addTask(`must`,e,r,[],t),_(r),y(``)}}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-list`,children:[b.length===0&&(0,i.jsx)(`p`,{className:`dsh-auto-todo-empty`,children:l(`sidebar.empty`)}),b.map(e=>(0,i.jsx)(Ht,{task:e,tags:m.tags,date:g,t:l,activity:h[e.id],execution:s,workspaceLabel:e.workspaceId==null||e.workspaceId===p?.workspaceId?l(`edit.defaultWorkspace`):f?.title||f?.path||l(`edit.missingWorkspace`),onToggle:()=>{r.setCompleted(e.id,g,!G(e,g))}},e.id))]})]})})}function Xt(e,t,n){let r=0,i=0;for(let a=t;a<=n;a=B(a,1)){let t=xt(e,a);r+=t.done,i+=t.total}return{done:r,total:i,rate:i===0?null:r/i}}function Zt(e){return e===null?null:Math.round(e*100)}function Qt(e,t){return e.tasks.some(e=>e.column===`must`&&H(e,t)&&G(e,t))}function $t(e,t){return e.tasks.some(e=>e.column===`must`&&H(e,t))}function en(e){let t=null;for(let n of e.tasks){if(n.column!==`must`)continue;let e=n.extraDates.reduce((e,t)=>t<e?t:e,n.start);(t===null||e<t)&&(t=e)}return t}function tn(e,t,n){let r=0;for(let i=t;i>=n;i=B(i,-1))if(Qt(e,i))r+=1;else if($t(e,i))break;return r}function nn(e,t){let n=en(e);if(n===null||n>t)return{activeDays:0,current:0,longest:0,weakest:null};let r=0,i=0,a=0,o=Array.from({length:7},()=>({done:0,total:0}));for(let s=n;s<=t;s=B(s,1)){Qt(e,s)?(r+=1,i+=1,a=Math.max(a,i)):$t(e,s)&&(i=0);let t=xt(e,s),n=o[V(s)];n!==void 0&&(n.done+=t.done,n.total+=t.total)}let s=Qt(e,t)?t:B(t,-1),c=s<n?0:tn(e,s,n),l=null,u=2;return o.forEach((e,t)=>{if(e.total===0)return;let n=e.done/e.total;n<u&&(u=n,l=t)}),{activeDays:r,current:c,longest:a,weakest:l}}function rn(e,t){if(e.tags.length===0)return{completed:null,stalled:[]};let n=0;for(let r of e.tasks)if(r.tagIds.length!==0){if(r.column===`optional`){let e=W(r);e!==null&&e<=t&&(n+=1);continue}for(let e of r.completedDates)e<=t&&H(r,e)&&(n+=1)}let r=B(t,-6),i=e.tags.filter(n=>{let i=!1,a=!1;for(let o of e.tasks){if(o.column!==`optional`||!o.tagIds.includes(n.id))continue;i=!0;let e=W(o);e!==null&&e>=r&&e<=t&&(a=!0)}for(let o=r;o<=t;o=B(o,1))for(let t of e.tasks)t.column!==`must`||!t.tagIds.includes(n.id)||!H(t,o)||(i=!0,G(t,o)&&(a=!0));return i&&!a}).map(e=>e.name);return{completed:n,stalled:i}}function an(e,t,n){if(n)return`future`;if(t===0)return`none`;if(e===0)return`zero`;let r=e/t;return r<=.4?`low`:r<=.8?`mid`:`high`}function on(e,t){let n=B(t,-371),r=en(e);return r!==null&&r<n?r:n}function sn(e,t,n,r){let i=[];for(let a=r-1;a>=0;--a){let r=B(n,-7*a),o=[];for(let n=0;n<7;n+=1){let i=B(r,n),a=xt(e,i);o.push({date:i,done:a.done,total:a.total,band:an(a.done,a.total,i>t)})}let s=o.find(e=>e.date.endsWith(`-01`)),c=s===void 0?i.length===0?Number(r.slice(5,7)):null:Number(s.date.slice(5,7));i.push({days:o,month:c})}return i}function cn(e,t,n){let r=Oe(t),i=Oe(n);return e>r?r:e<i?i:e}function ln(e,t,n){if(n!==`must`)return null;let r=xt(e,t);return r.total===0?null:r.done/r.total}function un({model:e,t}){let[n,r]=(0,a.useState)(),[s,c]=(0,a.useState)(),[l,u]=(0,a.useState)(),[d,f]=(0,a.useState)(!1),[p,m]=(0,a.useState)(0),[h,g]=(0,a.useState)([]),[_,v]=(0,a.useState)(null),[y,b]=(0,a.useState)(!1),[x,S]=(0,a.useState)(null),[C,w]=(0,a.useState)(0),T=(0,a.useId)(),E=(0,a.useRef)(null),D=(0,a.useRef)(null);function O(e){r(e),c({mode:e.mode,endpoint:e.endpoint,model:e.model,...e.selection===void 0?{}:{selection:e.selection}}),b(!1)}(0,a.useEffect)(()=>{let t=new AbortController;return D.current=t,e.settings().then(e=>{t.signal.aborted||O(e)},()=>{t.signal.aborted||S(`loadFailed`)}),()=>{t.abort(),E.current?.abort()}},[e,C]);let k=s?.mode;if((0,a.useEffect)(()=>{let t=e.dshModels;if(k!==`dsh`||!t)return;let n=!0;return f(!1),Promise.resolve().then(t).then(e=>{n&&u(e)},()=>{n&&f(!0)}),()=>{n=!1}},[k,e,p]),s===void 0||n===void 0)return(0,i.jsxs)(`section`,{className:`dsh-auto-todo-settingsContent`,"aria-busy":x===null,children:[(0,i.jsx)(`h2`,{children:t(`settings.model`)}),x===null?(0,i.jsx)(`p`,{role:`status`,children:t(`settings.loading`)}):(0,i.jsxs)(`div`,{role:`alert`,className:`dsh-auto-todo-settingsNotice`,children:[t(`settings.loadFailed`),(0,i.jsx)(o.Button,{size:`sm`,variant:`outline`,onClick:()=>{S(null),w(e=>e+1)},children:t(`settings.retry`)})]})]});let A=_!==null,ee=s.mode!==n.mode||s.endpoint!==n.endpoint||s.model!==n.model||!!s.key||s.selection?.provider!==n.selection?.provider||s.selection?.model!==n.selection?.model,j=s.mode===`jev`&&!s.key?.trim()&&!(n.keyConfigured&&s.endpoint===n.endpoint);function M(e){c(t=>t===void 0?t:{...t,...e}),S(null)}async function te(t){let n=D.current?.signal;S(null),v(`saving`);try{let r=await e.save(t);n?.aborted||(O(r),S(`saved`))}catch{n?.aborted||S(`saveFailed`)}finally{n?.aborted||v(null)}}async function N(t){let n=new AbortController;E.current=n,S(null),g([]),v(`listing`);try{let r=await e.models(t,n.signal);n.signal.aborted||(g([...new Set(r)]),r.length===0&&S(`listFailed`))}catch{n.signal.aborted||S(`listFailed`)}finally{n.signal.aborted||v(null)}}return(0,i.jsxs)(`section`,{className:`dsh-auto-todo-settingsContent`,children:[(0,i.jsx)(`h2`,{children:t(`settings.model`)}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-settingsCard`,children:[(0,i.jsxs)(`label`,{className:`dsh-auto-todo-settingRow`,children:[(0,i.jsx)(`span`,{children:t(`settings.route`)}),(0,i.jsxs)(`select`,{className:`dsh-auto-todo-field`,value:s.mode,disabled:A,onChange:e=>{M({mode:e.target.value===`jev`?`jev`:`dsh`})},children:[(0,i.jsx)(`option`,{value:`dsh`,children:t(`settings.followDsh`)}),(0,i.jsx)(`option`,{value:`jev`,children:t(`settings.jev`)})]})]}),s.mode===`dsh`&&(0,i.jsxs)(`label`,{className:`dsh-auto-todo-settingRow`,children:[(0,i.jsx)(`span`,{children:t(`settings.model`)}),(0,i.jsxs)(`select`,{className:`dsh-auto-todo-field`,value:s.selection===void 0?``:JSON.stringify([s.selection.provider,s.selection.model]),disabled:A,onChange:e=>{let t=e.target.value;c(e=>{if(e===void 0)return e;let{selection:n,...r}=e;for(let e of l??[]){let n=e.models.find(n=>JSON.stringify([e.id,n.id])===t);if(n)return{...r,selection:{provider:e.id,model:n.id}}}return r}),S(null)},children:[(0,i.jsxs)(`option`,{value:``,children:[t(`settings.defaultModel`),` · `,n.dshProvider,` / `,n.dshModel]}),s.selection&&!l?.some(e=>e.id===s.selection?.provider&&e.models.some(e=>e.id===s.selection?.model))&&(0,i.jsxs)(`option`,{value:JSON.stringify([s.selection.provider,s.selection.model]),children:[s.selection.provider,` / `,s.selection.model]}),l?.map(e=>(0,i.jsx)(`optgroup`,{label:e.name,children:e.models.map(t=>(0,i.jsx)(`option`,{value:JSON.stringify([e.id,t.id]),children:t.name},t.id))},e.id))]})]})]}),s.mode===`dsh`&&d&&(0,i.jsxs)(`div`,{role:`alert`,className:`dsh-auto-todo-settingsNotice`,children:[t(`settings.dshListFailed`),(0,i.jsx)(o.Button,{size:`sm`,variant:`outline`,onClick:()=>{m(e=>e+1)},children:t(`settings.retry`)})]}),s.mode===`jev`&&(0,i.jsxs)(`div`,{className:`dsh-auto-todo-settingsCard`,children:[(0,i.jsxs)(`div`,{className:`dsh-auto-todo-sectionHeader`,children:[(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`h3`,{children:t(`settings.jev`)}),(0,i.jsx)(`p`,{children:t(`settings.jevHelp`)})]}),(0,i.jsx)(o.Button,{variant:`outline`,size:`sm`,disabled:A||j,onClick:()=>{N(s)},children:t(_===`listing`?`settings.loading`:`settings.fetch`)})]}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-settingRow`,children:[(0,i.jsx)(`label`,{htmlFor:`${T}-key`,children:t(`settings.key`)}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-keyField`,children:[(0,i.jsx)(o.Input,{className:`dsh-auto-todo-settingInput`,id:`${T}-key`,type:y?`text`:`password`,autoComplete:`new-password`,value:s.key??``,disabled:A,placeholder:n.keyConfigured&&s.endpoint===n.endpoint?t(`settings.keySaved`):void 0,onChange:e=>{g([]),M({key:e.target.value})}}),(0,i.jsx)(o.Tooltip,{label:t(y?`settings.hideKey`:`settings.showKey`),children:(0,i.jsx)(o.Button,{"aria-label":t(y?`settings.hideKey`:`settings.showKey`),disabled:!s.key,icon:y?(0,i.jsx)(o.IconEyeOffOutlineRegular,{}):(0,i.jsx)(o.IconEyeOutlineRegular,{}),onClick:()=>{b(e=>!e)}})})]})]}),(0,i.jsxs)(`label`,{className:`dsh-auto-todo-settingRow`,children:[(0,i.jsx)(`span`,{children:t(`settings.endpoint`)}),(0,i.jsx)(o.Input,{className:`dsh-auto-todo-settingInput`,type:`url`,value:s.endpoint,disabled:A,onChange:e=>{g([]),M({endpoint:e.target.value})}})]}),(0,i.jsxs)(`label`,{className:`dsh-auto-todo-settingRow`,children:[(0,i.jsx)(`span`,{children:t(`settings.jevModel`)}),(0,i.jsx)(o.Input,{className:`dsh-auto-todo-settingInput`,list:T,value:s.model,placeholder:`jev-latest`,disabled:A,onChange:e=>{M({model:e.target.value})}}),(0,i.jsx)(`datalist`,{id:T,children:h.map(e=>(0,i.jsx)(`option`,{value:e},e))})]})]}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-settingsFooter`,children:[x!==null&&(0,i.jsx)(`span`,{role:x===`saved`?`status`:`alert`,children:t(`settings.${x}`)}),(0,i.jsx)(o.Button,{variant:`primary`,disabled:A||!ee||j,onClick:()=>{let{key:e,...t}=s;s.key?.trim()&&(t.key=s.key),te(t)},children:t(_===`saving`?`settings.saving`:`settings.save`)})]})]})}function dn({model:e,t}){let[n,r]=(0,a.useState)(),[s,c]=(0,a.useState)(),[l,u]=(0,a.useState)(null),[d,f]=(0,a.useState)(!1),[p,m]=(0,a.useState)(0),[h,g]=(0,a.useState)(`checking`),[_,v]=(0,a.useState)(0),y=(0,a.useRef)(null),b=(0,a.useId)(),x=(0,a.useId)(),S=e.memorySettings!==void 0&&e.saveMemorySettings!==void 0;(0,a.useEffect)(()=>{if(!S)return;let t=new AbortController;return y.current=t,r(void 0),c(void 0),u(null),f(!1),Promise.resolve().then(()=>e.memorySettings?.()).then(e=>{!t.signal.aborted&&e!==void 0&&(r(e),c(e))},()=>{t.signal.aborted||u(`loadFailed`)}),()=>{t.abort()}},[S,e,p]);let C=n?.hindsightEndpoint??`http://127.0.0.1:9077`,w=s?.hindsightEndpoint??`http://127.0.0.1:9077`,T=!!(e.hindsightStatus&&n?.source===`hindsight`&&s?.source===`hindsight`&&w===C);(0,a.useEffect)(()=>{let t=e.hindsightStatus;if(!T||!t)return;let n=!0;return g(`checking`),Promise.resolve().then(t).then(e=>{n&&g(e)},()=>{n&&g(`unavailable`)}),()=>{n=!1}},[T,e,C,_]);let E={};n!==void 0&&s!==void 0&&(s.enabled!==n.enabled&&(E.enabled=s.enabled),s.source!==n.source&&(E.source=s.source),w!==C&&(E.hindsightEndpoint=w));let D=Object.keys(E).length>0;function O(e){c(t=>t===void 0?t:{...t,...e}),u(null)}async function k(){let t=y.current?.signal;if(!(!t||t.aborted||d||!D||!e.saveMemorySettings)){f(!0),u(null);try{let n=await e.saveMemorySettings(E);t.aborted||(r(n),c(n),u(`saved`))}catch{t.aborted||u(`saveFailed`)}finally{t.aborted||f(!1)}}}return(0,i.jsxs)(`section`,{className:`dsh-auto-todo-settingsContent`,"aria-labelledby":b,children:[(0,i.jsx)(`h2`,{id:b,children:t(`memory.title`)}),S?l===`loadFailed`?(0,i.jsxs)(`div`,{className:`dsh-auto-todo-settingsNotice`,children:[(0,i.jsx)(`p`,{role:`alert`,children:t(`memory.loadFailed`)}),(0,i.jsx)(o.Button,{size:`sm`,variant:`outline`,onClick:()=>{m(e=>e+1)},children:t(`settings.retry`)})]}):s===void 0?(0,i.jsx)(`p`,{role:`status`,children:t(`settings.loading`)}):(0,i.jsxs)(`form`,{className:`dsh-auto-todo-settingsContent`,onSubmit:e=>{e.preventDefault(),k()},children:[(0,i.jsxs)(`div`,{className:`dsh-auto-todo-settingsCard`,children:[(0,i.jsxs)(`label`,{className:`dsh-auto-todo-settingRow dsh-auto-todo-memoryToggle`,children:[(0,i.jsx)(`span`,{children:t(`memory.enabled`)}),(0,i.jsx)(`input`,{type:`checkbox`,role:`switch`,checked:s.enabled,disabled:d,"aria-describedby":x,onChange:e=>{O({enabled:e.target.checked})}})]}),(0,i.jsx)(`p`,{id:x,className:`dsh-auto-todo-memoryHelp`,children:t(`memory.help`)}),(0,i.jsxs)(`label`,{className:`dsh-auto-todo-settingRow`,children:[(0,i.jsx)(`span`,{children:t(`memory.source`)}),(0,i.jsxs)(`select`,{className:`dsh-auto-todo-field`,value:s.source,disabled:d,onChange:e=>{O({source:e.target.value===`hindsight`?`hindsight`:`markdown`})},children:[(0,i.jsx)(`option`,{value:`markdown`,children:t(`memory.markdown`)}),(0,i.jsx)(`option`,{value:`hindsight`,children:t(`memory.hindsight`)})]})]})]}),s.source===`hindsight`&&(0,i.jsxs)(`div`,{className:`dsh-auto-todo-settingsCard`,children:[(0,i.jsxs)(`label`,{className:`dsh-auto-todo-settingRow`,children:[(0,i.jsx)(`span`,{children:t(`memory.hindsightEndpoint`)}),(0,i.jsx)(`input`,{className:`dsh-auto-todo-field`,type:`url`,value:w,disabled:d,placeholder:`http://127.0.0.1:9077`,onChange:e=>{O({hindsightEndpoint:e.target.value})}})]}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-settingRow`,children:[(0,i.jsx)(`span`,{children:t(`memory.hindsightBank`)}),(0,i.jsx)(`code`,{children:`auto-todo-preferences`})]}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-settingRow`,children:[(0,i.jsx)(`span`,{children:t(`memory.hindsightConnection`)}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`span`,{role:`status`,"aria-label":t(`memory.hindsightConnection`),children:t(T?`memory.hindsight.${h}`:e.hindsightStatus?`memory.hindsight.saveToCheck`:`memory.hindsight.unavailable`)}),T&&(0,i.jsx)(o.Button,{type:`button`,size:`sm`,variant:`outline`,disabled:d||h===`checking`,onClick:()=>{v(e=>e+1)},children:t(`memory.hindsightRefresh`)})]})]})]}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-settingsFooter`,children:[(0,i.jsx)(`span`,{role:`status`,children:d?t(`settings.saving`):l===`saved`?t(`settings.saved`):null}),l===`saveFailed`&&(0,i.jsx)(`span`,{role:`alert`,children:t(`memory.saveFailed`)}),(0,i.jsx)(o.Button,{type:`submit`,variant:`primary`,disabled:d||!D,children:t(`settings.save`)})]})]}):(0,i.jsx)(`p`,{children:t(`memory.unavailable`)})]})}function fn({initial:e,board:t,t:n,actions:r,model:s,onClose:c,onDelete:l}){let[u,d]=(0,a.useState)(e),[f,p]=(0,a.useState)(!1),[m,h]=(0,a.useState)(!1),g=(0,a.useRef)(null);(0,a.useEffect)(()=>()=>{g.current?.abort()},[]);let _=t.tags.some(e=>e.id!==u.id&&e.name===u.name.trim());async function v(){let e=new AbortController;g.current=e,p(!0),h(!1);try{let n=u.id,r=n===void 0?[]:t.tasks.filter(e=>e.tagIds.includes(n)).map(e=>e.title),i=await s.describeTag(JSON.stringify({name:u.name,description:u.description,titles:r}),e.signal);e.signal.aborted||d(e=>({...e,description:i}))}catch{e.signal.aborted||h(!0)}finally{e.signal.aborted||p(!1)}}return(0,i.jsxs)(o.Modal,{open:!0,title:n(u.id===void 0?`tags.add`:`tags.edit`),closeLabel:n(`edit.close`),onClose:c,footer:(0,i.jsxs)(i.Fragment,{children:[u.id!==void 0&&(0,i.jsx)(o.Tooltip,{label:n(`tags.delete`),children:(0,i.jsx)(o.Button,{"aria-label":n(`tags.delete`),className:`dsh-auto-todo-danger`,icon:(0,i.jsx)(o.IconTrashOutlineRegular,{}),onClick:()=>{let e=u.id;e!==void 0&&(r.deleteTag(e),l(e),c())}})}),(0,i.jsx)(o.Button,{variant:`outline`,onClick:c,children:n(`edit.cancel`)}),(0,i.jsx)(o.Button,{variant:`primary`,disabled:f||!u.name.trim()||_,onClick:()=>{r.saveTag(u.name,u.color,u.description,u.id),c()},children:n(`settings.save`)})]}),children:[(0,i.jsxs)(`label`,{className:`dsh-auto-todo-fieldLabel`,children:[n(`tags.name`),(0,i.jsx)(o.Input,{value:u.name,disabled:f,"aria-invalid":_,onChange:e=>{d({...u,name:e.target.value})}})]}),_&&(0,i.jsx)(`p`,{role:`alert`,className:`dsh-auto-todo-danger`,children:n(`tags.duplicate`)}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-dialogSection`,children:[(0,i.jsxs)(`div`,{className:`dsh-auto-todo-sectionHeader`,children:[(0,i.jsx)(`label`,{htmlFor:`auto-todo-tag-description`,children:n(`tags.description`)}),(0,i.jsx)(o.Button,{size:`sm`,disabled:f||!u.name.trim(),onClick:()=>{v()},children:n(f?`settings.loading`:`tags.generate`)})]}),(0,i.jsx)(`textarea`,{id:`auto-todo-tag-description`,className:`dsh-auto-todo-field`,value:u.description,disabled:f,onChange:e=>{d({...u,description:e.target.value})}}),m&&(0,i.jsx)(`p`,{role:`alert`,className:`dsh-auto-todo-danger`,children:n(`tags.generateFailed`)})]}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-fieldLabel`,children:[(0,i.jsx)(`span`,{children:n(`tags.color`)}),(0,i.jsx)(`div`,{role:`group`,className:`dsh-auto-todo-swatches`,"aria-label":n(`tags.color`),children:Ft.map(e=>(0,i.jsx)(`button`,{type:`button`,className:`dsh-auto-todo-swatch-${e}`,"aria-pressed":u.color===e,"aria-label":n(`tags.color.${e}`),onClick:()=>{d({...u,color:e})}},e))})]})]})}let pn=()=>void 0,mn=()=>()=>{},hn=[`weekday.0`,`weekday.1`,`weekday.2`,`weekday.3`,`weekday.4`,`weekday.5`,`weekday.6`],gn=[`weekday.short.0`,`weekday.short.1`,`weekday.short.2`,`weekday.short.3`,`weekday.short.4`,`weekday.short.5`,`weekday.short.6`];function _n(e,t){let[n,r,i]=e.split(`-`);return`${n}/${r}/${i} ${t(hn[V(e)]??`weekday.0`)}`}function vn({useBoard:e,useActivity:t,actions:n,model:r,tasks:s,execution:c,now:l,t:u}){let d=(0,a.useSyncExternalStore)(c?.list.subscribe??mn,c?.list.getSnapshot??pn),f=new Map(d?.map(e=>[e.workspaceId,e.title===`default-workspace`?u(`edit.defaultWorkspace`):e.title||e.path])),p=e(e=>e),m=z(p)?p:null,[h,g]=(0,a.useState)(`tasks`),[_,v]=(0,a.useState)(()=>window.innerWidth||1280),[y,b]=(0,a.useState)([]),[x,S]=(0,a.useState)({must:``,optional:``}),[C,w]=(0,a.useState)(null),T=(0,a.useId)(),E=(0,a.useRef)(null),D=(0,a.useRef)(null),[O,k]=(0,a.useState)(null),A=t(e=>e),[ee,j]=(0,a.useState)(!1),[M,te]=(0,a.useState)(),[N,ne]=(0,a.useState)(!1),re=(0,a.useId)(),P=(0,a.useId)(),ie=(0,a.useId)(),ae=(0,a.useRef)(null),[oe,se]=(0,a.useState)(!1),[ce,le]=(0,a.useState)(!1),ue=(0,a.useId)(),[F,de]=(0,a.useState)(`model`),[fe,pe]=(0,a.useState)(!1),[me,he]=(0,a.useState)(null),[ge,_e]=(0,a.useState)(null),[I,L]=(0,a.useState)(null),[ve,ye]=(0,a.useState)({}),[be,xe]=(0,a.useState)(null),[Se,we]=(0,a.useState)(``),[Te,Ee]=(0,a.useState)(null),[V,De]=(0,a.useState)(null),[Me,Ne]=(0,a.useState)(null),[Pe,H]=(0,a.useState)(640),[U,W]=(0,a.useState)(null),Ie=(0,a.useRef)(null),Re=(0,a.useRef)(null),ze=(0,a.useRef)(null),Be=(0,a.useRef)(m),K=(0,a.useRef)(y);Be.current=m,K.current=y;let q=R(l());(0,a.useEffect)(()=>{let e=()=>{v(window.innerWidth||1280)};return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}},[]),(0,a.useEffect)(()=>()=>{ze.current!==null&&window.clearTimeout(ze.current)},[]),(0,a.useEffect)(()=>{let e=Re.current;if(e===null||h!==`stats`)return;let t=()=>{H(e.clientWidth||320)};t();let n=new ResizeObserver(t);return n.observe(e),()=>{n.disconnect()}},[h]),(0,a.useEffect)(()=>{if(U===null)return;let e=()=>{W(null)};return window.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`scroll`,e,!0)}},[U]);let J=m?.tasks.find(e=>e.id===C),Y=h===`tasks`?J?.id:void 0;if((0,a.useEffect)(()=>{if(Y===void 0)return;let e=[...Ie.current?.querySelectorAll(`[data-kind="task"]`)??[]].find(e=>e.dataset.id===Y)?.querySelector(`.dsh-auto-todo-taskTitle`),t=e=>{let t=e.target;if(!(t instanceof Element)||D.current?.contains(t))return;let n=t.closest(`[data-task-summary]`);n&&Ie.current?.contains(n)&&!t.closest(`[data-no-drag]`)||He()};return document.addEventListener(`click`,t,!0),E.current?.focus(),()=>{document.removeEventListener(`click`,t,!0),document.activeElement===document.body&&e?.focus({preventScroll:!0})}},[Y]),m===null)return(0,i.jsx)(`button`,{type:`button`,onClick:()=>{n.reset(q)},children:u(`board.reset`)});let Ve=_<960;function He(){L(null),w(null)}function Ue(e){L(null),w(e)}function We(e,t){t.trim()===``||m===null||(s.addTask(e,t,m.viewedDate,y,l()),S(t=>({...t,[e]:``})))}function Ge(e,t,n,r=!0){let i=Ie.current,a=Be.current;if(i===null||a===null)return null;let o=(n.kind===`task`?a.tasks:a.groups).find(e=>e.id===n.id)?.column,s=[...i.querySelectorAll(`[data-row]`)].reverse();for(let i of s){let s=i.dataset.id;if(s===void 0||s===n.id&&i.dataset.kind===n.kind)continue;let c=i.getBoundingClientRect();if(e<c.left||e>c.right||t<c.top||t>c.bottom)continue;let l=Ae(t-c.top,c.height),u=i.dataset.column===`optional`?`optional`:`must`;if(!r&&o!==u)return{kind:`append`,column:u};let d=ht(a,u,a.viewedDate,K.current).map(e=>e.kind===`group`?e.group.id:e.task.id);if(i.dataset.kind===`group`){if(n.kind===`task`&&l===`middle`)return{kind:`join`,groupId:s};let e=l===`before`?`before`:`after`;return{kind:`insert`,column:u,index:je(d,n.id,s,e)}}if(i.dataset.child===`true`&&n.kind===`task`){let e=i.dataset.group,t=i.parentElement;if(e===void 0||t===null)continue;let r=[...t.querySelectorAll(`[data-child]`)].flatMap(e=>{let t=e.dataset.id;return t===void 0?[]:[t]}),a=l===`before`?`before`:`after`;return{kind:`child`,groupId:e,index:je(r,n.id,s,a)}}if(n.kind===`task`&&l===`middle`)return{kind:`pair`,taskId:s};let f=l===`before`?`before`:`after`;return{kind:`insert`,column:u,index:je(d,n.id,s,f)}}for(let n of i.querySelectorAll(`[data-column-drop]`)){let r=n.getBoundingClientRect();if(e>=r.left&&e<=r.right&&t>=r.top&&t<=r.bottom)return{kind:`append`,column:n.dataset.column===`optional`?`optional`:`must`}}return null}function Ke(e,t){if(e.button!==0||e.target.closest(`[data-no-drag]`))return;let r=e.clientX,i=e.clientY,a=!1,o=0,s={current:null},c=e=>{if(!a&&!ke(e.clientX-r,e.clientY-i))return;a||(a=!0,Ee(t),document.getSelection()?.removeAllRanges());let n=Ge(e.clientX,e.clientY,t),c=n?.kind===`pair`||n?.kind===`join`,l=JSON.stringify(s.current)===JSON.stringify(n);if(c&&!l){window.clearTimeout(o),s.current=null,De(null),o=window.setTimeout(()=>{s.current=n,De(n)},200);return}c||(window.clearTimeout(o),s.current=n,De(n))},l=e=>{window.removeEventListener(`pointermove`,c),window.removeEventListener(`pointerup`,l),window.clearTimeout(o),Ee(null);let r=s.current;if(De(null),!a){t.kind===`task`&&Ue(t.id);return}let i=Ge(e.clientX,e.clientY,t);if(r&&(r.kind===`pair`||r.kind===`join`)&&JSON.stringify(r)===JSON.stringify(i))n.applyDrop(t,r,Be.current?.viewedDate);else{let r=i?.kind===`pair`||i?.kind===`join`?Ge(e.clientX,e.clientY,t,!1):i;r&&r.kind!==`pair`&&r.kind!==`join`&&n.applyDrop(t,r,Be.current?.viewedDate)}};window.addEventListener(`pointermove`,c),window.addEventListener(`pointerup`,l)}function qe(e,t){e.target.closest(`[data-no-drag]`)||(e.preventDefault(),k({x:e.clientX,y:e.clientY,subject:t}))}async function Je(e){try{await navigator.clipboard.writeText(Ct(e)),_e(e.id),window.setTimeout(()=>{_e(t=>t===e.id?null:t)},1200)}catch{}}let Ye=O?.subject.kind===`task`?m.tasks.find(e=>e.id===O.subject.id):void 0,Xe=Ye===void 0?void 0:Le(Ye,m.viewedDate)?.sessionId,Ze=Ye!==void 0&&A[Ye.id]===`classifying`,Qe=ee?yt(m,m.viewedDate,q).toReversed():[],X=Qe.find(e=>e.date===M)??Qe[0];function $e(){ne(!1),ae.current?.focus()}function et(e){let[t,n,r]=e.date.split(`-`),i=u(`heatmap.date`,{year:t,month:Number(n),day:Number(r)});if(e.band===`future`)return{date:i,detail:u(`heatmap.future`)};if(e.band===`none`)return{date:i,detail:u(`heatmap.none`)};if(e.band===`zero`)return{date:i,detail:u(`heatmap.zero`,{total:e.total})};let a=Math.round(e.done/e.total*100);return{date:i,detail:u(`heatmap.rate`,{band:u(e.band===`low`?`heatmap.band.low`:e.band===`mid`?`heatmap.band.mid`:`heatmap.band.high`),done:e.done,total:e.total,percent:a})}}function tt(e,t){let n=t.getBoundingClientRect(),r=et(e),i=n.left+n.width/2,a=Math.min(Math.max(i,118),window.innerWidth-220/2-8);W({...r,x:a,y:n.top})}let nt=on(m,q),rt=cn(Me??Oe(q),q,nt),it=Pe<420?3:5,at=Pe<420?10:16,ot=Math.min(53,Math.max(4,Math.floor((Pe-16)/(at+it)))),st=sn(m,q,rt,ot),ct=rt===Oe(nt),lt=rt===Oe(q),Z=h===`stats`?{recent:Xt(m,B(q,-6),q),previous:Xt(m,B(q,-13),B(q,-7)),month:Xt(m,B(q,-29),q),activity:nn(m,q),tags:rn(m,q)}:null;return(0,i.jsxs)(`div`,{ref:Ie,"data-tasks-page":h===`tasks`?``:void 0,className:`dsh-auto-todo-page ${Ve?`dsh-auto-todo-narrow`:``} ${Te?`dsh-auto-todo-grabbing`:``}`,children:[(0,i.jsxs)(`div`,{className:`dsh-auto-todo-main`,children:[(0,i.jsxs)(`header`,{className:`dsh-auto-todo-header`,children:[(0,i.jsx)(`nav`,{className:`dsh-auto-todo-switcher`,"aria-label":u(`panel`),children:[`tasks`,`stats`,`settings`].map(e=>(0,i.jsx)(o.Button,{type:`button`,size:`sm`,variant:`ghost`,className:`dsh-auto-todo-switchBtn`,"aria-current":h===e?`page`:void 0,onClick:()=>{g(e),W(null),He()},children:u(`nav.${e}`)},e))}),h===`tasks`&&(0,i.jsxs)(`div`,{className:`dsh-auto-todo-dateTools`,children:[(0,i.jsx)(`button`,{type:`button`,className:`dsh-auto-todo-iconBtn`,"aria-label":u(`header.previous`),onClick:()=>{n.setViewedDate(B(m.viewedDate,-1))},children:(0,i.jsx)(Cn,{dir:`left`})}),(0,i.jsx)(`span`,{className:`dsh-auto-todo-date`,children:_n(m.viewedDate,u)}),(0,i.jsx)(`button`,{type:`button`,className:`dsh-auto-todo-iconBtn`,"aria-label":u(`header.next`),onClick:()=>{n.setViewedDate(B(m.viewedDate,1))},children:(0,i.jsx)(Cn,{dir:`right`})}),(0,i.jsx)(`button`,{type:`button`,className:`dsh-auto-todo-today`,onClick:()=>{n.setViewedDate(q)},children:u(`header.today`)}),(0,i.jsx)(`button`,{type:`button`,className:`dsh-auto-todo-iconBtn`,"aria-label":u(`header.sync`),onClick:()=>{te(void 0),ne(!1),j(!0)},children:(0,i.jsx)(wn,{})})]})]}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-pageBody`,"data-task-editor":Y===void 0?void 0:``,children:[h===`tasks`&&(0,i.jsxs)(`div`,{className:`dsh-auto-todo-boardContent`,children:[(0,i.jsxs)(`section`,{className:`dsh-auto-todo-board`,children:[[`must`,`optional`].map(e=>{let t=ht(m,e,m.viewedDate,y),r=gt(m,e,m.viewedDate,y),a=ln(m,m.viewedDate,e);return(0,i.jsxs)(`section`,{className:`dsh-auto-todo-column`,"data-column-drop":!0,"data-column":e,"aria-label":u(e===`must`?`column.must`:`column.optional`),"data-drop-active":V?.kind===`append`&&V.column===e?`true`:void 0,children:[(0,i.jsx)(`div`,{className:`dsh-auto-todo-columnHead`,children:e===`must`?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`span`,{children:u(`column.must`)}),(0,i.jsx)(bn,{rate:a,label:a===null?u(`column.progressEmpty`):u(`column.progress`,{percent:Zt(a)})}),(0,i.jsx)(`button`,{type:`button`,className:`dsh-auto-todo-iconBtn dsh-auto-todo-iconDanger`,"aria-label":u(`header.clear`),onClick:()=>{se(!0)},children:(0,i.jsx)(Tn,{})})]}):(0,i.jsxs)(`button`,{type:`button`,className:`dsh-auto-todo-inboxToggle`,"aria-controls":ue,"aria-expanded":ce,onClick:()=>{le(e=>!e)},children:[(0,i.jsx)(`span`,{children:u(`column.optional`)}),(0,i.jsx)(o.IconChevronDownOutlineRegular,{size:16,"aria-hidden":`true`})]})}),(0,i.jsx)(`div`,{className:`dsh-auto-todo-columnContent`,id:e===`optional`?ue:void 0,hidden:e===`optional`&&!ce,children:(e===`must`||ce)&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(zt,{label:u(e===`must`?`add.must`:`add.optional`),value:x[e],onChange:t=>{S(n=>({...n,[e]:t}))},onSubmit:t=>{We(e,t)}}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-list`,"data-column-body":!0,"data-column":e,style:{maxHeight:m.listHeight},children:[r!==null&&(0,i.jsx)(`p`,{className:`dsh-auto-todo-empty`,children:u(r===`empty`?`empty.column`:`empty.filtered`)}),t.map((t,r)=>{let a=V?.kind===`insert`&&V.column===e&&V.index===r?(0,i.jsx)(`div`,{className:`dsh-auto-todo-insert`},`line-${e}-${r}`):null;return t.kind===`task`?[a,(0,i.jsx)(Ht,{task:t.task,tags:m.tags,date:m.viewedDate,t:u,execution:c,workspaceLabel:t.task.workspaceId?f.get(t.task.workspaceId)??u(`edit.missingWorkspace`):u(`edit.defaultWorkspace`),activity:A[t.task.id],copied:ge===t.task.id,collapsed:Te?.id===t.task.id&&(V?.kind===`pair`||V?.kind===`join`),paired:V?.kind===`pair`&&V.taskId===t.task.id?m.tasks.find(e=>e.id===Te?.id)?.title:void 0,onPointerDown:e=>{Ke(e,{kind:`task`,id:t.task.id})},onMenu:e=>{qe(e,{kind:`task`,id:t.task.id})},selected:Y===t.task.id,onOpen:()=>{Ue(t.task.id)},onToggle:()=>{n.setCompleted(t.task.id,m.viewedDate,!G(t.task,m.viewedDate))},onCopy:()=>{Je(t.task)}},t.task.id)]:[a,(0,i.jsx)(xn,{groupId:t.group.id,title:t.group.title,tasks:t.tasks,column:e,renaming:be===t.group.id,draft:Se,t:u,board:m,activityState:A,copied:ge,dragging:Te,preview:V,execution:c,workspaceLabels:f,onRenameDraft:we,onStartRename:()=>{xe(t.group.id),we(t.group.title)},onCommitRename:()=>{n.renameGroup(t.group.id,Se),xe(null)},onCancelRename:()=>{xe(null)},onPointerDown:Ke,onMenu:qe,onOpen:Ue,selectedId:Y,onToggle:e=>{let r=t.tasks.find(t=>t.id===e);r!==void 0&&n.setCompleted(e,m.viewedDate,!G(r,m.viewedDate))},onCopy:e=>{let t=m.tasks.find(t=>t.id===e);t!==void 0&&Je(t)}},t.group.id)]}),V?.kind===`insert`&&V.column===e&&V.index===t.length&&(0,i.jsx)(`div`,{className:`dsh-auto-todo-insert`})]})]})})]},e)}),(0,i.jsx)(`div`,{className:`dsh-auto-todo-resize`,"data-resize":!0,role:`separator`,"aria-orientation":`horizontal`,"aria-label":u(`nav.tasks`),onPointerDown:e=>{let t=e.clientY,r=m.listHeight,i=e=>{n.setListHeight(r+e.clientY-t,window.innerHeight||800)},a=()=>{window.removeEventListener(`pointermove`,i),window.removeEventListener(`pointerup`,a)};window.addEventListener(`pointermove`,i),window.addEventListener(`pointerup`,a)}})]}),(0,i.jsx)(`div`,{className:`dsh-auto-todo-tags`,children:_t(m,m.viewedDate).map(e=>{let t=Lt(e.color);return(0,i.jsxs)(`span`,{className:`dsh-auto-todo-tag ${t.className} ${y.includes(e.id)?`dsh-auto-todo-tagOn`:``} ${e.pinned?`dsh-auto-todo-tagPinned`:``}`,style:t.style,title:e.description||void 0,onClick:()=>{window.clearTimeout(ze.current),ze.current=window.setTimeout(()=>{b(t=>t.includes(e.id)?t.filter(t=>t!==e.id):[...t,e.id])},220)},onDoubleClick:()=>{window.clearTimeout(ze.current),he({id:e.id,name:e.name,description:e.description,color:e.color})},children:[e.name,(0,i.jsx)(`button`,{type:`button`,className:e.pinned?`dsh-auto-todo-pin dsh-auto-todo-pinOn`:`dsh-auto-todo-pin`,"data-no-drag":!0,"aria-label":e.pinned?u(`pin.unpin`):u(`pin.pin`),"aria-pressed":e.pinned,onClick:t=>{t.stopPropagation(),n.togglePin(e.id)},children:(0,i.jsx)(En,{filled:e.pinned})})]},e.id)})})]}),h===`stats`&&Z!==null&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`section`,{className:`dsh-auto-todo-card`,children:[(0,i.jsx)(`h2`,{children:u(`activity.title`)}),(0,i.jsx)(`div`,{className:`dsh-auto-todo-activity`,children:[[`activity.active`,Z.activity.activeDays],[`activity.current`,Z.activity.current],[`activity.longest`,Z.activity.longest]].map(([e,t])=>(0,i.jsxs)(`p`,{children:[(0,i.jsx)(`strong`,{children:t}),(0,i.jsx)(`span`,{children:u(`activity.unit`)}),(0,i.jsx)(`small`,{children:u(e)})]},e))}),(0,i.jsxs)(`div`,{ref:Re,className:`dsh-auto-todo-heat`,style:{"--heat-gap":`${it}px`,"--heat-size":`${at}px`},children:[(0,i.jsx)(`div`,{className:`dsh-auto-todo-heatWeekdays`,children:gn.map(e=>(0,i.jsx)(`span`,{children:u(e)},e))}),(0,i.jsx)(`div`,{className:`dsh-auto-todo-heatGrid`,children:st.map(e=>(0,i.jsxs)(`div`,{className:`dsh-auto-todo-heatWeek`,children:[e.days.map(e=>{let t=et(e);return(0,i.jsx)(`div`,{role:`gridcell`,tabIndex:0,"data-band":e.band,"data-heat-cell":!0,"data-col":e.date,className:`dsh-auto-todo-cell`,"aria-label":`${t.date} ${t.detail}`,onMouseEnter:t=>{tt(e,t.currentTarget)},onMouseLeave:()=>{W(null)},onClick:t=>{tt(e,t.currentTarget)},onFocus:t=>{tt(e,t.currentTarget)},onBlur:()=>{W(null)}},e.date)}),(0,i.jsx)(`span`,{className:`dsh-auto-todo-month`,children:e.month===null?``:u(`heatmap.month`,{month:e.month})})]},e.days[0]?.date))})]}),(0,i.jsx)(`div`,{className:`dsh-auto-todo-legend`,children:[`none`,`zero`,`low`,`mid`,`high`].map(e=>(0,i.jsxs)(`span`,{children:[(0,i.jsx)(`i`,{"data-band":e}),u(`heatmap.legend.${e}`)]},e))}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-heatNav`,children:[(0,i.jsx)(`button`,{type:`button`,className:`dsh-auto-todo-heatBtn`,"aria-label":u(`heatmap.earlier`),disabled:ct,onClick:()=>{W(null),Ne(cn(B(rt,-7*ot),q,nt))},children:(0,i.jsx)(Cn,{dir:`left`})}),(0,i.jsx)(`button`,{type:`button`,className:`dsh-auto-todo-heatBtn`,"aria-label":u(`heatmap.later`),disabled:lt,onClick:()=>{W(null),Ne(cn(B(rt,7*ot),q,nt))},children:(0,i.jsx)(Cn,{dir:`right`})})]})]}),(0,i.jsxs)(`section`,{className:`dsh-auto-todo-card`,children:[(0,i.jsx)(`h2`,{children:u(`insights.title`)}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-insights`,children:[(0,i.jsx)(Sn,{number:Z.recent.rate===null?u(`dash`):u(`insight.rate.percent`,{percent:Zt(Z.recent.rate)}),module:u(`insight.rate.module`),caption:Z.recent.rate===null?``:u(`insight.rate.caption`),body:Z.recent.total===0?u(`insight.rate.none`):u(`insight.rate.body`,{done:Z.recent.done,previous:Z.previous.rate===null?u(`insight.rate.missing`):u(`insight.rate.percent`,{percent:Zt(Z.previous.rate)}),recent:u(`insight.rate.percent`,{percent:Zt(Z.month.rate)})})}),(0,i.jsx)(Sn,{number:String(Z.activity.current),module:u(`insight.streak.module`),caption:u(`insight.streak.caption`),body:`${u(`insight.streak.body`,{active:Z.activity.activeDays,current:Z.activity.current,longest:Z.activity.longest})}${Z.activity.weakest===null?``:u(`insight.streak.weakest`,{weekday:u(hn[Z.activity.weakest]??`weekday.0`)})}`}),(0,i.jsx)(Sn,{number:Z.tags.completed===null?u(`dash`):String(Z.tags.completed),module:u(`insight.tags.module`),caption:Z.tags.completed===null?``:u(`insight.tags.caption`),body:Z.tags.completed===null?u(`insight.tags.none`):`${u(`insight.tags.body`,{count:Z.tags.completed})}${Z.tags.stalled.length===0?``:u(`insight.tags.stalled`,{names:Z.tags.stalled.join(`、`)})}`})]})]}),U!==null&&(0,i.jsxs)(`div`,{className:`dsh-auto-todo-tip`,style:{left:U.x,top:U.y},role:`tooltip`,children:[(0,i.jsx)(`strong`,{children:U.date}),(0,i.jsx)(`span`,{children:U.detail})]})]}),h===`settings`&&(0,i.jsxs)(`div`,{className:`dsh-auto-todo-settings`,children:[(0,i.jsxs)(`nav`,{className:`dsh-auto-todo-settingsNav`,"aria-label":u(`nav.settings`),children:[(0,i.jsx)(o.Button,{icon:(0,i.jsx)(o.IconDatabaseOutlineRegular,{}),className:`dsh-auto-todo-settingsTab`,"aria-current":F===`model`?`page`:void 0,onClick:()=>{de(`model`)},children:u(`settings.model`)}),(0,i.jsx)(o.Button,{icon:(0,i.jsxs)(`svg`,{"aria-hidden":`true`,width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,i.jsx)(`path`,{d:`M12 5.5a3 3 0 0 0-5.8-1A4 4 0 0 0 3.5 11a4 4 0 0 0 1.8 6.5 3.5 3.5 0 0 0 6.7 1.1 3.5 3.5 0 0 0 6.7-1.1 4 4 0 0 0 1.8-6.5 4 4 0 0 0-2.7-6.5 3 3 0 0 0-5.8 1v13.1Z`}),(0,i.jsx)(`path`,{d:`M6.2 4.5a3 3 0 0 0 1.3 3M17.8 4.5a3 3 0 0 1-1.3 3M3.5 11a3.5 3.5 0 0 1 3.5 0m13.5 0a3.5 3.5 0 0 0-3.5 0M5.3 17.5a3.5 3.5 0 0 1 2.7-3m10.7 3a3.5 3.5 0 0 0-2.7-3`})]}),className:`dsh-auto-todo-settingsTab`,"aria-current":F===`memory`?`page`:void 0,onClick:()=>{pe(!0),de(`memory`)},children:u(`memory.title`)}),(0,i.jsx)(o.Button,{icon:(0,i.jsx)(o.IconChecklistOutlineRegular,{}),className:`dsh-auto-todo-settingsTab`,"aria-current":F===`tags`?`page`:void 0,onClick:()=>{de(`tags`)},children:u(`tags.settings`)})]}),(0,i.jsx)(`div`,{hidden:F!==`model`,children:(0,i.jsx)(un,{model:r,t:u})}),fe&&(0,i.jsx)(`div`,{hidden:F!==`memory`,children:(0,i.jsx)(dn,{model:r,t:u})}),F===`tags`&&(0,i.jsxs)(`section`,{className:`dsh-auto-todo-settingsContent`,children:[(0,i.jsxs)(`div`,{className:`dsh-auto-todo-sectionHeader`,children:[(0,i.jsx)(`h2`,{children:u(`tags.settings`)}),(0,i.jsx)(o.Button,{variant:`outline`,size:`sm`,onClick:()=>{he({name:``,description:``,color:`blue`})},children:u(`tags.add`)})]}),m.tags.length===0?(0,i.jsx)(`p`,{children:u(`tags.empty`)}):(0,i.jsx)(`ul`,{className:`dsh-auto-todo-settingsList`,children:m.tags.map(e=>{let t=Lt(e.color);return(0,i.jsx)(`li`,{className:`dsh-auto-todo-settingsCard`,children:(0,i.jsxs)(`div`,{className:`dsh-auto-todo-sectionHeader`,children:[(0,i.jsxs)(`div`,{className:`dsh-auto-todo-tagDetails`,children:[(0,i.jsxs)(`h3`,{children:[(0,i.jsx)(`i`,{"aria-hidden":`true`,className:`dsh-auto-todo-dot ${t.className}`,style:t.style}),e.name]}),e.description&&(0,i.jsx)(`p`,{children:e.description})]}),(0,i.jsx)(o.Button,{variant:`outline`,size:`sm`,onClick:()=>{he(e)},children:u(`menu.edit`)})]})},e.id)})})]})]}),Y!==void 0&&J!==void 0&&(0,i.jsxs)(`section`,{ref:D,role:`dialog`,"aria-labelledby":T,className:`dsh-auto-todo-taskDrawer`,onKeyDown:e=>{e.key!==`Escape`||e.defaultPrevented||e.nativeEvent.isComposing||(e.stopPropagation(),He())},children:[(0,i.jsxs)(`header`,{className:`dsh-auto-todo-drawerHead`,children:[(0,i.jsx)(yn,{task:J,date:m.viewedDate,execution:c,t:u,id:T,headingRef:E,onRename:e=>{n.updateTask(J.id,{title:e})}}),(0,i.jsx)(o.Button,{type:`button`,variant:`ghost`,"aria-label":u(`edit.close`),onClick:He,children:(0,i.jsx)(Wt,{children:(0,i.jsx)(`path`,{d:`m6 6 12 12M18 6 6 18`})})})]}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-taskContent`,children:[(0,i.jsxs)(`div`,{className:`dsh-auto-todo-dialogFields`,children:[(0,i.jsxs)(`label`,{className:`dsh-auto-todo-fieldLabel`,children:[u(`edit.start`),(0,i.jsx)(o.Input,{type:`date`,value:J.start,onChange:e=>{n.updateTask(J.id,{start:e.target.value})}})]}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-dueField`,children:[(0,i.jsxs)(`label`,{className:`dsh-auto-todo-fieldLabel`,children:[u(`edit.due`),(0,i.jsx)(o.Input,{type:`date`,value:J.due??``,onChange:e=>{n.updateTask(J.id,{due:e.target.value||null})}})]}),J.due!==null&&(0,i.jsx)(o.Button,{size:`sm`,className:`dsh-auto-todo-clearDue`,onClick:()=>{n.updateTask(J.id,{due:null})},children:u(`edit.clearDue`)})]}),(0,i.jsxs)(`label`,{className:`dsh-auto-todo-fieldLabel`,children:[u(`edit.time`),(0,i.jsx)(o.Input,{type:`time`,value:J.time??``,onChange:e=>{n.updateTask(J.id,{time:e.target.value})}})]}),(0,i.jsxs)(`label`,{className:`dsh-auto-todo-fieldLabel`,children:[u(`edit.recurrence`),(0,i.jsxs)(`select`,{className:`dsh-auto-todo-field`,value:J.recurrence,onChange:e=>{let t=e.target.value;(t===`none`||t===`daily`||t===`weekday`)&&n.updateTask(J.id,{recurrence:t})},children:[(0,i.jsx)(`option`,{value:`none`,children:u(`edit.recurrenceNone`)}),(0,i.jsx)(`option`,{value:`daily`,children:u(`edit.recurrenceDaily`)}),(0,i.jsx)(`option`,{value:`weekday`,children:u(`edit.recurrenceWeekday`)})]})]}),(0,i.jsxs)(`label`,{className:`dsh-auto-todo-fieldLabel`,children:[u(`run.workspace`),(0,i.jsxs)(`select`,{className:`dsh-auto-todo-field`,value:J.workspaceId??``,onChange:e=>{n.updateTask(J.id,{workspaceId:e.target.value||null})},children:[(0,i.jsx)(`option`,{value:``,children:u(`edit.defaultWorkspace`)}),J.workspaceId&&!d?.some(e=>e.workspaceId===J.workspaceId)&&(0,i.jsx)(`option`,{value:J.workspaceId,disabled:!0,children:u(`edit.missingWorkspace`)}),d?.map(e=>(0,i.jsxs)(`option`,{value:e.workspaceId,title:e.path,children:[e.title===`default-workspace`?u(`edit.defaultWorkspace`):e.title||e.path,d.some(t=>t.workspaceId!==e.workspaceId&&t.title===e.title)?` — `+e.path:``]},e.workspaceId))]})]}),(0,i.jsxs)(`label`,{className:`dsh-auto-todo-fieldLabel`,children:[u(`edit.priority`),(0,i.jsx)(`select`,{className:`dsh-auto-todo-field`,value:Fe(J),onChange:e=>{let t=Ce.find(t=>t===e.target.value);t!==void 0&&n.updateTask(J.id,{priority:t})},children:Ce.map(e=>(0,i.jsx)(`option`,{value:e,children:e},e))})]})]}),(0,i.jsxs)(`section`,{className:`dsh-auto-todo-editorTags`,"aria-label":u(`tags.settings`),children:[(0,i.jsx)(`h3`,{className:`dsh-auto-todo-editorTagsHeading`,children:u(`tags.settings`)}),(0,i.jsxs)(`div`,{className:`dsh-auto-todo-editorTagList`,children:[m.tags.length===0&&(0,i.jsx)(`p`,{children:u(`edit.tagsEmpty`)}),m.tags.map(e=>{let t=Lt(e.color),r=J.tagIds.includes(e.id);return(0,i.jsx)(`button`,{type:`button`,className:`dsh-auto-todo-tag ${t.className}`,style:t.style,"aria-pressed":r,onClick:()=>{n.toggleTaskTag(J.id,e.id)},children:e.name},e.id)})]})]}),(0,i.jsxs)(`section`,{className:`dsh-auto-todo-dialogSection dsh-auto-todo-taskSection`,children:[(0,i.jsx)(`h3`,{children:u(`edit.notes`)}),J.notes.length===0&&(0,i.jsx)(`p`,{children:u(`edit.notesEmpty`)}),J.notes.map(e=>{let t=e.text.split(`
`).length>3||e.text.length>140,r=ve[e.id]===!0;return(0,i.jsxs)(`article`,{className:r?`dsh-auto-todo-noteOpen`:`dsh-auto-todo-note`,children:[I?.noteId===e.id?(0,i.jsx)(`textarea`,{className:`dsh-auto-todo-field`,"aria-label":u(`edit.notes`),value:I.draft,onChange:e=>{L({...I,draft:e.target.value})},onKeyDown:t=>{t.key===`Escape`&&I!==null?(t.preventDefault(),L(null)):Rt(t,()=>{n.updateNote(J.id,e.id,I.draft),L(null)})}}):(0,i.jsx)(`button`,{type:`button`,className:`dsh-auto-todo-noteText`,onClick:()=>{L({taskId:J.id,noteId:e.id,draft:e.text})},children:e.text}),t&&(0,i.jsx)(o.Button,{size:`sm`,onClick:()=>{ye(t=>({...t,[e.id]:!r}))},children:u(r?`note.collapse`:`note.expand`)}),(0,i.jsx)(o.Button,{size:`sm`,className:`dsh-auto-todo-danger`,onClick:()=>{n.deleteNote(J.id,e.id)},children:u(`note.delete`)})]},e.id)}),(0,i.jsx)(`textarea`,{className:`dsh-auto-todo-field`,"aria-label":u(`note.placeholder`),placeholder:u(`note.placeholder`),value:I?.noteId===null?I.draft:``,onChange:e=>{L({taskId:J.id,noteId:null,draft:e.target.value})},onKeyDown:e=>{e.key===`Escape`&&I!==null?(e.preventDefault(),L(null)):Rt(e,()=>{I?.noteId===null&&(n.addNote(J.id,I.draft),L(null))})}})]})]}),(0,i.jsxs)(`footer`,{className:`dsh-auto-todo-drawerFoot`,children:[(0,i.jsx)(o.Button,{className:`dsh-auto-todo-danger`,onClick:()=>{n.deleteTask(J.id),He()},children:u(`edit.delete`)}),(0,i.jsx)(o.Button,{variant:`primary`,onClick:He,children:u(`edit.close`)})]})]},J.id)]})]}),ee&&(0,i.jsxs)(o.Modal,{open:!0,title:u(`sync.title`),closeLabel:u(`edit.close`),description:u(`sync.body`),onClose:()=>{j(!1)},className:`dsh-auto-todo-syncDialog`,contentClassName:`dsh-auto-todo-syncContent`,onKeyDownCapture:e=>{e.key!==`Escape`||!N||e.nativeEvent.isComposing||(e.preventDefault(),$e())},footer:(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(o.Button,{variant:`outline`,onClick:()=>{j(!1)},children:u(`edit.cancel`)}),(0,i.jsx)(o.Button,{variant:`primary`,disabled:X===void 0,onClick:()=>{X!==void 0&&(n.syncDay(X.date,m.viewedDate),j(!1))},children:u(`sync.confirm`)})]}),children:[(0,i.jsxs)(`div`,{className:`dsh-auto-todo-fieldLabel`,children:[(0,i.jsx)(`span`,{id:P,children:u(`sync.source`)}),(0,i.jsxs)(o.Button,{ref:ae,variant:`outline`,className:`dsh-auto-todo-syncRow`,"aria-labelledby":`${P} ${ie}`,"aria-controls":re,"aria-expanded":N&&X!==void 0,disabled:X===void 0,onClick:()=>{ne(e=>!e)},children:[(0,i.jsx)(`span`,{id:ie,children:X===void 0?u(`sync.noSource`):_n(X.date,u)}),(0,i.jsx)(o.IconChevronDownOutlineRegular,{size:14})]}),(0,i.jsx)(`div`,{id:re,hidden:!N||X===void 0,children:N&&(0,i.jsx)(`ul`,{className:`dsh-auto-todo-settingsList`,children:Qe.map(e=>(0,i.jsx)(`li`,{children:(0,i.jsxs)(o.Button,{variant:`outline`,className:`dsh-auto-todo-syncRow`,"aria-pressed":X?.date===e.date,onClick:()=>{te(e.date),$e()},children:[(0,i.jsx)(`span`,{children:_n(e.date,u)}),(0,i.jsx)(`span`,{children:u(`sync.count`,{count:e.count})})]})},e.date))})})]}),X!==void 0&&(0,i.jsx)(`p`,{className:`dsh-auto-todo-muted`,role:`status`,children:u(`sync.preview`,{source:_n(X.date,u),target:_n(m.viewedDate,u)})})]}),oe&&(0,i.jsx)(o.Modal,{open:!0,title:u(`header.clear`),closeLabel:u(`edit.close`),description:u(`clear.prompt`),onClose:()=>{se(!1)},footer:(0,i.jsx)(`button`,{type:`button`,className:`dsh-auto-todo-danger`,onClick:()=>{n.clearDay(m.viewedDate),se(!1)},children:u(`clear.confirm`)})}),me!==null&&(0,i.jsx)(fn,{initial:me,board:m,t:u,actions:n,model:r,onClose:()=>{he(null)},onDelete:e=>{b(t=>t.filter(t=>t!==e))}}),O!==null&&(0,i.jsx)(o.Menu,{open:!0,portal:!0,contextual:!0,anchor:null,anchorPoint:{x:O.x,y:O.y},submenuBackLabel:u(`edit.close`),onClose:()=>{k(null)},items:O.subject.kind===`group`?[{id:`dissolve`,label:u(`menu.dissolve`)}]:[{id:`edit`,label:u(`menu.edit`)},...c!==void 0&&Xe!==void 0?[{id:`open-session`,label:u(`run.open`)}]:[],{id:`classify`,label:u(`menu.classify`),disabled:Ye===void 0||Ze}],onSelect:e=>{let t=O.subject;k(null),t.kind===`group`?n.dissolveGroup(t.id):e===`edit`?Ue(t.id):e===`open-session`&&Xe!==void 0?c?.open(Xe):e===`classify`&&Ye!==void 0&&s.classifyTask(Ye.id)}})]})}function yn({task:e,date:t,execution:n,t:r,id:o,headingRef:s,onRename:c}){let[l,u]=(0,a.useState)(null),d=(0,a.useRef)(!1),f=Le(e,t),p=Mt(f,n);return(0,i.jsxs)(`div`,{className:`dsh-auto-todo-drawerHeading`,children:[(0,i.jsx)(`h2`,{id:o,ref:s,tabIndex:-1,"aria-label":e.title,children:(0,i.jsxs)(`span`,{className:`dsh-auto-todo-drawerTitleFrame`,children:[(0,i.jsxs)(`span`,{className:`dsh-auto-todo-drawerTitle`,"aria-hidden":`true`,children:[l??e.title,`​`]}),(0,i.jsx)(`textarea`,{className:`dsh-auto-todo-drawerTitle`,"aria-label":r(`edit.name`),rows:1,readOnly:l===null,value:l??e.title,onFocus:()=>{d.current=!1,u(e.title)},onChange:e=>{u(e.target.value)},onBlur:t=>{let n=t.currentTarget.value.trim();!d.current&&n&&n!==e.title&&c(n),u(null)},onKeyDown:e=>{e.nativeEvent.isComposing||e.key!==`Enter`&&e.key!==`Escape`||(e.preventDefault(),e.stopPropagation(),d.current=e.key===`Escape`,e.currentTarget.blur(),s.current?.focus())}})]})}),(0,i.jsx)(Vt,{status:p,launchFailed:f?.status===`failed`,t:r,showLabel:!0})]})}function bn({rate:e,label:t}){let n=2*Math.PI*6,r=e===null?n:n*(1-e);return(0,i.jsxs)(`svg`,{className:`dsh-auto-todo-ring`,viewBox:`0 0 16 16`,role:`img`,"aria-label":t,style:{"--offset":String(r),"--length":String(n)},children:[(0,i.jsx)(`circle`,{cx:`8`,cy:`8`,r:`6`,className:`dsh-auto-todo-ringTrack`}),(0,i.jsx)(`circle`,{cx:`8`,cy:`8`,r:`6`,className:`dsh-auto-todo-ringValue`})]})}function xn(e){let t=e.preview?.kind===`join`&&e.preview.groupId===e.groupId;return(0,i.jsxs)(`div`,{className:`dsh-auto-todo-group`,"data-row":!0,"data-kind":`group`,"data-id":e.groupId,"data-column":e.column,onPointerDown:t=>{e.onPointerDown(t,{kind:`group`,id:e.groupId})},onContextMenu:t=>{e.onMenu(t,{kind:`group`,id:e.groupId})},children:[e.renaming?(0,i.jsx)(`input`,{"data-no-drag":!0,value:e.draft,"aria-label":e.t(`group.untitled`),onChange:t=>{e.onRenameDraft(t.target.value)},onBlur:e.onCommitRename,onKeyDown:t=>{t.key===`Escape`?e.onCancelRename():Rt(t,e.onCommitRename)}}):(0,i.jsx)(`strong`,{onDoubleClick:e.onStartRename,children:e.title.trim()===``?e.t(`group.untitled`):e.title}),e.tasks.map(t=>(0,i.jsx)(Ht,{task:t,tags:e.board.tags,date:e.board.viewedDate,t:e.t,child:!0,selected:e.selectedId===t.id,activity:e.activityState[t.id],copied:e.copied===t.id,execution:e.execution,workspaceLabel:t.workspaceId?e.workspaceLabels.get(t.workspaceId)??e.t(`edit.missingWorkspace`):e.t(`edit.defaultWorkspace`),collapsed:e.dragging?.id===t.id&&(e.preview?.kind===`pair`||e.preview?.kind===`join`),paired:void 0,onPointerDown:n=>{n.stopPropagation(),e.onPointerDown(n,{kind:`task`,id:t.id})},onMenu:n=>{n.stopPropagation(),e.onMenu(n,{kind:`task`,id:t.id})},onOpen:()=>{e.onOpen(t.id)},onToggle:()=>{e.onToggle(t.id)},onCopy:()=>{e.onCopy(t.id)}},t.id)),t&&(0,i.jsx)(`div`,{className:`dsh-auto-todo-pairBox`})]})}function Sn({number:e,module:t,caption:n,body:r}){return(0,i.jsxs)(`article`,{className:`dsh-auto-todo-insight`,children:[(0,i.jsx)(`strong`,{children:e}),(0,i.jsx)(`p`,{className:`dsh-auto-todo-caption`,children:n===``?t:`${t} · ${n}`}),(0,i.jsx)(`p`,{children:r})]})}function Cn({dir:e}){return(0,i.jsx)(Wt,{children:e===`left`?(0,i.jsx)(`path`,{d:`M15 6 9 12l6 6`}):(0,i.jsx)(`path`,{d:`M9 6l6 6-6 6`})})}function wn(){return(0,i.jsxs)(Wt,{children:[(0,i.jsx)(`path`,{d:`M20 12a8 8 0 0 0-14.2-5`}),(0,i.jsx)(`path`,{d:`M4 4v5h5`}),(0,i.jsx)(`path`,{d:`M4 12a8 8 0 0 0 14.2 5`}),(0,i.jsx)(`path`,{d:`M20 20v-5h-5`})]})}function Tn(){return(0,i.jsxs)(Wt,{children:[(0,i.jsx)(`path`,{d:`M5 7h14`}),(0,i.jsx)(`path`,{d:`M9 7V5h6v2`}),(0,i.jsx)(`path`,{d:`M8 7l1 12h6l1-12`})]})}function En({filled:e}){return(0,i.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`12`,height:`12`,"aria-hidden":`true`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,i.jsx)(`path`,{d:`M8 4h8l-1 6 3 3H6l3-3z`,fill:e?`currentColor`:`none`}),(0,i.jsx)(`path`,{d:`M12 13v7`})]})}let Dn=2e3;function On(e,t){return e.seq+=1,`${t}-${e.seq}`}function Q(e,t){return e.trim().slice(0,t)}function kn(e){return Number.isFinite(e)?e:0}function An(){return{version:1,seq:0,name:`Bot`,okrs:[],approvals:[]}}function jn(e){let t=new Date(e);return`${t.getFullYear()} Q${Math.floor(t.getMonth()/3)+1}`}function Mn(e){return e.target<=0?+(e.current>0):Math.min(1,Math.max(0,e.current/e.target))}function Nn(e){return e.keyResults.length===0?0:e.keyResults.reduce((e,t)=>e+Mn(t),0)/e.keyResults.length}function Pn(e){return e.approvals.filter(e=>e.status===`pending`)}function Fn(e){return e.approvals.filter(e=>e.status!==`pending`).toSorted((e,t)=>(t.decidedAt??t.createdAt)-(e.decidedAt??e.createdAt))}function In(e){if(typeof e!=`object`||!e)return!1;let t=e;return t.version===1&&typeof t.seq==`number`&&typeof t.name==`string`&&Array.isArray(t.okrs)&&Array.isArray(t.approvals)}function Ln(e,t){let n=Q(t,80);n&&(e.name=n)}function Rn(e,t,n,r){let i=Q(n,500),a=Q(t,40);if(!i||!a)return null;let o=On(e,`okr`);return e.okrs.unshift({id:o,period:a,objective:i,keyResults:[],createdAt:r}),o}function zn(e,t,n){let r=e.okrs.find(e=>e.id===t);if(r!==void 0){if(n.period!==void 0){let e=Q(n.period,40);e&&(r.period=e)}if(n.objective!==void 0){let e=Q(n.objective,500);e&&(r.objective=e)}}}function Bn(e,t){e.okrs=e.okrs.filter(e=>e.id!==t)}function Vn(e,t,n,r,i){let a=e.okrs.find(e=>e.id===t),o=Q(n,500);if(a===void 0||!o)return null;let s=On(e,`kr`);return a.keyResults.push({id:s,title:o,current:0,target:Math.max(0,kn(r)),unit:Q(i,24)}),s}function Hn(e,t,n,r){let i=e.okrs.find(e=>e.id===t)?.keyResults.find(e=>e.id===n);if(i!==void 0){if(r.title!==void 0){let e=Q(r.title,500);e&&(i.title=e)}r.current!==void 0&&(i.current=kn(r.current)),r.target!==void 0&&(i.target=Math.max(0,kn(r.target))),r.unit!==void 0&&(i.unit=Q(r.unit,24))}}function Un(e,t,n){let r=e.okrs.find(e=>e.id===t);r!==void 0&&(r.keyResults=r.keyResults.filter(e=>e.id!==n))}function Wn(e,t,n){let r=Q(t.title,500);if(!r||t.taskId&&e.approvals.some(e=>e.status===`pending`&&e.taskId===t.taskId&&e.date===t.date&&e.kind===t.kind))return null;let i=On(e,`appr`),a={id:i,title:r,summary:Q(t.summary,Dn),kind:t.kind,status:`pending`,createdAt:n};return t.taskId&&(a.taskId=t.taskId),t.date&&(a.date=t.date),e.approvals.unshift(a),i}function Gn(e,t,n,r,i){let a=e.approvals.find(e=>e.id===t);if(a===void 0||a.status!==`pending`)return;a.status=n,a.decidedAt=i;let o=Q(r,Dn);o&&(a.decisionNote=o)}function Kn(e,t){e.approvals=e.approvals.filter(e=>e.id!==t)}let qn={setBotName:Ln,addOkr:Rn,updateOkr:zn,deleteOkr:Bn,addKeyResult:Vn,updateKeyResult:Hn,deleteKeyResult:Un,addApproval:Wn,decideApproval:Gn,deleteApproval:Kn};function Jn(e){return Math.round(e*100)}function Yn(e,t){let n=n=>ht(e,n,t,[]).flatMap(e=>e.kind===`task`?[e.task]:e.tasks);return{must:n(`must`),inbox:n(`optional`)}}function Xn(e){return e.progress?.at(-1)?.text}function Zn({useBot:e,useBoard:t,botActions:n,boardActions:r,execution:s,now:c,t:l}){let u=e(e=>e),d=t(e=>e),f=z(d)?d:null,[p,m]=(0,a.useState)(`okr`),h=R(c()),g=Pn(u);return(0,i.jsx)(`div`,{className:`dsh-auto-todo-page dsh-bot-page`,children:(0,i.jsxs)(`div`,{className:`dsh-auto-todo-main`,children:[(0,i.jsxs)(`header`,{className:`dsh-auto-todo-header`,children:[(0,i.jsxs)(`div`,{className:`dsh-bot-identity`,children:[(0,i.jsx)(`h1`,{children:u.name}),(0,i.jsxs)(`label`,{className:`dsh-bot-nameField`,children:[(0,i.jsx)(`span`,{children:l(`bot.name`)}),(0,i.jsx)(o.Input,{value:u.name,"aria-label":l(`bot.name`),onChange:e=>{n.setBotName(e.target.value)}})]})]}),(0,i.jsx)(`nav`,{className:`dsh-auto-todo-switcher`,"aria-label":l(`bot.panel`),children:[`okr`,`tasks`,`approvals`].map(e=>(0,i.jsx)(o.Button,{type:`button`,size:`sm`,variant:`ghost`,className:`dsh-auto-todo-switchBtn`,"aria-current":p===e?`page`:void 0,onClick:()=>{m(e)},children:e===`approvals`&&g.length>0?l(`bot.nav.approvalsCount`,{count:g.length}):l(`bot.nav.${e}`)},e))})]}),p===`okr`&&(0,i.jsx)(Qn,{bot:u,actions:n,now:c,t:l}),p===`tasks`&&(0,i.jsx)(tr,{board:f,date:h,actions:r,execution:s,t:l}),p===`approvals`&&(0,i.jsx)(ir,{bot:u,board:f,date:h,actions:n,execution:s,now:c,t:l})]})})}function Qn({bot:e,actions:t,now:n,t:r}){let[s,c]=(0,a.useState)(()=>jn(n())),[l,u]=(0,a.useState)(``);function d(){l.trim()&&(t.addOkr(s,l,n()),u(``))}return(0,i.jsxs)(`section`,{className:`dsh-bot-section`,"aria-label":r(`bot.nav.okr`),children:[(0,i.jsxs)(`form`,{className:`dsh-bot-composer`,onSubmit:e=>{e.preventDefault(),d()},children:[(0,i.jsxs)(`label`,{children:[r(`bot.okr.period`),(0,i.jsx)(o.Input,{value:s,onChange:e=>{c(e.target.value)}})]}),(0,i.jsxs)(`label`,{className:`dsh-bot-grow`,children:[r(`bot.okr.objective`),(0,i.jsx)(o.Input,{value:l,placeholder:r(`bot.okr.objectivePlaceholder`),onChange:e=>{u(e.target.value)}})]}),(0,i.jsx)(o.Button,{type:`submit`,variant:`primary`,disabled:!l.trim(),children:r(`bot.okr.add`)})]}),e.okrs.length===0&&(0,i.jsx)(`p`,{className:`dsh-auto-todo-empty`,children:r(`bot.okr.empty`)}),(0,i.jsx)(`ul`,{className:`dsh-bot-list`,children:e.okrs.map(e=>(0,i.jsx)($n,{okr:e,actions:t,t:r},e.id))})]})}function $n({okr:e,actions:t,t:n}){let[r,s]=(0,a.useState)(``),[c,l]=(0,a.useState)(`100`),[u,d]=(0,a.useState)(`%`),f=Nn(e);function p(){r.trim()&&(t.addKeyResult(e.id,r,Number(c),u),s(``))}return(0,i.jsxs)(`li`,{className:`dsh-auto-todo-card dsh-bot-card`,children:[(0,i.jsxs)(`div`,{className:`dsh-bot-cardHead`,children:[(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`p`,{className:`dsh-bot-period`,children:e.period}),(0,i.jsx)(`h2`,{children:e.objective})]}),(0,i.jsxs)(`div`,{className:`dsh-bot-cardMeta`,children:[(0,i.jsx)(`strong`,{children:n(`bot.okr.progress`,{percent:Jn(f)})}),(0,i.jsx)(o.Button,{size:`sm`,variant:`ghost`,onClick:()=>{t.deleteOkr(e.id)},children:n(`bot.okr.delete`)})]})]}),(0,i.jsx)(`div`,{className:`dsh-bot-meter`,role:`meter`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Jn(f),"aria-label":n(`bot.okr.progress`,{percent:Jn(f)}),children:(0,i.jsx)(`span`,{style:{width:`${Jn(f)}%`}})}),e.keyResults.length===0&&(0,i.jsx)(`p`,{className:`dsh-auto-todo-muted`,children:n(`bot.okr.krEmpty`)}),(0,i.jsx)(`ul`,{className:`dsh-bot-krList`,children:e.keyResults.map(r=>(0,i.jsx)(er,{okrId:e.id,result:r,actions:t,t:n},r.id))}),(0,i.jsxs)(`form`,{className:`dsh-bot-composer`,onSubmit:e=>{e.preventDefault(),p()},children:[(0,i.jsxs)(`label`,{className:`dsh-bot-grow`,children:[n(`bot.okr.krTitle`),(0,i.jsx)(o.Input,{value:r,onChange:e=>{s(e.target.value)}})]}),(0,i.jsxs)(`label`,{children:[n(`bot.okr.target`),(0,i.jsx)(o.Input,{type:`number`,value:c,onChange:e=>{l(e.target.value)}})]}),(0,i.jsxs)(`label`,{children:[n(`bot.okr.unit`),(0,i.jsx)(o.Input,{value:u,onChange:e=>{d(e.target.value)}})]}),(0,i.jsx)(o.Button,{type:`submit`,variant:`outline`,disabled:!r.trim(),children:n(`bot.okr.krAdd`)})]})]})}function er({okrId:e,result:t,actions:n,t:r}){let a=Mn(t);return(0,i.jsxs)(`li`,{className:`dsh-bot-kr`,children:[(0,i.jsxs)(`div`,{className:`dsh-bot-krHead`,children:[(0,i.jsx)(`span`,{children:t.title}),(0,i.jsx)(`span`,{children:r(`bot.okr.krValue`,{current:t.current,target:t.target,unit:t.unit})})]}),(0,i.jsx)(`div`,{className:`dsh-bot-meter`,role:`meter`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Jn(a),"aria-label":t.title,children:(0,i.jsx)(`span`,{style:{width:`${Jn(a)}%`}})}),(0,i.jsxs)(`div`,{className:`dsh-bot-krEdit`,children:[(0,i.jsxs)(`label`,{children:[r(`bot.okr.current`),(0,i.jsx)(o.Input,{type:`number`,value:String(t.current),onChange:r=>{n.updateKeyResult(e,t.id,{current:Number(r.target.value)})}})]}),(0,i.jsx)(o.Button,{size:`sm`,variant:`ghost`,onClick:()=>{n.deleteKeyResult(e,t.id)},children:r(`bot.okr.krDelete`)})]})]})}function tr({board:e,date:t,actions:n,execution:r,t:a}){if(e===null)return(0,i.jsx)(`p`,{className:`dsh-auto-todo-empty`,children:a(`bot.tasks.needBoard`)});let{must:o,inbox:s}=Yn(e,t),c=o.filter(e=>G(e,t)).length;return(0,i.jsxs)(`section`,{className:`dsh-bot-section`,"aria-label":a(`bot.nav.tasks`),children:[(0,i.jsx)(`p`,{className:`dsh-bot-summary`,children:a(`bot.tasks.progress`,{done:c,total:o.length})}),(0,i.jsx)(nr,{title:a(`bot.tasks.must`),tasks:o,date:t,empty:a(`bot.tasks.empty`),actions:n,execution:r,t:a}),(0,i.jsx)(nr,{title:a(`bot.tasks.inbox`),tasks:s,date:t,empty:a(`bot.tasks.inboxEmpty`),actions:n,execution:r,t:a})]})}function nr({title:e,tasks:t,date:n,empty:r,actions:a,execution:o,t:s}){return(0,i.jsxs)(`section`,{className:`dsh-auto-todo-card dsh-bot-card`,children:[(0,i.jsx)(`h2`,{children:e}),t.length===0&&(0,i.jsx)(`p`,{className:`dsh-auto-todo-empty`,children:r}),(0,i.jsx)(`ul`,{className:`dsh-bot-list`,children:t.map(e=>(0,i.jsx)(rr,{task:e,date:n,actions:a,execution:o,t:s},e.id))})]})}function rr({task:e,date:t,actions:n,execution:r,t:a}){let s=G(e,t),c=Le(e,t),l=c?.sessionId,u=Mt(c,r),d=Xn(e);return(0,i.jsxs)(`li`,{className:`dsh-bot-task`,children:[(0,i.jsx)(`button`,{type:`button`,role:`checkbox`,"aria-label":e.title,"aria-checked":s,className:`dsh-auto-todo-box`,onClick:()=>{n.setCompleted(e.id,t,!s)},children:(0,i.jsx)(`span`,{className:`dsh-auto-todo-boxMark`,"aria-hidden":`true`,children:(0,i.jsx)(`svg`,{viewBox:`0 0 16 16`,fill:`currentColor`,"aria-hidden":`true`,children:(0,i.jsx)(`path`,{d:`M1.5 8.4 3.5 6.4 6.2 9.1 12.4 2.9 14.5 5 6.2 13.3Z`})})})}),(0,i.jsxs)(`div`,{className:`dsh-bot-taskBody`,children:[(0,i.jsxs)(`div`,{className:`dsh-bot-taskHead`,children:[(0,i.jsx)(`span`,{className:s?`dsh-auto-todo-doneTitle`:void 0,children:e.title}),(0,i.jsx)(Vt,{status:u,launchFailed:c?.status===`failed`,t:a,showLabel:!0})]}),d!==void 0&&(0,i.jsx)(`p`,{className:`dsh-auto-todo-muted`,children:a(`bot.tasks.latest`,{text:d})}),e.details?.nextStep&&(0,i.jsx)(`p`,{className:`dsh-auto-todo-muted`,children:a(`bot.tasks.next`,{text:e.details.nextStep})})]}),l!==void 0&&r!==void 0&&(0,i.jsx)(o.Button,{size:`sm`,variant:`outline`,onClick:()=>{r.open(l)},children:a(`run.open`)})]})}function ir({bot:e,board:t,date:n,actions:r,execution:s,now:c,t:l}){let[u,d]=(0,a.useState)(``),[f,p]=(0,a.useState)(``),m=Pn(e),h=Fn(e),g=t===null?[]:[...Yn(t,n).must,...Yn(t,n).inbox].filter(e=>Le(e,n)?.status===`submitted`);function _(){u.trim()&&(r.addApproval({title:u,summary:f,kind:`custom`},c()),d(``),p(``))}return(0,i.jsxs)(`section`,{className:`dsh-bot-section`,"aria-label":l(`bot.nav.approvals`),children:[(0,i.jsxs)(`form`,{className:`dsh-bot-composer`,onSubmit:e=>{e.preventDefault(),_()},children:[(0,i.jsxs)(`label`,{className:`dsh-bot-grow`,children:[l(`bot.approvals.title`),(0,i.jsx)(o.Input,{value:u,onChange:e=>{d(e.target.value)}})]}),(0,i.jsxs)(`label`,{className:`dsh-bot-grow`,children:[l(`bot.approvals.summary`),(0,i.jsx)(o.Input,{value:f,onChange:e=>{p(e.target.value)}})]}),(0,i.jsx)(o.Button,{type:`submit`,variant:`primary`,disabled:!u.trim(),children:l(`bot.approvals.add`)})]}),g.length>0&&(0,i.jsxs)(`section`,{className:`dsh-auto-todo-card dsh-bot-card`,children:[(0,i.jsx)(`h2`,{children:l(`bot.approvals.waiting`)}),(0,i.jsx)(`ul`,{className:`dsh-bot-list`,children:g.map(t=>(0,i.jsx)(ar,{task:t,date:n,bot:e,actions:r,execution:s,now:c,t:l},t.id))})]}),(0,i.jsxs)(`section`,{className:`dsh-auto-todo-card dsh-bot-card`,children:[(0,i.jsx)(`h2`,{children:l(`bot.approvals.pending`)}),m.length===0&&(0,i.jsx)(`p`,{className:`dsh-auto-todo-empty`,children:l(`bot.approvals.empty`)}),(0,i.jsx)(`ul`,{className:`dsh-bot-list`,children:m.map(e=>(0,i.jsx)(or,{approval:e,actions:r,now:c,t:l},e.id))})]}),h.length>0&&(0,i.jsxs)(`section`,{className:`dsh-auto-todo-card dsh-bot-card`,children:[(0,i.jsx)(`h2`,{children:l(`bot.approvals.history`)}),(0,i.jsx)(`ul`,{className:`dsh-bot-list`,children:h.map(e=>(0,i.jsxs)(`li`,{className:`dsh-bot-history`,children:[(0,i.jsx)(`strong`,{children:e.title}),(0,i.jsx)(`span`,{children:l(e.status===`approved`?`bot.approvals.approved`:`bot.approvals.rejected`)}),e.decisionNote&&(0,i.jsx)(`p`,{className:`dsh-auto-todo-muted`,children:e.decisionNote})]},e.id))})]})]})}function ar({task:e,date:t,bot:n,actions:r,execution:a,now:s,t:c}){let l=Le(e,t),u=Mt(l,a),d=n.approvals.some(n=>n.status===`pending`&&n.taskId===e.id&&n.date===t),f=l?.sessionId;return(0,i.jsxs)(`li`,{className:`dsh-bot-task`,children:[(0,i.jsxs)(`div`,{className:`dsh-bot-taskBody`,children:[(0,i.jsx)(`strong`,{children:e.title}),(0,i.jsx)(Vt,{status:u,launchFailed:l?.status===`failed`,t:c,showLabel:!0})]}),f!==void 0&&a!==void 0&&(0,i.jsx)(o.Button,{size:`sm`,variant:`outline`,onClick:()=>{a.open(f)},children:c(`run.open`)}),u===`waiting`&&(0,i.jsx)(o.Button,{size:`sm`,variant:`primary`,disabled:d,onClick:()=>{r.addApproval({title:e.title,summary:c(`bot.approvals.waitingSummary`),kind:`execution`,taskId:e.id,date:t},s())},children:c(d?`bot.approvals.queued`:`bot.approvals.add`)})]})}function or({approval:e,actions:t,now:n,t:r}){let[s,c]=(0,a.useState)(``);return(0,i.jsxs)(`li`,{className:`dsh-bot-approval`,children:[(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`strong`,{children:e.title}),e.summary&&(0,i.jsx)(`p`,{children:e.summary})]}),(0,i.jsxs)(`label`,{children:[r(`bot.approvals.note`),(0,i.jsx)(o.Input,{value:s,onChange:e=>{c(e.target.value)}})]}),(0,i.jsxs)(`div`,{className:`dsh-bot-approvalActions`,children:[(0,i.jsx)(o.Button,{size:`sm`,variant:`primary`,onClick:()=>{t.decideApproval(e.id,`approved`,s,n())},children:r(`bot.approvals.approve`)}),(0,i.jsx)(o.Button,{size:`sm`,variant:`outline`,onClick:()=>{t.decideApproval(e.id,`rejected`,s,n())},children:r(`bot.approvals.reject`)})]})]})}function sr({state:e,retry:t,t:n,main:r}){let a=e.saveFailed?`board.syncSaveFailed`:e.load===`loadFailed`?`board.syncLoadFailed`:r&&e.migrationFailed?`board.syncImportFailed`:void 0,s=!e.hasBoard&&e.load===`needsImport`&&!r?`board.syncOpenPanel`:!e.hasBoard&&a===void 0?`board.syncLoading`:void 0;return s===void 0&&a===void 0?null:(0,i.jsxs)(`div`,{className:r?`dsh-auto-todo-page`:`dsh-auto-todo-sidebar`,style:{minHeight:0,padding:`8px 12px`,gap:6},children:[a!==void 0&&(0,i.jsxs)(`div`,{role:`alert`,children:[(0,i.jsx)(`span`,{children:n(a)}),` `,(0,i.jsx)(o.Button,{size:`sm`,onClick:()=>{t()},children:n(`board.syncRetry`)})]}),s!==void 0&&(0,i.jsx)(`div`,{role:`status`,children:n(s)})]})}function cr({activate:e,retrySync:t,useSyncState:n,...r}){(0,a.useEffect)(e,[e]);let o=n(e=>e);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(sr,{state:o,retry:t,t:r.t,main:!0}),o.hasBoard&&(0,i.jsx)(vn,{...r})]})}function lr({activate:e,retrySync:t,retryBot:n,useSyncState:r,useBotSync:s,...c}){(0,a.useEffect)(e,[e]);let l=r(e=>e),u=s(e=>e);return(0,i.jsxs)(i.Fragment,{children:[u.load===`loadFailed`&&!u.hasBot&&(0,i.jsxs)(`div`,{className:`dsh-auto-todo-page`,style:{minHeight:0,padding:`8px 12px`,gap:6},role:`alert`,children:[(0,i.jsx)(`span`,{children:c.t(`bot.syncLoadFailed`)}),` `,(0,i.jsx)(o.Button,{size:`sm`,onClick:()=>{n()},children:c.t(`bot.syncRetry`)})]}),u.saveFailed&&(0,i.jsx)(`div`,{className:`dsh-auto-todo-page`,style:{minHeight:0,padding:`8px 12px`},role:`alert`,children:c.t(`bot.syncSaveFailed`)}),!u.hasBot&&u.load!==`loadFailed`&&(0,i.jsx)(`div`,{className:`dsh-auto-todo-page`,style:{minHeight:0,padding:`8px 12px`},role:`status`,children:c.t(`bot.syncLoading`)}),(0,i.jsx)(sr,{state:l,retry:t,t:c.t,main:!0}),u.hasBot&&(0,i.jsx)(Zn,{...c})]})}function ur({activate:e,retrySync:t,useSyncState:n,...r}){(0,a.useEffect)(e,[e]);let o=n(e=>e);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(sr,{state:o,retry:t,t:r.t,main:!1}),o.hasBoard&&(0,i.jsx)(Yt,{...r})]})}function dr(e){return e===`addOkr`||e===`addKeyResult`||e===`addApproval`}let fr=1e3;function pr(e){let t=JSON.parse(e);if(t===null)return null;if(!Number.isSafeInteger(t.revision)||t.revision<0||t.bot!==void 0&&!In(t.bot))throw Error(`Invalid workbench bot snapshot`);return t}function mr(e){let t=An(),n=(0,s.createSnapshotStore)(t),r=(0,s.createSnapshotStore)({load:`loading`,hasBot:!1,saveFailed:!1}),i=-1,a=0,o=!1,c,l=fr,u,d,f=[];function p(e,r){return e<=i?!1:(i=e,t=r,n.set(t),!0)}function m(){r.update(e=>{e.hasBot=!0,e.load=`ready`})}function h(){c!==void 0&&(clearTimeout(c),c=void 0)}function g(){if(h(),o||a===0)return;let e=typeof document<`u`&&document.visibilityState===`hidden`;c=setTimeout(()=>{v()},e?3e4:l)}async function _(){try{let t=pr(await e.snapshot(i));return o||t===null?!1:(t.bot===void 0?t.revision>i&&(i=t.revision):p(t.revision,t.bot),m(),r.update(e=>{e.saveFailed=!1}),l=fr,!0)}catch{return!o&&!r.getSnapshot().hasBot&&r.update(e=>{e.load=`loadFailed`}),l=Math.min(1e4,l*2),!1}}async function v(){o||(u??=_().finally(()=>{u=void 0}),await u,g())}async function y(){if(d!==void 0||o)return;let t=f.shift();if(t!==void 0){d=t;try{let n=pr(await e.apply(t.json));n?.bot!==void 0&&p(n.revision,n.bot),t.resolve(n?.result??null),r.update(e=>{e.saveFailed=!1})}catch(e){t.reject(e),r.update(e=>{e.saveFailed=!0})}finally{d=void 0,y(),v()}}}function b(e,t){return new Promise((n,r)=>{f.push({name:e,json:JSON.stringify({name:e,args:t}),resolve:n,reject:r}),y()})}return{store:{getSnapshot:()=>n.getSnapshot(),subscribe:e=>n.subscribe(e),actions:Object.fromEntries(Object.keys(qn).map(e=>[e,(...t)=>b(e,t).then(t=>dr(e)?t:void 0)]))},status:r,attach(){return a+=1,v(),()=>{a=Math.max(0,a-1),a===0&&h()}},async retry(){r.update(e=>{e.hasBot||(e.load=`loading`)}),await v()},dispose(){o=!0,h();for(let e of f)e.reject(Error(`Bot store disposed`));f.length=0}}}async function hr(e,t){let n=await Promise.resolve().then(e).catch(()=>void 0);return n&&(n.groups.length>0||n.failures.length===0)?n.groups:t()}function gr(){let e=()=>typeof localStorage>`u`?null:localStorage.getItem(`dsh.auto-todo.board`),t;try{t=e()}catch{}return n=>{if(t===void 0&&(t=e()),t===null)return n?JSON.stringify(Te(R())):null;if(!z(JSON.parse(t)))throw Error(`Invalid legacy auto-todo board`);return t}}function _r(e,t){let n=e.tasks.find(e=>e.id===t);if(n)return JSON.stringify([n.createdAt,n.title,n.notes.map(e=>e.text),n.tagIds,e.tags.map(e=>[e.id,e.name,e.description])])}function vr(e,t){let n=e.tasks.find(e=>e.id===t);if(!n)return;let r=e.tags.filter(e=>!n.tagIds.includes(e.id)),i=({name:e,description:t})=>({name:e,description:t});return{task:n,input:{title:n.title,notes:n.notes.map(e=>e.text),start:n.start,column:n.column,assignedTags:e.tags.filter(e=>n.tagIds.includes(e.id)).map(i),candidates:r.map(i)},candidates:r,fingerprint:JSON.stringify([_r(e,t),n.revision,n.start,n.due,n.column,n.time,n.priority,n.workspaceId])}}function yr(e,t,n={}){let r={},i=(t.tagIndexes??[]).flatMap(t=>e.candidates[t]?.id??[]);n.tagIds===void 0&&i.length&&(r.tagIds=[...new Set([...e.task.tagIds,...i])]),t.title!==e.task.title&&t.description&&(r.title=t.title),t.description&&(r.description=t.description);let a=n.start??t.start,o=n.due===void 0?t.due??e.task.due:n.due;return(o===null||a<=o)&&(n.start===void 0&&(r.start=a),n.due===void 0&&t.due!==void 0&&(r.due=t.due)),n.workspaceId===void 0&&t.workspaceId!==void 0&&(r.workspaceId=t.workspaceId),n.priority===void 0&&(r.priority=t.priority),r}let br={addTask:(e,t,n,r,i,a)=>{let o=new Set(i);return Ue(e,t,n,r,e.tags.filter(e=>o.has(e.id)).map(e=>e.id),a)},addSelectionTask:(e,t,n,r)=>{let i=Ue(e,`must`,t,R(r),[],r);return i!==null&&qe(e,i,{workspaceId:n}),i},setCompleted:(e,t,n,r)=>{We(e,t,n,r)},updateTask:(e,t,n)=>{qe(e,t,n)},addNote:(e,t,n)=>{Je(e,t,n)},updateNote:(e,t,n,r)=>{Ye(e,t,n,r)},deleteNote:(e,t,n)=>{Xe(e,t,n)},toggleTaskTag:(e,t,n)=>{Ze(e,t,n)},saveTag:(e,t,n,r,i)=>{Qe(e,{name:t,color:n,description:r,...i===void 0?{}:{id:i}})},deleteTag:(e,t)=>{X(e,t)},togglePin:(e,t)=>{$e(e,t)},deleteTask:(e,t)=>{et(e,t)},moveToInspiration:(e,t,n)=>{tt(e,t,n)},setInspirationStatus:(e,t,n)=>{nt(e,t,n)},addTaskTags:(e,t,n,r)=>{(r===void 0||r===_r(e,t))&&it(e,t,n)},enrichTask:(e,t,{description:n,...r},i)=>{let a=vr(e,t);if(!a||a.fingerprint!==i||r.title!==void 0&&r.title!==a.task.title&&!n?.trim())return;let o=a.task.title;qe(e,t,r),n&&(Je(e,t,n),a.task.title!==o&&n.trim()!==o&&Je(e,t,o))},syncDay:(e,t,n)=>{at(e,t,n)},clearDay:(e,t)=>{ot(e,t)},renameGroup:(e,t,n)=>{st(e,t,n)},dissolveGroup:(e,t)=>{ct(e,t)},applyDrop:(e,t,n,r)=>{lt(e,t,n,r)},setViewedDate:(e,t)=>{ft(e,t)},setListHeight:(e,t,n)=>{pt(e,t,n)},reset:(e,t)=>{mt(e,t)}};function xr(e){return e===`addTask`||e===`addSelectionTask`}let Sr=1e3,Cr=1e4,wr=new Set([`setViewedDate`,`setListHeight`,`setCompleted`,`updateTask`]);function Tr(e){let t=JSON.parse(e);if(t===null)return null;if(!Number.isSafeInteger(t.revision)||t.revision<0||t.board!==void 0&&!z(t.board))throw Error(`Invalid auto-todo workspace snapshot`);return t}function Er(e){let t=Tr(e);if(t?.board===void 0)throw Error(`Missing auto-todo workspace board`);return{...t,board:t.board}}function Dr(e,t){let n=Te(R(Date.now())),r=(0,s.createSnapshotStore)(n),i=(0,s.createSnapshotStore)(n),a=(0,s.createSnapshotStore)({load:`loading`,hasBoard:!1,saveFailed:!1,migrationFailed:!1,migrationConflict:!1}),o=-1,c=0,l=0,u=!1,d=!1,f,p=Sr,m,h,g=0,_=[];function v(){i.set(n);let e=h;i.update(t=>{e?.project?.(t);for(let e of _)e.project?.(t)}),r.set(i.getSnapshot())}function y(e,t){return e<=o?!1:(o=e,n=t,!0)}function b(){a.update(e=>{e.hasBoard=!0,e.load=`ready`})}async function x(n,r){if(!r&&l===0||u)return!1;try{let r=t(n),i=r===null?null:Er(await e.boardImport(r));if(d)return!1;u=!0;let o=i!==null&&y(i.revision,i.board);return o&&v(),a.update(e=>{e.migrationFailed=!1,e.migrationConflict=i?.migrationConflict===!0}),o}catch{return d||a.update(e=>{e.migrationFailed=!0}),!1}}function S(){f!==void 0&&(clearTimeout(f),f=void 0)}function C(){if(S(),d||c===0)return;let e=typeof document<`u`&&document.visibilityState===`hidden`;f=setTimeout(()=>{w()},e?3e4:p)}function w(t=!1){if(d)return Promise.resolve(!1);if(m!==void 0)return m;S();let n=o;return m=(async()=>{try{let r=Tr(await e.boardSnapshot(n));if(d)return!1;let i=!1;if(r===null){if(o>=0&&n!==o)return!0;if(o>=0)throw Error(`Workspace board is missing`)}else if(r.board!==void 0)i=y(r.revision,r.board),i&&v();else if(n<0||r.revision!==n)throw Error(`Workspace snapshot has no board for the requested revision`);o>=0&&b();let s=await x(r===null,t);return d?!1:(o>=0?b():a.update(e=>{e.load=`needsImport`}),p=i||s?Sr:Math.min(Cr,p*2),o>=0||!a.getSnapshot().migrationFailed)}catch{return d?!1:(n===o&&a.update(e=>{e.load=`loadFailed`}),p=Math.min(Cr,p*2),!1)}})().finally(()=>{m=void 0,C()}),m}async function T(){if(h===void 0)for(;!d;){let t=_.shift();if(t===void 0)return;h=t;try{let n=Er(await e.boardApply(t.json));if(d){t.reject(Error(`Auto-todo workspace client was disposed`));return}if(xr(t.name)&&n.result!==null&&typeof n.result!=`string`)throw Error(`Missing auto-todo task ID`);y(n.revision,n.board),t.resolve(n.result)}catch(e){d||(g+=1,a.update(e=>{e.saveFailed=!0})),t.reject(e)}finally{h=void 0,d||v()}}}function E(e,t){if(d||o<0)return Promise.resolve(xr(e)?null:void 0);let n=JSON.stringify({name:e,args:t}),r=new Promise((r,i)=>{let a={name:e,json:n,resolve:r,reject:i},o=e===`updateTask`&&t[1].progressEntry!==void 0;if(wr.has(e)&&!o){let n=br[e];a.project=e=>{n(e,...t)}}let s=_.at(-1);e===`setListHeight`&&s?.name===e&&(_.pop(),s.resolve(void 0)),_.push(a),a.project!==void 0&&v()});return r.catch(()=>{}),T(),r}let D=Object.fromEntries(Object.keys(br).map(e=>[e,(...t)=>E(e,t)])),O={getSnapshot:r.getSnapshot,subscribe:r.subscribe,actions:D},k=()=>{c>0&&(typeof document>`u`||document.visibilityState!==`hidden`)&&(p=Sr,w())};function A(e){return d?()=>{}:(c+=1,e&&(l+=1),c===1?(typeof document<`u`&&document.addEventListener(`visibilitychange`,k),k(),m===void 0&&w()):e&&!u&&w(),()=>{e&&--l,--c,c===0&&(S(),typeof document<`u`&&document.removeEventListener(`visibilitychange`,k))})}return{store:O,status:a,attach:A,async ensureReady(){if(o<0&&m!==void 0&&await m,o<0&&await w(!0),d||o<0)throw Error(`Auto-todo workspace board is unavailable`)},async retry(){let e=g;p=Sr,await w()&&!d&&e===g&&a.update(e=>{e.saveFailed=!1})},dispose(){d=!0,S(),typeof document<`u`&&document.removeEventListener(`visibilitychange`,k);let e=Error(`Auto-todo workspace client was disposed`);h?.reject(e);for(let t of _.splice(0))t.reject(e)}}}function Or(e,t,n){let r=(0,s.createSnapshotStore)({}),i=new Map,a=!1;function o(e,t){r.update(n=>{t===void 0?delete n[e]:n[e]=t})}async function c(n,r,s=!1){if(a)return;let c=e.getSnapshot();if(!z(c))return;let l=c.tasks.find(e=>e.id===n);if(l===void 0)return;let u=_r(c,n);if(u===void 0)return;let d=i.get(n);if(d!==void 0){if(!r)return;i.delete(n),d.abort()}let f=c.tags.filter(e=>l.tagIds.includes(e.id)),p=c.tags.filter(e=>!l.tagIds.includes(e.id));if(!r&&p.length===0){o(n,!r&&c.tags.length===0?`classifyNoTags`:void 0);return}let m={title:l.title,notes:l.notes.map(e=>e.text),assignedTags:f.map(({name:e,description:t})=>({name:e,description:t})),candidates:p.map(({name:e,description:t})=>({name:e,description:t}))},h=r?vr(c,n):void 0,g=new AbortController;i.set(n,g),o(n,`classifying`);function _(){let t=e.getSnapshot();return z(t)&&(h===void 0?_r(t,n)===u:vr(t,n)?.fingerprint===h.fingerprint)}try{if(h!==void 0){let r=await t.enrich(h.input,g.signal);if(!g.signal.aborted&&_()){let t=yr(h,r,s?{start:h.task.start,workspaceId:h.task.workspaceId??null}:{});s&&delete t.title,await e.actions.enrichTask(n,t,h.fingerprint)}}else{let r=await t.classify(m,g.signal);if(!g.signal.aborted&&_()){let t=r.flatMap(e=>p[e]?.id??[]);t.length>0&&await e.actions.addTaskTags(n,t,u)}}g.signal.aborted||o(n)}catch{g.signal.aborted||o(n,_()?`classifyFailed`:void 0)}finally{i.get(n)===g&&i.delete(n)}}return{activity:r,addTask(t,n,r,i,o){if(a||n.trim()===``||!z(e.getSnapshot()))return;let s=e.actions.addTask(t,n,r,[...i],o);typeof s==`string`?c(s,!0):s!==null&&s.then(e=>{if(e!==null)return c(e,!0)},()=>{})},async addSelectionTask(t,r=null,i=Date.now()){if(t.trim()===``)throw Error(`Enter a task title`);if(a||await n?.(),a||!z(e.getSnapshot()))throw Error(`Auto-todo workspace board is unavailable`);let o=await e.actions.addSelectionTask(t,r,i);if(o===null)throw Error(`Auto-todo task could not be created`);return c(o,!0,!0),o},classifyTask:e=>c(e,!1),dispose(){a=!0;for(let e of i.values())e.abort();i.clear()}}}let kr=`autoTodo`,Ar={"quote.0":`把今天能做完的事情做完。`,"quote.1":`先做必做，再看选做。`,"quote.2":`完成比完美更重要。`,"quote.3":`一次只盯住一件事。`,"quote.4":`开始，是最长的一步。`,"quote.5":`把任务写成一句能动手的话。`,"quote.6":`上午留给最难的那一件。`,"quote.7":`做完再勾，不要提前勾。`,"quote.8":`休息也是安排的一部分。`,"quote.9":`今天的连续，从这一件开始。`,"quote.10":`少开一个标签，多做完一条。`,"quote.11":`截止日是边界，不是灵感。`,"quote.12":`选做可以等，必做不要。`,"quote.13":`写下来，脑子就空出来了。`,"quote.14":`进度是勾出来的，不是想出来的。`,"quote.15":`傍晚适合收尾，不适合开新坑。`,"quote.16":`一天的形状，由第一件必做决定。`,"quote.17":`没有完成的日子，不要假装连续。`,"quote.18":`把大任务拆开，才放得进今天。`,"quote.19":`标签是筛子，不是第二套标题。`,"quote.20":`灵感先放下，今天先做完。`,"quote.21":`工作日的节奏，靠重复养活。`,"quote.22":`看统计之前，先看今天还剩什么。`,"quote.23":`关灯之前，勾上最后一件。`},jr={"quote.0":`Finish what today can actually hold.`,"quote.1":`Do the musts before the optionals.`,"quote.2":`Done matters more than perfect.`,"quote.3":`Watch one thing at a time.`,"quote.4":`Starting is the long step.`,"quote.5":`Write a task as a sentence you can do.`,"quote.6":`Leave the morning for the hardest one.`,"quote.7":`Check it when it is done, not before.`,"quote.8":`Rest is part of the plan.`,"quote.9":`Today’s streak starts with this one.`,"quote.10":`Close a tab. Finish a task.`,"quote.11":`A due date is a boundary, not an idea.`,"quote.12":`Optionals can wait. Musts cannot.`,"quote.13":`Write it down and clear your head.`,"quote.14":`Progress is checked off, not imagined.`,"quote.15":`Evening is for finishing, not new holes.`,"quote.16":`The day takes its shape from the first must.`,"quote.17":`A day with nothing finished is not a streak.`,"quote.18":`Split a large task until it fits today.`,"quote.19":`A tag is a filter, not a second title.`,"quote.20":`Park the idea. Finish today first.`,"quote.21":`Weekday rhythm lives on repetition.`,"quote.22":`Before the stats, look at what today still has.`,"quote.23":`Check the last one before you turn the light off.`},Mr={"selection.open":`新建任务`,"selection.title":`任务名称`,"selection.cancel":`取消`,"selection.confirm":`确定`,"selection.saving":`正在创建…`,"selection.failed":`未能确认任务是否已创建。请检查工作台后再重试。`,"selection.saved":`任务已创建`,...Ar,panel:`工作台`,"bot.panel":`Bot`,"bot.name":`Bot 名称`,"bot.nav.okr":`OKR`,"bot.nav.tasks":`任务`,"bot.nav.approvals":`审批`,"bot.nav.approvalsCount":`审批 {count}`,"bot.okr.add":`新增目标`,"bot.okr.period":`周期`,"bot.okr.objective":`目标`,"bot.okr.objectivePlaceholder":`这个周期要达成什么`,"bot.okr.empty":`还没有 OKR。先写下这个周期要达成的目标。`,"bot.okr.progress":`进度 {percent}%`,"bot.okr.delete":`删除目标`,"bot.okr.krEmpty":`还没有关键结果。`,"bot.okr.krTitle":`关键结果`,"bot.okr.krAdd":`添加关键结果`,"bot.okr.krDelete":`删除`,"bot.okr.target":`目标值`,"bot.okr.current":`当前值`,"bot.okr.unit":`单位`,"bot.okr.krValue":`{current}/{target}{unit}`,"bot.tasks.must":`今日任务`,"bot.tasks.inbox":`收集箱`,"bot.tasks.empty":`今天没有任务。`,"bot.tasks.inboxEmpty":`收集箱是空的。`,"bot.tasks.progress":`今日完成 {done}/{total}`,"bot.tasks.latest":`最近进度：{text}`,"bot.tasks.next":`下一步：{text}`,"bot.tasks.needBoard":`打开工作台后即可查看任务。`,"bot.approvals.empty":`审批队列是空的。`,"bot.approvals.pending":`待审批`,"bot.approvals.history":`已处理`,"bot.approvals.add":`加入审批`,"bot.approvals.title":`标题`,"bot.approvals.summary":`说明`,"bot.approvals.approve":`通过`,"bot.approvals.reject":`驳回`,"bot.approvals.approved":`已通过`,"bot.approvals.rejected":`已驳回`,"bot.approvals.note":`审批意见`,"bot.approvals.waiting":`执行中的任务`,"bot.approvals.waitingSummary":`任务执行正在等待确认。`,"bot.approvals.queued":`已在队列中`,"bot.syncLoading":`正在加载 Bot…`,"bot.syncLoadFailed":`无法加载 Bot。`,"bot.syncSaveFailed":`无法保存 Bot 更改。`,"bot.syncRetry":`重试`,"sidebar.today":`今日必做`,"sidebar.empty":`今天没有必做任务`,"nav.tasks":`任务`,"nav.stats":`统计`,"nav.settings":`设置`,"settings.model":`模型`,"settings.route":`分类模型`,"memory.title":`记忆`,"memory.enabled":`启用任务记忆`,"memory.help":`从手动修改中学习偏好，并在新建任务时使用已学偏好。关闭后停止学习和使用。`,"memory.source":`记忆来源`,"memory.markdown":`Markdown（默认）`,"memory.hindsight":`Hindsight`,"memory.hindsightEndpoint":`服务地址`,"memory.hindsightBank":`工作台专用记忆库`,"memory.hindsightConnection":`连接状态`,"memory.hindsightRefresh":`刷新状态`,"memory.hindsight.checking":`正在检查连接…`,"memory.hindsight.connected":`已连接，记忆库可读取`,"memory.hindsight.uninitialized":`服务可达，记忆库将在首次使用时建立`,"memory.hindsight.unauthorized":`服务拒绝访问（401 或 403）`,"memory.hindsight.unavailable":`无法确认连接，请检查服务地址和运行状态`,"memory.hindsight.saveToCheck":`保存后检查连接`,"memory.unavailable":`当前版本不支持任务记忆设置。`,"memory.loadFailed":`无法读取记忆设置`,"memory.saveFailed":`无法保存记忆设置，请重试。`,"settings.followDsh":`DSH 模型`,"settings.defaultModel":`跟随 DSH 默认模型`,"settings.dshListFailed":`无法加载 DSH 模型列表`,"settings.current":`当前 DSH 默认模型`,"settings.jev":`决策模型（JEV）`,"settings.jevHelp":`JEV 根据任务标题、已有标签和说明，从标签库中选出匹配项。模型留空时使用 jev-latest。`,"settings.key":`API Key`,"settings.keySaved":`已保存 API Key`,"settings.showKey":`显示输入的 API Key`,"settings.hideKey":`隐藏输入的 API Key`,"settings.endpoint":`请求地址`,"settings.jevModel":`模型`,"settings.fetch":`获取模型列表`,"settings.loading":`正在加载…`,"settings.saving":`正在保存…`,"settings.save":`保存`,"settings.saved":`已保存`,"settings.loadFailed":`无法读取模型设置`,"settings.saveFailed":`保存失败，请检查请求地址和 API Key`,"settings.listFailed":`无法获取模型列表，请检查请求地址和 API Key`,"settings.retry":`重试`,"nav.inspiration":`灵感`,"header.previous":`上一段`,"header.next":`下一段`,"header.today":`今天`,"header.sync":`同步`,"header.clear":`清空`,"column.must":`今日任务`,"column.optional":`收集箱`,"column.progress":`必做完成 {percent}%`,"column.progressEmpty":`这一天没有必做`,"add.must":`添加今日任务，回车确认`,"add.optional":`添加到收集箱，回车确认`,"empty.column":`这一列是空的。`,"empty.filtered":`没有符合的任务。`,"recurrence.daily":`每日`,"recurrence.weekday":`工作日`,"run.open":`打开会话`,"run.configure":`配置执行`,"run.workspace":`工作区`,"run.session":`会话`,"run.newSession":`新建会话`,"run.sessionUnavailable":`所选会话已不可用`,"edit.defaultWorkspace":`默认工作区`,"edit.missingWorkspace":`工作区不可用`,"run.selectWorkspace":`选择工作区`,"run.text":`执行指令`,"run.execute":`执行`,"run.cancel":`取消`,"run.noWorkspaces":`没有可用的工作区`,"run.loading":`正在加载工作区…`,"run.failed":`执行启动失败`,"run.uncertain":`无法确认是否启动，请在所选工作区检查会话列表。为避免重复，不会自动重试。`,"run.starting":`正在启动…`,"run.queued":`排队中`,"run.running":`进行中`,"run.waiting":`等待确认`,"run.finished":`已结束`,"run.idle":`未运行`,"run.succeeded":`运行成功`,"run.sessionFailed":`运行失败`,"run.unknown":`状态未知`,"run.pending":`待确定`,"run.openFailed":`无法打开会话`,"run.workspaceUnavailable":`无法获取工作区`,"run.submitted":`已提交`,"menu.edit":`编辑`,"menu.decompose":`拆解`,"menu.standardize":`标准化`,"menu.classify":`分类`,"menu.dissolve":`解散`,"status.classifying":`正在分类`,"status.standardizing":`正在标准化`,"status.classifyFailed":`分类失败，请检查模型设置后重试`,"status.classifyNoTags":`请先在设置中创建标签`,"status.standardizeFailed":`标准化失败`,"group.untitled":`未命名分组`,"edit.title":`编辑任务`,"edit.name":`任务名称`,"edit.notes":`说明`,"details.title":`任务详情`,"details.open":`打开任务详情：{title}`,"details.background":`背景`,"details.nextStep":`下一步`,"details.acceptanceCriteria":`验收标准`,"details.blockedReason":`阻塞原因`,"details.blocked":`受阻`,"details.save":`保存详情`,"progress.title":`进度记录`,"progress.empty":`还没有进度记录。`,"progress.human":`人工`,"progress.agent":`代理`,"progress.entry":`新进度记录`,"progress.add":`添加进度`,"board.syncLoading":`正在加载任务…`,"board.syncLoadFailed":`无法加载任务。`,"board.syncSaveFailed":`无法确认一项更改。请刷新工作区任务板以查看结果。`,"board.syncConflict":`已加载工作区任务板。此浏览器中不同的任务板已保留在浏览器存储中。`,"board.syncImportFailed":`无法读取或导入此浏览器的任务板。`,"board.syncOpenPanel":`打开每日任务以初始化工作区任务板。`,"board.syncRetry":`重试`,"edit.cancel":`取消`,"edit.start":`开始日`,"edit.due":`截止日`,"edit.clearDue":`清除截止日`,"edit.time":`时刻`,"edit.priority":`优先级`,"edit.recurrence":`周期`,"edit.recurrenceNone":`无`,"edit.recurrenceDaily":`每日`,"edit.recurrenceWeekday":`每个工作日`,"edit.tagsEmpty":`还没有标签。`,"edit.notesEmpty":`还没有说明。`,"note.placeholder":`新建说明，回车确认，Shift+回车换行`,"note.delete":`删除`,"note.expand":`展开`,"note.collapse":`收起`,"edit.inspire":`放入灵感`,"edit.delete":`删除`,"edit.close":`关闭`,"sync.title":`同步`,"sync.source":`来源日期`,"sync.noSource":`没有可用的来源日期`,"sync.body":`把另一天还没完成的必做任务带到正在看的这一天。它们仍是原来的那一条。`,"sync.count":`{count} 条未完成`,"sync.sameDay":`来源不能是正在看的这一天。`,"sync.none":`这一天没有未完成任务。`,"sync.empty":`那一天没有未完成任务。`,"sync.preview":`把 {source} 的未完成必做任务带到 {target}。`,"sync.confirm":`同步`,"clear.prompt":`清空当前日期的必做任务？收集箱不受影响。`,"clear.confirm":`清空`,"copy.copy":`复制正文`,"copy.copied":`已复制`,"tags.settings":`标签管理`,"tags.edit":`编辑标签`,"tags.generate":`生成描述`,"tags.generateFailed":`生成失败，请检查 DSH 默认模型设置`,"tags.duplicate":`已有同名标签`,"tags.name":`名称`,"tags.description":`描述`,"tags.add":`添加标签`,"tags.delete":`删除标签`,"tags.empty":`还没有标签。`,"tags.color":`颜色`,"tags.color.white":`白`,"tags.color.orange":`橙`,"tags.color.amber":`琥珀`,"tags.color.green":`绿`,"tags.color.cyan":`青`,"tags.color.blue":`蓝`,"tags.color.violet":`紫`,"tags.color.pink":`粉`,"tags.color.red":`红`,"pin.pin":`钉住`,"pin.unpin":`取消钉住`,"composer.placeholder":`拆开的任务会落在这里，回车确认`,"inspiration.empty":`灵感是空的。`,"inspiration.archive":`归档`,"inspiration.restore":`恢复`,"insights.title":`洞察`,"activity.title":`活跃情况`,"insight.rate.module":`完成率趋势`,"insight.rate.caption":`近 7 天完成率`,"insight.streak.module":`节奏与连续性`,"insight.streak.caption":`当前连续`,"insight.tags.module":`标签推进`,"insight.tags.caption":`标签任务完成`,"insight.ideas.module":`灵感转化`,"insight.ideas.caption":`在灵感页`,"insight.rate.none":`近 7 天没有必做任务。`,"insight.rate.body":`近 7 天完成了 {done} 条。前 7 天 {previous}，近 30 天 {recent}。`,"insight.rate.percent":`{percent}%`,"insight.rate.missing":`没有必做`,"insight.streak.body":`活跃 {active} 天，当前连续 {current} 天，最长连续 {longest} 天。`,"insight.streak.weakest":`完成率最低的是{weekday}。`,"insight.tags.none":`还没有标签。`,"insight.tags.body":`完成了 {count} 条。`,"insight.tags.stalled":`近 7 天没有推进：{names}。`,"insight.ideas.body":`共 {total} 条，正常 {normal}，归档 {archived}。`,"insight.ideas.dwell":`平均滞留 {days} 天。`,"activity.active":`活跃天数`,"activity.current":`当前连续天数`,"activity.longest":`最长连续天数`,"activity.unit":`天`,"heatmap.earlier":`更早`,"heatmap.later":`更近`,"heatmap.date":`{year}年{month}月{day}日`,"heatmap.none":`没有数据`,"heatmap.future":`还没到`,"heatmap.zero":`完成 0/{total}（0%）`,"heatmap.rate":`{band} · 完成 {done}/{total}（{percent}%）`,"heatmap.band.low":`低完成率`,"heatmap.band.mid":`中完成率`,"heatmap.band.high":`高完成率`,"heatmap.legend.none":`没有数据`,"heatmap.legend.zero":`0`,"heatmap.legend.low":`低`,"heatmap.legend.mid":`中`,"heatmap.legend.high":`高`,"weekday.0":`周日`,"weekday.1":`周一`,"weekday.2":`周二`,"weekday.3":`周三`,"weekday.4":`周四`,"weekday.5":`周五`,"weekday.6":`周六`,"weekday.short.0":`日`,"weekday.short.1":`一`,"weekday.short.2":`二`,"weekday.short.3":`三`,"weekday.short.4":`四`,"weekday.short.5":`五`,"weekday.short.6":`六`,"heatmap.month":`{month}月`,"board.reset":`重置任务板`,dash:`—`},Nr={"selection.open":`New task`,"selection.title":`Task name`,"selection.cancel":`Cancel`,"selection.confirm":`Confirm`,"selection.saving":`Creating…`,"selection.failed":`Could not confirm creation. Check Workbench before retrying.`,"selection.saved":`Task created`,...jr,panel:`Workbench`,"bot.panel":`Bot`,"bot.name":`Bot name`,"bot.nav.okr":`OKR`,"bot.nav.tasks":`Tasks`,"bot.nav.approvals":`Approvals`,"bot.nav.approvalsCount":`Approvals {count}`,"bot.okr.add":`Add objective`,"bot.okr.period":`Period`,"bot.okr.objective":`Objective`,"bot.okr.objectivePlaceholder":`What should this period achieve`,"bot.okr.empty":`No OKRs yet. Write the objective for this period.`,"bot.okr.progress":`Progress {percent}%`,"bot.okr.delete":`Delete objective`,"bot.okr.krEmpty":`No key results yet.`,"bot.okr.krTitle":`Key result`,"bot.okr.krAdd":`Add key result`,"bot.okr.krDelete":`Delete`,"bot.okr.target":`Target`,"bot.okr.current":`Current`,"bot.okr.unit":`Unit`,"bot.okr.krValue":`{current}/{target}{unit}`,"bot.tasks.must":`Today’s tasks`,"bot.tasks.inbox":`Inbox`,"bot.tasks.empty":`No tasks today.`,"bot.tasks.inboxEmpty":`The inbox is empty.`,"bot.tasks.progress":`Done {done}/{total} today`,"bot.tasks.latest":`Latest progress: {text}`,"bot.tasks.next":`Next step: {text}`,"bot.tasks.needBoard":`Open Workbench to load tasks.`,"bot.approvals.empty":`The approval queue is empty.`,"bot.approvals.pending":`Pending`,"bot.approvals.history":`Decided`,"bot.approvals.add":`Add to queue`,"bot.approvals.title":`Title`,"bot.approvals.summary":`Summary`,"bot.approvals.approve":`Approve`,"bot.approvals.reject":`Reject`,"bot.approvals.approved":`Approved`,"bot.approvals.rejected":`Rejected`,"bot.approvals.note":`Decision note`,"bot.approvals.waiting":`Tasks in execution`,"bot.approvals.waitingSummary":`Task execution is waiting for confirmation.`,"bot.approvals.queued":`Already queued`,"bot.syncLoading":`Loading Bot…`,"bot.syncLoadFailed":`Could not load Bot.`,"bot.syncSaveFailed":`Could not save Bot changes.`,"bot.syncRetry":`Retry`,"sidebar.today":`Today’s must-do tasks`,"sidebar.empty":`No must-do tasks today`,"nav.tasks":`Tasks`,"nav.stats":`Stats`,"nav.settings":`Settings`,"settings.model":`Model`,"settings.route":`Classification model`,"memory.title":`Memory`,"memory.enabled":`Enable task memory`,"memory.help":`Learn preferences from manual edits and recall them when creating tasks. Turning this off stops both learning and recall.`,"memory.source":`Memory source`,"memory.markdown":`Markdown (default)`,"memory.hindsight":`Hindsight`,"memory.hindsightEndpoint":`Service URL`,"memory.hindsightBank":`Dedicated Workbench memory bank`,"memory.hindsightConnection":`Connection status`,"memory.hindsightRefresh":`Refresh status`,"memory.hindsight.checking":`Checking connection…`,"memory.hindsight.connected":`Connected. The memory bank is readable.`,"memory.hindsight.uninitialized":`Service reachable. The bank will be created on first use.`,"memory.hindsight.unauthorized":`Access denied by the service (401 or 403).`,"memory.hindsight.unavailable":`Could not verify the connection. Check the service URL and availability.`,"memory.hindsight.saveToCheck":`Save to check the connection`,"memory.unavailable":`Task memory settings are not available in this version.`,"memory.loadFailed":`Could not load memory settings`,"memory.saveFailed":`Could not save memory settings. Try again.`,"settings.followDsh":`DSH model`,"settings.defaultModel":`Follow the DSH default model`,"settings.dshListFailed":`Could not load DSH models`,"settings.current":`Current DSH default model`,"settings.jev":`Decision model (JEV)`,"settings.jevHelp":`JEV matches existing tags to the task title, assigned tags, and notes. Leave the model blank to use jev-latest.`,"settings.key":`API key`,"settings.keySaved":`API key saved`,"settings.showKey":`Show typed API key`,"settings.hideKey":`Hide typed API key`,"settings.endpoint":`API base URL`,"settings.jevModel":`Model`,"settings.fetch":`Fetch model list`,"settings.loading":`Loading…`,"settings.saving":`Saving…`,"settings.save":`Save`,"settings.saved":`Saved`,"settings.loadFailed":`Could not load model settings`,"settings.saveFailed":`Could not save settings. Check the API base URL and key.`,"settings.listFailed":`Could not load models. Check the API base URL and key.`,"settings.retry":`Retry`,"nav.inspiration":`Ideas`,"header.previous":`Previous`,"header.next":`Next`,"header.today":`Today`,"header.sync":`Sync`,"header.clear":`Clear`,"column.must":`Must`,"column.optional":`Inbox`,"column.progress":`Must-do {percent}% done`,"column.progressEmpty":`No must-do tasks this day`,"add.must":`Add a must, then press Enter`,"add.optional":`Add to the inbox, then press Enter`,"empty.column":`This column is empty.`,"empty.filtered":`No matching tasks.`,"recurrence.daily":`Daily`,"recurrence.weekday":`Weekdays`,"run.open":`Open session`,"run.configure":`Configure execution`,"run.workspace":`Workspace`,"run.session":`Session`,"run.newSession":`New session`,"run.sessionUnavailable":`Selected session is unavailable`,"edit.defaultWorkspace":`Default workspace`,"edit.missingWorkspace":`Workspace unavailable`,"run.selectWorkspace":`Select a workspace`,"run.text":`Execution instructions`,"run.execute":`Execute`,"run.cancel":`Cancel`,"run.noWorkspaces":`No workspaces available`,"run.loading":`Loading workspaces…`,"run.failed":`Could not start execution`,"run.uncertain":`Could not confirm launch. Check the selected workspace’s session list. The task will not retry automatically.`,"run.starting":`Starting…`,"run.queued":`Queued`,"run.running":`Running`,"run.waiting":`Awaiting confirmation`,"run.finished":`Ended`,"run.idle":`Not run`,"run.succeeded":`Succeeded`,"run.sessionFailed":`Execution failed`,"run.unknown":`Unknown status`,"run.pending":`Undetermined`,"run.openFailed":`Could not open the session`,"run.workspaceUnavailable":`Could not load workspaces`,"run.submitted":`Submitted`,"menu.edit":`Edit`,"menu.decompose":`Break down`,"menu.standardize":`Tidy title`,"menu.classify":`Classify`,"menu.dissolve":`Ungroup`,"status.classifying":`Classifying`,"status.standardizing":`Tidying title`,"status.classifyFailed":`Check the model settings and try classifying again`,"status.classifyNoTags":`Create a tag in Settings first`,"status.standardizeFailed":`Could not tidy the title`,"group.untitled":`Untitled group`,"edit.title":`Edit task`,"edit.name":`Task name`,"edit.notes":`Notes`,"details.title":`Task details`,"details.open":`Open task details for {title}`,"details.background":`Background`,"details.nextStep":`Next step`,"details.acceptanceCriteria":`Acceptance criteria`,"details.blockedReason":`Blocked reason`,"details.blocked":`Blocked`,"details.save":`Save details`,"progress.title":`Progress history`,"progress.empty":`No progress recorded yet.`,"progress.human":`Human`,"progress.agent":`Agent`,"progress.entry":`New progress entry`,"progress.add":`Add progress`,"board.syncLoading":`Loading tasks…`,"board.syncLoadFailed":`Could not load tasks.`,"board.syncSaveFailed":`An edit could not be confirmed. Refresh the workspace board to check the result.`,"board.syncConflict":`The workspace board is loaded. This browser’s different board was kept in browser storage.`,"board.syncImportFailed":`Could not read or import this browser’s board.`,"board.syncOpenPanel":`Open Daily tasks to initialize the workspace board.`,"board.syncRetry":`Retry`,"edit.cancel":`Cancel`,"edit.start":`Start`,"edit.due":`Due`,"edit.clearDue":`Clear due date`,"edit.time":`Time`,"edit.priority":`Priority`,"edit.recurrence":`Repeat`,"edit.recurrenceNone":`None`,"edit.recurrenceDaily":`Daily`,"edit.recurrenceWeekday":`Every weekday`,"edit.tagsEmpty":`No tags yet.`,"edit.notesEmpty":`No notes yet.`,"note.placeholder":`New note. Enter to save, Shift+Enter for a new line`,"note.delete":`Delete`,"note.expand":`Expand`,"note.collapse":`Collapse`,"edit.inspire":`Move to ideas`,"edit.delete":`Delete`,"edit.close":`Close`,"sync.title":`Sync`,"sync.source":`Source date`,"sync.noSource":`No source dates available`,"sync.body":`Bring another day’s unfinished must-do tasks onto the day you are viewing. They stay the same tasks.`,"sync.count":`{count} unfinished`,"sync.sameDay":`The source cannot be the day you are viewing.`,"sync.none":`This day has no unfinished tasks.`,"sync.empty":`That day has no unfinished tasks.`,"sync.preview":`Bring unfinished must-do tasks from {source} to {target}.`,"sync.confirm":`Sync`,"clear.prompt":`Clear must-do tasks on this date? The inbox is not affected.`,"clear.confirm":`Clear`,"copy.copy":`Copy the body`,"copy.copied":`Copied`,"tags.settings":`Manage tags`,"tags.edit":`Edit tag`,"tags.generate":`Generate description`,"tags.generateFailed":`Could not generate a description. Check the DSH default model.`,"tags.duplicate":`A tag with this name already exists`,"tags.name":`Name`,"tags.description":`Description`,"tags.add":`Add tag`,"tags.delete":`Delete tag`,"tags.empty":`No tags yet.`,"tags.color":`Color`,"tags.color.white":`White`,"tags.color.orange":`Orange`,"tags.color.amber":`Amber`,"tags.color.green":`Green`,"tags.color.cyan":`Cyan`,"tags.color.blue":`Blue`,"tags.color.violet":`Violet`,"tags.color.pink":`Pink`,"tags.color.red":`Red`,"pin.pin":`Pin`,"pin.unpin":`Unpin`,"composer.placeholder":`Broken-down tasks land here. Press Enter to add them`,"inspiration.empty":`Ideas are empty.`,"inspiration.archive":`Archive`,"inspiration.restore":`Restore`,"insights.title":`Insights`,"activity.title":`Activity`,"insight.rate.module":`Completion trend`,"insight.rate.caption":`Last 7 days`,"insight.streak.module":`Rhythm`,"insight.streak.caption":`Current streak`,"insight.tags.module":`Tags`,"insight.tags.caption":`Tagged tasks done`,"insight.ideas.module":`Ideas`,"insight.ideas.caption":`On the ideas page`,"insight.rate.none":`No must-do tasks in the last 7 days.`,"insight.rate.body":`Finished {done} in the last 7 days. Previous 7 days {previous}, last 30 days {recent}.`,"insight.rate.percent":`{percent}%`,"insight.rate.missing":`No must-do tasks`,"insight.streak.body":`{active} active days, current streak {current}, longest streak {longest}.`,"insight.streak.weakest":`The lowest completion rate is {weekday}.`,"insight.tags.none":`No tags yet.`,"insight.tags.body":`Finished {count}.`,"insight.tags.stalled":`No progress in the last 7 days: {names}.`,"insight.ideas.body":`{total} total, {normal} active, {archived} archived.`,"insight.ideas.dwell":`Average linger {days} days.`,"activity.active":`Active days`,"activity.current":`Current streak`,"activity.longest":`Longest streak`,"activity.unit":`days`,"heatmap.earlier":`Earlier`,"heatmap.later":`Later`,"heatmap.date":`{year}-{month}-{day}`,"heatmap.none":`No data`,"heatmap.future":`Not yet`,"heatmap.zero":`Done 0/{total} (0%)`,"heatmap.rate":`{band} · done {done}/{total} ({percent}%)`,"heatmap.band.low":`Low`,"heatmap.band.mid":`Medium`,"heatmap.band.high":`High`,"heatmap.legend.none":`No data`,"heatmap.legend.zero":`0`,"heatmap.legend.low":`Low`,"heatmap.legend.mid":`Medium`,"heatmap.legend.high":`High`,"weekday.0":`Sunday`,"weekday.1":`Monday`,"weekday.2":`Tuesday`,"weekday.3":`Wednesday`,"weekday.4":`Thursday`,"weekday.5":`Friday`,"weekday.6":`Saturday`,"weekday.short.0":`Sun`,"weekday.short.1":`Mon`,"weekday.short.2":`Tue`,"weekday.short.3":`Wed`,"weekday.short.4":`Thu`,"weekday.short.5":`Fri`,"weekday.short.6":`Sat`,"heatmap.month":`Month {month}`,"board.reset":`Reset the board`,dash:`—`};function Pr(e,t){return{...Nr,...e,...t}}let Fr={panel:`Workbench`,"nav.tasks":`タスク`,"nav.stats":`統計`,"nav.inspiration":`アイデア`,"header.previous":`前へ`,"header.next":`次へ`,"header.today":`今日`,"header.sync":`同期`,"header.clear":`消去`,"column.must":`必須`,"column.optional":`受信箱`,"column.progress":`必須 {percent}%`,"column.progressEmpty":`この日に必須はありません`,"add.must":`必須を追加して Enter`,"add.optional":`受信箱に追加して Enter`,"empty.column":`この列は空です。`,"empty.filtered":`一致するタスクはありません。`,"recurrence.daily":`毎日`,"recurrence.weekday":`平日`,"menu.edit":`編集`,"menu.decompose":`分解`,"menu.standardize":`題名を整える`,"menu.classify":`分類`,"menu.dissolve":`グループ解除`,"status.classifying":`分類中`,"status.standardizing":`題名を整えています`,"status.classifyFailed":`分類できませんでした`,"status.standardizeFailed":`題名を整えられませんでした`,"group.untitled":`名前のないグループ`,"edit.title":`タスクを編集`,"edit.start":`開始日`,"edit.due":`期限`,"edit.clearDue":`期限を消す`,"edit.time":`時刻`,"edit.recurrence":`繰り返し`,"edit.recurrenceNone":`なし`,"edit.recurrenceDaily":`毎日`,"edit.recurrenceWeekday":`平日ごと`,"edit.tagsEmpty":`タグはまだありません。`,"edit.notesEmpty":`メモはまだありません。`,"note.placeholder":`新しいメモ。Enter で保存、Shift+Enter で改行`,"note.delete":`削除`,"note.expand":`展開`,"note.collapse":`折りたたむ`,"edit.inspire":`アイデアへ`,"edit.delete":`削除`,"edit.close":`閉じる`,"sync.title":`同期`,"sync.body":`別の日の未完了の必須タスクを、表示中の日に追加します。同じタスクのままです。`,"sync.count":`未完了 {count} 件`,"sync.sameDay":`元の日は、今見ている日にはできません。`,"sync.none":`この日に未完了タスクはありません。`,"sync.empty":`その日に未完了タスクはありません。`,"sync.preview":`{source} の未完了の必須タスクを {target} に追加します。`,"sync.confirm":`同期`,"clear.prompt":`この日の必須タスクを消去しますか？受信箱には影響しません。`,"clear.confirm":`消去`,"copy.copy":`本文をコピー`,"copy.copied":`コピーしました`,"tags.settings":`タグ設定`,"tags.name":`名前`,"tags.description":`説明`,"tags.add":`タグを追加`,"tags.delete":`タグを削除`,"tags.empty":`タグはまだありません。`,"tags.color":`色`,"tags.color.white":`白`,"tags.color.orange":`橙`,"tags.color.amber":`琥珀`,"tags.color.green":`緑`,"tags.color.cyan":`青`,"tags.color.blue":`青`,"tags.color.violet":`紫`,"tags.color.pink":`桃`,"tags.color.red":`赤`,"pin.pin":`固定`,"pin.unpin":`固定を外す`,"composer.placeholder":`分解したタスクはここに落ちます。Enter で追加`,"inspiration.empty":`アイデアは空です。`,"inspiration.archive":`保管`,"inspiration.restore":`戻す`,"insights.title":`洞察`,"activity.title":`活動`,"insight.rate.module":`完了率`,"insight.rate.caption":`直近 7 日`,"insight.streak.module":`リズム`,"insight.streak.caption":`現在の連続`,"insight.tags.module":`タグ`,"insight.tags.caption":`タグ付きの完了`,"insight.ideas.module":`アイデア`,"insight.ideas.caption":`アイデアページ`,"insight.rate.none":`直近 7 日に必須タスクはありません。`,"insight.rate.body":`直近 7 日で {done} 件完了。その前の 7 日は {previous}、直近 30 日は {recent}。`,"insight.rate.percent":`{percent}%`,"insight.rate.missing":`必須なし`,"insight.streak.body":`活動 {active} 日、現在の連続 {current} 日、最長 {longest} 日。`,"insight.streak.weakest":`完了率が最も低いのは{weekday}です。`,"insight.tags.none":`タグはまだありません。`,"insight.tags.body":`{count} 件完了。`,"insight.tags.stalled":`直近 7 日で進んでいないタグ: {names}。`,"insight.ideas.body":`合計 {total}、通常 {normal}、保管 {archived}。`,"insight.ideas.dwell":`平均滞留 {days} 日。`,"activity.active":`活動日数`,"activity.current":`現在の連続`,"activity.longest":`最長連続`,"activity.unit":`日`,"heatmap.earlier":`より前`,"heatmap.later":`より近く`,"heatmap.date":`{year}年{month}月{day}日`,"heatmap.none":`データなし`,"heatmap.future":`まだ先`,"heatmap.zero":`完了 0/{total}（0%）`,"heatmap.rate":`{band} · 完了 {done}/{total}（{percent}%）`,"heatmap.band.low":`低い`,"heatmap.band.mid":`中`,"heatmap.band.high":`高い`,"heatmap.legend.none":`データなし`,"heatmap.legend.zero":`0`,"heatmap.legend.low":`低`,"heatmap.legend.mid":`中`,"heatmap.legend.high":`高`,"weekday.0":`日曜`,"weekday.1":`月曜`,"weekday.2":`火曜`,"weekday.3":`水曜`,"weekday.4":`木曜`,"weekday.5":`金曜`,"weekday.6":`土曜`,"weekday.short.0":`日`,"weekday.short.1":`月`,"weekday.short.2":`火`,"weekday.short.3":`水`,"weekday.short.4":`木`,"weekday.short.5":`金`,"weekday.short.6":`土`,"heatmap.month":`{month}月`,"board.reset":`ボードをリセット`,dash:`—`};function Ir(e){let t={};for(let n=0;n<24;n+=1)t[`quote.${n}`]=`${e} ${n}`;return t}let Lr=Pr(Ir(`今日の一言`),Fr),Rr={...Fr,panel:`Workbench`,"nav.tasks":`Tareas`,"nav.stats":`Estadísticas`,"nav.inspiration":`Ideas`,"header.previous":`Anterior`,"header.next":`Siguiente`,"header.today":`Hoy`,"header.sync":`Sincronizar`,"header.clear":`Vaciar`,"column.must":`Imprescindible`,"column.optional":`Bandeja de entrada`,"column.progress":`Imprescindibles al {percent}%`,"column.progressEmpty":`Este día no tiene imprescindibles`,"add.must":`Añade un imprescindible y pulsa Intro`,"add.optional":`Añade a la bandeja de entrada y pulsa Intro`,"empty.column":`Esta columna está vacía.`,"empty.filtered":`No hay tareas que coincidan.`,"recurrence.daily":`Cada día`,"recurrence.weekday":`Laborables`,"menu.edit":`Editar`,"menu.decompose":`Desglosar`,"menu.standardize":`Ordenar título`,"menu.classify":`Clasificar`,"menu.dissolve":`Desagrupar`,"status.classifying":`Clasificando`,"status.standardizing":`Ordenando el título`,"status.classifyFailed":`No se pudo clasificar`,"status.standardizeFailed":`No se pudo ordenar el título`,"group.untitled":`Grupo sin nombre`,"edit.title":`Editar tarea`,"edit.start":`Inicio`,"edit.due":`Límite`,"edit.clearDue":`Quitar la fecha límite`,"edit.time":`Hora`,"edit.recurrence":`Repetición`,"edit.recurrenceNone":`Ninguna`,"edit.recurrenceDaily":`Cada día`,"edit.recurrenceWeekday":`Cada día laborable`,"edit.tagsEmpty":`Todavía no hay etiquetas.`,"edit.notesEmpty":`Todavía no hay notas.`,"note.placeholder":`Nota nueva. Intro para guardar, Mayús+Intro para otra línea`,"note.delete":`Eliminar`,"note.expand":`Expandir`,"note.collapse":`Contraer`,"edit.inspire":`Mover a ideas`,"edit.delete":`Eliminar`,"edit.close":`Cerrar`,"sync.title":`Sincronizar`,"sync.body":`Trae las tareas imprescindibles sin terminar de otro día al día que estás viendo. Siguen siendo las mismas.`,"sync.count":`{count} sin terminar`,"sync.sameDay":`El origen no puede ser el día que estás viendo.`,"sync.none":`Este día no tiene tareas sin terminar.`,"sync.empty":`Ese día no tiene tareas sin terminar.`,"sync.preview":`Traer imprescindibles sin terminar de {source} a {target}.`,"sync.confirm":`Sincronizar`,"clear.prompt":`¿Vaciar las tareas imprescindibles de esta fecha? La bandeja de entrada no cambia.`,"clear.confirm":`Vaciar`,"copy.copy":`Copiar el texto`,"copy.copied":`Copiado`,"tags.settings":`Ajustes de etiquetas`,"tags.name":`Nombre`,"tags.description":`Descripción`,"tags.add":`Añadir etiqueta`,"tags.delete":`Eliminar etiqueta`,"tags.empty":`Todavía no hay etiquetas.`,"tags.color":`Color`,"tags.color.white":`Blanco`,"tags.color.orange":`Naranja`,"tags.color.amber":`Ámbar`,"tags.color.green":`Verde`,"tags.color.cyan":`Cian`,"tags.color.blue":`Azul`,"tags.color.violet":`Violeta`,"tags.color.pink":`Rosa`,"tags.color.red":`Rojo`,"pin.pin":`Fijar`,"pin.unpin":`Quitar`,"composer.placeholder":`Las tareas desglosadas caen aquí. Intro para añadirlas`,"inspiration.empty":`No hay ideas.`,"inspiration.archive":`Archivar`,"inspiration.restore":`Restaurar`,"insights.title":`Perspectiva`,"activity.title":`Actividad`,"insight.rate.module":`Tendencia`,"insight.rate.caption":`Últimos 7 días`,"insight.streak.module":`Ritmo`,"insight.streak.caption":`Racha actual`,"insight.tags.module":`Etiquetas`,"insight.tags.caption":`Tareas con etiqueta hechas`,"insight.ideas.module":`Ideas`,"insight.ideas.caption":`En ideas`,"insight.rate.none":`No hay imprescindibles en los últimos 7 días.`,"insight.rate.body":`Terminaste {done} en los últimos 7 días. Los 7 anteriores {previous}, los últimos 30 {recent}.`,"insight.rate.percent":`{percent}%`,"insight.rate.missing":`Sin imprescindibles`,"insight.streak.body":`{active} días activos, racha actual {current}, racha más larga {longest}.`,"insight.streak.weakest":`La tasa más baja es el {weekday}.`,"insight.tags.none":`Todavía no hay etiquetas.`,"insight.tags.body":`Terminaste {count}.`,"insight.tags.stalled":`Sin avance en 7 días: {names}.`,"insight.ideas.body":`{total} en total, {normal} activas, {archived} archivadas.`,"insight.ideas.dwell":`Permanencia media {days} días.`,"activity.active":`Días activos`,"activity.current":`Racha actual`,"activity.longest":`Racha más larga`,"activity.unit":`días`,"heatmap.earlier":`Antes`,"heatmap.later":`Más cerca`,"heatmap.date":`{day}/{month}/{year}`,"heatmap.none":`Sin datos`,"heatmap.future":`Todavía no`,"heatmap.zero":`Hecho 0/{total} (0%)`,"heatmap.rate":`{band} · hecho {done}/{total} ({percent}%)`,"heatmap.band.low":`Baja`,"heatmap.band.mid":`Media`,"heatmap.band.high":`Alta`,"heatmap.legend.none":`Sin datos`,"heatmap.legend.zero":`0`,"heatmap.legend.low":`Baja`,"heatmap.legend.mid":`Media`,"heatmap.legend.high":`Alta`,"weekday.0":`domingo`,"weekday.1":`lunes`,"weekday.2":`martes`,"weekday.3":`miércoles`,"weekday.4":`jueves`,"weekday.5":`viernes`,"weekday.6":`sábado`,"weekday.short.0":`D`,"weekday.short.1":`L`,"weekday.short.2":`M`,"weekday.short.3":`X`,"weekday.short.4":`J`,"weekday.short.5":`V`,"weekday.short.6":`S`,"heatmap.month":`Mes {month}`,"board.reset":`Restablecer el tablero`,dash:`—`},zr=Pr(Ir(`Frase`),Rr),Br={...Rr,panel:`Workbench`,"nav.tasks":`Tâches`,"nav.stats":`Stats`,"nav.inspiration":`Idées`,"header.previous":`Précédent`,"header.next":`Suivant`,"header.today":`Aujourd’hui`,"header.sync":`Synchroniser`,"header.clear":`Vider`,"column.must":`Indispensable`,"column.optional":`Boîte de réception`,"column.progress":`Indispensables à {percent} %`,"column.progressEmpty":`Aucun indispensable ce jour`,"add.must":`Ajouter un indispensable, puis Entrée`,"add.optional":`Ajouter à la boîte de réception, puis Entrée`,"empty.column":`Cette colonne est vide.`,"empty.filtered":`Aucune tâche correspondante.`,"recurrence.daily":`Chaque jour`,"recurrence.weekday":`Jours ouvrés`,"menu.edit":`Modifier`,"menu.decompose":`Décomposer`,"menu.standardize":`Nettoyer le titre`,"menu.classify":`Classer`,"menu.dissolve":`Dissoudre`,"status.classifying":`Classement`,"status.standardizing":`Nettoyage du titre`,"status.classifyFailed":`Classement impossible`,"status.standardizeFailed":`Titre impossible à nettoyer`,"group.untitled":`Groupe sans nom`,"edit.title":`Modifier la tâche`,"edit.start":`Début`,"edit.due":`Échéance`,"edit.clearDue":`Effacer l’échéance`,"edit.time":`Heure`,"edit.recurrence":`Répétition`,"edit.recurrenceNone":`Aucune`,"edit.recurrenceDaily":`Chaque jour`,"edit.recurrenceWeekday":`Chaque jour ouvré`,"edit.tagsEmpty":`Pas encore d’étiquette.`,"edit.notesEmpty":`Pas encore de note.`,"note.placeholder":`Nouvelle note. Entrée pour enregistrer, Maj+Entrée pour une ligne`,"note.delete":`Supprimer`,"note.expand":`Déplier`,"note.collapse":`Replier`,"edit.inspire":`Vers les idées`,"edit.delete":`Supprimer`,"edit.close":`Fermer`,"sync.title":`Synchroniser`,"sync.body":`Amène les tâches indispensables inachevées d’un autre jour sur le jour affiché. Ce sont toujours les mêmes.`,"sync.count":`{count} inachevées`,"sync.sameDay":`La source ne peut pas être le jour affiché.`,"sync.none":`Ce jour n’a aucune tâche inachevée.`,"sync.empty":`Ce jour-là n’a aucune tâche inachevée.`,"sync.preview":`Amener les tâches indispensables inachevées de {source} vers {target}.`,"sync.confirm":`Synchroniser`,"clear.prompt":`Vider les tâches indispensables de cette date ? La boîte de réception reste inchangée.`,"clear.confirm":`Vider`,"copy.copy":`Copier le texte`,"copy.copied":`Copié`,"tags.settings":`Réglages des étiquettes`,"tags.name":`Nom`,"tags.description":`Description`,"tags.add":`Ajouter une étiquette`,"tags.delete":`Supprimer l’étiquette`,"tags.empty":`Pas encore d’étiquette.`,"tags.color":`Couleur`,"tags.color.white":`Blanc`,"tags.color.orange":`Orange`,"tags.color.amber":`Ambre`,"tags.color.green":`Vert`,"tags.color.cyan":`Cyan`,"tags.color.blue":`Bleu`,"tags.color.violet":`Violet`,"tags.color.pink":`Rose`,"tags.color.red":`Rouge`,"pin.pin":`Épingler`,"pin.unpin":`Retirer`,"composer.placeholder":`Les tâches décomposées arrivent ici. Entrée pour les ajouter`,"inspiration.empty":`Aucune idée.`,"inspiration.archive":`Archiver`,"inspiration.restore":`Restaurer`,"insights.title":`Lecture`,"activity.title":`Activité`,"insight.rate.module":`Tendance`,"insight.rate.caption":`7 derniers jours`,"insight.streak.module":`Rythme`,"insight.streak.caption":`Série en cours`,"insight.tags.module":`Étiquettes`,"insight.tags.caption":`Tâches étiquetées finies`,"insight.ideas.module":`Idées`,"insight.ideas.caption":`Dans les idées`,"insight.rate.none":`Aucun indispensable sur les 7 derniers jours.`,"insight.rate.body":`{done} terminées sur 7 jours. 7 jours d’avant {previous}, 30 derniers jours {recent}.`,"insight.rate.percent":`{percent} %`,"insight.rate.missing":`Aucun indispensable`,"insight.streak.body":`{active} jours actifs, série en cours {current}, plus longue série {longest}.`,"insight.streak.weakest":`Le taux le plus bas est {weekday}.`,"insight.tags.none":`Pas encore d’étiquette.`,"insight.tags.body":`{count} terminées.`,"insight.tags.stalled":`Sans progrès sur 7 jours : {names}.`,"insight.ideas.body":`{total} au total, {normal} actives, {archived} archivées.`,"insight.ideas.dwell":`Séjour moyen {days} jours.`,"activity.active":`Jours actifs`,"activity.current":`Série en cours`,"activity.longest":`Plus longue série`,"activity.unit":`jours`,"heatmap.earlier":`Plus tôt`,"heatmap.later":`Plus près`,"heatmap.date":`{day}/{month}/{year}`,"heatmap.none":`Aucune donnée`,"heatmap.future":`Pas encore`,"heatmap.zero":`Fait 0/{total} (0 %)`,"heatmap.rate":`{band} · fait {done}/{total} ({percent} %)`,"heatmap.band.low":`Bas`,"heatmap.band.mid":`Moyen`,"heatmap.band.high":`Haut`,"heatmap.legend.none":`Aucune donnée`,"heatmap.legend.zero":`0`,"heatmap.legend.low":`Bas`,"heatmap.legend.mid":`Moyen`,"heatmap.legend.high":`Haut`,"weekday.0":`dimanche`,"weekday.1":`lundi`,"weekday.2":`mardi`,"weekday.3":`mercredi`,"weekday.4":`jeudi`,"weekday.5":`vendredi`,"weekday.6":`samedi`,"weekday.short.0":`D`,"weekday.short.1":`L`,"weekday.short.2":`M`,"weekday.short.3":`M`,"weekday.short.4":`J`,"weekday.short.5":`V`,"weekday.short.6":`S`,"heatmap.month":`Mois {month}`,"board.reset":`Réinitialiser le tableau`,dash:`—`},Vr=Pr(Ir(`Phrase`),Br),Hr={...Br,panel:`Workbench`,"nav.tasks":`Aufgaben`,"nav.stats":`Statistik`,"nav.inspiration":`Ideen`,"header.previous":`Zurück`,"header.next":`Weiter`,"header.today":`Heute`,"header.sync":`Abgleichen`,"header.clear":`Leeren`,"column.must":`Pflicht`,"column.optional":`Posteingang`,"column.progress":`Pflicht zu {percent} %`,"column.progressEmpty":`An diesem Tag gibt es keine Pflicht`,"add.must":`Pflicht hinzufügen, dann Eingabe`,"add.optional":`Zum Posteingang hinzufügen, dann Eingabe`,"empty.column":`Diese Spalte ist leer.`,"empty.filtered":`Keine passenden Aufgaben.`,"recurrence.daily":`Täglich`,"recurrence.weekday":`Werktage`,"menu.edit":`Bearbeiten`,"menu.decompose":`Zerlegen`,"menu.standardize":`Titel ordnen`,"menu.classify":`Einordnen`,"menu.dissolve":`Auflösen`,"status.classifying":`Wird eingeordnet`,"status.standardizing":`Titel wird geordnet`,"status.classifyFailed":`Einordnen fehlgeschlagen`,"status.standardizeFailed":`Titel ordnen fehlgeschlagen`,"group.untitled":`Gruppe ohne Namen`,"edit.title":`Aufgabe bearbeiten`,"edit.start":`Beginn`,"edit.due":`Fällig`,"edit.clearDue":`Fälligkeit löschen`,"edit.time":`Uhrzeit`,"edit.recurrence":`Wiederholung`,"edit.recurrenceNone":`Keine`,"edit.recurrenceDaily":`Täglich`,"edit.recurrenceWeekday":`Jeden Werktag`,"edit.tagsEmpty":`Noch keine Schlagwörter.`,"edit.notesEmpty":`Noch keine Notizen.`,"note.placeholder":`Neue Notiz. Eingabe speichert, Umschalt+Eingabe macht eine Zeile`,"note.delete":`Löschen`,"note.expand":`Aufklappen`,"note.collapse":`Zuklappen`,"edit.inspire":`Zu den Ideen`,"edit.delete":`Löschen`,"edit.close":`Schließen`,"sync.title":`Abgleichen`,"sync.body":`Holt unerledigte Pflichtaufgaben eines anderen Tages auf den angezeigten Tag. Es bleiben dieselben Aufgaben.`,"sync.count":`{count} unerledigt`,"sync.sameDay":`Die Quelle darf nicht der angezeigte Tag sein.`,"sync.none":`Dieser Tag hat keine unerledigten Aufgaben.`,"sync.empty":`Jener Tag hat keine unerledigten Aufgaben.`,"sync.preview":`Unerledigte Pflichtaufgaben von {source} nach {target} holen.`,"sync.confirm":`Abgleichen`,"clear.prompt":`Pflichtaufgaben dieses Datums leeren? Der Posteingang bleibt unverändert.`,"clear.confirm":`Leeren`,"copy.copy":`Text kopieren`,"copy.copied":`Kopiert`,"tags.settings":`Schlagwörter`,"tags.name":`Name`,"tags.description":`Beschreibung`,"tags.add":`Schlagwort hinzufügen`,"tags.delete":`Schlagwort löschen`,"tags.empty":`Noch keine Schlagwörter.`,"tags.color":`Farbe`,"tags.color.white":`Weiß`,"tags.color.orange":`Orange`,"tags.color.amber":`Bernstein`,"tags.color.green":`Grün`,"tags.color.cyan":`Cyan`,"tags.color.blue":`Blau`,"tags.color.violet":`Violett`,"tags.color.pink":`Rosa`,"tags.color.red":`Rot`,"pin.pin":`Anheften`,"pin.unpin":`Lösen`,"composer.placeholder":`Zerlegte Aufgaben landen hier. Eingabe fügt sie hinzu`,"inspiration.empty":`Keine Ideen.`,"inspiration.archive":`Archivieren`,"inspiration.restore":`Zurückholen`,"insights.title":`Einblick`,"activity.title":`Aktivität`,"insight.rate.module":`Trend`,"insight.rate.caption":`Letzte 7 Tage`,"insight.streak.module":`Rhythmus`,"insight.streak.caption":`Aktuelle Serie`,"insight.tags.module":`Schlagwörter`,"insight.tags.caption":`Erledigte markierte Aufgaben`,"insight.ideas.module":`Ideen`,"insight.ideas.caption":`Auf der Ideenseite`,"insight.rate.none":`Keine Pflichtaufgaben in den letzten 7 Tagen.`,"insight.rate.body":`{done} in den letzten 7 Tagen erledigt. Die 7 davor {previous}, die letzten 30 {recent}.`,"insight.rate.percent":`{percent} %`,"insight.rate.missing":`Keine Pflicht`,"insight.streak.body":`{active} aktive Tage, aktuelle Serie {current}, längste Serie {longest}.`,"insight.streak.weakest":`Die niedrigste Quote hat {weekday}.`,"insight.tags.none":`Noch keine Schlagwörter.`,"insight.tags.body":`{count} erledigt.`,"insight.tags.stalled":`Seit 7 Tagen ohne Fortschritt: {names}.`,"insight.ideas.body":`{total} gesamt, {normal} aktiv, {archived} archiviert.`,"insight.ideas.dwell":`Mittlere Verweildauer {days} Tage.`,"activity.active":`Aktive Tage`,"activity.current":`Aktuelle Serie`,"activity.longest":`Längste Serie`,"activity.unit":`Tage`,"heatmap.earlier":`Früher`,"heatmap.later":`Näher`,"heatmap.date":`{day}.{month}.{year}`,"heatmap.none":`Keine Daten`,"heatmap.future":`Noch nicht`,"heatmap.zero":`Erledigt 0/{total} (0 %)`,"heatmap.rate":`{band} · erledigt {done}/{total} ({percent} %)`,"heatmap.band.low":`Niedrig`,"heatmap.band.mid":`Mittel`,"heatmap.band.high":`Hoch`,"heatmap.legend.none":`Keine Daten`,"heatmap.legend.zero":`0`,"heatmap.legend.low":`Niedrig`,"heatmap.legend.mid":`Mittel`,"heatmap.legend.high":`Hoch`,"weekday.0":`Sonntag`,"weekday.1":`Montag`,"weekday.2":`Dienstag`,"weekday.3":`Mittwoch`,"weekday.4":`Donnerstag`,"weekday.5":`Freitag`,"weekday.6":`Samstag`,"weekday.short.0":`So`,"weekday.short.1":`Mo`,"weekday.short.2":`Di`,"weekday.short.3":`Mi`,"weekday.short.4":`Do`,"weekday.short.5":`Fr`,"weekday.short.6":`Sa`,"heatmap.month":`Monat {month}`,"board.reset":`Tafel zurücksetzen`,dash:`—`},Ur=Pr(Ir(`Satz`),Hr),Wr={...Hr,panel:`Workbench`,"nav.tasks":`Задачи`,"nav.stats":`Статистика`,"nav.inspiration":`Идеи`,"header.previous":`Назад`,"header.next":`Дальше`,"header.today":`Сегодня`,"header.sync":`Перенести`,"header.clear":`Очистить`,"column.must":`Обязательно`,"column.optional":`Входящие`,"column.progress":`Обязательные {percent}%`,"column.progressEmpty":`В этот день нет обязательных`,"add.must":`Добавьте обязательное и нажмите Enter`,"add.optional":`Добавьте задачу во входящие и нажмите Enter`,"empty.column":`Этот столбец пуст.`,"empty.filtered":`Нет подходящих задач.`,"recurrence.daily":`Каждый день`,"recurrence.weekday":`Будни`,"menu.edit":`Изменить`,"menu.decompose":`Разобрать`,"menu.standardize":`Причесать название`,"menu.classify":`Классифицировать`,"menu.dissolve":`Распустить`,"status.classifying":`Классификация`,"status.standardizing":`Название причёсывается`,"status.classifyFailed":`Не удалось классифицировать`,"status.standardizeFailed":`Не удалось причесать название`,"group.untitled":`Группа без имени`,"edit.title":`Изменить задачу`,"edit.start":`Начало`,"edit.due":`Срок`,"edit.clearDue":`Убрать срок`,"edit.time":`Время`,"edit.recurrence":`Повтор`,"edit.recurrenceNone":`Нет`,"edit.recurrenceDaily":`Каждый день`,"edit.recurrenceWeekday":`Каждый будний день`,"edit.tagsEmpty":`Меток пока нет.`,"edit.notesEmpty":`Заметок пока нет.`,"note.placeholder":`Новая заметка. Enter сохраняет, Shift+Enter переносит строку`,"note.delete":`Удалить`,"note.expand":`Развернуть`,"note.collapse":`Свернуть`,"edit.inspire":`В идеи`,"edit.delete":`Удалить`,"edit.close":`Закрыть`,"sync.title":`Перенести`,"sync.body":`Добавляет незавершённые обязательные задачи с другого дня в просматриваемый. Это те же задачи.`,"sync.count":`Незавершено: {count}`,"sync.sameDay":`Источник не может быть просматриваемым днём.`,"sync.none":`В этот день нет незавершённых задач.`,"sync.empty":`В тот день нет незавершённых задач.`,"sync.preview":`Перенести незавершённые обязательные задачи с {source} на {target}.`,"sync.confirm":`Перенести`,"clear.prompt":`Очистить обязательные задачи за эту дату? Входящие не изменятся.`,"clear.confirm":`Очистить`,"copy.copy":`Копировать текст`,"copy.copied":`Скопировано`,"tags.settings":`Метки`,"tags.name":`Имя`,"tags.description":`Описание`,"tags.add":`Добавить метку`,"tags.delete":`Удалить метку`,"tags.empty":`Меток пока нет.`,"tags.color":`Цвет`,"tags.color.white":`Белый`,"tags.color.orange":`Оранжевый`,"tags.color.amber":`Янтарный`,"tags.color.green":`Зелёный`,"tags.color.cyan":`Бирюзовый`,"tags.color.blue":`Синий`,"tags.color.violet":`Фиолетовый`,"tags.color.pink":`Розовый`,"tags.color.red":`Красный`,"pin.pin":`Закрепить`,"pin.unpin":`Открепить`,"composer.placeholder":`Разобранные задачи падают сюда. Enter добавляет их`,"inspiration.empty":`Идей нет.`,"inspiration.archive":`В архив`,"inspiration.restore":`Вернуть`,"insights.title":`Обзор`,"activity.title":`Активность`,"insight.rate.module":`Тренд`,"insight.rate.caption":`Последние 7 дней`,"insight.streak.module":`Ритм`,"insight.streak.caption":`Текущая серия`,"insight.tags.module":`Метки`,"insight.tags.caption":`Завершённые с меткой`,"insight.ideas.module":`Идеи`,"insight.ideas.caption":`На странице идей`,"insight.rate.none":`За последние 7 дней нет обязательных задач.`,"insight.rate.body":`За 7 дней завершено {done}. Предыдущие 7 дней {previous}, последние 30 {recent}.`,"insight.rate.percent":`{percent}%`,"insight.rate.missing":`Нет обязательных`,"insight.streak.body":`Активных дней {active}, текущая серия {current}, самая длинная {longest}.`,"insight.streak.weakest":`Самая низкая доля у {weekday}.`,"insight.tags.none":`Меток пока нет.`,"insight.tags.body":`Завершено {count}.`,"insight.tags.stalled":`Без движения за 7 дней: {names}.`,"insight.ideas.body":`Всего {total}, обычных {normal}, в архиве {archived}.`,"insight.ideas.dwell":`Средняя задержка {days} дн.`,"activity.active":`Активные дни`,"activity.current":`Текущая серия`,"activity.longest":`Самая длинная серия`,"activity.unit":`дн.`,"heatmap.earlier":`Раньше`,"heatmap.later":`Ближе`,"heatmap.date":`{day}.{month}.{year}`,"heatmap.none":`Нет данных`,"heatmap.future":`Ещё не наступил`,"heatmap.zero":`Готово 0/{total} (0%)`,"heatmap.rate":`{band} · готово {done}/{total} ({percent}%)`,"heatmap.band.low":`Низкая`,"heatmap.band.mid":`Средняя`,"heatmap.band.high":`Высокая`,"heatmap.legend.none":`Нет данных`,"heatmap.legend.zero":`0`,"heatmap.legend.low":`Низкая`,"heatmap.legend.mid":`Средняя`,"heatmap.legend.high":`Высокая`,"weekday.0":`воскресенье`,"weekday.1":`понедельник`,"weekday.2":`вторник`,"weekday.3":`среда`,"weekday.4":`четверг`,"weekday.5":`пятница`,"weekday.6":`суббота`,"weekday.short.0":`вс`,"weekday.short.1":`пн`,"weekday.short.2":`вт`,"weekday.short.3":`ср`,"weekday.short.4":`чт`,"weekday.short.5":`пт`,"weekday.short.6":`сб`,"heatmap.month":`Месяц {month}`,"board.reset":`Сбросить доску`,dash:`—`},Gr=Pr(Ir(`Фраза`),Wr),Kr={...Wr,panel:`Tarefas`,"nav.tasks":`Tarefas`,"nav.stats":`Estatísticas`,"nav.inspiration":`Ideias`,"header.previous":`Anterior`,"header.next":`Seguinte`,"header.today":`Hoje`,"header.sync":`Sincronizar`,"header.clear":`Limpar`,"column.must":`Obrigatório`,"column.optional":`Caixa de entrada`,"column.progress":`Obrigatórios a {percent}%`,"column.progressEmpty":`Este dia não tem obrigatórios`,"add.must":`Adicione um obrigatório e prima Enter`,"add.optional":`Adicione à caixa de entrada e prima Enter`,"empty.column":`Esta coluna está vazia.`,"empty.filtered":`Nenhuma tarefa corresponde.`,"recurrence.daily":`Todos os dias`,"recurrence.weekday":`Dias úteis`,"menu.edit":`Editar`,"menu.decompose":`Dividir`,"menu.standardize":`Arrumar o título`,"menu.classify":`Classificar`,"menu.dissolve":`Desagrupar`,"status.classifying":`A classificar`,"status.standardizing":`A arrumar o título`,"status.classifyFailed":`Não foi possível classificar`,"status.standardizeFailed":`Não foi possível arrumar o título`,"group.untitled":`Grupo sem nome`,"edit.title":`Editar tarefa`,"edit.start":`Início`,"edit.due":`Prazo`,"edit.clearDue":`Limpar o prazo`,"edit.time":`Hora`,"edit.recurrence":`Repetição`,"edit.recurrenceNone":`Nenhuma`,"edit.recurrenceDaily":`Todos os dias`,"edit.recurrenceWeekday":`Cada dia útil`,"edit.tagsEmpty":`Ainda não há etiquetas.`,"edit.notesEmpty":`Ainda não há notas.`,"note.placeholder":`Nota nova. Enter grava, Shift+Enter muda de linha`,"note.delete":`Apagar`,"note.expand":`Expandir`,"note.collapse":`Recolher`,"edit.inspire":`Para as ideias`,"edit.delete":`Apagar`,"edit.close":`Fechar`,"sync.title":`Sincronizar`,"sync.body":`Traz as tarefas obrigatórias por fazer de outro dia para o dia que está a ver. Continuam a ser as mesmas.`,"sync.count":`{count} por fazer`,"sync.sameDay":`A origem não pode ser o dia que está a ver.`,"sync.none":`Este dia não tem tarefas por fazer.`,"sync.empty":`Esse dia não tem tarefas por fazer.`,"sync.preview":`Trazer tarefas obrigatórias por fazer de {source} para {target}.`,"sync.confirm":`Sincronizar`,"clear.prompt":`Limpar as tarefas obrigatórias desta data? A caixa de entrada não muda.`,"clear.confirm":`Limpar`,"copy.copy":`Copiar o texto`,"copy.copied":`Copiado`,"tags.settings":`Etiquetas`,"tags.name":`Nome`,"tags.description":`Descrição`,"tags.add":`Adicionar etiqueta`,"tags.delete":`Apagar etiqueta`,"tags.empty":`Ainda não há etiquetas.`,"tags.color":`Cor`,"tags.color.white":`Branco`,"tags.color.orange":`Laranja`,"tags.color.amber":`Âmbar`,"tags.color.green":`Verde`,"tags.color.cyan":`Ciano`,"tags.color.blue":`Azul`,"tags.color.violet":`Violeta`,"tags.color.pink":`Rosa`,"tags.color.red":`Vermelho`,"pin.pin":`Fixar`,"pin.unpin":`Soltar`,"composer.placeholder":`As tarefas divididas caem aqui. Enter adiciona-as`,"inspiration.empty":`Não há ideias.`,"inspiration.archive":`Arquivar`,"inspiration.restore":`Restaurar`,"insights.title":`Leitura`,"activity.title":`Atividade`,"insight.rate.module":`Tendência`,"insight.rate.caption":`Últimos 7 dias`,"insight.streak.module":`Ritmo`,"insight.streak.caption":`Série atual`,"insight.tags.module":`Etiquetas`,"insight.tags.caption":`Tarefas com etiqueta feitas`,"insight.ideas.module":`Ideias`,"insight.ideas.caption":`Na página de ideias`,"insight.rate.none":`Não há obrigatórios nos últimos 7 dias.`,"insight.rate.body":`Concluiu {done} nos últimos 7 dias. Os 7 anteriores {previous}, os últimos 30 {recent}.`,"insight.rate.percent":`{percent}%`,"insight.rate.missing":`Sem obrigatórios`,"insight.streak.body":`{active} dias ativos, série atual {current}, série mais longa {longest}.`,"insight.streak.weakest":`A taxa mais baixa é {weekday}.`,"insight.tags.none":`Ainda não há etiquetas.`,"insight.tags.body":`Concluiu {count}.`,"insight.tags.stalled":`Sem avanço em 7 dias: {names}.`,"insight.ideas.body":`{total} no total, {normal} ativas, {archived} arquivadas.`,"insight.ideas.dwell":`Permanência média {days} dias.`,"activity.active":`Dias ativos`,"activity.current":`Série atual`,"activity.longest":`Série mais longa`,"activity.unit":`dias`,"heatmap.earlier":`Mais cedo`,"heatmap.later":`Mais perto`,"heatmap.date":`{day}/{month}/{year}`,"heatmap.none":`Sem dados`,"heatmap.future":`Ainda não`,"heatmap.zero":`Feito 0/{total} (0%)`,"heatmap.rate":`{band} · feito {done}/{total} ({percent}%)`,"heatmap.band.low":`Baixa`,"heatmap.band.mid":`Média`,"heatmap.band.high":`Alta`,"heatmap.legend.none":`Sem dados`,"heatmap.legend.zero":`0`,"heatmap.legend.low":`Baixa`,"heatmap.legend.mid":`Média`,"heatmap.legend.high":`Alta`,"weekday.0":`domingo`,"weekday.1":`segunda`,"weekday.2":`terça`,"weekday.3":`quarta`,"weekday.4":`quinta`,"weekday.5":`sexta`,"weekday.6":`sábado`,"weekday.short.0":`D`,"weekday.short.1":`S`,"weekday.short.2":`T`,"weekday.short.3":`Q`,"weekday.short.4":`Q`,"weekday.short.5":`S`,"weekday.short.6":`S`,"heatmap.month":`Mês {month}`,"board.reset":`Repor o quadro`,dash:`—`},qr=Pr(Ir(`Frase`),Kr);function Jr(e){if(!e||e.isCollapsed||e.rangeCount!==1)return null;let t=e.getRangeAt(0),n=e=>e.nodeType===1?e:e.parentElement,r=e=>{let t=n(e);return!t||t.closest(`[data-text-interaction-exclude], [hidden], [inert], input, textarea, [contenteditable=true]`)?null:t.closest(`[data-text-interaction-source]`)},i=r(t.startContainer);if(!i||i!==r(t.endContainer))return null;let a=i.closest(`[data-chat-flow]`),o=t.toString();return a&&o.trim()?{flow:a,range:t,text:o}:null}function Yr(e,t,n,r,i){if(n>i.right-i.left||r>i.bottom-i.top)return null;if(t){let e=t.top+(t.height-r)/2,a=[t.right+8,t.left-n-8].find(e=>e>=i.left&&e+n<=i.right);if(a!==void 0&&e>=i.top&&e+r<=i.bottom)return{left:a,top:e}}let a=Math.max(i.left,Math.min(i.right-n,e.left+(e.width-n)/2)),o=(t?[Math.max(e.bottom,t.bottom)+8,Math.min(e.top,t.top)-8-r]:[e.top-r-8,e.bottom+8]).find(e=>e>=i.top&&e+r<=i.bottom);return o===void 0?null:{left:a,top:o}}function Xr(e,t){let n=e.defaultView;if(!n)return()=>{};let r=new AbortController,{signal:i}=r,a=e.createElement(`button`);a.className=`dsh-auto-todo-selection-button`,a.type=`button`,a.hidden=!0;let o=e.createElement(`dialog`);o.className=`dsh-auto-todo-selection-dialog`;let s=e.createElement(`form`),c=e.createElement(`h2`);c.id=`dsh-auto-todo-selection-heading`,o.setAttribute(`aria-labelledby`,c.id);let l=e.createElement(`textarea`);l.rows=4,l.required=!0;let u=e.createElement(`p`);u.setAttribute(`role`,`alert`),u.hidden=!0;let d=e.createElement(`div`),f=e.createElement(`button`);f.type=`button`;let p=e.createElement(`button`);p.type=`submit`,d.append(f,p),s.append(c,l,u,d),o.append(s);let m=e.createElement(`div`);m.className=`dsh-auto-todo-selection-notice`,m.setAttribute(`role`,`status`),e.body.append(a,o,m);let h=!1,g,_,v,y=!1,b=0,x=0,S,C=null,w=new MutationObserver(()=>E());function T(){if(b=0,v!==void 0)return;a.hidden=!0,g=void 0;let r=t.currentSession(),i=!h&&!o.open&&r?Jr(e.getSelection()):null,s=i?i.flow:null;if(C!==s&&(w.disconnect(),C=s,s&&w.observe(s,{attributes:!0,childList:!0,subtree:!0,attributeFilter:[`aria-hidden`,`style`,`hidden`]})),!i||!r)return;let c=i.flow.getBoundingClientRect(),l=i.flow.closest(`[data-conversation-scroll]`)?.getBoundingClientRect(),u=i.flow.closest(`[data-conversation-scroll]`)?.querySelector(`[data-composer-seat]`)?.getBoundingClientRect(),d={left:Math.max(8,c.left,l?.left??0),right:Math.min(n.innerWidth-8,c.right,l?.right??1/0),top:Math.max(8,l?.top??0),bottom:Math.min(n.innerHeight-8,l?.bottom??1/0,u&&u.height>0?u.top:1/0)},f=Array.from(i.range.getClientRects()).find(e=>e.width>0&&e.height>0&&e.right>d.left&&e.left<d.right&&e.bottom>d.top&&e.top<d.bottom);if(!f)return;let p=i.flow.querySelector(`[data-text-interaction-surface]:not([aria-hidden=true])`)?.querySelector(`button`)?.getBoundingClientRect();a.textContent=t.copy(`open`),a.style.visibility=`hidden`,a.hidden=!1;let m=a.getBoundingClientRect(),_=Yr(f,p&&p.width>0?p:void 0,m.width,m.height,d);a.hidden=!_,_&&(g={session:r,flow:i.flow,text:i.text},a.style.left=_.left+`px`,a.style.top=_.top+`px`),a.style.visibility=``}function E(){b===0&&(b=n.requestAnimationFrame(T))}e.addEventListener(`selectionchange`,E,{signal:i}),e.addEventListener(`pointerdown`,e=>{if(!(!e.isPrimary||e.button!==0||o.open)){if(_=void 0,v=void 0,e.target===a&&g){_=g,v=e.pointerId,e.preventDefault();return}h=!0,E()}},{signal:i,capture:!0});for(let t of[`pointerup`,`pointercancel`])e.addEventListener(t,e=>{e.isPrimary&&(e.pointerId===v&&(v=void 0,(t===`pointercancel`||e.target!==a)&&(_=void 0)),h=!1,E())},{signal:i,capture:!0});return e.addEventListener(`scroll`,E,{signal:i,capture:!0,passive:!0}),n.addEventListener(`resize`,E,{signal:i}),n.addEventListener(`blur`,()=>{h=!1,_=void 0,v=void 0,E()},{signal:i}),a.addEventListener(`click`,n=>{let r=n.detail===0?g:_;_=void 0,!(!r||!r.flow.isConnected||r.session!==t.currentSession()||o.open)&&(S=t.workspaceFor(r.session),c.textContent=t.copy(`open`),l.setAttribute(`aria-label`,t.copy(`title`)),l.value=r.text,p.textContent=t.copy(`confirm`),f.textContent=t.copy(`cancel`),p.disabled=!1,u.hidden=!0,o.showModal(),e.getSelection()?.removeAllRanges(),a.hidden=!0,g=void 0,l.focus(),l.setSelectionRange(l.value.length,l.value.length))},{signal:i}),l.addEventListener(`input`,()=>{p.disabled=!l.value.trim(),u.hidden=!0},{signal:i}),f.addEventListener(`click`,()=>{y||o.close()},{signal:i}),o.addEventListener(`cancel`,e=>{y&&e.preventDefault()},{signal:i}),s.addEventListener(`submit`,async e=>{e.preventDefault();let r=l.value.trim();if(!(y||!r)){y=!0,u.hidden=!0,p.disabled=f.disabled=l.disabled=!0,p.textContent=t.copy(`saving`);try{if(await t.create(r,S),i.aborted)return;o.close(),m.textContent=t.copy(`saved`),n.clearTimeout(x),x=n.setTimeout(()=>{m.textContent=``},3500)}catch{if(i.aborted)return;u.textContent=t.copy(`failed`),u.hidden=!1}finally{y=!1,p.disabled=f.disabled=l.disabled=!1,p.textContent=t.copy(`confirm`)}}},{signal:i}),()=>{r.abort(),w.disconnect(),n.cancelAnimationFrame(b),n.clearTimeout(x),o.open&&o.close(),a.remove(),o.remove(),m.remove()}}var Zr=`.dsh-auto-todo-page,
.dsh-auto-todo-sidebar {
  --paper: var(--dsw-alias-bg-base);
  --card: var(--dsw-alias-bg-layer-1);
  --card-2: var(--dsw-alias-bg-layer-2);
  --well: var(--dsw-alias-interactive-bg-hover);
  --hover: var(--dsw-alias-interactive-bg-hover);
  --line: var(--dsw-alias-border-l2);
  --line-strong: var(--dsw-alias-border-l3);
  --ink: var(--dsw-alias-label-primary);
  --muted: var(--dsw-alias-label-secondary);
  --faint: var(--dsw-alias-label-tertiary);
  --danger: var(--dsw-alias-state-error-primary);
  --time: var(--dsw-alias-state-business-primary);
  display: flex;
  flex-direction: column;
  color: var(--ink);
  font-size: 13px;
  line-height: 18px;
  font-weight: 400;
}

.dsh-auto-todo-page {
  --heat-none: color-mix(in srgb, var(--ink) 7%, var(--card));
  --heat-zero: var(--dsw-static-deepseek-100);
  --heat-low: var(--dsw-static-deepseek-300);
  --heat-mid: var(--dsw-static-deepseek-400);
  --heat-high: var(--dsw-static-deepseek-500);
  min-height: 100%;
  background: var(--paper);
  container-type: inline-size;
}

body[data-ds-dark-theme] .dsh-auto-todo-page {
  --heat-none: #2a2a2a;
  --heat-zero: #1a3358;
  --heat-low: #2f5fbf;
  --heat-mid: #3b6fe8;
  --heat-high: #8eb0f5;
}

.dsh-auto-todo-page button,
.dsh-auto-todo-sidebar button {
  cursor: pointer;
  transition: background 0.18s cubic-bezier(0.22, 1, 0.36, 1), color 0.18s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}

.dsh-auto-todo-page button:disabled {
  cursor: default;
}

.dsh-auto-todo-narrow .dsh-auto-todo-insights {
  grid-template-columns: 1fr;
}

.dsh-auto-todo-switcher {
  display: flex;
  align-items: center;
  gap: 4px;
}

.dsh-auto-todo-switchBtn[aria-current="page"] {
  background: var(--well);
  color: var(--ink);
  font-weight: 600;
}

.dsh-auto-todo-main {
  flex: 1;
  min-width: 0;
  --auto-todo-page-gutter: 24px;
  padding: 20px var(--auto-todo-page-gutter) 28px;
}

/* Keep the board header on the same row as the macOS window controls. */
html[data-platform="darwin"] .dsh-auto-todo-main {
  padding-block-start: 10px;
}

html[data-platform="darwin"] [data-sidebar-collapsed] .dsh-auto-todo-header {
  margin-inline-start: max(0px, calc(var(--dsh-frame-leading-clearance, 160px) - var(--auto-todo-page-gutter)));
}

html[data-platform="darwin"][data-fullscreen] [data-sidebar-collapsed] .dsh-auto-todo-header {
  margin-inline-start: max(0px, calc(var(--dsh-frame-leading-clearance, 84px) - var(--auto-todo-page-gutter)));
}

.dsh-auto-todo-header,
.dsh-auto-todo-dateTools,
.dsh-auto-todo-columnHead,
.dsh-auto-todo-tags,
.dsh-auto-todo-heatNav,
.dsh-auto-todo-legend,
.dsh-auto-todo-activity {
  display: flex;
  align-items: center;
}

.dsh-auto-todo-header {
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.dsh-auto-todo-header h1,
.dsh-auto-todo-main h1,
.dsh-auto-todo-card h2,
.dsh-auto-todo-insight strong,
.dsh-auto-todo-activity strong {
  font-family: "Songti SC", "STSong", Georgia, serif;
}

.dsh-auto-todo-header h1,
.dsh-auto-todo-main h1,
.dsh-auto-todo-card h2 {
  margin: 0;
  font-size: 16px;
  line-height: 22px;
  font-weight: 500;
  letter-spacing: -0.02em;
}

.dsh-auto-todo-dateTools {
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-auto-todo-date {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-variant-numeric: tabular-nums;
}

.dsh-auto-todo-today,
.dsh-auto-todo-tag,
.dsh-auto-todo-tagOn,
.dsh-auto-todo-pin {
  border: 0.5px solid var(--line);
  background: transparent;
  color: inherit;
  font: inherit;
}

.dsh-auto-todo-today {
  height: 28px;
  padding: 0 10px;
  border-radius: 8px;
  corner-shape: round;
}

.dsh-auto-todo-board {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;
}

.dsh-auto-todo-board > .dsh-auto-todo-column {
  padding: 8px 16px;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 12px;
}

.dsh-auto-todo-board > .dsh-auto-todo-column[data-drop-active] {
  border-color: var(--dsw-alias-brand-primary);
  background: var(--card-2);
}

.dsh-auto-todo-columnContent:not([hidden]) {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-auto-todo-inboxToggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 32px;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: start;
}

.dsh-auto-todo-inboxToggle[aria-expanded="false"] svg {
  transform: rotate(-90deg);
}

.dsh-auto-todo-column {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.dsh-auto-todo-columnHead {
  gap: 8px;
  color: var(--muted);
  font-size: 12px;
  line-height: 16px;
}

.dsh-auto-todo-column input,
.dsh-auto-todo-group input,
.dsh-auto-todo-card input {
  width: 100%;
  box-sizing: border-box;
  border: 0.5px solid var(--line);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  padding: 8px 10px;
}

.dsh-auto-todo-list {
  display: flex;
  flex: 1;
  flex-direction: column;
  overflow: auto;
}

.dsh-auto-todo-empty {
  margin: 12px 0;
  color: var(--faint);
}

.dsh-auto-todo-row,
.dsh-auto-todo-group {
  position: relative;
}

.dsh-auto-todo-row {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  min-height: 36px;
  padding: 4px 6px;
  border-bottom: 0.5px solid var(--line);
  border-radius: 8px;
}

.dsh-auto-todo-row[data-task-summary] {
  min-block-size: 56px;
  padding: 8px;
}

.dsh-auto-todo-row[data-task-summary]:hover {
  background: var(--hover);
}

.dsh-auto-todo-row[data-selected] {
  background: var(--dsw-alias-interactive-bg-selected);
  box-shadow: inset 2px 0 var(--dsw-alias-brand-primary);
}

.dsh-auto-todo-row[data-selected]:hover {
  background: var(--dsw-alias-interactive-bg-selected);
}

.dsh-auto-todo-row > .dsh-auto-todo-taskText {
  flex: 1 1 0;
}

.dsh-auto-todo-row[data-task-summary] .dsh-auto-todo-taskTitle {
  font-weight: 600;
}

.dsh-auto-todo-taskAttributes,
.dsh-auto-todo-taskMeta,
.dsh-auto-todo-taskSchedule {
  display: flex;
  align-items: center;
  min-width: 0;
  gap: 4px;
}

.dsh-auto-todo-taskPrimary > :is(button, span) {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-auto-todo-taskAttributes,
.dsh-auto-todo-taskMeta {
  margin-block-start: 4px;
  gap: 8px;
  overflow-x: auto;
  white-space: nowrap;
}

.dsh-auto-todo-taskAttributes > *,
.dsh-auto-todo-taskMeta > .dsh-auto-todo-pill {
  flex-shrink: 0;
}

.dsh-auto-todo-taskSchedule {
  color: var(--muted);
  font-size: 12px;
}

.dsh-auto-todo-taskState {
  --dot-color: var(--muted);
  position: relative;
  display: inline-grid;
  place-items: center;
  flex: none;
  inline-size: 12px;
  block-size: 12px;
  box-sizing: border-box;
  border: 1px solid var(--dot-color);
  border-radius: 50%;
  corner-shape: round;
  color: var(--dot-color);
  font: 700 9px/1 system-ui, sans-serif;
}

.dsh-auto-todo-taskState[data-tone="queued"] { --dot-color: var(--dsw-alias-brand-primary); }
.dsh-auto-todo-taskState[data-tone="running"] { --dot-color: var(--dsw-alias-state-success-primary, #16834f); }
.dsh-auto-todo-taskState[data-tone="waiting"] { --dot-color: var(--dsw-alias-state-warning-primary, #ba6000); }
.dsh-auto-todo-taskState[data-tone="failed"] { --dot-color: var(--danger); }
.dsh-auto-todo-taskState[data-tone="unknown"] { border-style: dashed; }
.dsh-auto-todo-taskState:is([data-tone="queued"], [data-tone="running"], [data-tone="finished"], [data-tone="failed"]) {
  background: var(--dot-color);
  color: var(--paper);
}

.dsh-auto-todo-stateLabel {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.dsh-auto-todo-taskSchedule svg {
  flex: none;
  inline-size: 14px;
  block-size: 14px;
}

.dsh-auto-todo-taskSchedule time {
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.dsh-auto-todo-row[data-draggable="true"] {
  cursor: grab;
}

.dsh-auto-todo-row > span,
.dsh-auto-todo-taskText,
.dsh-auto-todo-taskTitle {
  min-width: 0;
  overflow-wrap: anywhere;
  line-height: 18px;
}

.dsh-auto-todo-row .dsh-auto-todo-taskTitle {
  display: block;
  max-width: 100%;
  padding: 0;
  border: 0;
  border-radius: 2px;
  background: transparent;
  color: inherit;
  cursor: inherit;
  font: inherit;
  text-align: start;
}

.dsh-auto-todo-row:has(> .dsh-auto-todo-runDetails) {
  flex-wrap: wrap;
}

.dsh-auto-todo-priority {
  flex: none;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.dsh-auto-todo-priority[data-priority="P1"] {
  color: var(--danger);
}

.dsh-auto-todo-priority[data-priority="P2"] {
  color: var(--dsw-alias-state-warning-primary, #ba6000);
}

.dsh-auto-todo-priority[data-priority="P3"] {
  color: var(--time);
}

.dsh-auto-todo-row > .dsh-auto-todo-runToggle {
  flex: none;
}

.dsh-auto-todo-runDetails {
  flex: 0 0 100%;
  box-sizing: border-box;
  min-width: 0;
  padding-inline-start: 24px;
  cursor: auto;
  overflow-wrap: anywhere;
}

.dsh-auto-todo-runForm,
.dsh-auto-todo-runForm label {
  display: grid;
  gap: 6px;
  min-width: 0;
}

.dsh-auto-todo-runForm {
  margin-block-end: 6px;
  padding: 10px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--card-2);
}

.dsh-auto-todo-runForm :is(select, textarea) {
  box-sizing: border-box;
  inline-size: 100%;
  min-width: 0;
  padding: 6px 8px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
}

.dsh-auto-todo-runForm textarea {
  resize: vertical;
}

.dsh-auto-todo-runActions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.dsh-auto-todo-runDetails [role="status"] {
  margin: 0 0 4px;
  color: var(--muted);
  font-size: 12px;
}

.dsh-auto-todo-runToggle:focus-visible,
.dsh-auto-todo-runDetails :is(button, textarea, select):focus-visible,
.dsh-auto-todo-taskTitle:focus-visible,
.dsh-auto-todo-taskSection textarea:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: 2px;
}

.dsh-auto-todo-row .dsh-auto-todo-blocked {
  flex: none;
  border-color: var(--danger);
  color: var(--danger);
}

.dsh-auto-todo-box {
  display: grid;
  place-items: center;
  box-sizing: border-box;
  inline-size: 28px;
  block-size: 28px;
  flex: none;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--ink);
}

.dsh-auto-todo-boxMark {
  display: grid;
  place-items: center;
  box-sizing: border-box;
  inline-size: 18px;
  block-size: 18px;
  border: 1px solid var(--muted);
  border-radius: 5px;
  background: var(--card);
  transition: background-color 140ms ease, border-color 140ms ease, transform 140ms ease;
}

.dsh-auto-todo-boxMark svg {
  inline-size: 14px;
  block-size: 14px;
  opacity: 0;
}

.dsh-auto-todo-box[aria-checked="true"] .dsh-auto-todo-boxMark {
  border-color: var(--ink);
  background: var(--ink);
  color: var(--paper);
}

.dsh-auto-todo-box[aria-checked="true"] svg {
  opacity: 1;
}

@media (hover: hover) {
  .dsh-auto-todo-box:hover {
    background: var(--well);
  }

  .dsh-auto-todo-box:hover .dsh-auto-todo-boxMark {
    border-color: var(--ink);
  }
}

.dsh-auto-todo-box:active .dsh-auto-todo-boxMark {
  transform: scale(0.88);
}

.dsh-auto-todo-box:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 1px;
}

@media (pointer: coarse) {
  .dsh-auto-todo-box {
    inline-size: 44px;
    block-size: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-auto-todo-row .dsh-auto-todo-box,
  .dsh-auto-todo-boxMark {
    transition: none;
  }

  .dsh-auto-todo-box:active .dsh-auto-todo-boxMark {
    transform: none;
  }
}

.dsh-auto-todo-doneTitle {
  color: var(--faint);
  text-decoration: line-through;
}

.dsh-auto-todo-time {
  color: var(--time);
}

.dsh-auto-todo-pill {
  border: 0.5px solid var(--line);
  border-radius: 999px;
  corner-shape: round;
  padding: 0 6px;
  color: var(--muted);
  font-size: 12px;
  line-height: 16px;
}

.dsh-auto-todo-dot {
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: 50%;
  corner-shape: round;
}

.dsh-auto-todo-ring {
  width: 14px;
  height: 14px;
}

.dsh-auto-todo-ringTrack {
  fill: none;
  stroke: var(--line);
  stroke-width: 1.5;
}

.dsh-auto-todo-ringValue {
  fill: none;
  stroke: var(--ink);
  stroke-width: 1.5;
  stroke-dasharray: var(--length, 75);
  stroke-dashoffset: var(--offset, 75);
  transition: stroke-dashoffset 0.4s linear;
}

.dsh-auto-todo-status,
.dsh-auto-todo-fail {
  margin: 2px 0 0;
  font-size: 11px;
  line-height: 14px;
}

.dsh-auto-todo-status {
  color: var(--faint);
}

.dsh-auto-todo-fail,
.dsh-auto-todo-danger {
  color: var(--danger);
}

.dsh-auto-todo-group {
  margin: 4px 0;
  padding: 8px;
  border: 0.5px solid var(--line);
  border-radius: 14px;
  background: var(--card-2);
}

.dsh-auto-todo-group .dsh-auto-todo-row {
  border-bottom: 0;
}

.dsh-auto-todo-insert {
  height: 2px;
  background: var(--ink);
}

.dsh-auto-todo-collapsed {
  height: 0;
  min-height: 0;
  overflow: hidden;
  padding: 0;
  border: 0;
}

.dsh-auto-todo-pairBox {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  min-height: 48px;
  padding: 8px;
  border: 0.5px solid var(--line);
  border-radius: 14px;
  background: var(--card-2);
}

.dsh-auto-todo-resize {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 12px;
  cursor: ns-resize;
}

.dsh-auto-todo-resize::before {
  content: "";
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 2px;
  background: transparent;
}

.dsh-auto-todo-resize:hover::before {
  background: var(--line-strong);
}

.dsh-auto-todo-grabbing,
.dsh-auto-todo-grabbing .dsh-auto-todo-row {
  cursor: grabbing;
  user-select: none;
}

.dsh-auto-todo-tags {
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 12px;
}

.dsh-auto-todo-tag,
.dsh-auto-todo-tagOn {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  corner-shape: round;
  color: white;
}

.dsh-auto-todo-settings {
  display: grid;
  grid-template-columns: minmax(128px, 208px) minmax(0, 1fr);
  align-items: start;
  gap: 24px;
}

.dsh-auto-todo-settingsNav,
.dsh-auto-todo-settingsContent,
.dsh-auto-todo-settingsList,
.dsh-auto-todo-fieldLabel,
.dsh-auto-todo-dialogSection {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.dsh-auto-todo-settingsContent {
  gap: 12px;
}

.dsh-auto-todo-settingsNav .dsh-auto-todo-settingsTab {
  justify-content: flex-start;
}

.dsh-auto-todo-settingsTab[aria-current="page"] {
  background: var(--dsw-alias-interactive-bg-selected);
}

.dsh-auto-todo-settingsCard,
.dsh-auto-todo-note,
.dsh-auto-todo-noteOpen {
  padding: 12px;
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-settings-card-fill);
  box-shadow: var(--dsw-alias-elevation-card);
  border: 0.5px solid var(--dsw-alias-settings-card-stroke);
}

.dsh-auto-todo-settingRow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  align-items: center;
  gap: 12px;
  min-height: 36px;
  overflow-wrap: anywhere;
}

.dsh-auto-todo-settingRow + .dsh-auto-todo-settingRow,
.dsh-auto-todo-memoryHelp + .dsh-auto-todo-settingRow,
.dsh-auto-todo-sectionHeader + .dsh-auto-todo-settingRow {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 0.5px solid var(--dsw-alias-border-l2);
}

.dsh-auto-todo-settingsCard .dsh-auto-todo-memoryToggle {
  grid-template-columns: minmax(0, 1fr) auto;
  min-height: 44px;
}

.dsh-auto-todo-memoryToggle input {
  inline-size: 18px;
  block-size: 18px;
  margin: 0;
}

.dsh-auto-todo-keyField {
  display: flex;
  gap: 4px;
  min-width: 0;
}

.dsh-auto-todo-keyField > .dsh-auto-todo-settingInput {
  flex: 1;
  min-width: 0;
}

.dsh-auto-todo-settingInput {
  width: 100%;
  box-sizing: border-box;
  min-width: 0;
}

.dsh-auto-todo-settingsList {
  margin: 0;
  padding: 0;
  list-style: none;
}

.dsh-auto-todo-sectionHeader,
.dsh-auto-todo-settingsFooter,
.dsh-auto-todo-settingsNotice,
.dsh-auto-todo-swatches,
.dsh-auto-todo-dueField {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-auto-todo-settingsFooter {
  justify-content: flex-end;
}

.dsh-auto-todo-settingsContent h2,
.dsh-auto-todo-settingsContent h3,
.dsh-auto-todo-settingsContent p,
.dsh-auto-todo-dialogSection h3 {
  margin: 0;
  font-weight: 500;
}

.dsh-auto-todo-settingsContent h2 {
  font-size: 16px;
}

.dsh-auto-todo-settingsContent h3,
.dsh-auto-todo-dialogSection h3 {
  font-size: 13px;
}

.dsh-auto-todo-settingsContent p,
.dsh-auto-todo-muted {
  color: var(--dsw-alias-label-secondary);
}

.dsh-auto-todo-tagDetails {
  flex: 1 1 180px;
  overflow-wrap: anywhere;
}

.dsh-auto-todo-tagDetails h3 {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dsh-auto-todo-tagDetails .dsh-auto-todo-dot {
  flex: none;
}

.dsh-auto-todo-field {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 36px;
  padding: 6px 10px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  font: inherit;
}

textarea.dsh-auto-todo-field {
  min-height: 84px;
  resize: vertical;
}

.dsh-auto-todo-dialogFields {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 172px), 1fr));
  align-items: start;
  gap: 12px;
}

.dsh-auto-todo-dueField {
  align-items: end;
}

.dsh-auto-todo-dueField .dsh-auto-todo-fieldLabel {
  flex: 1;
}

.dsh-auto-todo-dialogSection {
  margin-top: 12px;
}

.dsh-auto-todo-dialogSection p {
  margin: 0;
}

.dsh-auto-todo-swatches {
  justify-content: flex-start;
}

.dsh-auto-todo-swatches button {
  width: 24px;
  height: 24px;
  border: 1px solid var(--dsw-alias-border-l3);
  border-radius: 50%;
  corner-shape: round;
  cursor: pointer;
}

.dsh-auto-todo-swatches button[aria-pressed="true"] {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: 2px;
}

.dsh-auto-todo-sidebar {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 0;
  padding: 12px;
  background: var(--card);
}

.dsh-auto-todo-sidebar .dsh-auto-todo-column,
.dsh-auto-todo-sidebar .dsh-auto-todo-list {
  min-height: 0;
}

.dsh-auto-todo-sidebar .dsh-auto-todo-list {
  overscroll-behavior: contain;
}

@media (pointer: coarse) {
  .dsh-auto-todo-sidebar input { font-size: 16px; }
}

.dsh-auto-todo-sidebarIcon {
  flex: none;
}

@container (max-width: 600px) {
  .dsh-auto-todo-main { --auto-todo-page-gutter: 12px; }
  .dsh-auto-todo-settings { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .dsh-auto-todo-settingsNav { flex-direction: row; flex-wrap: wrap; }
}

@container (max-width: 410px) {
  .dsh-auto-todo-settingRow { grid-template-columns: minmax(0, 1fr); gap: 6px; }
}

@media (pointer: coarse) {
  .dsh-auto-todo-field { font-size: 16px; }
}

.dsh-auto-todo-tagOn {
  box-shadow: 0 0 0 1px var(--ink);
}

.dsh-auto-todo-tagPinned {
  box-shadow: inset 0 0 0 1px var(--ink);
}

.dsh-auto-todo-pin {
  position: absolute;
  top: -6px;
  right: -4px;
  width: 16px;
  height: 16px;
  padding: 0;
  border-radius: 50%;
  corner-shape: round;
  opacity: 0;
  background: var(--card);
}

.dsh-auto-todo-tag:focus-within .dsh-auto-todo-pin,
.dsh-auto-todo-tagOn:focus-within .dsh-auto-todo-pin {
  opacity: 1;
}

.dsh-auto-todo-card {
  margin-bottom: 16px;
  padding: 16px;
  background: var(--card);
  border-radius: var(--dsw-radius-lg);
  box-shadow: var(--dsw-alias-elevation-card);
}

.dsh-auto-todo-insights {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 12px;
}

.dsh-auto-todo-insight {
  min-height: 116px;
  padding: 12px;
  border-radius: 12px;
  background: var(--card-2);
}

.dsh-auto-todo-insight strong {
  display: block;
  font-size: 28px;
  line-height: 34px;
  font-weight: 500;
}

.dsh-auto-todo-caption,
.dsh-auto-todo-insight p,
.dsh-auto-todo-activity small,
.dsh-auto-todo-month,
.dsh-auto-todo-legend,
.dsh-auto-todo-heatWeekdays {
  color: var(--muted);
}

.dsh-auto-todo-caption {
  margin: 4px 0;
}

.dsh-auto-todo-activity {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin: 24px 0 32px;
}

.dsh-auto-todo-activity p {
  margin: 0;
  text-align: center;
}

.dsh-auto-todo-activity strong {
  font-size: clamp(28px, 5vw, 48px);
  line-height: 1.15;
  font-weight: 500;
}

.dsh-auto-todo-activity span {
  margin-left: 4px;
  font-size: 15px;
  line-height: 20px;
}

.dsh-auto-todo-activity small,
.dsh-auto-todo-heatWeekdays,
.dsh-auto-todo-month {
  display: block;
  font-size: 11px;
  line-height: 14px;
}

.dsh-auto-todo-month {
  margin-top: 6px;
  white-space: nowrap;
}

.dsh-auto-todo-heat {
  display: flex;
  gap: var(--heat-gap);
}

.dsh-auto-todo-heatWeekdays {
  display: flex;
  flex-direction: column;
  flex: 0 0 16px;
  gap: var(--heat-gap);
}

.dsh-auto-todo-heatWeekdays span {
  line-height: var(--heat-size);
}

.dsh-auto-todo-heatGrid {
  display: grid;
  flex: 1;
  min-width: 0;
  grid-auto-columns: var(--heat-size);
  grid-auto-flow: column;
  justify-content: space-between;
  gap: var(--heat-gap);
}

.dsh-auto-todo-heatWeek {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: var(--heat-gap);
}

.dsh-auto-todo-cell,
.dsh-auto-todo-legend i {
  width: var(--heat-size);
  height: var(--heat-size);
  border-radius: 4px;
  corner-shape: round;
  background: var(--heat-none);
}

.dsh-auto-todo-legend i {
  width: 14px;
  height: 14px;
}

.dsh-auto-todo-cell[data-band="zero"],
.dsh-auto-todo-legend i[data-band="zero"] { background: var(--heat-zero); }
.dsh-auto-todo-cell[data-band="low"],
.dsh-auto-todo-legend i[data-band="low"] { background: var(--heat-low); }
.dsh-auto-todo-cell[data-band="mid"],
.dsh-auto-todo-legend i[data-band="mid"] { background: var(--heat-mid); }
.dsh-auto-todo-cell[data-band="high"],
.dsh-auto-todo-legend i[data-band="high"] { background: var(--heat-high); }

.dsh-auto-todo-cell[data-band="future"] {
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--line-strong);
}

.dsh-auto-todo-cell {
  cursor: pointer;
}

.dsh-auto-todo-cell:hover,
.dsh-auto-todo-cell:focus-visible {
  outline: 1px solid var(--ink);
  outline-offset: 1px;
}

.dsh-auto-todo-cell:active {
  outline-color: var(--ink);
}

.dsh-auto-todo-legend {
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 12px;
}

.dsh-auto-todo-legend span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.dsh-auto-todo-heatNav {
  justify-content: space-between;
  margin-top: 8px;
}

.dsh-auto-todo-heatNav button:disabled {
  opacity: 0.35;
}

.dsh-auto-todo-tip {
  position: fixed;
  z-index: 5;
  min-width: 132px;
  max-width: 240px;
  padding: 8px 12px 9px;
  background: var(--card);
  border: 0.5px solid var(--line);
  border-radius: 10px;
  box-shadow: 0 10px 28px rgb(0 0 0 / 45%);
  pointer-events: none;
  transform: translate(-50%, calc(-100% - 10px));
}

.dsh-auto-todo-tip strong,
.dsh-auto-todo-tip span {
  display: block;
}

.dsh-auto-todo-tip strong {
  font-size: 13px;
  line-height: 18px;
  font-weight: 500;
}

.dsh-auto-todo-tip span {
  margin-top: 2px;
  color: var(--muted);
  font-size: 12px;
  line-height: 16px;
}

.dsh-auto-todo-tip::after {
  content: "";
  position: absolute;
  bottom: -6px;
  left: 50%;
  border: 6px solid transparent;
  border-top-color: var(--card);
  border-bottom: 0;
  transform: translateX(-50%);
}

.dsh-auto-todo-note,
.dsh-auto-todo-noteOpen {
  margin: 8px 0;
  padding: 10px;
  background: var(--card);
  border-radius: 12px;
}

.dsh-auto-todo-noteText {
  display: -webkit-box;
  overflow: hidden;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  width: 100%;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
}

.dsh-auto-todo-noteOpen .dsh-auto-todo-noteText {
  display: block;
  -webkit-line-clamp: unset;
}

button[class*='swatch-'] {
  width: 22px;
  height: 22px;
  border: 0;
  border-radius: 50%;
  corner-shape: round;
}

.dsh-auto-todo-swatch-white { background: #f5f5f5; color: #141414; }
.dsh-auto-todo-swatch-orange { background: #e08a3c; color: #141414; }
.dsh-auto-todo-swatch-amber { background: #e2b15a; color: #141414; }
.dsh-auto-todo-swatch-green { background: #7dcea0; color: #141414; }
.dsh-auto-todo-swatch-cyan { background: #7fd3d0; color: #141414; }
.dsh-auto-todo-swatch-blue { background: #2563eb; color: white; }
.dsh-auto-todo-swatch-violet { background: #7c5cbf; color: white; }
.dsh-auto-todo-swatch-pink { background: #d46a9a; color: white; }
.dsh-auto-todo-swatch-red { background: #d4534e; color: white; }

.dsh-auto-todo-iconBtn,
.dsh-auto-todo-heatBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--muted);
}

.dsh-auto-todo-heatBtn {
  width: 36px;
  border: 0.5px solid var(--line-strong);
  background: var(--card-2);
  color: var(--ink);
}

.dsh-auto-todo-iconBtn:hover,
.dsh-auto-todo-heatBtn:hover:not(:disabled),
.dsh-auto-todo-today:hover,
.dsh-auto-todo-dateTools button:hover,
.dsh-auto-todo-syncRow:hover {
  background: var(--well);
  color: var(--ink);
}

.dsh-auto-todo-iconBtn:active,
.dsh-auto-todo-heatBtn:active:not(:disabled),
.dsh-auto-todo-today:active,
.dsh-auto-todo-syncRow:active,
.dsh-auto-todo-tag:active,
.dsh-auto-todo-tagOn:active {
  background: var(--card-2);
}

.dsh-auto-todo-dateTools .dsh-auto-todo-iconDanger:hover,
.dsh-auto-todo-iconDanger:hover {
  color: var(--danger);
  background: rgb(225 74 14 / 16%);
}

.dsh-auto-todo-syncDialog {
  max-height: 100%;
}

.dsh-auto-todo-page[data-tasks-page] {
  block-size: 100%;
  min-block-size: 0;
}

.dsh-auto-todo-page[data-tasks-page] > .dsh-auto-todo-main {
  display: flex;
  flex-direction: column;
  min-block-size: 0;
  padding-block-end: 0;
}

.dsh-auto-todo-page[data-tasks-page] .dsh-auto-todo-header {
  flex: none;
}

.dsh-auto-todo-page[data-tasks-page] .dsh-auto-todo-pageBody {
  position: relative;
  isolation: isolate;
  flex: 1;
  min-block-size: 0;
  margin-inline: calc(-1 * var(--auto-todo-page-gutter));
  overflow: hidden;
}

.dsh-auto-todo-boardContent {
  block-size: 100%;
  box-sizing: border-box;
  padding: 0 var(--auto-todo-page-gutter) 28px;
  overflow-y: auto;
}

.dsh-auto-todo-taskDrawer {
  position: absolute;
  z-index: 1;
  inset-block: 0;
  inset-inline-end: 0;
  inline-size: clamp(320px, 46%, 640px);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  min-block-size: 0;
  overflow: hidden;
  border-inline-start: 1px solid var(--line);
  background: var(--paper);
  animation: dsh-auto-todo-drawer-in 180ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.dsh-auto-todo-drawerHead,
.dsh-auto-todo-drawerFoot {
  display: flex;
  flex: none;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  padding: 16px 20px;
}

.dsh-auto-todo-drawerHead h2 {
  margin: 0;
  font-size: 18px;
  line-height: 24px;
  font-weight: 600;
}

.dsh-auto-todo-drawerHead h2:focus { outline: none; }

.dsh-auto-todo-drawerHeading {
  min-inline-size: 0;
  flex: 1;
}

.dsh-auto-todo-drawerTitleFrame {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}

.dsh-auto-todo-drawerTitleFrame > .dsh-auto-todo-drawerTitle {
  grid-area: 1 / 1;
  box-sizing: border-box;
  inline-size: 100%;
  min-inline-size: 0;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  text-align: start;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

/* The hidden copy sizes the editor to the full wrapped title. */
.dsh-auto-todo-drawerTitleFrame > span { visibility: hidden; }

.dsh-auto-todo-drawerTitleFrame > textarea.dsh-auto-todo-drawerTitle {
  appearance: none;
  block-size: 100%;
  resize: none;
  overflow: hidden;
  outline: none;
  box-shadow: none;
}

.dsh-auto-todo-drawerState {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-block-start: 6px;
}

.dsh-auto-todo-taskDrawer .dsh-auto-todo-taskContent {
  flex: 1;
  padding: 0 20px 20px;
}

.dsh-auto-todo-drawerFoot {
  border-block-start: 1px solid var(--line);
}

@keyframes dsh-auto-todo-drawer-in {
  from { transform: translateX(24px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-auto-todo-taskDrawer { animation: none; }
}

@container (max-width: 660px) {
  .dsh-auto-todo-pageBody[data-task-editor] > .dsh-auto-todo-boardContent { visibility: hidden; }
  .dsh-auto-todo-taskDrawer {
    inline-size: 100%;
    border-inline-start: 0;
  }
}

@media (pointer: coarse) {
  .dsh-auto-todo-drawerHead button,
  .dsh-auto-todo-drawerFoot button { min-block-size: 44px; min-inline-size: 44px; }
}

.dsh-auto-todo-taskContent .dsh-auto-todo-dialogFields {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 195px), 1fr));
  gap: 12px 16px;
  margin-block-start: 16px;
}

.dsh-auto-todo-taskContent .dsh-auto-todo-fieldLabel {
  gap: 4px;
  font-weight: 500;
}

.dsh-auto-todo-taskContent .dsh-auto-todo-fieldLabel > :is(input, select, textarea) {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  font-weight: 400;
}

.dsh-auto-todo-taskContent .dsh-auto-todo-dueField {
  display: grid;
  gap: 4px;
}

.dsh-auto-todo-taskContent .dsh-auto-todo-clearDue {
  justify-self: start;
}

.dsh-auto-todo-editorTags {
  margin-block-start: 16px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md);
}

.dsh-auto-todo-editorTagsHeading {
  margin: 0;
  padding: 8px 12px;
  font-size: inherit;
  font-weight: 500;
}

.dsh-auto-todo-editorTagList {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 4px 12px 12px;
}

.dsh-auto-todo-editorTagList button {
  /* Use the same pill geometry for both toggle states. */
  appearance: none;
  border: 1px solid var(--dsw-alias-border-l3, transparent);
  border-radius: 999px;
  flex: 0 0 auto;
  box-sizing: border-box;
  inline-size: max-content;
  max-inline-size: 100%;
  height: auto;
  min-height: 28px;
  padding-block: 3px;
  overflow-wrap: anywhere;
}

.dsh-auto-todo-editorTagList button[aria-pressed="true"] {
  box-shadow: inset 0 0 0 1px currentColor;
}

.dsh-auto-todo-syncContent,
.dsh-auto-todo-taskContent {
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

.dsh-auto-todo-syncDialog > :last-child {
  flex-shrink: 0;
}

.dsh-auto-todo-taskSection {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--dsw-alias-border-l2);
}

.dsh-auto-todo-taskContent .dsh-auto-todo-taskSection .dsh-auto-todo-dialogFields {
  margin-block-start: 0;
}

.dsh-auto-todo-taskSection h3 {
  margin: 0;
}

.dsh-auto-todo-taskSection textarea.dsh-auto-todo-field {
  min-height: 56px;
}

.dsh-auto-todo-progressForm {
  display: grid;
  min-width: 0;
  gap: 8px;
}

.dsh-auto-todo-taskSection button[type="submit"] {
  align-self: flex-start;
  justify-self: start;
  min-height: 36px;
}

@media (pointer: coarse) {
  .dsh-auto-todo-taskSection button[type="submit"] { min-height: 44px; }
}

.dsh-auto-todo-timeline {
  margin: 0 0 4px 4px;
  padding: 0;
  border-inline-start: 1px solid var(--dsw-alias-border-l3);
  list-style: none;
}

.dsh-auto-todo-timeline li {
  position: relative;
  padding: 0 0 12px;
  padding-inline-start: 14px;
}

.dsh-auto-todo-timeline li:last-child {
  padding-bottom: 0;
}

.dsh-auto-todo-timeline li::before {
  position: absolute;
  top: 6px;
  inset-inline-start: -4px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsw-alias-label-secondary);
  content: "";
}

.dsh-auto-todo-progressMeta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: 8px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}

.dsh-auto-todo-timeline p {
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}

.dsh-auto-todo-syncRow {
  display: flex;
  width: 100%;
  justify-content: space-between;
  gap: 8px;
  padding: 8px;
  height: auto;
  min-height: 36px;
  text-align: left;
}

.dsh-auto-todo-syncRow[aria-pressed="true"] {
  background: var(--dsw-alias-interactive-bg-selected);
}

.dsh-auto-todo-column input:hover {
  border-color: var(--line-strong);
}

.dsh-auto-todo-column input:focus {
  outline: none;
  border-color: var(--ink);
}

.dsh-auto-todo-tag,
.dsh-auto-todo-tagOn {
  cursor: pointer;
}

.dsh-auto-todo-pinOn {
  color: var(--ink);
  opacity: 1;
}

@media (hover: hover) {
  .dsh-auto-todo-row:hover { background: var(--hover); }
  .dsh-auto-todo-row:active { background: var(--well); }
  .dsh-auto-todo-tag:hover .dsh-auto-todo-pin,
  .dsh-auto-todo-tagOn:hover .dsh-auto-todo-pin { opacity: 1; }
  .dsh-auto-todo-tag:hover,
  .dsh-auto-todo-tagOn:hover { filter: brightness(1.08); }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-auto-todo-ringValue { transition: none; }
}
`,Qr=`.dsh-bot-page .dsh-bot-identity {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 16px;
}

.dsh-bot-page h1 {
  margin: 0;
  font-family: "Songti SC", "STSong", Georgia, serif;
  font-size: 20px;
  line-height: 28px;
  font-weight: 500;
}

.dsh-bot-nameField,
.dsh-bot-composer label,
.dsh-bot-krEdit label,
.dsh-bot-approval label {
  display: grid;
  gap: 4px;
  color: var(--muted);
  font-size: 12px;
}

.dsh-bot-section,
.dsh-bot-list,
.dsh-bot-krList {
  display: grid;
  gap: 12px;
}

.dsh-bot-list,
.dsh-bot-krList {
  margin: 0;
  padding: 0;
  list-style: none;
}

.dsh-bot-composer,
.dsh-bot-cardHead,
.dsh-bot-cardMeta,
.dsh-bot-krHead,
.dsh-bot-krEdit,
.dsh-bot-task,
.dsh-bot-taskHead,
.dsh-bot-approval,
.dsh-bot-approvalActions,
.dsh-bot-history {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.dsh-bot-composer {
  align-items: flex-end;
}

.dsh-bot-grow {
  flex: 1 1 220px;
}

.dsh-bot-card {
  display: grid;
  gap: 12px;
}

.dsh-bot-cardHead,
.dsh-bot-krHead,
.dsh-bot-taskHead,
.dsh-bot-history {
  justify-content: space-between;
  width: 100%;
}

.dsh-bot-period,
.dsh-bot-summary {
  margin: 0;
  color: var(--muted);
}

.dsh-bot-card h2 {
  margin: 0;
}

.dsh-bot-meter {
  width: 100%;
  height: 8px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--well);
}

.dsh-bot-meter > span {
  display: block;
  height: 100%;
  background: var(--dsw-alias-state-business-primary, #3b6fe8);
}

.dsh-bot-kr,
.dsh-bot-task,
.dsh-bot-approval {
  padding: 10px 0;
  border-top: 1px solid var(--line);
}

.dsh-bot-kr,
.dsh-bot-approval {
  display: grid;
  gap: 8px;
}

.dsh-bot-taskBody {
  flex: 1 1 200px;
  min-width: 0;
  display: grid;
  gap: 4px;
}

.dsh-bot-taskBody p,
.dsh-bot-approval p,
.dsh-bot-history p {
  margin: 0;
}

@media (max-width: 720px) {
  .dsh-bot-composer,
  .dsh-bot-cardHead,
  .dsh-bot-task {
    align-items: stretch;
  }
}
`,$r=`.dsh-auto-todo-selection-dialog,
.dsh-auto-todo-selection-notice {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  font: 14px/1.4 system-ui, sans-serif;
}

.dsh-auto-todo-selection-button {
  position: fixed;
  z-index: 100;
  white-space: nowrap;
  padding: 5px 10px;
  border: none;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-button-floating-fill);
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l3);
  box-shadow: var(--dsw-elevation-panel);
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xs-13);
  cursor: pointer;
}

.dsh-auto-todo-selection-button:focus-visible {
  background: linear-gradient(var(--dsw-alias-button-floating-hover), var(--dsw-alias-button-floating-hover)), var(--dsw-alias-button-floating-fill);
}

@media (hover: hover) {
  .dsh-auto-todo-selection-button:hover {
    background: linear-gradient(var(--dsw-alias-button-floating-hover), var(--dsw-alias-button-floating-hover)), var(--dsw-alias-button-floating-fill);
  }
}

.dsh-auto-todo-selection-dialog {
  box-sizing: border-box;
  position: fixed;
  inset: 0;
  margin: auto;
  width: min(440px, calc(100% - 32px));
  max-height: calc(100% - 32px);
  padding: 20px;
  border-radius: 14px;
  box-shadow: 0 16px 48px #0004;
}

.dsh-auto-todo-selection-dialog::backdrop { background: #0007; }
.dsh-auto-todo-selection-dialog h2 { margin: 0 0 12px; font-size: 17px; }
.dsh-auto-todo-selection-dialog textarea {
  box-sizing: border-box;
  width: 100%;
  max-height: 40vh;
  resize: vertical;
  color: inherit;
  background: var(--dsw-alias-bg-base);
  border: 1px solid var(--dsw-alias-border-l3);
  border-radius: 8px;
  padding: 10px;
  font: inherit;
}
.dsh-auto-todo-selection-dialog [role='alert'] { color: var(--dsw-alias-state-error-primary); }
.dsh-auto-todo-selection-dialog form > div { display: flex; justify-content: end; gap: 8px; margin-top: 12px; }
.dsh-auto-todo-selection-dialog button {
  color: inherit;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  padding: 6px 14px;
  border-radius: 8px;
  font: inherit;
  cursor: pointer;
}
.dsh-auto-todo-selection-dialog button[type='submit'] { background: var(--dsw-static-deepseek-500, #2563eb); color: white; }
.dsh-auto-todo-selection-dialog button:disabled { opacity: .55; cursor: default; }
.dsh-auto-todo-selection-notice {
  position: fixed;
  z-index: 100;
  inset: auto 16px 16px auto;
  padding: 8px 14px;
  border-radius: 8px;
  pointer-events: none;
}
.dsh-auto-todo-selection-notice:empty { clip-path: inset(50%); }
`;let ei=`auto-todo`,ti=`workbench-bot`,ni=[`slots`,`locale`,`remote`,`sidebarRightTabs`];function ri(e){e.effect(()=>{let e=document.createElement(`style`);return e.dataset.pluginCss=`dsh-auto-todo`,e.textContent=Zr+`
`+Qr+`
`+$r,document.head.appendChild(e),()=>{e.remove()}},`auto-todo: board styles`),e.effect(()=>e.locale.register(kr,{zh:Mr,en:Nr,ja:Lr,es:zr,fr:Vr,de:Ur,ru:Gr,pt:qr}),`auto-todo: dictionaries`);let t=e.locale.bind(kr),n=gr(),r=e.remote.autoTodoModel,i=Dr({boardSnapshot:e=>$(r.boardSnapshot(e)),boardImport:e=>$(r.boardImport(e)),boardApply:e=>$(r.boardApply(e))},n),{store:a,status:o,retry:s}=i,c=mr({snapshot:e=>$(r.boardApply(JSON.stringify({name:`botSnapshot`,request:e}))),apply:e=>$(r.boardApply(JSON.stringify({name:`botApply`,request:e})))}),l=e.get(`workspaces`),u=e.get(`uiWorkspace`),d=e.get(`uiSession.sessionStatus`),f=e.get(`sessions`),p=Ot({workspaceList:l?.list,...f?.list?{sessions:f.list}:{},...d?{statusSource:d}:{},async start(e){let t=JSON.stringify({name:`startTaskRun`,request:JSON.stringify(e)});try{return JSON.parse(await $(r.boardApply(t)))}finally{s()}},async readState(e,t){let n=JSON.stringify({name:`taskRunStatus`,request:e});t.throwIfAborted();let i=await $(r.boardApply(n));return JSON.parse(i)},open(e){if(!u)throw Error(`Workspace navigation is unavailable`);u.openSession(e)}});e.effect(()=>p.dispose,`auto-todo: task sessions`),e.effect(()=>i.dispose,`auto-todo: workspace sync`),e.effect(()=>c.dispose,`auto-todo: bot sync`);let m={settings:()=>$(r.settings()),dshModels:()=>hr(async()=>{let t=await $(e.remote.session.modelCatalog());return{...t,groups:t.groups.map(e=>({...e,models:[...e.models]}))}},async()=>$(r.dshModels())),save:e=>$(r.save(e)),async memorySettings(){return JSON.parse(await $(r.boardApply(JSON.stringify({name:`memorySettings`}))))},async saveMemorySettings(e){return JSON.parse(await $(r.boardApply(JSON.stringify({name:`saveMemorySettings`,request:e}))))},async hindsightStatus(){return JSON.parse(await $(r.boardApply(JSON.stringify({name:`hindsightStatus`}))))},models:(e,t)=>$(r.models(e,t)),classify:(e,t)=>$(r.classify(e,t)),async enrich(e,t){t.throwIfAborted();let n=await $(r.boardApply(JSON.stringify({name:`enrichNewTask`,request:JSON.stringify(e)})));return t.throwIfAborted(),JSON.parse(n)},describeTag:(e,t)=>$(r.describeTag(e,t))},{activity:h,dispose:g,..._}=Or(a,m,i.ensureReady);e.effect(()=>g,`auto-todo: task classification`),e.inject([`uiSession`,`workspaces`],e=>{let n=e.get(`uiSession`),r=e.get(`workspaces`);e.effect(()=>Xr(document,{currentSession:()=>n?.adapter?.current?.getSnapshot().props.sessionId,workspaceFor:e=>r?.list?.getSnapshot().items.find(t=>t.sessionIds?.includes(e))?.workspaceId,create:_.addSelectionTask,copy:e=>t(`selection.${e}`)}),`auto-todo: selection task`)});let v={board:a,activity:h,syncState:o},y={bot:c.store,board:a,botSync:c.status,syncState:o},b=()=>i.attach(!0),x=()=>i.attach(!1),S=()=>{let e=i.attach(!0),t=c.attach();return()=>{t(),e()}},C=Date.now;e.slots.inject(`main`,()=>e.slots.register({name:`main`,key:ei,locale:kr,inject:()=>({actions:a.actions,now:C,model:m,tasks:_,execution:p,hooks:v,activate:b,retrySync:s})},cr)),e.slots.inject(`main`,()=>e.slots.register({name:`main`,key:ti,locale:kr,inject:()=>({now:C,botActions:c.store.actions,boardActions:a.actions,execution:p,hooks:y,activate:S,retrySync:s,retryBot:c.retry})},lr)),e.slots.inject(`sidebar.panellist`,()=>e.slots.register({name:`sidebar.panellist`,id:ei,order:40,locale:kr,label:()=>t(`panel`)},xe)),e.slots.inject(`sidebar.panellist`,()=>e.slots.register({name:`sidebar.panellist`,id:ti,order:41,locale:kr,label:()=>t(`bot.panel`)},Se));let w=`dsh-auto-todo`;e.effect(()=>e.sidebarRightTabs.register({id:w,kind:`auto-todo`,title:()=>t(`panel`),guide:[{id:`today`,order:45,title:()=>t(`panel`),description:()=>t(`sidebar.today`),icon:xe}]}),`auto-todo: right sidebar tab`),e.slots.inject(`sidebar.right.pane.tab`,()=>e.slots.register({name:`sidebar.right.pane.tab`,key:w,locale:kr,inject:()=>({now:C,actions:{setCompleted:a.actions.setCompleted},tasks:_,execution:p,hooks:v,activate:x,retrySync:s})},ur)),e.slots.inject(`sidebar.right.pane.tab.title`,()=>e.slots.register({name:`sidebar.right.pane.tab.title`,key:w,locale:kr},qt))}async function $(e){let t=await e;if(!t.ok)throw t.error;return t.value}async function ii(e){let t=await e.remote.$mount(be),n=e.inject([`remote.autoTodoModel`,...ni],ri);try{await n}catch(e){throw await n.dispose(),await t(),e}return async()=>{await n.dispose(),await t()}}return n.apply=ii,n.inject=ni,t.exports}});