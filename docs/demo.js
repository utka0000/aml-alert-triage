const data = window.TRIAGE;
const KEY = "aml-triage-decisions";
const PATTERNS = {
  collection: "Collection from many accounts", distribution: "Distribution to many accounts",
  pass_through: "Money passing through", loop: "Money returning in a loop",
  split_and_merge: "Split and merged through middlemen", unclear: "No clear pattern",
  ordinary_activity: "Looks ordinary"
};
const RECOMMEND = { escalate: "Escalate", ask_for_information: "Ask for information", close: "Close" };
const DECISIONS = { approved: "Approved", edited: "Approved with edits", rejected: "Rejected" };

let log = [];
try { log = JSON.parse(localStorage.getItem(KEY)) || []; } catch { log = []; }
// Entries from an earlier set of cases would not match these alerts.
const accounts = Object.fromEntries(data.cases.map(c => [c.evidence.alert_id, c.evidence.account]));
log = log.filter(e => accounts[e.alert_id] === e.account);

const byId = id => document.getElementById(id);
const latest = id => log.filter(e => e.alert_id === id).at(-1);
const short = a => a.split("-")[1].slice(-5);
const money = n => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "class") node.className = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  node.append(...children.filter(c => c !== null));
  return node;
}

function svg(tag, props, text) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(props)) node.setAttribute(k, v);
  if (text) node.textContent = text;
  return node;
}

function network(ev) {
  const W = 560, H = 380, cx = W / 2, cy = H / 2;
  const others = [...new Set(ev.links.flatMap(l => [l.from, l.to]))].filter(a => a !== ev.account);
  const at = { [ev.account]: [cx, cy] };
  others.forEach((a, i) => {
    const t = (2 * Math.PI * i) / others.length - Math.PI / 2;
    at[a] = [cx + 210 * Math.cos(t), cy + 145 * Math.sin(t)];
  });
  const root = svg("svg", { viewBox: `0 0 ${W} ${H}`, role: "img",
    "aria-label": `Payments between account ${ev.account} and ${others.length} other accounts` });
  const defs = svg("defs", {});
  const marker = svg("marker", { id: "arrow", viewBox: "0 0 8 8", refX: 8, refY: 4,
    markerWidth: 8, markerHeight: 8, markerUnits: "userSpaceOnUse", orient: "auto" });
  marker.append(svg("path", { d: "M0 0L8 4L0 8z", fill: "#7fa6c9" }));
  defs.append(marker);
  root.append(defs);
  const most = Math.max(...ev.links.map(l => l.usd));
  for (const l of ev.links) {
    const [x1, y1] = at[l.from], [x2, y2] = at[l.to];
    const len = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / len, uy = (y2 - y1) / len;
    // Offset sideways so payments in both directions stay visible.
    const ox = -uy * 4, oy = ux * 4, r1 = l.from === ev.account ? 17 : 10, r2 = l.to === ev.account ? 18 : 11;
    const line = svg("line", { x1: x1 + ux * r1 + ox, y1: y1 + uy * r1 + oy, x2: x2 - ux * r2 + ox,
      y2: y2 - uy * r2 + oy, "stroke-width": 1 + 3.5 * Math.sqrt(l.usd / most), "marker-end": "url(#arrow)",
      "data-from": l.from, "data-to": l.to });
    line.append(svg("title", {}, `${l.from} to ${l.to}: ${l.count} payment(s), ${money(l.usd)} US dollars`));
    root.append(line);
  }
  for (const [a, [x, y]] of Object.entries(at)) {
    const subject = a === ev.account;
    const c = svg("circle", { cx: x, cy: y, r: subject ? 15 : 8, class: subject ? "subject" : "" });
    c.append(svg("title", {}, a));
    root.append(c);
    if (subject || others.length <= 16) {
      root.append(svg("text", { x, y: subject ? y + 30 : y + (y < cy ? -14 : 22), "text-anchor": "middle" }, "…" + short(a)));
    }
  }
  return root;
}

function highlight(ids, ev) {
  const cited = ev.transactions.filter(t => ids.includes(t.id));
  document.querySelectorAll("tr[data-id]").forEach(r => r.classList.toggle("hot", ids.includes(r.dataset.id)));
  document.querySelectorAll("svg line[data-from]").forEach(l =>
    l.classList.toggle("hot", cited.some(t => t.from === l.dataset.from && t.to === l.dataset.to)));
}

function noteText(note) {
  return [note.headline, ...note.statements.map(s => `- ${s.text} [${s.transaction_ids.join(", ")}]`),
    `Recommendation: ${RECOMMEND[note.recommendation]}. ${note.reason_for_recommendation}`].join("\n");
}

