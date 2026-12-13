import { Story, Block, Grid, Fold } from "@/components/site/story";
import d from "@/data/editorial.json";

export const metadata = { title: "About | Eagle Leap Publication" };

export default function Page(){
  return <Story hero={d.about} action={["Meet Our Founders","#founders"]}>
    <Block data={d.company}/><Block data={d.journey}/>
    <Grid title="What we do" rows={d.work}/>
    <Block id="mission" data={d.mission}/>
    <Fold title={d.values[0]} rows={Array.from({length:5},(_,i)=>d.values.slice(i*2+1,i*2+3))}/>
    <Block id="founders" data={d.founders}/>
  </Story>;
}
