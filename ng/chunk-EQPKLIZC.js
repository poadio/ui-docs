import{Qa as v,Ra as C}from"./chunk-KMA6PRP2.js";import{Eb as f,Ha as n,Ia as i,W as s,gb as m,hb as u,ia as a,mb as p,nb as c,ob as g,sa as l,tb as y}from"./chunk-VX4DTG3I.js";import"./chunk-4SXY3DFI.js";var d=class r{sql=s(`select name, state
  from structures
 where state = 'Damaged'
 order by name;`);summary=f(()=>`lines=${(this.sql()??"").split(`
`).length} chars=${(this.sql()??"").length}`);static \u0275fac=function(e){return new(e||r)};static \u0275cmp=l({type:r,selectors:[["app-code-editor-demo"]],features:[y([v({baseUrl:"/monaco/min/vs"})])],decls:4,vars:2,consts:[[1,"demo-wide"],["language","sql","ariaLabel","Inspection query","height","220px",3,"valueChange","value"]],template:function(e,o){e&1&&(n(0,"div",0)(1,"poad-code-editor",1),g("valueChange",function(t){return c(o.sql,t)||(o.sql=t),t}),i()(),n(2,"code"),m(3),i()),e&2&&(a(),p("value",o.sql),a(2),u(o.summary()))},dependencies:[C],encapsulation:2})};export{d as default};
