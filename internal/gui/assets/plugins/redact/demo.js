// Insights › Masking: enterprise local masking animated walkthrough.
// Preserves the original 1000×470 scaled-stage choreography (typing request,
// flying envelopes, sliding payload sheets, values flying into the local memory
// table, placeholders snapping in, remote model thinking & replying, local
// restoration, and internal ERP submission), replacing the anime mascot video
// with a serious Lynx Local Masking Gateway centerpiece and an enterprise
// finance payee-registration scenario (contact name, phone, email, bank account).

const XQD_END = 24.5;

const xqdIsZH = () => String(typeof locale === "string" ? locale : "").startsWith("zh");

function xqdCopy() {
  return xqdIsZH() ? {
    rowTitle: "本地脱敏工作原理",
    rowSub: "敏感业务与个人数据在离开终端前替换为占位符，响应返回后在本地自动还原，原值仅留存内存、不落盘",
    laneLocal: "企业终端（本地）",
    laneRemote: "外部大模型服务",
    overNet: "网络边界",
    reqTitle: "员工业务指令",
    reqTemplate: "在财务系统登记供应商华晟科技收款账户：负责人 {0}，手机 {1}，邮箱 {2}，账号 {3}。",
    vaultTitle: "本地内存映射表",
    vaultSub: "仅存内存 · 从不落盘",
    vaultEmpty: "尚未写入敏感映射",
    erpUrl: "erp.corp.internal/payees",
    erpBtn: "提交登记",
    erpDone: "已完成财务收款人登记",
    erpDoneSub: "真实数据仅在本地终端写入",
    gwTitle: "Lynx 本地脱敏网关",
    gwSub: "本地拦截 · 内存映射 · 零落盘",
    gwIdle: "就绪 · 本地拦截",
    gwRecv: "接收本地请求",
    gwScan: "扫描识别 4 项敏感信息",
    gwMask: "写入内存表 · 替换为占位符",
    gwSend: "已脱敏 · 允许出网",
    gwWait: "外部云端推理中",
    gwRestore: "查表还原真实数据",
    gwDone: "本地执行完成",
    letterHead: "出网请求载荷",
    letterSide: "Agent → 模型",
    jobLabel: "任务",
    jobText: "登记华晟科技财务收款账户",
    replyHead: "模型返回工具调用",
    replySide: "本地工具执行",
    provTitle: "外部大模型服务",
    provSub: "远程云端，不在企业内网",
    provGot: "收到的脱敏请求",
    provReply: "返回的工具调用",
    provNote: "外部模型全程仅见占位符，未接触真实姓名、手机号、邮箱与银行账号。",
    pauseTip: "暂停演示",
    playTip: "播放演示",
    scrubTip: "演示进度",
    fields: [
      { key: "contact", label: "财务负责人", real: "陈明", code: "{{NAME_m4x9a2}}" },
      { key: "phone", label: "手机号", real: "138-0013-8899", code: "{{PHONE_p8k3v1}}" },
      { key: "email", label: "财务邮箱", real: "finance@huasheng-tech.cn", code: "{{EMAIL_r3tvb2}}" },
      { key: "account", label: "对公账号", real: "6222 0210 0112 8899", code: "{{BANK_k7q2m4}}" },
    ],
    steps: [
      [0, "员工发起指令", "员工输入供应商财务负责人姓名、手机号、财务邮箱与对公银行账号，请求先进入本机 Lynx 网关，尚未离开终端。"],
      [4.2, "扫描敏感信息", "Lynx 网关在本地逐项扫描请求，识别出个人隐私（姓名、手机号）与财务敏感字段（邮箱、银行账号）。"],
      [6.4, "提取至内存表", "4 项真实敏感值被提取并写入本机内存映射表，全程仅存内存、从不落盘。"],
      [9.4, "替换为占位符", "原位置自动填入稳定的编码占位符，同一敏感值始终对应同一编码，不影响模型理解上下文。"],
      [11.6, "脱敏后发送云端", "脱敏后的请求穿过网络边界发往外部大模型，云端只收到占位符，无法看到任何真实敏感数据。"],
      [14.0, "模型生成工具调用", "外部模型理解业务意图并返回 erp.register_payee 工具调用，所有参数仍保持占位符形态。"],
      [17.4, "本地查表还原", "响应回到终端后，Lynx 网关对照内存映射表，将 4 个占位符准确还原为原始财务与个人信息。"],
      [21.0, "写入内部财务系统", "本地 Agent 使用真实信息在企业内网 ERP 完成收款人登记，敏感数据自始至终未离开终端。"],
    ],
  } : {
    rowTitle: "How local masking works",
    rowSub: "Sensitive business and personal data becomes placeholders before leaving your device and is restored locally in memory",
    laneLocal: "Corporate Endpoint",
    laneRemote: "External Model",
    overNet: "Network boundary",
    reqTitle: "Employee Request",
    reqTemplate: "Register payee for Huasheng Tech in ERP: lead {0}, phone {1}, email {2}, bank {3}.",
    vaultTitle: "In-Memory Mapping",
    vaultSub: "Memory only · Never on disk",
    vaultEmpty: "No sensitive mappings yet",
    erpUrl: "erp.corp.internal/payees",
    erpBtn: "Submit payee",
    erpDone: "Payee registered in ERP",
    erpDoneSub: "Applied locally on your device",
    gwTitle: "Lynx Masking Gateway",
    gwSub: "Local intercept · In-memory map",
    gwIdle: "Ready · Local proxy",
    gwRecv: "Receiving local request",
    gwScan: "Detected 4 sensitive fields",
    gwMask: "Stored in memory · Masked",
    gwSend: "Masked · Outbound allowed",
    gwWait: "Remote model inference",
    gwRestore: "Restoring real values locally",
    gwDone: "Completed locally",
    letterHead: "Outbound Request",
    letterSide: "Agent → Model",
    jobLabel: "Task",
    jobText: "Register Huasheng Tech payee",
    replyHead: "Model Tool Call",
    replySide: "Local execution",
    provTitle: "Model Service",
    provSub: "Remote cloud, outside intranet",
    provGot: "Masked request received",
    provReply: "Tool call returned",
    provNote: "The external model saw only placeholders — never the real name, phone, email, or bank account.",
    pauseTip: "Pause walkthrough",
    playTip: "Play walkthrough",
    scrubTip: "Walkthrough progress",
    fields: [
      { key: "contact", label: "Finance lead", real: "Chen Ming", code: "{{NAME_m4x9a2}}" },
      { key: "phone", label: "Mobile", real: "138-0013-8899", code: "{{PHONE_p8k3v1}}" },
      { key: "email", label: "Finance email", real: "finance@huasheng-tech.cn", code: "{{EMAIL_r3tvb2}}" },
      { key: "account", label: "Bank account", real: "6222 0210 0112 8899", code: "{{BANK_k7q2m4}}" },
    ],
    steps: [
      [0, "Employee request", "The employee submits a vendor finance contact's name, phone, email, and bank account. The request goes to Lynx Gateway first."],
      [4.2, "Detect sensitive fields", "Lynx scans the prompt locally and identifies all four personal and financial fields before any network call."],
      [6.4, "Store in memory", "The four real values are extracted into an in-memory mapping table on this device and never written to disk."],
      [9.4, "Insert placeholders", "Consistent placeholder tokens replace each value so the external model keeps full context."],
      [11.6, "Send masked request", "Only the redacted payload crosses the network boundary. The external provider receives placeholders only."],
      [14.0, "Model returns tool call", "The model plans the erp.register_payee tool call using those same placeholder tokens."],
      [17.4, "Restore locally", "When the reply returns, Lynx looks up the in-memory table and swaps all four placeholders back to real values."],
      [21.0, "Write to internal ERP", "The local tool submits the real payee details to internal ERP. Sensitive data never left the endpoint."],
    ],
  };
}

