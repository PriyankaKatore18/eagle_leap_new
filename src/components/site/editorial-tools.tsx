"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import copy from "@/data/editorial.json";
import { submitContact } from "@/lib/api";

export function Enquiry({topic="Publishing"}:{topic?:string}){
  const [status,setStatus]=useState("");
  const fields=[["Manuscript Status",copy.status],["Book Category",copy.categories],["Publishing Service",copy.services]] as const;
  return <section className="paper" id="enquiry"><div className="wrap enquiry">
    <div className="kicker">{topic} enquiry</div>
    <h2>{topic==="Publishing"?"Have a Book in Mind?":"Tell us about your project"}</h2>
    <p>Whether your manuscript is ready or you’re just getting started, tell us about your project. Our publishing team will help you with the next steps.</p>
    <form className="sheet" onSubmit={async e=>{
      e.preventDefault();
      const form=e.currentTarget;
      const {name,email,phone,website,...answers}=Object.fromEntries(new FormData(form)) as Record<string,string>;
      if(website)return;
      setStatus("Sending…");
      try{
        await submitContact({name,email,phone,service:topic,message:Object.entries(answers).map(([key,value])=>key+" — "+value).join("\n")});
        form.reset();
        setStatus("Thank you for contacting Eagle Leap Publication. We have received your enquiry.");
      }catch{setStatus("We couldn't send your enquiry. Please try again.")}
    }}>
      <input hidden name="website" autoComplete="off"/>
      <label>Full Name<input required name="name" autoComplete="name" maxLength={120}/></label>
      <label>Email Address<input required name="email" type="email" autoComplete="email"/></label>
      <label>Phone Number<input required name="phone" type="tel" autoComplete="tel" pattern="[+]?[0-9 ]{8,18}"/></label>
      {topic==="Publishing" && fields.map(([label,options])=><label key={label}>{label}<select name={label} required defaultValue=""><option disabled value="">Select an option</option>{options.map(x=><option key={x}>{x}</option>)}</select></label>)}
      {topic!=="Publishing" && <label>Project details<textarea required name="Project" maxLength={2000}/></label>}
      <label className="consent"><input type="checkbox" required/> I agree to the <a href="/privacy-policy">privacy policy</a>.</label>
      <button className="pill" disabled={status==="Sending…"}>Submit Enquiry <ArrowRight size={16}/></button>
      <output>{status}</output>
    </form>
  </div></section>
}

export function Calculator(){
  const [values,set]=useState([350,40,120,30]);
  const [mrp,discount,cost,share]=values;
  const profit=mrp*(1-discount/100)-cost;
  return <div className="sheet">
    {["Book MRP (₹)","Sales discount (%)","Total costs per copy (₹)","Author share of profit (%)"].map((label,i)=>
      <label key={label}>{label}<input type="number" min={0} max={i%2?100:undefined} value={values[i]} onChange={e=>set(values.map((v,n)=>n===i?Math.max(0,Math.min(i%2?100:Infinity,Number(e.target.value))):v))}/></label>)}
    <output>Estimated royalty per copy <strong>₹{(Math.max(0,profit)*share/100).toFixed(2)}</strong><br/>
    Break-even MRP {discount===100?"unavailable":"₹"+(cost/(1-discount/100)).toFixed(2)}</output>
  </div>
}
