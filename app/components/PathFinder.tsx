"use client";

import { motion } from "framer-motion";
import { JOURNEY_PATHS, INTENT_META, type Intent } from "@/lib/data";

function IntentBadge({ intent }: { intent: Intent }) {
  return (
    <span
      className="inline-flex w-6 h-6 items-center justify-center rounded text-[10px] font-bold shrink-0"
      style={{
        backgroundColor: INTENT_META[intent].colorHex + "20",
        color: INTENT_META[intent].colorHex,
      }}
    >
      {intent}
    </span>
  );
}

export default function PathFinder() {
  return (
    <section id="paths" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            검색 여정 <span className="text-amber-400">패스 파인더</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            사용자가 어떤 키워드에서 시작해 어디로 이동하는지 — 재귀 체이닝으로 추적한 검색 경로
          </p>
        </motion.div>

        {/* Tree visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 mb-12 overflow-x-auto"
        >
          <div className="text-xs text-gray-500 mb-4 font-mono">패스 트리 (depth 0→4)</div>
          <div className="font-mono text-sm leading-loose min-w-[500px]">
            <div className="flex items-center gap-2">
              <IntentBadge intent="I" />
              <span className="text-white font-semibold">쌍꺼풀 수술</span>
              <span className="text-gray-600 text-xs">seed</span>
            </div>
            <div className="ml-6 border-l border-white/10 pl-4">
              <div className="flex items-center gap-2 mt-1">
                <span className="text-gray-600">├→</span>
                <IntentBadge intent="C" />
                <span className="text-gray-200">쌍꺼풀 수술 비용</span>
              </div>
              <div className="ml-8 border-l border-white/10 pl-4">
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-gray-600">├→</span>
                  <IntentBadge intent="C" />
                  <span className="text-gray-300">눈성형 잘하는 곳</span>
                </div>
                <div className="ml-8 border-l border-white/10 pl-4">
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-gray-600">└→</span>
                    <IntentBadge intent="T" />
                    <span className="text-rose-300 font-semibold">성형외과 상담 예약</span>
                    <span className="text-xs px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 ml-1">전환!</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-gray-600">└→</span>
                  <IntentBadge intent="I" />
                  <span className="text-gray-400">쌍꺼풀 수술 비용 평균</span>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-gray-600">├→</span>
                <IntentBadge intent="I" />
                <span className="text-gray-200">비절개 쌍꺼풀</span>
              </div>
              <div className="ml-8 border-l border-white/10 pl-4">
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-gray-600">├→</span>
                  <IntentBadge intent="I" />
                  <span className="text-gray-400">비절개 쌍꺼풀 풀림</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-gray-600">└→</span>
                  <IntentBadge intent="C" />
                  <span className="text-gray-300">비절개 쌍꺼풀 재수술</span>
                </div>
                <div className="ml-8 border-l border-white/10 pl-4">
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-gray-600">└→</span>
                    <IntentBadge intent="C" />
                    <span className="text-gray-300">눈재수술 잘하는 곳</span>
                  </div>
                  <div className="ml-8 border-l border-white/10 pl-4">
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-gray-600">└→</span>
                      <IntentBadge intent="T" />
                      <span className="text-rose-300 font-semibold">성형외과 예약</span>
                      <span className="text-xs px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 ml-1">전환!</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-gray-600">├→</span>
                <IntentBadge intent="C" />
                <span className="text-gray-200">쌍꺼풀 수술 후기</span>
              </div>
              <div className="ml-8 border-l border-white/10 pl-4">
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-gray-600">└→</span>
                  <IntentBadge intent="C" />
                  <span className="text-gray-400">눈성형 전후 비교</span>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-gray-600">└→</span>
                <IntentBadge intent="I" />
                <span className="text-gray-200">쌍꺼풀 수술 회복기간</span>
              </div>
              <div className="ml-8 border-l border-white/10 pl-4">
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-gray-600">└→</span>
                  <IntentBadge intent="I" />
                  <span className="text-gray-400">쌍꺼풀 붓기 빠지는 기간</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Journey paths */}
        <div className="grid md:grid-cols-3 gap-6">
          {JOURNEY_PATHS.map((path, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6"
            >
              <div className="text-xs text-gray-500 mb-2">여정 {i + 1}</div>
              <h3 className="font-semibold text-white mb-4">{path.name}</h3>

              {/* Flow */}
              <div className="space-y-2 mb-4">
                {path.nodes.map((node, j) => (
                  <div key={j} className="flex items-center gap-2">
                    {j > 0 && <span className="text-gray-600 text-xs ml-2">↓</span>}
                    <IntentBadge intent={path.intents[j]} />
                    <span className="text-sm text-gray-300">{node}</span>
                  </div>
                ))}
              </div>

              {/* Intent flow */}
              <div className="flex items-center gap-1 mb-3">
                {path.intents.map((intent, j) => (
                  <div key={j} className="flex items-center gap-1">
                    <span
                      className="text-xs font-bold"
                      style={{ color: INTENT_META[intent].colorHex }}
                    >
                      {intent}
                    </span>
                    {j < path.intents.length - 1 && (
                      <span className="text-gray-600 text-xs">→</span>
                    )}
                  </div>
                ))}
              </div>

              <p className="text-xs text-gray-500">{path.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
