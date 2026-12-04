import './resume.css'
import resumeData from './data.json'

function renderContact(items) {
  return items
    .map(
      (i) => `
      <div class="contact-row">
        <span class="contact-label">${i.label}</span>
        <span class="contact-values">
          ${i.values.map((v) => `<span class="contact-val">${v}</span>`).join('')}
        </span>
      </div>`
    )
    .join('')
}

function renderSkillList(items) {
  return items
    .map(
      (s) => `
      <div class="skill-row">
        <span class="skill-name">${s.name}</span>
        <span class="skill-desc">${s.desc}</span>
      </div>`
    )
    .join('')
}

function renderDesc(desc) {
  if (Array.isArray(desc)) {
    return `<ul class="tl-desc-list">${desc
      .map((d) => `<li>${d}</li>`)
      .join('')}</ul>`
  }
  return `<div class="tl-desc">${desc || ''}</div>`
}

function renderTimeline(items) {
  return (items || [])
    .map(
      (t) => `
      <div class="tl-item">
        <div class="tl-dot"></div>
        <div class="tl-content">
          <div class="tl-date">${t.date || ''}</div>
          <div class="tl-head">
            <span class="tl-sub">${t.sub || ''}</span>
            <span class="tl-title">${t.title || ''}</span>
          </div>
          ${renderDesc(t.desc)}
        </div>
      </div>`
    )
    .join('')
}

function renderProjectList(items) {
  return (items || [])
    .map(
      (p) => `
      <div class="proj">
        <div class="proj-head">
          <span class="proj-name">${p.name || ''}</span>
          <span class="proj-tag">${p.tag || ''}</span>
        </div>
        <div class="proj-desc">${p.desc || ''}</div>
        <div class="proj-stack">${(p.stack || '')
          .split(',')
          .filter(Boolean)
          .map((s) => `<span class="chip">${s.trim()}</span>`)
          .join('')}</div>
      </div>`
    )
    .join('')}

const isDev = import.meta.env.DEV

let d = resumeData
let currentTheme = 'dark'
const editHistory = []
let resumeRoot = null

function isAvatarB64() {
  return String(d.avatar || '').startsWith('data:')
}

