// Studio app script. Loaded by studio/index.html (kept out of the page so the Content-Security-Policy can block inline scripts).
const SUPABASE_URL = "https://ibywsbylarojlgycmeoy.supabase.co";
const SUPABASE_KEY = "sb_publishable_M9X94iYpaa8LugPT-MbXOg_0acvP5hw"; // public key; data is protected by row-level security
const APP_URL = location.origin + location.pathname;

// Read invite / recovery links before the client consumes them
const qs = new URLSearchParams(location.search);
const otpToken = qs.get("t"), otpType = /^(invite|recovery)$/.test(qs.get("type") || "") ? qs.get("type") : null; // links in Joey's own emails
const linkType = otpType || new URLSearchParams(location.hash.slice(1)).get("type");
const linkError = new URLSearchParams(location.hash.slice(1)).get("error_description");

const sb = window.supabase ? supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, detectSessionInUrl: true, flowType: "implicit", experimental: { passkey: true } } }) : null;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const initials = n => (String(n || "?").trim().split(/\s+/).map(w => w[0]).slice(0, 2).join("") || "?").toUpperCase();
const ago = d => { const s = (Date.now() - new Date(d)) / 1000; if (s < 60) return "just now"; if (s < 3600) return Math.floor(s / 60) + "m ago"; if (s < 86400) return Math.floor(s / 3600) + "h ago"; if (s < 604800) return Math.floor(s / 86400) + "d ago"; return new Date(d).toLocaleDateString("en-AU", { day: "numeric", month: "short" }); };
const STATUS = { planning: "Planning", in_progress: "In progress", review: "In review", live: "Live", paused: "Paused" };
const CATS = { setup: "Setup & hosting", nav: "Navigation", pages: "Pages", content: "Content", seo: "SEO & performance", legal: "Legal & launch" };

let me = null, profile = null, isOwner = false, previewPid = null;

function toast(msg, bad) { const t = $("#toast"); t.textContent = msg; t.className = "toast show" + (bad ? " bad" : ""); clearTimeout(t._t); t._t = setTimeout(() => t.className = "toast", 3200); }

// Loading rule: nothing under 1s, skeleton from 1s
function loading(el, skeleton) { const t = setTimeout(() => { el.innerHTML = skeleton; }, 1000); return () => clearTimeout(t); }
const skCards = n => `<div class="grid">${Array.from({ length: n }, () => `<div class="sk" style="height:190px"></div>`).join("")}</div>`;
const skRows = n => Array.from({ length: n }, () => `<div class="sk" style="height:52px;margin-bottom:8px"></div>`).join("");

function friendly(err) {
  const m = (err && (err.message || err.error || err)) + "";
  if (/Invalid login/i.test(m)) return "That email and password don't match.";
  if (/invite-only/i.test(m) || /Database error saving new user/i.test(m)) return "Sign-ups are invite-only. Ask Joey for an invite.";
  if (/rate limit/i.test(m)) return "Too many emails sent recently. Wait a bit and try again.";
  if (/Failed to fetch|NetworkError/i.test(m)) return "Can't reach the server. Check your connection.";
  if (/Password should be/i.test(m)) return "Use a longer password (at least 10 characters).";
  return m || "Something went wrong.";
}

/* ================= AUTH ================= */
function showForm(id) { $$(".auth-form .box").forEach(b => b.hidden = b.id !== id); const f = $("#" + id); f && f.querySelector("input")?.focus(); }
$$("[data-go]").forEach(b => b.addEventListener("click", () => showForm(b.dataset.go)));

function busy(form, on) { const b = form.querySelector("button.primary"); if (b) { b.disabled = on; b.dataset.label ??= b.textContent; b.textContent = on ? "One moment…" : b.dataset.label; } }
function formErr(form, msg) { form.querySelector("[data-err]").textContent = msg || ""; }

$("#fLogin").addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target; formErr(f);
  const email = f.email.value.trim(), password = f.password.value;
  if (!email || !password) return formErr(f, "Enter your email and password.");
  busy(f, true);
  const { error } = await sb.auth.signInWithPassword({ email, password });
  busy(f, false);
  if (error) formErr(f, friendly(error));
});
$("#fSetup").addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target; formErr(f);
  if (!f.name.value.trim() || !f.email.value.trim()) return formErr(f, "Fill in your name and email.");
  if (f.password.value.length < 10) return formErr(f, "Use at least 10 characters for the password.");
  busy(f, true);
  const { data, error } = await sb.auth.signUp({ email: f.email.value.trim(), password: f.password.value, options: { data: { full_name: f.name.value.trim() }, emailRedirectTo: APP_URL } });
  busy(f, false);
  if (error) return formErr(f, friendly(error));
  if (!data.session) { $("#checkEmailMsg").textContent = "Confirm your email with the link we sent to " + f.email.value.trim() + ", then log in."; showForm("checkEmail"); }
});
$("#fForgot").addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target; formErr(f);
  const email = f.email.value.trim(); if (!email) return formErr(f, "Enter your email.");
  busy(f, true);
  const { data: rd, error: rerr } = await sb.functions.invoke("reset", { body: { email } });
  let error = null; if (rerr) { let m = "Couldn't send the email. Try again."; try { m = (await rerr.context.json()).error || m; } catch {} error = { message: m }; }
  busy(f, false);
  if (error) return formErr(f, friendly(error));
  $("#checkEmailMsg").textContent = "If there's an account for " + email + ", a reset link is on its way.";
  showForm("checkEmail");
});
$("#fSetPw").addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target; formErr(f);
  if (f.password.value.length < 10) return formErr(f, "Use at least 10 characters.");
  busy(f, true);
  const upd = { password: f.password.value };
  if (!$("#setPwName").hidden && f.name.value.trim()) upd.data = { full_name: f.name.value.trim() };
  const { error } = await sb.auth.updateUser(upd);
  if (!error && upd.data) await sb.from("profiles").update({ full_name: upd.data.full_name }).eq("id", me.id);
  busy(f, false);
  if (error) return formErr(f, friendly(error));
  pendingSetPw = false; toast("Password saved"); enterApp();
});

let pendingSetPw = linkType === "invite" || linkType === "recovery";

async function showAuth() {
  $("#appView").hidden = true; $("#authView").hidden = false;
  if (linkError) { showForm("fLogin"); formErr($("#fLogin"), /sign.?ups?|invite|saving new user|not allowed/i.test(linkError) ? "Sign-ups are invite-only. Log in with the email Joey invited, or ask Joey for an invite." : /provider|oauth|google|apple/i.test(linkError) ? "That sign-in didn't work. Try again, or log in with email." : "That link has expired or was already used. Log in, or ask for a new one."); }
  else showForm("fLogin");
  const { data } = await sb.rpc("studio_has_owner");
  $("#setupLink").hidden = data !== false;
}

async function loadMe() {
  const { data: { user } } = await sb.auth.getUser();
  me = user;
  const { data } = await sb.from("profiles").select("*").eq("id", user.id).single();
  profile = data || { full_name: "", role: "client" };
  isOwner = profile.role === "owner";
  // "See what my client sees": the owner can step into a client's view of one project
  previewPid = null; try { previewPid = isOwner ? sessionStorage.getItem("studio.viewAs") : null; } catch { }
  if (previewPid) { isOwner = false; showPreviewBar(); }
  $("#avatarBtn").textContent = initials(profile.full_name || user.email);
  $("#meName").textContent = profile.full_name || user.email;
  $("#menuEmail").hidden = !isOwner; $("#menuDomains").hidden = !isOwner; $("#menuNews").hidden = !isOwner; $("#menuSettings").hidden = !isOwner;
  $("#meRole").textContent = (isOwner ? "Owner · " : "Client · ") + user.email;
  if (isOwner) { try { if (!localStorage.getItem("js.notrack.set")) { localStorage.setItem("js.notrack", "1"); localStorage.setItem("js.notrack.set", "1"); } } catch { } }
  else { $("#appView").classList.remove("with-side"); }
}

async function enterApp() {
  await loadMe();
  if (pendingSetPw) {
    $("#appView").hidden = true; $("#authView").hidden = false; showForm("fSetPw");
    const inv = linkType === "invite";
    $("#setPwTitle").textContent = inv ? "Welcome to the studio" : "Choose a new password";
    $("#setPwSub").textContent = inv ? "Set a password so you can log in any time." : "You'll use it next time you log in.";
    $("#setPwName").hidden = !inv; $("#fSetPw").name.value = profile.full_name || "";
    return;
  }
  $("#authView").hidden = true; $("#appView").hidden = false;
  if (/access_token|type=/.test(location.hash)) history.replaceState(null, "", location.pathname + "#/");
  route();
}

$("#avatarBtn").addEventListener("click", e => { const m = $("#menu"); m.hidden = !m.hidden; e.currentTarget.setAttribute("aria-expanded", !m.hidden); });
document.addEventListener("click", e => { if (!e.target.closest(".me")) { $("#menu").hidden = true; $("#avatarBtn").setAttribute("aria-expanded", "false"); } });
$("#menu").addEventListener("click", e => { if (e.target.closest("a")) $("#menu").hidden = true; });
$("#logoutBtn").addEventListener("click", async () => { await sb.auth.signOut(); location.hash = ""; });


/* ================= PASSKEYS + GOOGLE ================= */
// Each option only appears once it is switched on in Supabase (Authentication settings), so nothing shows that doesn't work yet.
let authOpts = { passkey: false, google: false, apple: false };
const authOptsReady = fetch(SUPABASE_URL + "/auth/v1/settings", { headers: { apikey: SUPABASE_KEY } })
  .then(r => r.ok ? r.json() : {}).then(st => {
    authOpts = { passkey: !!st.passkeys_enabled && !!window.PublicKeyCredential, google: !!(st.external && st.external.google), apple: !!(st.external && st.external.apple) };
    const pk = $("#pkLogin"), g = $("#gLogin"), alt = $("#altLogin");
    if (pk) pk.hidden = !authOpts.passkey;
    if (g) g.hidden = !authOpts.google;
    const ap = $("#aLogin"); if (ap) ap.hidden = !authOpts.apple;
    if (alt) alt.hidden = !(authOpts.passkey || authOpts.google || authOpts.apple);
  }).catch(() => {});
const cancelled = err => /NotAllowed|AbortError|cancel|ERROR_CEREMONY_ABORTED/i.test(String((err && (err.name + " " + err.code + " " + err.message)) || err));
document.addEventListener("click", async (e) => {
  const t = e.target instanceof Element ? e.target : null; if (!t) return;
  if (t.closest("#pkLogin")) {
    const f = $("#fLogin"); formErr(f); busy(f, true);
    try {
      const { error } = await sb.auth.signInWithPasskey();
      if (error && !cancelled(error)) formErr(f, /not.?found|no.?credential|unknown/i.test(error.message || "") ? "That passkey isn't linked to a Studio account. Log in with email, then add a passkey in Account." : friendly(error));
    } catch (err) { if (!cancelled(err)) formErr(f, "Couldn't use a passkey on this device. Log in with email instead."); }
    busy(f, false);
  }
  const oauth = t.closest("#gLogin") ? "google" : t.closest("#aLogin") ? "apple" : null;
  if (oauth) {
    const f = $("#fLogin"); formErr(f); busy(f, true);
    const { error } = await sb.auth.signInWithOAuth({ provider: oauth, options: { redirectTo: APP_URL } });
    if (error) { busy(f, false); formErr(f, friendly(error)); }
  }
});

/* ================= ROUTER ================= */
let current = { pid: null, project: null, people: [] };
window.addEventListener("hashchange", () => { if (me && !$("#appView").hidden) route(); });

function crumbs(parts) {
  $("#crumbs").innerHTML = parts.map((p, i) => i < parts.length - 1 ? `<a href="${p[1]}">${esc(p[0])}</a><span aria-hidden="true">/</span>` : `<b>${esc(p[0])}</b>`).join("");
}

