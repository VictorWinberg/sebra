import{G as e,O as t,U as n,V as r,_ as i,d as a,g as o,l as s,m as c,p as l,w as u}from"./index-DwmlFbcD.js";var d=()=>r(n(`
      query GetCompanies {
        Companies(sort: "companyName") {
          docs {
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
    `))(),f=e=>r(n(`
      query GetCompany($id: String!) {
        Company(id: $id) {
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
    `))({id:e.id}),p=e=>r(n(`
      mutation CreateCompany($data: mutationCompanyInput!) {
        createCompany(data: $data) {
          id
        }
      }
    `))({data:u(e,[`companyName`,`address`,`industry`,`phone`,`email`,`website`,`organizationNumber`])}),m=({id:e,...t})=>r(n(`
      mutation UpdateCompany($id: String!, $data: mutationCompanyUpdateInput!) {
        updateCompany(id: $id, data: $data) {
          id
        }
      }
    `))({id:e,data:u(t,[`companyName`,`address`,`industry`,`phone`,`email`,`website`,`organizationNumber`])}),h=({id:e})=>r(n(`
      mutation DeleteCompany($id: String!) {
        deleteCompany(id: $id) {
          id
        }
      }
    `))({id:e}),g=async()=>({Companies:{docs:await c(`SELECT * FROM companies ORDER BY company_name`)}}),_=async({id:e})=>({Company:await o(`companies`,{id:e})}),v=async e=>{let n=u({...e,id:t()},[`id`,`companyName`,`address`,`industry`,`phone`,`email`,`website`,`organizationNumber`]);return{createCompany:await l(`companies`,n)}},y=async({id:e,...t})=>{let n=u(t,[`companyName`,`address`,`industry`,`phone`,`email`,`website`,`organizationNumber`]);return{updateCompany:await i(`companies`,n,{id:e})}},b=async({id:e})=>({deleteCompany:await a(`companies`,{id:e})}),x=()=>{let t=s()?g:d;return e({queryKey:[`companies`],queryFn:()=>t(),select:e=>e.Companies?.docs?.filter(e=>!!e)||[]})},S=t=>{let n=s()?_:f;return e({queryKey:[`company`,t],queryFn:()=>n({id:t}),select:e=>e.Company,enabled:!!t})};export{y as a,m as c,b as i,S as n,p as o,v as r,h as s,x as t};
//# sourceMappingURL=useCompaniesQueries-CWvajAA-.js.map