"use client";

import { FormEvent, useState } from "react";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { ShieldCheck, LogOut, Users, Gift, LockKeyhole, RefreshCw, AlertCircle } from "lucide-react";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "";
let client: SupabaseClient | null = null;
function getSupabase() {
  if (!supabaseUrl || !supabaseKey) throw new Error("Admin login is not configured. Please contact the site administrator.");
  if (!client) client = createClient(supabaseUrl, supabaseKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  return client;
}

type Group = {
  id: string; slug: string; name: string; capacity: number; registrationOpen: boolean;
  drawLocked: boolean; registered: number; verified: number; pendingVerification: number; drawStatus: string; drawnAt: string | null;
  participants: { id: string; name: string; registered: boolean; verified: boolean; registeredAt: string | null; participantId: string | null }[];
  assignments: { giver: string; recipient: string }[];
};
type Dashboard = { admin: { displayName: string; email?: string }; groups: Group[] };

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function loadDashboard(token?: string) {
    const supabase = getSupabase();
    let accessToken = token;
    if (!accessToken) {
      const { data } = await supabase.auth.getSession();
      accessToken = data.session?.access_token;
    }
    if (!accessToken) throw new Error("Please sign in again.");
    const response = await fetch(`${supabaseUrl}/functions/v1/admin-dashboard`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": supabaseKey,
        "Authorization": `Bearer ${accessToken}`,
      },
      body: JSON.stringify({}),
      cache: "no-store",
    });
    const data = await response.json();
    if (!response.ok) {
      if (response.status === 403) throw new Error("This account is not authorized for admin access.");
      if (response.status === 401) throw new Error("Your session expired. Please sign in again.");
      throw new Error(data.error || "Unable to load the admin dashboard.");
    }
    setDashboard(data);
  }

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError("");
    try {
      const supabase = getSupabase();
      const { data, error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (authError || !data.session) throw new Error("Email or password is incorrect.");
      await loadDashboard(data.session.access_token);
      setPassword("");
    } catch (e) {
      setDashboard(null);
      setError(e instanceof Error ? e.message : "Unable to sign in.");
    } finally { setBusy(false); }
  }

  async function runGroupAction(groupSlug: string, action: "set_registration" | "generate_draw" | "remove_participant" | "approve_registration", open?: boolean, participantId?: string) {
    setBusy(true); setError("");
    try {
      const supabase = getSupabase();
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      if (!token) throw new Error("Please sign in again.");
      const response = await fetch(`${supabaseUrl}/functions/v1/admin-actions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "apikey": supabaseKey, "Authorization": `Bearer ${token}` },
        body: JSON.stringify({ action, groupSlug, ...(typeof open === "boolean" ? { open } : {}), ...(participantId ? { participantId } : {}) }),
        cache: "no-store",
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Action failed.");
      await loadDashboard(token);
    } catch (e) { setError(e instanceof Error ? e.message : "Action failed."); }
    finally { setBusy(false); }
  }

  async function refresh() {
    setBusy(true); setError("");
    try { await loadDashboard(); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to refresh dashboard."); }
    finally { setBusy(false); }
  }

  async function signOut() {
    try { await getSupabase().auth.signOut(); } catch {}
    setDashboard(null); setEmail(""); setPassword(""); setError("");
  }

  return (
    <main className="min-h-screen bg-[#07130f] px-4 py-8 text-[#fff5e8] md:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <a href="/" className="text-sm font-bold text-[#ffd52e] hover:underline">← Back to Secret Santa</a>
          <div className="flex items-center gap-2 text-xs font-bold tracking-[.16em] text-white/60"><ShieldCheck size={17}/> PRIVATE ADMIN AREA</div>
        </header>

        {!dashboard ? (
          <section className="mx-auto mt-12 max-w-md rounded-2xl border border-white/15 bg-white/[.06] p-7 shadow-2xl">
            <div className="mb-5 grid h-14 w-14 place-items-center rounded-xl bg-[#b51f1b]"><LockKeyhole size={26}/></div>
            <p className="text-xs font-black tracking-[.2em] text-[#ffd52e]">JSS ISH · DHARWAD</p>
            <h1 className="mt-2 text-3xl font-black">Admin Login</h1>
            <p className="mt-2 text-sm leading-6 text-white/60">Sign in with your authorized administrator account.</p>
            <form onSubmit={signIn} className="mt-7 space-y-4">
              <div>
                <label htmlFor="admin-email" className="mb-2 block text-xs font-bold uppercase tracking-wider text-white/70">Email address</label>
                <input id="admin-email" type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} className="w-full rounded-lg border border-white/20 bg-black/30 px-4 py-3 outline-none focus:border-[#ffd52e]" placeholder="Admin email"/>
              </div>
              <div>
                <label htmlFor="admin-password" className="mb-2 block text-xs font-bold uppercase tracking-wider text-white/70">Password</label>
                <input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} className="w-full rounded-lg border border-white/20 bg-black/30 px-4 py-3 outline-none focus:border-[#ffd52e]" placeholder="Password"/>
              </div>
              {error && <p role="alert" className="flex items-start gap-2 text-sm text-red-300"><AlertCircle size={17} className="mt-0.5 shrink-0"/>{error}</p>}
              <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#b51f1b] px-5 py-3 font-black disabled:opacity-60">{busy ? "Signing in..." : "Sign in securely"} <ShieldCheck size={18}/></button>
            </form>
          </section>
        ) : (
          <>
            <section className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-black tracking-[.2em] text-[#ffd52e]">ADMIN DASHBOARD</p>
                <h1 className="mt-2 text-3xl font-black md:text-4xl">Welcome, {dashboard.admin.displayName}</h1>
                <p className="mt-2 text-sm text-white/55">{dashboard.admin.email}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={refresh} disabled={busy} className="flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-sm font-bold hover:bg-white/10"><RefreshCw size={16}/>{busy ? "Loading..." : "Refresh"}</button>
                <button onClick={signOut} className="flex items-center gap-2 rounded-lg bg-[#a91816] px-4 py-2 text-sm font-bold"><LogOut size={16}/> Sign out</button>
              </div>
            </section>

            {error && <p role="alert" className="mb-5 rounded-lg border border-red-400/30 bg-red-950/40 p-3 text-sm text-red-200">{error}</p>}

            <section className="grid gap-5 md:grid-cols-2">
              {dashboard.groups.map(group => (
                <article key={group.id} className="overflow-hidden rounded-xl border border-white/15 bg-white/[.05]">
                  <div className="border-b border-white/10 bg-black/20 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div><h2 className="text-xl font-black">{group.name}</h2><p className="mt-1 text-xs text-white/55">{group.verified} verified · {group.pendingVerification} awaiting identity check · {group.capacity} in draw</p></div>
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${group.drawStatus === "drawn" ? "bg-green-900/60 text-green-200" : "bg-amber-900/50 text-amber-200"}`}>{group.drawStatus === "drawn" ? "Automatic draw ready" : "Draw setup issue"}</span>
                    </div>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#ffd52e]" style={{width:`${Math.min(100, group.registered / Math.max(1, group.capacity) * 100)}%`}}/></div>
                  </div>
                  <div className="flex flex-wrap gap-2 border-b border-white/10 px-5 py-4">
                    <span className="rounded-lg border border-green-400/30 px-3 py-2 text-xs font-bold text-green-200">Assignments generated automatically · Locked</span>
                  </div>
                  <div className="grid gap-5 p-5">
                    <div>
                      <h3 className="mb-3 flex items-center gap-2 text-sm font-black text-[#ffd52e]"><Users size={16}/> Enrolled participants</h3>
                      {group.participants.length ? <ul className="space-y-2">{group.participants.map((p,i)=><li key={p.id} className="flex items-center justify-between gap-3 text-sm"><span>{i+1}. {p.name}</span><span className="flex shrink-0 items-center gap-2">{!p.registered ? <span className="text-xs text-amber-300">Not registered</span> : p.verified ? <span className="text-xs text-green-300">Identity verified</span> : <span className="text-xs text-amber-200">Pending verification</span>}{p.registered && p.registeredAt ? <span className="text-xs text-white/35">{new Date(p.registeredAt).toLocaleDateString()}</span> : null}{p.registered && !p.verified && p.participantId ? <span className="flex gap-1"><button disabled={busy} onClick={() => { if (confirm("Confirm you have checked " + p.name + " in person and approve their access?")) runGroupAction(group.slug, "approve_registration", undefined, p.participantId!); }} className="rounded bg-green-800 px-2 py-1 text-xs text-green-100 disabled:opacity-40">Verify</button><button disabled={busy} onClick={() => { if (confirm("Reject this unverified registration for " + p.name + "? They can register again afterwards.")) runGroupAction(group.slug, "remove_participant", undefined, p.participantId!); }} className="rounded border border-red-400/30 px-2 py-1 text-xs text-red-200 disabled:opacity-40">Reject</button></span> : null}</span></li>)}</ul> : <p className="text-sm text-white/40">No registrations yet.</p>}
                    </div>
                    <div className="border-t border-white/10 pt-4">
                      <h3 className="mb-3 flex items-center gap-2 text-sm font-black text-[#ffd52e]"><Gift size={16}/> Secret Santa assignments · Admin only</h3>
                      {group.assignments.length ? <ul className="space-y-2">{group.assignments.map((a,i)=><li key={i} className="flex items-center justify-between gap-3 rounded-lg bg-black/20 px-3 py-2 text-sm"><span className="font-semibold">{a.giver}</span><span className="text-[#ffd52e]">→</span><span className="text-right">{a.recipient}</span></li>)}</ul> : <p className="text-sm text-white/40">Assignments have not been generated.</p>}
                    </div>
                  </div>
                </article>
              ))}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
