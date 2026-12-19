import{Ka as y}from"./chunk-AA4OPRBJ.js";import{Ga as h,Ha as r,Ia as d,Sa as g,W as m,gb as _,hb as f,ia as s,sa as u}from"./chunk-WVPT7RER.js";import"./chunk-4SXY3DFI.js";var v=`Here is how to track an order:

1. Open **My orders**.
2. Pick the order.
3. The tracking link is at the top.

From your code:

\`\`\`ts
const { data } = await call('orders.tracking', { id: 42 });
\`\`\``,C=(o,{signal:i,onText:t})=>new Promise((e,a)=>{let n=v.split(/(?<=\s)/),p=0,c=setInterval(()=>{if(p<n.length)return t(n[p++]);clearInterval(c),e(null)},40);i.addEventListener("abort",()=>{clearInterval(c),a(new DOMException("stopped","AbortError"))})}),l=class o{respond=C;suggestions=["Track my order","Change my address","Talk to a human"];last=m("\u2014");static \u0275fac=function(t){return new(t||o)};static \u0275cmp=u({type:o,selectors:[["app-ai-chat-demo"]],decls:5,vars:3,consts:[[1,"demo-col",2,"width","min(100%, 560px)"],[2,"height","420px"],["title","Support assistant","assistantName","Support","clearable","",3,"messageSent","replyReceived","feedbackGiven","respond","suggestions"]],template:function(t,e){t&1&&(r(0,"div",0)(1,"div",1)(2,"poad-ai-chat",2),g("messageSent",function(n){return e.last.set("send: "+n.content)})("replyReceived",function(){return e.last.set("reply: received")})("feedbackGiven",function(n){return e.last.set("feedback: "+n.value)}),d()(),r(3,"code"),_(4),d()()),t&2&&(s(2),h("respond",e.respond)("suggestions",e.suggestions),s(2),f(e.last()))},dependencies:[y],encapsulation:2})};export{l as default};
