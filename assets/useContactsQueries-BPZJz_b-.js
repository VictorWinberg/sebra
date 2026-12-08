import{G as e,O as t,T as n,U as r,V as i,_ as a,d as o,g as s,l as c,m as l,p as u,w as d}from"./index-DV9hbims.js";var f=async()=>{let e=await l(`SELECT * FROM contacts ORDER BY contact_name`),t=n(await l(`SELECT * FROM companies`),`id`);return{Contacts:{docs:e.map(e=>({...e,company:t.get(e.company||``)}))}}},p=async({id:e})=>{let t=await s(`contacts`,{id:e}),n=await s(`companies`,{id:t.company});return{Contact:{...t,company:n}}},m=async e=>{let n=d({...e,id:t(),company:e.company?.id},[`id`,`contactName`,`email`,`phone`,`jobTitle`,`company`,`address`,`notes`]);return{createContact:await u(`contacts`,n)}},h=async({id:e,...t})=>{let n=d({...t,company:t.company?.id},[`contactName`,`email`,`phone`,`jobTitle`,`company`,`address`,`notes`]);return{updateContact:await a(`contacts`,n,{id:e})}},g=async({id:e})=>({deleteContact:await o(`contacts`,{id:e})}),_=()=>i(r(`
      query GetContacts {
        Contacts(sort: "contactName") {
          docs {
            id
            contactName
            email
            phone
            jobTitle
            address
            notes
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
          }
        }
      }
    `))(),v=({id:e})=>i(r(`
      query GetContact($id: String!) {
        Contact(id: $id) {
          id
          contactName
          email
          phone
          jobTitle
          address
          notes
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
        }
      }
    `))({id:e}),y=e=>i(r(`
      mutation CreateContact($data: mutationContactInput!) {
        createContact(data: $data) {
          id
        }
      }
    `))({data:{...d(e,[`contactName`,`email`,`phone`,`jobTitle`,`address`,`notes`]),company:e.company?.id??null}}),b=e=>i(r(`
      mutation UpdateContact($id: String!, $data: mutationContactUpdateInput!) {
        updateContact(id: $id, data: $data) {
          id
        }
      }
    `))({id:e.id,data:{...d(e,[`contactName`,`email`,`phone`,`jobTitle`,`address`,`notes`]),company:e.company?.id??null}}),x=e=>i(r(`
      mutation DeleteContact($id: String!) {
        deleteContact(id: $id) {
          id
        }
      }
    `))({id:e.id}),S=()=>{let t=c()?f:_;return e({queryKey:[`contacts`],queryFn:()=>t(),select:e=>e.Contacts?.docs?.filter(e=>!!e)||[]})},C=t=>{let n=c()?p:v;return e({queryKey:[`contact`,t],queryFn:()=>n({id:t}),select:e=>e.Contact,enabled:!!t})};export{b as a,h as c,x as i,S as n,m as o,y as r,g as s,C as t};
//# sourceMappingURL=useContactsQueries-BPZJz_b-.js.map