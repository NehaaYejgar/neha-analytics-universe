import { existsSync } from "node:fs";
import { join } from "node:path";
import PortfolioClient from "@/components/PortfolioClient";

const hasHeroImage = existsSync(join(process.cwd(), "public", "images", "profile", "neha-hero.webp"));

export default function HomePage() {
  return <PortfolioClient hasHeroImage={hasHeroImage} />;
}
