import { MarketingHeader } from "@/components/marketing/marketing-header";
import { Illustrations, Introduction } from "./illustrations";
import { StudyProblem } from "./study-problem";
import { StudyMethod } from "./study-method";
import { MarketingFooter } from "../marketing-footer";
import { Walkthrough } from "./walkthrough";
import "./home.css";

export function Accueil() {
  return (
    <>
      <MarketingHeader />
      <div className="exam-home" id="debut">
        <Illustrations />
        <main>
          <Introduction />
          <StudyProblem />
          <StudyMethod />
          <Walkthrough />
        </main>
        <MarketingFooter />
      </div>
    </>
  );
}
