import{r as l,ap as g,j as e,B as c,G as n,ab as y}from"./index-IK-FpM-Z.js";import{m as p,M as j}from"./Module-D1ljB7Mr.js";import{F as v,I as b}from"./OutlinedInput-BsPB2LhC.js";import{S as k,T as u}from"./TextField-C4gTgA0-.js";import{M as x}from"./MoreHoriz-BKQa6weM.js";import{T as B}from"./Tooltip-8WbhDyVl.js";import{I as w}from"./index.esm-CRktXLmp.js";import"./useQueryParam-BPpCpzmU.js";import"./RouterLink-nZM5wnfw.js";import"./createStyled-JTASRaWZ.js";import"./FormControlLabel-DWt5BuLd.js";import"./Tabs-iSYGl9Dz.js";import"./useAssignmentsMutations-Cmy94g5X.js";import"./useCompaniesQueries-CiIvTH7K.js";import"./useContactsQueries-Dg_caoW2.js";import"./useAssignmentsQueries-BQ6cofl0.js";import"./AssignmentConfig-Dmokjb2l.js";import"./date-BXyq_pZS.js";import"./Link-BmKP1rTr.js";import"./useCompaniesMutations-UUYeIuXJ.js";import"./CompanyConfig-BPhVJpdu.js";import"./useContactsMutations-CCXXzeg3.js";import"./ContactConfig-D9DNreKS.js";const C=(t,{label:s,height:i,disabled:a})=>`
<a
  style="${a?"color: gray; cursor: default;":"color: #5969cf;"}"
  tabindex="${a?"-1":"0"}"
  tabindex="0"
  ${a?"href='#'":""}
  href='
    javascript:(function () {
      var messageBox = document.createElement("div");
      messageBox.innerHTML = "Klicka var som helst för att klistra in på webbplatsen.<br/><em>Obs: Fungerar inte på alla webbplatser.</em>";
      messageBox.style.position = "fixed";
      messageBox.style.top = "10px";
      messageBox.style.right = "10px";
      messageBox.style.color = "#5969cf";
      messageBox.style.border = "2px dashed #5969cf";
      messageBox.style.backgroundColor = "#fff";
      messageBox.style.padding = "10px";
      messageBox.style.zIndex = "10000";
      document.body.appendChild(messageBox);

      function handleClick(event) {
        var iframe = document.createElement("iframe");
        iframe.src = "${t}";
        iframe.scrolling = "no";
        iframe.style.width = "100%";
        iframe.style.height = "${i}px";
        iframe.style.border = "none";
        iframe.style.outline = "none";
        iframe.style.margin = "0";
        iframe.style.padding = "0";
        iframe.style.overflow = "hidden";
        var targetElement = event.target;
        targetElement.parentNode.insertBefore(iframe, targetElement);
        document.body.removeChild(messageBox);
        document.removeEventListener("click", handleClick);
      }
      document.addEventListener("click", handleClick);
    })();
  '
  aria-label="${s}"
  aria-disabled="${a}"
>
  <svg
    style="fill: currentColor; font-size: 1.5rem; width: 1em; height: 1em;"
    focusable="false"
    aria-hidden="true"
    viewBox="0 0 24 24"
  >
    <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2"></path>
  </svg>
  <span style="display: none">Infoga - ${s}</span>
</a>
`,E=t=>{const[s,i]=l.useState("");return l.useEffect(()=>{setTimeout(()=>i(`${location.origin}${g}module${location.search}`),0)},[t]),e.jsx("div",{dangerouslySetInnerHTML:{__html:C(s,t)}})},Q=()=>{const[t,s]=l.useState(()=>{const o=new URLSearchParams(window.location.search),r=p.find(d=>d.key===o.get("module"));return r&&(r.props={...r.props,...r.configProps}),r}),[i,a]=l.useState(t==null?void 0:t.label),[m,h]=l.useState(500),f=o=>{const r=p.find(d=>d.key===o.target.value);r&&(r.props={...r.props,...r.configProps}),window.history.replaceState(null,"",window.location.pathname),s(r),a(r==null?void 0:r.title)};return e.jsxs(c,{children:[e.jsxs(n,{container:!0,spacing:2,children:[e.jsx(n,{item:!0,xs:!0,children:e.jsxs(v,{variant:"outlined",fullWidth:!0,sx:{my:2},children:[e.jsx(b,{children:"Välj modul"}),e.jsxs(k,{value:(t==null?void 0:t.key)??"",onChange:f,label:"Välj modul",children:[e.jsx(x,{value:"",children:e.jsx("em",{children:"Välj modul"})}),p.map(o=>e.jsx(x,{value:o.key,children:o.label},o.key))]})]})}),e.jsx(n,{item:!0,sx:{alignContent:"center",textAlign:"center"},children:e.jsx(B,{title:"Dra bokmärket till bokmärkesfältet",arrow:!0,children:e.jsx(c,{sx:{width:24,display:"flex",justifyContent:"center",alignItems:"center"},children:e.jsx(E,{label:(t==null?void 0:t.title)??"",height:m,disabled:!t})})})})]}),e.jsxs(n,{container:!0,spacing:2,children:[e.jsx(n,{item:!0,xs:8,children:e.jsx(u,{fullWidth:!0,label:"Titel",value:i??"",onChange:o=>a(o.target.value),variant:"outlined"})}),e.jsx(n,{item:!0,xs:4,children:e.jsx(u,{fullWidth:!0,label:"Höjd",type:"number",value:m,onChange:o=>h(parseInt(o.target.value)),variant:"outlined",InputProps:{endAdornment:e.jsx(w,{position:"end",children:"px"})}})})]}),e.jsx(y,{sx:{my:2}}),e.jsx(c,{sx:{height:m,border:"2px dashed",borderColor:"primary.main",overflow:"hidden"},children:e.jsx(j,{title:i??null,selectedModule:t??null})})]})};export{Q as default};
//# sourceMappingURL=ModulesPage-D1SutSt_.js.map
