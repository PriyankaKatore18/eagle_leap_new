import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "./site-shell";
import { Enquiry } from "./editorial-tools";

function Text({lines}:{lines:string[]}){
  return lines.map((line,i)=><p key={i}>{line}</p>);
}

export function Story({hero,children,action=["Publish Your Book","/publish-my-book"],topic}:{
  hero:string[]; children:ReactNode; action?:string[]; topic?:string;
}){
  const [label,title,...body]=hero;
  return <SiteShell><div className="edition">
    <section className="paper lead"><div className="wrap">
      <div className="kicker">{label}</div><h1>{title}</h1>
      <p>{body[0]}</p><Link className="pill" href={action[1]}>{action[0]}<ArrowRight size={17}/></Link>
    </div></section>
    <div className="wrap story"><Text lines={body.slice(1)}/>{children}</div>
    {topic && <Enquiry topic={topic}/>}
  </div></SiteShell>
}

export function Block({data,id}:{data:string[];id?:string}){
  return <section className="block-copy" id={id}><h2>{data[0]}</h2>
    {data.slice(1).map((line,i)=>line.length<45?<strong key={i}>{line}</strong>:<p key={i}>{line}</p>)}
  </section>
}

type SectionProps={title:string;rows:string[][];ids?:string[];id?:string};

export function Grid({title,rows,ids}:SectionProps){
  return <section><h2>{title}</h2><div className="tiles">
    {rows.map(([name,desc,...more],i)=><article key={name} id={ids?.[i]||undefined}>
      <span>{String(i+1).padStart(2,"0")}</span><h3>{name}</h3><p>{desc}</p>
      {!!more.length && <details><summary>More details</summary><Text lines={more}/></details>}
    </article>)}
  </div></section>
}

export function Fold({title,rows,id}:SectionProps){
  return <section id={id}><h2>{title}</h2>
    {rows.map(([name,...body])=><details key={name}><summary>{name}</summary><Text lines={body}/></details>)}
  </section>
}

export function Links(){
  return <div className="actions">
    <Link className="pill" href="/packages">Publishing Packages →</Link>
    <Link className="under" href="/author-guidelines">Author Guidelines</Link>
    <Link className="under" href="/publishing-process">Publishing Process</Link>
  </div>
}
