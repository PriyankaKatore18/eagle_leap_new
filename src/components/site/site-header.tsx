"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/data/site-config";
import { SiteLogo } from "./site-logo";

const groups: [string, [string,string][]][] = [
  ["About", [["Our Company","/about"],["Our Founders","/about#founders"],["Mission & Vision","/about#mission"]]],
  ["Publishing", [["Publish Your Book","/publish-my-book"],["Publishing Process","/publishing-process"],["Publishing Packages","/packages"],["Academic & Textbook Publishing","/publish-my-book#academic"],["Edited Book Publication","/publish-my-book#edited"],["Thesis to Book","/publish-my-book#thesis"]]],
  ["Author Services", [["Individual Services","/author-services"],["Writing Services","/author-services#writing"],["Submit New Book","/publish-my-book#publish-book-form"],["Author Dashboard",siteConfig.authorDashboardUrl],["MRP & Royalty Calculator","/royalty-calculator"]]],
  ["Book Marketing", [["Book Marketing","/book-marketing"],["Author Promotion","/book-marketing#branding"],["PR Services","/book-marketing#press"],["Book Launch & Promotion","/book-marketing#launch"]]],
  ["Journals", [["Our Journals","/journals"],["BJDD","https://bjddjournal.org/"],["Call for Papers","/call-for-paper"],["Special Issues & Conferences","/journals#institutions"],["Start a Journal","/start-a-journal"]]],
  ["Resources", [["Blog & Insights","/blog"],["Author Guidelines","/author-guidelines"],["FAQs","/faqs"]]]
];

export function SiteHeader(){
  const [mobile,setMobile]=useState(false);
  const [active,setActive]=useState("");
  function close(){setActive("");setMobile(false)}
  return <header className="mast" onKeyDown={e=>{if(e.key==="Escape") close()}}
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)) close()}}
    onClick={e=>{if((e.target as Element).closest("a")) close()}}>
    <SiteLogo size="md" priority/>
    <nav aria-label="Main" id="main-menu" className={mobile?"visible-menu":""}>
      {groups.map(([name,links])=><div key={name} className="group-menu">
        <button aria-expanded={active===name} onClick={()=>setActive(active===name?"":name)}>{name}<ChevronDown size={13}/></button>
        {active===name && <div className="sub-menu">{links.map(([label,url])=><Link key={label} href={url}>{label}</Link>)}</div>}
      </div>)}
      <Link href="/printing">Printing</Link>
      <a href={siteConfig.bookStoreUrl}>Bookshelf <ArrowUpRight size={14}/></a>
      <Link href="/contact">Contact</Link>
    </nav>
    <Link className="pill" href="/publish-my-book">Publish Your Book <ArrowUpRight size={16}/></Link>
    <button className="toggle-menu" aria-label="Toggle menu" aria-expanded={mobile} aria-controls="main-menu" onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button>
  </header>
}
