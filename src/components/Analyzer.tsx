import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Loader2, AlertCircle } from 'lucide-react';
import Markdown from 'react-markdown';
import { analyzeInfluencerCareer } from '../lib/gemini';

export default function Analyzer() {
  const [name, setName] = useState('');
  const [field, setField] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !field.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const analysis = await analyzeInfluencerCareer(name, field);
      setResult(analysis);
    } catch (err: any) {
      setError(err.message || 'Có lỗi xảy ra.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-slate-900">Giải mã Nghề nghiệp Influencer</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Nhập tên Influencer/KOL bạn ngưỡng mộ và lĩnh vực họ hoạt động. AI sẽ giúp bạn bóc tách lớp vỏ hào nhoáng để nhìn thấy thực tế công việc.
        </p>
      </div>

      <form onSubmit={handleAnalyze} className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Tên Influencer / KOL</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="VD: Độ Mixi, Khánh Vy..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Lĩnh vực hoạt động</label>
            <input
              type="text"
              value={field}
              onChange={(e) => setField(e.target.value)}
              placeholder="VD: Streamer, MC, Vlogger..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              required
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-4 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
          {loading ? 'Đang phân tích đa chiều...' : 'Phân tích ngay'}
        </button>
      </form>

      {error && (
        <div className="p-4 bg-red-50 text-red-600 rounded-xl flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 md:p-10 rounded-3xl shadow-sm border border-slate-100 prose prose-indigo max-w-none prose-headings:font-bold prose-h1:text-2xl prose-h2:text-xl prose-p:text-slate-600 prose-li:text-slate-600"
        >
          <Markdown>{result}</Markdown>
        </motion.div>
      )}
    </div>
  );
}
