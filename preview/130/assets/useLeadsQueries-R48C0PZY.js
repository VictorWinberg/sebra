import{X as o,Y as r,M as d,N as p,K as u,Q as L,R as l,W as m,V as i,a4 as g}from"./index-IK-FpM-Z.js";import{a as y}from"./createStyled-JTASRaWZ.js";const f=()=>o(r(`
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
    `))(),k=a=>{var t,n,e;return o(r(`
      mutation CreateLead($data: mutationLeadInput!) {
        createLead(data: $data) {
          id
        }
      }
    `))({data:d({...a,company:(t=a.company)==null?void 0:t.id,contact:(n=a.contact)==null?void 0:n.id,assignment:(e=a.assignment)==null?void 0:e.id},["leadTitle","description","stage","rank","company","contact","assignment"])})},w=({id:a,...t})=>{var n,e,s;return o(r(`
      mutation UpdateLead($id: String!, $data: mutationLeadUpdateInput!) {
        updateLead(id: $id, data: $data) {
          id
        }
      }
    `))({id:a,data:d({...t,company:(n=t.company)==null?void 0:n.id,contact:(e=t.contact)==null?void 0:e.id,assignment:(s=t.assignment)==null?void 0:s.id},["leadTitle","description","stage","rank","company","contact","assignment"])})},S=({id:a})=>o(r(`
      mutation DeleteLead($id: String!) {
        deleteLead(id: $id) {
          id
        }
      }
    `))({id:a}),$=["Intresse","Pitch","Affär","Uppföljning"],A=async()=>{const a=m(await i("SELECT * FROM assignments"),"id"),t=m(await i("SELECT * FROM contacts"),"id"),n=m(await i("SELECT * FROM companies"),"id");return{Leads:{docs:(await i("SELECT * FROM leads ORDER BY rank")).map(E(a,t,n))}}},G=async a=>{var e,s,c;const t=d({...a,id:p(),contact:(e=a.contact)==null?void 0:e.id,company:(s=a.company)==null?void 0:s.id,assignment:(c=a.assignment)==null?void 0:c.id},["id","leadTitle","description","stage","rank","contact","company","assignment"]);return{createLead:await u("leads",t)}},R=async a=>{var e,s,c;const t=d({...a,contact:(e=a.contact)==null?void 0:e.id,company:(s=a.company)==null?void 0:s.id,assignment:(c=a.assignment)==null?void 0:c.id},["id","leadTitle","description","stage","rank","contact","company","assignment"]);return{updateLead:await L("leads",t,d(a,["id"]))}},q=async({id:a})=>(await l("leads",{id:a}),{deleteLead:{id:a}});function E(a,t,n){return e=>({...e,assignment:a.get(e.assignment||""),contact:t.get(e.contact||""),company:n.get(e.company||"")})}const D=()=>{const t=y()?A:f;return g({queryKey:["leads"],queryFn:()=>t(),select:n=>{var e,s;return((s=(e=n.Leads)==null?void 0:e.docs)==null?void 0:s.filter(c=>!!c))||[]}})};export{$ as L,k as a,R as b,G as c,w as d,q as e,S as f,D as u};
//# sourceMappingURL=useLeadsQueries-R48C0PZY.js.map
