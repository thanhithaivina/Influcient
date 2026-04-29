import { motion } from 'motion/react';
import { Compass, Users, Target, Sparkles } from 'lucide-react';

interface DashboardProps {
  onNavigate: (page: any) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <section className="text-center space-y-6 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center justify-center p-3 bg-indigo-100 text-indigo-600 rounded-2xl mb-4"
        >
          <Sparkles className="w-8 h-8" />
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight"
        >
          INFLUENCER "DẪN LỐI" CHỌN NGHỀ
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
        >
          Khám phá sự thật đằng sau ánh hào quang mạng xã hội. Bạn thực sự đam mê nghề nghiệp đó, hay chỉ đang say mê hình ảnh của thần tượng?
        </motion.p>
      </section>

      <div className="grid md:grid-cols-3 gap-6">
        <motion.button
          whileHover={{ y: -5 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('analyzer')}
          className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-left group hover:shadow-md transition-all"
        >
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <Users className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-3">Giải mã Influencer</h3>
          <p className="text-slate-600">Phân tích góc khuất và thực tế nghề nghiệp của KOL/Influencer bạn đang theo dõi.</p>
        </motion.button>

        <motion.button
          whileHover={{ y: -5 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('quiz')}
          className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-left group hover:shadow-md transition-all"
        >
          <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
            <Compass className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-3">Khám phá Bản thân</h3>
          <p className="text-slate-600">Làm bài trắc nghiệm Holland để tìm ra nhóm sở thích và nghề nghiệp thực sự phù hợp với bạn.</p>
        </motion.button>

        <motion.button
          whileHover={{ y: -5 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('pathfinder')}
          className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-left group hover:shadow-md transition-all"
        >
          <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
            <Target className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-3">Lộ trình Hành động</h3>
          <p className="text-slate-600">Xây dựng kế hoạch trải nghiệm thực tế để kiểm chứng đam mê trước khi quyết định.</p>
        </motion.button>
      </div>
    </div>
  );
}
