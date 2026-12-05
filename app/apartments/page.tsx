import type { Metadata } from "next";
import { StaysPage } from "@/components/hotels/StaysPage";

export const metadata: Metadata = {
  title: "Apartments in Lagos — RoomFinder",
  description:
    "Find an apartment in Lagos with one search — type a name, an area like Lekki or Ikoyi, or a budget like ₦100k. Hotels are one tap away.",
};

export default function ApartmentsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <StaysPage
      searchParams={searchParams}
      defaultKind="apartments"
      heading="Apartments in Lagos"
      intro="One search finds it — a name, an area or a budget."
    />
  );
}