function show(index) {
  const c = data.cases[index], ev = c.evidence, note = c.note, done = latest(ev.alert_id);
  const area = el("textarea", { "aria-label": "Case note" });
  const original = noteText(note);
  area.value = done?.final_note || original;
  const decide = decision => {
    const edited = area.value.trim() !== original;
    log.push({ alert_id: ev.alert_id, account: ev.account,
      decision: decision === "approved" && edited ? "edited" : decision,
      decided_at: new Date().toISOString(), drafted_by: note.drafted_by,
      statements_flagged: c.checks.filter(p => p.length).length,
      draft_note: original, final_note: area.value.trim() });
    try { localStorage.setItem(KEY, JSON.stringify(log)); } catch { /* private browsing: keep in memory */ }
    show(index);
  };
  const statements = el("ul", { class: "statements" }, ...note.statements.map((s, i) => {
    const li = el("li", { class: "statement" + (c.checks[i].length ? " bad" : "") }, s.text,
      ...s.transaction_ids.map(id => el("button", { class: "cite", type: "button", onclick: () => {
        highlight([id], ev);
        document.querySelector(`tr[data-id="${CSS.escape(id)}"]`)?.scrollIntoView({ block: "nearest" });
      } }, id)),
      c.checks[i].length ? el("span", { class: "problem" }, "Check failed: " + c.checks[i].join("; ")) : null);
    li.addEventListener("mouseenter", () => highlight(s.transaction_ids, ev));
    return li;
  }));
  const rows = ev.transactions.map(t => el("tr", { "data-id": t.id }, el("td", {}, t.id), el("td", {}, t.time),
    el("td", {}, t.from), el("td", {}, t.to), el("td", { class: "num" }, money(t.amount_paid)),
    el("td", {}, t.currency_paid), el("td", {}, t.method)));
  const failed = c.checks.filter(p => p.length).length;
  byId("case").replaceChildren(
    el("h3", {}, note.headline),
    el("p", { class: "muted" }, `Account ${ev.account}, alert date ${ev.alert_date}, number ${c.rank} in the day's queue`),
    el("section", { class: "split" },
      el("div", {}, el("h2", {}, "Drafted note"),
        el("p", { class: "muted" }, `${note.drafted_by === "template" ? "Written by a fixed template, no AI" : "Drafted by " + note.drafted_by}. ` +
          (failed ? `${failed} of ${c.checks.length} statements failed the evidence check.` : "Every statement passed the evidence check.")),
        statements,
        el("p", {}, `Pattern: ${PATTERNS[note.pattern]}. Suggested action: ${RECOMMEND[note.recommendation]}.`),
        el("h2", {}, "Still to find out"), el("ul", {}, ...note.open_questions.map(q => el("li", {}, q)))),
      el("div", {}, el("h2", {}, "Payment network, last three days"), network(ev))),
    el("section", { class: "split" },
      el("div", {}, el("h2", {}, "What raised the score"), el("ul", {}, ...ev.why_flagged.map(w => el("li", {}, w)))),
      el("div", {}, el("h2", {}, "Rules engine"), ev.rules_triggered.length
        ? el("ul", {}, ...ev.rules_triggered.map(r => el("li", {}, r)))
        : el("p", { class: "muted" }, "No rule fired. The old process would not have raised this alert."))),
    el("section", {}, el("h2", {}, "Payments"),
      el("div", { class: "scroll", tabindex: "0", role: "region", "aria-label": "Payments table" },
        el("table", {}, el("thead", {}, el("tr", {}, ...["ID", "Time", "From", "To"].map(h => el("th", {}, h)),
          el("th", { class: "num" }, "Amount"), el("th", {}, "Currency"), el("th", {}, "Method"))), el("tbody", {}, ...rows))),
      ev.transactions_not_shown ? el("p", { class: "muted" }, `${ev.transactions_not_shown} smaller payments are not shown.`) : null),
    el("section", {}, el("h2", {}, "Your decision"), area,
      el("div", { class: "actions" },
        el("button", { class: "primary", type: "button", onclick: () => decide("approved") }, "Approve note"),
        el("button", { type: "button", onclick: () => decide("rejected") }, "Reject note")),
      done ? el("div", { class: "outcome" }, `${DECISIONS[done.decision]}. In the dataset, this account ` +
        (c.outcome.laundering ? `was part of a laundering scheme that day (${c.outcome.laundering_transactions.join(", ") || "in payments not shown"}).`
          : "was not laundering that day.")) : null));
  renderQueue(index);
}

function renderQueue(current) {
  byId("queue").replaceChildren(...data.cases.map((c, i) => {
    const done = latest(c.evidence.alert_id);
    return el("li", {}, el("button", { type: "button", "aria-current": String(i === current), onclick: () => show(i) },
      el("span", {}, `#${c.rank} …${short(c.evidence.account)}`),
      el("small", {}, done ? DECISIONS[done.decision] : `Model score ${c.score.toFixed(2)}`)));
  }));
  const n = data.cases.filter(c => latest(c.evidence.alert_id)).length;
  byId("tally").textContent = `${n} of ${data.cases.length} decided`;
  byId("export").disabled = !log.length;
}

byId("export").addEventListener("click", () => {
  const url = URL.createObjectURL(new Blob([log.map(e => JSON.stringify(e)).join("\n") + "\n"], { type: "application/jsonl" }));
  el("a", { href: url, download: "decision-log.jsonl" }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

const warnings = [];
if (data.source.includes("practice")) warnings.push("These cases use generated practice data, not the IBM dataset.");
if (data.drafter === "template") warnings.push("Notes here come from a fixed template, not an AI model.");
if (warnings.length) { byId("banner").textContent = warnings.join(" "); byId("banner").hidden = false; }
show(0);
