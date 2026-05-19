"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { KEYWORDS, INTENT_META, CLUSTERS, type Intent } from "@/lib/data";

export default function KeywordTable() {
  const [activeCluster, setActiveCluster] = useState<string | null>(null);
  const [activeIntent, setActiveIntent] = useState<Intent | null>(null);

  const filtered = KEYWORDS.filter((kw) => {
    if (activeCluster && kw.cluster !== activeCluster) return false;
    if (activeIntent && kw.intent !== activeIntent) return false;
    return true;
  });

  return (
    <section id="keywords" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            키워드 풀 <span className="text-purple-400">{KEYWORDS.length}개</span>
          </h2>
          <p className="text-gray-400">클러스터 · 인텐트별 필터링으로 탐색</p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-6 mb-8">
          <div>
            <div className="text-xs text-gray-500 mb-2">클러스터</div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCluster(null)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                  !activeCluster ? "bg-purple-500/20 border-purple-500/50 text-purple-300" : "border-white/10 text-gray-400 hover:border-white/20"
                }`}
              >
                전체
              </button>
              {CLUSTERS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCluster(activeCluster === c.name ? null : c.name)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                    activeCluster === c.name ? "bg-purple-500/20 border-purple-500/50 text-purple-300" : "border-white/10 text-gray-400 hover:border-white/20"
                  }`}
                >
                  {c.icon} {c.name}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-2">인텐트</div>
            <div className="flex gap-2">
              {(["I", "N", "C", "T"] as Intent[]).map((intent) => (
                <button
                  key={intent}
                  onClick={() => setActiveIntent(activeIntent === intent ? null : intent)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                    activeIntent === intent ? "bg-purple-500/20 border-purple-500/50 text-purple-300" : "border-white/10 text-gray-400 hover:border-white/20"
                  }`}
                >
                  {intent} {INTENT_META[intent].label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="text-xs text-gray-500 mb-3">{filtered.length}개 키워드 표시</div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-white/5 border-b border-white/10">
                <th className="text-left px-4 py-3 text-gray-400 font-medium">#</th>
                <th className="text-left px-4 py-3 text-gray-400 font-medium">키워드</th>
                <th className="text-center px-4 py-3 text-gray-400 font-medium">인텐트</th>
                <th className="text-left px-4 py-3 text-gray-400 font-medium">클러스터</th>
                <th className="text-right px-4 py-3 text-gray-400 font-medium">검색량</th>
                <th className="text-right px-4 py-3 text-gray-400 font-medium">난이도</th>
                <th className="text-left px-4 py-3 text-gray-400 font-medium">소스</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((kw, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors">
                  <td className="px-4 py-3 text-gray-500 font-mono text-xs">{i + 1}</td>
                  <td className="px-4 py-3 text-white font-medium">{kw.keyword}</td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className="inline-flex w-7 h-7 items-center justify-center rounded-md text-xs font-bold"
                      style={{
                        backgroundColor: INTENT_META[kw.intent].colorHex + "20",
                        color: INTENT_META[kw.intent].colorHex,
                      }}
                    >
                      {kw.intent}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400">{kw.cluster}</td>
                  <td className="px-4 py-3 text-right font-mono text-gray-300">{kw.volume.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-12 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${kw.difficulty}%`,
                            backgroundColor: kw.difficulty > 60 ? "#EF4444" : kw.difficulty > 40 ? "#F59E0B" : "#10B981",
                          }}
                        />
                      </div>
                      <span className="font-mono text-xs text-gray-400 w-6 text-right">{kw.difficulty}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs px-2 py-0.5 rounded bg-white/5 text-gray-400">{kw.source}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