async function route() {
  clearInterval(mailPoll);
  const h = location.hash.replace(/^#\/?/, "");
  const parts = h.split("/").filter(Boolean);
  const main = $("#main");
  if (isOwner) { buildShell(); markNav(); }
  window.scrollTo(0, 0);
  if (parts[0] === "account") return viewAccount(main);
  if (parts[0] === "domains" && isOwner) return viewDomains(main, decodeURIComponent(parts[1] || ""));
  if (parts[0] === "email" && isOwner) return viewEmail(main, parts[1] || "inbox");
  if (parts[0] === "newsletter" && isOwner) return viewNewsletter(main, parts[1] || "plan");
  if (isOwner) { markNav(); refreshBadges(); $("#appView").classList.add("with-side"); }
  if (isOwner && parts[0] === "analytics") return viewAnalytics(main, parts[1]);
  if (isOwner && parts[0] === "seo") return viewSeo(main);
  if (isOwner && parts[0] === "socials") return viewSocials(main, parts[1]);
  if (isOwner && parts[0] === "ask") return viewAsk(main);
  if (isOwner && parts[0] === "settings") return viewSettings(main);
  if (isOwner && parts[0] === "projects") return viewProjects(main);
  if (parts[0] === "p" && parts[1]) return viewProject(main, parts[1], parts[2] || "checklist", parts[3]);
  return isOwner ? viewHome(main) : viewProjects(main);
}

/* ================= OWNER DASHBOARD ================= */
let inboxNew = [];
async function viewDashboard(main) {
  crumbs([["Home", "#/"]]);
  main.innerHTML = "";
  const stop = loading(main, `<div class="sk" style="height:90px;width:60%;margin-bottom:24px"></div><div class="stats">${Array.from({ length: 4 }, () => `<div class="sk" style="height:120px"></div>`).join("")}</div><div class="dash-cols"><div class="sk" style="height:320px"></div><div class="sk" style="height:320px"></div></div>`);
  const [{ data: projects, error }, { data: open }, { data: mails }, { data: acts }, { data: names }] = await Promise.all([
    sb.rpc("my_projects"),
    sb.from("comments").select("id,project_id,body,author,assignee,created_at,review_page_id").eq("status", "open").order("created_at", { ascending: false }).limit(50),
    sb.from("email_messages").select("id,status,subject,to_email,error,created_at,sent_at").order("created_at", { ascending: false }).limit(300),
    sb.from("activity").select("*").order("created_at", { ascending: false }).limit(12),
    sb.from("profiles").select("id,full_name"),
    sb.from("inbox_messages").select("id,name,kind,created_at").eq("read", false).order("created_at", { ascending: false }).limit(5)
  ]).then(r => { inboxNew = r[5]?.data || []; return r; });
  stop();
  if (error) { main.innerHTML = `<p class="err">${esc(friendly(error))}</p>`; return; }
  const who = id => (names || []).find(n => n.id === id)?.full_name || "Someone";
  const pn = id => projects.find(p => p.id === id)?.name || "";
  const done = projects.reduce((a, p) => a + p.items_done, 0), total = projects.reduce((a, p) => a + p.items_total, 0);
  const live = projects.filter(p => p.status === "live").length;
  const failed = (mails || []).filter(m => m.status === "failed");
  const waiting = (mails || []).filter(m => m.status === "queued" || m.status === "sending").length;
  const weekAgo = Date.now() - 7 * 864e5;
  const sentWeek = (mails || []).filter(m => m.status === "sent" && new Date(m.sent_at) > weekAgo).length;
  const hour = Number(new Date().toLocaleString("en-AU", { hour: "numeric", hour12: false, timeZone: "Australia/Sydney" }));
  const hi = hour < 12 ? "Morning" : hour < 18 ? "Afternoon" : "Evening";
  const first = (profile.full_name || "Joey").split(" ")[0];

  // what needs Joey
  const todo = [];
  inboxNew.forEach(m => todo.push({ ic: "📨", t: `New message from ${m.name}`, s: m.kind + " · " + ago(m.created_at), href: "#/email/inbox" }));
  failed.slice(0, 3).forEach(m => todo.push({ ic: "✉️", t: `Email to ${m.to_email} failed`, s: m.error || m.subject, href: "#/email/outbox" }));
  (open || []).filter(c => c.author !== me.id && (!c.assignee || c.assignee === me.id)).slice(0, 6)
    .forEach(c => todo.push({ ic: "💬", t: `${who(c.author)} on ${pn(c.project_id)}`, s: c.body.length > 90 ? c.body.slice(0, 90) + "…" : c.body, href: `#/p/${c.project_id}/feedback/${c.review_page_id}` }));
  projects.filter(p => p.status !== "live" && p.status !== "paused").sort((a, b) => a.items_done / (a.items_total || 1) - b.items_done / (b.items_total || 1)).slice(0, 2)
    .forEach(p => todo.push({ ic: "✓", t: `Keep ${p.name} moving`, s: `${p.items_done} of ${p.items_total} launch steps done`, href: `#/p/${p.id}/checklist` }));

  main.innerHTML = `
    <p class="mono muted">${new Date().toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long", timeZone: "Australia/Sydney" })}</p>
    <h1 class="dash-hello">${hi}, ${esc(first)}</h1>
    <div class="quick" style="margin-top:20px"><button class="btn primary" id="newProj">+ New website</button><a class="btn" href="#/email/compose">Write an email</a><a class="btn" href="#/newsletter">The Weekly</a><a class="btn" href="#/domains">Find a domain</a><a class="btn" href="#/socials">Socials</a><a class="btn" href="#/email/automations">Automations</a></div>
    <div id="gmailNote"></div>
    <div class="stats">
      <a class="stat" href="#projects"><div class="n tnum">${projects.length}</div><div class="l">websites · ${live} live</div></a>
      <div class="stat"><div class="n tnum">${total ? Math.round(done / total * 100) : 0}%</div><div class="l">of all launch steps done (${done}/${total})</div></div>
      <div class="stat ${(open || []).length ? "hot" : ""}"><div class="n tnum">${(open || []).length}</div><div class="l">open feedback comments</div></div>
      <a class="stat ${failed.length ? "hot" : ""}" href="#/email/outbox"><div class="n tnum">${sentWeek}</div><div class="l">emails sent this week${waiting ? ` · ${waiting} waiting` : ""}${failed.length ? ` · ${failed.length} failed` : ""}</div></a>
    </div>
    <div class="dash-cols">
      <section class="panel"><h2>Needs you</h2>
        ${todo.length ? todo.map(x => `<a class="todo" href="${x.href}"><span class="ic">${x.ic}</span><span style="min-width:0"><span class="tt">${esc(x.t)}</span><small>${esc(x.s)}</small></span></a>`).join("") : `<p class="muted">All clear. Nothing's waiting on you.</p>`}
      </section>
      <section class="panel"><h2>Latest</h2>
        ${(acts || []).length ? acts.map(a => `<div class="todo" style="cursor:default"><span class="ic" style="background:none">•</span><span style="min-width:0"><span>${esc(a.actor ? who(a.actor) : "Studio")} ${esc(a.summary)}</span><small>${esc(pn(a.project_id))} · ${ago(a.created_at)}</small></span></div>`).join("") : `<p class="muted">Activity from all your websites shows up here.</p>`}
      </section>
    </div>
    <div class="page-head" id="projects" style="margin-bottom:16px"><h2 style="font-size:40px">Your websites</h2></div>
    <div class="grid">${projects.map(projectCard).join("")}</div>
    ${projects.length ? "" : `<div class="empty">No websites yet. Add one to get its 50-step launch checklist, feedback board and live preview.</div>`}`;
  $("#newProj").onclick = () => projectDialog();
  $('a[href="#projects"]').onclick = e => { e.preventDefault(); $("#projects").scrollIntoView({ behavior: "smooth" }); };
  emailStatus().then(st => { const n = $("#gmailNote"); if (n && st && !st.unreachable && (!st.configured || st.ok === false)) n.innerHTML = `<a class="banner warn" href="#/email" style="text-decoration:none;margin:20px 0 0">✉️ ${st.configured ? "Gmail login is failing, so emails aren't sending." : "Gmail isn't connected yet, so emails wait in the queue."} Fix it in Email →</a>`; });
}
function projectCard(p) {
  const pct = p.items_total ? Math.round(p.items_done / p.items_total * 100) : 0;
  return `<a class="card" href="#/p/${p.id}">
    <span class="status ${p.status}">${STATUS[p.status] || p.status}</span>
    <h3>${esc(p.name)}</h3>
    <div class="url">${esc((p.url || "No address yet").replace(/^https?:\/\//, ""))}</div>
    <div class="meta-row tnum"><span>${p.items_done}/${p.items_total} done</span><b style="color:var(--paper)">${pct}%</b></div>
    <div class="bar"><i style="width:${pct}%"></i></div>
    <div class="meta-row tnum" style="margin-bottom:0"><span>${p.open_feedback} open · ${p.resolved_feedback} resolved</span><span>${ago(p.updated_at)}</span></div>
  </a>`;
}

/* ================= PROJECTS ================= */
async function viewProjects(main) {
  crumbs(isOwner ? [["Home", "#/"], ["Websites", ""]] : [["Projects", "#/"]]);
  main.innerHTML = "";
  const stop = loading(main, `<div class="sk" style="height:70px;width:320px;margin-bottom:24px"></div>${skCards(3)}`);
  let { data, error } = await sb.rpc("my_projects");
  stop();
  if (error) { main.innerHTML = `<p class="err">${esc(friendly(error))}</p>`; return; }
  if (previewPid) data = data.filter(p => p.id === previewPid);
  const totalDone = data.reduce((a, p) => a + p.items_done, 0), totalItems = data.reduce((a, p) => a + p.items_total, 0);
  main.innerHTML = `
    <div class="page-head">
      <div><p class="mono muted">${isOwner ? "Your studio" : "Shared with you"}</p><h1>${isOwner ? "Websites" : "Projects"}</h1></div>
      ${isOwner ? `<div style="display:flex;gap:8px"><a class="btn" href="#/email">Email</a><button class="btn primary" id="newProj">+ New project</button></div>` : ""}
    </div>
    ${data.length ? `<p class="muted" style="margin:-8px 0 20px">${data.length} project${data.length > 1 ? "s" : ""} · ${totalDone} of ${totalItems} checklist items done · ${data.reduce((a, p) => a + p.open_feedback, 0)} open comments</p>` : ""}
    <div class="grid">${data.map(p => {
      const pct = p.items_total ? Math.round(p.items_done / p.items_total * 100) : 0;
      return `<a class="card" href="#/p/${p.id}">
        <span class="status ${p.status}">${STATUS[p.status] || p.status}</span>
        <h3>${esc(p.name)}</h3>
        <div class="url">${esc((p.url || "No address yet").replace(/^https?:\/\//, ""))}</div>
        <div class="meta-row tnum"><span>${p.items_done}/${p.items_total} done</span><b style="color:var(--paper)">${pct}%</b></div>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <div class="meta-row tnum" style="margin-bottom:0"><span>${p.open_feedback} open · ${p.resolved_feedback} resolved</span><span>${ago(p.updated_at)}</span></div>
      </a>`;
    }).join("")}</div>
    ${data.length ? "" : `<div class="empty">${isOwner ? "No projects yet. Create one to get its 50-step launch checklist." : "No projects have been shared with you yet."}</div>`}`;
  $("#newProj")?.addEventListener("click", () => projectDialog());
}

function projectDialog(p) {
  const f = $("#dlgForm");
  f.innerHTML = `<h2>${p ? "Edit project" : "New project"}</h2>
    <label class="f"><span>Name</span><input class="in" name="name" required maxlength="80" value="${esc(p?.name)}"></label>
    <label class="f"><span>Website address</span><input class="in" name="url" type="url" placeholder="https://" value="${esc(p?.url)}"></label>
    <label class="f"><span>Short description</span><textarea class="in" name="description" maxlength="400">${esc(p?.description)}</textarea></label>
    <label class="f"><span>Status</span><select class="in" name="status">${Object.entries(STATUS).map(([k, v]) => `<option value="${k}" ${(p?.status || "planning") === k ? "selected" : ""}>${v}</option>`).join("")}</select></label>
    <p class="err" data-err></p>
    <div class="dlg-actions">${p ? `<button type="button" class="btn danger" id="delProj" style="margin-right:auto">Delete</button>` : ""}<button type="button" class="btn" value="cancel" data-close-dlg>Cancel</button><button class="btn primary" value="ok">${p ? "Save" : "Create"}</button></div>`;
  f.onsubmit = async e => {
    e.preventDefault();
    const row = { name: f.name.value.trim(), url: f.url.value.trim() || null, description: f.description.value.trim() || null, status: f.status.value };
    if (!row.name) return f.querySelector("[data-err]").textContent = "Give it a name.";
    if (row.url && !/^https?:\/\//.test(row.url)) row.url = "https://" + row.url;
    const q = p ? sb.from("projects").update(row).eq("id", p.id).select().single() : sb.from("projects").insert({ ...row, created_by: me.id }).select().single();
    const { data, error } = await q;
    if (error) return f.querySelector("[data-err]").textContent = friendly(error);
    dlg.close(); toast(p ? "Saved" : "Project created");
    location.hash = "#/p/" + data.id; if (p) route();
  };
  $("#delProj")?.addEventListener("click", async () => {
    if (!confirm(`Delete "${p.name}" and all its checklist items, comments and screenshots? This can't be undone.`)) return;
    const { data: pages } = await sb.from("review_pages").select("shot_path").eq("project_id", p.id);
    if (pages?.length) await sb.storage.from("review-shots").remove(pages.map(x => x.shot_path));
    const { error } = await sb.from("projects").delete().eq("id", p.id);
    if (error) return toast(friendly(error), true);
    dlg.close(); toast("Project deleted"); location.hash = "#/";
  });
  dlg.showModal();
}
const dlg = $("#dlg");

/* ================= PROJECT ================= */
async function viewProject(main, pid, tab, sub) {
  if (current.pid !== pid || !current.project) {
    main.innerHTML = "";
    const stop = loading(main, `<div class="sk" style="height:80px;width:50%;margin-bottom:20px"></div><div class="sk" style="height:44px;margin-bottom:24px"></div>${skRows(8)}`);
    const [{ data: p, error }, { data: people }] = await Promise.all([
      sb.from("projects").select("*").eq("id", pid).maybeSingle(),
      sb.rpc("project_people", { p: pid })
    ]);
    stop();
    if (error || !p) { crumbs([[isOwner ? "Dashboard" : "Projects", "#/"], ["Not found", ""]]); main.innerHTML = `<div class="empty">This project doesn't exist or isn't shared with you. <a href="#/">Back to projects</a></div>`; return; }
    current = { pid, project: p, people: people || [] };
  }
  const p = current.project;
  crumbs([[isOwner ? "Dashboard" : "Projects", "#/"], [p.name, ""]]);
  const tabs = [["checklist", "Checklist"], ["feedback", "Feedback"], ["preview", "Preview"], ["people", "People"], ["activity", "Activity"]];
  main.innerHTML = `
    <div class="p-head">
      <div><span class="status ${p.status}">${STATUS[p.status]}</span><h1 style="margin-top:10px">${esc(p.name)}</h1>
      ${p.url ? `<a class="muted" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.url.replace(/^https?:\/\//, ""))} ↗</a>` : `<span class="muted">No website address yet</span>`}
      ${p.description ? `<p class="muted" style="max-width:60ch;margin:8px 0 0">${esc(p.description)}</p>` : ""}</div>
      ${isOwner ? `<div class="quick" style="margin:0"><button class="btn small" id="viewAsClient">👀 See what my client sees</button><button class="btn small" id="editProj">Edit project</button></div>` : ""}
    </div>
    <nav class="tabs" aria-label="Project sections">${tabs.map(([k, v]) => `<a href="#/p/${pid}/${k}" ${k === tab ? 'aria-current="page"' : ""}>${v}</a>`).join("")}</nav>
    <div id="tabBody"></div>`;
  $("#editProj")?.addEventListener("click", () => projectDialog(p));
  $("#viewAsClient")?.addEventListener("click", () => { try { sessionStorage.setItem("studio.viewAs", pid); } catch { } location.hash = "#/p/" + pid; location.reload(); });
  const body = $("#tabBody");
  ({ checklist: tabChecklist, feedback: tabFeedback, preview: tabPreview, people: tabPeople, activity: tabActivity }[tab] || tabChecklist)(body, p, sub);
}
const personName = id => { const x = current.people.find(u => u.user_id === id); return x ? (x.full_name || x.email || "Someone") : "Former member"; };

/* ---------- checklist ---------- */
async function tabChecklist(body, p) {
  const stop = loading(body, skRows(10));
  const { data: items, error } = await sb.from("checklist_items").select("*").eq("project_id", p.id).order("category").order("position");
  stop();
  if (error) { body.innerHTML = `<p class="err">${esc(friendly(error))}</p>`; return; }
  const order = Object.keys(CATS);
  items.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category) || a.position - b.position);
  const open = new Set();

  function sparkline() {
    const done = items.filter(i => i.done && i.completed_at).map(i => new Date(i.completed_at)).sort((a, b) => a - b);
    if (done.length < 2) return `<p class="muted" style="font-size:14px">Tick items off and a progress line appears here.</p>`;
    const t0 = done[0].getTime(), t1 = Math.max(Date.now(), t0 + 1), W = 300, H = 80;
    const pts = done.map((d, i) => [(d - t0) / (t1 - t0) * W, H - (i + 1) / items.length * H]);
    pts.push([W, pts[pts.length - 1][1]]);
    return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Items completed over time"><path d="M0 ${H} L${pts.map(p => p.join(" ")).join(" L")} L${W} ${H}Z" fill="rgba(255,210,62,.15)"/><polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="#FFD23E" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>
      <div class="mono muted" style="display:flex;justify-content:space-between"><span>${done[0].toLocaleDateString("en-AU", { day: "numeric", month: "short" })}</span><span>Today</span></div>`;
  }

  function render() {
    const total = items.length, done = items.filter(i => i.done).length, pct = total ? Math.round(done / total * 100) : 0;
    body.innerHTML = `
      <div class="cl-top">
        <div class="panel" style="display:flex;gap:24px;align-items:center;flex-wrap:wrap">
          <div class="big-num tnum">${pct}<span style="font-size:40px">%</span></div>
          <div style="flex:1;min-width:200px"><p style="margin:0 0 8px"><b>${done} of ${total}</b> launch steps done</p><div class="bar" style="height:12px"><i style="width:${pct}%"></i></div>
          <p class="muted" style="margin:8px 0 0;font-size:14px">${items.filter(i => !i.done)[0] ? "Next up: " + esc(items.filter(i => !i.done)[0].title) : "Everything's done. Ship it."}</p></div>
        </div>
        <div class="panel"><p class="mono muted" style="margin:0 0 8px">Progress over time</p>${sparkline()}</div>
      </div>
      ${order.map(cat => {
        const list = items.filter(i => i.category === cat); if (!list.length) return "";
        const d = list.filter(i => i.done).length;
        return `<section class="cat"><div class="cat-h"><h2>${CATS[cat]}</h2><span class="mono muted tnum">${d}/${list.length}</span><div class="bar"><i style="width:${d / list.length * 100}%"></i></div></div>
          ${list.map(i => `<div class="item ${i.done ? "done" : ""}" data-id="${i.id}">
            <div class="item-row">
              <button class="tick" aria-pressed="${i.done}" ${isOwner ? "" : "disabled"} aria-label="${isOwner ? (i.done ? "Mark not done" : "Mark done") : (i.done ? "Done" : "Not done yet")}: ${esc(i.title)}"><svg viewBox="0 0 16 16"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="#14151B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
              <div class="t">${esc(i.title)}${i.notes || i.link ? `<span class="dot" title="Has notes"></span>` : ""}<small>${esc(i.description || "")}</small></div>
              ${isOwner || i.notes || i.link ? `<button class="exp" aria-expanded="${open.has(i.id)}">${open.has(i.id) ? "Close" : "Notes"}</button>` : ""}
            </div>
            ${open.has(i.id) ? `<div class="item-body">
              <label class="f full" style="margin:0"><span>Notes</span><textarea class="in" data-f="notes" maxlength="4000" ${isOwner ? "" : "readonly"} placeholder="${isOwner ? "Decisions and to-dos (clients can read these, so no logins or passwords)" : ""}">${esc(i.notes)}</textarea></label>
              <label class="f" style="margin:0"><span>Link or file (Drive, Figma, docs…)</span><input class="in" data-f="link" type="url" ${isOwner ? "" : "readonly"} placeholder="https://" value="${esc(i.link)}"></label>
              <div style="align-self:end;color:var(--mute);font-size:13px">${i.done && i.completed_at ? "Completed " + new Date(i.completed_at).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" }) : "Not done yet"}${i.updated_by ? " · last change by " + esc(personName(i.updated_by)) : ""}${i.link ? ` · <a href="${esc(i.link)}" target="_blank" rel="noopener">open link ↗</a>` : ""}</div>
            </div>` : ""}
          </div>`).join("")}</section>`;
      }).join("")}`;
  }
  render();

  body.addEventListener("click", async e => {
    const it = e.target.closest(".item"); if (!it) return;
    const item = items.find(x => x.id === it.dataset.id);
    if (e.target.closest(".tick")) {
      if (!isOwner) return; // only the owner ticks items
      // optimistic: flip first, sync after
      const prev = { done: item.done, completed_at: item.completed_at };
      item.done = !item.done; item.completed_at = item.done ? new Date().toISOString() : null; item.updated_by = me.id;
      render();
      const { error } = await sb.from("checklist_items").update({ done: item.done }).eq("id", item.id);
      if (error) { Object.assign(item, prev); render(); toast("Couldn't save that. Try again.", true); }
    } else if (e.target.closest(".exp")) {
      open.has(item.id) ? open.delete(item.id) : open.add(item.id); render();
      if (open.has(item.id) && isOwner) $(`.item[data-id="${item.id}"] textarea`, body)?.focus();
    }
  });
  body.addEventListener("change", async e => {
    const fld = e.target.dataset.f; if (!fld || !isOwner) return;
    const it = e.target.closest(".item"); const item = items.find(x => x.id === it.dataset.id);
    let v = e.target.value.trim() || null;
    if (fld === "link" && v && !/^https?:\/\//.test(v)) v = "https://" + v;
    const prev = item[fld]; item[fld] = v;
    const { error } = await sb.from("checklist_items").update({ [fld]: v }).eq("id", item.id);
    if (error) { item[fld] = prev; toast("Couldn't save that note.", true); return; }
    toast("Saved");
    // update the little "has notes" dot without redrawing, so focus and half-typed fields survive
    const t = it.querySelector(".t"); const has = item.notes || item.link;
    if (has && !t.querySelector(".dot")) t.firstChild.after(Object.assign(document.createElement("span"), { className: "dot", title: "Has notes" }));
    if (!has) t.querySelector(".dot")?.remove();
  });
}

/* ---------- feedback ---------- */
async function tabFeedback(body, p, pageId) {
  const stop = loading(body, `<div class="fb"><div>${skRows(4)}</div><div class="sk" style="height:60vh"></div><div>${skRows(5)}</div></div>`);
  const [{ data: pages }, { data: comments }, { data: replies }] = await Promise.all([
    sb.from("review_pages").select("*").eq("project_id", p.id).order("created_at", { ascending: false }),
    sb.from("comments").select("*").eq("project_id", p.id).order("created_at"),
    sb.from("comment_replies").select("*").eq("project_id", p.id).order("created_at")
  ]);
  stop();
  const st = { page: pages.find(x => x.id === pageId) || pages[0] || null, placing: false, draft: null, sel: null, filter: "open" };
  const urls = {};

  async function shotUrl(pg) {
    if (urls[pg.id]) return urls[pg.id];
    const { data } = await sb.storage.from("review-shots").createSignedUrl(pg.shot_path, 3600);
    return urls[pg.id] = data?.signedUrl;
  }
  const pageComments = () => comments.filter(c => c.review_page_id === st.page?.id);
  const numberOf = c => pageComments().indexOf(c) + 1;

  async function render() {
    if (!pages.length) {
      body.innerHTML = `<div class="empty"><h2 style="font-size:34px;color:var(--paper);margin-bottom:10px">No pages to review yet</h2>
        <p>Add a page and we'll take a full-length screenshot of it. Then anyone on the project can click anywhere to leave a comment.</p>
        <p style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn primary" data-act="add">Capture a page</button><button class="btn" data-act="upload">Upload a screenshot</button></p></div>`;
      return;
    }
    const pc = pageComments(), shown = pc.filter(c => st.filter === "all" || c.status === st.filter);
    const sel = comments.find(c => c.id === st.sel);
    body.innerHTML = `<div class="fb">
      <aside class="fb-pages">
        <div style="display:flex;gap:6px;margin-bottom:10px"><button class="btn small primary" data-act="add" style="flex:1">+ Capture</button><button class="btn small" data-act="upload" title="Upload a screenshot">Upload</button></div>
        ${pages.map(pg => { const n = comments.filter(c => c.review_page_id === pg.id && c.status === "open").length;
          return `<button class="pg" data-page="${pg.id}" aria-current="${pg.id === st.page.id}"><b>${esc(pg.title || pg.page_url.replace(/^https?:\/\//, ""))}</b><small>${pg.viewport} · ${n} open · ${ago(pg.created_at)}</small></button>`; }).join("")}
      </aside>
      <div>
        <div class="stage-bar">
          ${st.placing ? `<span class="hint">Click on the page where your comment goes</span><button class="btn small" data-act="cancel">Cancel</button>` : `<button class="btn small primary" data-act="place">+ Add comment</button>`}
          <a class="btn small ghost" href="${esc(st.page.page_url)}" target="_blank" rel="noopener">Open live page ↗</a>
          ${isOwner ? `<button class="btn small ghost danger" data-act="delpage" style="margin-left:auto">Remove page</button>` : ""}
        </div>
        <div class="stage"><div class="shot ${st.placing ? "placing" : ""}" id="shot" style="max-width:${st.page.shot_width || 1440}px">
          <img id="shotImg" alt="Screenshot of ${esc(st.page.title || st.page.page_url)}" width="${st.page.shot_width || ""}" height="${st.page.shot_height || ""}">
          ${pc.map(c => `<button class="pin ${c.status}" data-pin="${c.id}" aria-pressed="${c.id === st.sel}" style="left:${c.x * 100}%;top:${c.y * 100}%" aria-label="Comment ${numberOf(c)}">${numberOf(c)}</button>`).join("")}
          ${st.draft ? `<span class="pin draft" style="left:${st.draft.x * 100}%;top:${st.draft.y * 100}%">+</span>` : ""}
        </div></div>
      </div>
      <aside>
        ${st.draft ? `<form class="thread" id="newC"><p class="mono muted" style="margin:0 0 8px">New comment</p><textarea class="in" name="body" maxlength="4000" required placeholder="What should change here?"></textarea>
          ${isOwner ? assigneeSelect(null) : ""}<p class="err" data-err></p><div class="dlg-actions"><button type="button" class="btn small" data-act="cancel">Cancel</button><button class="btn small primary">Post</button></div></form>` : ""}
        ${sel ? threadHtml(sel) : ""}
        <div class="seg" role="group" aria-label="Filter comments" style="margin-bottom:10px">${["open", "resolved", "all"].map(f => `<button data-filter="${f}" aria-pressed="${st.filter === f}">${f[0].toUpperCase() + f.slice(1)} ${f === "all" ? pc.length : pc.filter(c => c.status === f).length}</button>`).join("")}</div>
        <div class="thread-list">${shown.map(c => `<button class="c" data-pin="${c.id}" aria-current="${c.id === st.sel}"><div class="h"><span>#${numberOf(c)} · ${esc(personName(c.author))}</span><span>${c.status === "resolved" ? "✓ " : ""}${ago(c.created_at)}</span></div>${esc(c.body.length > 120 ? c.body.slice(0, 120) + "…" : c.body)}${c.assignee ? `<div class="muted" style="font-size:12px;margin-top:4px">→ ${esc(personName(c.assignee))}</div>` : ""}</button>`).join("") || `<p class="muted" style="font-size:14px">No ${st.filter === "all" ? "" : st.filter} comments on this page.</p>`}</div>
      </aside></div>`;
    const img = $("#shotImg"); const u = await shotUrl(st.page); if (img && u) img.src = u;
    $("#newC textarea")?.focus();
  }
  function assigneeSelect(val) {
    return `<label class="f" style="margin:8px 0 0"><span>Assign to</span><select class="in" name="assignee"><option value="">No one</option>${current.people.map(u => `<option value="${u.user_id}" ${val === u.user_id ? "selected" : ""}>${esc(u.full_name || u.email)}</option>`).join("")}</select></label>`;
  }
  function threadHtml(c) {
    const rs = replies.filter(r => r.comment_id === c.id);
    return `<div class="thread" id="thread">
      <div style="display:flex;justify-content:space-between;gap:8px"><span class="who">#${numberOf(c)} · <b style="color:var(--paper)">${esc(personName(c.author))}</b> · ${ago(c.created_at)}</span><button class="btn small ghost" data-act="close" aria-label="Close comment">✕</button></div>
      <p style="white-space:pre-wrap;margin:6px 0 10px">${esc(c.body)}</p>
      ${isOwner ? assigneeSelect(c.assignee).replace('name="assignee"', 'name="assignee" data-assign="' + c.id + '"') : c.assignee ? `<p class="muted" style="font-size:13px">Assigned to ${esc(personName(c.assignee))}</p>` : ""}
      ${rs.map(r => `<div class="r"><span class="who"><b style="color:var(--paper)">${esc(personName(r.author))}</b> · ${ago(r.created_at)}</span><p style="white-space:pre-wrap;margin:4px 0 0">${esc(r.body)}</p></div>`).join("")}
      <form id="replyF" style="margin-top:10px"><textarea class="in" name="body" maxlength="4000" placeholder="Reply…" style="min-height:60px"></textarea>
      <div class="dlg-actions">${(isOwner || c.author === me.id) ? `<button type="button" class="btn small ghost danger" data-act="delc" style="margin-right:auto">Delete</button>` : ""}
        <button type="button" class="btn small" data-act="toggle">${c.status === "open" ? "✓ Resolve" : "Reopen"}</button><button class="btn small primary">Reply</button></div></form>
      ${c.status === "resolved" && c.resolved_by ? `<p class="muted" style="font-size:12px;margin:6px 0 0">Resolved by ${esc(personName(c.resolved_by))} ${ago(c.resolved_at)}</p>` : ""}
    </div>`;
  }
  render();

  body.onclick = async e => {
    const a = e.target.closest("[data-act]")?.dataset.act;
    const pg = e.target.closest("[data-page]"), pin = e.target.closest("[data-pin]"), flt = e.target.closest("[data-filter]");
    if (a === "add") return captureDialog(p, newPg => { pages.unshift(newPg); st.page = newPg; st.sel = null; render(); });
    if (a === "upload") return uploadShot(p, newPg => { pages.unshift(newPg); st.page = newPg; st.sel = null; render(); });
    if (pg) { st.page = pages.find(x => x.id === pg.dataset.page); st.sel = null; st.draft = null; st.placing = false; return render(); }
    if (flt) { st.filter = flt.dataset.filter; return render(); }
    if (a === "place") { st.placing = true; st.sel = null; return render(); }
    if (a === "cancel") { st.placing = false; st.draft = null; return render(); }
    if (a === "close") { st.sel = null; return render(); }
    if (pin) { st.sel = pin.dataset.pin; st.draft = null; st.placing = false; const c = comments.find(x => x.id === st.sel); if (c && c.status !== st.filter && st.filter !== "all") st.filter = "all"; await render(); $(`.pin[data-pin="${st.sel}"]`)?.scrollIntoView({ block: "center", behavior: "smooth" }); return; }
    if (st.placing && e.target.id === "shotImg") {
      const r = e.target.getBoundingClientRect();
      st.draft = { x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) };
      st.placing = false; return render();
    }
    if (a === "toggle") {
      const c = comments.find(x => x.id === st.sel), prev = { ...c };
      c.status = c.status === "resolved" ? "open" : "resolved"; c.resolved_by = c.status === "resolved" ? me.id : null; c.resolved_at = c.status === "resolved" ? new Date().toISOString() : null;
      render();
      const { error } = await sb.from("comments").update({ status: c.status }).eq("id", c.id);
      if (error) { Object.assign(c, prev); render(); toast("Couldn't update that comment.", true); }
      return;
    }
    if (a === "delc") {
      if (!confirm("Delete this comment and its replies?")) return;
      const { error } = await sb.from("comments").delete().eq("id", st.sel);
      if (error) return toast(friendly(error), true);
      comments.splice(comments.findIndex(x => x.id === st.sel), 1); st.sel = null; render(); return;
    }
    if (a === "delpage") {
      if (!confirm("Remove this page and all its comments?")) return;
      const { error } = await sb.from("review_pages").delete().eq("id", st.page.id);
      if (error) return toast(friendly(error), true);
      await sb.storage.from("review-shots").remove([st.page.shot_path]);
      pages.splice(pages.indexOf(st.page), 1); st.page = pages[0] || null; st.sel = null; render(); toast("Page removed");
    }
  };
  body.onchange = async e => {
    const id = e.target.dataset.assign; if (!id) return;
    const c = comments.find(x => x.id === id), prev = c.assignee; c.assignee = e.target.value || null;
    const { error } = await sb.from("comments").update({ assignee: c.assignee }).eq("id", id);
    if (error) { c.assignee = prev; toast("Couldn't assign.", true); } else { toast(c.assignee ? "Assigned to " + personName(c.assignee) : "Unassigned"); render(); }
  };
  body.onsubmit = async e => {
    e.preventDefault(); const f = e.target; const text = f.body.value.trim(); if (!text) return;
    f.querySelector("button.primary").disabled = true;
    if (f.id === "newC") {
      const row = { review_page_id: st.page.id, project_id: p.id, x: st.draft.x, y: st.draft.y, body: text, author: me.id, assignee: f.assignee?.value || null };
      const { data, error } = await sb.from("comments").insert(row).select().single();
      if (error) { f.querySelector("[data-err]").textContent = friendly(error); f.querySelector("button.primary").disabled = false; return; }
      comments.push(data); st.draft = null; st.sel = data.id; st.filter = "open"; render();
    } else if (f.id === "replyF") {
      const { data, error } = await sb.from("comment_replies").insert({ comment_id: st.sel, project_id: p.id, body: text, author: me.id }).select().single();
      if (error) { toast(friendly(error), true); f.querySelector("button.primary").disabled = false; return; }
      replies.push(data); render();
    }
  };
}

function captureDialog(p, done) {
  const f = $("#dlgForm");
  f.innerHTML = `<h2>Capture a page</h2>
    <p class="muted" style="margin-top:-6px">We'll load the page and take a full-length screenshot to comment on.</p>
    <label class="f"><span>Page address</span><input class="in" name="url" type="url" required placeholder="https://" value="${esc(p.url || "")}"></label>
    <label class="f"><span>Label (optional)</span><input class="in" name="title" maxlength="120" placeholder="Home page"></label>
    <label class="f"><span>Screen size</span><select class="in" name="viewport"><option value="desktop">Desktop (1440 px)</option><option value="tablet">Tablet (820 px)</option><option value="mobile">Mobile (390 px)</option></select></label>
    <div id="capProg" hidden><div class="bar" style="height:10px"><i id="capBar" style="width:0"></i></div><p class="muted tnum" id="capTxt" style="font-size:14px"></p></div>
    <p class="err" data-err></p>
    <div class="dlg-actions"><button type="button" class="btn" data-close-dlg>Cancel</button><button class="btn primary">Capture</button></div>`;
  f.onsubmit = async e => {
    e.preventDefault();
    let url = f.url.value.trim(); if (!url) return f.querySelector("[data-err]").textContent = "Enter the page address.";
    if (!/^https?:\/\//.test(url)) url = "https://" + url;
    const btn = f.querySelector("button.primary"); btn.disabled = true; f.querySelector("[data-err]").textContent = "";
    // usually 8–25 s: show progress after 1 s with an estimate
    const t0 = Date.now(), EST = 20000;
    const tick = setInterval(() => {
      const el = Date.now() - t0; if (el < 1000) return;
      $("#capProg").hidden = false;
      const pct = Math.min(95, el / EST * 100); $("#capBar").style.width = pct + "%";
      const left = Math.max(2, Math.round((EST - el) / 1000));
      $("#capTxt").textContent = el < EST ? `Loading the page and taking the screenshot… about ${left} s left` : "Taking a bit longer than usual (big page). Hang tight…";
    }, 250);
    const { data, error } = await sb.functions.invoke("capture", { body: { project_id: p.id, page_url: url, viewport: f.viewport.value, title: f.title.value.trim() } });
    clearInterval(tick);
    if (error || !data?.page) {
      let msg = "Couldn't capture that page.";
      try { const j = await error.context.json(); msg = j.error || msg; } catch {}
      $("#capProg").hidden = true; btn.disabled = false; f.querySelector("[data-err]").textContent = msg; return;
    }
    dlg.close(); toast("Page captured"); done(data.page);
  };
  dlg.showModal();
}

function uploadShot(p, done) {
  const inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/png,image/jpeg,image/webp";
  inp.onchange = async () => {
    const file = inp.files[0]; if (!file) return;
    if (file.size > 15e6) return toast("That image is over 15 MB.", true);
    const dims = await new Promise(res => { const i = new Image(); i.onload = () => res([i.naturalWidth, i.naturalHeight]); i.onerror = () => res([0, 0]); i.src = URL.createObjectURL(file); });
    const pageUrl = prompt("Which page is this? (web address)", p.url || "https://"); if (pageUrl === null) return;
    const ext = file.type.split("/")[1].replace("jpeg", "jpg");
    const path = `${p.id}/${crypto.randomUUID()}.${ext}`;
    toast("Uploading…");
    const up = await sb.storage.from("review-shots").upload(path, file, { contentType: file.type });
    if (up.error) return toast(friendly(up.error), true);
    const { data, error } = await sb.from("review_pages").insert({ project_id: p.id, page_url: /^https?:\/\//.test(pageUrl) ? pageUrl : "https://" + pageUrl, title: file.name.replace(/\.\w+$/, "").slice(0, 120), viewport: dims[0] && dims[0] < 600 ? "mobile" : dims[0] < 1100 ? "tablet" : "desktop", shot_path: path, shot_width: dims[0], shot_height: dims[1], created_by: me.id }).select().single();
    if (error) { await sb.storage.from("review-shots").remove([path]); return toast(friendly(error), true); }
    toast("Screenshot added"); done(data);
  };
  inp.click();
}

/* ---------- preview ---------- */
function tabPreview(body, p) {
  if (!p.url) { body.innerHTML = `<div class="empty">Add the website address to this project to preview it here.${isOwner ? ` <button class="btn small" data-edit-project>Add address</button>` : ""}</div>`; return; }
  const sizes = { desktop: "100%", tablet: "820px", mobile: "390px" };
  body.innerHTML = `<div class="pv" id="pv">
    <div class="pv-bar">
      <div class="seg" role="group" aria-label="Screen size">${Object.keys(sizes).map((k, i) => `<button data-size="${k}" aria-pressed="${i === 0}">${k[0].toUpperCase() + k.slice(1)}</button>`).join("")}</div>
      <button class="btn small" id="pvReload">Reload</button>
      <button class="btn small" id="pvFull">Full screen</button>
      <a class="btn small" href="${esc(p.url)}" target="_blank" rel="noopener">Open in new tab ↗</a>
      <span class="muted" style="font-size:13px;margin-left:auto">Blank? Some sites block previews inside other pages. Use "Open in new tab".</span>
    </div>
    <div class="pv-frame"><iframe id="pvFrame" src="${esc(p.url)}" title="Live preview of ${esc(p.name)}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer"></iframe></div>
  </div>`;
  body.querySelectorAll("[data-size]").forEach(b => b.onclick = () => { body.querySelectorAll("[data-size]").forEach(x => x.setAttribute("aria-pressed", x === b)); $("#pvFrame").style.width = sizes[b.dataset.size]; });
  $("#pvReload").onclick = () => { const f = $("#pvFrame"); f.src = f.src; };
  $("#pvFull").onclick = () => { const pv = $("#pv"); document.fullscreenElement ? document.exitFullscreen() : pv.requestFullscreen?.().catch(() => toast("Full screen isn't available here.", true)); };
  document.onfullscreenchange = () => { const b = $("#pvFull"); if (b) b.textContent = document.fullscreenElement ? "Exit full screen" : "Full screen"; };
}

/* ---------- people ---------- */
async function tabPeople(body, p) {
  const { data: people } = await sb.rpc("project_people", { p: p.id });
  current.people = people || [];
  body.innerHTML = `<div class="two">
    <div class="panel"><h2>On this project</h2>
      ${current.people.map(u => `<div class="row"><span class="av">${esc(initials(u.full_name || u.email))}</span><div style="flex:1;min-width:0"><b>${esc(u.full_name || "Invited (hasn't set a name)")}</b>${u.user_id === me.id ? " <span class='muted'>(you)</span>" : ""}<div class="muted" style="font-size:13px">${u.role === "owner" ? "Owner" : "Client"}${u.email ? " · " + esc(u.email) : ""}</div></div>
        ${isOwner && u.role !== "owner" ? `<button class="btn small ghost danger" data-remove="${u.user_id}">Remove</button>` : ""}</div>`).join("")}
    </div>
    ${isOwner ? `<form class="panel" id="inviteF"><h2>Invite someone</h2>
      <p class="muted" style="margin-top:-6px">They'll get an email to set a password, then see only this project. If they already have an account, they're added straight away.</p>
      <label class="f"><span>Name</span><input class="in" name="name" maxlength="80" autocomplete="off"></label>
      <label class="f"><span>Email</span><input class="in" name="email" type="email" required autocomplete="off"></label>
      <button class="btn primary">Send invite</button><p class="err" data-err></p></form>` : `<div class="panel"><h2>Need someone added?</h2><p class="muted">Ask Joey to invite them to this project.</p></div>`}
  </div>`;
  $("#inviteF")?.addEventListener("submit", async e => {
    e.preventDefault(); const f = e.target; const err = f.querySelector("[data-err]"); err.textContent = "";
    const email = f.email.value.trim(); if (!email) return err.textContent = "Enter their email.";
    busy(f, true);
    const { data, error } = await sb.functions.invoke("invite", { body: { email, full_name: f.name.value.trim(), project_id: p.id } });
    busy(f, false);
    if (error) { let msg = "Couldn't send the invite."; try { msg = (await error.context.json()).error || msg; } catch {} err.textContent = msg; return; }
    toast(data.invited ? "Invite sent to " + email : email + " already had an account, so they were added to the project");
    tabPeople(body, p);
  });
  body.querySelectorAll("[data-remove]").forEach(b => b.onclick = async () => {
    const u = current.people.find(x => x.user_id === b.dataset.remove);
    if (!confirm(`Remove ${u.full_name || u.email} from ${p.name}? They'll lose access to it.`)) return;
    const { error } = await sb.from("project_members").delete().eq("project_id", p.id).eq("user_id", u.user_id);
    if (error) return toast(friendly(error), true);
    toast("Removed"); tabPeople(body, p);
  });
}

/* ---------- activity ---------- */
async function tabActivity(body, p) {
  const stop = loading(body, skRows(8));
  const { data, error } = await sb.from("activity").select("*").eq("project_id", p.id).order("created_at", { ascending: false }).limit(200);
  stop();
  if (error) { body.innerHTML = `<p class="err">${esc(friendly(error))}</p>`; return; }
  const icon = k => ({ checklist: "✓", comment: "💬", reply: "↩", page: "🖼", project: "★", member: "👤" }[k] || "•");
  body.innerHTML = `<div class="panel" style="max-width:820px">${data.length ? data.map(a => `<div class="row"><span class="av" style="background:var(--night-2);color:var(--paper)">${icon(a.kind)}</span><div style="flex:1"><b>${esc(a.actor ? personName(a.actor) : "Studio")}</b> ${esc(a.summary)}</div><span class="muted tnum" style="font-size:13px;white-space:nowrap" title="${new Date(a.created_at).toLocaleString("en-AU")}">${ago(a.created_at)}</span></div>`).join("") : `<p class="muted">Nothing yet.</p>`}</div>`;
}

/* ================= EMAIL (owner) ================= */
const EVENTS = { comment_created: "Someone leaves feedback", comment_resolved: "Feedback is resolved", checklist_completed: "A checklist step is ticked off", project_live: "A project goes live", weekly_digest: "Every Monday morning (weekly update)" };
const RCPT = { project_clients: "The project's clients", owner: "Me (Joey)", everyone: "Clients and me" };
const VARS = ["name", "project", "project_url", "studio_link", "actor", "comment", "item", "done", "total", "percent", "open_comments", "week_summary"];
let mailStatus = null, mailPoll = null;

async function emailStatus(force) {
  if (mailStatus && !force) return mailStatus;
  const { data, error } = await sb.functions.invoke("email-worker", { body: { action: "status" } });
  return mailStatus = error ? { unreachable: true } : data;
}
function statusBanner(st) {
  if (!st) return `<div class="banner"><span class="sk" style="width:100%;height:20px"></span></div>`;
  if (st.unreachable) return `<div class="banner bad"><div>Couldn't check the email connection right now. Refresh to try again.</div></div>`;
  if (!st.configured) return `<div class="banner warn"><div><b>Gmail isn't connected yet.</b> Emails will wait in the queue (nothing is lost) and send as soon as it's connected.
    <ol><li>Turn on 2-Step Verification on your Google account.</li><li>Create an App Password at myaccount.google.com/apppasswords.</li><li>Add it to Supabase as the secrets <code>GMAIL_USER</code> and <code>GMAIL_APP_PASSWORD</code>. Never paste it into a chat.</li></ol></div></div>`;
  if (!st.ok) return `<div class="banner bad"><div><b>Gmail login failed.</b> ${esc(st.error || "")}${st.from ? ` (GMAIL_USER is set to <b>${esc(st.from)}</b>)` : ""}</div></div>`;
  return `<div class="banner good"><div>✓ Sending from <b>${esc(st.from)}</b> through ${esc(st.provider || "Gmail")}${st.replyTo ? `, with replies going to <b>${esc(st.replyTo)}</b>` : ""}. ${st.provider === "iCloud Mail" ? "iCloud allows about 1,000 emails a day." : "Gmail allows about 500 emails a day."}</div></div>`;
}

async function viewEmail(main, tab) {
  clearInterval(mailPoll);
  crumbs([["Home", "#/"], ["Email", ""]]);
  const tabs = [["inbox", "Inbox"], ["outbox", "Sent & queued"], ["compose", "Write an email"], ["automations", "Automations"], ["templates", "Templates"]];
  main.innerHTML = `<div class="page-head"><div><p class="mono muted">Owner only</p><h1>Email</h1></div></div>
    <div id="mailBanner">${statusBanner(mailStatus)}</div>
    <nav class="etabs">${tabs.map(([k, v]) => `<a href="#/email/${k}" ${k === tab ? 'aria-current="page"' : ""}>${v}</a>`).join("")}</nav>
    <div id="mailBody"></div>`;
  if (!mailStatus) emailStatus().then(st => { const b = $("#mailBanner"); if (b) b.innerHTML = statusBanner(st); });
  const body = $("#mailBody");
  ({ inbox: mailInbox, outbox: mailOutbox, compose: mailCompose, automations: mailAutomations, templates: mailTemplates }[tab] || mailInbox)(body);
}


async function mailInbox(body) {
  const stop = loading(body, skRows(6));
  const { data, error } = await sb.from("inbox_messages").select("*").order("created_at", { ascending: false }).limit(200);
  stop();
  if (error) { body.innerHTML = `<p class="err">${esc(friendly(error))}</p>`; return; }
  const msgs = data;
  function render() {
    const unread = msgs.filter(m => !m.read).length;
    body.innerHTML = `<p class="muted" style="margin:0 0 14px">Messages people send from the contact form on your website. Each one is also emailed to you${unread ? ` · <b style="color:var(--paper)">${unread} new</b>` : ""}.</p>
      ${msgs.map(m => `<details class="mail" data-id="${m.id}"><summary>
        <span class="chip ${m.read ? "" : "queued"}">${m.read ? "read" : "new"}</span>
        <span style="min-width:0"><div class="subj">${esc(m.name)} · ${esc(m.kind)}</div><div class="to">${esc(m.email)}</div></span>
        <span class="muted when tnum" style="font-size:13px" title="${new Date(m.created_at).toLocaleString("en-AU")}">${ago(m.created_at)}</span></summary>
        <pre>${esc(m.message)}</pre>
        <div style="padding:0 14px 12px;display:flex;gap:8px;flex-wrap:wrap"><a class="btn small primary" href="mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent("Re: " + m.kind)}">Reply by email</a>
        <button class="btn small" data-toggle="${m.id}">${m.read ? "Mark as new" : "Mark as read"}</button><button class="btn small ghost danger" data-del="${m.id}">Delete</button></div>
      </details>`).join("") || `<div class="empty">No messages yet. When someone uses the contact form on your site, it shows up here.</div>`}`;
  }
  render();
  async function setRead(m, v) { const prev = m.read; m.read = v; render(); const { error } = await sb.from("inbox_messages").update({ read: v }).eq("id", m.id); if (error) { m.read = prev; render(); toast("Couldn't update that.", true); } }
  body.onclick = async e => {
    const t = e.target.closest("[data-toggle]"), d = e.target.closest("[data-del]");
    if (t) { const m = msgs.find(x => String(x.id) === t.dataset.toggle); return setRead(m, !m.read); }
    if (d) { const m = msgs.find(x => String(x.id) === d.dataset.del); if (!confirm(`Delete the message from ${m.name}? This can't be undone.`)) return;
      const { error } = await sb.from("inbox_messages").delete().eq("id", m.id); if (error) return toast(friendly(error), true); msgs.splice(msgs.indexOf(m), 1); render(); toast("Deleted"); }
  };
  // opening a new message marks it read
  body.addEventListener("toggle", e => { const det = e.target; if (det.tagName !== "DETAILS" || !det.open) return; const m = msgs.find(x => String(x.id) === det.dataset.id); if (m && !m.read) { m.read = true; sb.from("inbox_messages").update({ read: true }).eq("id", m.id).then(() => {}); const c = det.querySelector(".chip"); c.textContent = "read"; c.className = "chip"; const tb = det.querySelector("[data-toggle]"); if (tb) tb.textContent = "Mark as new"; } }, true);
}

async function mailOutbox(body) {
  let filter = "all";
  const stop = loading(body, skRows(8));
  async function load() {
    const { data, error } = await sb.from("email_messages").select("id,to_email,to_name,subject,body,status,error,attempts,max_attempts,send_after,sent_at,created_at,automation_id,project_id").order("created_at", { ascending: false }).limit(200);
    return error ? (toast(friendly(error), true), []) : data;
  }
  let mails = await load(); stop();
  function render() {
    const shown = mails.filter(m => filter === "all" || m.status === filter || (filter === "queued" && m.status === "sending"));
    const counts = s => mails.filter(m => m.status === s || (s === "queued" && m.status === "sending")).length;
    body.innerHTML = `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:14px">
      <div class="seg" role="group" aria-label="Filter">${[["all", "All", mails.length], ["queued", "Waiting", counts("queued")], ["sent", "Sent", counts("sent")], ["failed", "Failed", counts("failed")]].map(([k, v, n]) => `<button data-f="${k}" aria-pressed="${filter === k}">${v} ${n}</button>`).join("")}</div>
      <button class="btn small" id="sendNow" ${counts("queued") ? "" : "disabled"}>Send waiting emails now</button>
      <a class="btn small primary" href="#/email/compose" style="margin-left:auto">Write an email</a></div>
      ${shown.map(m => `<details class="mail"><summary>
        <span class="chip ${m.status}">${m.status === "queued" && new Date(m.send_after) > new Date() ? "retrying" : m.status}</span>
        <span style="min-width:0"><div class="subj">${esc(m.subject)}</div><div class="to">To ${esc(m.to_name ? m.to_name + " <" + m.to_email + ">" : m.to_email)}${m.automation_id ? " · automation" : ""}</div></span>
        <span class="muted when tnum" style="font-size:13px" title="${new Date(m.created_at).toLocaleString("en-AU")}">${m.sent_at ? "sent " + ago(m.sent_at) : ago(m.created_at)}</span></summary>
        ${m.error ? `<p class="err" style="padding:0 14px">${esc(m.error)} (try ${m.attempts} of ${m.max_attempts}${m.status === "queued" ? ", next try " + new Date(m.send_after).toLocaleTimeString("en-AU", { hour: "numeric", minute: "2-digit" }) : ""})</p>` : ""}
        <pre>${esc(m.body)}</pre>
        <div style="padding:0 14px 12px;display:flex;gap:8px">${["failed", "cancelled"].includes(m.status) ? `<button class="btn small" data-retry="${m.id}">Try again</button>` : ""}${m.status === "queued" ? `<button class="btn small ghost danger" data-cancel="${m.id}">Cancel</button>` : ""}</div>
      </details>`).join("") || `<div class="empty">${mails.length ? "Nothing here." : "No emails yet. Write one, or switch on an automation."}</div>`}`;
  }
  render();
  body.onclick = async e => {
    const f = e.target.closest("[data-f]"); if (f) { filter = f.dataset.f; return render(); }
    const r = e.target.closest("[data-retry]"), c = e.target.closest("[data-cancel]");
    if (r || c) {
      const id = (r || c).dataset[r ? "retry" : "cancel"];
      const { error } = await sb.from("email_messages").update({ status: r ? "queued" : "cancelled" }).eq("id", id);
      if (error) return toast(friendly(error), true);
      if (r) await kickWorker();
      mails = await load(); render(); return;
    }
    if (e.target.id === "sendNow") { e.target.disabled = true; e.target.textContent = "Sending…"; await kickWorker(true); mails = await load(); render(); }
  };
  // refresh while anything is waiting
  mailPoll = setInterval(async () => { if (!document.body.contains(body)) return clearInterval(mailPoll); if (mails.some(m => m.status === "queued" || m.status === "sending")) { mails = await load(); if (!body.querySelector("details[open]")) render(); } }, 10000);
}

async function kickWorker(report) {
  const { data, error } = await sb.functions.invoke("email-worker", { body: { action: "process" } });
  if (error) { toast("Couldn't reach the email service.", true); return; }
  if (!report) return data;
  if (data.note) toast(data.note, true);
  else toast(data.sent || data.failed ? `${data.sent} sent${data.failed ? ", " + data.failed + " failed (will retry)" : ""}` : "Nothing waiting to send");
  return data;
}

async function mailCompose(body) {
  const stop = loading(body, skRows(6));
  const [{ data: projects }, { data: tpls }] = await Promise.all([sb.rpc("my_projects"), sb.from("email_templates").select("*").order("name")]);
  stop();
  body.innerHTML = `<form class="panel" id="compose" style="max-width:760px">
    <label class="f"><span>About a project (optional: fills in project details)</span><select class="in" name="project"><option value="">No project</option>${projects.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join("")}</select></label>
    <div id="rcpts"></div>
    <label class="f"><span>Other recipients (comma-separated emails)</span><input class="in" name="extra" placeholder="name@example.com"></label>
    <label class="f"><span>Start from a template</span><select class="in" name="tpl"><option value="">Blank</option>${tpls.map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join("")}</select></label>
    <label class="f"><span>Subject</span><input class="in" name="subject" maxlength="200" required></label>
    <label class="f"><span>Message</span><textarea class="in" name="body" style="min-height:220px" maxlength="20000" required></textarea></label>
    <div class="vars" aria-label="Insert a placeholder">${VARS.slice(0, 5).map(v => `<button type="button" data-var="${v}">{{${v}}}</button>`).join("")}</div>
    <p class="err" data-err></p>
    <div class="dlg-actions" style="justify-content:flex-start"><button class="btn primary">Send</button><span class="muted" id="sendInfo" style="font-size:14px;align-self:center"></span></div>
  </form>`;
  const f = $("#compose"); let people = [];
  f.project.onchange = async () => {
    people = [];
    if (f.project.value) { const { data } = await sb.rpc("project_people", { p: f.project.value }); people = (data || []).filter(u => u.email && u.user_id !== me.id); }
    $("#rcpts").innerHTML = people.length ? `<p class="muted" style="font-size:14px;margin:0 0 6px">People on this project</p><div class="checks">${people.map(u => `<label><input type="checkbox" value="${u.user_id}" checked> ${esc(u.full_name || u.email)} <span class="muted">${esc(u.email)}</span></label>`).join("")}</div>` : f.project.value ? `<p class="muted" style="font-size:14px">No clients on this project yet.</p>` : "";
  };
  f.tpl.onchange = () => { const t = tpls.find(x => x.id === f.tpl.value); if (t) { f.subject.value = t.subject; f.body.value = t.body; } };
  f.querySelector(".vars").onclick = e => { const v = e.target.dataset.var; if (!v) return; const ta = f.body, i = ta.selectionStart ?? ta.value.length; ta.setRangeText(`{{${v}}}`, i, ta.selectionEnd ?? i, "end"); ta.focus(); };
  f.onsubmit = async e => {
    e.preventDefault(); const err = f.querySelector("[data-err]"); err.textContent = "";
    const list = [...f.querySelectorAll(".checks input:checked")].map(i => people.find(u => u.user_id === i.value)).map(u => ({ email: u.email, name: u.full_name || "" }));
    for (const x of f.extra.value.split(/[,;\s]+/).filter(Boolean)) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x)) return err.textContent = `"${x}" doesn't look like an email address.`;
      if (!list.some(l => l.email.toLowerCase() === x.toLowerCase())) list.push({ email: x, name: "" });
    }
    if (!list.length) return err.textContent = "Add at least one recipient.";
    if (!f.subject.value.trim() || !f.body.value.trim()) return err.textContent = "Write a subject and a message.";
    const p = projects.find(x => x.id === f.project.value);
    const base = p ? { project: p.name, project_url: p.url || "", studio_link: APP_URL + "#/p/" + p.id, done: p.items_done, total: p.items_total, percent: p.items_total ? Math.round(p.items_done / p.items_total * 100) : 0, open_comments: p.open_feedback } : {};
    const render = (t, vars) => t.replace(/\{\{\s*(\w+)\s*\}\}/g, (m, k) => vars[k] ?? "");
    const rows = list.map(r => { const vars = { ...base, name: r.name || r.email.split("@")[0] }; return { to_email: r.email, to_name: r.name || null, subject: render(f.subject.value.trim(), vars).slice(0, 200), body: render(f.body.value, vars), project_id: p?.id || null, created_by: me.id }; });
    busy(f, true);
    const { error } = await sb.from("email_messages").insert(rows);
    if (error) { busy(f, false); return err.textContent = friendly(error); }
    $("#sendInfo").textContent = "Queued. Sending…";
    const res = await kickWorker();
    busy(f, false);
    toast(res?.note ? "Queued. It'll send once Gmail is connected." : `Sent to ${list.length} ${list.length === 1 ? "person" : "people"}`);
    location.hash = "#/email/outbox";
  };
}

async function mailTemplates(body) {
  const stop = loading(body, skRows(5));
  const { data: tpls } = await sb.from("email_templates").select("*").order("name"); stop();
  body.innerHTML = `<div style="display:flex;justify-content:flex-end;margin-bottom:12px"><button class="btn small primary" id="newTpl">+ New template</button></div>
    ${tpls.map(t => `<div class="mail"><summary style="display:grid;grid-template-columns:1fr auto;cursor:default"><span style="min-width:0"><div class="subj">${esc(t.name)}</div><div class="to">${esc(t.subject)}</div></span><button class="btn small" data-edit="${t.id}">Edit</button></summary></div>`).join("") || `<div class="empty">No templates yet.</div>`}`;
  $("#newTpl").onclick = () => tplDialog(null, () => mailTemplates(body));
  body.onclick = e => { const id = e.target.closest("[data-edit]")?.dataset.edit; if (id) tplDialog(tpls.find(t => t.id === id), () => mailTemplates(body)); };
}
function tplDialog(t, done) {
  const f = $("#dlgForm");
  f.innerHTML = `<h2>${t ? "Edit template" : "New template"}</h2>
    <label class="f"><span>Name</span><input class="in" name="name" maxlength="80" value="${esc(t?.name)}"></label>
    <label class="f"><span>Subject</span><input class="in" name="subject" maxlength="200" value="${esc(t?.subject)}"></label>
    <label class="f"><span>Message</span><textarea class="in" name="body" style="min-height:200px" maxlength="20000">${esc(t?.body)}</textarea></label>
    <div class="vars">${VARS.map(v => `<button type="button" data-var="${v}">{{${v}}}</button>`).join("")}</div>
    <p class="err" data-err></p>
    <div class="dlg-actions">${t ? `<button type="button" class="btn danger" id="delTpl" style="margin-right:auto">Delete</button>` : ""}<button type="button" class="btn" data-close-dlg>Cancel</button><button class="btn primary">Save</button></div>`;
  f.querySelector(".vars").onclick = e => { const v = e.target.dataset.var; if (!v) return; const ta = f.body, i = ta.selectionStart ?? ta.value.length; ta.setRangeText(`{{${v}}}`, i, ta.selectionEnd ?? i, "end"); ta.focus(); };
  f.onsubmit = async e => {
    e.preventDefault(); const row = { name: f.name.value.trim(), subject: f.subject.value.trim(), body: f.body.value, updated_at: new Date().toISOString() };
    if (!row.name || !row.subject || !row.body.trim()) return f.querySelector("[data-err]").textContent = "Fill in the name, subject and message.";
    const { error } = t ? await sb.from("email_templates").update(row).eq("id", t.id) : await sb.from("email_templates").insert(row);
    if (error) return f.querySelector("[data-err]").textContent = friendly(error);
    dlg.close(); toast("Template saved"); done();
  };
  $("#delTpl")?.addEventListener("click", async () => {
    if (!confirm(`Delete the "${t.name}" template?`)) return;
    const { error } = await sb.from("email_templates").delete().eq("id", t.id);
    if (error) return f.querySelector("[data-err]").textContent = /foreign key/i.test(error.message) ? "An automation uses this template. Change or delete that automation first." : friendly(error);
    dlg.close(); toast("Template deleted"); done();
  });
  dlg.showModal();
}

async function mailAutomations(body) {
  const stop = loading(body, skRows(5));
  const [{ data: autos }, { data: tpls }, { data: projects }] = await Promise.all([
    sb.from("automations").select("*").order("created_at"), sb.from("email_templates").select("id,name").order("name"), sb.rpc("my_projects")]);
  stop();
  const tName = id => tpls.find(t => t.id === id)?.name || "–";
  const pName = id => id ? (projects.find(p => p.id === id)?.name || "–") : "All projects";
  body.innerHTML = `<p class="muted" style="margin:0 0 14px;max-width:70ch">Automations send emails by themselves when something happens. Each person gets each email once: ticking the same step twice in a day, for example, won't send twice. Failed sends retry up to 3 times (after 4 and 16 minutes).</p>
    <div style="display:flex;justify-content:flex-end;margin-bottom:12px"><button class="btn small primary" id="newAuto">+ New automation</button></div>
    ${autos.map(a => `<div class="panel auto" style="margin-bottom:10px;padding:16px">
      <button class="switch" role="switch" aria-checked="${a.enabled}" aria-label="${esc(a.name)}: ${a.enabled ? "on" : "off"}" data-toggle="${a.id}"></button>
      <div style="min-width:0"><b>${esc(a.name)}</b><div class="muted" style="font-size:14px"><b style="color:var(--paper);font-weight:600">When:</b> ${esc(EVENTS[a.event])} · <b style="color:var(--paper);font-weight:600">Email:</b> ${esc(RCPT[a.recipients])} · <b style="color:var(--paper);font-weight:600">Template:</b> ${esc(tName(a.template_id))} · ${esc(pName(a.project_id))}${a.last_fired_at ? " · last ran " + ago(a.last_fired_at) : ""}</div></div>
      <button class="btn small" data-edit="${a.id}">Edit</button></div>`).join("") || `<div class="empty">No automations yet.</div>`}`;
  body.onclick = async e => {
    const tg = e.target.closest("[data-toggle]");
    if (tg) {
      const a = autos.find(x => x.id === tg.dataset.toggle); a.enabled = !a.enabled; tg.setAttribute("aria-checked", a.enabled);
      const { error } = await sb.from("automations").update({ enabled: a.enabled }).eq("id", a.id);
      if (error) { a.enabled = !a.enabled; tg.setAttribute("aria-checked", a.enabled); toast("Couldn't change that.", true); } else toast(a.enabled ? "Turned on" : "Turned off");
      return;
    }
    const id = e.target.closest("[data-edit]")?.dataset.edit; if (id) autoDialog(autos.find(a => a.id === id), tpls, projects, () => mailAutomations(body));
    if (e.target.id === "newAuto") autoDialog(null, tpls, projects, () => mailAutomations(body));
  };
}
function autoDialog(a, tpls, projects, done) {
  const f = $("#dlgForm"), opt = (obj, v) => Object.entries(obj).map(([k, l]) => `<option value="${k}" ${v === k ? "selected" : ""}>${esc(l)}</option>`).join("");
  f.innerHTML = `<h2>${a ? "Edit automation" : "New automation"}</h2>
    <label class="f"><span>Name</span><input class="in" name="name" maxlength="80" value="${esc(a?.name)}"></label>
    <label class="f"><span>When</span><select class="in" name="event">${opt(EVENTS, a?.event)}</select></label>
    <label class="f"><span>Email</span><select class="in" name="recipients">${opt(RCPT, a?.recipients || "project_clients")}</select></label>
    <label class="f"><span>Using template</span><select class="in" name="template_id">${tpls.map(t => `<option value="${t.id}" ${a?.template_id === t.id ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select></label>
    <label class="f"><span>For</span><select class="in" name="project_id"><option value="">All projects</option>${projects.map(p => `<option value="${p.id}" ${a?.project_id === p.id ? "selected" : ""}>${esc(p.name)}</option>`).join("")}</select></label>
    <p class="muted" style="font-size:13px;margin-top:-4px">The person who caused the event is never emailed about their own action.</p>
    <p class="err" data-err></p>
    <div class="dlg-actions">${a ? `<button type="button" class="btn danger" id="delAuto" style="margin-right:auto">Delete</button>` : ""}<button type="button" class="btn" data-close-dlg>Cancel</button><button class="btn primary">Save</button></div>`;
  f.onsubmit = async e => {
    e.preventDefault();
    if (!tpls.length) return f.querySelector("[data-err]").textContent = "Make a template first.";
    const row = { name: f.name.value.trim() || EVENTS[f.event.value], event: f.event.value, recipients: f.recipients.value, template_id: f.template_id.value, project_id: f.project_id.value || null };
    const { error } = a ? await sb.from("automations").update(row).eq("id", a.id) : await sb.from("automations").insert({ ...row, enabled: false });
    if (error) return f.querySelector("[data-err]").textContent = friendly(error);
    dlg.close(); toast(a ? "Saved" : "Created. Switch it on when you're ready"); done();
  };
  $("#delAuto")?.addEventListener("click", async () => {
    if (!confirm(`Delete "${a.name}"? Emails it already sent stay in the history.`)) return;
    const { error } = await sb.from("automations").delete().eq("id", a.id);
    if (error) return toast(friendly(error), true);
    dlg.close(); toast("Deleted"); done();
  });
  dlg.showModal();
}

/* ================= DOMAIN FINDER (owner) ================= */
// Vercel list prices in USD for 1 year, read from Vercel on 4 Dec 2026. Premium names can cost more.
const TLD_PRICES = { com: [12.03, 12.03], net: [13.5, 13.5], app: [9.99, 15], dev: [9.99, 13], studio: [21.99, 45], io: [14.99, 46], co: [2.99, 24.8], site: [1.49, 27], xyz: [1.99, 14.29], design: [19.99, 56.25] };
const PRICES_CHECKED = "4 Dec 2026";
// ===== SOCIALS: Life Dashboard on Instagram and TikTok, through Zernio (server function "socials") =====
const SO_TABS = [["overview", "Overview"], ["posts", "Posts"], ["calendar", "Calendar"], ["messages", "Messages"], ["comments", "Comments"]];
const SO_PLAT = { instagram: "Instagram", tiktok: "TikTok" };
let soCache = null, soCacheAt = 0;
async function soApi(action, extra = {}) {
  const { data, error } = await sb.functions.invoke("socials", { body: { action, ...extra } });
  if (error) throw error;
  if (data?.error) throw new Error(data.error);
  return data;
}
async function soOverview(force) {
  if (!force && soCache && Date.now() - soCacheAt < 60000) return soCache;
  soCache = await soApi("overview"); soCacheAt = Date.now();
  return soCache;
}
const soChip = p => `<span class="chip so-${esc(p)}">${esc(SO_PLAT[p] || p)}</span>`;
const soWhen = d => { if (!d) return ""; const t = new Date(d); return t.toLocaleString("en-AU", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }); };
const soAgo = d => { if (!d) return ""; const s = (Date.now() - new Date(d)) / 1000; if (s < 60) return "just now"; if (s < 3600) return `${Math.floor(s / 60)} min ago`; if (s < 86400) return `${Math.floor(s / 3600)} h ago`; return new Date(d).toLocaleDateString("en-AU", { day: "numeric", month: "short" }); };
const soLine = s => esc(String(s || "").split("\n").find(l => l.trim()) || "(no caption)");
function soSetup(body) {
  body.innerHTML = `<section class="panel" style="max-width:760px"><h2>Connect Zernio</h2>
    ${help("One step and Socials fills in. The key is kept on your Studio's server, never in the page.")}
    <ol class="so-steps">
      <li>Open <a href="https://zernio.com/dashboard/api-keys" target="_blank" rel="noopener">Zernio API keys ↗</a> and press <b>Create API key</b>. Copy it (it starts with <code>sk_</code>).</li>
      <li>Open <a href="https://supabase.com/dashboard/project/ibywsbylarojlgycmeoy/functions/secrets" target="_blank" rel="noopener">your Studio's secrets ↗</a>, add a secret called <code>ZERNIO_API_KEY</code> and paste the key as its value.</li>
      <li>Come back and press <b>Check again</b>.</li>
    </ol>
    <button class="btn primary" id="soRetry">Check again</button></section>`;
  $("#soRetry").onclick = () => { soCache = null; route(); };
}
async function viewSocials(main, tab) {
  tab = SO_TABS.some(([k]) => k === tab) ? tab : "overview";
  crumbs([["Home", "#/"], ["Socials", tab === "overview" ? "" : "#/socials"], ...(tab === "overview" ? [] : [[SO_TABS.find(([k]) => k === tab)[1], ""]])]);
  main.innerHTML = `<div class="page-head"><div><p class="mono muted">Life Dashboard · Instagram and TikTok</p><h1>Socials</h1></div>
    <div class="quick" style="margin:0"><button class="btn small" id="soRefresh">Refresh</button><a class="btn small" href="https://www.instagram.com/lifedashboard1/" target="_blank" rel="noopener">Instagram ↗</a><a class="btn small" href="https://www.tiktok.com/@life..dashboard" target="_blank" rel="noopener">TikTok ↗</a></div></div>
    <nav class="tabs" aria-label="Socials sections">${SO_TABS.map(([k, v]) => `<a href="#/socials${k === "overview" ? "" : "/" + k}" ${k === tab ? 'aria-current="page"' : ""}>${v}<b class="n" data-so="${k}" hidden></b></a>`).join("")}</nav>
    <div id="soBody"></div>`;
  const body = $("#soBody");
  $("#soRefresh").onclick = () => { soCache = null; route(); };
  const stop = loading(body, `<div class="kpis">${Array.from({ length: 4 }, () => `<div class="sk" style="height:120px"></div>`).join("")}</div>${skRows(4)}`);
  let O;
  try { O = await soOverview(); } catch (e) { stop(); body.innerHTML = `<p class="err">${esc(friendly(e))}</p>`; return; }
  stop();
  if (O.needsKey) return soSetup(body);
  const badge = (k, n) => { const b = $(`[data-so="${k}"]`); if (b && n) { b.hidden = false; b.textContent = n; } };
  badge("messages", O.unread); badge("comments", O.comments);
  if (tab === "overview") return soOverviewTab(body, O);
  if (tab === "posts") return soPostsTab(body, O);
  if (tab === "calendar") return soCalendarTab(body, O);
  if (tab === "messages") return soMessagesTab(body);
  if (tab === "comments") return soCommentsTab(body);
}
function soOverviewTab(body, O) {
  const P = O.published || [];
  const sum = k => P.reduce((a, p) => a + (p[k] || 0), 0);
  const followers = (O.accounts || []).reduce((a, x) => a + (x.followers || 0), 0);
  const nDays = ($("#main")?.clientWidth || 900) < 560 ? 14 : 30, since = new Date(Date.now() - (nDays - 1) * 864e5);
  const byDay = Array.from({ length: nDays }, (_, i) => { const d = new Date(since.getTime() + i * 864e5).toISOString().slice(0, 10); return { d, views: 0 }; });
  for (const p of P) { const d = String(p.at || "").slice(0, 10); const r = byDay.find(x => x.d === d); if (r) r.views += p.views || 0; }
  const next = (O.queue || []).filter(q => q.status === "scheduled" && new Date(q.at) > new Date()).sort((a, b) => new Date(a.at) - new Date(b.at))[0];
  const top = [...P].sort((a, b) => b.views - a.views).slice(0, 5);
  body.innerHTML = `
    <div class="kpis k4">
      ${kpi("#/socials", "Followers", fmt(followers), "Instagram and TikTok together")}
      ${kpi("#/socials/posts", "Views", fmt(sum("views")), `${P.length} post${P.length === 1 ? "" : "s"} in the last 90 days`)}
      ${kpi("#/socials/posts", "Likes and comments", fmt(sum("likes") + sum("comments")), `${fmt(sum("shares"))} shares · ${fmt(sum("saves"))} saves`)}
      ${kpi("#/socials/messages", "Unread messages", fmt(O.unread || 0), O.comments ? `${fmt(O.comments)} comments on your posts` : "Inbox is clear", "", O.unread > 0)}
    </div>
    <div class="so-accts">${(O.accounts || []).map(a => `<div class="panel so-acct">
      ${a.picture ? `<img src="${esc(a.picture)}" alt="" width="52" height="52" loading="lazy" referrerpolicy="no-referrer">` : `<span class="so-av">${esc((a.username || "?")[0].toUpperCase())}</span>`}
      <div style="min-width:0"><b>@${esc(a.username)}</b><div>${soChip(a.platform)}${a.active ? "" : ` <span class="chip failed">Reconnect in Zernio</span>`}</div></div>
      <div class="so-fig"><span class="tnum">${a.followers == null ? "–" : fmt(a.followers)}</span><small>followers${a.growth ? ` · ${a.growth > 0 ? "+" : ""}${fmt(a.growth)}` : ""}</small></div></div>`).join("") || `<p class="muted">No Instagram or TikTok account is connected in Zernio.</p>`}</div>
    <section class="panel chart-panel"><div class="panel-h"><div><h2>Views per day</h2>${help(`Views of the posts published on each day, last ${nDays} days. Zernio refreshes these about once an hour.`)}</div></div>
      ${barChart(byDay, "views", { label: "Views per day", unit: "views", h: 180 })}</section>
    <section class="panel so-nextp"><div><p class="kpi-l">Next up</p>
        ${next ? `<p><b>${soLine(next.content)}</b> ${soChip(next.platform)}</p><p class="mono" style="color:var(--sun);margin:0">${esc(soWhen(next.at))}</p>` : `<p class="muted" style="margin:6px 0 0">Nothing scheduled right now. A new video goes out by itself every Tuesday and Friday at 6 pm Brisbane time.</p>`}</div>
        <a class="btn small" href="#/socials/calendar">Open the calendar</a></section>
    <section class="panel"><h2>Best posts</h2>${help("Your posts with the most views in the last 90 days. Tap one to open it.")}
      ${top.length ? top.map(soPostRow).join("") : `<p class="muted">Nothing posted yet.</p>`}</section>
    ${O.lastSync ? `<p class="muted" style="font-size:13px">Stats last updated ${esc(soAgo(O.lastSync))}.</p>` : ""}`;
}
function soPostRow(p) {
  return `<a class="so-post" href="${esc(p.url || "#/socials/posts")}" ${p.url ? 'target="_blank" rel="noopener"' : ""}>
    ${p.thumb ? `<img src="${esc(p.thumb)}" alt="" width="54" height="72" loading="lazy" referrerpolicy="no-referrer">` : `<span class="so-thumb"></span>`}
    <span class="so-cap"><b>${soLine(p.content)}</b><small>${soChip(p.platform)} ${esc(soWhen(p.at))}</small></span>
    <span class="so-n tnum"><b>${fmt(p.views)}</b><small>views</small></span>
    <span class="so-n tnum"><b>${fmt(p.likes)}</b><small>likes</small></span>
    <span class="so-n tnum hide-sm"><b>${fmt(p.comments)}</b><small>comments</small></span>
    <span class="so-n tnum hide-sm"><b>${fmt(p.shares)}</b><small>shares</small></span></a>`;
}
function soPostsTab(body, O) {
  let plat = "all", sort = "date";
  const draw = () => {
    const list = (O.published || []).filter(p => plat === "all" || p.platform === plat).sort((a, b) => sort === "views" ? b.views - a.views : new Date(b.at) - new Date(a.at));
    $("#soList").innerHTML = list.length ? list.map(soPostRow).join("") : `<div class="empty">No posts here yet.</div>`;
  };
  body.innerHTML = `<div class="so-bar">
      <div class="seg" role="group" aria-label="Platform">${[["all", "All"], ["instagram", "Instagram"], ["tiktok", "TikTok"]].map(([k, v]) => `<button data-p="${k}" aria-pressed="${k === plat}">${v}</button>`).join("")}</div>
      <div class="seg" role="group" aria-label="Sort">${[["date", "Newest"], ["views", "Most views"]].map(([k, v]) => `<button data-s="${k}" aria-pressed="${k === sort}">${v}</button>`).join("")}</div></div>
    <section class="panel" id="soList"></section>
    ${help("Posts from the last 90 days. Tap one to open it on Instagram or TikTok.")}`;
  body.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { plat = b.dataset.p; body.querySelectorAll("[data-p]").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
  body.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { sort = b.dataset.s; body.querySelectorAll("[data-s]").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
  draw();
}
function soCalendarTab(body, O) {
  const items = [...(O.queue || [])];
  for (const p of O.published || []) if (!items.some(q => q.url && q.url === p.url)) items.push({ ...p, status: "published" });
  const now = new Date(), start = new Date(now.getFullYear(), now.getMonth(), 1);
  let month = 0;
  const draw = () => {
    const m0 = new Date(start.getFullYear(), start.getMonth() + month, 1), days = new Date(m0.getFullYear(), m0.getMonth() + 1, 0).getDate();
    const lead = (m0.getDay() + 6) % 7, key = d => d.toLocaleDateString("en-CA");
    const by = {}; for (const it of items) if (it.at) (by[key(new Date(it.at))] ||= []).push(it);
    const cells = [];
    for (let i = 0; i < lead; i++) cells.push(`<div class="so-day pad"></div>`);
    for (let d = 1; d <= days; d++) {
      const dt = new Date(m0.getFullYear(), m0.getMonth(), d), list = by[key(dt)] || [], today = key(dt) === key(now);
      const auto = !list.length && dt > now && (dt.getDay() === 2 || dt.getDay() === 5);
      cells.push(`<div class="so-day ${today ? "today" : ""}"><span class="d">${d}</span>${list.map(it => `<span class="so-ev ${esc(it.status)}" title="${esc(SO_PLAT[it.platform] || it.platform)} · ${esc(it.status)}">${it.platform === "tiktok" ? "TT" : "IG"} ${soLine(it.content)}</span>`).join("")}${auto ? `<span class="so-ev auto">Auto video · 6 pm</span>` : ""}</div>`);
    }
    $("#soCal").innerHTML = `<div class="so-calh"><button class="btn small" id="soPrev" aria-label="Previous month">‹</button><b>${m0.toLocaleDateString("en-AU", { month: "long", year: "numeric" })}</b><button class="btn small" id="soNext" aria-label="Next month">›</button></div>
      <div class="so-grid">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(w => `<div class="so-wd">${w}</div>`).join("")}${cells.join("")}</div>`;
    $("#soPrev").onclick = () => { month--; draw(); }; $("#soNext").onclick = () => { month++; draw(); };
  };
  const upcoming = items.filter(it => it.status === "scheduled" && new Date(it.at) > now).sort((a, b) => new Date(a.at) - new Date(b.at));
  body.innerHTML = `<section class="panel" id="soCal"></section>
    <section class="panel"><h2>Coming up</h2>
      ${upcoming.length ? upcoming.map(it => `<div class="row"><span class="mono" style="min-width:150px;color:var(--sun)">${esc(soWhen(it.at))}</span><span style="flex:1;min-width:0">${soLine(it.content)}</span>${soChip(it.platform)}</div>`).join("") : `<p class="muted">Nothing scheduled. The next automatic video is made and posted on the next Tuesday or Friday at 6 pm.</p>`}
      <p class="help"><span class="so-ev published">Posted</span> <span class="so-ev scheduled">Scheduled</span> <span class="so-ev auto">Automatic video (made on the day)</span></p></section>`;
  draw();
}
async function soMessagesTab(body) {
  body.innerHTML = `<div class="so-inbox"><div class="panel so-list" id="soConvs">${skRows(4)}</div><div class="panel so-thread" id="soThread"><p class="muted">Pick a conversation.</p></div></div>
    ${help("Instagram DMs show here. TikTok doesn't let apps read or send DMs, so answer those in the TikTok app.")}`;
  let convs = [];
  try { convs = (await soApi("conversations")).data || []; } catch (e) { $("#soConvs").innerHTML = `<p class="err">${esc(friendly(e))}</p>`; return; }
  if (!convs.length) { $("#soConvs").innerHTML = `<div class="empty">No messages yet. When someone DMs @lifedashboard1 it shows up here.</div>`; return; }
  $("#soConvs").innerHTML = convs.map((c, i) => `<button class="so-conv" data-i="${i}">
    <span class="av">${esc((c.participantName || c.participantUsername || "?")[0].toUpperCase())}</span>
    <span style="min-width:0;flex:1"><b>${esc(c.participantName || c.participantUsername || "Someone")}</b><small>${esc(c.lastMessage || "")}</small></span>
    <span class="so-meta"><small>${esc(soAgo(c.updatedTime))}</small>${c.unreadCount ? `<b class="badge hot">${c.unreadCount}</b>` : ""}</span></button>`).join("");
  $$("#soConvs .so-conv").forEach(b => b.onclick = () => { $$("#soConvs .so-conv").forEach(x => x.removeAttribute("aria-current")); b.setAttribute("aria-current", "true"); b.querySelector(".badge")?.remove(); soOpenThread(convs[+b.dataset.i]); });
}
async function soOpenThread(c) {
  const box = $("#soThread");
  box.innerHTML = `<div class="so-th"><b>${esc(c.participantName || c.participantUsername || "Conversation")}</b> ${soChip(c.platform)}</div><div class="so-msgs" id="soMsgs">${skRows(3)}</div>
    <form class="so-send" id="soSend"><textarea class="in" name="m" rows="2" maxlength="1000" placeholder="Write a reply…" aria-label="Reply"></textarea><button class="btn primary">Send</button></form>`;
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  const load = async () => {
    try {
      const r = await soApi("messages", { conversationId: c.id, accountId: c.accountId });
      const list = (r.data || r.messages || []).map(m => ({ text: m.text ?? m.message ?? m.content ?? "", out: m.direction === "outgoing" || m.isFromMe === true || m.fromMe === true, at: m.createdAt || m.timestamp || m.createdTime || m.sentAt, media: (m.attachments || []).length }))
        .sort((a, b) => new Date(a.at) - new Date(b.at));
      $("#soMsgs").innerHTML = list.length ? list.map(m => `<div class="so-msg ${m.out ? "out" : ""}">${esc(m.text) || (m.media ? "(attachment)" : "")}<small>${esc(soAgo(m.at))}</small></div>`).join("") : `<p class="muted">No messages in this conversation.</p>`;
      $("#soMsgs").scrollTop = 1e9;
    } catch (e) { $("#soMsgs").innerHTML = `<p class="err">${esc(friendly(e))}</p>`; }
  };
  $("#soSend").onsubmit = async e => {
    e.preventDefault();
    const f = e.target, m = f.m.value.trim(); if (!m) return;
    const btn = f.querySelector("button"); btn.disabled = true;
    $("#soMsgs").insertAdjacentHTML("beforeend", `<div class="so-msg out pending">${esc(m)}<small>Sending…</small></div>`); $("#soMsgs").scrollTop = 1e9;
    try { await soApi("send", { conversationId: c.id, accountId: c.accountId, message: m }); f.m.value = ""; toast("Sent"); await load(); }
    catch (err) { $("#soMsgs .pending")?.remove(); toast(friendly(err), true); }
    btn.disabled = false;
  };
  $("#soSend").m.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#soSend").requestSubmit(); } });
  await load();
}
async function soCommentsTab(body) {
  body.innerHTML = `<section class="panel" id="soCm">${skRows(4)}</section>${help("Comments on your Instagram and TikTok posts. Open a post to read them and reply.")}`;
  let posts = [];
  try { posts = (await soApi("commented")).data || []; } catch (e) { $("#soCm").innerHTML = `<p class="err">${esc(friendly(e))}</p>`; return; }
  if (!posts.length) { $("#soCm").innerHTML = `<div class="empty">No posts to show yet.</div>`; return; }
  $("#soCm").innerHTML = posts.map((p, i) => `<details class="so-cpost" data-i="${i}"><summary>
      <span style="flex:1;min-width:0"><b>${soLine(p.content)}</b><small>${soChip(p.platform)} ${esc(soWhen(p.createdTime))}</small></span>
      <span class="so-n tnum"><b>${fmt(p.commentCount || 0)}</b><small>comments</small></span></summary><div class="so-cbody"></div></details>`).join("");
  $$("#soCm .so-cpost").forEach(d => d.addEventListener("toggle", () => { if (d.open && !d.dataset.loaded) { d.dataset.loaded = 1; soLoadComments(d.querySelector(".so-cbody"), posts[+d.dataset.i]); } }));
}
async function soLoadComments(box, p) {
  box.innerHTML = skRows(2);
  const replyForm = (cid, label) => `<form class="so-send small" data-c="${esc(cid || "")}"><input class="in" name="m" maxlength="1000" placeholder="${label}" aria-label="${label}"><button class="btn small primary">Reply</button></form>`;
  const draw = list => {
    box.innerHTML = (list.length ? list.map(c => `<div class="so-cm"><b>${esc(c.who)}</b> <small class="muted">${esc(soAgo(c.at))}</small><p>${esc(c.text)}</p>
        ${(c.replies || []).map(r => `<div class="so-cm reply"><b>${esc(r.who)}</b> <small class="muted">${esc(soAgo(r.at))}</small><p>${esc(r.text)}</p></div>`).join("")}
        ${c.id ? `<button class="linkbtn so-rbtn">Reply</button><div hidden>${replyForm(c.id, "Reply to " + c.who)}</div>` : ""}</div>`).join("") : `<p class="muted">No comments yet.</p>`)
      + `<div style="margin-top:10px">${replyForm("", "Add a comment to this post")}</div>${p.permalink ? `<a class="btn small" href="${esc(p.permalink)}" target="_blank" rel="noopener">Open the post ↗</a>` : ""}`;
    box.querySelectorAll(".so-rbtn").forEach(b => b.onclick = () => { const w = b.nextElementSibling; w.hidden = !w.hidden; w.querySelector("input")?.focus(); });
    box.querySelectorAll("form").forEach(f => f.onsubmit = async e => {
      e.preventDefault(); const m = f.m.value.trim(); if (!m) return;
      const btn = f.querySelector("button"); btn.disabled = true;
      try { await soApi("reply", { postId: p.id, accountId: p.accountId, commentId: f.dataset.c || undefined, message: m }); toast("Reply posted"); await load(); }
      catch (err) { toast(friendly(err), true); btn.disabled = false; }
    });
  };
  const norm = c => ({ id: c.id || c.commentId, who: c.from?.username || c.from?.name || c.username || c.author?.username || c.author?.name || "Someone", text: c.message ?? c.text ?? c.content ?? "", at: c.createdTime || c.createdAt || c.timestamp,
    replies: (Array.isArray(c.replies) ? c.replies : c.replies?.data || []).map(r => ({ who: r.from?.username || r.from?.name || r.username || "Someone", text: r.message ?? r.text ?? "", at: r.createdTime || r.createdAt || r.timestamp })) });
  const load = async () => {
    try { const r = await soApi("comments", { postId: p.id, accountId: p.accountId }); draw((r.comments || r.data || []).map(norm)); }
    catch (e) { box.innerHTML = `<p class="err">${esc(friendly(e))}</p>`; }
  };
  await load();
}
function viewDomains(main, q) {
  crumbs([["Home", "#/"], ["Domain finder", ""]]);
  let recent = []; try { recent = JSON.parse(localStorage.getItem("studio.domainSearches") || "[]"); } catch {}
  main.innerHTML = `<div class="page-head"><div><p class="mono muted">Owner only</p><h1>Domain finder</h1></div></div>
    <form class="dsearch" id="dForm"><input class="in" name="q" placeholder="A name or idea, e.g. fresh4services or bakery.com.au" value="${esc(q)}" autocomplete="off" aria-label="Domain name or idea" maxlength="80"><button class="btn primary">Search</button></form>
    <p class="muted" style="font-size:14px;margin:0 0 18px">Checked live with each registry. “Available” means the registry has no record of it. Confirm at checkout, since some names are reserved or premium.
    ${recent.length ? `<br>Recent: ${recent.map(r => `<a href="#/domains/${encodeURIComponent(r)}">${esc(r)}</a>`).join(" · ")}` : ""}</p>
    <div id="dRes"></div>`;
  const f = $("#dForm");
  f.onsubmit = e => { e.preventDefault(); const v = f.q.value.trim(); if (!v) return; if (location.hash === "#/domains/" + encodeURIComponent(v)) run(v); else location.hash = "#/domains/" + encodeURIComponent(v); };
  if (q) run(q); else f.q.focus();

  async function run(q) {
    const box = $("#dRes"); box.innerHTML = "";
    const t0 = Date.now();
    const stop = loading(box, Array.from({ length: 8 }, () => `<div class="sk" style="height:62px;margin-bottom:8px"></div>`).join(""));
    const slow = setInterval(() => { if (Date.now() - t0 > 10000 && box.querySelector(".sk")) box.insertAdjacentHTML("afterbegin", `<p class="muted" id="dSlow">Some registries are slow tonight. Still checking…</p>`), clearInterval(slow); }, 1000);
    const { data, error } = await sb.functions.invoke("domains", { body: { query: q } });
    stop(); clearInterval(slow);
    if (error) { let m = "Couldn't search right now."; try { m = (await error.context.json()).error || m; } catch {} box.innerHTML = `<p class="err">${esc(m)}</p>`; return; }
    try { recent = [q, ...recent.filter(r => r !== q)].slice(0, 6); localStorage.setItem("studio.domainSearches", JSON.stringify(recent)); } catch {}
    const order = { available: 0, unknown: 1, taken: 2 };
    const rows = [...data.results].sort((a, b) => order[a.status] - order[b.status]);
    const n = data.results.filter(r => r.status === "available").length;
    box.innerHTML = `<p style="margin:0 0 12px"><b>${n}</b> of ${data.results.length} look available · checked ${new Date(data.checkedAt).toLocaleTimeString("en-AU", { hour: "numeric", minute: "2-digit" })}</p>
      ${rows.map(r => {
        const tld = r.domain.slice(r.domain.indexOf(".") + 1), au = /(^|\.)au$/.test(tld), pr = TLD_PRICES[tld];
        const label = { available: "Available", taken: "Taken", unknown: "Can't check" }[r.status];
        const sub = r.status === "taken" ? [r.registrar && "with " + r.registrar, r.expires && "renews " + new Date(r.expires).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })].filter(Boolean).join(" · ")
          : r.status === "unknown" ? r.reason : au ? (tld === "com.au" ? "Needs an ABN, ACN or Australian trademark" : "Needs an Australian presence") : "No registration found";
        const soon = r.status === "taken" && r.expires && new Date(r.expires) - Date.now() < 30 * 864e5;
        const price = r.price ? `US$${r.price.buy}${r.price.renew ? ` then $${r.price.renew}/yr` : ""}` : pr && r.status !== "taken" ? `US$${pr[0]} first year<br><span class="muted" style="font-size:12px">then $${pr[1]}/yr · Vercel, ${PRICES_CHECKED}</span>` : r.status !== "taken" ? `<span class="muted">Price at registrar</span>` : "";
        const links = r.status === "taken" ? `<a class="btn small ghost" href="https://${esc(r.domain)}" target="_blank" rel="noopener">Visit ↗</a>`
          : au ? `<a class="btn small" href="https://ventraip.com.au/domain-names/register" target="_blank" rel="noopener">VentraIP ↗</a>`
          : `<a class="btn small" href="https://vercel.com/domains/search?q=${encodeURIComponent(r.domain)}" target="_blank" rel="noopener">Vercel ↗</a><a class="btn small ghost" href="https://www.namecheap.com/domains/registration/results/?domain=${encodeURIComponent(r.domain)}" target="_blank" rel="noopener">Namecheap ↗</a>`;
        return `<div class="drow"><div class="dn">${esc(r.domain)}<small>${esc(sub || "")}${soon ? ` <b style="color:var(--sun)">· expires soon</b>` : ""}</small></div>
          <span><span class="chip ${r.status}">${label}</span></span><div class="price" style="font-size:14px">${price}</div><div class="links">${links}<button class="btn small ghost" data-copy="${esc(r.domain)}" aria-label="Copy ${esc(r.domain)}">Copy</button></div></div>`;
      }).join("")}`;
    box.onclick = e => { const c = e.target.closest("[data-copy]"); if (c) navigator.clipboard?.writeText(c.dataset.copy).then(() => toast("Copied " + c.dataset.copy), () => toast("Couldn't copy", true)); };
  }
}

/* ================= ACCOUNT ================= */
function viewAccount(main) {
  crumbs([[isOwner ? "Dashboard" : "Projects", "#/"], ["Account", ""]]);
  main.innerHTML = `<div class="page-head"><div><p class="mono muted">${isOwner ? "Owner" : "Client"}</p><h1>Account</h1></div></div>
  <div class="two">
    <form class="panel" id="nameF"><h2>Profile</h2>
      <label class="f"><span>Name</span><input class="in" name="name" maxlength="80" value="${esc(profile.full_name)}"></label>
      <label class="f"><span>Email</span><input class="in" value="${esc(me.email)}" disabled></label>
      <button class="btn primary">Save</button><p class="err" data-err></p></form>
    <form class="panel" id="pwF"><h2>Password</h2>
      <label class="f"><span>New password (10+ characters)</span><input class="in" type="password" name="password" autocomplete="new-password" minlength="10"></label>
      <button class="btn primary">Change password</button><p class="err" data-err></p>
      <hr style="border:0;border-top:1px solid var(--night-2);margin:20px 0">
      <button type="button" class="btn" id="outF">Log out</button> <button type="button" class="btn ghost" id="outAll">Log out everywhere</button></form>
  </div>
  <section class="panel" id="pkPanel" style="margin-top:18px" hidden><h2>Passkeys</h2>
    <p class="muted" style="margin:0 0 14px">Log in with Face ID, Touch ID or your phone instead of a password. Add one on each device you use.</p>
    <div id="pkList"></div>
    <button type="button" class="btn primary" id="pkAdd">Add a passkey</button><p class="err" data-err></p></section>`;
  authOptsReady.then(() => { if (authOpts.passkey && $("#pkPanel")) { $("#pkPanel").hidden = false; loadPasskeys(); } });
  $("#nameF").onsubmit = async e => {
    e.preventDefault(); const n = e.target.name.value.trim();
    const { error } = await sb.from("profiles").update({ full_name: n }).eq("id", me.id);
    if (error) return e.target.querySelector("[data-err]").textContent = friendly(error);
    await sb.auth.updateUser({ data: { full_name: n } }); await loadMe(); toast("Saved");
  };
  $("#pwF").onsubmit = async e => {
    e.preventDefault(); const f = e.target; const pw = f.password.value;
    if (pw.length < 10) return f.querySelector("[data-err]").textContent = "Use at least 10 characters.";
    const { error } = await sb.auth.updateUser({ password: pw });
    if (error) return f.querySelector("[data-err]").textContent = friendly(error);
    f.reset(); f.querySelector("[data-err]").textContent = ""; toast("Password changed");
  };
  $("#outF").onclick = () => $("#logoutBtn").click();
  $("#outAll").onclick = async () => { await sb.auth.signOut({ scope: "global" }); location.hash = ""; };
  $("#pkAdd").onclick = async () => {
    const err = $("#pkPanel [data-err]"); err.textContent = "";
    try {
      const { error } = await sb.auth.registerPasskey();
      if (error) { if (!cancelled(error)) err.textContent = friendly(error); return; }
      toast("Passkey added"); loadPasskeys();
    } catch (e) { if (!cancelled(e)) err.textContent = "This device couldn't create a passkey."; }
  };
  $("#pkList").onclick = async e => {
    const b = e.target.closest("[data-pk-del]"); if (!b) return;
    if (!confirmDelete()) return;
    const { error } = await sb.auth.passkey.delete({ passkeyId: b.dataset.pkDel });
    if (error) return toast(friendly(error), true);
    toast("Passkey removed"); loadPasskeys();
  };
}
function confirmDelete() { return window.confirm("Remove this passkey? You won't be able to log in with it any more."); }
async function loadPasskeys() {
  const box = $("#pkList"); if (!box) return;
  box.innerHTML = `<div class="sk" style="height:52px;margin-bottom:8px"></div>`;
  const { data, error } = await sb.auth.passkey.list();
  if (!$("#pkList")) return;
  if (error) { box.innerHTML = `<p class="err">${esc(friendly(error))}</p>`; return; }
  const list = data || [];
  box.innerHTML = list.length ? list.map(k => `<div class="drow" style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--night-2)">
      <div><b>${esc(k.friendly_name || "Passkey")}</b><div class="muted" style="font-size:13px">Added ${esc(new Date(k.created_at).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" }))}${k.last_used_at ? " · last used " + esc(new Date(k.last_used_at).toLocaleDateString("en-AU", { day: "numeric", month: "short" })) : ""}</div></div>
      <button type="button" class="btn small ghost danger" data-pk-del="${esc(k.id)}">Remove</button></div>`).join("") + `<div style="height:14px"></div>`
    : `<p class="muted" style="margin:0 0 14px">No passkeys yet.</p>`;
}

/* ================= BOOT ================= */
if (!sb) {
  document.body.innerHTML = `<p style="padding:40px">Couldn't load the studio. Check your connection and refresh.</p>`;
} else {
  let booted = false;
  let waitOtp = !!(otpToken && otpType);
  if (waitOtp) { // invite / reset link from an email: sign in with it, then ask for a password
    history.replaceState(null, "", location.pathname);
    sb.auth.verifyOtp({ token_hash: otpToken, type: otpType }).then(({ error }) => {
      waitOtp = false;
      if (error) { showAuth().then(() => formErr($("#fLogin"), "That link has expired or was already used. Log in, or use Forgot password to get a new one.")); }
    });
  }
  sb.auth.onAuthStateChange((ev, session) => {
    if (waitOtp && ev === "INITIAL_SESSION") return; // wait for the email link to sign the right person in
    if (ev === "PASSWORD_RECOVERY") pendingSetPw = true;
    if (ev === "SIGNED_OUT") { me = null; current = { pid: null, project: null, people: [] }; showAuth(); return; }
    if (session && (ev === "SIGNED_IN" || ev === "INITIAL_SESSION" || ev === "PASSWORD_RECOVERY")) {
      if (booted && ev === "SIGNED_IN" && me && me.id === session.user.id) return; // token refresh echo
      booted = true; setTimeout(enterApp, 0);
    } else if (ev === "INITIAL_SESSION" && !session) { booted = true; showAuth(); }
  });
}

/* ================= THE WEEKLY (newsletter) ================= */
const NL_DAYS = [["Motion Monday", "var(--pink)", "A project spotlight with its 3D render"], ["Tech Tuesday", "var(--cobalt)", "One useful web tip for small businesses"], ["Win Wednesday", "var(--lime)", "What you shipped this week (from your site updates)"], ["Throwback Thursday", "var(--sun)", "A moment from your coding journey"], ["Feature Friday", "var(--sky)", "Another project in the spotlight"], ["Snap Saturday", "var(--coral)", "A fun fact about you"], ["Sneak-peek Sunday", "#fff", "A teaser for what's next"]];
function nextSendLabel() {
  const now = new Date(), syd = new Date(now.toLocaleString("en-US", { timeZone: "Australia/Sydney" }));
  const d = new Date(syd); const add = (8 - d.getDay()) % 7 || (d.getHours() >= 9 ? 7 : 0); d.setDate(d.getDate() + add);
  return d.toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long" }) + " at about 8am";
}
async function viewNewsletter(main, tab) {
  crumbs([["Home", "#/"], ["The Weekly", ""]]);
  const tabs = [["plan", "This week"], ["subscribers", "Subscribers"], ["issues", "Past issues"]];
  main.innerHTML = `<div class="page-head"><div><p class="mono muted">Owner only · newsletter</p><h1>The Weekly</h1></div><a class="btn small ghost" href="../newsletter/" target="_blank" rel="noopener">Sign-up page ↗</a></div>
    <nav class="etabs">${tabs.map(([k, v]) => `<a href="#/newsletter/${k}" ${k === tab ? 'aria-current="page"' : ""}>${v}</a>`).join("")}</nav><div id="nlBody"></div>`;
  const body = $("#nlBody");
  ({ plan: nlPlan, subscribers: nlSubs, issues: nlIssues }[tab] || nlPlan)(body);
}
async function nlPlan(body) {
  const stop = loading(body, `<div class="sk" style="height:110px;margin-bottom:16px"></div>${skRows(7)}`);
  const [{ data: plan, error }, { data: st }, { count: active }] = await Promise.all([
    sb.from("weekly_plan").select("day,note").order("day"),
    sb.from("newsletter_settings").select("enabled,intro_note").maybeSingle(),
    sb.from("subscribers").select("id", { count: "exact", head: true }).eq("status", "active")
  ]);
  stop();
  if (error) { body.innerHTML = `<p class="err">${esc(friendly(error))}</p>`; return; }
  const on = st?.enabled !== false;
  const note = d => (plan || []).find(p => p.day === d)?.note || "";
  body.innerHTML = `
    <div class="card nl-status" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-bottom:18px">
      <button class="switch" id="nlOn" role="switch" aria-checked="${on}" aria-label="Send The Weekly automatically"></button>
      <div style="flex:1;min-width:220px"><b id="nlOnTxt">${on ? "Sending automatically" : "Paused"}</b>
        <div class="muted" style="font-size:14px" id="nlOnSub">${on ? `Next issue: <b style="color:var(--paper)">${nextSendLabel()}</b> to ${active ?? 0} confirmed subscriber${active === 1 ? "" : "s"}.` : "Nothing will be sent until you switch this back on."}</div></div>
      <div class="quick" style="margin:0"><button class="btn" id="nlPrev">Preview this week</button><button class="btn primary" id="nlTest">Send me a test</button></div>
    </div>
    <p class="muted" style="margin:0 0 14px;max-width:70ch">Every Monday the issue is written for you from your website, your project notes and this week's updates. Add anything you're up to below and it shows up under that day as <b style="color:var(--paper)">On the schedule</b>. Leave a day blank and it just won't have one. The planner clears after each send.</p>
    <form id="nlForm">
      <label class="nl-day" style="--c:var(--sun)"><span><b>Intro note</b><small>Optional. A line to open the email with.</small></span><textarea class="in" name="intro" rows="2" maxlength="300" placeholder="e.g. Big week! I finally finished the new Studio.">${esc(st?.intro_note || "")}</textarea></label>
      ${NL_DAYS.map(([n, c, what], i) => `<label class="nl-day" style="--c:${c}"><span><b>${n}</b><small>${what}</small></span><input class="in" name="d${i + 1}" maxlength="140" value="${esc(note(i + 1))}" placeholder="On the schedule (optional)"></label>`).join("")}
      <div style="display:flex;gap:10px;align-items:center;margin-top:14px"><button class="btn primary">Save plan</button><span class="muted" id="nlSaved" style="font-size:14px"></span></div>
    </form>
    <div id="nlPreview"></div>`;
  $("#nlOn").onclick = async e => {
    const b = e.currentTarget, v = b.getAttribute("aria-checked") !== "true";
    b.setAttribute("aria-checked", v); $("#nlOnTxt").textContent = v ? "Sending automatically" : "Paused";
    $("#nlOnSub").innerHTML = v ? `Next issue: <b style="color:var(--paper)">${nextSendLabel()}</b>.` : "Nothing will be sent until you switch this back on.";
    const { error } = await sb.from("newsletter_settings").update({ enabled: v, updated_at: new Date().toISOString() }).eq("id", true);
    if (error) { b.setAttribute("aria-checked", !v); $("#nlOnTxt").textContent = !v ? "Sending automatically" : "Paused"; toast("Couldn't change that. Try again.", true); }
  };
  const save = async () => {
    const f = $("#nlForm");
    const rows = NL_DAYS.map((_, i) => ({ day: i + 1, note: f["d" + (i + 1)].value.trim(), updated_at: new Date().toISOString() }));
    const [a, b2] = await Promise.all([sb.from("weekly_plan").upsert(rows), sb.from("newsletter_settings").update({ intro_note: f.intro.value.trim() }).eq("id", true)]);
    if (a.error || b2.error) { toast(friendly(a.error || b2.error), true); return false; }
    return true;
  };
  $("#nlForm").onsubmit = async e => { e.preventDefault(); $("#nlSaved").textContent = "Saved ✓"; if (!(await save())) $("#nlSaved").textContent = ""; else setTimeout(() => { const s = $("#nlSaved"); if (s) s.textContent = ""; }, 2500); };
  // writing an issue takes ~15-25s, so show a skeleton, then progress with time left
  async function build(action, btn) {
    if (!(await save())) return;
    const box = $("#nlPreview"), label = btn.textContent; btn.disabled = true;
    const t0 = Date.now(), EST = 22;
    const tick = setInterval(() => {
      const s = (Date.now() - t0) / 1000;
      if (s < 1) return;
      if (s < 10) { box.innerHTML = `<div class="sk" style="height:420px;margin-top:22px;border-radius:18px"></div>`; return; }
      const left = Math.max(2, Math.round(EST - s)), pct = Math.min(95, Math.round(s / EST * 100));
      box.innerHTML = `<div class="card" style="margin-top:22px"><b>Writing this week's issue…</b><div class="muted" style="font-size:14px;margin:4px 0 10px">Reading your projects and updates, then writing each day · about ${left}s left</div><div class="bar"><i style="width:${pct}%"></i></div></div>`;
    }, 250);
    const { data, error } = await sb.functions.invoke("newsletter", { body: { action } });
    clearInterval(tick); btn.disabled = false; btn.textContent = label;
    if (error || data?.error) { box.innerHTML = ""; toast(data?.error || "Couldn't build the issue. Try again.", true); return; }
    if (action === "test") { box.innerHTML = ""; toast("Test sent to your inbox: " + data.subject); return; }
    box.innerHTML = `<div class="nl-pv"><div class="nl-pv-head"><div><p class="mono muted" style="margin:0">Preview · not sent</p><b>${esc(data.subject)}</b></div><button class="btn small" id="nlClose">Close</button></div><iframe id="nlFrame" title="Newsletter preview" sandbox="allow-same-origin allow-popups"></iframe></div>`;
    const fr = $("#nlFrame"); fr.srcdoc = data.html.replace("<head>", '<head><base target="_blank">'); fr.onload = () => fr.style.height = fr.contentDocument.documentElement.scrollHeight + "px";
    $("#nlClose").onclick = () => box.innerHTML = "";
    box.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("#nlPrev").onclick = e => build("preview", e.currentTarget);
  $("#nlTest").onclick = e => build("test", e.currentTarget);
}
async function nlSubs(body) {
  const stop = loading(body, skRows(8));
  const { data, error } = await sb.from("subscribers").select("id,email,name,status,created_at,confirmed_at,unsubscribed_at").order("created_at", { ascending: false }).limit(1000);
  stop();
  if (error) { body.innerHTML = `<p class="err">${esc(friendly(error))}</p>`; return; }
  let rows = data, filter = "active";
  const counts = s => rows.filter(r => r.status === s).length;
  function render() {
    const list = rows.filter(r => filter === "all" || r.status === filter);
    body.innerHTML = `<div class="stats" style="margin-top:0"><div class="stat"><div class="n tnum">${counts("active")}</div><div class="l">Confirmed</div></div><div class="stat"><div class="n tnum">${counts("pending")}</div><div class="l">Waiting to confirm</div></div><div class="stat"><div class="n tnum">${counts("unsubscribed")}</div><div class="l">Unsubscribed</div></div><div class="stat"><div class="n tnum">${rows.filter(r => Date.now() - new Date(r.created_at) < 7 * 864e5).length}</div><div class="l">Joined this week</div></div></div>
      <div class="quick" style="margin:0 0 14px">${[["active", "Confirmed"], ["pending", "Waiting"], ["unsubscribed", "Unsubscribed"], ["all", "Everyone"]].map(([k, v]) => `<button class="btn small ${filter === k ? "primary" : "ghost"}" data-f="${k}">${v}</button>`).join("")}<button class="btn small ghost" id="nlCsv">Download CSV</button></div>
      ${list.length ? `<div class="tbl">${list.map(r => `<div class="tr" data-id="${r.id}"><span style="min-width:0"><b>${esc(r.name || "–")}</b><div class="muted" style="font-size:13px;overflow-wrap:anywhere">${esc(r.email)}</div></span><span class="chip ${r.status === "active" ? "sent" : r.status === "pending" ? "queued" : ""}">${r.status === "active" ? "confirmed" : r.status === "pending" ? "waiting" : "left"}</span><span class="muted tnum" style="font-size:13px">${ago(r.created_at)}</span><button class="linkbtn" data-del="${r.id}" aria-label="Remove ${esc(r.email)}">Remove</button></div>`).join("")}</div>`
        : `<div class="empty card"><b>No one here yet</b><p class="muted">People join from the box at the bottom of your website or the sign-up page. They confirm by email before they get anything.</p></div>`}`;
    body.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { filter = b.dataset.f; render(); });
    $("#nlCsv").onclick = () => { const csv = "email,name,status,joined\n" + rows.map(r => [r.email, r.name || "", r.status, r.created_at].map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n"); const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = "the-weekly-subscribers.csv"; a.click(); };
    body.querySelectorAll("[data-del]").forEach(b => b.onclick = async () => {
      const r = rows.find(x => x.id == b.dataset.del); if (!confirm(`Remove ${r.email} from The Weekly? They'd have to sign up again.`)) return;
      const before = rows; rows = rows.filter(x => x !== r); render();
      const { error } = await sb.from("subscribers").delete().eq("id", r.id);
      if (error) { rows = before; render(); toast(friendly(error), true); } else toast("Removed");
    });
  }
  render();
}
async function nlIssues(body) {
  const stop = loading(body, skRows(5));
  const { data, error } = await sb.from("newsletter_issues").select("id,number,week_of,subject,status,recipients,sent_at,created_at").neq("status", "draft").order("created_at", { ascending: false }).limit(100);
  stop();
  if (error) { body.innerHTML = `<p class="err">${esc(friendly(error))}</p>`; return; }
  body.innerHTML = data.length ? `<div class="tbl">${data.map(i => `<div class="tr"><span style="min-width:0"><b>${esc(i.subject)}</b><div class="muted" style="font-size:13px">Week of ${new Date(i.week_of + "T00:00").toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}${i.status === "sent" ? ` · ${i.recipients} recipient${i.recipients === 1 ? "" : "s"}` : ""}</div></span><span class="chip ${i.status === "sent" ? "sent" : "queued"}">${i.status}</span><span class="muted tnum" style="font-size:13px">${ago(i.sent_at || i.created_at)}</span>${i.status === "sent" ? `<a class="linkbtn" href="../newsletter/view.html?id=${i.id}" target="_blank" rel="noopener">View ↗</a>` : "<span></span>"}</div>`).join("")}</div>`
    : `<div class="empty card"><b>No issues yet</b><p class="muted">Your first issue goes out ${nextSendLabel()}, once someone has confirmed their sign-up. Test sends show up here too.</p></div>`;
}

/* ================= ADMIN SHELL (owner): sidebar, phone tab bar, badges ================= */
const NAV = [
  ["Overview", [["", "Home", "home"], ["analytics", "Analytics", "chart"], ["seo", "SEO & health", "search"]]],
  ["People", [["email/inbox", "Inbox", "inbox", "inbox"], ["newsletter", "The Weekly", "news", "subs"], ["ask", "Ask AI", "spark"]]],
  ["Work", [["projects", "Websites", "grid"], ["email/outbox", "Email", "mail", "mail"], ["domains", "Domains", "globe"], ["socials", "Socials", "share"]]],
  ["You", [["settings", "Settings & app", "gear"]]]
];
const ICONS = {
  home: '<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  inbox: '<path d="M3 13h5l2 3h4l2-3h5"/><path d="M5 5h14l2 8v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6z"/>',
  news: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  grid: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/>'
};
const icon = k => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;

function buildShell() {
  if ($("#side")) return;
  const side = document.createElement("aside");
  side.className = "side"; side.id = "side"; side.setAttribute("aria-label", "Main menu");
  side.innerHTML = `<div class="side-in">
    <a class="logo side-logo" href="#/"><span class="mark">JS</span><span>Studio</span></a>
    ${NAV.map(([g, items]) => `<div class="side-g"><p class="side-h">${g}</p>${items.map(([h, l, ic, badge]) => `<a class="side-a" href="#/${h}" data-nav="${h}">${icon(ic)}<span>${l}</span>${badge ? `<b class="badge" data-badge="${badge}" hidden></b>` : ""}</a>`).join("")}</div>`).join("")}
    <div class="side-foot"><a class="side-a" href="../" target="_blank" rel="noopener">${icon("globe")}<span>View my website ↗</span></a></div>
  </div>`;
  $("#appView").prepend(side);
  const scrim = document.createElement("div"); scrim.className = "scrim"; scrim.id = "scrim"; $("#appView").append(scrim);
  const tab = document.createElement("nav"); tab.className = "tabbar"; tab.id = "tabbar"; tab.setAttribute("aria-label", "Quick menu");
  tab.innerHTML = [["", "Home", "home"], ["analytics", "Analytics", "chart"], ["email/inbox", "Inbox", "inbox", "inbox"], ["seo", "SEO", "search"]]
    .map(([h, l, ic, b]) => `<a href="#/${h}" data-nav="${h}">${icon(ic)}<span>${l}</span>${b ? `<b class="badge" data-badge="${b}" hidden></b>` : ""}</a>`).join("") + `<button id="moreBtn" aria-controls="side" aria-expanded="false">${icon("menu")}<span>More</span></button>`;
  $("#appView").append(tab);
  const burger = document.createElement("button"); burger.className = "burger"; burger.id = "burger"; burger.setAttribute("aria-label", "Open menu"); burger.innerHTML = icon("menu");
  $(".top .in-top").prepend(burger);
  const open = v => { side.classList.toggle("open", v); scrim.classList.toggle("on", v); $("#moreBtn").setAttribute("aria-expanded", v); };
  burger.onclick = () => open(true); $("#moreBtn").onclick = () => open(!side.classList.contains("open")); scrim.onclick = () => open(false);
  side.addEventListener("click", e => { if (e.target.closest("a")) open(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") open(false); });
}
function markNav() {
  const h = location.hash.replace(/^#\/?/, "");
  const key = h.startsWith("email/inbox") || h === "email" ? "email/inbox" : h.startsWith("email") ? "email/outbox" : h.startsWith("p/") ? "projects" : h.split("/")[0];
  $$("[data-nav]").forEach(a => a.dataset.nav === key ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
}
async function refreshBadges() {
  const [inb, failed, subs] = await Promise.all([
    sb.from("inbox_messages").select("id", { count: "exact", head: true }).eq("read", false),
    sb.from("email_messages").select("id", { count: "exact", head: true }).eq("status", "failed"),
    sb.from("subscribers").select("id", { count: "exact", head: true }).eq("status", "active")
  ]);
  const set = (k, n, hot) => $$(`[data-badge="${k}"]`).forEach(b => { b.hidden = !n; b.textContent = n > 99 ? "99+" : n; b.classList.toggle("hot", !!hot); });
  set("inbox", inb.count || 0, true); set("mail", failed.count || 0, true); set("subs", subs.count || 0);
}

/* ---------- small chart + format helpers ---------- */
const fmt = n => (n ?? 0).toLocaleString("en-AU");
const pctChange = (a, b) => !b ? (a ? "new" : "") : `${a >= b ? "▲" : "▼"} ${Math.abs(Math.round((a - b) / b * 100))}%`;
const dayLabel = d => new Date(d + "T00:00").toLocaleDateString("en-AU", { weekday: "short", day: "numeric" });
const flag = cc => cc && cc.length === 2 && cc !== "??" ? String.fromCodePoint(...[...cc.toUpperCase()].map(c => 127397 + c.charCodeAt(0))) : "🌐";
const COUNTRY = { AU: "Australia", NZ: "New Zealand", US: "United States", GB: "United Kingdom", CA: "Canada", IE: "Ireland", IN: "India", SG: "Singapore", DE: "Germany", FR: "France", JP: "Japan", IL: "Israel", ZA: "South Africa", "??": "Unknown" };
function barChart(rows, key, opts = {}) {
  const W = Math.round(Math.min(700, Math.max(300, ($("#main")?.clientWidth || 700) - 70))), H = Math.round((opts.h || 220) * (W < 500 ? .8 : 1)), pad = 28, n = rows.length || 1, max = Math.max(1, ...rows.map(r => r[key] || 0));
  const bw = (W - pad) / n, step = Math.max(1, Math.ceil(n / 10));
  const ticks = [0, Math.ceil(max / 2), max];
  return `<svg class="chart" viewBox="0 0 ${W} ${H + 26}" role="img" aria-label="${esc(opts.label || "Chart")}">
    ${ticks.map(t => { const y = H - (t / max) * (H - 14); return `<line x1="${pad}" x2="${W}" y1="${y}" y2="${y}" class="gl"/><text x="0" y="${y + 4}" class="ax">${fmt(t)}</text>`; }).join("")}
    ${rows.map((r, i) => { const v = r[key] || 0, h = (v / max) * (H - 14), x = pad + i * bw + bw * .18, w = bw * .64;
      return `<g class="b"><rect x="${x}" y="${H - h}" width="${w}" height="${Math.max(h, v ? 2 : 0)}" rx="${Math.min(6, w / 3)}" style="--d:${i * 30}ms"><title>${dayLabel(r.d)}: ${fmt(v)} ${opts.unit || ""}</title></rect>${v && n <= 14 ? `<text x="${x + w / 2}" y="${H - h - 6}" class="vl">${fmt(v)}</text>` : ""}${i % step === 0 ? `<text x="${x + w / 2}" y="${H + 18}" class="ax mid">${n > 14 ? new Date(r.d + "T00:00").toLocaleDateString("en-AU", { day: "numeric", month: "short" }) : dayLabel(r.d)}</text>` : ""}</g>`; }).join("")}
  </svg>`;
}
function spark(vals, color = "var(--sun)") {
  if (!vals.length) return "";
  const W = 120, H = 34, max = Math.max(1, ...vals), st = vals.length > 1 ? W / (vals.length - 1) : W;
  const pts = vals.map((v, i) => `${(i * st).toFixed(1)},${(H - 3 - (v / max) * (H - 6)).toFixed(1)}`).join(" ");
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}
function ring(score, size = 120, label = "") {
  const r = size / 2 - 9, c = 2 * Math.PI * r, col = score >= 90 ? "var(--lime)" : score >= 70 ? "var(--sun)" : "var(--coral)";
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${label} ${score} out of 100"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="var(--night-2)" stroke-width="9" fill="none"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="${col}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - score / 100)}" transform="rotate(-90 ${size / 2} ${size / 2})" class="ring-arc" style="--c:${c}"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" class="ring-n" style="font-size:${size * .3}px">${score}</text></svg>`;
}
const help = t => `<p class="help">${t}</p>`;
const kpi = (href, label, value, sub, extra = "", hot) => `<a class="kpi ${hot ? "hot" : ""}" href="${href}"><span class="kpi-l">${label}</span><span class="kpi-n tnum">${value}</span><span class="kpi-s">${sub}</span>${extra}</a>`;
function listBars(rows, k, n, fmtK = x => esc(x)) {
  const max = Math.max(1, ...rows.map(r => r[n]));
  return rows.length ? `<div class="lbars">${rows.map(r => `<div class="lb"><span class="lb-k">${fmtK(r[k], r)}</span><span class="lb-n tnum">${fmt(r[n])}</span><i style="width:${Math.round(r[n] / max * 100)}%"></i></div>`).join("")}</div>` : `<p class="muted">Nothing yet.</p>`;
}

/* ================= HOME ================= */
async function viewHome(main) {
  crumbs([["Home", "#/"]]);
  main.innerHTML = "";
  const stop = loading(main, `<div class="sk" style="height:80px;width:50%;margin-bottom:24px"></div><div class="kpis">${Array.from({ length: 8 }, () => `<div class="sk" style="height:132px"></div>`).join("")}</div><div class="sk" style="height:300px;margin:18px 0"></div><div class="dash-cols"><div class="sk" style="height:300px"></div><div class="sk" style="height:300px"></div></div>`);
  const wk = new Date(Date.now() - 7 * 864e5).toISOString();
  const [an, seo, subs, subsNew, inbox, asks, mails, projects, open, acts, names] = await Promise.all([
    sb.rpc("analytics_summary", { days: 7 }),
    sb.from("seo_checks").select("score,ran_at,pages,site").order("ran_at", { ascending: false }).limit(1).maybeSingle(),
    sb.from("subscribers").select("id", { count: "exact", head: true }).eq("status", "active"),
    sb.from("subscribers").select("id", { count: "exact", head: true }).eq("status", "active").gte("confirmed_at", wk),
    sb.from("inbox_messages").select("id,name,kind,message,created_at").eq("read", false).order("created_at", { ascending: false }).limit(5),
    sb.from("ask_log").select("id", { count: "exact", head: true }).gte("created_at", wk),
    sb.from("email_messages").select("id,status,subject,to_email,error,sent_at,created_at").gte("created_at", new Date(Date.now() - 30 * 864e5).toISOString()).order("created_at", { ascending: false }).limit(500),
    sb.rpc("my_projects"),
    sb.from("comments").select("id,project_id,body,author,assignee,review_page_id").eq("status", "open").limit(50),
    sb.from("activity").select("*").order("created_at", { ascending: false }).limit(8),
    sb.from("profiles").select("id,full_name")
  ]);
  stop();
  if (an.error) { main.innerHTML = `<p class="err">${esc(friendly(an.error))}</p>`; return; }
  const A = an.data, days = A.by_day || [], today = days.at(-1) || { visitors: 0, views: 0 }, yest = days.at(-2) || { visitors: 0 };
  const P = projects.data || [], who = id => (names.data || []).find(n => n.id === id)?.full_name || "Someone", pn = id => P.find(p => p.id === id)?.name || "";
  const M = mails.data || [], failed = M.filter(m => m.status === "failed"), sentWk = M.filter(m => m.status === "sent" && m.sent_at > wk).length;
  const S = seo.data, seoErrs = S ? S.pages.flatMap(p => p.checks.filter(c => !c.ok && c.level === "error").map(c => ({ ...c, path: p.path }))) : [];
  const hour = Number(new Date().toLocaleString("en-AU", { hour: "numeric", hour12: false, timeZone: "Australia/Sydney" }));
  const first = (profile.full_name || "Joey").split(" ")[0];

  const todo = [];
  (inbox.data || []).forEach(m => todo.push({ ic: "📨", t: `Reply to ${m.name}`, s: `${m.kind || "Message"} · ${ago(m.created_at)}`, href: "#/email/inbox" }));
  failed.slice(0, 3).forEach(m => todo.push({ ic: "✉️", t: `Email to ${m.to_email} failed`, s: m.error || m.subject, href: "#/email/outbox" }));
  seoErrs.slice(0, 3).forEach(c => todo.push({ ic: "🔎", t: `${c.label} on ${c.path}`, s: c.fix || "See SEO & health", href: "#/seo" }));
  if (S && S.site && !S.site.sitemap.ok) todo.push({ ic: "🗺️", t: "Google can't find a sitemap", s: "Fix shows in SEO & health", href: "#/seo" });
  if (!S) todo.push({ ic: "🔎", t: "Run your first SEO check", s: "It checks every page Google sees", href: "#/seo" });
  (open.data || []).filter(c => c.author !== me.id && (!c.assignee || c.assignee === me.id)).slice(0, 4)
    .forEach(c => todo.push({ ic: "💬", t: `${who(c.author)} left feedback on ${pn(c.project_id)}`, s: c.body.slice(0, 90), href: `#/p/${c.project_id}/feedback/${c.review_page_id}` }));

  main.innerHTML = `
    <div class="home-head"><div><p class="mono muted">${new Date().toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long", timeZone: "Australia/Sydney" })}</p>
      <h1 class="dash-hello">${hour < 12 ? "Morning" : hour < 18 ? "Afternoon" : "Evening"}, ${esc(first)}</h1>
      <p class="muted" style="margin:8px 0 0;max-width:60ch">${A.live ? `<span class="live-dot"></span><b style="color:var(--paper)">${A.live} ${A.live === 1 ? "person is" : "people are"} on your site right now.</b> ` : ""}Here's everything happening across your website, inbox, newsletter and projects.</p></div>
      <div class="quick"><button class="btn primary" id="newProj">+ New website</button><a class="btn" href="#/email/compose">Write an email</a></div></div>
    <div id="gmailNote"></div>
    <div class="kpis">
      ${kpi("#/analytics", "Visitors today", fmt(today.visitors), `${pctChange(today.visitors, yest.visitors) || "–"} vs yesterday`)}
      ${kpi("#/analytics", "Visitors · 7 days", fmt(A.visitors), `${pctChange(A.visitors, A.prev_visitors) || "first week"} vs last week`, spark(days.map(d => d.visitors)))}
      ${kpi("#/analytics", "Page views · 7 days", fmt(A.views), A.visitors ? `${(A.views / A.visitors).toFixed(1)} pages per visitor` : "Counting since today", spark(days.map(d => d.views), "var(--sky)"))}
      ${kpi("#/seo", "SEO score", S ? `${S.score}<small>/100</small>` : "–", S ? `${seoErrs.length ? seoErrs.length + " urgent fix" + (seoErrs.length === 1 ? "" : "es") : "No urgent fixes"} · checked ${ago(S.ran_at)}` : "Not checked yet", "", S && S.score < 70)}
      ${kpi("#/email/inbox", "Unread messages", fmt((inbox.data || []).length), (inbox.data || []).length ? "From your contact form" : "Inbox zero", "", (inbox.data || []).length)}
      ${kpi("#/newsletter/subscribers", "Newsletter subscribers", fmt(subs.count), `${subsNew.count ? "+" + subsNew.count + " this week" : "No new sign-ups this week"}`)}
      ${kpi("#/ask", "Ask AI questions", fmt(asks.count), "asked about you in 7 days")}
      ${kpi("#/email/outbox", "Emails sent · 7 days", fmt(sentWk), failed.length ? `${failed.length} failed. Check them` : "None failed", "", failed.length)}
    </div>
    <section class="panel chart-panel"><div class="panel-h"><div><h2>Visitors this week</h2>${help("Different people who opened your website each day (Sydney time). Each person counts once a day. No cookies are used, and your own visits aren't counted.")}</div><a class="btn small" href="#/analytics">Full analytics →</a></div>
      ${A.views ? barChart(days, "visitors", { label: "Visitors per day", unit: "visitors" }) : `<div class="empty" style="padding:28px">No visits counted yet. Counting started ${A.first_view ? ago(A.first_view) : "today"}, so numbers fill in as people visit your website.</div>`}
    </section>
    <div class="dash-cols">
      <section class="panel"><h2>Needs you</h2>${help("Things waiting on you, most urgent first.")}
        ${todo.length ? todo.slice(0, 9).map(x => `<a class="todo" href="${x.href}"><span class="ic">${x.ic}</span><span style="min-width:0"><span class="tt">${esc(x.t)}</span><small>${esc(x.s)}</small></span></a>`).join("") : `<p class="muted">All clear. Nothing's waiting on you. 🎉</p>`}
      </section>
      <section class="panel"><h2>Top pages this week</h2>${help("Which pages people look at most.")}
        ${listBars((A.pages || []).slice(0, 6), "path", "visitors", (k, r) => `<span title="${esc(r.title || "")}">${esc(k)}</span>`)}
        <h2 style="margin-top:22px">Where they came from</h2>${help("The website that sent them. “Direct” means they typed your address or tapped a saved link.")}
        ${listBars((A.refs || []).slice(0, 5), "src", "visitors")}
      </section>
    </div>
    <div class="dash-cols">
      <section class="panel"><h2>Latest activity</h2>
        ${(acts.data || []).length ? acts.data.map(a => `<div class="todo" style="cursor:default"><span class="ic" style="background:none">•</span><span style="min-width:0"><span>${esc(a.actor ? who(a.actor) : "Studio")} ${esc(a.summary)}</span><small>${esc(pn(a.project_id))} · ${ago(a.created_at)}</small></span></div>`).join("") : `<p class="muted">Updates from your websites show up here.</p>`}
      </section>
      <section class="panel"><h2>Your websites</h2>${help("Client sites you're building, and how far through launch each one is.")}
        ${P.length ? P.map(p => { const pct = p.items_total ? Math.round(p.items_done / p.items_total * 100) : 0; return `<a class="todo" href="#/p/${p.id}"><span class="ic">${pct}%</span><span style="min-width:0;flex:1"><span class="tt">${esc(p.name)}</span><small>${STATUS[p.status] || p.status} · ${p.open_feedback} open comment${p.open_feedback === 1 ? "" : "s"}</small><span class="bar" style="margin-top:8px;display:block"><i style="width:${pct}%"></i></span></span></a>`; }).join("") : `<p class="muted">No websites yet.</p>`}
      </section>
    </div>`;
  $("#newProj").onclick = () => projectDialog();
  emailStatus().then(st => { const n = $("#gmailNote"); if (n && st && !st.unreachable && (!st.configured || st.ok === false)) n.innerHTML = `<a class="banner warn" href="#/email" style="text-decoration:none;margin:0 0 18px">✉️ ${st.configured ? "Gmail login is failing, so emails aren't sending." : "Gmail isn't connected yet, so emails wait in the queue."} Fix it in Email →</a>`; });
}

/* ================= ANALYTICS ================= */
async function viewAnalytics(main, range) {
  const days = [7, 30, 90].includes(+range) ? +range : 7;
  crumbs([["Home", "#/"], ["Analytics", ""]]);
  main.innerHTML = `<div class="page-head"><div><p class="mono muted">Your website · builtbyjoey.dev</p><h1>Analytics</h1></div>
    <nav class="seg" aria-label="Date range">${[7, 30, 90].map(d => `<a href="#/analytics/${d}" ${d === days ? 'aria-current="page"' : ""}>${d} days</a>`).join("")}</nav></div><div id="anBody"></div>`;
  const body = $("#anBody");
  const stop = loading(body, `<div class="kpis">${Array.from({ length: 4 }, () => `<div class="sk" style="height:120px"></div>`).join("")}</div><div class="sk" style="height:300px;margin:18px 0"></div>`);
  const { data: A, error } = await sb.rpc("analytics_summary", { days });
  stop();
  if (error) { body.innerHTML = `<p class="err">${esc(friendly(error))}</p>`; return; }
  const total = (A.devices || []).reduce((a, d) => a + d.n, 0) || 1;
  body.innerHTML = `
    <div class="kpis k4">
      ${kpi("#/analytics/" + days, "Visitors", fmt(A.visitors), `${pctChange(A.visitors, A.prev_visitors) || "–"} vs the ${days} days before`)}
      ${kpi("#/analytics/" + days, "Page views", fmt(A.views), `${pctChange(A.views, A.prev_views) || "–"} vs the ${days} days before`)}
      ${kpi("#/analytics/" + days, "Pages per visitor", A.visitors ? (A.views / A.visitors).toFixed(1) : "–", "Higher means people explore more")}
      ${kpi("#/analytics/" + days, "On your site now", `${A.live ? '<span class="live-dot"></span>' : ""}${fmt(A.live)}`, "Active in the last 5 minutes")}
    </div>
    <section class="panel chart-panel"><div class="panel-h"><div><h2>Visitors per day</h2>${help("Each person counts once per day. Hover or tap a bar for the exact number.")}</div></div>
      ${barChart(A.by_day || [], "visitors", { label: "Visitors per day", unit: "visitors" })}</section>
    <section class="panel chart-panel"><div class="panel-h"><div><h2>Page views per day</h2>${help("Every page opened, including people looking at several pages.")}</div></div>
      ${barChart(A.by_day || [], "views", { label: "Page views per day", unit: "views", h: 160 }).replace(/class="b"/g, 'class="b sky"')}</section>
    <div class="dash-cols">
      <section class="panel"><h2>Top pages</h2>${help("Which pages get the most visitors. “/” is your home page.")}
        ${(A.pages || []).length ? `<div class="tbl2"><div class="th"><span>Page</span><span>Visitors</span><span>Views</span></div>${A.pages.map(p => `<div class="tr2"><span style="min-width:0"><b>${esc(p.path)}</b><small>${esc(p.title || "")}</small></span><span class="tnum">${fmt(p.visitors)}</span><span class="tnum muted">${fmt(p.views)}</span></div>`).join("")}</div>` : `<p class="muted">Nothing yet.</p>`}</section>
      <section class="panel"><h2>Traffic sources</h2>${help("Where visitors clicked from. Google and Bing mean search. Instagram, Facebook and similar mean social media. “Direct” means a typed address, a saved link or a link in an app or email.")}
        ${listBars(A.refs || [], "src", "visitors")}</section>
    </div>
    <div class="dash-cols three">
      <section class="panel"><h2>Devices</h2>${help("How people browse your site. Most small-business customers are on phones.")}
        ${(A.devices || []).map(d => `<div class="dev"><span>${d.k === "Phone" ? "📱" : d.k === "Tablet" ? "📲" : "💻"} ${esc(d.k)}</span><b class="tnum">${Math.round(d.n / total * 100)}%</b></div>`).join("") || `<p class="muted">Nothing yet.</p>`}</section>
      <section class="panel"><h2>Browsers</h2>${listBars(A.browsers || [], "k", "n")}</section>
      <section class="panel"><h2>Countries</h2>${help("Worked out from each visitor's time zone, not their location.")}${listBars(A.countries || [], "k", "n", k => `${flag(k)} ${esc(COUNTRY[k] || k)}`)}</section>
    </div>
    <p class="help" style="margin-top:18px">Counting started ${A.first_view ? new Date(A.first_view).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" }) : "today"}. Your own visits from this phone or computer aren't counted (switch that in Settings). Bots and search crawlers are filtered out.</p>`;
}

/* ================= SEO & HEALTH ================= */
const LEVEL = { error: ["✕", "Urgent"], warn: ["!", "Should fix"], info: ["i", "Nice to have"] };
async function viewSeo(main) {
  crumbs([["Home", "#/"], ["SEO & health", ""]]);
  main.innerHTML = `<div class="page-head"><div><p class="mono muted">Google, speed & site health</p><h1>SEO & health</h1></div><button class="btn primary" id="runSeo">Run a check now</button></div>
    ${help("SEO (search engine optimisation) is how easily Google can find, understand and show your website. This page checks every page of your site each morning at about 5am, and you can run it any time.")}
    <div id="seoProg"></div><div id="seoBody"></div>`;
  const body = $("#seoBody");
  const stop = loading(body, `<div class="sk" style="height:200px;margin-bottom:18px"></div>${skRows(6)}`);
  const { data: hist, error } = await sb.from("seo_checks").select("id,score,ran_at,site,pages,psi").order("ran_at", { ascending: false }).limit(30);
  stop();
  if (error) { body.innerHTML = `<p class="err">${esc(friendly(error))}</p>`; return; }
  $("#runSeo").onclick = e => runSeo(e.currentTarget);
  if (!hist.length) { body.innerHTML = `<div class="empty">No checks yet. Tap <b>Run a check now</b>. It takes about a minute.</div>`; return; }
  renderSeo(body, hist);
}
function renderSeo(body, hist) {
  const S = hist[0], all = S.pages.flatMap(p => p.checks.map(c => ({ ...c, path: p.path })));
  const bad = all.filter(c => !c.ok), urgent = bad.filter(c => c.level === "error"), should = bad.filter(c => c.level === "warn");
  const psi = S.psi || {};
  const site = S.site || {};
  const siteRow = (ok, good, badT, fix) => `<div class="chk ${ok ? "ok" : "bad"}"><span class="chk-i">${ok ? "✓" : "✕"}</span><span><b>${ok ? good : badT}</b>${ok ? "" : `<small>${fix}</small>`}</span></div>`;
  body.innerHTML = `
    <div class="seo-top">
      <section class="panel seo-score">${ring(S.score, 150, "SEO score")}<div><h2>${S.score >= 90 ? "Looking great" : S.score >= 70 ? "Good, with some fixes" : "Needs work"}</h2>
        <p class="muted" style="margin:6px 0 10px">Checked ${ago(S.ran_at)} across ${S.pages.length} pages. ${urgent.length} urgent, ${should.length} should-fix.</p>
        ${hist.length > 1 ? `<div class="muted" style="font-size:13px;display:flex;align-items:center;gap:10px">Score over time ${spark(hist.slice().reverse().map(h => h.score), "var(--lime)")}</div>` : ""}</div></section>
      <section class="panel"><h2>Google PageSpeed</h2>${help("Google's own test of your home page on a phone. These scores feed into where you rank.")}
        ${psi.performance != null ? `<div class="psi">${[["Speed", psi.performance], ["Accessibility", psi.accessibility], ["Best practices", psi.bestPractices], ["SEO", psi.seo]].map(([l, v]) => `<div>${ring(v, 84, l)}<span>${l}</span></div>`).join("")}</div>
          <div class="vitals">${[["Largest paint", psi.lcp, "How long until the main content shows. Under 2.5 s is good."], ["First paint", psi.fcp, "When the first thing appears."], ["Layout shift", psi.cls, "How much things jump around while loading. Under 0.1 is good."], ["Blocking time", psi.tbt, "How long the page is frozen while loading."]].map(([l, v, t]) => `<div title="${t}"><small>${l}</small><b class="tnum">${esc(v || "–")}</b></div>`).join("")}</div>`
        : `<div class="banner warn" style="margin:8px 0 0">Google didn't give scores this time: ${esc(psi.error || "no answer")}.</div>
           <p class="help">Google's free PageSpeed test is shared by everyone, so it often runs out. To get your scores every day, make a free key: go to <a href="https://developers.google.com/speed/docs/insights/v5/get-started#APIKey" target="_blank" rel="noopener">Google's PageSpeed page</a> → <b>Get a Key</b>. Then add it in Supabase → Edge Functions → Secrets as <code>PSI_API_KEY</code>.</p>`}
      </section>
    </div>
    <section class="panel"><h2>Whole site</h2>
      ${siteRow(site.sitemap?.ok, `Sitemap found (${site.sitemap?.urls} pages listed)`, "No sitemap", "A sitemap lists your pages so Google finds all of them. Add sitemap.xml to the site.")}
      ${siteRow(site.robots?.ok && !site.robots?.blocksAll, "robots.txt is set up", site.robots?.blocksAll ? "robots.txt blocks Google from everything" : "No robots.txt", "robots.txt tells search engines what they may look at and where your sitemap is.")}
      ${siteRow(site.redirect?.ok, "builtbyjoey.dev sends people to the right address", "The address without www doesn't redirect", "Make one address send people to the other so Google sees one site.")}
      <p class="help" style="margin-top:12px">Next step for more Google traffic: add your site to <a href="https://search.google.com/search-console" target="_blank" rel="noopener">Google Search Console</a> (free) and submit <code>https://builtbyjoey.dev/sitemap.xml</code>. It shows which searches you appear for.</p>
    </section>
    ${psi.fails?.length ? `<section class="panel"><h2>Google's suggestions</h2>${help("The biggest things PageSpeed thinks would help your home page.")}${psi.fails.map(f => `<div class="chk bad"><span class="chk-i">!</span><span><b>${esc(f.title)}</b>${f.value ? `<small>${esc(f.value)}</small>` : ""}</span></div>`).join("")}</section>` : ""}
    <section class="panel"><div class="panel-h"><div><h2>Page by page</h2>${help("Tap a page to see every check, what it found, and how to fix it.")}</div></div>
      ${S.pages.map(p => { const f = p.checks.filter(c => !c.ok), u = f.filter(c => c.level === "error").length;
        return `<details class="pg"><summary><span class="pg-path"><b>${esc(p.path)}</b><small>${esc(p.title || "")}</small></span><span class="pg-meta tnum">${p.status === 200 ? `${p.ms} ms · ${p.kb} KB` : "Error " + p.status}</span><span class="chip ${u ? "bad" : f.length ? "warn" : "ok"}">${u ? u + " urgent" : f.length ? f.length + " to fix" : "All good"}</span></summary>
          ${p.checks.slice().sort((a, b) => a.ok - b.ok).map(c => `<div class="chk ${c.ok ? "ok" : c.level === "error" ? "bad" : "warn"}"><span class="chk-i">${c.ok ? "✓" : LEVEL[c.level][0]}</span><span><b>${esc(c.label)}</b>${c.value ? `<small class="val">${esc(c.value)}</small>` : ""}${!c.ok && c.fix ? `<small>${esc(c.fix)}</small>` : ""}</span>${c.ok ? "" : `<span class="lvl">${LEVEL[c.level][1]}</span>`}</div>`).join("")}
        </details>`; }).join("")}
    </section>
    <section class="panel"><h2>Uptime & speed</h2>${help("How quickly each page answered on recent checks. If a page stops loading, it shows here and in Needs you.")}
      <div class="tbl2"><div class="th"><span>Check</span><span>Pages up</span><span>Avg response</span></div>${hist.slice(0, 10).map(h => { const up = h.pages.filter(p => p.status === 200).length, avg = Math.round(h.pages.reduce((a, p) => a + p.ms, 0) / Math.max(1, h.pages.length)); return `<div class="tr2"><span>${new Date(h.ran_at).toLocaleString("en-AU", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}</span><span class="tnum ${up < h.pages.length ? "err" : ""}">${up}/${h.pages.length}</span><span class="tnum muted">${avg} ms</span></div>`; }).join("")}</div>
    </section>`;
}
async function runSeo(btn) {
  btn.disabled = true; const label = btn.textContent, box = $("#seoProg"), t0 = Date.now(), EST = 60;
  const tick = setInterval(() => {
    const s = (Date.now() - t0) / 1000; if (s < 1) return;
    btn.textContent = "Checking…";
    if (s < 10) { box.innerHTML = `<div class="sk" style="height:76px;margin-bottom:18px"></div>`; return; }
    const step = s < 15 ? "Loading each page of your site" : s < 25 ? "Checking titles, descriptions and headings" : "Waiting for Google's speed test";
    box.innerHTML = `<div class="panel" style="margin-bottom:18px"><b>${step}…</b><div class="muted" style="font-size:14px;margin:4px 0 10px">about ${Math.max(3, Math.round(EST - s))}s left</div><div class="bar"><i style="width:${Math.min(95, s / EST * 100)}%"></i></div></div>`;
  }, 300);
  const { data, error } = await sb.functions.invoke("seo", { body: {} });
  clearInterval(tick); btn.disabled = false; btn.textContent = label; box.innerHTML = "";
  if (error || data?.error) { toast(data?.error || "The check didn't finish. Try again.", true); return; }
  toast(`Done. Score ${data.score}/100`);
  if (location.hash.startsWith("#/seo")) viewSeo($("#main"));
}

/* ================= ASK AI LOG ================= */
async function viewAsk(main) {
  crumbs([["Home", "#/"], ["Ask AI", ""]]);
  main.innerHTML = `<div class="page-head"><div><p class="mono muted">The chat bubble on your website</p><h1>Ask AI</h1></div><a class="btn small" href="../#ask" target="_blank" rel="noopener">Try it ↗</a></div>
    ${help("Every question visitors ask the Ask AI chat on your site. Use it to see what people want to know, then add answers to your wiki so it gets even better. Questions are kept for 30 days.")}<div id="askBody"></div>`;
  const body = $("#askBody");
  const stop = loading(body, `<div class="kpis k4">${Array.from({ length: 4 }, () => `<div class="sk" style="height:110px"></div>`).join("")}</div>${skRows(8)}`);
  const { data, error } = await sb.from("ask_log").select("id,question,mode,matched,created_at").order("created_at", { ascending: false }).limit(300);
  stop();
  if (error) { body.innerHTML = `<p class="err">${esc(friendly(error))}</p>`; return; }
  const wk = Date.now() - 7 * 864e5, recent = data.filter(q => new Date(q.created_at) > wk);
  const MODE = { ai: ["AI answer", "sent"], search: ["From your wiki", "queued"], private: ["Kept private", "bad"] };
  let filter = "all";
  const render = () => {
    const list = data.filter(q => filter === "all" || q.mode === filter);
    body.innerHTML = `<div class="kpis k4">
      ${kpi("#/ask", "Questions · 7 days", fmt(recent.length), `${fmt(data.length)} in the last 30 days`)}
      ${kpi("#/ask", "Answered by AI", fmt(data.filter(q => q.mode === "ai").length), "Written fresh from your wiki and site")}
      ${kpi("#/ask", "Answered from wiki", fmt(data.filter(q => q.mode === "search").length), "Straight from a wiki entry")}
      ${kpi("#/ask", "Kept private", fmt(data.filter(q => q.mode === "private").length), "Personal questions it politely refused")}</div>
      <div class="quick" style="margin:0 0 14px">${[["all", "All"], ["ai", "AI answers"], ["search", "From wiki"], ["private", "Kept private"]].map(([k, v]) => `<button class="btn small ${filter === k ? "primary" : "ghost"}" data-f="${k}">${v}</button>`).join("")}</div>
      ${list.length ? `<div class="tbl">${list.map(q => `<div class="tr" style="grid-template-columns:1fr auto auto"><span style="min-width:0"><b style="font-weight:600">${esc(q.question)}</b>${q.matched ? `<div class="muted" style="font-size:13px">Used: ${esc(Array.isArray(q.matched) ? q.matched.join(", ") : String(q.matched)).slice(0, 120)}</div>` : ""}</span><span class="chip ${MODE[q.mode]?.[1] || ""}">${MODE[q.mode]?.[0] || q.mode}</span><span class="muted tnum" style="font-size:13px">${ago(q.created_at)}</span></div>`).join("")}</div>` : `<div class="empty">No questions yet.</div>`}`;
    $$("[data-f]", body).forEach(b => b.onclick = () => { filter = b.dataset.f; render(); });
  };
  render();
}

/* ================= SETTINGS & APP ================= */
let deferredInstall = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstall = e; const b = $("#installBtn"); if (b) b.hidden = false; });
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
async function viewSettings(main) {
  crumbs([["Home", "#/"], ["Settings & app", ""]]);
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent), noTrack = (() => { try { return !!localStorage.getItem("js.notrack"); } catch { return false; } })();
  main.innerHTML = `<div class="page-head"><div><p class="mono muted">Owner</p><h1>Settings & app</h1></div></div>
    <div class="dash-cols">
      <section class="panel"><h2>Phone app</h2>
        ${standalone() ? `<p>✅ You're using Studio as an app. It opens full screen from your home screen.</p>`
          : `<p class="muted">Put Studio on your home screen and it opens like a normal app: full screen, with its own icon.</p>
          <button class="btn primary" id="installBtn" ${deferredInstall ? "" : "hidden"}>Install Studio app</button>
          <ol class="steps">${ios ? `<li>Open this page in <b>Safari</b> on your iPhone.</li><li>Tap the <b>Share</b> button (the square with an arrow).</li><li>Scroll down and tap <b>Add to Home Screen</b>, then <b>Add</b>.</li>`
            : `<li>On your phone, open <b>builtbyjoey.dev/studio</b> in Chrome or Safari.</li><li><b>iPhone:</b> Share → Add to Home Screen.</li><li><b>Android:</b> tap the ⋮ menu → Install app (or the Install button above).</li>`}</ol>`}
        <div class="qr-row"><img alt="QR code to open Studio on your phone" width="132" height="132" src="https://api.qrserver.com/v1/create-qr-code/?size=264x264&margin=8&data=${encodeURIComponent("https://builtbyjoey.dev/studio/")}" loading="lazy"><p class="muted" style="margin:0">Scan with your phone's camera to open Studio there.</p></div>
      </section>
      <section class="panel"><h2>Your visits</h2>
        <label class="row-switch"><button class="switch" id="ntSw" role="switch" aria-checked="${noTrack}" aria-label="Don't count my visits"></button><span><b>Don't count my own visits</b><small class="muted">On this device, so your analytics only show real visitors.</small></span></label>
        <h2 style="margin-top:22px">Account</h2><p class="muted" style="margin:6px 0 12px">${esc(me.email)}</p>
        <div class="quick" style="margin:0"><a class="btn small" href="#/account">Name & password</a><button class="btn small danger" id="out2">Log out</button></div>
      </section>
    </div>
    <section class="panel"><h2>What runs automatically</h2>${help("Studio's robots. They run on their own, even when your computer is off.")}
      <div class="tbl2"><div class="th"><span>Job</span><span>When (Sydney)</span><span>Status</span></div>
        <div class="tr2"><span><b>Send emails</b><small>Sends anything waiting in the outbox and retries failures</small></span><span>Every minute</span><span id="stMail" class="muted">Checking…</span></div>
        <div class="tr2"><span><b>The Weekly newsletter</b><small>Writes and sends to confirmed subscribers</small></span><span>Mondays ~8am</span><span id="stNl" class="muted">…</span></div>
        <div class="tr2"><span><b>SEO & health check</b><small>Checks every page and asks Google for speed scores</small></span><span>Daily ~5am</span><span id="stSeo" class="muted">…</span></div>
        <div class="tr2"><span><b>Weekly digest</b><small>Your automations' weekly summary emails</small></span><span>Mondays ~8am</span><span class="muted">Only if switched on</span></div>
        <div class="tr2"><span><b>Tidy-up</b><small>Clears old Ask AI questions and visit data</small></span><span>Daily</span><span class="ok-t">On</span></div>
      </div></section>`;
  const ib = $("#installBtn"); if (ib) ib.onclick = async () => { deferredInstall?.prompt(); await deferredInstall?.userChoice; deferredInstall = null; ib.hidden = true; };
  $("#ntSw").onclick = e => { const v = e.currentTarget.getAttribute("aria-checked") !== "true"; e.currentTarget.setAttribute("aria-checked", v); try { v ? localStorage.setItem("js.notrack", "1") : localStorage.removeItem("js.notrack"); } catch { } toast(v ? "Your visits won't be counted on this device" : "Your visits will be counted on this device"); };
  $("#out2").onclick = async () => { await sb.auth.signOut(); location.hash = ""; };
  emailStatus().then(st => { const e = $("#stMail"); if (!e) return; e.className = st && st.configured && st.ok !== false ? "ok-t" : "err"; e.textContent = !st || st.unreachable ? "Couldn't check" : !st.configured ? "Gmail not connected" : st.ok === false ? "Gmail login failing" : "Working"; });
  const [{ data: nl }, { data: seo }] = await Promise.all([sb.from("newsletter_settings").select("enabled").maybeSingle(), sb.from("seo_checks").select("ran_at").order("ran_at", { ascending: false }).limit(1).maybeSingle()]);
  if ($("#stNl")) { $("#stNl").className = nl?.enabled === false ? "muted" : "ok-t"; $("#stNl").textContent = nl?.enabled === false ? "Paused" : "On"; }
  if ($("#stSeo")) { $("#stSeo").className = seo ? "ok-t" : "muted"; $("#stSeo").textContent = seo ? "Last ran " + ago(seo.ran_at) : "Not run yet"; }
}

/* ---------- service worker (installable app) ---------- */
if ("serviceWorker" in navigator && location.protocol === "https:") window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => { }));

function showPreviewBar() {
  if ($("#pvBar")) return;
  const b = document.createElement("div"); b.id = "pvBar"; b.className = "pv-bar";
  b.innerHTML = `<span>👀 <b>Client preview.</b> This is exactly what your client sees. Nothing you do here is hidden from them.</span><button class="btn small primary" id="pvExit">Exit preview</button>`;
  document.body.prepend(b); document.body.classList.add("previewing");
  const setH = () => document.documentElement.style.setProperty("--pvh", b.offsetHeight + "px"); setH(); addEventListener("resize", setH);
  $("#pvExit").onclick = () => { const pid = previewPid; try { sessionStorage.removeItem("studio.viewAs"); } catch { } location.hash = pid ? "#/p/" + pid + "/people" : "#/"; location.reload(); };
}

// Buttons drawn into dialogs use data attributes instead of inline onclick (needed for the Content-Security-Policy).
document.addEventListener("click", (e) => {
  const t = e.target instanceof Element ? e.target : null; if (!t) return;
  if (t.closest("[data-close-dlg]")) { dlg.close(); return; }
  if (t.closest("[data-edit-project]")) projectDialog(current.project);
});