// 兼容不同 dev server 的 base 配置：
// - base=/resume/ 的 dev server：public 文件实际在 /resume/1.jpg，根路径 /1.jpg 会 404
// - 生产构建同样在 /resume/ 下
// 统一使用 Vite 的 BASE_URL 拼出正确路径
function resolveAvatarSrc(path) {
  const p = String(path || '')
  if (!p) return ''
  if (p.startsWith('data:') || /^https?:/i.test(p)) return p
  const clean = p.replace(/^\.\//, '')
  return (import.meta.env.BASE_URL || '/') + clean
}

let relayoutTimer = null
let isPrinting = false
let avatarPanelOpen = false

function setAvatarPanel(open) {
  avatarPanelOpen = !!open
  const panel = document.querySelector('.avatar-offset')
  if (!panel) return
  panel.style.display = open ? '' : 'none'
  if (open) positionAvatarToolbar()
}

window.addEventListener('beforeprint', () => {
  isPrinting = true
  const panel = document.querySelector('.avatar-offset')
  if (panel) panel.style.display = 'none'
})

window.addEventListener('afterprint', () => {
  isPrinting = false
  const panel = document.querySelector('.avatar-offset')
  if (!panel) return
  panel.style.display = avatarPanelOpen ? '' : 'none'
  if (avatarPanelOpen) positionAvatarToolbar()
})

window.addEventListener('resize', () => {
  // 打印预览会临时改变视口尺寸，此时重排会把分页结果算乱
  if (isPrinting) return
  clearTimeout(relayoutTimer)
  relayoutTimer = setTimeout(() => renderSheets(), 250)
})

function renderApp() {
  if (!resumeRoot) return
  avatarPanelOpen = false
  const avatarOffsetToolbar = isAvatarB64()
    ? ''
    : `
      <div class="avatar-offset" style="display:none">
        <span class="ao-label">调整头像</span>
        <label class="ao-field">X<input type="number" id="offsetX" value="0" step="1" /></label>
        <label class="ao-field">Y<input type="number" id="offsetY" value="6" step="1" /></label>
        <label class="ao-field">Z<input type="number" id="offsetZoom" value="140" step="1" min="50" max="200" /></label>
        <button type="button" id="saveAvatar" class="ao-reset">另存选区</button>
      </div>`
  const name = d.name || ''
  const projectsBlock =
    d.projects && d.projects.length
      ? `
      <section class="block">
        <h2 class="block-title block-title--accent">项目经历</h2>
        <div class="projects">${renderProjectList(d.projects)}</div>
      </section>`
      : ''

  resumeRoot.innerHTML = `
  <div class="page">
    ${avatarOffsetToolbar}
    <div class="toolbar no-print">
      <div class="toolbar-right">
        ${isDev ? '<button type="button" id="editBtn" class="theme-btn">编辑</button>' : ''}
        <button type="button" id="themeToggle" class="theme-btn">浅色</button>
        <div class="layout-switch" id="layoutSwitch">
          <button type="button" class="layout-btn" data-layout="long" title="长页：按实际尺寸完整显示，不缩放">长页</button>
          <button type="button" class="layout-btn" data-layout="paged" title="分页：按 A4 切页，用于导出 PDF">分页</button>
        </div>
        <div class="pm-group">
          <span class="pm-label">页边距(mm)</span>
          <label class="pm-field" title="左右两栏内容的上边距">上<input type="number" id="pmTop" value="${pageMargin.top}" step="1" min="0" /></label>
          <label class="pm-field" title="左右两栏内容的下边距">下<input type="number" id="pmBottom" value="${pageMargin.bottom}" step="1" min="0" /></label>
          <label class="pm-field" title="左侧边栏左侧边距">左<input type="number" id="pmLeft" value="${pageMargin.left}" step="1" min="0" /></label>
          <label class="pm-field" title="右侧边栏右侧边距">右<input type="number" id="pmRight" value="${pageMargin.right}" step="1" min="0" /></label>
        </div>
        <button id="printBtn">打印 / 导出</button>
      </div>
    </div>

    <template id="sheetTemplate">
      <div class="sheet-inner">
        <aside class="col col-left">
          <div class="avatar" id="avatar">
            <img src="${resolveAvatarSrc(d.avatar)}" alt="${name}" class="avatar-img" id="avatarImg" draggable="false" onerror="this.style.display='none';document.getElementById('avatarFallback').style.display='flex'" />
            <div class="avatar-fallback" id="avatarFallback" style="display:none">${name.charAt(
              0
            )}</div>
          </div>

          <div class="id-block">
            <h1 class="name">${name}</h1>
            <p class="position">${d.position || ''}</p>
          </div>

          <section class="block">
            <h2 class="block-title">基本信息</h2>
            <div class="contact">${renderContact(d.contact || [])}</div>
          </section>

          <section class="block">
            <h2 class="block-title">专业技能</h2>
            <div class="skills">${renderSkillList(d.skills || [])}</div>
          </section>

          <section class="block">
            <h2 class="block-title">兴趣爱好</h2>
            <div class="tags">${(d.interests || [])
              .map((i) => `<span class="chip">${i}</span>`)
              .join('')}</div>
          </section>
        </aside>

        <main class="col col-right">
          ${projectsBlock}

          <section class="block">
            <h2 class="block-title block-title--accent">工作经历</h2>
            <div class="timeline">${renderTimeline(d.experience)}</div>
          </section>

          <section class="block">
            <h2 class="block-title block-title--accent">教育背景</h2>
            <div class="timeline">${renderTimeline(d.education)}</div>
          </section>

        </main>
      </div>
    </template>

    <div class="sheets" id="sheets"></div>
  </div>
  `

  // 字体没加载完就量，字宽是 fallback 的，分页会算错；等字体就绪再排一次
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => renderSheets())
  } else {
    renderSheets()
  }
}

// ===== A4 page layout: 长页 (continuous sheet) / 分页 (paginated, for PDF export) =====
const LAYOUT_KEY = 'layoutMode'

let layoutMode = 'long'
try {
  const savedLayout = localStorage.getItem(LAYOUT_KEY)
  if (savedLayout === 'paged' || savedLayout === 'long') {
    layoutMode = savedLayout
  } else if (savedLayout === 'single') {
    layoutMode = 'long'
  }
} catch (e) {}

const PAGE_SAFE_GAP = 8

const PAGE_MARGIN_KEY = 'pageMargin'
const PAGE_MARGIN_DEFAULTS = { top: 16, bottom: 16, left: 8, right: 10 }
let pageMargin = { ...PAGE_MARGIN_DEFAULTS }
try {
  const saved = JSON.parse(localStorage.getItem(PAGE_MARGIN_KEY) || 'null')
  if (saved && typeof saved === 'object') {
    pageMargin = { ...PAGE_MARGIN_DEFAULTS, ...saved }
  }
} catch (e) {}

// 把页边距写到根元素 CSS 变量，统一应用到每页 sheet-inner 的 padding
function applyPageMargin() {
  const el = document.documentElement
  el.style.setProperty('--mp-top', pageMargin.top + 'mm')
  el.style.setProperty('--mp-bottom', pageMargin.bottom + 'mm')
  el.style.setProperty('--mp-left', pageMargin.left + 'mm')
  el.style.setProperty('--mp-right', pageMargin.right + 'mm')
}

