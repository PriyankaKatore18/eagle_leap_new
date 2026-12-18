import { Story } from "@/components/site/story";
import { Calculator } from "@/components/site/editorial-tools";

export const metadata = { title: "Royalty Calculator | Eagle Leap Publication" };

export default function Page(){
  return <Story hero={["Author Services","MRP & Royalty Calculator","Enter your price, discount and costs. The example uses the Essentials and Money-Saver rate. Your agreement determines your actual royalty."]} action={["Compare Packages","/packages"]} className="royalty-story">
    <Calculator/>
  </Story>;
}
