import{C as e,G as t,O as n,T as r,U as i,V as a,_ as o,d as s,f as c,g as l,h as u,l as d,m as f,p,w as m}from"./index-DV9hbims.js";var h=()=>a(i(`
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
    `))(),g=e=>a(i(`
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
    `))({id:e.id}),_=e=>a(i(`
      mutation CreateAssignment($data: mutationAssignmentInput!) {
        createAssignment(data: $data) {
          id
        }
      }
    `))({data:m({...e,externalContact:e.externalContact?.id,company:e.company?.id,responsibleContacts:(e.responsibleContacts||[]).map(e=>e.id)},[`assignmentName`,`fee`,`status`,`type`,`externalContact`,`company`,`responsibleContacts`])}),v=({id:e,...t})=>a(i(`
      mutation UpdateAssignment($id: String!, $data: mutationAssignmentUpdateInput!) {
        updateAssignment(id: $id, data: $data) {
          id
        }
      }
    `))({id:e,data:m({...t,externalContact:t.externalContact?.id,company:t.company?.id,responsibleContacts:(t.responsibleContacts||[]).map(e=>e.id)},[`assignmentName`,`fee`,`status`,`type`,`externalContact`,`company`,`responsibleContacts`])}),y=({id:e})=>a(i(`
      mutation DeleteAssignment($id: String!) {
        deleteAssignment(id: $id) {
          id
        }
      }
    `))({id:e}),b=async()=>{let[t,n,i,a]=await Promise.all([f(`SELECT * FROM assignments ORDER BY assignment_name`),f(`SELECT * FROM assignment_responsible_contacts`),f(`SELECT * FROM contacts`),f(`SELECT * FROM companies`)]),o=e(n,`assignmentId`),s=r(i,`id`),c=r(a,`id`);return{Assignments:{docs:t.map(T(o,s,c))}}},x=async({id:t})=>{let[n,i,a,o]=await Promise.all([l(`assignments`,{id:t}),u(`assignment_responsible_contacts`,{assignmentId:t}),f(`SELECT * FROM contacts`),f(`SELECT * FROM companies`)]);return{Assignment:T(e(i,`assignmentId`),r(a,`id`),r(o,`id`))(n)}},S=async e=>{let t=m({...e,id:n(),externalContact:e.externalContact?.id,company:e.company?.id},[`id`,`assignmentName`,`externalContact`,`company`,`fee`,`type`,`status`]),r=await p(`assignments`,t);return await E({...e,id:r.id}),{createAssignment:r}},C=async e=>{let t=m({...e,externalContact:e.externalContact?.id,company:e.company?.id},[`assignmentName`,`externalContact`,`company`,`fee`,`type`,`status`]),n=await o(`assignments`,t,m(e,[`id`]));return await D(e),{updateAssignment:n}},w=async({id:e})=>(await s(`assignments`,{id:e}),await O({id:e}),{deleteAssignment:{id:e}});function T(e,t,n){return r=>{let i=(e.get(r.id)||[]).map(e=>e.contactId).map(e=>t.get(e)).filter(e=>!!e).map(e=>({...e,company:n.get(e.company||``)})),[a]=[t.get(r.externalContact)].map(e=>e?{...e,company:n.get(e.company||``)}:void 0),o=n.get(r.company||``);return{...r,responsibleContacts:i,externalContact:a,company:o}}}var E=async({id:e,responsibleContacts:t})=>{e&&t&&await c(`assignment_responsible_contacts`,t.map(({id:t})=>({assignmentId:e,contactId:t})))},D=async e=>{await O(e),await E(e)},O=async({id:e})=>{e&&await s(`assignment_responsible_contacts`,{assignmentId:e})},k=e=>{let n=d()?b:h;return t({queryKey:[`assignments`],queryFn:()=>n(),select:t=>{let n=t.Assignments?.docs?.filter(e=>!!e)||[];if(e&&`contactId`in e){let{contactId:t}=e;n=n.filter(e=>!!t&&(e.responsibleContacts?.some(e=>e.id===t)||e.externalContact?.id===t))}if(e&&`companyId`in e){let{companyId:t}=e;n=n.filter(e=>!!t&&e.company?.id===t)}return n}})},A=e=>{let n=d()?x:g;return t({queryKey:[`assignment`,e],queryFn:()=>n({id:e}),select:e=>e.Assignment,enabled:!!e})};export{C as a,v as c,w as i,k as n,_ as o,S as r,y as s,A as t};
//# sourceMappingURL=useAssignmentsQueries-BQesHvnV.js.map