let xqd = null;

function xqdSyncRow() {
  const c = xqdCopy();
  const title = $("#mdTitle"), sub = $("#mdSub");
  if (title && title.textContent !== c.rowTitle) title.textContent = c.rowTitle;
  if (sub && sub.textContent !== c.rowSub) sub.textContent = c.rowSub;
}

document.addEventListener("click", (e) => {
  if (e.target.closest?.("#mdRow")) maskDemoToggle();
});

function maskDemoToggle() {
  const row = $("#mdRow"), body = $("#mdBody");
  if (!row || !body) return;
  xqdSyncRow();
  const open = row.getAttribute("aria-expanded") !== "true";
  row.setAttribute("aria-expanded", String(open));
  body.hidden = !open;
  if (open && !xqd?.root.isConnected) xqd = maskDemoBuild(body);
  xqd?.wake();
}

const xqdIcon = {
  you: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  book: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 2.5 20 5.5v6c0 4.6-3.3 8.4-8 10-4.7-1.6-8-5.4-8-10v-6Z"/><path d="m8.8 12.2 2.2 2.2 4.5-4.6" stroke-linecap="round"/></svg>',
  lock: '<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  check: (n) => `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  server: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="7" rx="2"/><rect x="4" y="13" width="16" height="7" rx="2"/><path d="M8 7.5h.01M8 16.5h.01"/></svg>',
  env: (seal) => `<svg class="xq-env xq-mv" viewBox="-2 -1 82 58" aria-hidden="true"><rect x="1.5" y="4" width="76" height="50" rx="6" fill="var(--xq-env-shadow)"/><rect x="1" y="1" width="76" height="50" rx="5" fill="var(--xq-paper)" stroke="var(--faint)" stroke-width="1.2"/><path d="M2 3l37 26L76 3" fill="none" stroke="var(--faint)" stroke-width="1.2"/><circle cx="39" cy="28" r="8" fill="${seal}"/><circle cx="39" cy="28" r="4.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.3"/></svg>`,
  pause: '<svg width="12" height="12" viewBox="0 0 12 12"><rect x="2" y="1.5" width="2.6" height="9" rx="1" fill="currentColor"/><rect x="7.4" y="1.5" width="2.6" height="9" rx="1" fill="currentColor"/></svg>',
  play: '<svg width="12" height="12" viewBox="0 0 12 12"><path d="M3 1.8v8.4a.6.6 0 0 0 .9.5l7-4.2a.6.6 0 0 0 0-1L3.9 1.3a.6.6 0 0 0-.9.5z" fill="currentColor"/></svg>',
};

