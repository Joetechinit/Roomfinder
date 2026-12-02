import { Hero } from "@/components/homepage/Hero";
import { PopularDestinations } from "@/components/homepage/PopularDestinations";
import { FeaturedHotels } from "@/components/homepage/FeaturedHotels";
import { Categories } from "@/components/homepage/Categories";
import { PromoBanner } from "@/components/homepage/PromoBanner";
import { WhyRoomFinder } from "@/components/homepage/WhyRoomFinder";
import { TravelInspiration } from "@/components/homepage/TravelInspiration";
import { Newsletter } from "@/components/homepage/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedHotels />
      <PopularDestinations />
      <Categories />
      <PromoBanner />
      <WhyRoomFinder />
      <TravelInspiration />
      <Newsletter />
    </>
  );
}
