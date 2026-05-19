"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DEMO_STEPS = [
  {
    query: "성형외과 추천",
    api: "Google Suggest API",
    url: 'suggestqueries.google.com/complete/search?q=성형외과+추천&hl=ko',
    results: [
      "성형외과 추천 디시",
      "성형외과 추천 더쿠",
      "성형외과 추천 서울",
      "성형외과 추천 강남",
      "성형외과 추천 최고 평점",
      "눈 성형외과 추천",
    ],
  },
  {
    query: "피부과 시술 가격",
    api: "Naver Suggest API",
    url: 'ac.search.naver.com/nx/ac?q=피부과+시술+가격',
    results: [
      "피부과 시술 가격비교",
      "피부과 시술 가격 차이",
      "피부과 레이저 시술 가격",
      "피부과 미백 시술 가격",
      "피부과 모공 시술 가격",
    ],
  },
  {
    query: "쌍꺼풀 수술 비용",
    api: "Google Suggest API",
    url: 'suggestqueries.google.com/complete/search?q=쌍꺼풀+수술+비용&hl=ko',
    results: [
      "쌍꺼풀 수술 비용 평균",
      "남자 쌍꺼풀 수술 비용",
      "비절개 쌍꺼풀 수술 비용",
      "노인 쌍꺼풀 수술 비용",
      "쌍꺼풀 수술 비용 디시",
    ],
  },
];

export default function SuggestDemo() {
  const [activeStep, setActiveStep] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [typedChars, setTypedChars] = useState(0);

  const current = DEMO_STEPS[activeStep];

  useEffect(() => {
    setShowResults(false);
    setTypedChars(0);

    const typeTimer = setInterval(() => {
      setTypedChars((prev) => {
        if (prev >= current.query.length) {
          clearInterval(typeTimer);
          setTimeout(() => setShowResults(true), 300);
          return prev;
        }
        return prev + 1;
      });
    }, 80);

    return () => clearInterval(typeTimer);
  }, [activeStep, current.query.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % DEMO_STEPS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="demo" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Suggest API <span className="text-green-400">실시간 수집</span>
          </h2>
          <p className="text-gray-400">
            실제 Google/Naver 자동완성 API가 키워드를 어떻게 확장하는지
          </p>
        </motion.div>

        {/* Terminal-style demo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-950 border border-white/10 rounded-2xl overflow-hidden"
        >
          {/* Terminal header */}
          <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/10">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-2 text-xs text-gray-500 font-mono">intent-finder — suggest-api</span>
          </div>

          <div className="p-6 font-mono text-sm">
            {/* API endpoint */}
            <div className="text-gray-500 text-xs mb-2">{current.api}</div>
            <div className="text-gray-600 text-xs mb-4 break-all">$ curl &quot;{current.url}&quot;</div>

            {/* Search query typing */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-green-400">❯</span>
              <span className="text-gray-300">
                {current.query.slice(0, typedChars)}
                <span className="inline-block w-2 h-4 bg-green-400 animate-pulse ml-0.5" />
              </span>
            </div>

            {/* Results */}
            <AnimatePresence mode="wait">
              {showResults && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-1 ml-4"
                >
                  {current.results.map((result, j) => (
                    <motion.div
                      key={result}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: j * 0.08 }}
                      className="flex items-center gap-2"
                    >
                      <span className="text-purple-500">→</span>
                      <span className="text-gray-300">{result}</span>
                      <span className="text-gray-700 text-xs">
                        {j < 2 ? "C" : j < 4 ? "I" : "T"}
                      </span>
                    </motion.div>
                  ))}
                  <div className="mt-3 text-gray-600 text-xs">
                    {current.results.length}개 확장 키워드 수집 완료
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Step indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {DEMO_STEPS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === activeStep ? "bg-purple-400" : "bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
