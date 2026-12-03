(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function n(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(s){if(s.ep)return;s.ep=!0;const o=n(s);fetch(s.href,o)}})();const it="蒋兴邦",ct="",dt="./1.jpg",ut=[{label:"年龄",values:["31岁"]},{label:"婚姻",values:["未婚"]},{label:"电话",icon:"phone",values:["+86 177 2150 2232"]},{label:"邮箱",icon:"mail",values:["xingbangtech@qq.com","xingbangtech@gmail.com"]},{label:"住址",icon:"home",values:["南京市栖霞区仙鹤门2号路仙居雅苑33栋602室"]}],mt=[{name:"1. 嵌入式硬件与机器人开发",desc:"熟悉创客与硬件开发，有ESP32-S3及ESP-IDF、Arduino开发经验，能使用嘉立创EDA进行原理图与PCB设计；了解3D打印、激光切割及Sketchup/Blender建模；熟悉模块化编程与图形化开发平台（Scratch、Mindplus含插件开发）、各类机器人仿真平台及软硬件结合项目落地，具备丰富的竞赛指导经验。"},{name:"2. 软件开发与AI工程化应用",desc:"熟悉Python、JavaScript等编程语言，能实现自动化办公与轻量级项目开发；了解Vue3、Vite、Element-Plus等前端框架及FastAPI后端开发；熟练运用大模型（如通义千问、Claude ops5.5等）辅助日常编码与业务提效。"},{name:"3. 数字化办公与协同平台搭建",desc:"熟练使用WPS/Office套件及Excel VBA自动化开发；熟悉钉钉、飞书、语雀等协同工具，具备多维表格设计与数字资产档案搭建经验，有效提升组织运转效率。"},{name:"4. 数据库与多语言基础",desc:"了解PostgreSQL数据库及Docker容器化部署；了解C++、Java、Kotlin等多语言开发，具备较好的计算机底层逻辑与跨平台学习能力。"}],ft=["技术写作","旅游","创客","象棋","游戏"],pt=[{date:"2018.04-2023.05",title:"校区运营统筹",sub:"南京思顿姆科技有限公司",desc:["1. 项目全生命周期管理：统筹乐高主题系列课程及校园社团项目的整体运营，涵盖需求分析、资源调配、排课交付及赛后复盘，确保项目高质量落地。","2. 白名单赛事运营与特长生培养：主导教育部白名单赛事的赞助洽谈与资源置换，负责赛事招募、集训组织及带队参赛；围绕“科技特长生”培养路径，有效整合内外部资源，提升品牌区域影响力。","3. 教育渠道拓展与合规管理：对接周边各中小学，拓展校园合作渠道并维护良好关系；对接人社部门完成用工合规与补贴申领；主导教育设备招投标工作，熟悉教育类采购流程与商务规范。","4. 跨部门协同与营收转化：联动教学、行政等部门，优化家长接待与客诉处理流程；通过精细化运营推动社团流量向中心课程的转化，达成续费与营收目标。"]},{date:"2023.11-2023.12",title:"讲师（招生运营）",sub:"南京机御人工智能科技有限公司",desc:["1. 招生拓展与渠道运营：负责校内社团及校外竞赛项目的生源招募，通过多渠道宣传与精准转化，完成既定招生指标。","2. 教学交付与赛事统筹：承担核心课程授课任务，负责赛前集训与参赛方案优化，带队参加“2023 WUZHEN 乌镇国际教育机器人节 ENJOY AI全球总决赛”，并取得优异成绩。"]},{date:"2024.09-2026.06",title:"商务运营主管",sub:"南京吉才汇科技有限公司",desc:["1. 商务拓展与政企合作：作为核心接口人对接建邺管委会、江北研创园等政府职能部门，跟进指标达成与绩效考核；主导上下游企业商务谈判、合同拟定与签署，促成项目合作落地。","2. 项目统筹与资质申报：统筹科技型中小企业、高新技术企业及知识产权（软著、专利）等资质类项目的申报全流程，保障企业合规运营与政策红利获取。","3. 跨部门协同与降本增效：一人兼任商务、运营与行政多职，统筹档案管理、人员招聘及人社系统操作，大幅优化人力成本；利用钉钉多维表格从零搭建公司数字资产档案系统，显著提升团队协同与查询效率。"]},{date:"2026.07-2026.10",title:"总经办负责人",sub:"梦当然科技（南京）有限公司",desc:["1. 资质申报与政策红利获取：统筹高企、科小、省数据企业入库及省文旅等核心资质申报；主导智能体开发商认证、词元补贴及AI+OPC等前沿科技项目申报，最大化获取政策红利。","2. 知识产权与数字合规管理：全权负责企业无形资产布局，完成11件软著申请、2件商标注册及3个ICP域名备案，构建企业核心知识产权护城河。","3. 数字化协同与组织效能提升：引入AI技术重构内部协同经营平台，主导招聘模块从需求发布到离职的全生命周期功能开发、测试与上线，实现人事管理数字化转型。","4. 跨部门协同与硬件技术支持：深度参与技术团队招聘初审与专业面试；发挥底层硬件技术优势，主导导办一体机内置控制器的加装与调试，提供关键硬件技术支持。","5. 综合统筹与一岗多能：作为总经办核心枢纽，高效处理各类突发与综合性事务，保障公司整体运营顺畅。"]}],gt=[],ht=[{date:"2015.09-2018.06",title:"汽车检测与维修技术（专科）",sub:"南京工业职业技术大学",desc:["1. 专业核心：系统学习机械、电子、汽车电控等核心课程，具备扎实的底层硬件基础与工程实践思维。","2. 硬件研发与机器人实践：作为核心成员参与校级创新训练项目，主导“小型塑料瓶压缩打包一体机”的研发与落地；自主设计并搭建“智能循迹避障机器人”，基于单片机完成传感器数据采集、电机驱动与底层控制逻辑编写，具备从理论到实物的完整动手能力。","3. 智能网联车技术探索：紧跟汽车产业智能化趋势，了解ADAS（高级驾驶辅助）与V2X（车路协同）的基础架构，熟悉毫米波雷达、车载摄像头等传感器的硬件原理与数据采集逻辑。","4. 组织统筹与团队管理：担任分院学生会宣传部部长及校级新闻通讯员，主导学生会部门合并与流程优化，大幅提升组织运转效率；策划并执行多场校内外大型公益活动。","5. 数据分析与算法建模：担任校数学建模协会学习部部长，负责会员技能培训；熟练运用Lingo、MATLAB、Python等工具进行运筹学与博弈论分析，斩获全国大学生数学建模竞赛国家级一等奖（获奖率约1%，具备极强的数据逻辑与抗压能力）。"]},{date:"2026.01-2028.06（预计）",title:"电子信息工程（本科）",sub:"南京信息工程大学",desc:["1. 学历提升与前沿探索：已通过学士学位统考，系统深造电子信息工程专业。在巩固“硬件底层+软件算法”复合知识结构的同时，主动拓展人工智能与具身智能领域，跟踪“感知-决策-执行”全链路技术，致力于成为适应新一代信息技术发展的复合型工程人才。"]}],Z={name:it,position:ct,avatar:dt,contact:ut,skills:mt,interests:ft,experience:pt,projects:gt,education:ht};function yt(t){return t.map(e=>`
      <div class="contact-row">
        <span class="contact-label">${e.label}</span>
        <span class="contact-values">
          ${e.values.map(n=>`<span class="contact-val">${n}</span>`).join("")}
        </span>
      </div>`).join("")}function vt(t){return t.map(e=>`
      <div class="skill-row">
        <span class="skill-name">${e.name}</span>
        <span class="skill-desc">${e.desc}</span>
      </div>`).join("")}function bt(t){return Array.isArray(t)?`<ul class="tl-desc-list">${t.map(e=>`<li>${e}</li>`).join("")}</ul>`:`<div class="tl-desc">${t||""}</div>`}function F(t){return(t||[]).map(e=>`
      <div class="tl-item">
        <div class="tl-dot"></div>
        <div class="tl-content">
          <div class="tl-date">${e.date||""}</div>
          <div class="tl-head">
            <span class="tl-sub">${e.sub||""}</span>
            <span class="tl-title">${e.title||""}</span>
          </div>
          ${bt(e.desc)}
        </div>
      </div>`).join("")}function Et(t){return(t||[]).map(e=>`
      <div class="proj">
        <div class="proj-head">
          <span class="proj-name">${e.name||""}</span>
          <span class="proj-tag">${e.tag||""}</span>
        </div>
        <div class="proj-desc">${e.desc||""}</div>
        <div class="proj-stack">${(e.stack||"").split(",").filter(Boolean).map(n=>`<span class="chip">${n.trim()}</span>`).join("")}</div>
      </div>`).join("")}let r=Z,B="dark";const P=[];let q=null;function J(){return String(r.avatar||"").startsWith("data:")}function St(t){const e=String(t||"");return e?(e.startsWith("data:")||/^https?:/i.test(e),e):""}let W=null,H=!1,k=!1;function K(t){k=!!t;const e=document.querySelector(".avatar-offset");e&&(e.style.display=t?"":"none",t&&M())}window.addEventListener("beforeprint",()=>{H=!0;const t=document.querySelector(".avatar-offset");t&&(t.style.display="none")});window.addEventListener("afterprint",()=>{H=!1;const t=document.querySelector(".avatar-offset");t&&(t.style.display=k?"":"none",k&&M())});window.addEventListener("resize",()=>{H||(clearTimeout(W),W=setTimeout(()=>N(),250))});function D(){if(!q)return;k=!1;const t=J()?"":`
      <div class="avatar-offset" style="display:none">
        <span class="ao-label">调整头像</span>
        <label class="ao-field">X<input type="number" id="offsetX" value="0" step="1" /></label>
        <label class="ao-field">Y<input type="number" id="offsetY" value="6" step="1" /></label>
        <label class="ao-field">Z<input type="number" id="offsetZoom" value="140" step="1" min="50" max="200" /></label>
        <button type="button" id="saveAvatar" class="ao-reset">另存选区</button>
      </div>`,e=r.name||"",n=r.projects&&r.projects.length?`
      <section class="block">
        <h2 class="block-title block-title--accent">项目经历</h2>
        <div class="projects">${Et(r.projects)}</div>
      </section>`:"";q.innerHTML=`
  <div class="page">
    ${t}
    <div class="toolbar no-print">
      <div class="toolbar-right">
        
        <button type="button" id="themeToggle" class="theme-btn">浅色</button>
        <div class="layout-switch" id="layoutSwitch">
          <button type="button" class="layout-btn" data-layout="long" title="长页：按实际尺寸完整显示，不缩放">长页</button>
          <button type="button" class="layout-btn" data-layout="paged" title="分页：按 A4 切页，用于导出 PDF">分页</button>
        </div>
        <div class="pm-group">
          <span class="pm-label">页边距(mm)</span>
          <label class="pm-field" title="左右两栏内容的上边距">上<input type="number" id="pmTop" value="${m.top}" step="1" min="0" /></label>
          <label class="pm-field" title="左右两栏内容的下边距">下<input type="number" id="pmBottom" value="${m.bottom}" step="1" min="0" /></label>
          <label class="pm-field" title="左侧边栏左侧边距">左<input type="number" id="pmLeft" value="${m.left}" step="1" min="0" /></label>
          <label class="pm-field" title="右侧边栏右侧边距">右<input type="number" id="pmRight" value="${m.right}" step="1" min="0" /></label>
        </div>
        <button id="printBtn">打印 / 导出</button>
      </div>
    </div>

    <template id="sheetTemplate">
      <div class="sheet-inner">
        <aside class="col col-left">
          <div class="avatar" id="avatar">
            <img src="${St(r.avatar)}" alt="${e}" class="avatar-img" id="avatarImg" draggable="false" onerror="this.style.display='none';document.getElementById('avatarFallback').style.display='flex'" />
            <div class="avatar-fallback" id="avatarFallback" style="display:none">${e.charAt(0)}</div>
          </div>

          <div class="id-block">
            <h1 class="name">${e}</h1>
            <p class="position">${r.position||""}</p>
          </div>

          <section class="block">
            <h2 class="block-title">基本信息</h2>
            <div class="contact">${yt(r.contact||[])}</div>
          </section>

          <section class="block">
            <h2 class="block-title">专业技能</h2>
            <div class="skills">${vt(r.skills||[])}</div>
          </section>

          <section class="block">
            <h2 class="block-title">兴趣爱好</h2>
            <div class="tags">${(r.interests||[]).map(a=>`<span class="chip">${a}</span>`).join("")}</div>
          </section>
        </aside>

        <main class="col col-right">
          ${n}

          <section class="block">
            <h2 class="block-title block-title--accent">工作经历</h2>
            <div class="timeline">${F(r.experience)}</div>
          </section>

          <section class="block">
            <h2 class="block-title block-title--accent">教育背景</h2>
            <div class="timeline">${F(r.education)}</div>
          </section>

        </main>
      </div>
    </template>

    <div class="sheets" id="sheets"></div>
  </div>
  `,document.fonts&&document.fonts.ready?document.fonts.ready.then(()=>N()):N()}const X="layoutMode";let I="long";try{const t=localStorage.getItem(X);t==="paged"||t==="long"?I=t:t==="single"&&(I="long")}catch{}const Bt=8,V="pageMargin",Q={top:16,bottom:16,left:8,right:10};let m={...Q};try{const t=JSON.parse(localStorage.getItem(V)||"null");t&&typeof t=="object"&&(m={...Q,...t})}catch{}function tt(){const t=document.documentElement;t.style.setProperty("--mp-top",m.top+"mm"),t.style.setProperty("--mp-bottom",m.bottom+"mm"),t.style.setProperty("--mp-left",m.left+"mm"),t.style.setProperty("--mp-right",m.right+"mm")}function It(t){return t.getBoundingClientRect().bottom}function xt(t){const e=getComputedStyle(t);return It(t)+parseFloat(e.marginBottom||0)}function Y(t){const e=t.closest(".sheet")||t,n=getComputedStyle(t);return e.getBoundingClientRect().bottom-parseFloat(n.paddingBottom||0)-Bt}function A(t){return t.querySelector("img, svg, canvas")?!1:!t.textContent.trim()}function T(t){const e=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,null),n=[];for(;e.nextNode();)e.currentNode.length&&n.push(e.currentNode);return n}function Lt(t,e,n){const a=t.parentNode;if(!a)return!1;const s=t.closest(".sheet")||e.closest(".sheet"),o=t.closest(".col")||e,l=s?s.getBoundingClientRect().bottom-parseFloat(getComputedStyle(o).paddingBottom||0)+1:n,f=t.cloneNode(!0),i=()=>{const u=f.cloneNode(!0);return t.replaceChildren(...Array.from(u.childNodes)),T(t)};let c=T(t);const b=c.reduce((u,g)=>u+g.length,0);if(!b)return!1;const $=u=>{let g=u;for(const v of c){if(g<=v.length)return[v,g];g-=v.length}const y=c[c.length-1];return[y,y.length]},d=document.createRange(),L=u=>{if(u<=0)return 0;c=T(t);const[g,y]=$(u);d.setStart(t,0),d.setEnd(g,y);const v=t.cloneNode(!1);v.appendChild(d.extractContents()),a.insertBefore(v,t),v.previousElementSibling;const rt=v.getBoundingClientRect().bottom;return v.remove(),i(),rt};let p=1,E=b,S=0;for(;p<=E;){const u=p+E>>1;L(u)<=l+.5?(S=u,p=u+1):E=u-1}if(S<=0)return!1;c=T(t);const[O,j]=$(S);d.setStart(t,0),d.setEnd(O,j);const h=t.cloneNode(!1);return h.appendChild(d.extractContents()),A(h)||(a.insertBefore(h,t),A(h))?(i(),!1):h.getBoundingClientRect().bottom>l+.5?(h.remove(),i(),!1):(t.tagName==="LI"&&(h.classList.remove("li-cont"),t.classList.add("li-cont")),e!==a&&e.insertBefore(t,e.firstElementChild),!0)}function U(t,e,n,a){return A(t)?(t.remove(),!0):(n.appendChild(t),xt(t)<=a+.5||(n.removeChild(t),e.insertBefore(t,e.firstElementChild),n.appendChild(t),Lt(t,e,a))?!0:(n.removeChild(t),e.insertBefore(t,e.firstElementChild),!1))}function _(t,e){let n=0,a=e(n),s=Y(a),o=0;for(;t.firstElementChild&&o++<800;){for(;t.firstElementChild&&A(t.firstElementChild);)t.firstElementChild.remove();if(!t.firstElementChild)break;const l=t.firstElementChild;U(l,t,a,s)||(n+=1,a=e(n),s=Y(a),U(t.firstElementChild,t,a,s)||a.appendChild(t.firstElementChild))}}function R(t){const e=document.createElement("div");e.className=t;const n=document.getElementById("sheetTemplate");return n&&e.appendChild(n.content.cloneNode(!0)),e}function N(){const t=document.getElementById("sheets");if(!t)return;if(t.innerHTML="",I!=="paged"){const l=window.matchMedia("(max-width: 768px)").matches;t.appendChild(R(l?"sheet sheet--flow":"sheet sheet--long")),z(),M();return}const e=R("sheet sheet--measure");t.appendChild(e);const n=e.querySelector(".col-left"),a=e.querySelector(".col-right"),s=[],o=(l,f)=>{for(;s.length<=l;){const i=R("sheet sheet--page"),c=i.querySelector(".sheet-inner");c.querySelector(".col-left").innerHTML="",c.querySelector(".col-right").innerHTML="",t.appendChild(i),s.push(i)}return s[l].querySelector(f==="left"?".col-left":".col-right")};_(n,l=>o(l,"left")),_(a,l=>o(l,"right"));for(const l of document.querySelectorAll(".sheet--page"))for(const f of l.querySelectorAll(".col-left, .col-right"))for(let i=f.children.length-1;i>=0;i--){const c=f.children[i];A(c)&&c.remove()}e.remove(),z(),M()}function M(){const t=document.querySelector(".avatar-offset");if(!t||t.style.display==="none"||!t.offsetWidth)return;const e=document.querySelector("#sheets .avatar"),n=document.querySelector("#sheets .sheet"),a=document.querySelector(".page");if(!e||!a)return;const s=a.getBoundingClientRect(),o=e.getBoundingClientRect();if(!o.width)return;const l=n?n.getBoundingClientRect().left:o.left,f=Math.max(4,l-s.left-t.offsetWidth-12);t.style.top=Math.max(8,o.top-s.top)+"px",t.style.left=f+"px"}function z(){nt(B),Ct(),Nt()}function Ct(){document.querySelectorAll("#layoutSwitch .layout-btn").forEach(t=>{t.classList.toggle("active",t.dataset.layout===I)})}const et="leftTheme";function nt(t){const e=document.querySelectorAll(".sheet"),n=document.getElementById("themeToggle");n&&(e.forEach(a=>{a.classList.toggle("theme-light",t==="light")}),n.textContent=t==="light"?"深色":"浅色")}try{B=localStorage.getItem(et)||"dark"}catch{}document.addEventListener("click",t=>{if(t.target.id==="themeToggle"){B=B==="light"?"dark":"light",nt(B);try{localStorage.setItem(et,B)}catch{}}});const at="avatarOffset";function x(t){var o;const e=document.getElementById("avatar");if(!e)return t;document.getElementById("avatarImg");const a=((Number((o=document.getElementById("offsetZoom"))==null?void 0:o.value)||100)-100)/100+.1,s=e.clientWidth*a-2;return Math.max(-s,Math.min(s,t))}function st(t){return Math.max(50,Math.min(200,t))}function ot(t,e,n){const a=document.getElementById("avatar"),s=document.getElementById("avatarImg");a&&(a.style.setProperty("--ox",t+"px"),a.style.setProperty("--oy",e+"px"),a.style.setProperty("--zoom",n+"%"),s&&(s.style.width=n+"%",s.style.height=n+"%",s.style.left=(100-n)/2+"%",s.style.top=(100-n)/2+"%"))}function lt(){var t,e,n;return{x:Number((t=document.getElementById("offsetX"))==null?void 0:t.value)||0,y:Number((e=document.getElementById("offsetY"))==null?void 0:e.value)||0,zoom:st(Number((n=document.getElementById("offsetZoom"))==null?void 0:n.value)||100)}}function kt(t,e,n){const a=document.getElementById("offsetX"),s=document.getElementById("offsetY"),o=document.getElementById("offsetZoom");a&&(a.value=Math.round(t)),s&&(s.value=Math.round(e)),o&&(o.value=Math.round(n))}function At(){return J()?{x:0,y:0,zoom:100}:{x:0,y:6,zoom:140}}function Nt(){let t=At();if(!J())try{const a=JSON.parse(localStorage.getItem(at)||"null");a&&typeof a.x=="number"&&(t={...t,...a})}catch{}t.zoom=st(t.zoom);const e=x(t.x),n=x(t.y);ot(e,n,t.zoom),kt(e,n,t.zoom)}document.addEventListener("input",t=>{if(t.target.id!=="offsetX"&&t.target.id!=="offsetY"&&t.target.id!=="offsetZoom")return;const{x:e,y:n,zoom:a}=lt(),s=x(e),o=x(n);ot(s,o,a);try{localStorage.setItem(at,JSON.stringify({x:s,y:o,zoom:a}))}catch{}});function $t(){const t=document.getElementById("avatar"),e=document.getElementById("avatarImg");if(!t||!e||!e.naturalWidth)return;const n=e.naturalWidth,a=e.naturalHeight,s=t.clientWidth||300,{x:o,y:l,zoom:f}=lt(),i=x(o),c=x(l),b=s*(f/100),$=Math.min(b/n,b/a);let d=Math.round(s/$);d=Math.max(200,Math.min(4096,d));const L=d/s,p=b*L,E=Math.min(p/n,p/a),S=n*E,O=a*E,j=(d-p)/2+i*L+(p-S)/2,h=(d-p)/2+c*L+(p-O)/2,C=document.createElement("canvas");C.width=d,C.height=d,C.getContext("2d").drawImage(e,j,h,S,O),C.toBlob(g=>{if(!g)return;const y=document.createElement("a");y.href=URL.createObjectURL(g),y.download="avatar-square.png",y.click(),setTimeout(()=>URL.revokeObjectURL(y.href),1e3)},"image/png")}document.addEventListener("click",t=>{const e=t.target.closest?t.target.closest("[data-layout]"):null;if(e){const n=e.dataset.layout;if(n!==I){I=n;try{localStorage.setItem(X,n)}catch{}N()}return}if(t.target.id==="printBtn"){K(!1),window.print();return}if(t.target.id==="editBtn"){Mt();return}if(t.target.id==="saveAvatar"){$t();return}});let G=null;document.addEventListener("input",t=>{const n={pmTop:"top",pmBottom:"bottom",pmLeft:"left",pmRight:"right"}[t.target.id];if(!n)return;const a=Number(t.target.value);if(!(!Number.isFinite(a)||a<0)){m={...m,[n]:a};try{localStorage.setItem(V,JSON.stringify(m))}catch{}tt(),clearTimeout(G),G=setTimeout(()=>N(),200)}});document.addEventListener("click",async t=>{if(t.target.closest("#avatar")&&!t.target.closest(".avatar-offset")){K(!k);return}const e=t.target.id,n=document.getElementById("dataEditor"),a=document.getElementById("dataMsg");if(n){if(e==="dataDrawerClose"||e==="dataDrawerMask"){jt();return}if(e==="dataRestore"||e==="dataDefault"){n.value=JSON.stringify(Z,null,2),a&&(a.textContent="已还原为初始数据，点「应用」生效"),w();return}if(e==="dataSave"){const s=n.value||JSON.stringify(r,null,2);try{JSON.parse(s)}catch(o){a&&(a.textContent="JSON 解析失败："+o.message);return}{Pt(s),a&&(a.textContent="已下载 data.json");return}}if(e==="dataApply"){let s;try{s=JSON.parse(n.value)}catch(l){a&&(a.textContent="JSON 解析失败："+l.message);return}const o=r;r=s;try{D(),P.push(o),a&&(a.textContent="已应用");const l=document.getElementById("dataEditor");l&&(l.value=JSON.stringify(r,null,2)),w()}catch(l){r=o,a&&(a.textContent="渲染失败："+l.message)}return}if(e==="dataUndo"){if(P.length){r=P.pop(),D();const s=document.getElementById("dataEditor");s&&(s.value=JSON.stringify(r,null,2)),w(),a&&(a.textContent="已撤销")}return}}});function Ot(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Tt(t){return Ot(t).replace(/("(?:\\.|[^"\\])*"\s*:)|("(?:\\.|[^"\\])*")|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(true|false|null)\b/g,(n,a,s,o,l)=>a?`<span class="tok-key">${a}</span>`:s?`<span class="tok-str">${s}</span>`:o?`<span class="tok-num">${o}</span>`:l?`<span class="tok-lit">${l}</span>`:n)}function w(){const t=document.getElementById("dataEditor");if(!t)return;const e=t.value.split(`
`).length,n=document.getElementById("editorGutter");n&&(n.innerHTML=Array.from({length:e},(s,o)=>o+1).join(`
`));const a=document.getElementById("editorHighlightCode");a&&(a.innerHTML=Tt(t.value)),wt()}function wt(){const t=document.getElementById("dataEditor"),e=document.getElementById("editorHighlight"),n=document.getElementById("editorGutter");t&&(e&&(e.style.transform=`translate(-${t.scrollLeft}px, -${t.scrollTop}px)`),n&&(n.style.transform=`translateY(-${t.scrollTop}px)`))}function Mt(){const t=document.getElementById("dataDrawer");if(!t)return;t.classList.add("open");const e=document.getElementById("dataEditor");e&&(e.value=JSON.stringify(r,null,2)),w()}function jt(){const t=document.getElementById("dataDrawer");t&&t.classList.remove("open")}function Pt(t){const e=new Blob([t],{type:"application/json"}),n=document.createElement("a");n.href=URL.createObjectURL(e),n.download="data.json",document.body.appendChild(n),n.click(),document.body.removeChild(n),setTimeout(()=>URL.revokeObjectURL(n.href),1e3)}const Rt=document.querySelector("#app");Rt.innerHTML='<div id="resumeRoot"></div>';q=document.getElementById("resumeRoot");tt();D();
