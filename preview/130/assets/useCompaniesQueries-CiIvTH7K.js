import{X as t,Y as o,M as i,N as c,K as y,Q as u,R as C,V as l,aD as g,a4 as r}from"./index-IK-FpM-Z.js";import{a as p}from"./createStyled-JTASRaWZ.js";const b=()=>t(o(`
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
    `))({data:i(a,["companyName","address","industry","phone","email","website","organizationNumber"])}),D=({id:a,...e})=>t(o(`
      mutation UpdateCompany($id: String!, $data: mutationCompanyUpdateInput!) {
        updateCompany(id: $id, data: $data) {
          id
        }
      }
    `))({id:a,data:i(e,["companyName","address","industry","phone","email","website","organizationNumber"])}),G=({id:a})=>t(o(`
      mutation DeleteCompany($id: String!) {
        deleteCompany(id: $id) {
          id
        }
      }
    `))({id:a}),L=async()=>({Companies:{docs:await l("SELECT * FROM companies ORDER BY company_name")}}),Q=async({id:a})=>({Company:await g("companies",{id:a})}),h=async a=>{const e=i({...a,id:c()},["id","companyName","address","industry","phone","email","website","organizationNumber"]);return{createCompany:await y("companies",e)}},f=async({id:a,...e})=>{const n=i(e,["companyName","address","industry","phone","email","website","organizationNumber"]);return{updateCompany:await u("companies",n,{id:a})}},z=async({id:a})=>({deleteCompany:await C("companies",{id:a})}),A=()=>{const e=p()?L:b;return r({queryKey:["companies"],queryFn:()=>e(),select:n=>{var s,m;return((m=(s=n.Companies)==null?void 0:s.docs)==null?void 0:m.filter(d=>!!d))||[]}})},R=a=>{const n=p()?Q:N;return r({queryKey:["company",a],queryFn:()=>n({id:a}),select:s=>s.Company,enabled:!!a})};export{R as a,q as b,h as c,f as d,D as e,z as f,G as g,A as u};
//# sourceMappingURL=useCompaniesQueries-CiIvTH7K.js.map