// 可以继续按“子项”细分的列表容器（由外到内）
const FLOW_LIST_SELECTOR =
  '.timeline, .projects, .skills, .contact, .tags, .tl-desc-list'

function bottomOf(el) {
  return el.getBoundingClientRect().bottom
}

// 含下外边距的底边：用于判断“放得下”时把区块间距也算进去，保证页底留白
function flowBottomOf(el) {
  const cs = getComputedStyle(el)
  return bottomOf(el) + parseFloat(cs.marginBottom || 0)
}

// 当前页允许内容到达的最低 Y 坐标（视口坐标）
function pageLimitY(col) {
  const sheet = col.closest('.sheet') || col
  const cs = getComputedStyle(col)
  return (
    sheet.getBoundingClientRect().bottom -
    parseFloat(cs.paddingBottom || 0) -
    PAGE_SAFE_GAP
  )
}

function findFlowList(node) {
  if (!node.querySelector) return null
  if (node.matches && node.matches(FLOW_LIST_SELECTOR)) return node
  return node.querySelector(FLOW_LIST_SELECTOR)
}

// 拆空后残留的空壳块：既没有文字也没有图片
function isEmptyShell(el) {
  if (el.querySelector('img, svg, canvas')) return false
  return !el.textContent.trim()
}

let flowKeySeq = 0

function ensureFlowKey(el) {
  if (!el.dataset) return ''
  if (!el.dataset.flowKey) el.dataset.flowKey = 'fk' + ++flowKeySeq
  return el.dataset.flowKey
}

/**
 * 按“子项”把节点拆开：能放进当前页的子项留在页里，其余仍留在原处。
 * 返回 true 表示至少放进了一部分。
 */
function splitByItems(node, dest, limitY, depth = 0) {
  const list = findFlowList(node)
  if (!list || !list.children.length || depth > 3) return false

  // 同一页内同一区块只允许有一个续接容器，否则标题会重复
  const key = ensureFlowKey(node)
  let holder = key ? dest.querySelector(`[data-cont-for="${key}"]`) : null
  let created = false

  if (!holder) {
    if (node === list) {
      holder = document.createElement(list.tagName)
      holder.className = list.className
    } else {
      holder = node.cloneNode(true)
      const clonedList = holder.querySelector(FLOW_LIST_SELECTOR)
      if (!clonedList) return false
      clonedList.innerHTML = ''
      // 已经被拆过一次的区块，续接部分不再重复小标题
      if (node.dataset && node.dataset.split) {
        const title = holder.querySelector('.block-title')
        if (title) title.remove()
      }
    }
    holder.dataset.contFor = key
    dest.appendChild(holder)
    created = true
  }

  const holderList = findFlowList(holder)
  if (!holderList) {
    if (created) holder.remove()
    return false
  }

  const fits = () => {
    // holder 之后可能已有按行切出来的续排片段，它们也占版面，必须一并计入
    let bottom = flowBottomOf(holder)
    let sib = holder.nextElementSibling
    while (sib) {
      bottom = Math.max(bottom, flowBottomOf(sib))
      sib = sib.nextElementSibling
    }
    return bottom <= limitY + 0.5
  }
  let placed = 0

  // 逐条填入 holder，超页就移回原处，holder 保持上一轮能放下的状态
  while (list.firstElementChild) {
    const item = list.firstElementChild
    holderList.appendChild(item)
    if (!fits()) {
      list.insertBefore(item, list.firstElementChild)
      break
    }
    placed += 1
  }

  if (!placed) {
    // 当前页连一个子项都放不下：holder 是新建的空容器，移除；整块移到下一页重排（留白，不溢出）
    if (created) holder.remove()
    return false
  }

  if (node.dataset) node.dataset.split = '1'
  if (!list.children.length) {
    node.remove()
  } else {
    // 剩余部分留在 flow 里：小标题已经在当前页出现过，续接时不再重复
    const restTitle = node.querySelector('.block-title')
    if (restTitle) restTitle.remove()
  }
  return true
}

function collectTextNodes(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null)
  const out = []
  while (walker.nextNode()) {
    if (walker.currentNode.length) out.push(walker.currentNode)
  }
  return out
}

/**
 * 按“行”把节点切开：每次试探都从纯净快照还原，真实插入 head 再量元素盒高，
 * 二分出能放进当前页的最大前缀。换行、行高、padding 全部计入，
 * 因此既能填满页面，也不会把内容顶出页底。
 * 调用前 node 必须已经在 dest 里。返回 false 时内容保持原样。
 */
