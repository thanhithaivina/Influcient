import { motion } from 'motion/react';
import { CheckSquare, ArrowRight, BookOpen, Users, Briefcase } from 'lucide-react';

export default function Pathfinder() {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-slate-900">Lộ trình Hành động Thực tế</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Đừng chỉ dừng lại ở việc ngưỡng mộ. Hãy bước ra ngoài và trải nghiệm thực tế để xem bạn có thực sự phù hợp với nghề nghiệp đó không.
        </p>
      </div>

      <div className="space-y-6">
        <StepCard 
          number="01"
          icon={<BookOpen className="w-6 h-6 text-blue-600" />}
          title="Nghiên cứu sâu (Deep Research)"
          description="Tìm đọc các bài phỏng vấn, podcast của những người làm nghề bình thường (không phải top 1% KOL). Tìm hiểu về mức lương trung bình, giờ làm việc, và rủi ro nghề nghiệp."
          bg="bg-blue-50"
        />
        <StepCard 
          number="02"
          icon={<Users className="w-6 h-6 text-purple-600" />}
          title="Phỏng vấn người trong nghề (Informational Interview)"
          description="Tìm kiếm và nhắn tin cho 2-3 anh chị đang làm công việc bạn quan tâm trên LinkedIn hoặc Facebook. Xin họ 15 phút trò chuyện để hỏi về 'một ngày làm việc bình thường' của họ."
          bg="bg-purple-50"
        />
        <StepCard 
          number="03"
          icon={<Briefcase className="w-6 h-6 text-emerald-600" />}
          title="Trải nghiệm quy mô nhỏ (Micro-Experiment)"
          description="Thay vì quyết định ngay, hãy thử nghiệm. Muốn làm Streamer? Hãy thử stream đều đặn mỗi ngày 2 tiếng trong 1 tháng xem bạn có chịu được áp lực không. Muốn làm Designer? Hãy nhận một project nhỏ miễn phí."
          bg="bg-emerald-50"
        />
        <StepCard 
          number="04"
          icon={<CheckSquare className="w-6 h-6 text-orange-600" />}
          title="Đánh giá lại (Re-evaluate)"
          description="Sau khi đã có trải nghiệm thực tế, hãy tự hỏi lại: Mình có thích công việc này khi nó trở nên nhàm chán và áp lực không? Nếu câu trả lời là CÓ, hãy tiến tới!"
          bg="bg-orange-50"
        />
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-3xl text-center space-y-4">
        <h3 className="text-2xl font-bold">Sẵn sàng bắt đầu?</h3>
        <p className="text-slate-400">Hành trình vạn dặm bắt đầu từ một bước chân. Hãy chọn 1 việc trong Bước 1 và làm ngay hôm nay.</p>
      </div>
    </div>
  );
}

function StepCard({ number, icon, title, description, bg }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex gap-6 items-start"
    >
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${bg}`}>
        {icon}
      </div>
      <div>
        <div className="text-sm font-bold text-slate-400 mb-1">BƯỚC {number}</div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
