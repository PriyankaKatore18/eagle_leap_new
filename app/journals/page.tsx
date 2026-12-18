import { Story, Block } from "@/components/site/story";
import d from "@/data/editorial.json";

export const metadata = { title: "Journals | Eagle Leap Publication" };

export default function Page(){
  return <Story hero={d.journals} action={["Call for Papers","/call-for-paper"]} topic="Journal publishing" className="journals-story">
    <Block data={d.bjdd}/><a className="pill" href="https://bjddjournal.org/">Visit BJDD ↗</a>
    <Block id="institutions" data={d.institutions}/><a className="pill" href="/start-a-journal">Start a Journal →</a>
  </Story>;
}
