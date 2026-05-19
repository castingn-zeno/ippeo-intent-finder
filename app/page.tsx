import Nav from "./components/Nav";
import Hero from "./components/Hero";
import ProcessFlow from "./components/ProcessFlow";
import SuggestDemo from "./components/SuggestDemo";
import IntentDistribution from "./components/IntentDistribution";
import KeywordTable from "./components/KeywordTable";
import PathFinder from "./components/PathFinder";
import ClusterMap from "./components/ClusterMap";
import ContentRoadmap from "./components/ContentRoadmap";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ProcessFlow />
        <SuggestDemo />
        <IntentDistribution />
        <KeywordTable />
        <PathFinder />
        <ClusterMap />
        <ContentRoadmap />

        <footer className="py-12 px-6 border-t border-white/5">
          <div className="max-w-6xl mx-auto text-center">
            <div className="text-sm text-gray-500 mb-2">
              이뻐(ippeo) SEO 콘텐츠 전략 — Intent Finder Full Analysis
            </div>
            <div className="text-xs text-gray-600">
              Google/Naver Suggest API 실시간 수집 기반 · 검색량은 더미 데이터
            </div>
            <div className="text-xs text-gray-700 mt-2">
              Built by Castingn AI Marketing Team
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
