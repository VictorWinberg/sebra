import{a as e}from"./rolldown-runtime-Dd404Og2.js";import{$n as t,A as n,E as r,Et as i,G as a,K as o,N as s,O as c,P as l,T as u,U as d,V as f,W as p,Wn as m,_ as h,ct as g,d as _,f as v,it as y,j as b,l as x,m as S,p as C,u as w,w as T,wt as E}from"./index-DwmlFbcD.js";import{a as D}from"./MoreHoriz-KMtMlF45.js";import{f as O,h as k,n as A,r as j}from"./SebraForm-VHioDWQh.js";import{t as M}from"./TextField-B3PaFtQ5.js";import{n as N,t as P}from"./index.esm-yawkCrhr.js";import{t as F}from"./DataTable-BJwDG99H.js";import{t as I}from"./SebraDialog-BltdQkur.js";import{n as L}from"./useContactsQueries-DboYRlWG.js";var R=e(l(),1),z=async()=>{let[e,t,n]=await Promise.all([S(`SELECT * FROM interactions`),S(`SELECT * FROM contacts`),S(`SELECT * FROM companies`)]),r=e.map(e=>({...e,contacts:[]})),i=u(r,`id`),a=u(t,`id`),o=u(n,`id`);return(await S(`SELECT * FROM interaction_contacts`)).forEach(e=>{let t=i.get(e.interactionId),n=a.get(e.contactId),r=o.get(n?.company||``);t&&n&&(t.contacts=t.contacts||[]).push({...n,company:r})}),{Interactions:{docs:Array.from(i.values())}}},B=async e=>{let t=await C(`interactions`,T({...e,id:c()},[`id`,`interactionType`,`interactionDate`,`notes`]));return await U({id:t.id,contacts:e.contacts}),{createInteraction:t}},V=async e=>{let t=await h(`interactions`,T(e,[`interactionType`,`interactionDate`,`notes`]),T(e,[`id`]));return await W(e),{updateInteraction:t}},H=async({id:e})=>(await G({id:e}),await _(`interactions`,{id:e}),{deleteInteraction:{id:e}}),U=async e=>{await v(`interaction_contacts`,(e.contacts||[]).map(({id:t})=>({interactionId:e.id,contactId:t})))},W=async e=>{await G(e),await U(e)},G=async({id:e})=>{await _(`interaction_contacts`,{interactionId:e})},K=()=>f(d(`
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
    `))(),q=e=>f(d(`
      mutation CreateInteraction($data: mutationInteractionInput!) {
        createInteraction(data: $data) {
          id
        }
      }
    `))({data:T({...e,contacts:(e.contacts||[]).map(e=>e.id)},[`interactionType`,`interactionDate`,`notes`,`contacts`])}),J=e=>f(d(`
      mutation UpdateInteraction($id: String!, $data: mutationInteractionUpdateInput!) {
        updateInteraction(id: $id, data: $data) {
          id
        }
      }
    `))({id:e.id,data:T({...e,contacts:(e.contacts||[]).map(e=>e.id)},[`interactionType`,`interactionDate`,`notes`,`contacts`])}),Y=e=>f(d(`
      mutation DeleteInteraction($id: String!) {
        deleteInteraction(id: $id) {
          id
        }
      }
    `))({id:e.id}),X=()=>{let e=x(),t=o(),{showSnackbar:n}=w();return p({mutationFn:e?B:q,onSuccess:()=>{t.invalidateQueries({queryKey:[`interactions`]}),n(`Interaktion sparat!`)},onError:()=>{n(`Ett fel uppstod när interaktionen skulle sparas.`,`error`)}})},Z=()=>{let e=x(),t=o(),{showSnackbar:n}=w();return p({mutationFn:e?V:J,onSuccess:()=>{t.invalidateQueries({queryKey:[`interactions`]}),n(`Interaktion uppdaterat!`)},onError:()=>{n(`Ett fel uppstod när interaktionen skulle uppdateras.`,`error`)}})},Q=()=>{let e=x(),t=o(),{showSnackbar:n}=w();return p({mutationFn:e?H:Y,onSuccess:()=>{t.invalidateQueries({queryKey:[`interactions`]}),n(`Interaktion borttaget!`)},onError:()=>{n(`Ett fel uppstod när interaktionen skulle tas bort.`,`error`)}})},$=m(),ee=e(t(),1),te=({formProps:e,...t})=>{let{data:n=[]}=L(),{control:a,handleSubmit:o,register:s,formState:{errors:c}}=N(e);return(0,$.jsx)(A,{...t,handleSubmit:o,children:(0,$.jsxs)(g,{container:!0,spacing:2,children:[(0,$.jsx)(g,{size:{xs:12,sm:6},children:(0,$.jsxs)(g,{container:!0,spacing:2,children:[(0,$.jsx)(g,{size:12,children:(0,$.jsx)(M,{fullWidth:!0,label:`Typ av interaktion`,type:`text`,margin:`none`,...s(`interactionType`,{required:!0}),error:!!c.interactionType})}),(0,$.jsx)(g,{size:12,children:(0,$.jsx)(M,{multiline:!0,fullWidth:!0,minRows:4,label:`Noteringar`,type:`text`,margin:`none`,...s(`notes`),error:!!c.notes})})]})}),(0,$.jsx)(g,{size:{xs:12,sm:6},children:(0,$.jsxs)(g,{container:!0,spacing:2,children:[(0,$.jsx)(g,{size:12,children:(0,$.jsx)(P,{control:a,name:`interactionDate`,rules:{required:!0},render:({field:e})=>(0,$.jsx)(O,{label:`Interaktionsdatum`,value:(0,R.default)(e.value),inputRef:e.ref,onChange:t=>e.onChange(b(t))})})}),(0,$.jsx)(g,{size:12,children:(0,$.jsx)(P,{name:`contacts`,control:a,render:({field:e})=>(0,$.jsx)(k,{multiple:!0,disableCloseOnSelect:!0,id:`multiple-contacts`,options:n,getOptionKey:e=>e.id,getOptionLabel:e=>e.contactName,isOptionEqualToValue:(e,t)=>e.id===t.id,value:r(e.value||[],`id`),onChange:(t,n)=>e.onChange(r(n,`id`)),renderInput:e=>(0,$.jsx)(M,{...e,label:`Kontakter`,variant:`outlined`,fullWidth:!0,error:!!c.contacts}),renderTags:(e,t)=>e.map((e,n)=>(0,ee.createElement)(i,{...t({index:n}),key:e.id,label:e.contactName}))})})})]})})]})})},ne=({interactions:e,isLoading:t,defaultValues:a})=>{let{mutate:o}=X(),{mutate:c}=Z(),{mutate:l}=Q();return(0,$.jsx)(F,{data:e,getRowId:e=>e.id,state:{isLoading:t},columns:[{accessorKey:`interactionType`,header:`Typ`,filterVariant:`multi-select`},{accessorKey:`contacts`,header:`Kontakter`,minSize:150,enableEditing:!1,Cell:({cell:e})=>(0,$.jsx)(y,{disablePadding:!0,children:r(e.getValue(),`id`).map(e=>(0,$.jsx)(D,{sx:{py:.25},disableGutters:!0,children:(0,$.jsx)(i,{component:j,variant:`outlined`,avatar:(0,$.jsx)(E,{...n(e.contactName)}),label:e.contactName,to:`/home/contacts/${e.id}`,clickable:!0,size:`small`})},e.id))})},{accessorKey:`notes`,header:`Noteringar`},{accessorKey:`interactionDate`,accessorFn:e=>(0,R.default)(e.interactionDate),header:`Interaktionsdatum`,filterVariant:`date-range`,enableEditing:!1,Cell:({cell:e})=>b(s(e.getValue()))}],renderEditRowDialogContent:({row:e,table:t})=>(0,$.jsx)(I,{table:t,row:e,titles:{creating:`Ny interaktion`,editing:`Redigera interaktion`},FormComponent:te,defaultValues:a}),onCreate:e=>o(e),onUpdate:e=>c(e),onDelete:e=>l(e)})},re=e=>{let t=x()?z:K,n=e?.contactIds;return a({queryKey:[`interactions`],queryFn:()=>t(),select:e=>{let t=e.Interactions?.docs?.filter(e=>!!e)||[];if(!n)return t;let r=new Set(n.filter(e=>!!e));return t.filter(e=>e.contacts?.some(e=>r.has(e.id)))}})};export{ne as n,re as t};
//# sourceMappingURL=useInteractionsQueries-zZVEHWLA.js.map