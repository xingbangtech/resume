(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const a of l.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();const mt="蒋兴邦",ft="",pt="./1.jpg",ht=[{label:"年龄",values:["31岁"]},{label:"婚姻",values:["未婚"]},{label:"电话",icon:"phone",values:["+86 177 2150 2232"]},{label:"邮箱",icon:"mail",values:["xingbangtech@qq.com","xingbangtech@gmail.com"]},{label:"住址",icon:"home",values:["南京市栖霞区仙鹤门2号路仙居雅苑33栋602室"]}],gt=[{name:"1. 嵌入式硬件与机器人开发",desc:"熟悉创客与硬件开发，有ESP32-S3及ESP-IDF、Arduino开发经验，能使用嘉立创EDA进行原理图与PCB设计；了解3D打印、激光切割及Sketchup/Blender建模；熟悉模块化编程与图形化开发平台（Scratch、Mindplus含插件开发）、各类机器人仿真平台及软硬件结合项目落地，具备丰富的竞赛指导经验。"},{name:"2. 软件开发与AI工程化应用",desc:"熟悉Python、JavaScript等编程语言，能实现自动化办公与轻量级项目开发；了解Vue3、Vite、Element-Plus等前端框架及FastAPI后端开发；熟练运用大模型（如通义千问、Claude ops5.5等）辅助日常编码与业务提效。"},{name:"3. 数字化办公与协同平台搭建",desc:"熟练使用WPS/Office套件及Excel VBA自动化开发；熟悉钉钉、飞书、语雀等协同工具，具备多维表格设计与数字资产档案搭建经验，有效提升组织运转效率。"},{name:"4. 数据库与多语言基础",desc:"了解PostgreSQL数据库及Docker容器化部署；了解C++、Java、Kotlin等多语言开发，具备较好的计算机底层逻辑与跨平台学习能力。"}],yt=["技术写作","旅游","创客","象棋","游戏"],vt=[{date:"2018.04-2023.05",title:"校区运营统筹",sub:"南京思顿姆科技有限公司",desc:["1. 项目全生命周期管理：统筹乐高主题系列课程及校园社团项目的整体运营，涵盖需求分析、资源调配、排课交付及赛后复盘，确保项目高质量落地。","2. 白名单赛事运营与特长生培养：主导教育部白名单赛事的赞助洽谈与资源置换，负责赛事招募、集训组织及带队参赛；围绕“科技特长生”培养路径，有效整合内外部资源，提升品牌区域影响力。","3. 教育渠道拓展与合规管理：对接周边各中小学，拓展校园合作渠道并维护良好关系；对接人社部门完成用工合规与补贴申领；主导教育设备招投标工作，熟悉教育类采购流程与商务规范。","4. 跨部门协同与营收转化：联动教学、行政等部门，优化家长接待与客诉处理流程；通过精细化运营推动社团流量向中心课程的转化，达成续费与营收目标。"]},{date:"2018.04-2023.05",title:"讲师（招生运营）",sub:"南京机御人工智能科技有限公司",desc:["1. 招生拓展与渠道运营：负责校内社团及校外竞赛项目的生源招募，通过多渠道宣传与精准转化，完成既定招生指标。","2. 教学交付与赛事统筹：承担核心课程授课任务，负责赛前集训与参赛方案优化，带队参加“2023 WUZHEN 乌镇国际教育机器人节 ENJOY AI全球总决赛”，并取得优异成绩。"]},{date:"2018.04-2023.05",title:"商务运营主管",sub:"南京吉才汇科技有限公司",desc:["1. 商务拓展与政企合作：作为核心接口人对接建邺管委会、江北研创园等政府职能部门，跟进指标达成与绩效考核；主导上下游企业商务谈判、合同拟定与签署，促成项目合作落地。","2. 项目统筹与资质申报：统筹科技型中小企业、高新技术企业及知识产权（软著、专利）等资质类项目的申报全流程，保障企业合规运营与政策红利获取。","3. 跨部门协同与降本增效：一人兼任商务、运营与行政多职，统筹档案管理、人员招聘及人社系统操作，大幅优化人力成本；利用钉钉多维表格从零搭建公司数字资产档案系统，显著提升团队协同与查询效率。"]},{date:"2026.07-2026.10",title:"总经办负责人",sub:"梦当然科技（南京）有限公司",desc:["1. 资质申报与政策红利获取：统筹高企、科小、省数据企业入库及省文旅等核心资质申报；主导智能体开发商认证、词元补贴及AI+OPC等前沿科技项目申报，最大化获取政策红利。","2. 知识产权与数字合规管理：全权负责企业无形资产布局，完成11件软著申请、2件商标注册及3个ICP域名备案，构建企业核心知识产权护城河。","3. 数字化协同与组织效能提升：引入AI技术重构内部协同经营平台，主导招聘模块从需求发布到离职的全生命周期功能开发、测试与上线，实现人事管理数字化转型。","4. 跨部门协同与硬件技术支持：深度参与技术团队招聘初审与专业面试；发挥底层硬件技术优势，主导导办一体机内置控制器的加装与调试，提供关键硬件技术支持。","5. 综合统筹与一岗多能：作为总经办核心枢纽，高效处理各类突发与综合性事务，保障公司整体运营顺畅。"]}],bt=[],Et=[{date:"2015.09-2018.06",title:"汽车检测与维修技术（专科）",sub:"南京工业职业技术大学",desc:["1. 专业核心：系统学习机械、电子、汽车电控等核心课程，具备扎实的底层硬件基础与工程实践思维。","2. 硬件研发与机器人实践：作为核心成员参与校级创新训练项目，主导“小型塑料瓶压缩打包一体机”的研发与落地；自主设计并搭建“智能循迹避障机器人”，基于单片机完成传感器数据采集、电机驱动与底层控制逻辑编写，具备从理论到实物的完整动手能力。","3. 智能网联车技术探索：紧跟汽车产业智能化趋势，了解ADAS（高级驾驶辅助）与V2X（车路协同）的基础架构，熟悉毫米波雷达、车载摄像头等传感器的硬件原理与数据采集逻辑。","4. 组织统筹与团队管理：担任分院学生会宣传部部长及校级新闻通讯员，主导学生会部门合并与流程优化，大幅提升组织运转效率；策划并执行多场校内外大型公益活动。","5. 数据分析与算法建模：担任校数学建模协会学习部部长，负责会员技能培训；熟练运用Lingo、MATLAB、Python等工具进行运筹学与博弈论分析，斩获全国大学生数学建模竞赛国家级一等奖（获奖率约1%，具备极强的数据逻辑与抗压能力）。"]},{date:"2026.01-2028.06（预计）",title:"电子信息工程（本科）",sub:"南京信息工程大学",desc:["1. 学历提升与前沿探索：已通过学士学位统考，系统深造电子信息工程专业。在巩固“硬件底层+软件算法”复合知识结构的同时，主动拓展人工智能与具身智能领域，跟踪“感知-决策-执行”全链路技术，致力于成为适应新一代信息技术发展的复合型工程人才。"]}],Q={name:mt,position:ft,avatar:pt,contact:ht,skills:gt,interests:yt,experience:vt,projects:bt,education:Et};function St(t){return t.map(e=>`
      <div class="contact-row">
        <span class="contact-label">${e.label}</span>
        <span class="contact-values">
          ${e.values.map(n=>`<span class="contact-val">${n}</span>`).join("")}
        </span>
      </div>`).join("")}function Bt(t){return t.map(e=>`
      <div class="skill-row">
        <span class="skill-name">${e.name}</span>
        <span class="skill-desc">${e.desc}</span>
      </div>`).join("")}function Lt(t){return Array.isArray(t)?`<ul class="tl-desc-list">${t.map(e=>`<li>${e}</li>`).join("")}</ul>`:`<div class="tl-desc">${t||""}</div>`}function K(t){return(t||[]).map(e=>`
      <div class="tl-item">
        <div class="tl-dot"></div>
        <div class="tl-content">
          <div class="tl-date">${e.date||""}</div>
          <div class="tl-head">
            <span class="tl-sub">${e.sub||""}</span>
            <span class="tl-title">${e.title||""}</span>
          </div>
          ${Lt(e.desc)}
        </div>
      </div>`).join("")}function xt(t){return(t||[]).map(e=>`
      <div class="proj">
        <div class="proj-head">
          <span class="proj-name">${e.name||""}</span>
          <span class="proj-tag">${e.tag||""}</span>
        </div>
        <div class="proj-desc">${e.desc||""}</div>
        <div class="proj-stack">${(e.stack||"").split(",").filter(Boolean).map(n=>`<span class="chip">${n.trim()}</span>`).join("")}</div>
      </div>`).join("")}let i=Q,L="dark";const j=[];let P=null;function H(){return String(i.avatar||"").startsWith("data:")}let U=null,J=!1;window.addEventListener("beforeprint",()=>{J=!0;const t=document.querySelector(".avatar-offset");t&&(t.style.display="none")});window.addEventListener("afterprint",()=>{J=!1;const t=document.querySelector(".avatar-offset");t&&(t.style.display="")});window.addEventListener("resize",()=>{J||(clearTimeout(U),U=setTimeout(()=>C(),250))});function R(){if(!P)return;const t=H()?"":`
      <div class="avatar-offset">
        <span class="ao-label">调整头像</span>
        <label class="ao-field">X<input type="number" id="offsetX" value="0" step="1" /></label>
        <label class="ao-field">Y<input type="number" id="offsetY" value="40" step="1" /></label>
        <label class="ao-field">Z<input type="number" id="offsetZoom" value="178" step="1" min="50" max="200" /></label>
        <button type="button" id="saveAvatar" class="ao-reset">另存选区</button>
      </div>`,e=i.name||"",n=i.projects&&i.projects.length?`
      <section class="block">
        <h2 class="block-title block-title--accent">项目经历</h2>
        <div class="projects">${xt(i.projects)}</div>
      </section>`:"";P.innerHTML=`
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
          <label class="pm-field" title="左右两栏内容的上边距">上<input type="number" id="pmTop" value="${h.top}" step="1" min="0" /></label>
          <label class="pm-field" title="左右两栏内容的下边距">下<input type="number" id="pmBottom" value="${h.bottom}" step="1" min="0" /></label>
          <label class="pm-field" title="左侧边栏左侧边距">左<input type="number" id="pmLeft" value="${h.left}" step="1" min="0" /></label>
          <label class="pm-field" title="右侧边栏右侧边距">右<input type="number" id="pmRight" value="${h.right}" step="1" min="0" /></label>
        </div>
        <button id="printBtn">打印 / 导出</button>
      </div>
    </div>

    <template id="sheetTemplate">
      <div class="sheet-inner">
        <aside class="col col-left">
          <div class="avatar" id="avatar">
            <img src="${i.avatar||""}" alt="${e}" class="avatar-img" id="avatarImg" draggable="false" onerror="this.style.display='none';document.getElementById('avatarFallback').style.display='flex'" />
            <div class="avatar-fallback" id="avatarFallback" style="display:none">${e.charAt(0)}</div>
          </div>

          <div class="id-block">
            <h1 class="name">${e}</h1>
            <p class="position">${i.position||""}</p>
          </div>

          <section class="block">
            <h2 class="block-title">基本信息</h2>
            <div class="contact">${St(i.contact||[])}</div>
          </section>

          <section class="block">
            <h2 class="block-title">专业技能</h2>
            <div class="skills">${Bt(i.skills||[])}</div>
          </section>

          <section class="block">
            <h2 class="block-title">兴趣爱好</h2>
            <div class="tags">${(i.interests||[]).map(s=>`<span class="chip">${s}</span>`).join("")}</div>
          </section>
        </aside>

        <main class="col col-right">
          ${n}

          <section class="block">
            <h2 class="block-title block-title--accent">工作经历</h2>
            <div class="timeline">${K(i.experience)}</div>
          </section>

          <section class="block">
            <h2 class="block-title block-title--accent">教育背景</h2>
            <div class="timeline">${K(i.education)}</div>
          </section>

        </main>
      </div>
    </template>

    <div class="sheets" id="sheets"></div>
  </div>
  `,document.fonts&&document.fonts.ready?document.fonts.ready.then(()=>C()):C()}const tt="layoutMode";let x="long";try{const t=localStorage.getItem(tt);t==="paged"||t==="long"?x=t:t==="single"&&(x="long")}catch{}const It=8,et="pageMargin",nt={top:14,bottom:12,left:12,right:12};let h={...nt};try{const t=JSON.parse(localStorage.getItem(et)||"null");t&&typeof t=="object"&&(h={...nt,...t})}catch{}function st(){const t=document.documentElement;t.style.setProperty("--mp-top",h.top+"mm"),t.style.setProperty("--mp-bottom",h.bottom+"mm"),t.style.setProperty("--mp-left",h.left+"mm"),t.style.setProperty("--mp-right",h.right+"mm")}const D=".timeline, .projects, .skills, .contact, .tags, .tl-desc-list";function kt(t){return t.getBoundingClientRect().bottom}function F(t){const e=getComputedStyle(t);return kt(t)+parseFloat(e.marginBottom||0)}function W(t){const e=t.closest(".sheet")||t,n=getComputedStyle(t);return e.getBoundingClientRect().bottom-parseFloat(n.paddingBottom||0)-It}function Y(t){return t.querySelector?t.matches&&t.matches(D)?t:t.querySelector(D):null}function O(t){return t.querySelector("img, svg, canvas")?!1:!t.textContent.trim()}let Ct=0;function Nt(t){return t.dataset?(t.dataset.flowKey||(t.dataset.flowKey="fk"+ ++Ct),t.dataset.flowKey):""}function Tt(t,e,n,s=0){const o=Y(t);if(!o||!o.children.length||s>3)return!1;const l=Nt(t);let a=l?e.querySelector(`[data-cont-for="${l}"]`):null,f=!1;if(!a){if(t===o)a=document.createElement(o.tagName),a.className=o.className;else{a=t.cloneNode(!0);const c=a.querySelector(D);if(!c)return!1;if(c.innerHTML="",t.dataset&&t.dataset.split){const r=a.querySelector(".block-title");r&&r.remove()}}a.dataset.contFor=l,e.appendChild(a),f=!0}const d=Y(a);if(!d)return f&&a.remove(),!1;const u=()=>{let c=F(a),r=a.nextElementSibling;for(;r;)c=Math.max(c,F(r)),r=r.nextElementSibling;return c<=n+.5};let b=0;for(;o.firstElementChild;){const c=o.firstElementChild;if(d.appendChild(c),!u()){o.insertBefore(c,o.firstElementChild);break}b+=1}if(!b)return f&&a.remove(),!1;if(t.dataset&&(t.dataset.split="1"),!o.children.length)t.remove();else{const c=t.querySelector(".block-title");c&&c.remove()}return!0}function $(t){const e=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,null),n=[];for(;e.nextNode();)e.currentNode.length&&n.push(e.currentNode);return n}function wt(t,e,n){const s=t.parentNode;if(!s)return!1;const o=t.closest(".sheet")||e.closest(".sheet"),l=t.closest(".col")||e,a=o?o.getBoundingClientRect().bottom-parseFloat(getComputedStyle(l).paddingBottom||0)+1:n,f=t.cloneNode(!0),d=()=>{const m=f.cloneNode(!0);return t.replaceChildren(...Array.from(m.childNodes)),$(t)};let u=$(t);const b=u.reduce((m,p)=>m+p.length,0);if(!b)return!1;const c=m=>{let p=m;for(const g of u){if(p<=g.length)return[g,p];p-=g.length}const T=u[u.length-1];return[T,T.length]},r=document.createRange(),k=m=>{if(m<=0)return 0;u=$(t);const[p,T]=c(m);r.setStart(t,0),r.setEnd(p,T);const g=t.cloneNode(!1);g.appendChild(r.extractContents()),s.insertBefore(g,t);const w=g.previousElementSibling,_=w&&w.classList.contains("block");_&&(w.style.marginBottom="0",g.style.marginTop="0");const ut=g.getBoundingClientRect().bottom;return _&&(w.style.marginBottom="",g.style.marginTop=""),g.remove(),d(),ut};let y=1,S=b,B=0;for(;y<=S;){const m=y+S>>1;k(m)<=a+.5?(B=m,y=m+1):S=m-1}if(B<=0)return!1;u=$(t);const[N,M]=c(B);r.setStart(t,0),r.setEnd(N,M);const v=t.cloneNode(!1);if(v.appendChild(r.extractContents()),O(v))return d(),!1;s.insertBefore(v,t);const E=v.previousElementSibling;return E&&E.classList.contains("block")&&(E.style.marginBottom="0",v.style.marginTop="0"),v.getBoundingClientRect().bottom>a+.5?(v.remove(),d(),!1):(t.tagName==="LI"&&(v.classList.remove("li-cont"),t.classList.add("li-cont")),e!==s&&e.insertBefore(t,e.firstElementChild),!0)}function z(t,e,n,s){return O(t)?(t.remove(),!0):(n.appendChild(t),F(t)<=s+.5||(n.removeChild(t),e.insertBefore(t,e.firstElementChild),Tt(t,n,s))||(n.appendChild(t),wt(t,e,s))?!0:(n.removeChild(t),e.insertBefore(t,e.firstElementChild),!1))}function G(t,e){let n=0,s=e(n),o=W(s),l=0;for(;t.firstElementChild&&l++<800;){for(;t.firstElementChild&&O(t.firstElementChild);)t.firstElementChild.remove();if(!t.firstElementChild)break;const a=t.firstElementChild;z(a,t,s,o)||(n+=1,s=e(n),o=W(s),z(t.firstElementChild,t,s,o)||s.appendChild(t.firstElementChild))}}function q(t){const e=document.createElement("div");e.className=t;const n=document.getElementById("sheetTemplate");return n&&e.appendChild(n.content.cloneNode(!0)),e}function C(){const t=document.getElementById("sheets");if(!t)return;if(t.innerHTML="",x!=="paged"){const a=window.matchMedia("(max-width: 768px)").matches;t.appendChild(q(a?"sheet sheet--flow":"sheet sheet--long")),X(),Z();return}const e=q("sheet sheet--measure");t.appendChild(e);const n=e.querySelector(".col-left"),s=e.querySelector(".col-right"),o=[],l=(a,f)=>{for(;o.length<=a;){const d=q("sheet sheet--page"),u=d.querySelector(".sheet-inner");u.querySelector(".col-left").innerHTML="",u.querySelector(".col-right").innerHTML="",t.appendChild(d),o.push(d)}return o[a].querySelector(f==="left"?".col-left":".col-right")};G(n,a=>l(a,"left")),G(s,a=>l(a,"right"));for(const a of document.querySelectorAll(".sheet--page"))for(const f of a.querySelectorAll(".col-left, .col-right"))for(let d=f.children.length-1;d>=0;d--){const u=f.children[d];O(u)&&u.remove()}e.remove(),X(),Z()}function Z(){const t=document.querySelector(".avatar-offset");if(!t)return;const e=document.querySelector("#sheets .avatar"),n=document.querySelector("#sheets .sheet"),s=document.querySelector(".page");if(!e||!s)return;const o=s.getBoundingClientRect(),l=e.getBoundingClientRect();if(!l.width)return;const a=n?n.getBoundingClientRect().left:l.left,f=Math.max(4,a-o.left-t.offsetWidth-12);t.style.top=Math.max(8,l.top-o.top)+"px",t.style.left=f+"px"}function X(){at(L),$t(),Mt()}function $t(){document.querySelectorAll("#layoutSwitch .layout-btn").forEach(t=>{t.classList.toggle("active",t.dataset.layout===x)})}const ot="leftTheme";function at(t){const e=document.querySelectorAll(".sheet"),n=document.getElementById("themeToggle");n&&(e.forEach(s=>{s.classList.toggle("theme-light",t==="light")}),n.textContent=t==="light"?"深色":"浅色")}try{L=localStorage.getItem(ot)||"dark"}catch{}document.addEventListener("click",t=>{if(t.target.id==="themeToggle"){L=L==="light"?"dark":"light",at(L);try{localStorage.setItem(ot,L)}catch{}}});const lt="avatarOffset";function I(t){var l;const e=document.getElementById("avatar");if(!e)return t;document.getElementById("avatarImg");const s=((Number((l=document.getElementById("offsetZoom"))==null?void 0:l.value)||100)-100)/100+.1,o=e.clientWidth*s-2;return Math.max(-o,Math.min(o,t))}function rt(t){return Math.max(50,Math.min(200,t))}function it(t,e,n){const s=document.getElementById("avatar"),o=document.getElementById("avatarImg");s&&(s.style.setProperty("--ox",t+"px"),s.style.setProperty("--oy",e+"px"),s.style.setProperty("--zoom",n+"%"),o&&(o.style.width=n+"%",o.style.height=n+"%",o.style.left=(100-n)/2+"%",o.style.top=(100-n)/2+"%"))}function ct(){var t,e,n;return{x:Number((t=document.getElementById("offsetX"))==null?void 0:t.value)||0,y:Number((e=document.getElementById("offsetY"))==null?void 0:e.value)||0,zoom:rt(Number((n=document.getElementById("offsetZoom"))==null?void 0:n.value)||100)}}function At(t,e,n){const s=document.getElementById("offsetX"),o=document.getElementById("offsetY"),l=document.getElementById("offsetZoom");s&&(s.value=Math.round(t)),o&&(o.value=Math.round(e)),l&&(l.value=Math.round(n))}function Ot(){return H()?{x:0,y:0,zoom:100}:{x:0,y:40,zoom:178}}function Mt(){let t=Ot();if(!H())try{const s=JSON.parse(localStorage.getItem(lt)||"null");s&&typeof s.x=="number"&&(t={...t,...s})}catch{}t.zoom=rt(t.zoom);const e=I(t.x),n=I(t.y);it(e,n,t.zoom),At(e,n,t.zoom)}document.addEventListener("input",t=>{if(t.target.id!=="offsetX"&&t.target.id!=="offsetY"&&t.target.id!=="offsetZoom")return;const{x:e,y:n,zoom:s}=ct(),o=I(e),l=I(n);it(o,l,s);try{localStorage.setItem(lt,JSON.stringify({x:o,y:l,zoom:s}))}catch{}});function jt(){const t=document.getElementById("avatar"),e=document.getElementById("avatarImg");if(!t||!e||!e.naturalWidth)return;const n=e.naturalWidth,s=e.naturalHeight,o=t.clientWidth||300,{x:l,y:a,zoom:f}=ct(),d=I(l),u=I(a),b=o*(f/100),c=Math.min(b/n,b/s);let r=Math.round(o/c);r=Math.max(200,Math.min(4096,r));const k=r/o,y=b*k,S=Math.min(y/n,y/s),B=n*S,N=s*S,M=(r-y)/2+d*k+(y-B)/2,v=(r-y)/2+u*k+(y-N)/2,E=document.createElement("canvas");E.width=r,E.height=r,E.getContext("2d").drawImage(e,M,v,B,N),E.toBlob(m=>{if(!m)return;const p=document.createElement("a");p.href=URL.createObjectURL(m),p.download="avatar-square.png",p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),1e3)},"image/png")}document.addEventListener("click",t=>{const e=t.target.closest?t.target.closest("[data-layout]"):null;if(e){const n=e.dataset.layout;if(n!==x){x=n;try{localStorage.setItem(tt,n)}catch{}C()}return}if(t.target.id==="printBtn"){window.print();return}if(t.target.id==="editBtn"){Dt();return}if(t.target.id==="saveAvatar"){jt();return}});let V=null;document.addEventListener("input",t=>{const n={pmTop:"top",pmBottom:"bottom",pmLeft:"left",pmRight:"right"}[t.target.id];if(!n)return;const s=Number(t.target.value);if(!(!Number.isFinite(s)||s<0)){h={...h,[n]:s};try{localStorage.setItem(et,JSON.stringify(h))}catch{}st(),clearTimeout(V),V=setTimeout(()=>C(),200)}});document.addEventListener("click",async t=>{const e=t.target.id,n=document.getElementById("dataEditor"),s=document.getElementById("dataMsg");if(n){if(e==="dataDrawerClose"||e==="dataDrawerMask"){Ft();return}if(e==="dataRestore"||e==="dataDefault"){n.value=JSON.stringify(Q,null,2),s&&(s.textContent="已还原为初始数据，点「应用」生效"),A();return}if(e==="dataSave"){const o=n.value||JSON.stringify(i,null,2);try{JSON.parse(o)}catch(l){s&&(s.textContent="JSON 解析失败："+l.message);return}{Ht(o),s&&(s.textContent="已下载 data.json");return}}if(e==="dataApply"){let o;try{o=JSON.parse(n.value)}catch(a){s&&(s.textContent="JSON 解析失败："+a.message);return}const l=i;i=o;try{R(),j.push(l),s&&(s.textContent="已应用");const a=document.getElementById("dataEditor");a&&(a.value=JSON.stringify(i,null,2)),A()}catch(a){i=l,s&&(s.textContent="渲染失败："+a.message)}return}if(e==="dataUndo"){if(j.length){i=j.pop(),R();const o=document.getElementById("dataEditor");o&&(o.value=JSON.stringify(i,null,2)),A(),s&&(s.textContent="已撤销")}return}}});function qt(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Pt(t){return qt(t).replace(/("(?:\\.|[^"\\])*"\s*:)|("(?:\\.|[^"\\])*")|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(true|false|null)\b/g,(n,s,o,l,a)=>s?`<span class="tok-key">${s}</span>`:o?`<span class="tok-str">${o}</span>`:l?`<span class="tok-num">${l}</span>`:a?`<span class="tok-lit">${a}</span>`:n)}function A(){const t=document.getElementById("dataEditor");if(!t)return;const e=t.value.split(`
`).length,n=document.getElementById("editorGutter");n&&(n.innerHTML=Array.from({length:e},(o,l)=>l+1).join(`
`));const s=document.getElementById("editorHighlightCode");s&&(s.innerHTML=Pt(t.value)),Rt()}function Rt(){const t=document.getElementById("dataEditor"),e=document.getElementById("editorHighlight"),n=document.getElementById("editorGutter");t&&(e&&(e.style.transform=`translate(-${t.scrollLeft}px, -${t.scrollTop}px)`),n&&(n.style.transform=`translateY(-${t.scrollTop}px)`))}function Dt(){const t=document.getElementById("dataDrawer");if(!t)return;t.classList.add("open");const e=document.getElementById("dataEditor");e&&(e.value=JSON.stringify(i,null,2)),A()}function Ft(){const t=document.getElementById("dataDrawer");t&&t.classList.remove("open")}function Ht(t){const e=new Blob([t],{type:"application/json"}),n=document.createElement("a");n.href=URL.createObjectURL(e),n.download="data.json",document.body.appendChild(n),n.click(),document.body.removeChild(n),setTimeout(()=>URL.revokeObjectURL(n.href),1e3)}const Jt=document.querySelector("#app");Jt.innerHTML='<div id="resumeRoot"></div>';P=document.getElementById("resumeRoot");st();R();