function splitByLine(node, flow, limitY) {
  const parent = node.parentNode
  if (!parent) return false

  // 内容区底线必须按 node 当前所在的那一页来算（node 此时已在 dest 页里，
  // 不能用 flow 所在的隐藏测量副本，那个副本高度与实际页无关）
  const hostSheet = node.closest('.sheet') || flow.closest('.sheet')
  const hostCol = node.closest('.col') || flow
  const rectLimit = hostSheet
    ? hostSheet.getBoundingClientRect().bottom -
      parseFloat(getComputedStyle(hostCol).paddingBottom || 0) +
      1
    : limitY

  const pristine = node.cloneNode(true)
  const reset = () => {
    const fresh = pristine.cloneNode(true)
    node.replaceChildren(...Array.from(fresh.childNodes))
    return collectTextNodes(node)
  }

  let textNodes = collectTextNodes(node)
  const total = textNodes.reduce((sum, t) => sum + t.length, 0)
  if (!total) return false

  const caretOf = (pos) => {
    let rest = pos
    for (const t of textNodes) {
      if (rest <= t.length) return [t, rest]
      rest -= t.length
    }
    const last = textNodes[textNodes.length - 1]
    return [last, last.length]
  }

  const range = document.createRange()

  // 切出 [0, pos) 放到 head，量真实盒高后丢弃 head 并把 node 还原。
  // 探测时临时加上最终会保留的 margin 清零（与上一区块贴在一起），
  // 且不计 head 自身的下外边距（它是页内最后一个元素时可溢出内容区底线）
  const probe = (pos) => {
    if (pos <= 0) return 0
    textNodes = collectTextNodes(node)
    const [tn, off] = caretOf(pos)
    range.setStart(node, 0)
    range.setEnd(tn, off)
    const head = node.cloneNode(false)
    head.appendChild(range.extractContents())
    parent.insertBefore(head, node)

    const prev = head.previousElementSibling
    const bottom = head.getBoundingClientRect().bottom
    head.remove()
    reset()
    return bottom
  }

  let lo = 1
  let hi = total
  let best = 0
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    if (probe(mid) <= rectLimit + 0.5) {
      best = mid
      lo = mid + 1
    } else {
      hi = mid - 1
    }
  }
  if (best <= 0) return false

  // 用确定下来的切点真正切一次
  textNodes = collectTextNodes(node)
  const [tn, off] = caretOf(best)
  // 记录切点是否落在 li / timeline 内部（用于给续接片段去掉 ::before）
  const cutInsideLi = !!(tn.parentElement && tn.parentElement.closest('li'))
  const cutInsideTimeline = !!(tn.parentElement && tn.parentElement.closest('.timeline'))
  range.setStart(node, 0)
  range.setEnd(tn, off)
  const head = node.cloneNode(false)
  head.appendChild(range.extractContents())

  // 切出来的片段如果只剩空白（量不到内容），就别制造一个空节
  if (isEmptyShell(head)) {
    reset()
    return false
  }

  parent.insertBefore(head, node)

  // 最终落地后再量一次：若探测与真实放置不一致、导致顶出页底，则撤回本次切分，
  // 让该区块整体移到下一页，宁留一点空白也不溢出
  const finalBottom = head.getBoundingClientRect().bottom
  if (finalBottom > rectLimit + 0.5) {
    head.remove()
    reset()
    return false
  }

  // 被按行切断的列表项：续接部分不再画圆点，视觉上更像同一句话的延续
  if (node.tagName === 'LI') {
    head.classList.remove('li-cont')
    node.classList.add('li-cont')
  } else if (cutInsideLi) {
    // 切点在 li 内部（外层节点如 .tl-item 被切）：续接部分的首个 li 去掉圆点
    const firstLi = node.querySelector('li')
    if (firstLi) {
      firstLi.classList.remove('li-cont')
      firstLi.classList.add('li-cont')
    }
  }
  // 被切断的 timeline：续接部分（移到下一页重排的 node）不再从头画竖线
  if ((node.classList && node.classList.contains('timeline')) || cutInsideTimeline) {
    head.classList.remove('timeline-cont')
    node.classList.add('timeline-cont')
  }

  // 余下部分必须回到源栏排队（下一轮 paginateColumn 继续处理），
  // 若留在当前页会占版面把页底顶穿，且后续内容不再进入下一页
  if (flow !== parent) flow.insertBefore(node, flow.firstElementChild)
  return true
}

/**
 * 把 flow 里的第一个节点尽量填进当前页。
 * 返回 true 表示整块放入了，或者拆出一部分放进去了（剩余仍留在 flow）。
 */
function placeNode(node, flow, dest, limitY) {
  if (isEmptyShell(node)) {
    node.remove()
    return true
  }
  dest.appendChild(node)
  if (flowBottomOf(node) <= limitY + 0.5) return true

  dest.removeChild(node)
  flow.insertBefore(node, flow.firstElementChild)
  // 按“整行”尝试切入当前页；splitByLine 要求 node 已在 dest 中，故先放回 dest。
  dest.appendChild(node)
  if (splitByLine(node, flow, limitY)) return true
  dest.removeChild(node)
  flow.insertBefore(node, flow.firstElementChild)

  return false
}

