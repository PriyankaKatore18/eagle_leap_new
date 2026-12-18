import { Story, Block, AboutNarrative, Grid, Fold, MissionVision } from "@/components/site/story";
import d from "@/data/editorial.json";

export const metadata = { title: "About | Eagle Leap Publication" };

export default function Page(){
  return <Story hero={d.about} action={["Meet Our Founders","#founders"]} className="about-story">
    <AboutNarrative data={d.company} index="01"/><AboutNarrative data={d.journey} index="02" journey/>
    <Grid title="What we do" rows={d.work}/>
    <MissionVision data={d.mission}/>
    <Fold title={d.values[0]} rows={Array.from({length:5},(_,i)=>d.values.slice(i*2+1,i*2+3))}/>
    <Block id="founders" data={d.founders}/>
  </Story>;
}
