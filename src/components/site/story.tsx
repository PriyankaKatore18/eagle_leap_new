import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Eye } from "lucide-react";
import { SiteShell } from "./site-shell";
import { Enquiry } from "./editorial-tools";
const art:[string,string][]=[["/images/cd6fc9e5013ac7337d4634790f99bfa9.jpg","An editorial publishing workspace"],["/images/1958211c5f6bf6adc375a43a1787109b.jpg","Books arranged in a thoughtful editorial setting"],["/images/3b0e82e82d74274a76cf9546f4fc0736.jpg","Research and ideas represented in print"]];
function Text({lines}:{lines:string[]}){return lines.map((line,i)=><p key={i}>{line}</p>)}
export function Story({hero,children,action=["Publish Your Book","/publish-my-book"],topic,className}:{hero:string[];children:ReactNode;action?:string[];topic?:string;className?:string}){
 const [label,title,...body]=hero;
 const aboutPage=className==="about-story";
 const publishPage=className==="publish-story";
 return <SiteShell><div className={`edition ${className??""}`}><section className={`story-cover${className==="about-story"?" about-banner":className==="author-services-story"?" services-banner":className==="royalty-story"?" royalty-banner":className==="process-story"?" process-banner":className==="packages-story"?" packages-banner":className==="marketing-story"?" marketing-banner":className==="journals-story"?" call-paper-banner":className==="start-journal-story"?" journal-banner":className==="guidelines-story"?" guidelines-banner":className==="faq-story"?" faq-banner":""}`}><div className="story-cover-image"><Image src={art[title.length%art.length][0]} alt={art[title.length%art.length][1]} fill priority sizes="(max-width:850px) 100vw, 45vw"/></div><div className="story-cover-copy"><div className="kicker">{label}</div><h1>{title}</h1><p>{body[0]}</p><Link className="pill" href={action[1]}>{action[0]}<ArrowRight size={17}/></Link><span className="story-cover-index">EAGLE LEAP PUBLICATION · PUNE</span></div></section><div className="wrap story">{aboutPage&&body[1]&&<div className="about-intro"><span>Our approach</span><p>{body[1]}</p></div>}{!aboutPage&&!publishPage&&<Text lines={body.slice(1)} />}{children}</div>{topic&&<Enquiry topic={topic}/>}</div></SiteShell>
}
export function Block({data,id}:{data:string[];id?:string}){return <section className="block-copy" id={id}><h2>{data[0]}</h2><div className="block-body">{data.slice(1).map((line,i)=>line.length<45?<strong key={i}>{line}</strong>:<p key={i}>{line}</p>)}</div></section>}
export function AboutNarrative({data,index,journey=false}:{data:string[];index:string;journey?:boolean}){
 const paragraphs=data.slice(1);
 return <section className={`about-narrative${journey?" about-narrative-journey":""}`}>
  <div className="about-narrative-heading"><span>{index}</span><h2>{data[0]}</h2></div>
  {journey?<div className="about-timeline">{paragraphs.map((paragraph,i)=><div className="about-timeline-item" key={paragraph}><span>{i===0?"2021":""}</span><p>{paragraph}</p></div>)}</div>:<div className="about-narrative-grid"><p className="about-narrative-lead">{paragraphs[0]}</p><div className="about-narrative-copy">{paragraphs.slice(1).map(paragraph=><p key={paragraph}>{paragraph}</p>)}</div></div>}
 </section>;
}
export function MissionVision({data}:{data:string[]}){
 const visionIndex=data.indexOf("Our Vision");
 const items=[
  {title:data[1],icon:Compass,copy:data.slice(2,visionIndex)},
  {title:data[visionIndex],icon:Eye,copy:data.slice(visionIndex+1)},
 ];
 return <section id="mission" className="mission-vision-section">
  <div className="mission-vision-intro">
   <p className="mission-vision-eyebrow">Our Purpose</p>
   <h2>{data[0]}</h2>
   <p>Clear principles guide how we support authors and grow as a publishing house.</p>
  </div>
  <div className="mission-vision-grid">
   {items.map(({title,icon:Icon,copy})=><article className="mission-vision-card" key={title}>
    <div className="mission-vision-icon"><Icon aria-hidden="true"/></div>
    <div><p className="mission-vision-label">Eagle Leap Publication</p><h3>{title}</h3></div>
    <div className="mission-vision-copy">{copy.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</div>
   </article>)}
  </div>
 </section>;
}
type SectionProps={title:string;rows:string[][];ids?:string[];id?:string};
export function Grid({title,rows,ids}:SectionProps){return <section className="story-grid-section"><h2>{title}</h2><div className="tiles">{rows.map(([name,desc,...more],i)=><article key={name} id={ids?.[i]||undefined}><span>{String(i+1).padStart(2,"0")}</span><h3>{name}</h3><p>{desc}</p>{!!more.length&&<details><summary>More details</summary><Text lines={more}/></details>}</article>)}</div></section>}
export function Fold({title,rows,id}:SectionProps){return <section id={id} className="story-fold"><h2>{title}</h2>{rows.map(([name,...body])=><details key={name}><summary>{name}</summary><Text lines={body}/></details>)}</section>}
export function Links(){return <div className="actions"><Link className="pill" href="/packages">Publishing Packages →</Link><Link className="under" href="/author-guidelines">Author Guidelines</Link><Link className="under" href="/publishing-process">Publishing Process</Link></div>}