function paginateColumn(srcCol, getDest) {
  let pageIndex = 0
  let dest = getDest(pageIndex)
  let limitY = pageLimitY(dest)
  let guard = 0

  while (srcCol.firstElementChild && guard++ < 800) {
    // 被拆空后剩下的空壳（可能只是 margin）直接丢掉，别占版面
    while (srcCol.firstElementChild && isEmptyShell(srcCol.firstElementChild)) {
      srcCol.firstElementChild.remove()
    }
    if (!srcCol.firstElementChild) break

    const node = srcCol.firstElementChild
    if (placeNode(node, srcCol, dest, limitY)) continue

    // 当前页已经填满，开新的一页继续
    pageIndex += 1
    dest = getDest(pageIndex)
    limitY = pageLimitY(dest)

    // 空页仍放不下（例如单块比整页还高）：强制放入，宁可溢出也不丢内容
    if (!placeNode(srcCol.firstElementChild, srcCol, dest, limitY)) {
      dest.appendChild(srcCol.firstElementChild)
    }
  }
}

function makeSheet(className) {
  const sheet = document.createElement('div')
  sheet.className = className
  const tpl = document.getElementById('sheetTemplate')
  if (tpl) sheet.appendChild(tpl.content.cloneNode(true))
  return sheet
}

function renderSheets() {
  const stack = document.getElementById('sheets')
  if (!stack) return
  stack.innerHTML = ''
  // 长页：单张纸，高度随内容增长，不做任何缩放
  if (layoutMode !== 'paged') {
    const narrow = window.matchMedia('(max-width: 768px)').matches
    stack.appendChild(makeSheet(narrow ? 'sheet sheet--flow' : 'sheet sheet--long'))
    syncSheets()
    positionAvatarToolbar()
    return
  }

  const probe = makeSheet('sheet sheet--measure')
  stack.appendChild(probe)
  const leftSrc = probe.querySelector('.col-left')
  const rightSrc = probe.querySelector('.col-right')

  const pages = []
  const getDest = (index, side) => {
    while (pages.length <= index) {
      const sheet = makeSheet('sheet sheet--page')
      const inner = sheet.querySelector('.sheet-inner')
      inner.querySelector('.col-left').innerHTML = ''
      inner.querySelector('.col-right').innerHTML = ''
      stack.appendChild(sheet)
      pages.push(sheet)
    }
    return pages[index].querySelector(side === 'left' ? '.col-left' : '.col-right')
  }

  // 左、右两栏各自从上往下独立排，互不影响
  paginateColumn(leftSrc, (i) => getDest(i, 'left'))
  paginateColumn(rightSrc, (i) => getDest(i, 'right'))

  // 分完页后清理各页里残留的零高度空壳块（拆分后可能留下的空 section），避免在页面里占位置
  for (const sheet of document.querySelectorAll('.sheet--page')) {
    for (const col of sheet.querySelectorAll('.col-left, .col-right')) {
      for (let i = col.children.length - 1; i >= 0; i--) {
        const child = col.children[i]
        if (isEmptyShell(child)) child.remove()
      }
    }
  }

  probe.remove()
  syncSheets()
  positionAvatarToolbar()
}

function positionAvatarToolbar() {
  const panel = document.querySelector('.avatar-offset')
  if (!panel) return
  // 面板隐藏时量不到尺寸，等显示时再定位
  if (panel.style.display === 'none' || !panel.offsetWidth) return
  const avatar = document.querySelector('#sheets .avatar')
  const sheet = document.querySelector('#sheets .sheet')
  const page = document.querySelector('.page')
  if (!avatar || !page) return
  const pr = page.getBoundingClientRect()
  const ar = avatar.getBoundingClientRect()
  if (!ar.width) return
  // 水平：贴在 A4 纸张左边缘之外，确保不遮挡页面；空间不足时才退回页面左边距
  const sheetLeft = sheet ? sheet.getBoundingClientRect().left : ar.left
  const left = Math.max(4, sheetLeft - pr.left - panel.offsetWidth - 12)
  // 垂直：与头像顶部对齐；绝对定位相对 .page，滚动时两者同步移动，差值不变，无需随滚动重算
  panel.style.top = Math.max(8, ar.top - pr.top) + 'px'
  panel.style.left = left + 'px'
}

function syncSheets() {
  applyTheme(currentTheme)
  updateLayoutSwitch()
  initAvatarOffset()
}

function updateLayoutSwitch() {
  document.querySelectorAll('#layoutSwitch .layout-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.layout === layoutMode)
  })
}

