"use client";

import { useState } from "react";
import { Gift, Snowflake, ArrowRight, LockKeyhole, Sparkles, TreePine, Star } from "lucide-react";

const groups = [
  { id: "year-1", name: "1st Year BASLP", cap: 44, tag: "THE ROOKIES", color: "bg-[#f2c14e]", ink: "text-[#17251e]", accent: "★" },
  { id: "year-2", name: "2nd Year BASLP", cap: 44, tag: "THE RISING CREW", color: "bg-[#e76f51]", ink: "text-white", accent: "✦" },
  { id: "year-3", name: "3rd Year BASLP", cap: 43, tag: "THE SENIOR SQUAD", color: "bg-[#86a98a]", ink: "text-[#14251d]", accent: "✷" },
  { id: "interns", name: "Interns", cap: 38, tag: "THE CLINIC LEGENDS", color: "bg-[#d8b4e2]", ink: "text-[#23162b]", accent: "✧" },
  { id: "msc", name: "MSc Audiology + Speech", cap: 11, tag: "THE MASTERMIND CLUB", color: "bg-[#f3dfc1]", ink: "text-[#14251d]", accent: "✳" },
];

export default function Home() {
  const [selected, setSelected] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const active = groups.find(g => g.id === selected);

  function enterGroup(e: React.FormEvent) {
    e.preventDefault();
    setMessage("The registration service is not connected yet. Add the secure Supabase functions before accepting participants.");
  }

  return (
    <main className="min-h-screen overflow-hidden">
      <div className="relative isolate">
        <div className="absolute inset-0 -z-10 noise opacity-30" />
        <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
          <a href="#" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl border-2 border-[#f2c14e] bg-[#c83d35] shadow-[4px_4px_0_#050907]"><Gift size={22}/></span>
            <span><b className="block text-sm tracking-[.18em]">JSS ISH</b><small className="text-xs text-[#b8c7bb]">DHARWAD · 2027</small></span>
          </a>
          <a href="/admin" className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-bold tracking-wider text-[#f5e9d5] transition hover:border-[#f2c14e] hover:text-[#f2c14e]"><LockKeyhole size={14}/> ADMIN</a>
        </header>

        <section className="mx-auto max-w-7xl px-5 pb-16 pt-12 text-center md:px-10 md:pb-24 md:pt-20">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#f2c14e]/50 bg-[#f2c14e]/10 px-4 py-2 text-[10px] font-bold tracking-[.2em] text-[#f2c14e]"><Snowflake size={14}/> THE JSS ISH HOLIDAY EXCHANGE</div>
          <div className="relative mx-auto max-w-4xl">
            <span className="doodle absolute -left-2 top-0 hidden text-5xl md:block">✳</span>
            <span className="doodle absolute -right-2 top-8 hidden text-5xl md:block">✦</span>
            <h1 className="comic-title text-6xl leading-[.95] text-[#fff4df] sm:text-7xl md:text-9xl">SECRET<br/><span className="text-[#f2c14e]">SANTA</span></h1>
            <div className="mt-5 inline-block -rotate-2 bg-[#c83d35] px-6 py-2 text-sm font-black tracking-[.3em] text-white shadow-[4px_4px_0_#080d0b] md:text-base">2027 EDITION</div>
          </div>
          <p className="mx-auto mt-9 max-w-xl text-base leading-7 text-[#d1d9d2] md:text-lg">One name. One gift. One secret. Pick your crew, enter its code, and let the holiday mystery begin.</p>
          <div className="mt-8 flex items-center justify-center gap-3 text-xs font-bold tracking-[.2em] text-[#f2c14e]"><span className="h-px w-10 bg-[#f2c14e]/60"/> CHOOSE YOUR GROUP <span className="h-px w-10 bg-[#f2c14e]/60"/></div>
        </section>
      </div>

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <article key={g.id} className={`paper-card relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-sm p-6 ${i === 0 ? "lg:rotate-1" : ""}`}>
              <span className="absolute -right-3 -top-8 rotate-12 text-[130px] font-black opacity-[.08]">{g.accent}</span>
              <div className="relative flex items-center justify-between">
                <span className={`rounded-full px-3 py-1 text-[9px] font-black tracking-[.17em] ${g.color} ${g.ink}`}>{g.tag}</span>
                <span className="font-mono text-xs opacity-60">0{i+1} / 05</span>
              </div>
              <div className="relative mt-8">
                <h2 className="max-w-[270px] text-3xl font-black leading-[1.02]">{g.name}</h2>
                <div className="mt-3 flex items-center justify-between">
                  <p className="font-mono text-xs opacity-60">MAX CAPACITY · {g.cap}</p>
                  <button onClick={() => { setSelected(g.id); setCode(""); setMessage(""); }} className="group flex items-center gap-2 rounded-full bg-[#14251d] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#c83d35]">ENTER CODE <ArrowRight size={14} className="transition group-hover:translate-x-1"/></button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-y border-white/15 py-6 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3"><TreePine className="text-[#86a98a]"/><p className="text-xs text-[#b8c7bb]">Made for the JSS ISH family · Dharwad</p></div>
          <p className="text-xs font-bold tracking-[.16em] text-[#f2c14e]">ONE NAME. ONE GIFT. ONE SECRET.</p>
        </div>
      </section>

      {active && <div className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4 backdrop-blur-sm" onMouseDown={e => { if(e.target===e.currentTarget) setSelected(null); }}>
        <form onSubmit={enterGroup} className="relative w-full max-w-md border-[3px] border-[#14251d] bg-[#fff4df] p-7 text-[#14251d] shadow-[9px_9px_0_#c83d35]">
          <button type="button" onClick={() => setSelected(null)} className="absolute right-4 top-3 text-2xl font-black">×</button>
          <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#f2c14e]"><LockKeyhole/></div>
          <p className="text-[10px] font-black tracking-[.22em] text-[#c83d35]">GROUP ACCESS</p>
          <h3 className="mt-2 text-3xl font-black">{active.name}</h3>
          <p className="mt-2 text-sm text-[#526259]">Enter the private access code shared with this group.</p>
          <input value={code} onChange={e=>setCode(e.target.value)} type="password" autoComplete="off" placeholder="Group access code" className="mt-6 w-full border-2 border-[#14251d]/20 bg-white px-4 py-3 outline-none focus:border-[#c83d35]" />
          <button className="mt-4 w-full bg-[#c83d35] px-5 py-3 font-black tracking-wider text-white transition hover:bg-[#a82f29]">CONTINUE <ArrowRight className="ml-2 inline" size={16}/></button>
          {message && <p className="mt-4 text-sm font-semibold text-[#a82f29]">{message}</p>}
          <p className="mt-5 text-[10px] text-[#68766d]">Your group has a separate participant list and draw.</p>
        </form>
      </div>}

      <footer className="pb-8 text-center text-[10px] tracking-widest text-white/35">© 2027 JSS ISH SECRET SANTA · BUILT FOR GOOD SURPRISES <Star className="ml-1 inline text-[#f2c14e]" size={11}/></footer>
    </main>
  );
}
