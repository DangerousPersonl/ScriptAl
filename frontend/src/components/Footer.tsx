export default function Footer() {
  const scrollToSection = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="py-16 border-t border-gray-100">
      <div className="container">
        <div className="flex justify-between items-start flex-wrap gap-12 mb-12">
          <div className="max-w-[280px]">
            <div className="flex items-center gap-2.5 text-xl font-bold mb-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-extrabold text-base"
                style={{ background: 'linear-gradient(135deg, var(--purple-start), var(--purple-end))' }}
              >
                S
              </div>
              ScriptAl
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">让创作更简单。专为小红书、抖音创作者打造的AI内容创作工具。</p>
          </div>

          <div className="flex gap-16">
            <div>
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">产品</h4>
              <button onClick={() => scrollToSection('#features')} className="block text-sm text-gray-500 mb-2.5 hover:text-gray-900 transition-colors text-left">功能介绍</button>
              <button onClick={() => scrollToSection('#scenes')} className="block text-sm text-gray-500 mb-2.5 hover:text-gray-900 transition-colors text-left">适用场景</button>
              <a href="#" className="block text-sm text-gray-500 mb-2.5 hover:text-gray-900 transition-colors">定价方案</a>
              <a href="#" className="block text-sm text-gray-500 mb-2.5 hover:text-gray-900 transition-colors">更新日志</a>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">公司</h4>
              <a href="#" className="block text-sm text-gray-500 mb-2.5 hover:text-gray-900 transition-colors">关于我们</a>
              <a href="#" className="block text-sm text-gray-500 mb-2.5 hover:text-gray-900 transition-colors">联系我们</a>
              <a href="#" className="block text-sm text-gray-500 mb-2.5 hover:text-gray-900 transition-colors">加入团队</a>
              <a href="#" className="block text-sm text-gray-500 mb-2.5 hover:text-gray-900 transition-colors">品牌资源</a>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">关注我们</h4>
              <a href="#" className="block text-sm text-gray-500 mb-2.5 hover:text-gray-900 transition-colors">微信公众号</a>
              <a href="#" className="block text-sm text-gray-500 mb-2.5 hover:text-gray-900 transition-colors">小红书官方号</a>
              <a href="#" className="block text-sm text-gray-500 mb-2.5 hover:text-gray-900 transition-colors">抖音官方号</a>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center pt-8 border-t border-gray-100 text-xs text-gray-400 flex-wrap gap-4">
          <span>© 2026 ScriptAl. All rights reserved.</span>
          <span>
            <a href="#" className="text-gray-400 mr-4 hover:text-gray-900 transition-colors">隐私政策</a>
            <a href="#" className="text-gray-400 hover:text-gray-900 transition-colors">服务条款</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
