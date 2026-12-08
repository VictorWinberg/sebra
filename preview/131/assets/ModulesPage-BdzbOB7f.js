import{a as e}from"./rolldown-runtime-Dd404Og2.js";import{$n as t,Un as n,Wn as r,ct as i,lt as a,xt as o}from"./index-DwmlFbcD.js";import{i as s,n as c}from"./OutlinedInput-D202gJu3.js";import{i as l}from"./index.esm-yawkCrhr.js";import{i as u}from"./MoreHoriz-KMtMlF45.js";import{n as d,t as f}from"./TextField-B3PaFtQ5.js";import{t as p}from"./Tooltip-BVuTXUOx.js";import m,{n as h}from"./Module--ja2vFlE.js";var g=e(t(),1),_=r(),v=(e,{label:t,height:n,disabled:r})=>`
<a
  style="${r?`color: gray; cursor: default;`:`color: #5969cf;`}"
  tabindex="${r?`-1`:`0`}"
  tabindex="0"
  ${r?`href='#'`:``}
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
        iframe.src = "${e}";
        iframe.scrolling = "no";
        iframe.style.width = "100%";
        iframe.style.height = "${n}px";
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
  aria-label="${t}"
  aria-disabled="${r}"
>
  <svg
    style="fill: currentColor; font-size: 1.5rem; width: 1em; height: 1em;"
    focusable="false"
    aria-hidden="true"
    viewBox="0 0 24 24"
  >
    <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2"></path>
  </svg>
  <span style="display: none">Infoga - ${t}</span>
</a>
`,y=e=>{let[t,r]=(0,g.useState)(``);return(0,g.useEffect)(()=>{setTimeout(()=>r(`${location.origin}${n}module${location.search}`),0)},[e]),(0,_.jsx)(`div`,{dangerouslySetInnerHTML:{__html:v(t,e)}})},b=()=>{let[e,t]=(0,g.useState)(()=>{let e=new URLSearchParams(window.location.search),t=h.find(t=>t.key===e.get(`module`));return t&&(t.props={...t.props,...t.configProps}),t}),[n,r]=(0,g.useState)(e?.label),[v,b]=(0,g.useState)(500);return(0,_.jsxs)(o,{children:[(0,_.jsxs)(i,{container:!0,spacing:2,children:[(0,_.jsx)(i,{size:`grow`,children:(0,_.jsxs)(s,{variant:`outlined`,fullWidth:!0,sx:{my:2},children:[(0,_.jsx)(c,{children:`Välj modul`}),(0,_.jsxs)(d,{value:e?.key??``,onChange:e=>{let n=h.find(t=>t.key===e.target.value);n&&(n.props={...n.props,...n.configProps}),window.history.replaceState(null,``,window.location.pathname),t(n),r(n?.title)},label:`Välj modul`,children:[(0,_.jsx)(u,{value:``,children:(0,_.jsx)(`em`,{children:`Välj modul`})}),h.map(e=>(0,_.jsx)(u,{value:e.key,children:e.label},e.key))]})]})}),(0,_.jsx)(i,{sx:{alignContent:`center`,textAlign:`center`},children:(0,_.jsx)(p,{title:`Dra bokmärket till bokmärkesfältet`,arrow:!0,children:(0,_.jsx)(o,{sx:{width:24,display:`flex`,justifyContent:`center`,alignItems:`center`},children:(0,_.jsx)(y,{label:e?.title??``,height:v,disabled:!e})})})})]}),(0,_.jsxs)(i,{container:!0,spacing:2,children:[(0,_.jsx)(i,{size:8,children:(0,_.jsx)(f,{fullWidth:!0,label:`Titel`,value:n??``,onChange:e=>r(e.target.value),variant:`outlined`})}),(0,_.jsx)(i,{size:4,children:(0,_.jsx)(f,{fullWidth:!0,label:`Höjd`,type:`number`,value:v,onChange:e=>b(parseInt(e.target.value)),variant:`outlined`,InputProps:{endAdornment:(0,_.jsx)(l,{position:`end`,children:`px`})}})})]}),(0,_.jsx)(a,{sx:{my:2}}),(0,_.jsx)(o,{sx:{height:v,border:`2px dashed`,borderColor:`primary.main`,overflow:`hidden`},children:(0,_.jsx)(m,{title:n??null,selectedModule:e??null})})]})};export{b as default};
//# sourceMappingURL=ModulesPage-BdzbOB7f.js.map