interface HeroProps {
  onTryNow?: () => void;
}

export default function Hero({ onTryNow }: HeroProps) {
  const scrollToSection = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-40 text-center relative overflow-hidden">
      {/* Background Gradient */}
      <div
        className="absolute -top-50 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--purple-start) 0%, transparent 70%)' }}
      ></div>

      <div className="container relative">
        <div className="fade-up inline-flex items-center gap-2 px-4 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-sm text-gray-500 mb-8 font-medium">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          即将上线 · 2026年6月
        </div>

        <h1 className="text-[clamp(2.25rem,6vw,4rem)] font-extrabold leading-tight tracking-tight mb-6 max-w-[800px] mx-auto">
          AI内容创作
          <br />
          <span className="gradient-text">一键生成</span>，
          <br />
          让爆款触手可及
        </h1>

        <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-500 max-w-[560px] mx-auto mb-12 leading-relaxed">
          告别灵感枯竭，告别熬夜写稿。AI帮你10分钟搞定一篇爆款笔记。
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <button
            onClick={() => onTryNow?.() || scrollToSection('#waitlist')}
            className="btn-primary"
          >
            立即体验
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
          <button
            onClick={() => scrollToSection('#features')}
            className="btn-secondary"
          >
            了解功能
          </button>
        </div>

        <p className="mt-12 text-sm text-gray-400 flex items-center justify-center gap-2">
          已有 <strong className="text-gray-500 font-semibold">2,847</strong> 位创作者加入等待名单
        </p>

        {/* Visual Demo */}
        <div className="mt-20 relative max-w-[900px] mx-auto fade-up">
          <div className="bg-gray-50 border border-gray-200 rounded-3xl p-8 shadow-xl">
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h4 className="text-xs text-gray-400 font-medium mb-3 uppercase tracking-wider">输入关键词</h4>
                <div className="h-2.5 bg-gray-50 rounded mb-2 w-4/5"></div>
                <div className="h-2.5 bg-gray-50 rounded w-3/5"></div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-1 bg-purple-50 text-purple-500 rounded-md text-xs font-medium">护肤</span>
                  <span className="px-2.5 py-1 bg-purple-50 text-purple-500 rounded-md text-xs font-medium">干皮</span>
                  <span className="px-2.5 py-1 bg-purple-50 text-purple-500 rounded-md text-xs font-medium">平价</span>
                </div>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h4 className="text-xs text-gray-400 font-medium mb-3 uppercase tracking-wider">AI 生成结果</h4>
                <div
                  className="h-2.5 rounded mb-2 w-full opacity-30"
                  style={{ background: 'linear-gradient(90deg, var(--purple-start), var(--purple-end))' }}
                ></div>
                <div className="h-2.5 bg-gray-50 rounded mb-2 w-4/5"></div>
                <div className="h-2.5 bg-gray-50 rounded w-3/5"></div>
                <div className="h-2.5 bg-gray-50 rounded mt-2 w-full"></div>
                <div className="h-2.5 bg-gray-50 rounded w-4/5"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
