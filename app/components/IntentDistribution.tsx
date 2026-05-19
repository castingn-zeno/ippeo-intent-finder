"use client";

import { motion } from "framer-motion";
import { KEYWORDS, INTENT_META, type Intent } from "@/lib/data";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

export default function IntentDistribution() {
  const intentCounts = KEYWORDS.reduce(
    (acc, kw) => {
      acc[kw.intent] = (acc[kw.intent] || 0) + 1;
      return acc;
    },
    {} as Record<Intent, number>
  );

  const total = KEYWORDS.length;
  const pieData = (Object.entries(intentCounts) as [Intent, number][]).map(([intent, count]) => ({
    name: INTENT_META[intent].label,
    value: count,
    pct: Math.round((count / total) * 100),
    color: INTENT_META[intent].colorHex,
    intent,
  }));

  const sourceCounts = KEYWORDS.reduce(
    (acc, kw) => {
      acc[kw.source] = (acc[kw.source] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <section id="intents" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            인텐트 분포 <span className="text-blue-400">I/N/C/T</span>
          </h2>
          <p className="text-gray-400">
            총 {total}개 키워드의 검색 의도 분류 결과
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Pie chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-80"
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={120}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const d = payload[0].payload;
                    return (
                      <div className="bg-gray-900 border border-white/10 rounded-lg px-3 py-2 text-sm">
                        <div className="font-semibold">{d.name}</div>
                        <div className="text-gray-400">{d.value}개 ({d.pct}%)</div>
                      </div>
                    );
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Legend + stats */}
          <div className="space-y-4">
            {pieData.map((d) => (
              <motion.div
                key={d.intent}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-lg font-bold shrink-0"
                  style={{ backgroundColor: d.color + "20", color: d.color }}
                >
                  {d.intent}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-white">{d.name}</span>
                    <span className="text-sm text-gray-400">{d.value}개 ({d.pct}%)</span>
                  </div>
                  <div className="text-xs text-gray-500">{INTENT_META[d.intent].desc}</div>
                  <div className="mt-2 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${d.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: d.color }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Source breakdown */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <div className="text-xs text-gray-500 mb-2">수집 소스</div>
              <div className="flex gap-3">
                {Object.entries(sourceCounts).map(([source, count]) => (
                  <span key={source} className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-gray-300">
                    {source} <span className="text-purple-400 font-mono">{count}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
