import{a as e}from"./rolldown-runtime-Dd404Og2.js";import{$n as t,D as n,G as r,H as i,Jn as a,K as o,O as s,S as c,U as l,V as u,W as d,Wn as f,X as p,b as m,bt as h,ct as g,d as _,dn as v,h as ee,k as te,l as y,p as b,u as x,w as S,x as C,xt as w,y as ne}from"./index-DV9hbims.js";import{h as re,n as T}from"./SebraForm-CPgQfx_D.js";import{t as E}from"./TextField-DtvpV5g3.js";import{n as D,t as O}from"./index.esm-hq8kf-aH.js";import{n as k}from"./DataTable-C5k-galm.js";var A=f(),j=v((0,A.jsx)(`path`,{d:`M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96M17 13l-5 5-5-5h3V9h4v4z`}),`CloudDownload`),M=v((0,A.jsx)(`path`,{d:`M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96M14 13v4h-4v-4H7l5-5 5 5z`}),`CloudUpload`),N=e=>u(l(`
      query GetDocuments($where: Media_where) {
        allMedia(sort: "id", where: $where) {
          docs {
            id
            filename
            mimeType
            thumbnailURL
            alt
            url
            createdAt
            updatedAt
          }
        }
      }
    `))({where:e}),P=e=>u(l(`
      query GetDocument($id: String!) {
        Media(id: $id) {
          id
          filename
          mimeType
          thumbnailURL
          alt
          url
          createdAt
          updatedAt
        }
      }
    `))({id:e.id}),F=e=>u(l(`
      mutation DeleteDocument($id: String!) {
        deleteMedia(id: $id) {
          id
        }
      }
    `))({id:e.id}),I=e=>u(l(`
      query GetDocumentReferences($where: DocumentReference_where) {
        DocumentReferences(sort: "id", where: $where) {
          docs {
            id
            entityId
            entityType
            createdAt
            updatedAt

            document {
              id
              alt
              filename
              mimeType
              thumbnailURL
              url
            }
          }
        }
      }
    `))({where:e}),L=e=>u(l(`
      mutation CreateDocumentReference($data: mutationDocumentReferenceInput!) {
        createDocumentReference(data: $data) {
          id
        }
      }
    `))({data:{...S(e,[`entityId`,`entityType`]),document:e.document.id}}),R=e=>u(l(`
      mutation UpdateDocumentReference($id: String!, $data: mutationDocumentReferenceUpdateInput!) {
        updateDocumentReference(id: $id, data: $data) {
          id
        }
      }
    `))({id:e.id,data:{...S(e,[`entityId`,`entityType`]),document:e.document.id}}),z=e=>u(l(`
      mutation DeleteDocumentReference($id: String!) {
        deleteDocumentReference(id: $id) {
          id
        }
      }
    `))({id:e.id}),B=async e=>{let t=await ee(`document_references`,te(e)),{allMedia:n}=await m({id:{in:t.map(e=>e.document)}}),r=n?.docs??[];return{DocumentReferences:{docs:t.flatMap(e=>{let t=r.find(t=>t?.id===e.document);return t?[{...e,document:t}]:[]})}}},V=async e=>{n(e,[`document`,`entityType`,`entityId`]);let t=S({...e,id:s(),document:e.document.id},[`id`,`document`,`entityType`,`entityId`]);return{createDocumentReference:await b(`document_references`,t)}},H=async({id:e,...t})=>(await U({id:e}),{updateDocumentReference:(await V(t)).createDocumentReference}),U=async({id:e})=>({deleteDocumentReference:await _(`document_references`,{id:e})}),W=async e=>{let{upload:t,alt:n}=e;if(!t)throw Error(`No file provided`);let r=i(`jwt`),a=i(`workspace`),o=new FormData;o.append(`file`,t),o.append(`_payload`,JSON.stringify({alt:n,workspace:a}));let s=await fetch(`/media`,{method:`POST`,body:o,headers:{...r&&{Authorization:`JWT ${r}`},...a&&{"X-Payload-Workspace":a}}});if(!s.ok)throw Error(`Failed to upload document`);return await s.json()},G=async e=>{let{upload:t,alt:n}=e,r=i(`jwt`),a=i(`workspace`),o,s={};t?(o=new FormData,o.append(`file`,t),o.append(`_payload`,JSON.stringify({alt:n,workspace:a}))):(o=JSON.stringify({alt:n}),s={"Content-Type":`application/json`});let c=await fetch(`/media/?where[id][equals]=${e.id}`,{method:`PATCH`,body:o,headers:{...r&&{Authorization:`JWT ${r}`},...a&&{"X-Payload-Workspace":a},...s}});if(!c.ok)throw Error(`Failed to update document`);return await c.json()},K=()=>{let e=y(),t=o(),{showSnackbar:n}=x();return d({mutationFn:e?c:W,onSuccess:()=>{t.invalidateQueries({queryKey:[`documents`]}),t.invalidateQueries({queryKey:[`document_references`]}),n(`Dokumentet sparat!`)},onError:()=>{n(`Ett fel uppstod när dokumentet skulle sparas.`,`error`)}})},q=()=>{let e=y(),t=o(),{showSnackbar:n}=x();return d({mutationFn:e?c:G,onSuccess:()=>{t.invalidateQueries({queryKey:[`documents`]}),t.invalidateQueries({queryKey:[`document_references`]}),n(`Dokumentet uppdaterat!`)},onError:()=>{n(`Ett fel uppstod när dokumentet skulle uppdateras.`,`error`)}})},J=()=>{let e=y(),t=o(),{showSnackbar:n}=x();return d({mutationFn:e?ne:F,onSuccess:()=>{setTimeout(()=>{t.invalidateQueries({queryKey:[`documents`]}),t.invalidateQueries({queryKey:[`document_references`]})},100),n(`Dokumentet borttaget!`)},onError:()=>{n(`Ett fel uppstod när dokumentet skulle tas bort.`,`error`)}})},Y=()=>{let e=y(),t=o(),{showSnackbar:n}=x();return d({mutationFn:e?V:L,onSuccess:()=>{t.invalidateQueries({queryKey:[`document_references`]}),n(`Dokument skapat!`)},onError:()=>{n(`Ett fel uppstod när dokumentet skulle skapas.`,`error`)}})},X=()=>{let e=y(),t=o(),{showSnackbar:n}=x();return d({mutationFn:e?H:R,onSuccess:()=>{t.invalidateQueries({queryKey:[`document_references`]}),n(`Dokument uppdaterat!`)},onError:()=>{n(`Ett fel uppstod när dokumentet skulle uppdateras.`,`error`)}})},ie=()=>{let e=y(),t=o(),{showSnackbar:n}=x();return d({mutationFn:e?U:z,onSuccess:()=>{t.invalidateQueries({queryKey:[`document_references`]}),n(`Dokument borttaget!`)},onError:()=>{n(`Ett fel uppstod när dokumentet skulle tas bort.`,`error`)}})},Z=e(t()),Q=e=>{let t=y()?m:N;return r({queryKey:[`documents`,e],queryFn:()=>t(e),select:e=>e.allMedia?.docs?.filter(e=>!!e)||[],enabled:e&&Object.keys(e).length>0})},ae=e=>{let t=y()?C:P;return r({queryKey:[`documents`,e],queryFn:e?()=>t({id:e}):void 0,select:e=>e?.Media,enabled:!!e})},oe=e=>{let t=y()?B:I;return r({queryKey:[`document_references`,e],queryFn:()=>t(e),select:e=>e.DocumentReferences?.docs?.filter(e=>!!e)||[],enabled:e&&Object.keys(e).length>0})},se=({onChange:e,children:t,...n})=>{let r=t=>{let n=t.target.files?.[0];n&&e?.(n)};return(0,A.jsxs)(h,{component:`label`,role:void 0,variant:`contained`,tabIndex:-1,startIcon:(0,A.jsx)(M,{}),...n,children:[t,(0,A.jsx)(`input`,{type:`file`,style:{display:`none`},onChange:r})]})};function ce(){let[e,t]=(0,Z.useState)([window.innerWidth,window.innerHeight]);return(0,Z.useEffect)(()=>{let e=le(()=>{t([window.innerWidth,window.innerHeight])},200);return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),e}var le=(e,t)=>{let n;return(...r)=>{let i;return clearTimeout(n),n=setTimeout(()=>{i=e(...r)},t),i}},$=[`application/pdf`,`application/json`,`image/*`,`text/*`,`video/*`,`audio/*`],ue=({url:e,mimeType:t})=>{let n=ce(),r=(0,Z.useRef)(null);return!e||!t||!$.some(e=>t.match(e))?void 0:(0,A.jsx)(w,{sx:{mx:-1,overflow:`hidden`},children:(0,A.jsx)(w,{sx:{width:`100%`,height:`50vh`,px:1},children:t.startsWith(`image/`)?(0,A.jsx)(`img`,{src:e,alt:`Preview`,style:{width:`100%`,height:`100%`,objectFit:`cover`}}):(0,A.jsx)(`iframe`,{ref:r,src:e,title:`Preview`,style:{width:`100%`,height:`100%`,border:`none`}},`${n}`)})})},de=({formProps:e,...t})=>{let n=a(),r=k(),i=!n.pathname.startsWith(r(`/documents`)),{data:o=[]}=Q(),{control:s,handleSubmit:c,watch:l,setValue:u}=D(e),d=l(),f=e=>{u(`upload`,e),u(`alt`,e.name)};return(0,Z.useEffect)(()=>{if(d.id){let e=o.find(e=>e.id===d.id);e&&(u(`upload`,void 0),u(`alt`,e.alt))}else u(`upload`,void 0),u(`alt`,``)},[d.id,u,o]),(0,A.jsx)(T,{...t,handleSubmit:c,children:(0,A.jsxs)(g,{container:!0,spacing:2,children:[(0,A.jsx)(g,{size:{xs:12,md:6},children:(0,A.jsxs)(g,{container:!0,spacing:2,children:[(0,A.jsx)(g,{size:12,children:(0,A.jsx)(O,{control:s,name:`alt`,rules:{required:!0},defaultValue:``,render:({field:e,fieldState:t})=>(0,A.jsx)(E,{fullWidth:!0,label:`Dokumentnamn`,type:`text`,margin:`none`,...e,error:!!t.error})})}),(0,A.jsx)(g,{size:12,children:(0,A.jsxs)(p,{spacing:2,direction:`row`,children:[!d.createdAt&&(0,A.jsx)(se,{onChange:f,disabled:!!d.id,children:`Välj dokument`}),(0,A.jsx)(h,{startIcon:(0,A.jsx)(j,{}),variant:`contained`,href:d.url||`#`,download:d.alt,disabled:!d.url,children:`Ladda ner`})]})}),(0,A.jsx)(g,{size:12,children:!d.url&&i&&(0,A.jsx)(O,{name:`id`,control:s,render:({field:e})=>(0,A.jsx)(re,{options:o,getOptionKey:e=>e.id,getOptionLabel:e=>e.alt||``,value:o.find(t=>t.id===e.value)||null,onChange:(t,n)=>e.onChange(n?n.id:void 0),renderInput:e=>(0,A.jsx)(E,{...e,label:`Välj existerande dokument`,variant:`outlined`,fullWidth:!0})})})})]})}),(0,A.jsx)(g,{size:{xs:12,md:6},children:(0,A.jsx)(ue,{url:d.url,mimeType:d.mimeType})})]})})};export{Y as a,K as c,Q as i,q as l,ae as n,J as o,oe as r,ie as s,de as t,X as u};
//# sourceMappingURL=DocumentForm-BGt46V4f.js.map