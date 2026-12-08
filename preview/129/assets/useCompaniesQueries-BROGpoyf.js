import{Y as t,Z as o,N as i,Q as c,M as y,R as u,U as C,W as l,aE as g,a5 as r}from"./index-Cm8sFOeY.js";import{a as p}from"./createStyled-BTBptcPr.js";const b=()=>t(o(`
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
    `))(),N=a=>t(o(`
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
    `))({id:a.id}),q=a=>t(o(`
      mutation CreateCompany($data: mutationCompanyInput!) {
        createCompany(data: $data) {
          id
        }
      }
    `))({data:i(a,["companyName","address","industry","phone","email","website","organizationNumber"])}),G=({id:a,...e})=>t(o(`
      mutation UpdateCompany($id: String!, $data: mutationCompanyUpdateInput!) {
        updateCompany(id: $id, data: $data) {
          id
        }
      }
    `))({id:a,data:i(e,["companyName","address","industry","phone","email","website","organizationNumber"])}),h=({id:a})=>t(o(`
      mutation DeleteCompany($id: String!) {
        deleteCompany(id: $id) {
          id
        }
      }
    `))({id:a}),L=async()=>({Companies:{docs:await l("SELECT * FROM companies ORDER BY company_name")}}),Q=async({id:a})=>({Company:await g("companies",{id:a})}),D=async a=>{const e=i({...a,id:c()},["id","companyName","address","industry","phone","email","website","organizationNumber"]);return{createCompany:await y("companies",e)}},f=async({id:a,...e})=>{const n=i(e,["companyName","address","industry","phone","email","website","organizationNumber"]);return{updateCompany:await u("companies",n,{id:a})}},z=async({id:a})=>({deleteCompany:await C("companies",{id:a})}),A=()=>{const e=p()?L:b;return r({queryKey:["companies"],queryFn:()=>e(),select:n=>{var s,m;return((m=(s=n.Companies)==null?void 0:s.docs)==null?void 0:m.filter(d=>!!d))||[]}})},E=a=>{const n=p()?Q:N;return r({queryKey:["company",a],queryFn:()=>n({id:a}),select:s=>s.Company,enabled:!!a})};export{E as a,q as b,D as c,f as d,G as e,z as f,h as g,A as u};
//# sourceMappingURL=useCompaniesQueries-BROGpoyf.js.map
