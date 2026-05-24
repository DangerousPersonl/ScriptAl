import { useState } from 'react';

export default function Waitlist() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(2847);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setTimeout(() => {
      setCount(prev => prev + 1);
      setEmail('');
      setLoading(false);
      // 这里可以添加 toast 提示
      alert('🎉 加入成功！我们会在上线后第一时间通知你');
    }, 800);
  };

  const perks = [
    '优先体验资格（早7天）',
    '创始会员永久5折',
    '爆款模板包（价值99元）',
    '专属创作者社群'
  ];

  return (
    <section id="waitlist" className="py-32 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gray-900 z-0"></div>
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-15 pointer-events-none z-10"
        style={{ background: 'radial-gradient(circle, var(--purple-start) 0%, transparent 70%)' }}
      ></div>

      <div className="container relative z-20">
        <div className="fade-up">
          <span className="inline-block text-xs font-semibold text-white/60 uppercase tracking-wider mb-4">抢先体验</span>
          <h2 className="text-[clamp(1.75rem,4vw,2.625rem)] font-extrabold tracking-tight leading-tight mb-4 text-white">加入Waitlist，抢先体验</h2>
          <p className="text-lg text-white/60 max-w-[560px] mx-auto mb-8">ScriptAl 即将上线，现在加入即可获得专属权益</p>

          <div className="flex justify-center gap-8 flex-wrap mb-12">
            {perks.map((perk, index) => (
              <div key={index} className="flex items-center gap-2.5 text-sm text-white/80">
                <span
                  className="w-6 h-6 bg-purple-500/20 rounded-md flex items-center justify-center"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" style={{ stroke: '#667eea', fill: 'none', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' }}>
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </span>
                {perk}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-3 max-w-[480px] mx-auto mb-6 flex-wrap justify-center">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="请输入你的邮箱"
              required
              className="flex-1 min-w-[240px] px-5 py-3.5 border border-white/15 rounded-xl bg-white/6 text-white text-base outline-none transition-all focus:border-purple-500 focus:bg-white/10"
              style={{ colorScheme: 'dark' }}
            />
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3.5 text-white border-none rounded-xl text-base font-semibold cursor-pointer transition-all duration-300 whitespace-nowrap disabled:opacity-70"
              style={{ background: 'linear-gradient(135deg, var(--purple-start), var(--purple-end))' }}
              onMouseOver={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
                }
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {loading ? '提交中...' : '加入Waitlist'}
            </button>
          </form>

          <p className="text-sm text-white/35">我们尊重你的隐私，绝不发送垃圾邮件</p>
          <p className="mt-8 text-sm text-white/40">
            已有 <strong className="text-white/60">{count.toLocaleString()}</strong> 位创作者加入 | 预计上线时间：2026年6月
          </p>
        </div>
      </div>
    </section>
  );
}
