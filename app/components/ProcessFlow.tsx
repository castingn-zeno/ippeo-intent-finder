"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/data";

export default function ProcessFlow() {
  return (
    <section id="process" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            분석 프로세스 <span className="text-purple-400">6단계</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            시드 키워드 도출부터 콘텐츠 전략까지, 각 단계에서 무엇을 어떻게 하는지
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/50 via-blue-500/50 to-transparent" />

          {PROCESS_STEPS.map((step, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex items-start gap-6 mb-12 md:mb-16 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Step number node */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                  <div className="w-10 h-10 rounded-full bg-purple-600 border-2 border-purple-400 flex items-center justify-center text-sm font-bold shadow-lg shadow-purple-500/30">
                    {step.step}
                  </div>
                </div>

                {/* Content card */}
                <div className={`ml-20 md:ml-0 md:w-[calc(50%-3rem)] ${isLeft ? "md:pr-8" : "md:pl-8"} ${isLeft ? "" : "md:ml-auto"}`}>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-300 font-mono">
                        Step {step.step}
                      </span>
                      <span className="text-xs text-gray-500">{step.stats.method}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-white">{step.title}</h3>
                    <p className="text-gray-400 text-sm mb-4">{step.detail}</p>

                    {/* Output preview */}
                    <div className="bg-black/30 rounded-lg p-4 border border-white/5">
                      <div className="text-xs text-gray-500 mb-2 font-mono">Output →</div>
                      {Array.isArray(step.output) ? (
                        <div className="flex flex-wrap gap-2">
                          {step.output.map((item, j) => (
                            <span key={j} className="text-xs px-2 py-1 rounded-md bg-white/5 text-gray-300 border border-white/5">
                              {item}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          {(step.output as string[]).map((item: string, j: number) => (
                            <span key={j} className="text-xs px-2 py-1 rounded-md bg-white/5 text-gray-300 border border-white/5">
                              {item}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="mt-3 text-right">
                        <span className="text-xs font-mono text-purple-400">{step.stats.count}개 산출</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