// ===== Left-column theme toggle (dark / light) =====
const THEME_KEY = 'leftTheme'

function applyTheme(theme) {
  const sheets = document.querySelectorAll('.sheet')
  const themeBtn = document.getElementById('themeToggle')
  if (!themeBtn) return
  sheets.forEach((sheet) => {
    sheet.classList.toggle('theme-light', theme === 'light')
  })
  themeBtn.textContent = theme === 'light' ? '深色' : '浅色'
}

try {
  currentTheme = localStorage.getItem(THEME_KEY) || 'dark'
} catch (e) {}

document.addEventListener('click', (e) => {
  if (e.target.id !== 'themeToggle') return
  currentTheme = currentTheme === 'light' ? 'dark' : 'light'
  applyTheme(currentTheme)
  try {
    localStorage.setItem(THEME_KEY, currentTheme)
  } catch (e) {}
})

// ===== Avatar offset (X/Y + zoom inputs outside the resume) =====
const STORE_KEY = 'avatarOffset'

function clampOffset(val) {
  const avatar = document.getElementById('avatar')
  if (!avatar) return val
  const img = document.getElementById('avatarImg')
  const zoom = Number(document.getElementById('offsetZoom')?.value) || 100
  const overhang = (zoom - 100) / 100 + 0.1
  const max = (avatar.clientWidth * overhang) - 2
  return Math.max(-max, Math.min(max, val))
}

function clampZoom(val) {
  return Math.max(50, Math.min(200, val))
}

function applyAvatarOffset(x, y, zoom) {
  const avatar = document.getElementById('avatar')
  const img = document.getElementById('avatarImg')
  if (!avatar) return
  avatar.style.setProperty('--ox', x + 'px')
  avatar.style.setProperty('--oy', y + 'px')
  avatar.style.setProperty('--zoom', zoom + '%')
  if (img) {
    img.style.width = zoom + '%'
    img.style.height = zoom + '%'
    img.style.left = (100 - zoom) / 2 + '%'
    img.style.top = (100 - zoom) / 2 + '%'
  }
}

function getInputs() {
  return {
    x: Number(document.getElementById('offsetX')?.value) || 0,
    y: Number(document.getElementById('offsetY')?.value) || 0,
    zoom: clampZoom(Number(document.getElementById('offsetZoom')?.value) || 100)
  }
}

function setInputs(x, y, zoom) {
  const ix = document.getElementById('offsetX')
  const iy = document.getElementById('offsetY')
  const iz = document.getElementById('offsetZoom')
  if (ix) ix.value = Math.round(x)
  if (iy) iy.value = Math.round(y)
  if (iz) iz.value = Math.round(zoom)
}

function avatarDefaults() {
  return isAvatarB64() ? { x: 0, y: 0, zoom: 100 } : { x: 0, y: 6, zoom: 140 }
}

function initAvatarOffset() {
  let offset = avatarDefaults()
  if (!isAvatarB64()) {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null')
      if (saved && typeof saved.x === 'number') offset = { ...offset, ...saved }
    } catch (e) {}
  }
  offset.zoom = clampZoom(offset.zoom)
  const cx = clampOffset(offset.x)
  const cy = clampOffset(offset.y)
  applyAvatarOffset(cx, cy, offset.zoom)
  setInputs(cx, cy, offset.zoom)
}

document.addEventListener('input', (e) => {
  if (
    e.target.id !== 'offsetX' &&
    e.target.id !== 'offsetY' &&
    e.target.id !== 'offsetZoom'
  )
    return
  const { x, y, zoom } = getInputs()
  const cx = clampOffset(x)
  const cy = clampOffset(y)
  applyAvatarOffset(cx, cy, zoom)
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ x: cx, y: cy, zoom }))
  } catch (e) {}
})

function saveAvatarSquare() {
  const avatar = document.getElementById('avatar')
  const img = document.getElementById('avatarImg')
  if (!avatar || !img || !img.naturalWidth) return
  const natW = img.naturalWidth
  const natH = img.naturalHeight
  const cw = avatar.clientWidth || 300
  const { x, y, zoom } = getInputs()
  const cx = clampOffset(x)
  const cy = clampOffset(y)
  const box = cw * (zoom / 100)
  const scaleDisp = Math.min(box / natW, box / natH)
  let L = Math.round(cw / scaleDisp)
  L = Math.max(200, Math.min(4096, L))
  const k = L / cw
  const boxK = box * k
  const s = Math.min(boxK / natW, boxK / natH)
  const dw = natW * s
  const dh = natH * s
  const dx = (L - boxK) / 2 + cx * k + (boxK - dw) / 2
  const dy = (L - boxK) / 2 + cy * k + (boxK - dh) / 2
  const canvas = document.createElement('canvas')
  canvas.width = L
  canvas.height = L
  const ctx = canvas.getContext('2d')
  ctx.drawImage(img, dx, dy, dw, dh)
  canvas.toBlob((blob) => {
    if (!blob) return
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'avatar-square.png'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }, 'image/png')
}

