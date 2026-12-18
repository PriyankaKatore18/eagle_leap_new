import { Story, Block, Grid, Links } from "@/components/site/story";
import d from "@/data/editorial.json";

export const metadata = { title: "Author Services | Eagle Leap Publication" };

export default function Page(){
  return <Story hero={d.individual} action={["Request a Quote","#enquiry"]} topic="Author services" className="author-services-story">
    <Grid title="Choose the services you need" rows={d.offers}/>
    <Block id="writing" data={["Writing Services","Need help developing a chapter, refining your language or translating a book? Tell us your subject, audience, word count and preferred language."]}/>
    <Links/>
  </Story>;
}
