"use client";
import { useEffect, useState } from "react";
import { Gift, ArrowLeft, ShieldCheck } from "lucide-react";

const url=process.env.NEXT_PUBLIC_SUPABASE_URL||"";
const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY||"";
export default function ResultPage(){
 const [state,setState]=useState<"loading"|"pending"|"drawn"|"error">("loading");
 const [recipient,setRecipient]=useState("");
 const [message,setMessage]=useState("");
 useEffect(()=>{
  let active=true;
  async function load(){
   try{
    const queryId=new URLSearchParams(window.location.search).get("id");\n    const id=queryId||localStorage.getItem("ss2026:lastParticipantId");
    const token=id?localStorage.getItem(`ss2026:participant:${id}`):null;
    if(!id||!token)throw new Error("This browser does not have your private registration credential. Please return to the device you used to register.");
    const response=await fetch(`${url}/functions/v1/participant-result`,{method:"POST",headers:{"Content-Type":"application/json","apikey":key,"Authorization":`Bearer ${token}`},body:JSON.stringify({participantId:id}),cache:"no-store"});
    const data=await response.json();
    if(!response.ok)throw new Error(data.error||"Unable to retrieve your result.");
    if(!active)return;
    if(data.status==="pending"){setState("pending");setMessage(data.message||"The draw has not been completed yet.");}
    else{setRecipient(data.recipientName);setState("drawn");}
   }catch(e){if(active){setState("error");setMessage(e instanceof Error?e.message:"Unable to retrieve your result.");}}
  }
  load();return()=>{active=false;};
 },[]);
 return <main className="min-h-screen bg-[#07130f] px-5 py-10 text-[#fff5e8]"><div className="mx-auto max-w-xl">
  <a href="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#ffd52e]"><ArrowLeft size={16}/> Back to Secret Santa</a>
  <section className="mt-12 rounded-2xl border border-white/15 bg-white/[.06] p-8 text-center">
   <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#b51f1b]"><Gift size={30}/></div>
   <p className="mt-6 text-xs font-black tracking-[.2em] text-[#ffd52e]">JSS ISH · PRIVATE RESULT</p>
   <h1 className="mt-2 text-3xl font-black">Your Secret Santa</h1>
   {state==="loading"&&<p className="mt-5 text-white/60">Checking your private result...</p>}
   {state==="pending"&&<p className="mt-5 text-white/70">{message}</p>}
   {state==="drawn"&&<><p className="mt-5 text-white/70">You are giving a gift to</p><p className="mt-3 text-3xl font-black text-[#ffd52e]">{recipient}</p><p className="mt-5 text-xs text-white/50"><ShieldCheck className="mr-1 inline" size={14}/> Only your assignment is shown here. Keep it secret!</p></>}
   {state==="error"&&<p role="alert" className="mt-5 text-sm text-red-200">{message}</p>}
  </section></div></main>;
}