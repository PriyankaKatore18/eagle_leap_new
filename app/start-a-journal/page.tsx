import { Story, Grid } from "@/components/site/story";
import d from "@/data/editorial.json";

export const metadata = { title: "Start A Journal | Eagle Leap Publication" };

export default function Page(){
  return <Story hero={d.start} action={["Request a Consultation","#enquiry"]} topic="Start a journal" className="start-journal-story">
    <Grid title="Journal publishing solutions" rows={d.solutions}/>
  </Story>;
}
