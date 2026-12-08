import{M as F,N as y,Q as R,R as K,U as E,V as M,W as I,X as C,Y as g,Z as x,$ as b,a0 as k,a1 as D,j as n,G as d,z as S,r as $,C as L,K as j,a2 as A,a3 as G,a4 as N,a5 as O}from"./index-C7UXcOTB.js";import{D as V}from"./useAppPath-C_8G677m.js";import{S as U,D as W,A as _,R as z}from"./RouterLink-BbgjBiht.js";import{S as P}from"./SebraDialog-9qC0v9Uw.js";import{f as w,t as B}from"./date-CU1hsq67.js";import{a as h}from"./createStyled-DPaXUuz8.js";import{u as X,C as T}from"./index.esm-LlgWE1hb.js";import{u as Y}from"./useContactsQueries-Cd4q49CA.js";import{T as f}from"./TextField-Chu3UQXp.js";import{L as Z}from"./MoreHoriz-D3FY3o_T.js";const H=async()=>{const[t,e,r]=await Promise.all([I("SELECT * FROM interactions"),I("SELECT * FROM contacts"),I("SELECT * FROM companies")]),c=t.map(s=>({...s,contacts:[]})),u=C(c,"id"),l=C(e,"id"),a=C(r,"id");return(await I("SELECT * FROM interaction_contacts")).forEach(s=>{const p=u.get(s.interactionId),m=l.get(s.contactId),Q=a.get((m==null?void 0:m.company)||"");!p||!m||(p.contacts=p.contacts||[]).push({...m,company:Q})}),{Interactions:{docs:Array.from(u.values())}}},J=async t=>{const e=await F("interactions",y({...t,id:R()},["id","interactionType","interactionDate","notes"]));return await q({id:e.id,contacts:t.contacts}),{createInteraction:e}},tt=async t=>{const e=await K("interactions",y(t,["interactionType","interactionDate","notes"]),y(t,["id"]));return await nt(t),{updateInteraction:e}},et=async({id:t})=>(await v({id:t}),await E("interactions",{id:t}),{deleteInteraction:{id:t}}),q=async t=>{await M("interaction_contacts",(t.contacts||[]).map(({id:e})=>({interactionId:t.id,contactId:e})))},nt=async t=>{await v(t),await q(t)},v=async({id:t})=>{await E("interaction_contacts",{interactionId:t})},at=()=>g(x(`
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
    `))({id:t.id}),st=()=>{const t=h(),e=b(),{showSnackbar:r}=k();return D({mutationFn:t?J:rt,onSuccess:()=>{e.invalidateQueries({queryKey:["interactions"]}),r("Interaktion sparat!")},onError:()=>{r("Ett fel uppstod när interaktionen skulle sparas.","error")}})},ct=()=>{const t=h(),e=b(),{showSnackbar:r}=k();return D({mutationFn:t?tt:ot,onSuccess:()=>{e.invalidateQueries({queryKey:["interactions"]}),r("Interaktion uppdaterat!")},onError:()=>{r("Ett fel uppstod när interaktionen skulle uppdateras.","error")}})},ut=()=>{const t=h(),e=b(),{showSnackbar:r}=k();return D({mutationFn:t?et:it,onSuccess:()=>{e.invalidateQueries({queryKey:["interactions"]}),r("Interaktion borttaget!")},onError:()=>{r("Ett fel uppstod när interaktionen skulle tas bort.","error")}})},dt=({formProps:t,...e})=>{const{data:r=[]}=Y(),{control:c,handleSubmit:u,register:l,formState:{errors:a}}=X(t);return n.jsx(U,{...e,handleSubmit:u,children:n.jsxs(d,{container:!0,spacing:2,children:[n.jsx(d,{item:!0,xs:12,sm:6,children:n.jsxs(d,{container:!0,spacing:2,children:[n.jsx(d,{item:!0,xs:12,children:n.jsx(f,{fullWidth:!0,label:"Typ av interaktion",type:"text",margin:"none",...l("interactionType",{required:!0}),error:!!a.interactionType})}),n.jsx(d,{item:!0,xs:12,children:n.jsx(f,{multiline:!0,fullWidth:!0,minRows:4,label:"Noteringar",type:"text",margin:"none",...l("notes"),error:!!a.notes})})]})}),n.jsx(d,{item:!0,xs:12,sm:6,children:n.jsxs(d,{container:!0,spacing:2,children:[n.jsx(d,{item:!0,xs:12,children:n.jsx(T,{control:c,name:"interactionDate",rules:{required:!0},render:({field:o})=>n.jsx(W,{label:"Interaktionsdatum",value:S(o.value),inputRef:o.ref,onChange:i=>o.onChange(w(i))})})}),n.jsx(d,{item:!0,xs:12,children:n.jsx(T,{name:"contacts",control:c,render:({field:o})=>n.jsx(_,{multiple:!0,disableCloseOnSelect:!0,id:"multiple-contacts",options:r,getOptionKey:i=>i.id,getOptionLabel:i=>i.contactName,isOptionEqualToValue:(i,s)=>i.id===s.id,value:j(o.value||[],"id"),onChange:(i,s)=>o.onChange(j(s,"id")),renderInput:i=>n.jsx(f,{...i,label:"Kontakter",variant:"outlined",fullWidth:!0,error:!!a.contacts}),renderTags:(i,s)=>i.map((p,m)=>$.createElement(L,{...s({index:m}),key:p.id,label:p.contactName}))})})})]})})]})})},jt=({interactions:t,isLoading:e,defaultValues:r})=>{const{mutate:c}=st(),{mutate:u}=ct(),{mutate:l}=ut();return n.jsx(V,{data:t,getRowId:a=>a.id,state:{isLoading:e},columns:[{accessorKey:"interactionType",header:"Typ",filterVariant:"multi-select"},{accessorKey:"contacts",header:"Kontakter",minSize:150,enableEditing:!1,Cell:({cell:a})=>n.jsx(A,{disablePadding:!0,children:j(a.getValue(),"id").map(o=>n.jsx(Z,{sx:{py:.25},disableGutters:!0,children:n.jsx(L,{component:z,variant:"outlined",avatar:n.jsx(G,{...N(o.contactName)}),label:o.contactName,to:`/home/contacts/${o.id}`,clickable:!0,size:"small"})},o.id))})},{accessorKey:"notes",header:"Noteringar"},{accessorKey:"interactionDate",accessorFn:a=>S(a.interactionDate),header:"Interaktionsdatum",filterVariant:"date-range",enableEditing:!1,Cell:({cell:a})=>w(B(a.getValue()))}],renderEditRowDialogContent:({row:a,table:o})=>n.jsx(P,{table:o,row:a,titles:{creating:"Ny interaktion",editing:"Redigera interaktion"},FormComponent:dt,defaultValues:r}),onCreate:a=>c(a),onUpdate:a=>u(a),onDelete:a=>l(a)})},bt=()=>{const e=h()?H:at;return O({queryKey:["interactions"],queryFn:()=>e(),select:r=>{var c,u;return((u=(c=r.Interactions)==null?void 0:c.docs)==null?void 0:u.filter(l=>!!l))||[]}})};export{jt as I,bt as u};
//# sourceMappingURL=useInteractionsQueries-CwM0K8r_.js.map
