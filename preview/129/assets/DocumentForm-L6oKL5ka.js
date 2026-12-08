import{y as q,j as r,Y as y,Z as h,N as R,ae as A,Q as P,M as G,U as K,af as M,ag as U,ah as E,ai as k,aj as Q,$ as D,a0 as w,a1 as x,ak as L,al as W,a5 as v,am as O,H as T,r as j,B as b,b as z,G as f,S as B}from"./index-Bpsy2E1s.js";import{a as l}from"./createStyled-DqVLUPRE.js";import{u as H,C as S}from"./index.esm-Dyxi7b9h.js";import{u as J}from"./useAppPath-CeRaLDCZ.js";import{S as N,A as V}from"./RouterLink-CmJVsZAt.js";import{T as F}from"./TextField-MsHuG7be.js";const X=q(r.jsx("path",{d:"M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96M17 13l-5 5-5-5h3V9h4v4z"}),"CloudDownload"),Y=q(r.jsx("path",{d:"M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96M14 13v4h-4v-4H7l5-5 5 5z"}),"CloudUpload"),Z=e=>y(h(`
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
    `))({where:e}),ee=e=>y(h(`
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
    `))({id:e.id}),te=e=>y(h(`
      mutation DeleteDocument($id: String!) {
        deleteMedia(id: $id) {
          id
        }
      }
    `))({id:e.id}),ne=e=>y(h(`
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
    `))({where:e}),oe=e=>y(h(`
      mutation CreateDocumentReference($data: mutationDocumentReferenceInput!) {
        createDocumentReference(data: $data) {
          id
        }
      }
    `))({data:{...R(e,["entityId","entityType"]),document:e.document.id}}),re=e=>y(h(`
      mutation UpdateDocumentReference($id: String!, $data: mutationDocumentReferenceUpdateInput!) {
        updateDocumentReference(id: $id, data: $data) {
          id
        }
      }
    `))({id:e.id,data:{...R(e,["entityId","entityType"]),document:e.document.id}}),se=e=>y(h(`
      mutation DeleteDocumentReference($id: String!) {
        deleteDocumentReference(id: $id) {
          id
        }
      }
    `))({id:e.id}),ae=async e=>{const n=await M("document_references",U(e)),{allMedia:t}=await E({id:{in:n.map(o=>o.document)}}),s=(t==null?void 0:t.docs)??[];return{DocumentReferences:{docs:n.flatMap(o=>{const i=s.find(m=>(m==null?void 0:m.id)===o.document);return i?[{...o,document:i}]:[]})}}},$=async e=>{A(e,["document","entityType","entityId"]);const n=R({...e,id:P(),document:e.document.id},["id","document","entityType","entityId"]);return{createDocumentReference:await G("document_references",n)}},ie=async({id:e,...n})=>(await C({id:e}),{updateDocumentReference:(await $(n)).createDocumentReference}),C=async({id:e})=>({deleteDocumentReference:await K("document_references",{id:e})}),ce=async e=>{const{upload:n,alt:t}=e;if(!n)throw new Error("No file provided");const s=k("jwt"),a=k("workspace"),o=new FormData;o.append("file",n),o.append("_payload",JSON.stringify({alt:t,workspace:a}));const i=await fetch(`${Q}/media`,{method:"POST",body:o,headers:{...s&&{Authorization:`JWT ${s}`},...a&&{"X-Payload-Workspace":a}}});if(!i.ok)throw new Error("Failed to upload document");return await i.json()},ue=async e=>{const{upload:n,alt:t}=e,s=k("jwt"),a=k("workspace");let o,i={};n?(o=new FormData,o.append("file",n),o.append("_payload",JSON.stringify({alt:t,workspace:a}))):(o=JSON.stringify({alt:t}),i={"Content-Type":"application/json"});const m=await fetch(`${Q}/media/?where[id][equals]=${e.id}`,{method:"PATCH",body:o,headers:{...s&&{Authorization:`JWT ${s}`},...a&&{"X-Payload-Workspace":a},...i}});if(!m.ok)throw new Error("Failed to update document");return await m.json()},Re=()=>{const e=l(),n=D(),{showSnackbar:t}=w();return x({mutationFn:e?L:ce,onSuccess:()=>{n.invalidateQueries({queryKey:["documents"]}),n.invalidateQueries({queryKey:["document_references"]}),t("Dokumentet sparat!")},onError:()=>{t("Ett fel uppstod när dokumentet skulle sparas.","error")}})},ve=()=>{const e=l(),n=D(),{showSnackbar:t}=w();return x({mutationFn:e?L:ue,onSuccess:()=>{n.invalidateQueries({queryKey:["documents"]}),n.invalidateQueries({queryKey:["document_references"]}),t("Dokumentet uppdaterat!")},onError:()=>{t("Ett fel uppstod när dokumentet skulle uppdateras.","error")}})},ge=()=>{const e=l(),n=D(),{showSnackbar:t}=w();return x({mutationFn:e?W:te,onSuccess:()=>{setTimeout(()=>{n.invalidateQueries({queryKey:["documents"]}),n.invalidateQueries({queryKey:["document_references"]})},100),t("Dokumentet borttaget!")},onError:()=>{t("Ett fel uppstod när dokumentet skulle tas bort.","error")}})},be=()=>{const e=l(),n=D(),{showSnackbar:t}=w();return x({mutationFn:e?$:oe,onSuccess:()=>{n.invalidateQueries({queryKey:["document_references"]}),t("Dokument skapat!")},onError:()=>{t("Ett fel uppstod när dokumentet skulle skapas.","error")}})},Se=()=>{const e=l(),n=D(),{showSnackbar:t}=w();return x({mutationFn:e?ie:re,onSuccess:()=>{n.invalidateQueries({queryKey:["document_references"]}),t("Dokument uppdaterat!")},onError:()=>{t("Ett fel uppstod när dokumentet skulle uppdateras.","error")}})},Fe=()=>{const e=l(),n=D(),{showSnackbar:t}=w();return x({mutationFn:e?C:se,onSuccess:()=>{n.invalidateQueries({queryKey:["document_references"]}),t("Dokument borttaget!")},onError:()=>{t("Ett fel uppstod när dokumentet skulle tas bort.","error")}})},de=e=>{const t=l()?E:Z;return v({queryKey:["documents",e],queryFn:()=>t(e),select:s=>{var a,o;return((o=(a=s.allMedia)==null?void 0:a.docs)==null?void 0:o.filter(i=>!!i))||[]},enabled:e})},qe=e=>{const t=l()?O:ee;return v({queryKey:["documents",e],queryFn:e?()=>t({id:e}):void 0,select:s=>s==null?void 0:s.Media,enabled:!!e})},Ee=e=>{const t=l()?ae:ne;return v({queryKey:["document_references",e],queryFn:()=>t(e),select:s=>{var a,o;return((o=(a=s.DocumentReferences)==null?void 0:a.docs)==null?void 0:o.filter(i=>!!i))||[]},enabled:e&&Object.keys(e).length>0})},le=({onChange:e,children:n,...t})=>{const s=a=>{var i;const o=(i=a.target.files)==null?void 0:i[0];o&&(e==null||e(o))};return r.jsxs(T,{component:"label",role:void 0,variant:"contained",tabIndex:-1,startIcon:r.jsx(Y,{}),...t,children:[n,r.jsx("input",{type:"file",style:{display:"none"},onChange:s})]})};function me(){const[e,n]=j.useState([window.innerWidth,window.innerHeight]);return j.useEffect(()=>{const t=pe(()=>{n([window.innerWidth,window.innerHeight])},200);return window.addEventListener("resize",t),()=>window.removeEventListener("resize",t)},[]),e}const pe=(e,n)=>{let t;return(...s)=>{let a;return clearTimeout(t),t=setTimeout(()=>{a=e(...s)},n),a}},fe=["application/pdf","application/json","image/*","text/*","video/*","audio/*"],ye=({url:e,mimeType:n})=>{const t=me(),s=j.useRef(null);if(!e||!n||!fe.some(o=>n.match(o)))return;const a=()=>n.startsWith("image/")?r.jsx("img",{src:e,alt:"Preview",style:{width:"100%",height:"100%",objectFit:"cover"}}):r.jsx("iframe",{ref:s,src:e,title:"Preview",style:{width:"100%",height:"100%",border:"none"}},`${t}`);return r.jsx(b,{sx:{mx:-1,overflow:"hidden"},children:r.jsx(b,{sx:{width:"100%",height:"50vh",px:1},children:a()})})},Qe=({formProps:e,...n})=>{const t=z(),s=J(),a=!t.pathname.startsWith(s("/documents")),{data:o=[]}=de(),{control:i,handleSubmit:m,watch:I,setValue:p}=H(e),u=I(),_=d=>{p("upload",d),p("alt",d.name)};return j.useEffect(()=>{if(u.id){const d=o.find(c=>c.id===u.id);d&&(p("upload",void 0),p("alt",d.alt))}else p("upload",void 0),p("alt","")},[u.id,p,o]),r.jsx(N,{...n,handleSubmit:m,children:r.jsxs(f,{container:!0,spacing:2,children:[r.jsx(f,{item:!0,xs:12,md:6,children:r.jsxs(f,{container:!0,spacing:2,children:[r.jsx(f,{item:!0,xs:12,children:r.jsx(S,{control:i,name:"alt",rules:{required:!0},defaultValue:"",render:({field:d,fieldState:c})=>r.jsx(F,{fullWidth:!0,label:"Dokumentnamn",type:"text",margin:"none",...d,error:!!c.error})})}),r.jsx(f,{item:!0,xs:12,children:r.jsxs(B,{spacing:2,direction:"row",children:[!u.createdAt&&r.jsx(le,{onChange:_,disabled:!!u.id,children:"Välj dokument"}),r.jsx(T,{startIcon:r.jsx(X,{}),variant:"contained",href:u.url||"#",download:u.alt,disabled:!u.url,children:"Ladda ner"})]})}),r.jsx(f,{item:!0,xs:12,children:!u.url&&a&&r.jsx(S,{name:"id",control:i,render:({field:d})=>r.jsx(V,{options:o,getOptionKey:c=>c.id,getOptionLabel:c=>c.alt||"",value:o.find(c=>c.id===d.value)||null,onChange:(c,g)=>d.onChange(g?g.id:void 0),renderInput:c=>r.jsx(F,{...c,label:"Välj existerande dokument",variant:"outlined",fullWidth:!0})})})})]})}),r.jsx(f,{item:!0,xs:12,md:6,children:r.jsx(ye,{url:u.url,mimeType:u.mimeType})})]})})};export{Qe as D,Re as a,ve as b,be as c,Fe as d,de as e,ge as f,qe as g,Se as h,Ee as u};
//# sourceMappingURL=DocumentForm-L6oKL5ka.js.map
