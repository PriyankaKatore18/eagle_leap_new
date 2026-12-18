import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkle } from "lucide-react";
import { FeaturedBooksCarousel } from "@/components/site/featured-books-carousel";
import { AuthorTrustShowcase } from "@/components/site/author-trust-showcase";
import { HomeCounterBar } from "@/components/site/home-counter-bar";
import { PublishingServicesShowcase } from "@/components/site/publishing-services-showcase";
import { PublishingJourneyShowcase } from "@/components/site/publishing-journey-showcase";
import { CtaBand } from "@/components/site/cta-band";
import { TestimonialsCarousel } from "@/components/site/testimonials-carousel";
import { SiteShell } from "@/components/site/site-shell";
import { Enquiry } from "@/components/site/editorial-tools";
import { getCmsContent } from "@/lib/cms-store";
import copy from "@/data/editorial.json";
import war from "@/assets/featured-books/featured-book-2.jpg";
import meaning from "@/assets/featured-books/featured-book-7.jpg";
import organic from "@/assets/featured-books/featured-book-4.png";

export const dynamic = "force-dynamic";

const features = [
  { title: "Publishing Process", href: "/publishing-process", image: "/images/1958211c5f6bf6adc375a43a1787109b.jpg", tag: "A clear path" },
  { title: "Publishing Packages", href: "/packages", image: "/images/1524ab846b5143283713d6592d75ea32.jpg", tag: "Find your fit" },
  { title: "Author Services", href: "/author-services", image: "/images/72eb690fee6a7d05aa6c971c17186551.jpg", tag: "Expert support" },
  { title: "Book Marketing", href: "/book-marketing", image: "/images/3b0e82e82d74274a76cf9546f4fc0736.jpg", tag: "Reach readers" },
];

export default async function HomePage(){
  const content=await getCmsContent();
  const books=content.products.filter(book=>book.status!=="draft" && book.status!=="archived");
  const testimonials=content.testimonials.filter(item=>item.status==="published" && item.home!==false);
  return <SiteShell><div className="edition home-editorial">
    <section className="home-cover"><Image src="/images/publisher-editorial-hero.png" alt="An open book and a carefully arranged stack of books in a warm library" fill priority sizes="100vw"/><div className="home-cover-shade"/>
      <div className="home-cover-content"><div className="kicker">Eagle Leap Publication · Pune, India</div><h1><span>Bringing Authors</span><span>and Ideas <em>to Readers</em></span></h1><p>{copy.intro[0]}</p><div className="actions"><Link className="pill" href="/publish-my-book">Begin your publishing journey <ArrowRight size={18}/></Link><Link className="cover-link" href="/about">Discover Eagle Leap</Link></div><div className="cover-note"><span>Independent publishing</span><span>Books · Research · Journals</span></div></div>
      <Link className="cover-books" href="/store" aria-label="Browse books"><Image src={war} alt="The War Over Words"/><Image src={organic} alt="Manures and Organic Farming"/><Image src={meaning} alt="The Meaning We Withhold"/><span><Sparkle size={16}/> Selected from our publishing house</span></Link>
      <div className="cover-index">01 / PUBLISH WITH PURPOSE</div>
    </section>
    <div className="home-proof"><span>From manuscript</span><i/><span>To finished book</span><i/><span>And into readers’ hands</span><Link href="/publishing-process">Explore the journey <ArrowRight size={15}/></Link></div>
    <section className="home-feature wrap"><div className="feature-intro"><div className="kicker">Thoughtful publishing, end to end</div><h2>Every story deserves<br/>a <em>beautifully made</em> book.</h2><p>{copy.intro[1]}</p><Link className="under" href="/about">Our approach <ArrowRight size={16}/></Link></div><div className="feature-image"><Image src="/images/cd6fc9e5013ac7337d4634790f99bfa9.jpg" alt="A considered publishing and editorial workspace" fill sizes="(max-width:850px) 90vw, 42vw"/><span>Made with care, at every stage</span></div></section>
    <section className="home-services"><div className="wrap"><div className="home-section-head"><div><div className="kicker">Explore what we do</div><h2>One home for your<br/><em>publishing journey.</em></h2></div><p>From the first manuscript review to print, publication and promotion, find the support that fits your next step.</p></div><div className="home-bento">{features.map((item,i)=><Link className={`bento-card bento-${i+1}`} href={item.href} key={item.title}><Image src={item.image} alt="" fill sizes="(max-width:760px) 90vw, 50vw"/><span className="bento-shade"/><span className="bento-label">{item.tag}</span><strong>{item.title}</strong><span className="bento-arrow"><ArrowRight size={19}/></span></Link>)}</div></div></section>
    <AuthorTrustShowcase/><HomeCounterBar/>
    <FeaturedBooksCarousel books={books}/>
    <PublishingServicesShowcase/><PublishingJourneyShowcase/>
    {testimonials.length>0 && <TestimonialsCarousel testimonials={testimonials}/>}
    <CtaBand title="Ready to Publish Your Work?" subtitle="Take the next step in your publishing journey with us." primaryLabel="Publish Your Book" primaryHref="/publish-my-book" secondaryLabel="Submit Paper" secondaryHref="/call-for-paper"/>
    <Enquiry/>
  </div></SiteShell>
}
