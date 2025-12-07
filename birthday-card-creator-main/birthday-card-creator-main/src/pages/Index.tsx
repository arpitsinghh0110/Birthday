import { Hero } from "@/components/Hero";
import { MessageCard } from "@/components/MessageCard";
import { Gallery } from "@/components/Gallery";
import { Quote } from "@/components/Quote";
import { Footer } from "@/components/Footer";
import { BackgroundMusic } from "@/components/BackgroundMusic";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <MessageCard />
      <Gallery />
      <Quote />
      <Footer />
      <BackgroundMusic />
    </main>
  );
};

export default Index;
