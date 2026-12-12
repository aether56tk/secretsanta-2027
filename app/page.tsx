"use client";

import { useState } from "react";
import { ArrowRight, Gift, Headphones, GraduationCap, BookOpen, AudioLines, Users, LockKeyhole, House, Info, Snowflake, X, Check, Copy } from "lucide-react";

const groups = [
  { id: "year-1", title: "1st Year", subtitle: "BASLP", capacity: 44, icon: GraduationCap, yellow: false },
  { id: "year-2", title: "2nd Year", subtitle: "BASLP", capacity: 44, icon: BookOpen, yellow: true },
  { id: "year-3", title: "3rd Year", subtitle: "BASLP", capacity: 43, icon: AudioLines, yellow: false },
  { id: "interns", title: "Interns", subtitle: "", capacity: 38, icon: Headphones, yellow: true },
  { id: "msc", title: "MSc", subtitle: "Audiology & Speech-Language Pathology", capacity: 11, icon: Users, yellow: true },
];

type Registration = { participantName: string; accessToken: string };

export default function Home() {
  const [selected, setSelected] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [registration, setRegistration] = useState<Registration | null>(null);
  const active = groups.find((group) => group.id === selected);

  async function submitRegistration(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!active || busy) return;
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/register-participant`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
          },
          body: JSON.stringify({ group: active.id, code, name }),
        }
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Registration failed. Please try again.");
      setRegistration({ participantName: result.participantName, accessToken: result.accessToken });
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to register. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function copyToken() {
    if (!registration) return;
    try {
      await navigator.clipboard.writeText(registration.accessToken);
      setMessage("Private access token copied. Keep it safe.");
    } catch {
      setMessage("Copy was blocked by your browser. Select and copy the token shown above.");
    }
  }

  function closeModal() {
    setSelected(null);
    setCode("");
    setName("");
    setMessage("");
    setRegistration(null);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07130f] text-[#fff5e8]">
      <div className="comic-snow" aria-hidden="true" />
      <div className="comic-lights" aria-hidden="true"><i/><i/><i/><i/><i/></div>
      <header className="relative z-10 mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-5 py-5 md:px-9">
        <a href="/" className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl border-[3px] border-[#f7c83d] bg-[#b51f1b] shadow-[4px_4px_0_#050907]"><Headphones size={27}/></span>
          <span><b className="block text-xl font-black tracking-[.13em]">JSS ISH</b><small className="text-sm text-[#d6d5c9]">Dharwad</small></span>
        </a>
        <nav className="flex flex-wrap items-center gap-2 text-sm font-bold">
          <a href="/" className="flex items-center gap-2 rounded-full bg-[#a91816] px-5 py-3 shadow-[0_3px_0_#4b0c0b]"><House size={17}/> Home</a>
          <a href="#how" className="flex items-center gap-2 rounded-full px-4 py-3 hover:bg-white/10"><Info size={17}/> How It Works</a>
          <a href="#rules" className="flex items-center gap-2 rounded-full px-4 py-3 hover:bg-white/10"><Gift size={18}/> Rules</a>
          <a href="/admin" className="flex items-center gap-2 rounded-full bg-[#a91816] px-5 py-3 shadow-[0_3px_0_#4b0c0b]"><LockKeyhole size={17}/> Admin Login</a>
        </nav>
      </header>

      <section className="relative z-10 mx-auto max-w-[1500px] px-5 pb-12 pt-7 text-center md:px-10 md:pt-5">
        <div className="pointer-events-none absolute left-0 top-32 hidden -rotate-12 text-8xl opacity-80 xl:block">🎅🏻</div>
        <div className="pointer-events-none absolute right-2 top-32 hidden rotate-6 text-8xl opacity-90 xl:block">🦌</div>
        <div className="mx-auto max-w-4xl">
          <div className="relative inline-block">
            <div className="comic-title relative z-10 text-6xl leading-[.9] sm:text-7xl md:text-9xl">
              <span className="block -rotate-2 text-white">SECRET</span>
              <span className="mt-1 block rotate-1 text-[#ed1d24]">SANTA <span className="inline-block -rotate-12 text-[#ffd52e]">🎁</span></span>
            </div>
            <span className="absolute -right-7 top-5 -z-0 text-5xl text-[#ffd52e]">〽</span>
            <span className="absolute -left-7 top-20 -z-0 text-5xl text-[#ffd52e]">✦</span>
          </div>
          <div className="mx-auto mt-5 inline-block -rotate-2 bg-[#fff0c9] px-7 py-3 text-base font-black text-[#15221b] shadow-[5px_5px_0_#a91816]">One Name. One Gift. One Secret. 🎁</div>
          <div className="mt-10 inline-block -rotate-1 bg-[#b51f1b] px-9 py-3 comic-brush text-3xl font-black italic sm:text-4xl">Choose Your Group</div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-[1320px] px-5 pb-16 md:px-10">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group, index) => {
            const Icon = group.icon;
            return (
              <article key={group.id} className={`group-card ${group.yellow ? "group-card-yellow" : "group-card-cream"} ${index === 4 ? "lg:col-span-2 lg:mx-auto lg:w-[62%]" : ""}`}>
                <div className="group-card-icon"><Icon size={43} strokeWidth={2.5}/></div>
                <h2 className="group-card-title">{group.title}{group.subtitle && <><br/><span>{group.subtitle}</span></>}</h2>
                <button onClick={() => { setSelected(group.id); setCode(""); setName(""); setMessage(""); setRegistration(null); }} className="group-enter">
                  <LockKeyhole size={17}/> Enter Code <ArrowRight size={18}/>
                </button>
                <span className="group-capacity">MAX CAPACITY · {group.capacity}</span>
                <span className="group-index">{String(index + 1).padStart(2, "0")} / 05</span>
              </article>
            );
          })}
        </div>
      </section>

      <section id="how" className="relative z-10 mx-auto grid max-w-5xl gap-4 px-5 pb-12 md:grid-cols-2">
        <div className="rounded-xl border border-white/15 bg-black/25 p-5"><h3 className="mb-2 flex items-center gap-2 text-lg font-black text-[#ffd52e]"><Snowflake size={19}/> How it works</h3><p className="text-sm leading-6 text-white/80">Choose your group, enter its private access code, and register your real name. Your group has its own separate Secret Santa draw.</p></div>
        <div id="rules" className="rounded-xl border border-white/15 bg-black/25 p-5"><h3 className="mb-2 flex items-center gap-2 text-lg font-black text-[#ffd52e]"><Gift size={19}/> The rules</h3><p className="text-sm leading-6 text-white/80">One participant gives one gift and receives one gift. No one is assigned themselves. Your recipient stays secret.</p></div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-5 py-6 text-center text-xs tracking-[.15em] text-white/55">JSS INSTITUTE OF SPEECH AND HEARING · DHARWAD · SECRET SANTA 2027</footer>

      {active && <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}>
        <div className="relative w-full max-w-md border-[4px] border-[#171b15] bg-[#fff0d2] p-7 text-[#15221b] shadow-[9px_9px_0_#b51f1b]">
          <button type="button" aria-label="Close" onClick={closeModal} className="absolute right-4 top-3"><X/></button>
          {!registration ? <>
            <div className="mb-4 grid h-12 w-12 place-items-center bg-[#f7c83d]"><LockKeyhole/></div>
            <p className="text-xs font-black tracking-[.2em] text-[#a91816]">PRIVATE GROUP ACCESS</p>
            <h3 className="mt-2 text-3xl font-black">{active.title} {active.subtitle}</h3>
            <p className="mt-2 text-sm text-[#526259]">Enter your group's code and your real name to register once.</p>
            <form onSubmit={submitRegistration}>
              <label className="mt-5 block text-xs font-black uppercase tracking-wider">Group access code</label>
              <input required value={code} onChange={(event) => setCode(event.target.value)} type="password" autoComplete="off" placeholder="Group access code" className="mt-2 w-full border-2 border-[#15221b]/25 bg-white px-4 py-3 outline-none focus:border-[#b51f1b]"/>
              <label className="mt-4 block text-xs font-black uppercase tracking-wider">Real name</label>
              <input required minLength={2} maxLength={100} value={name} onChange={(event) => setName(event.target.value)} type="text" autoComplete="name" placeholder="Enter your full real name" className="mt-2 w-full border-2 border-[#15221b]/25 bg-white px-4 py-3 outline-none focus:border-[#b51f1b]"/>
              <button disabled={busy} className="mt-5 flex w-full items-center justify-center gap-2 bg-[#a91816] px-5 py-3 font-black uppercase tracking-wider text-white disabled:opacity-60">{busy ? "Registering..." : "Register Name"} <ArrowRight size={17}/></button>
            </form>
            {message && <p role="alert" className="mt-4 text-sm font-semibold text-[#a91816]">{message}</p>}
          </> : <>
            <div className="mb-4 grid h-12 w-12 place-items-center bg-[#d7edcf] text-[#22552d]"><Check/></div>
            <p className="text-xs font-black tracking-[.2em] text-[#22552d]">REGISTRATION CONFIRMED</p>
            <h3 className="mt-2 text-3xl font-black">You're in, {registration.participantName}!</h3>
            <p className="mt-3 text-sm leading-6 text-[#526259]">Save this private access token. You will need it to securely view your Secret Santa assignment later. It cannot be recovered if lost without admin help.</p>
            <div className="mt-4 break-all border-2 border-dashed border-[#15221b]/30 bg-white p-3 font-mono text-xs">{registration.accessToken}</div>
            <button onClick={copyToken} className="mt-3 flex w-full items-center justify-center gap-2 bg-[#15221b] px-5 py-3 font-black uppercase tracking-wider text-white"><Copy size={16}/> Copy private token</button>
            {message && <p className="mt-3 text-sm font-semibold text-[#22552d]">{message}</p>}
            <button onClick={closeModal} className="mt-3 w-full border-2 border-[#15221b] px-5 py-3 font-black uppercase tracking-wider">Close</button>
          </>}
        </div>
      </div>}
    </main>
  );
}
