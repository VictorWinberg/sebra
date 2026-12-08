import{z as o}from"./index-Bpsy2E1s.js";const s=/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/,r=t=>typeof t=="string"&&s.test(t)?o.utc(t).local():o(t),a=t=>r(t),e=t=>r(t).format("YYYY-MM-DD HH:mm"),m=t=>r(t).fromNow();export{m as a,e as f,a as t};
//# sourceMappingURL=date-DqCFS0ze.js.map
