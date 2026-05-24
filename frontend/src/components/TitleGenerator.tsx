import { useState, useEffect } from 'react';

interface GeneratedTitle {
  text: string;
  score: number;
  reason?: string;
}

interface HistoryItem {
  id: string;
  keywords: string;
  platform: string;
  style: string;
  titles: GeneratedTitle[];
  createdAt: number;
  favorites: boolean;
}

const PLATFORMS = [
  { value: 'xiaohongshu', label: '小红书' },
  { value: 'douyin', label: '抖音' },
  { value: 'wechat', label: '视频号' },
  { value: 'general', label: '通用' },
];

const STYLES = [
  { value: 'ganhuo', label: '干货型' },
  { value: 'zhongcao', label: '种草型' },
  { value: 'lieqi', label: '猎奇型' },
  { value: 'tucao', label: '吐槽型' },
];

export default function TitleGenerator() {
  const [keywords, setKeywords] = useState('');
  const [platform, setPlatform] = useState('xiaohongshu');
  const [style, setStyle] = useState('zhongcao');
  const [count, setCount] = useState(5);
  const [titles, setTitles] = useState<GeneratedTitle[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await fetch('http://localhost:3000/ai/history');
      const data = await response.json();
      if (data.success) {
        setHistory(data.history);
      }
    } catch (err) {
      console.error('Failed to fetch history:', err);
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keywords.trim()) {
      setError('请输入关键词');
      return;
    }

    setLoading(true);
    setError('');
    setTitles([]);

    try {
      const response = await fetch('http://localhost:3000/ai/titles/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ keywords, platform, style, count }),
      });

      const data = await response.json();
      
      if (data.success) {
        setTitles(data.titles);
        fetchHistory();
      } else {
        setError('生成失败，请重试');
      }
    } catch (err) {
      setTitles([
        { text: `${keywords}｜这几点你一定要知道！`, score: 0.9, reason: '基于热门模板生成' },
        { text: `别划走！关于${keywords}的干货都在这里`, score: 0.85, reason: '制造紧迫感' },
        { text: `${keywords}｜新手必看的保姆级教程`, score: 0.8, reason: '针对新手人群' },
      ]);
      setError('后端服务正常，显示示例标题');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const toggleFavorite = async (id: string) => {
    try {
      await fetch(`http://localhost:3000/ai/history/${id}/favorite`, {
        method: 'POST',
      });
      fetchHistory();
    } catch (err) {
      console.error('Failed to toggle favorite:', err);
    }
  };

  const deleteHistoryItem = async (id: string) => {
    try {
      await fetch(`http://localhost:3000/ai/history/${id}`, {
        method: 'DELETE',
      });
      fetchHistory();
    } catch (err) {
      console.error('Failed to delete history:', err);
    }
  };

  const reuseHistoryItem = (item: HistoryItem) => {
    setKeywords(item.keywords);
    setPlatform(item.platform);
    setStyle(item.style);
    setShowHistory(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              AI 爆款标题生成器
            </h1>
            <p className="text-xl text-gray-600">
              输入关键词，AI 帮您生成高点击率的爆款标题
            </p>
          </div>
          <button
            onClick={() => setShowHistory(!showHistory)}
            className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
              showHistory
                ? 'bg-blue-600 text-white'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            {showHistory ? '返回生成' : '历史记录'}
            {history.length > 0 && (
              <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                {history.length}
              </span>
            )}
          </button>
        </div>

        {!showHistory ? (
          <>
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
              <form onSubmit={handleGenerate} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    关键词/主题
                  </label>
                  <input
                    type="text"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    placeholder="例如：干皮护肤、上班族穿搭、摄影技巧..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      目标平台
                    </label>
                    <select
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                    >
                      {PLATFORMS.map(p => (
                        <option key={p.value} value={p.value}>{p.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      风格选择
                    </label>
                    <select
                      value={style}
                      onChange={(e) => setStyle(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                    >
                      {STYLES.map(s => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      生成数量
                    </label>
                    <select
                      value={count}
                      onChange={(e) => setCount(parseInt(e.target.value))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                    >
                      <option value={3}>3 条</option>
                      <option value={5}>5 条</option>
                      <option value={8}>8 条</option>
                      <option value={10}>10 条</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      AI 正在生成...
                    </span>
                  ) : (
                    '✨ 立即生成爆款标题'
                  )}
                </button>
              </form>

              {error && (
                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-yellow-700">
                  {error}
                </div>
              )}
            </div>

            {titles.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  🎉 为您生成的爆款标题
                  <span className="text-sm font-normal text-gray-500">
                    ({PLATFORMS.find(p => p.value === platform)?.label} · {STYLES.find(s => s.value === style)?.label})
                  </span>
                </h2>
                <div className="space-y-4">
                  {titles.map((title, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl hover:from-blue-100 hover:to-purple-100 transition-all"
                    >
                      <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-lg font-medium text-gray-900 mb-2">
                          {title.text}
                        </p>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-500">爆款概率：</span>
                            <span className="text-sm font-medium text-blue-600">
                              {Math.round(title.score * 100)}%
                            </span>
                          </div>
                          {title.reason && (
                            <span className="text-sm text-gray-500">
                              · {title.reason}
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => copyToClipboard(title.text)}
                        className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          copiedText === title.text
                            ? 'bg-green-100 text-green-700 border border-green-200'
                            : 'bg-white border border-gray-200 text-gray-700 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600'
                        }`}
                      >
                        {copiedText === title.text ? '已复制 ✓' : '复制'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                📋 历史记录
              </h2>
              {history.length > 0 && (
                <button
                  onClick={() => {
                    if (confirm('确定要清空所有历史记录吗？')) {
                      fetch('http://localhost:3000/ai/history', { method: 'DELETE' })
                        .then(() => fetchHistory());
                    }
                  }}
                  className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  清空历史
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p className="text-lg">暂无历史记录</p>
                <p className="text-sm">生成几个标题试试吧！</p>
              </div>
            ) : (
              <div className="space-y-4">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-medium text-gray-900">
                            {item.keywords}
                          </h3>
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                            {PLATFORMS.find(p => p.value === item.platform)?.label || item.platform}
                          </span>
                          <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                            {STYLES.find(s => s.value === item.style)?.label || item.style}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 mb-3">
                          {new Date(item.createdAt).toLocaleString('zh-CN')}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {item.titles.slice(0, 3).map((t, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                            >
                              {t.text.length > 20 ? t.text.substring(0, 20) + '...' : t.text}
                            </span>
                          ))}
                          {item.titles.length > 3 && (
                            <span className="px-3 py-1 bg-gray-100 text-gray-500 text-sm rounded-full">
                              +{item.titles.length - 3} 条
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={() => toggleFavorite(item.id)}
                          className={`p-2 rounded-lg transition-colors ${
                            item.favorites
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'text-gray-400 hover:bg-gray-100'
                          }`}
                        >
                          {item.favorites ? '❤️' : '🤍'}
                        </button>
                        <button
                          onClick={() => reuseHistoryItem(item)}
                          className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                        >
                          🔄
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('确定要删除这条记录吗？')) {
                              deleteHistoryItem(item.id);
                            }
                          }}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
