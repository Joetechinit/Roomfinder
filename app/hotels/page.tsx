import type { Metadata } from "next";
import { StaysPage } from "@/components/hotels/StaysPage";

export const metadata: Metadata = {
  title: "Hotels in Lagos — RoomFinder",
  description:
    "Find a hotel in Lagos with one search — type a name, an area like Lekki or Ikoyi, or a budget like ₦100k. Apartments are one tap away.",
};

export default function HotelsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <StaysPage
      searchParams={searchParams}
      defaultKind="hotels"
      heading="Hotels in Lagos"
      intro="One search finds it — a name, an area or a budget."
    />
  );
}
