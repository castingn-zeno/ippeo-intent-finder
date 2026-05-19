"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CLUSTERS, INTENT_META, type Intent } from "@/lib/data";

export default function ClusterMap() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="clusters" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            토픽 클러스터 <span className="text-emerald-400">{CLUSTERS.length}개</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            73개 키워드를 의미·페르소나·구매단계 기준으로 그룹화
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {CLUSTERS.map((cluster, i) => (
            <motion.div
              key={cluster.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`bg-white/5 border rounded-2xl p-5 cursor-pointer transition-all ${
                expanded === cluster.id ? "border-purple-500/50 ring-1 ring-purple-500/20" : "border-white/10 hover:border-white/20"
              }`}
              onClick={() => setExpanded(expanded === cluster.id ? null : cluster.id)}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{cluster.icon}</span>
                  <div>
                    <h3 className="font-semibold text-white">{cluster.name}</h3>
                    <span className="text-xs text-gray-500">{cluster.keywords.length}개 키워드</span>
                  </div>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-mono ${
                  cluster.priority === 1 ? "bg-rose-500/20 text-rose-300" :
                  cluster.priority === 2 ? "bg-amber-500/20 text-amber-300" :
                  cluster.priority === 3 ? "bg-blue-500/20 text-blue-300" :
                  "bg-gray-500/20 text-gray-400"
                }`}>
                  P{cluster.priority}
                </span>
              </div>

              {/* Intent dist bar */}
              <div className="flex h-2 rounded-full overflow-hidden mb-3">
                {(["I", "C", "T", "N"] as Intent[]).map((intent) => {
                  const pct = cluster.intentDist[intent];
                  if (!pct) return null;
                  return (
                    <div
                      key={intent}
                      style={{ width: `${pct}%`, backgroundColor: INTENT_META[intent].colorHex }}
                      className="first:rounded-l-full last:rounded-r-full"
                    />
                  );
                })}
              </div>
              <div className="flex gap-2 text-[10px] text-gray-500 mb-3">
                {(["I", "C", "T", "N"] as Intent[]).map((intent) => {
                  const pct = cluster.intentDist[intent];
                  if (!pct) return null;
                  return (
                    <span key={intent} style={{ color: INTENT_META[intent].colorHex }}>
                      {intent} {pct}%
                    </span>
                  );
                })}
              </div>

              <div className="text-xs text-gray-500 mb-1">
                <span className="text-gray-400">타겟:</span> {cluster.persona}
              </div>

              <AnimatePresence>
                {expanded === cluster.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <div className="text-xs text-purple-400 mb-2">콘텐츠 기회</div>
                      <p className="text-sm text-gray-300 mb-3">{cluster.contentOpportunity}</p>
                      <div className="text-xs text-gray-500 mb-2">키워드 목록</div>
                      <div className="flex flex-wrap gap-1">
                        {cluster.keywords.map((kw, j) => (
                          <span key={j} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-gray-400 border border-white/5">
                            <span style={{ color: INTENT_META[kw.intent].colorHex }} className="font-bold mr-1">{kw.intent}</span>
                            {kw.keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
