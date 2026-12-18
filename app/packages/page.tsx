import { Story } from "@/components/site/story";
import d from "@/data/editorial.json";
import { packageNames } from "@/data/package-names";

export const metadata = { title: "Packages | Eagle Leap Publication" };

export default function Page(){
  return <Story hero={["Publishing","Publishing Packages","Compare six options for your book. Contact us to confirm the scope, cost and timeline before you choose."]} action={["Request a Quote","#enquiry"]} topic="Publishing packages" className="packages-story">
    <div className="tiles">{packageNames.map((name,i)=><article key={name}><span>0{i+1}</span><h3>{name}</h3>
      <p>{i<3?["₹5,000","₹7,000","₹14,000"][i]+" + 18% GST":"Price on request"}</p>
      <a className="under" href={i<2?"#compare":"#enquiry"}>{i<2?"Compare features":"Ask about this plan"} →</a>
    </article>)}</div>
    <section id="compare"><h2>Essentials & Money-Saver</h2>
    <table><thead><tr><th>Feature</th><th>Essentials</th><th>Money-Saver</th></tr></thead>
    <tbody>{d.plans.map(([label,a,b])=><tr key={label}><th>{label}</th><td>{a}</td><td>{b}</td></tr>)}</tbody></table></section>
  </Story>;
}