function maskDemoStage(c) {
  const stage = el("div", "xq-stage");
  const at = (node, k) => { node.dataset.k = k; return node; };
  const box = (k, icon, title, sub) => {
    const b = at(el("div", "xq-box"), k), h = el("div", "xq-bh"), ic = el("div", "xq-ic" + (icon === "book" ? " xq-acc" : ""));
    ic.innerHTML = xqdIcon[icon];
    const words = el("div");
    words.append(el("span", "xq-h", title));
    if (sub) words.append(el("span", "xq-sub", sub));
    h.append(ic, words);
    b.append(h);
    return b;
  };
  const lane = (x, far, text) => {
    const l = el("div", "xq-lane");
    l.style.left = x + "px";
    l.append(el("span", "xq-dot" + (far ? " far" : "")), el("span", "", text));
    return l;
  };
  const divider = el("div", "xq-divider");
  divider.append(el("span", "", c.overNet));

  const req = box("req", "you", c.reqTitle);
  req.append(at(el("div", "xq-msg"), "reqmsg"));

  const ledger = box("ledger", "book", c.vaultTitle, c.vaultSub);
  ledger.append(at(el("span", "xq-lempty", c.vaultEmpty), "lempty"));
  const entries = el("div", "xq-llist");
  c.fields.forEach((f, i) => {
    const r = at(el("div", "xq-lrow xq-mv"), "row" + i);
    r.append(el("span", "xq-lc xq-pillc", f.code), el("span", "xq-lv", f.real));
    entries.append(r);
  });
  ledger.append(entries);

  const browser = at(el("div", "xq-box"), "browser"), bar = el("div", "xq-bbar");
  bar.innerHTML = `<i></i><i></i><i></i><div class="xq-url">${xqdIcon.lock}${c.erpUrl}</div>`;
  const form = el("div", "xq-bform"), fu = at(el("div", "xq-field"), "fu"), fp = at(el("div", "xq-field"), "fp"), btn = el("div", "xq-bbtn", c.erpBtn);
  form.append(fu, fp, btn);
  const ok = at(el("div", "xq-bok xq-mv"), "bok"), chk = el("div", "xq-chk");
  chk.innerHTML = xqdIcon.check(16);
  ok.append(chk, el("span", "", c.erpDone), el("span", "xq-sub", c.erpDoneSub));
  browser.append(bar, form, ok);

  // Center Lynx Local Masking Gateway centerpiece (replaces anime mascot video)
  const gw = at(el("div", "xq-gw"), "gw");
  const ring = el("div", "xq-gw-ring");
  ring.innerHTML = xqdIcon.shield;
  const gwBadge = at(el("span", "xq-gw-badge", c.gwIdle), "gwbadge");
  gw.append(ring, el("div", "xq-gw-title", c.gwTitle), el("div", "xq-gw-sub", c.gwSub), gwBadge);

  const slot = (k, real, code, hole, isOk) => {
    const s = at(el("span", "xq-slot"), k);
    if (hole) s.append(el("span", "xq-hole"));
    s.append(el("span", "xq-real xq-mv" + (isOk ? " ok" : ""), real), el("span", "xq-code xq-mv", code));
    return s;
  };
  const line = (label, ...rest) => {
    const l = el("div", "xq-ln");
    if (label) l.append(el("span", "xq-k", label));
    l.append(...rest);
    return l;
  };
  const paper = (k, head, side) => {
    const p = at(el("div", "xq-paper xq-mv"), k), ph = el("div", "xq-ph");
    ph.append(el("span", "", head), el("span", "", side));
    p.append(ph);
    return p;
  };

  const letter = paper("letter", c.letterHead, c.letterSide);
  letter.append(line(c.jobLabel, el("span", "", c.jobText)));
  c.fields.forEach((f, i) => {
    letter.append(line(f.label, slot("s" + i, f.real, f.code, true, false)));
  });

  const reply = paper("reply", c.replyHead, c.replySide);
  const fn = el("div", "xq-ln");
  fn.append(el("span", "xq-fn", "erp.register_payee"), el("span", "xq-arg", "erp.corp.internal"));
  reply.append(fn);
  c.fields.forEach((f, i) => {
    reply.append(line("", el("span", "xq-k", f.key), slot("r" + i, f.real, f.code, false, true)));
  });

  const prov = box("prov", "server", c.provTitle, c.provSub);
  const pin = at(el("div", "xq-psec xq-mv"), "pin");
  pin.append(el("span", "xq-cap", c.provGot));
  c.fields.forEach((f) => {
    const pl = el("div", "xq-pline");
    pl.append(el("span", "", f.label), el("span", "xq-pillc", f.code));
    pin.append(pl);
  });

  const pout = at(el("div", "xq-psec xq-mv"), "pout"), think = at(el("div", "xq-think"), "think");
  think.append(el("i", "xq-mv"), el("i", "xq-mv"), el("i", "xq-mv"));
  const pcode = at(el("div", "xq-pcode xq-mv"), "pcode");
  pcode.append(el("div", "", "erp.register_payee("));
  c.fields.forEach((f) => {
    const ind = el("div", "xq-ind");
    ind.append(f.key + ":", el("span", "xq-pillc", f.code));
    pcode.append(ind);
  });
  pcode.append(el("div", "", ")"));
  pout.append(el("span", "xq-cap", c.provReply), think, pcode);

  const pnote = at(el("div", "xq-pnote xq-mv"), "pnote");
  pnote.innerHTML = xqdIcon.check(12);
  pnote.append(el("span", "", c.provNote));
  prov.append(pin, pout, pnote);

  stage.append(lane(18, false, c.laneLocal), lane(780, true, c.laneRemote), divider, req, ledger, browser, gw, letter, reply, prov);
  stage.insertAdjacentHTML("beforeend", xqdIcon.env("#3c63d8") + xqdIcon.env("#d6a03c"));
  const [envA, envB] = stage.querySelectorAll(".xq-env");
  at(envA, "envA"); at(envB, "envB");
  const fly = (k, cls, text) => {
    const f = at(el("span", "xq-flyer xq-mv"), k);
    f.append(el("span", "xq-code " + cls, text));
    return f;
  };
  c.fields.forEach((f, i) => stage.append(fly("f" + i, "torn", f.real)));
  c.fields.forEach((f, i) => stage.append(fly("g" + i, "back", f.real)));
  for (let i = 0; i < 6; i++) stage.append(at(el("i", "xq-trail xq-mv"), "t" + i));
  return stage;
}

