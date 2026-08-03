import { CapabilitySystem } from "@/components/capability-system";
import { BrandAvatar } from "@/components/brand-avatar";
import { ConnectedDevice } from "@/components/connected-device";
import { Dashboard } from "@/components/dashboard";
import { Ecosystem } from "@/components/ecosystem";
import { FinalCta } from "@/components/final-cta";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Nutrition } from "@/components/nutrition";
import { AiGuardian } from "@/components/ai-guardian";
import { Relation } from "@/components/relation";
import { TechnologyPrinciples } from "@/components/technology-principles";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Relation />
        <CapabilitySystem />
        <Dashboard />
        <Nutrition />
        <Ecosystem />
        <ConnectedDevice />
        <TechnologyPrinciples />
        <AiGuardian />
        <FinalCta />
      </main>
      <Footer />
      <BrandAvatar />
    </>
  );
}
