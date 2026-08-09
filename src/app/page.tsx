import { AtlasHero } from "@/components/AtlasHero";
import { AtlasNavigation } from "@/components/AtlasNavigation";
import { AtlasPortfolio } from "@/components/AtlasPortfolio";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <AtlasNavigation />
      <main id="main-content">
        <AtlasHero />
        <AtlasPortfolio />
      </main>
    </>
  );
}