function maskDemoBuild(body) {
  const c = xqdCopy();
  const root = el("div", "xqd"), vp = el("div", "xq-vp"), stage = maskDemoStage(c);
  vp.append(stage);
  const foot = el("div", "xq-foot"), capT = el("div", "xq-cap-t"), capB = el("div", "xq-cap-b");
  foot.append(capT, capB);
  const ctrl = el("div", "xq-ctrl"), play = el("button", "xq-play"), scrub = el("input", "xq-scrub");
  play.type = "button";
  scrub.type = "range"; scrub.min = "0"; scrub.max = "1000"; scrub.value = "0";
  ctrl.append(play, scrub);
  const steps = el("div", "xq-steps");
  root.append(vp, foot, ctrl, steps);
  body.replaceChildren(root);

  const q = (k) => stage.querySelector(`[data-k="${k}"]`);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const eo = (k) => 1 - Math.pow(1 - k, 3);
  const eio = (k) => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const f2 = (v) => Math.round(v * 100) / 100;
  const css = (el0, prop, v) => { const m = el0._c || (el0._c = {}); if (m[prop] === v) return; m[prop] = v; el0.style[prop] = v; };
  const cls = (el0, name, on) => { const m = el0._c || (el0._c = {}), k = "c:" + name; if (m[k] === on) return; m[k] = on; el0.classList.toggle(name, on); };
  const op = (el0, v) => css(el0, "opacity", String(f2(v)));

  const GW_L = [445, 118, 12], GW_C = [510, 128, 0], GW_R = [575, 118, -12];
  const ENV = .78, REQ = [134, 92], PROV = [880, 115], PROV_OUT = [865, 290], BROWSER = [134, 398], LC = [510, 306];

  const N = c.fields.length;
  const slots = {};
  for (let i = 0; i < N; i++) {
    for (const prefix of ["s", "r"]) {
      const k = prefix + i, s = q(k);
      slots[k] = { el: s, real: s.querySelector(".xq-real"), code: s.querySelector(".xq-code"), hole: s.querySelector(".xq-hole") };
    }
  }
  const fFly = Array.from({ length: N }, (_, i) => q("f" + i));
  const gFly = Array.from({ length: N }, (_, i) => q("g" + i));
  const rows = Array.from({ length: N }, (_, i) => q("row" + i));
  const rowCodes = rows.map((r) => r.querySelector(".xq-lc"));
  const trails = [0, 1, 2, 3, 4, 5].map((i) => q("t" + i));
  const thinkDots = [...q("think").children];
  const e = {};
  for (const k of ["envA", "envB", "gw", "gwbadge", "letter", "reply", "reqmsg", "lempty", "pin", "pout", "think", "pcode", "pnote", "fu", "fp", "bok"]) e[k] = q(k);

  const at = (n0) => {
    let x = 0, y = 0, n = n0;
    while (n && n !== stage) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x, y, w: n0.offsetWidth, h: n0.offsetHeight };
  };
  const LV = [];
  const measure = () => {
    for (const s of Object.values(slots)) {
      s.rw = s.real.offsetWidth; s.cw = s.code.offsetWidth;
      const b = at(s.el); s.x = b.x; s.y = b.y + b.h / 2;
      if (s.el._c) delete s.el._c.width;
    }
    [...fFly, ...gFly].forEach((f) => { f._w = f.offsetWidth; f._h = f.offsetHeight; if (f._c) delete f._c.transform; });
    rows.forEach((r, i) => {
      const b = at(r.querySelector(".xq-lv"));
      LV[i] = [b.x + Math.min(b.w, 120) / 2, b.y + b.h / 2];
    });
  };

  const bez = (p0, p1, lift, k) => {
    const m = [(p0[0] + p1[0]) / 2, Math.min(p0[1], p1[1]) - lift], u = 1 - k;
    return [u * u * p0[0] + 2 * u * k * m[0] + k * k * p1[0], u * u * p0[1] + 2 * u * k * m[1] + k * k * p1[1]];
  };
  const place = (n, x, y, rot, sc, o) => { css(n, "transform", `translate(${f2(x)}px,${f2(y)}px) rotate(${f2(rot)}deg) scale(${f2(sc)})`); op(n, o); };
  const placeC = (n, x, y, o) => { css(n, "transform", `translate(${f2(x - n._w / 2)}px,${f2(y - n._h / 2)}px)`); op(n, o); };
  const drawTrail = (path, colour) => trails.forEach((d, i) => {
    const kk = path ? path[3] - (i + 1) * .045 : 0;
    if (!path || kk <= 0 || path[3] >= 1) return op(d, 0);
    const [x, y] = bez(path[0], path[1], path[2], kk);
    css(d, "transform", `translate(${f2(x)}px,${f2(y)}px)`);
    css(d, "background", colour);
    op(d, (1 - i / 6) * .45);
  });
  const onDesk = (n, from, k, o) => place(n, lerp(from[0] - LC[0], 0, k), lerp(from[1] - LC[1], 0, k), lerp(from[2], 0, k), lerp(.22, 1, k), o);
  const slotW = (s, w) => css(s.el, "width", Math.round(w) + "px");

  const fullReq = c.reqTemplate
    .replace("{0}", c.fields[0].real)
    .replace("{1}", c.fields[1].real)
    .replace("{2}", c.fields[2].real)
    .replace("{3}", c.fields[3].real);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const boldRe = new RegExp(c.fields.map((f) => esc(f.real)).join("|"), "g");
  let lastN = -1, lastSi = -1, lastBadge = "";

  const typed = (n) => {
    const shown = fullReq.slice(0, n);
    const frag = document.createDocumentFragment();
    let i = 0;
    for (const m of shown.matchAll(boldRe)) {
      frag.append(shown.slice(i, m.index), el("b", "", m[0]));
      i = m.index + m[0].length;
    }
    frag.append(shown.slice(i));
    return frag;
  };

  const stepBtns = c.steps.map(([at0, title]) => {
    const b = el("button", "", title);
    b.type = "button";
    b.onclick = () => { seek(at0 + .01); render(T); sync(); };
    steps.append(b);
    return b;
  });

  function render(t0) {
    const len = fullReq.length;
    const n = Math.round(seg(t0, .15, 1.45) * len) * 2 + (t0 < 1.75 ? 1 : 0);
    if (n !== lastN) {
      lastN = n;
      e.reqmsg.replaceChildren(typed(n >> 1));
      if (n & 1) e.reqmsg.append(el("span", "xq-caret"));
    }

    // Center Lynx Gateway visual state
    let gwCls = "", gwTxt = c.gwIdle;
    if (t0 >= 1.6 && t0 < 4.2) { gwTxt = c.gwRecv; }
    else if (t0 >= 4.2 && t0 < 6.4) { gwCls = "scan"; gwTxt = c.gwScan; }
    else if (t0 >= 6.4 && t0 < 11.6) { gwCls = "mask"; gwTxt = c.gwMask; }
    else if (t0 >= 11.6 && t0 < 14.0) { gwCls = "mask"; gwTxt = c.gwSend; }
    else if (t0 >= 14.0 && t0 < 17.4) { gwTxt = c.gwWait; }
    else if (t0 >= 17.4 && t0 < 21.0) { gwCls = "ok"; gwTxt = c.gwRestore; }
    else if (t0 >= 21.0) { gwCls = "ok"; gwTxt = c.gwDone; }
    cls(e.gw, "scan", gwCls === "scan");
    cls(e.gw, "mask", gwCls === "mask");
    cls(e.gw, "ok", gwCls === "ok");
    if (gwTxt !== lastBadge) { lastBadge = gwTxt; e.gwbadge.textContent = gwTxt; }

    // Envelopes flying between local, Lynx Gateway, and external model
    let path = null, colour = "#3c63d8";
    if (t0 >= 1.55 && t0 < 2.95) {
      const k = eio(seg(t0, 1.65, 2.95)), [x, y] = bez(REQ, GW_L, 55, k);
      place(e.envA, x, y, lerp(-6, GW_L[2], k), lerp(.5, ENV, eo(seg(t0, 1.55, 1.85))), seg(t0, 1.55, 1.7));
      path = [REQ, GW_L, 55, k];
    } else if (t0 >= 2.95 && t0 < 4.1) {
      const k = eio(seg(t0, 3.0, 3.6));
      place(e.envA, lerp(GW_L[0], GW_C[0], k), lerp(GW_L[1], GW_C[1], k), lerp(GW_L[2], 0, k), ENV * (1 - .25 * seg(t0, 3.8, 4.1)), 1 - seg(t0, 3.85, 4.1));
    } else if (t0 >= 11.6 && t0 < 12.15) {
      place(e.envA, GW_R[0], GW_R[1], GW_R[2], ENV, seg(t0, 11.6, 11.8));
    } else if (t0 >= 12.15 && t0 < 13.55) {
      const k = eio(seg(t0, 12.15, 13.3)), [x, y] = bez(GW_R, PROV, 48, k);
      place(e.envA, x, y, lerp(GW_R[2], 0, k), ENV * (1 - .4 * seg(t0, 13.3, 13.55)), 1 - seg(t0, 13.3, 13.55));
      path = [GW_R, PROV, 48, k];
    } else op(e.envA, 0);

    if (t0 >= 15.8 && t0 < 17.05) {
      const k = eio(seg(t0, 15.9, 17.05)), [x, y] = bez(PROV_OUT, GW_R, 45, k);
      place(e.envB, x, y, lerp(0, GW_R[2], k), lerp(.5, ENV, eo(seg(t0, 15.8, 16.1))), seg(t0, 15.8, 15.95));
      path = [PROV_OUT, GW_R, 45, k]; colour = "#d6a03c";
    } else if (t0 >= 17.05 && t0 < 17.65) {
      place(e.envB, GW_R[0], GW_R[1], GW_R[2], ENV * (1 - .25 * seg(t0, 17.35, 17.65)), 1 - seg(t0, 17.4, 17.65));
    } else op(e.envB, 0);
    drawTrail(path, colour);

    // Outbound request sheet slides onto desk
    let lvis = false;
    if (t0 >= 3.85 && t0 < 11.25) { lvis = true; onDesk(e.letter, GW_C, eo(seg(t0, 3.85, 4.55)), seg(t0, 3.85, 4.05)); }
    else if (t0 >= 11.25 && t0 < 11.8) { lvis = true; onDesk(e.letter, GW_R, 1 - eio(seg(t0, 11.25, 11.7)), 1 - seg(t0, 11.6, 11.8)); }
    css(e.letter, "visibility", lvis ? "visible" : "hidden");

    // Detect → tear into memory table → stick placeholders (4 fields)
    const READ = [4.6, 5.05, 5.5, 5.95];
    const TEAR = [6.5, 7.1, 7.7, 8.3];
    const STICK = [9.5, 9.9, 10.3, 10.7];
    for (let i = 0; i < N; i++) {
      const s = slots["s" + i], torn = seg(t0, TEAR[i], TEAR[i] + .22), stuck = eo(seg(t0, STICK[i], STICK[i] + .3));
      cls(s.real, "hl", t0 >= READ[i]);
      op(s.real, 1 - torn);
      css(s.real, "transform", `translateY(${f2(-5 * torn)}px)`);
      op(s.hole, torn * (1 - stuck));
      op(s.code, stuck);
      css(s.code, "transform", `scale(${f2(lerp(1.2, 1, stuck))})`);
      slotW(s, lerp(s.rw, s.cw, eio(seg(t0, STICK[i], STICK[i] + .3))));
      const fk = seg(t0, TEAR[i] + .04, TEAR[i] + .78);
      if (fk > 0 && fk < 1 && lvis) {
        const [x, y] = bez([s.x + s.rw / 2, s.y], LV[i], 45, eio(fk));
        placeC(fFly[i], x, y, seg(fk, 0, .1) * (1 - seg(fk, .9, 1)));
      } else op(fFly[i], 0);
      op(rows[i], seg(t0, TEAR[i] + .72, TEAR[i] + .88));
      op(rowCodes[i], seg(t0, STICK[i], STICK[i] + .28));
    }
    op(e.lempty, 1 - seg(t0, TEAR[0] + .55, TEAR[0] + .75));

    // Remote model receives masked payload, thinks, replies with placeholders
    op(e.pin, seg(t0, 13.35, 13.75));
    op(e.pout, seg(t0, 14.05, 14.4));
    css(e.think, "display", t0 < 14.95 ? "flex" : "none");
    if (t0 < 14.95 && t0 > 14.0) thinkDots.forEach((d, i) => op(d, .35 + .65 * Math.max(0, Math.sin(t0 * 7 - i * .9))));
    op(e.pcode, seg(t0, 14.95, 15.45));
    op(e.pnote, seg(t0, 15.65, 16.05));

    // Inbound tool call slides onto desk, values fly back from memory table, then into ERP
    let rvis = false;
    if (t0 >= 17.35 && t0 < 20.85) { rvis = true; onDesk(e.reply, GW_R, eo(seg(t0, 17.35, 18.0)), seg(t0, 17.35, 17.55)); }
    else if (t0 >= 20.85 && t0 < 21.65) {
      rvis = true; const k = eio(seg(t0, 20.85, 21.6));
      place(e.reply, lerp(0, BROWSER[0] - LC[0], k), lerp(0, BROWSER[1] - LC[1], k), 0, lerp(1, .28, k), 1 - seg(t0, 21.4, 21.65));
    }
    css(e.reply, "visibility", rvis ? "visible" : "hidden");

    const RESTORE = [18.15, 18.65, 19.15, 19.65];
    for (let i = 0; i < N; i++) {
      const s = slots["r" + i], back = eo(seg(t0, RESTORE[i] + .48, RESTORE[i] + .75));
      op(s.code, 1 - back);
      css(s.code, "transform", `translateY(${f2(-5 * back)}px)`);
      op(s.real, back);
      slotW(s, lerp(s.cw, s.rw, back));
      cls(rows[i], "hot", t0 >= RESTORE[i] - .2 && t0 < RESTORE[i] + .9);
      const gk = seg(t0, RESTORE[i], RESTORE[i] + .58);
      if (gk > 0 && gk < 1 && rvis) {
        const [x, y] = bez(LV[i], [s.x + s.rw / 2, s.y], 38, eio(gk));
        placeC(gFly[i], x, y, seg(gk, 0, .1) * (1 - seg(gk, .85, 1)));
      } else op(gFly[i], 0);
    }

    // Local ERP fills in contact + bank account and completes
    const line1 = `${c.fields[0].real} · ${c.fields[1].real}`;
    const line2 = c.fields[3].real;
    const tu = line1.slice(0, Math.round(seg(t0, 21.75, 22.35) * line1.length));
    const tp = line2.slice(0, Math.round(seg(t0, 22.35, 22.95) * line2.length));
    if (e.fu._t !== tu) e.fu.textContent = e.fu._t = tu;
    if (e.fp._t !== tp) e.fp.textContent = e.fp._t = tp;
    cls(e.fu, "on", t0 >= 21.75 && t0 < 22.35);
    cls(e.fp, "on", t0 >= 22.35 && t0 < 22.95);
    const ok = eo(seg(t0, 23.25, 23.65));
    op(e.bok, ok);
    css(e.bok, "transform", `scale(${f2(lerp(.97, 1, ok))})`);

    let si = 0;
    c.steps.forEach(([s], i) => { if (t0 >= s) si = i; });
    if (si !== lastSi) {
      lastSi = si;
      const num = el("span", "n", `${si + 1}/${c.steps.length}`);
      capT.replaceChildren(num, c.steps[si][1]);
      capB.textContent = c.steps[si][2];
      stepBtns.forEach((b, i) => { b.classList.toggle("on", i === si); b.classList.toggle("done", i < si); });
    }
  }

  let T = 0, playing = !calm(), open = false, seen = false, raf = 0, last = 0, lastScrub = -1;
  const seek = (t0) => { T = clamp(t0, 0, XQD_END); };
  const sync = () => { const v = Math.round(T / XQD_END * 200) * 5; if (v !== lastScrub) { lastScrub = v; scrub.value = v; } };
  const live = () => open && seen && !document.hidden && root.isConnected && !$("#maskDemo")?.hidden;
  const setPlaying = (p) => {
    playing = p;
    play.innerHTML = p ? xqdIcon.pause : xqdIcon.play;
    play.title = p ? c.pauseTip : c.playTip;
    play.setAttribute("aria-label", play.title);
    scrub.setAttribute("aria-label", c.scrubTip);
    if (p && T >= XQD_END - .05) seek(0);
    wake();
  };
  play.onclick = () => setPlaying(!playing);
  scrub.oninput = () => { setPlaying(false); seek(scrub.value / 1000 * XQD_END); render(T); };

  function frame(now) {
    raf = 0;
    if (!live() || !playing) return;
    T += Math.min(.05, (now - (last || now)) / 1000);
    last = now;
    if (T >= XQD_END) { T = XQD_END; render(T); sync(); return setPlaying(false); }
    render(T); sync();
    raf = requestAnimationFrame(frame);
  }
  function wake() {
    open = $("#mdRow")?.getAttribute("aria-expanded") === "true";
    if (live() && playing) {
      if (!raf) { last = 0; raf = requestAnimationFrame(frame); }
    } else if (raf) {
      cancelAnimationFrame(raf); raf = 0;
    }
  }
  new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; wake(); }).observe(vp);
  document.addEventListener("visibilitychange", wake);
  new ResizeObserver(() => { stage.style.transform = `scale(${vp.clientWidth / 1000})`; }).observe(vp);

  measure();
  document.fonts?.ready.then(() => { measure(); render(T); });
  if (!playing) seek(XQD_END);
  render(T); sync();
  setPlaying(playing);
  return { wake, root };
}

// Keep header row synced with language changes (only attributes: ["lang"], never childList!)
new MutationObserver(() => {
  xqdSyncRow();
  if ($("#mdRow")?.getAttribute("aria-expanded") === "true" && $("#mdBody")) {
    xqd = maskDemoBuild($("#mdBody"));
    xqd.wake();
  }
}).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", xqdSyncRow, { once: true });
else xqdSyncRow();
