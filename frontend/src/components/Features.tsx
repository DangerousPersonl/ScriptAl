export default function Features() {
  const features = [
    {
      label: '功能一',
      title: '爆款标题生成器',
      description: '输入关键词，AI自动生成10+爆款标题备选。基于小红书、抖音热门笔记数据训练，每个标题都自带爆款基因。',
      highlights: [
        '支持多平台风格切换（小红书/抖音/公众号）',
        '实时热点关键词融入',
        '一键复制，即改即用',
        '爆款概率评分'
      ],
      demoType: 'titles'
    },
    {
      label: '功能二',
      title: '种草文案一键写',
      description: '选择内容类型，输入产品/话题，AI自动生成完整种草文案。从开篇吸引、产品介绍、使用体验到结尾引导，一气呵成。',
      highlights: [
        '支持多种内容类型（产品种草/干货分享/测评对比/好物推荐）',
        '自动融入平台热梗和流行语',
        '可调节文案风格（温柔/活泼/专业/接地气）',
        '支持二次编辑和优化'
      ],
      demoType: 'content'
    },
    {
      label: '功能三',
      title: '图文排版智能生成',
      description: '文案写好了，排版还是丑？AI自动匹配精美模板，一键生成小红书风格的图文排版。字体、配色、布局，全部帮你搞定。',
      highlights: [
        '100+精美模板可选',
        '自动匹配内容风格',
        '支持自定义品牌色',
        '一键导出高清图片'
      ],
      demoType: 'layout'
    }
  ];

  return (
    <section id="features" className="py-24">
      <div className="container">
        <div className="text-center mb-16 fade-up">
          <span className="inline-block text-xs font-semibold text-purple-500 uppercase tracking-wider mb-4">核心功能</span>
          <h2 className="text-[clamp(1.75rem,4vw,2.625rem)] font-extrabold tracking-tight leading-tight mb-4">三大核心功能，解决创作难题</h2>
          <p className="text-lg text-gray-500 max-w-[560px] mx-auto">从标题到文案到排版，AI全程帮你搞定</p>
        </div>

        <div className="flex flex-col gap-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 md:grid-cols-2 gap-16 items-center fade-up ${index % 2 === 1 ? 'md:grid-flow-dense' : ''}`}
            >
              <div className={`max-w-[480px] ${index % 2 === 1 ? 'md:col-start-2' : ''}`}>
                <span className="inline-block text-xs font-semibold text-purple-500 uppercase tracking-wider mb-4">{feature.label}</span>
                <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold tracking-tight mb-4 leading-tight">{feature.title}</h3>
                <p className="text-base text-gray-500 leading-relaxed mb-6">{feature.description}</p>
                <ul className="list-none flex flex-col gap-3">
                  {feature.highlights.map((highlight, hIndex) => (
                    <li key={hIndex} className="flex items-start gap-3 text-sm text-gray-500 leading-relaxed">
                      <span
                        className="w-5 h-5 min-w-5 bg-purple-50 rounded-full flex items-center justify-center mt-0.5"
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23667eea' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='20 6 9 17 4 12'%3E%3C/polyline%3E%3C/svg%3E")`,
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'center'
                        }}
                      ></span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`bg-gray-50 border border-gray-200 rounded-3xl p-8 shadow-lg relative ${index % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''}`}>
                {feature.demoType === 'titles' && (
                  <>
                    <span className="inline-block px-3 py-1 bg-purple-50 text-purple-500 rounded-md text-xs font-semibold mb-4">标题生成器</span>
                    <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-3 mb-4">
                      <span className="text-xs text-gray-400 min-w-12 font-medium">关键词</span>
                      <span className="text-sm text-gray-900 font-medium">护肤 · 干皮 · 平价</span>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                      {[
                        { text: '皮肤变好的10个习惯，第7个绝了！', score: '96%' },
                        { text: '28岁皮肤状态回春，只做了这3件事', score: '93%' },
                        { text: '别再乱护肤了！皮肤科医生的忠告', score: '91%' },
                        { text: '干皮亲妈！百元面霜用出千元效果', score: '89%' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 p-3.5 border-b border-gray-100 text-sm text-gray-900 hover:bg-gray-50 transition-colors last:border-b-0">
                          <span
                            className="w-6 h-6 min-w-6 rounded-md text-white text-xs font-bold flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg, var(--purple-start), var(--purple-end))' }}
                          >
                            {i + 1}
                          </span>
                          <span className="flex-1">{item.text}</span>
                          <span className="text-xs text-green-500 font-semibold bg-green-50 px-2 py-1 rounded">{item.score}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {feature.demoType === 'content' && (
                  <>
                    <span className="inline-block px-3 py-1 bg-purple-50 text-purple-500 rounded-md text-xs font-semibold mb-4">文案生成器</span>
                    <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-3 mb-4">
                      <span className="text-xs text-gray-400 min-w-12 font-medium">类型</span>
                      <span className="text-sm text-gray-900 font-medium">面霜种草 · 干皮适用</span>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                      {[
                        { label: '【开篇】', text: '姐妹们！作为一个大干皮，我真的太懂那种涂什么都卡粉、起皮的绝望了...' },
                        { label: '【产品介绍】', text: '这款面霜我用了整整一个月，来给大家交个真实的作业...' },
                        { label: '【使用体验】', text: '上脸的那一刻，我就知道找对了！质地像冰淇淋一样...' },
                        { label: '【结尾引导】', text: '链接放评论区啦，需要的姐妹自取～记得点赞收藏！' }
                      ].map((item, i) => (
                        <div key={i} className="flex flex-col items-start gap-1 p-3.5 border-b border-gray-100 text-sm text-gray-900 last:border-b-0">
                          <span className="text-xs text-purple-500 font-semibold">{item.label}</span>
                          <span>{item.text}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {feature.demoType === 'layout' && (
                  <>
                    <span className="inline-block px-3 py-1 bg-purple-50 text-purple-500 rounded-md text-xs font-semibold mb-4">排版生成器</span>
                    <div className="flex flex-col gap-3">
                      <div className="flex gap-3 items-center">
                        <div
                          className="flex-1 h-32 rounded-xl flex flex-col items-center justify-center gap-2 border border-gray-200"
                          style={{ background: 'linear-gradient(135deg, #f0e6ff, #e6f0ff)' }}
                        >
                          <div
                            className="w-10 h-10 rounded-lg opacity-60"
                            style={{ background: 'linear-gradient(135deg, var(--purple-start), var(--purple-end))' }}
                          ></div>
                          <div className="w-3/5 h-2 bg-purple-200 rounded"></div>
                          <div className="w-2/5 h-1.5 bg-purple-100 rounded"></div>
                        </div>
                        <div
                          className="flex-1 h-32 rounded-xl flex flex-col items-center justify-center gap-2 border border-gray-200"
                          style={{ background: 'linear-gradient(135deg, #fff0f0, #ffe6e6)' }}
                        >
                          <div
                            className="w-10 h-10 rounded-lg opacity-60"
                            style={{ background: 'linear-gradient(135deg, #ff6b6b, #ff8e53)' }}
                          ></div>
                          <div className="w-3/5 h-2 bg-orange-200 rounded"></div>
                          <div className="w-2/5 h-1.5 bg-orange-100 rounded"></div>
                        </div>
                      </div>
                      <div className="flex gap-3 items-center">
                        <div
                          className="flex-1 h-32 rounded-xl flex flex-col items-center justify-center gap-2 border border-gray-200"
                          style={{ background: 'linear-gradient(135deg, #e6fff0, #e6ffe6)' }}
                        >
                          <div
                            className="w-10 h-10 rounded-lg opacity-60"
                            style={{ background: 'linear-gradient(135deg, #22c55e, #4ade80)' }}
                          ></div>
                          <div className="w-3/5 h-2 bg-green-200 rounded"></div>
                          <div className="w-2/5 h-1.5 bg-green-100 rounded"></div>
                        </div>
                        <div
                          className="flex-1 h-32 rounded-xl flex flex-col items-center justify-center gap-2 border border-gray-200"
                          style={{ background: 'linear-gradient(135deg, #fff8e6, #fff0cc)' }}
                        >
                          <div
                            className="w-10 h-10 rounded-lg opacity-60"
                            style={{ background: 'linear-gradient(135deg, #f59e0b, #fbbf24)' }}
                          ></div>
                          <div className="w-3/5 h-2 bg-yellow-200 rounded"></div>
                          <div className="w-2/5 h-1.5 bg-yellow-100 rounded"></div>
                        </div>
                      </div>
                      <p className="text-center text-sm text-gray-400 mt-2">上传文案 → 选择模板 → AI自动排版 → 导出图片 → 直接发布</p>
                      <p className="text-center text-base text-gray-500 font-medium">3分钟，一篇精美的图文笔记就完成了。</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
