import{K as F,M as y,N as R,Q as K,R as E,U as M,V as I,W as C,X as g,Y as x,Z as b,$ as k,a0 as D,j as a,G as m,z as S,r as $,C as w,J as f,a1 as A,a2 as G,a3 as N,a4 as O}from"./index-IK-FpM-Z.js";import{D as V}from"./useAppPath-JYgnecgG.js";import{S as U,D as W,A as _,R as z}from"./RouterLink-nZM5wnfw.js";import{S as P}from"./SebraDialog-EnGMNael.js";import{f as L,t as B}from"./date-BXyq_pZS.js";import{a as h}from"./createStyled-JTASRaWZ.js";import{u as J,C as T}from"./index.esm-CRktXLmp.js";import{u as X}from"./useContactsQueries-Dg_caoW2.js";import{T as j}from"./TextField-C4gTgA0-.js";import{L as Y}from"./MoreHoriz-BKQa6weM.js";const Z=async()=>{const[t,e,o]=await Promise.all([I("SELECT * FROM interactions"),I("SELECT * FROM contacts"),I("SELECT * FROM companies")]),c=t.map(s=>({...s,contacts:[]})),p=C(c,"id"),u=C(e,"id"),n=C(o,"id");return(await I("SELECT * FROM interaction_contacts")).forEach(s=>{const d=p.get(s.interactionId),l=u.get(s.contactId),Q=n.get((l==null?void 0:l.company)||"");!d||!l||(d.contacts=d.contacts||[]).push({...l,company:Q})}),{Interactions:{docs:Array.from(p.values())}}},H=async t=>{const e=await F("interactions",y({...t,id:R()},["id","interactionType","interactionDate","notes"]));return await q({id:e.id,contacts:t.contacts}),{createInteraction:e}},tt=async t=>{const e=await K("interactions",y(t,["interactionType","interactionDate","notes"]),y(t,["id"]));return await nt(t),{updateInteraction:e}},et=async({id:t})=>(await v({id:t}),await E("interactions",{id:t}),{deleteInteraction:{id:t}}),q=async t=>{await M("interaction_contacts",(t.contacts||[]).map(({id:e})=>({interactionId:t.id,contactId:e})))},nt=async t=>{await v(t),await q(t)},v=async({id:t})=>{await E("interaction_contacts",{interactionId:t})},at=()=>g(x(`
      query GetInteractions {
        Interactions(sort: "interactionDate:desc") {
          docs {
            id
            interactionType
            interactionDate
            notes
            createdAt
            updatedAt

            contacts {
              id
              contactName
              email
              phone
              jobTitle
              address
              createdAt
              updatedAt
            }
          }
        }
      }
    `))(),rt=t=>g(x(`
      mutation CreateInteraction($data: mutationInteractionInput!) {
        createInteraction(data: $data) {
          id
        }
      }
    `))({data:y({...t,contacts:(t.contacts||[]).map(e=>e.id)},["interactionType","interactionDate","notes","contacts"])}),ot=t=>g(x(`
      mutation UpdateInteraction($id: String!, $data: mutationInteractionUpdateInput!) {
        updateInteraction(id: $id, data: $data) {
          id
        }
      }
    `))({id:t.id,data:y({...t,contacts:(t.contacts||[]).map(e=>e.id)},["interactionType","interactionDate","notes","contacts"])}),it=t=>g(x(`
      mutation DeleteInteraction($id: String!) {
        deleteInteraction(id: $id) {
          id
        }
      }
    `))({id:t.id}),st=()=>{const t=h(),e=b(),{showSnackbar:o}=k();return D({mutationFn:t?H:rt,onSuccess:()=>{e.invalidateQueries({queryKey:["interactions"]}),o("Interaktion sparat!")},onError:()=>{o("Ett fel uppstod när interaktionen skulle sparas.","error")}})},ct=()=>{const t=h(),e=b(),{showSnackbar:o}=k();return D({mutationFn:t?tt:ot,onSuccess:()=>{e.invalidateQueries({queryKey:["interactions"]}),o("Interaktion uppdaterat!")},onError:()=>{o("Ett fel uppstod när interaktionen skulle uppdateras.","error")}})},ut=()=>{const t=h(),e=b(),{showSnackbar:o}=k();return D({mutationFn:t?et:it,onSuccess:()=>{e.invalidateQueries({queryKey:["interactions"]}),o("Interaktion borttaget!")},onError:()=>{o("Ett fel uppstod när interaktionen skulle tas bort.","error")}})},dt=({formProps:t,...e})=>{const{data:o=[]}=X(),{control:c,handleSubmit:p,register:u,formState:{errors:n}}=J(t);return a.jsx(U,{...e,handleSubmit:p,children:a.jsxs(m,{container:!0,spacing:2,children:[a.jsx(m,{item:!0,xs:12,sm:6,children:a.jsxs(m,{container:!0,spacing:2,children:[a.jsx(m,{item:!0,xs:12,children:a.jsx(j,{fullWidth:!0,label:"Typ av interaktion",type:"text",margin:"none",...u("interactionType",{required:!0}),error:!!n.interactionType})}),a.jsx(m,{item:!0,xs:12,children:a.jsx(j,{multiline:!0,fullWidth:!0,minRows:4,label:"Noteringar",type:"text",margin:"none",...u("notes"),error:!!n.notes})})]})}),a.jsx(m,{item:!0,xs:12,sm:6,children:a.jsxs(m,{container:!0,spacing:2,children:[a.jsx(m,{item:!0,xs:12,children:a.jsx(T,{control:c,name:"interactionDate",rules:{required:!0},render:({field:r})=>a.jsx(W,{label:"Interaktionsdatum",value:S(r.value),inputRef:r.ref,onChange:i=>r.onChange(L(i))})})}),a.jsx(m,{item:!0,xs:12,children:a.jsx(T,{name:"contacts",control:c,render:({field:r})=>a.jsx(_,{multiple:!0,disableCloseOnSelect:!0,id:"multiple-contacts",options:o,getOptionKey:i=>i.id,getOptionLabel:i=>i.contactName,isOptionEqualToValue:(i,s)=>i.id===s.id,value:f(r.value||[],"id"),onChange:(i,s)=>r.onChange(f(s,"id")),renderInput:i=>a.jsx(j,{...i,label:"Kontakter",variant:"outlined",fullWidth:!0,error:!!n.contacts}),renderTags:(i,s)=>i.map((d,l)=>$.createElement(w,{...s({index:l}),key:d.id,label:d.contactName}))})})})]})})]})})},ft=({interactions:t,isLoading:e,defaultValues:o})=>{const{mutate:c}=st(),{mutate:p}=ct(),{mutate:u}=ut();return a.jsx(V,{data:t,getRowId:n=>n.id,state:{isLoading:e},columns:[{accessorKey:"interactionType",header:"Typ",filterVariant:"multi-select"},{accessorKey:"contacts",header:"Kontakter",minSize:150,enableEditing:!1,Cell:({cell:n})=>a.jsx(A,{disablePadding:!0,children:f(n.getValue(),"id").map(r=>a.jsx(Y,{sx:{py:.25},disableGutters:!0,children:a.jsx(w,{component:z,variant:"outlined",avatar:a.jsx(G,{...N(r.contactName)}),label:r.contactName,to:`/home/contacts/${r.id}`,clickable:!0,size:"small"})},r.id))})},{accessorKey:"notes",header:"Noteringar"},{accessorKey:"interactionDate",accessorFn:n=>S(n.interactionDate),header:"Interaktionsdatum",filterVariant:"date-range",enableEditing:!1,Cell:({cell:n})=>L(B(n.getValue()))}],renderEditRowDialogContent:({row:n,table:r})=>a.jsx(P,{table:r,row:n,titles:{creating:"Ny interaktion",editing:"Redigera interaktion"},FormComponent:dt,defaultValues:o}),onCreate:n=>c(n),onUpdate:n=>p(n),onDelete:n=>u(n)})},bt=t=>{const o=h()?Z:at,c=t==null?void 0:t.contactIds;return O({queryKey:["interactions"],queryFn:()=>o(),select:p=>{var r,i;const u=((i=(r=p.Interactions)==null?void 0:r.docs)==null?void 0:i.filter(s=>!!s))||[];if(!c)return u;const n=new Set(c.filter(s=>!!s));return u.filter(s=>{var d;return(d=s.contacts)==null?void 0:d.some(l=>n.has(l.id))})}})};export{ft as I,bt as u};
//# sourceMappingURL=useInteractionsQueries-BMO5gcv2.js.map
