import { MarketingHeader } from "@/components/marketing/marketing-header";
import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { Illustrations } from "@/components/marketing/accueil/illustrations";
import "@/components/marketing/accueil/home.css";
import "@/components/marketing/vitrine/site.css";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <MarketingHeader />
      <div className="exam-home" id="debut">
        <Illustrations />
        {children}
        <MarketingFooter />
      </div>
    </>
  );
}
