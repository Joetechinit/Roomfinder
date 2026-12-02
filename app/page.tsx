import { Hero } from "@/components/homepage/Hero";
import { PropertySearch } from "@/components/hotels/PropertySearch";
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
      {/* The one search — name, area, budget — right under the hero so it
          cannot be missed, with no dates or guest counts on first visit. */}
      <div className="relative z-10 mx-auto -mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <PropertySearch />
      </div>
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
