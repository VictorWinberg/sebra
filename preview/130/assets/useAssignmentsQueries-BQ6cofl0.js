import{X as p,Y as g,M as d,N as Q,K as E,Q as M,R as A,U as R,V as m,aC as C,W as u,aD as T,ae as $,a4 as b}from"./index-IK-FpM-Z.js";import{a as x}from"./createStyled-JTASRaWZ.js";const q=()=>p(g(`
      query GetAssignments {
        Assignments(sort: "assignmentName") {
          docs {
            id
            assignmentName
            fee
            status
            type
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

            externalContact {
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

            responsibleContacts {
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
    `))(),F=t=>p(g(`
      query GetAssignment($id: String!) {
        Assignment(id: $id) {
          id
          assignmentName
          fee
          status
          type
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

          externalContact {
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

          responsibleContacts {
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
    `))({id:t.id}),O=t=>{var n,e;return p(g(`
      mutation CreateAssignment($data: mutationAssignmentInput!) {
        createAssignment(data: $data) {
          id
        }
      }
    `))({data:d({...t,externalContact:(n=t.externalContact)==null?void 0:n.id,company:(e=t.company)==null?void 0:e.id,responsibleContacts:(t.responsibleContacts||[]).map(a=>a.id)},["assignmentName","fee","status","type","externalContact","company","responsibleContacts"])})},h=({id:t,...n})=>{var e,a;return p(g(`
      mutation UpdateAssignment($id: String!, $data: mutationAssignmentUpdateInput!) {
        updateAssignment(id: $id, data: $data) {
          id
        }
      }
    `))({id:t,data:d({...n,externalContact:(e=n.externalContact)==null?void 0:e.id,company:(a=n.company)==null?void 0:a.id,responsibleContacts:(n.responsibleContacts||[]).map(o=>o.id)},["assignmentName","fee","status","type","externalContact","company","responsibleContacts"])})},j=({id:t})=>p(g(`
      mutation DeleteAssignment($id: String!) {
        deleteAssignment(id: $id) {
          id
        }
      }
    `))({id:t}),I=async()=>{const[t,n,e,a]=await Promise.all([m("SELECT * FROM assignments ORDER BY assignment_name"),m("SELECT * FROM assignment_responsible_contacts"),m("SELECT * FROM contacts"),m("SELECT * FROM companies")]),o=C(n,"assignmentId"),i=u(e,"id"),c=u(a,"id");return{Assignments:{docs:t.map(L(o,i,c))}}},S=async({id:t})=>{const[n,e,a,o]=await Promise.all([T("assignments",{id:t}),$("assignment_responsible_contacts",{assignmentId:t}),m("SELECT * FROM contacts"),m("SELECT * FROM companies")]),i=C(e,"assignmentId"),c=u(a,"id"),s=u(o,"id");return{Assignment:L(i,c,s)(n)}},K=async t=>{var a,o;const n=d({...t,id:Q(),externalContact:(a=t.externalContact)==null?void 0:a.id,company:(o=t.company)==null?void 0:o.id},["id","assignmentName","externalContact","company","fee","type","status"]),e=await E("assignments",n);return await f({...t,id:e.id}),{createAssignment:e}},U=async t=>{var a,o;const n=d({...t,externalContact:(a=t.externalContact)==null?void 0:a.id,company:(o=t.company)==null?void 0:o.id},["assignmentName","externalContact","company","fee","type","status"]),e=await M("assignments",n,d(t,["id"]));return await _(t),{updateAssignment:e}},v=async({id:t})=>(await A("assignments",{id:t}),await N({id:t}),{deleteAssignment:{id:t}});function L(t,n,e){return a=>{const o=(t.get(a.id)||[]).map(s=>s.contactId).map(s=>n.get(s)).filter(s=>!!s).map(s=>({...s,company:e.get(s.company||"")})),[i]=[n.get(a.externalContact)].map(s=>s?{...s,company:e.get(s.company||"")}:void 0),c=e.get(a.company||"");return{...a,responsibleContacts:o,externalContact:i,company:c}}}const f=async({id:t,responsibleContacts:n})=>{!t||!n||await R("assignment_responsible_contacts",n.map(({id:e})=>({assignmentId:t,contactId:e})))},_=async t=>{await N(t),await f(t)},N=async({id:t})=>{t&&await A("assignment_responsible_contacts",{assignmentId:t})},z=t=>{const e=x()?I:q;return b({queryKey:["assignments"],queryFn:()=>e(),select:a=>{var i,c;let o=((c=(i=a.Assignments)==null?void 0:i.docs)==null?void 0:c.filter(s=>!!s))||[];if(t&&"contactId"in t){const{contactId:s}=t;o=o.filter(l=>{var r,y;return!!s&&(((r=l.responsibleContacts)==null?void 0:r.some(w=>w.id===s))||((y=l.externalContact)==null?void 0:y.id)===s)})}if(t&&"companyId"in t){const{companyId:s}=t;o=o.filter(l=>{var r;return!!s&&((r=l.company)==null?void 0:r.id)===s})}return o}})},B=t=>{const e=x()?S:F;return b({queryKey:["assignment",t],queryFn:()=>e({id:t}),select:a=>a.Assignment,enabled:!!t})};export{B as a,O as b,K as c,U as d,h as e,v as f,j as g,z as u};
//# sourceMappingURL=useAssignmentsQueries-BQ6cofl0.js.map
