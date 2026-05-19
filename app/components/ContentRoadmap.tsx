"use client";

import { motion } from "framer-motion";
import { CONTENT_ROADMAP } from "@/lib/data";

export default function ContentRoadmap() {
  return (
    <section id="roadmap" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            콘텐츠 전략 <span className="text-rose-400">로드맵</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            클러스터 × 인텐트 × 검색량 → 우선순위별 콘텐츠 액션
          </p>
        </motion.div>

        {/* Priority groups */}
        {["P1", "P2", "P3"].map((priority) => {
          const items = CONTENT_ROADMAP.filter((c) => c.priority === priority);
          const priorityColors: Record<string, { bg: string; text: string; border: string; label: string }> = {
            P1: { bg: "bg-rose-500/10", text: "text-rose-300", border: "border-rose-500/30", label: "최우선 — 즉시 제작" },
            P2: { bg: "bg-amber-500/10", text: "text-amber-300", border: "border-amber-500/30", label: "차순위 — 2주 내" },
            P3: { bg: "bg-blue-500/10", text: "text-blue-300", border: "border-blue-500/30", label: "후순위 — 1개월 내" },
          };
          const pc = priorityColors[priority];

          return (
            <motion.div
              key={priority}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className={`text-sm font-bold px-3 py-1 rounded-full ${pc.bg} ${pc.text}`}>
                  {priority}
                </span>
                <span className="text-sm text-gray-500">{pc.label}</span>
                <span className="text-xs text-gray-600 font-mono">{items.length}개</span>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {items.map((item, i) => (
                  <div
                    key={i}
                    className={`border ${pc.border} ${pc.bg} rounded-xl p-5 hover:bg-white/[0.03] transition-colors`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold text-white mb-1">{item.content}</h4>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span className="px-1.5 py-0.5 rounded bg-white/5">{item.cluster}</span>
                          <span className="px-1.5 py-0.5 rounded bg-white/5">{item.type}</span>
                          <span className="px-1.5 py-0.5 rounded bg-white/5">인텐트 {item.intent}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <span className="text-gray-400">
                          검색량 <span className="text-white font-mono">{item.volume.toLocaleString()}</span>
                        </span>
                        <span className="text-gray-400">
                          난이도{" "}
                          <span className={`font-mono ${
                            item.difficulty > 60 ? "text-rose-400" : item.difficulty > 40 ? "text-amber-400" : "text-emerald-400"
                          }`}>
                            {item.difficulty}
                          </span>
                        </span>
                      </div>
                      <span className={`${pc.text} font-medium`}>→ 이뻐 플랫폼 진입</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}

        {/* Summary insight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-2xl p-8"
        >
          <h3 className="text-lg font-semibold text-white mb-4">통합 인사이트</h3>
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div>
              <div className="text-purple-400 font-medium mb-2">카테고리 선점 기회</div>
              <ul className="space-y-1 text-gray-400">
                <li>- 의료 시술 가격 비교 콘텐츠 = 검색량 높지만 신뢰할 수 있는 비교 부재</li>
                <li>- 시술별 부작용 팩트체크 시리즈 = 정보형(I) 진입 후 플랫폼 전환</li>
                <li>- 연령대별 맞춤 시술 가이드 = 20대/50대 세분화 수요 큼</li>
              </ul>
            </div>
            <div>
              <div className="text-blue-400 font-medium mb-2">이뻐 플랫폼 전략</div>
              <ul className="space-y-1 text-gray-400">
                <li>- I(정보형) 콘텐츠로 유입 → C(비교) 페이지로 전환 → T(예약) CTA</li>
                <li>- 병원 비교 리스트가 가장 높은 전환 기대 (C→T 직결)</li>
                <li>- 부작용/재수술 경로 = 리타겟팅 기회 (높은 전환 의지)</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