document.addEventListener('click', (e) => {
  const layoutBtn = e.target.closest ? e.target.closest('[data-layout]') : null
  if (layoutBtn) {
    const mode = layoutBtn.dataset.layout
    if (mode !== layoutMode) {
      layoutMode = mode
      try {
        localStorage.setItem(LAYOUT_KEY, mode)
      } catch (err) {}
      renderSheets()
    }
    return
  }
  if (e.target.id === 'printBtn') {
    // 点击打印一定关闭调整面板，避免出现在打印结果里
    setAvatarPanel(false)
    window.print()
    return
  }
  if (e.target.id === 'editBtn') {
    openEditorDrawer()
    return
  }
  if (e.target.id === 'saveAvatar') {
    saveAvatarSquare()
    return
  }
})
// ===== 页边距（分页时生效，改变后防抖重排）=====
let pageMarginTimer = null
document.addEventListener('input', (e) => {
  const map = { pmTop: 'top', pmBottom: 'bottom', pmLeft: 'left', pmRight: 'right' }
  const key = map[e.target.id]
  if (!key) return
  const v = Number(e.target.value)
  if (!Number.isFinite(v) || v < 0) return
  pageMargin = { ...pageMargin, [key]: v }
  try {
    localStorage.setItem(PAGE_MARGIN_KEY, JSON.stringify(pageMargin))
  } catch (err) {}
  applyPageMargin()
  clearTimeout(pageMarginTimer)
  pageMarginTimer = setTimeout(() => renderSheets(), 200)
})

document.addEventListener('click', async (e) => {
  // 点击头像切换调整面板；点击面板内部控件不关闭
  if (e.target.closest('#avatar') && !e.target.closest('.avatar-offset')) {
    setAvatarPanel(!avatarPanelOpen)
    return
  }

  const id = e.target.id
  const editor = document.getElementById('dataEditor')
  const msg = document.getElementById('dataMsg')
  if (!editor) return

  if (id === 'dataDrawerClose' || id === 'dataDrawerMask') {
    closeEditorDrawer()
    return
  }
  if (id === 'dataRestore' || id === 'dataDefault') {
    editor.value = JSON.stringify(resumeData, null, 2)
    if (msg) msg.textContent = '已还原为初始数据，点「应用」生效'
    updateEditorChrome()
    return
  }
  if (id === 'dataSave') {
    const text = editor.value || JSON.stringify(d, null, 2)
    try {
      JSON.parse(text)
    } catch (err) {
      if (msg) msg.textContent = 'JSON 解析失败：' + err.message
      return
    }
    if (!isDev) {
      downloadResumeData(text)
      if (msg) msg.textContent = '已下载 data.json'
      return
    }
    if (msg) msg.textContent = '请选择保存目录...'
    const folder = await pickSaveFolder()
    if (folder && folder.cancelled) {
      if (msg) msg.textContent = '已取消保存'
      return
    }
    if (!folder) {
      downloadResumeData(text)
      if (msg) msg.textContent = '无法选择目录，已下载 data.json'
      return
    }
    if (msg) msg.textContent = '保存中...'
    saveResumeData(text, folder)
      .then((res) => {
        if (res && res.ok) {
          if (msg) msg.textContent = `已保存到 ${res.path || folder + '/data.json'}`
        } else {
          downloadResumeData(text)
          if (msg) msg.textContent = '保存失败，已下载 data.json'
        }
      })
      .catch(() => {
        downloadResumeData(text)
        if (msg) msg.textContent = '保存失败，已下载 data.json'
      })
    return
  }
  if (id === 'dataApply') {
    let parsed
    try {
      parsed = JSON.parse(editor.value)
    } catch (err) {
      if (msg) msg.textContent = 'JSON 解析失败：' + err.message
      return
    }
    const prev = d
    d = parsed
    try {
      renderApp()
      editHistory.push(prev)
      if (msg) msg.textContent = '已应用'
      const ed = document.getElementById('dataEditor')
      if (ed) ed.value = JSON.stringify(d, null, 2)
      updateEditorChrome()
    } catch (err) {
      d = prev
      if (msg) msg.textContent = '渲染失败：' + err.message
    }
    return
  }
  if (id === 'dataUndo') {
    if (editHistory.length) {
      d = editHistory.pop()
      renderApp()
      const ed = document.getElementById('dataEditor')
      if (ed) ed.value = JSON.stringify(d, null, 2)
      updateEditorChrome()
      if (msg) msg.textContent = '已撤销'
    }
    return
  }
})

