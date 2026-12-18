import { Story, Fold } from "@/components/site/story";
import d from "@/data/editorial.json";

export const metadata = { title: "FAQs | Eagle Leap Publication" };

export default function Page(){
  return <Story hero={["Resources","Frequently asked questions","Browse answers about publishing, royalties, distribution and journals."]} action={["Contact Us","/contact"]} className="faq-story">
    <div className="topics">{d.faq.map(({title},i)=><a key={title} href={"#topic-"+i}>{title}</a>)}</div>
    {d.faq.map(({title,items},i)=><Fold key={title} id={"topic-"+i} title={title} rows={items}/>)}
  </Story>;
}
