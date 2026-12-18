import { Story, Grid, Fold, Links } from "@/components/site/story";
import d from "@/data/editorial.json";
import { PublishBookForm } from "@/components/site/forms/publish-book-form";

export const metadata = { title: "Publish My Book | Eagle Leap Publication" };

export default function Page(){
  return <Story hero={d.publish} action={["Submit New Book","#publish-book-form"]} className="publish-story">
    <Grid title="Books we publish" rows={[...d.types,["Thesis to Book","Turn your research into a book for a wider audience. Discuss structure, permissions and editorial needs with our team."]]} ids={["academic","textbooks","edited","","","","thesis"]}/>
    <Fold title="Publishing services" rows={d.support}/>
    <Links/>
    <PublishBookForm className="mx-auto max-w-3xl"/>
    <Fold title="Frequently asked questions" rows={d.publishFaq}/>
  </Story>;
}
