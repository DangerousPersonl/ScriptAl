export default function Scenes() {
  const scenes = [
    { icon: '📱', title: '小红书博主', description: '每天更新压力大？快速产出爆款笔记，粉丝蹭蹭涨。' },
    { icon: '🎬', title: '抖音创作者', description: '短视频文案不会写？生成吸睛脚本，完播率飙升。' },
    { icon: '🛒', title: '电商卖家', description: '种草内容太费时？批量生成产品文案，转化率翻倍。' },
    { icon: '🏢', title: '品牌运营', description: '内容产出跟不上？AI辅助创作，效率提升5倍。' },
    { icon: '✍️', title: '自由撰稿人', description: '接单太多写不过来？AI帮你提效，收入翻番。' }
  ];

  return (
    <section id="scenes" className="py-24 bg-gray-50">
      <div className="container">
        <div className="text-center mb-16 fade-up">
          <span className="inline-block text-xs font-semibold text-purple-500 uppercase tracking-wider mb-4">适用场景</span>
          <h2 className="text-[clamp(1.75rem,4vw,2.625rem)] font-extrabold tracking-tight leading-tight mb-4">总有一个适合你</h2>
          <p className="text-lg text-gray-500 max-w-[560px] mx-auto">无论你是哪种创作者，ScriptAl 都能帮你提效</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {scenes.map((scene, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-7 text-center transition-all duration-300 hover:border-purple-200 hover:shadow-md hover:-translate-y-1 fade-up"
            >
              <div className="w-14 h-14 mx-auto mb-4 bg-gray-50 rounded-xl flex items-center justify-center text-2xl">
                {scene.icon}
              </div>
              <h4 className="text-base font-bold mb-2 tracking-tight">{scene.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{scene.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
