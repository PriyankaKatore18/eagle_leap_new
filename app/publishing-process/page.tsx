import { Story, Block, Grid, Fold, Links } from "@/components/site/story";
import d from "@/data/editorial.json";

export const metadata = { title: "Publishing Process | Eagle Leap Publication" };

export default function Page(){
  return <Story hero={d.process} className="process-story">
    <Grid title="Your publishing journey in eight steps" rows={d.steps}/>
    <Block data={d.prepare}/><Block data={d.timeline}/><Links/>
    <Fold title="Frequently asked questions" rows={d.processFaq}/>
  </Story>;
}
