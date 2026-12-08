import{G as e,O as t,T as n,U as r,V as i,_ as a,d as o,l as s,m as c,p as l,w as u}from"./index-DV9hbims.js";var d=()=>i(r(`
      query GetLeads {
        Leads(sort: "rank") {
          docs {
            id
            leadTitle
            description
            stage
            rank
            createdAt
            updatedAt

            company {
              id
              companyName
              address
              industry
              phone
              email
              website
              organizationNumber
              createdAt
              updatedAt
            }

            contact {
              id
              contactName
              email
              phone
              jobTitle
              address
              notes
              createdAt
              updatedAt
            }

            assignment {
              id
              assignmentName
              fee
              status
              type
              createdAt
              updatedAt
            }
          }
        }
      }
    `))(),f=e=>i(r(`
      mutation CreateLead($data: mutationLeadInput!) {
        createLead(data: $data) {
          id
        }
      }
    `))({data:u({...e,company:e.company?.id,contact:e.contact?.id,assignment:e.assignment?.id},[`leadTitle`,`description`,`stage`,`rank`,`company`,`contact`,`assignment`])}),p=({id:e,...t})=>i(r(`
      mutation UpdateLead($id: String!, $data: mutationLeadUpdateInput!) {
        updateLead(id: $id, data: $data) {
          id
        }
      }
    `))({id:e,data:u({...t,company:t.company?.id,contact:t.contact?.id,assignment:t.assignment?.id},[`leadTitle`,`description`,`stage`,`rank`,`company`,`contact`,`assignment`])}),m=({id:e})=>i(r(`
      mutation DeleteLead($id: String!) {
        deleteLead(id: $id) {
          id
        }
      }
    `))({id:e}),h=[`Intresse`,`Pitch`,`Affär`,`Uppföljning`],g=async()=>{let e=n(await c(`SELECT * FROM assignments`),`id`),t=n(await c(`SELECT * FROM contacts`),`id`),r=n(await c(`SELECT * FROM companies`),`id`);return{Leads:{docs:(await c(`SELECT * FROM leads ORDER BY rank`)).map(b(e,t,r))}}},_=async e=>{let n=u({...e,id:t(),contact:e.contact?.id,company:e.company?.id,assignment:e.assignment?.id},[`id`,`leadTitle`,`description`,`stage`,`rank`,`contact`,`company`,`assignment`]);return{createLead:await l(`leads`,n)}},v=async e=>{let t=u({...e,contact:e.contact?.id,company:e.company?.id,assignment:e.assignment?.id},[`id`,`leadTitle`,`description`,`stage`,`rank`,`contact`,`company`,`assignment`]);return{updateLead:await a(`leads`,t,u(e,[`id`]))}},y=async({id:e})=>(await o(`leads`,{id:e}),{deleteLead:{id:e}});function b(e,t,n){return r=>({...r,assignment:e.get(r.assignment||``),contact:t.get(r.contact||``),company:n.get(r.company||``)})}var x=()=>{let t=s()?g:d;return e({queryKey:[`leads`],queryFn:()=>t(),select:e=>e.Leads?.docs?.filter(e=>!!e)||[]})};export{v as a,p as c,y as i,h as n,f as o,_ as r,m as s,x as t};
//# sourceMappingURL=useLeadsQueries-B7PxGnjz.js.map