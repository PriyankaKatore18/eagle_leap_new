import { Story, Block, Grid, Fold } from "@/components/site/story";
import d from "@/data/editorial.json";

export const metadata = { title: "Book Marketing | Eagle Leap Publication" };

export default function Page(){
  return <Story hero={d.marketing} action={["Request a Marketing Plan","#enquiry"]} topic="Book marketing" className="marketing-story">
    <Grid title="Book marketing services" rows={d.campaigns} ids={["","","branding","","press","launch"]}/>
    <Block data={d.kit}/><Fold title="Frequently asked questions" rows={d.marketFaq}/>
  </Story>;
}