// ===== Data editor drawer (dev only) =====
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function highlightJSON(text) {
  const escaped = escapeHtml(text)
  return escaped.replace(
    /("(?:\\.|[^"\\])*"\s*:)|("(?:\\.|[^"\\])*")|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(true|false|null)\b/g,
    (match, key, str, num, lit) => {
      if (key) return `<span class="tok-key">${key}</span>`
      if (str) return `<span class="tok-str">${str}</span>`
      if (num) return `<span class="tok-num">${num}</span>`
      if (lit) return `<span class="tok-lit">${lit}</span>`
      return match
    }
  )
}

function updateEditorChrome() {
  const ta = document.getElementById('dataEditor')
  if (!ta) return
  const lines = ta.value.split('\n').length
  const gutter = document.getElementById('editorGutter')
  if (gutter) {
    gutter.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join('\n')
  }
  const code = document.getElementById('editorHighlightCode')
  if (code) code.innerHTML = highlightJSON(ta.value)
  syncEditorScroll()
}

function syncEditorScroll() {
  const ta = document.getElementById('dataEditor')
  const hl = document.getElementById('editorHighlight')
  const gutter = document.getElementById('editorGutter')
  if (!ta) return
  if (hl) hl.style.transform = `translate(-${ta.scrollLeft}px, -${ta.scrollTop}px)`
  if (gutter) gutter.style.transform = `translateY(-${ta.scrollTop}px)`
}

function openEditorDrawer() {
  const drawer = document.getElementById('dataDrawer')
  if (!drawer) return
  drawer.classList.add('open')
  const editor = document.getElementById('dataEditor')
  if (editor) {
    editor.value = JSON.stringify(d, null, 2)
  }
  updateEditorChrome()
}

function closeEditorDrawer() {
  const drawer = document.getElementById('dataDrawer')
  if (drawer) drawer.classList.remove('open')
}

// 保存编辑中的 JSON：开发模式下直接写回 src/data.json，否则降级为下载文件
// 先弹出系统文件管理器让用户选择目录，再保存
async function pickSaveFolder() {
  if (!isDev) return null
  try {
    const res = await fetch('/__pick_folder', { method: 'POST' })
    const data = await res.json().catch(() => null)
    if (res.ok && data && data.ok) return data.path
    if (data && data.cancelled) return { cancelled: true }
  } catch (e) {}
  return null
}

async function saveResumeData(text, dir) {
  if (isDev) {
    try {
      const url = dir ? `/__save_resume?dir=${encodeURIComponent(dir)}` : '/__save_resume'
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: text
      })
      const data = await res.json().catch(() => null)
      if (res.ok && data) return data
    } catch (e) {}
  }
  return { ok: false, direct: false }
}

function downloadResumeData(text) {
  const blob = new Blob([text], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'data.json'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

function setupEditorEvents() {
  const ta = document.getElementById('dataEditor')
  if (!ta) return
  ta.addEventListener('input', updateEditorChrome)
  ta.addEventListener('scroll', syncEditorScroll)
  ta.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      const start = ta.selectionStart
      const end = ta.selectionEnd
      ta.value = ta.value.slice(0, start) + '  ' + ta.value.slice(end)
      ta.selectionStart = ta.selectionEnd = start + 2
      updateEditorChrome()
    }
  })
}

// ===== Layout bootstrap =====
const app = document.querySelector('#app')
app.innerHTML = `<div id="resumeRoot"></div>` +
  (isDev
    ? `
  <div id="dataDrawer" class="data-drawer no-print" aria-hidden="true">
    <div class="data-drawer-mask" id="dataDrawerMask"></div>
    <aside class="data-drawer-panel">
      <div class="data-head">
        <span>简历数据（JSON，可编辑）</span>
        <button type="button" class="data-x" id="dataDrawerClose">×</button>
      </div>
      <div class="editor-wrap">
        <div class="editor-gutter" id="editorGutter"></div>
        <div class="editor-main">
          <pre class="editor-highlight" id="editorHighlight" aria-hidden="true"><code id="editorHighlightCode"></code></pre>
          <textarea id="dataEditor" spellcheck="false"></textarea>
        </div>
      </div>
      <div class="data-foot">
        <span id="dataMsg" class="data-msg"></span>
        <div class="data-actions">
          <button type="button" id="dataRestore" class="data-btn">还原</button>
          <button type="button" id="dataSave" class="data-btn">保存</button>
          <button type="button" id="dataApply" class="data-btn data-btn--primary">应用</button>
          <button type="button" id="dataUndo" class="data-btn">撤销</button>
        </div>
      </div>
    </aside>
  </div>`
    : '')
resumeRoot = document.getElementById('resumeRoot')
if (isDev) {
  setupEditorEvents()
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeEditorDrawer()
  })
}

applyPageMargin()
renderApp()
