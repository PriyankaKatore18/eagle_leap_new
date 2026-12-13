import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkle } from "lucide-react";
import { FeaturedBooksCarousel } from "@/components/site/featured-books-carousel";
import { SiteShell } from "@/components/site/site-shell";
import { Enquiry } from "@/components/site/editorial-tools";
import { getCmsContent } from "@/lib/cms-store";
import copy from "@/data/editorial.json";
import war from "@/assets/featured-books/featured-book-2.jpg";
import meaning from "@/assets/featured-books/featured-book-7.jpg";
import organic from "@/assets/featured-books/featured-book-4.png";

export const dynamic = "force-dynamic";

export default async function HomePage(){
  const content=await getCmsContent();
  const books=content.products.filter(book=>book.status!=="draft" && book.status!=="archived");
  return <SiteShell>
    <div className="edition">
      <section className="paper">
        <div className="spread wrap">
          <div>
            <div className="kicker">Eagle Leap Publication</div>
            <h1>Bringing Authors<br/>and Ideas <em>to<br/>Readers</em></h1>
            <p>{copy.intro[0]}</p>
            <div className="actions">
              <Link className="pill" href="#enquiry">Start Publishing <ArrowRight size={18}/></Link>
              <Link className="under" href="/about">Discover More About Us</Link>
            </div>
          </div>
          <Link className="shelf" href="/store" aria-label="Explore our books">
            <div className="sun"/><Sparkle/><Sparkle/>
            <Image priority src={war} alt="The War Over Words"/>
            <Image priority src={organic} alt="Manures and Organic Farming"/>
            <Image priority src={meaning} alt="The Meaning We Withhold"/>
          </Link>
        </div>
      </section>
      <div className="index-links">{[["Publishing Process","publishing-process"],["Publishing Packages","packages"],["Author Services","author-services"],["Book Marketing","book-marketing"]].map(([label,url])=><Link key={url} href={"/"+url}>{label}<ArrowRight size={17}/></Link>)}</div>
      <FeaturedBooksCarousel books={books}/>
      <Enquiry/>
    </div>
  </SiteShell>
}
