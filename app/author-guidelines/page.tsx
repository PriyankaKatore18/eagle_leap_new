import { Story, Fold, Links } from "@/components/site/story";
import d from "@/data/editorial.json";

export const metadata = { title: "Author Guidelines | Eagle Leap Publication" };

export default function Page(){
  return <Story hero={d.guide} className="guidelines-story"><Fold title="Author guidelines" rows={d.guidelines}/><Links/></Story>;
}
