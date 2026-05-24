export default function PainPoints() {
  const painPoints = [
    {
      icon: '😤',
      title: '憋了3小时，标题还是不满意',
      description: '想破脑袋也想不出一个吸引人的标题，改了十几版还是觉得差点意思。看着别人的爆款笔记，只能干着急。',
      stat: '小红书爆款率仅5.3%，90%创作者卡在第一步'
    },
    {
      icon: '🤯',
      title: '灵感枯竭，不知道写什么',
      description: '每天都要更新，但哪有那么多东西可写？热点追不上，选题想不出，打开编辑器就发呆，焦虑到睡不着。',
      stat: '78%的创作者表示"灵感枯竭"是最大困扰'
    },
    {
      icon: '⏰',
      title: '效率太低，时间都浪费在写稿上',
      description: '一篇笔记写写改改要2-3个小时，还要排版、找图、调格式。一天发不了几篇，账号怎么起得来？',
      stat: '头部创作者已用AI批量生产，效率是你的5倍'
    }
  ];

  return (
    <section id="pain" className="py-24 bg-gray-50">
      <div className="container">
        <div className="text-center mb-16 fade-up">
          <span className="inline-block text-xs font-semibold text-purple-500 uppercase tracking-wider mb-4">创作者困境</span>
          <h2 className="text-[clamp(1.75rem,4vw,2.625rem)] font-extrabold tracking-tight leading-tight mb-4">还在为内容创作焦虑吗？</h2>
          <p className="text-lg text-gray-500 max-w-[560px] mx-auto">你不是不够努力，是方法需要升级</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {painPoints.map((point, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-8 transition-all duration-300 hover:border-purple-200 hover:shadow-lg hover:-translate-y-1 fade-up relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-0.75 opacity-0 hover:opacity-100 transition-opacity" style={{ background: 'linear-gradient(90deg, var(--orange), #ff8e53)' }}></div>
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-5 text-2xl">
                {point.icon}
              </div>
              <h3 className="text-lg font-bold mb-3 tracking-tight">{point.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">{point.description}</p>
              <span className="inline-block px-3 py-1.5 bg-orange-50/60 rounded-lg text-xs text-orange-500 font-medium">{point.stat}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
