import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { QuizQuestion, QuizResult } from '../types';

const questions: QuizQuestion[] = [
  { id: 1, text: "Tôi thích làm việc với máy móc, công cụ hoặc đồ vật thực tế.", category: 'R' },
  { id: 2, text: "Tôi thích tìm hiểu, phân tích và giải quyết các vấn đề phức tạp.", category: 'I' },
  { id: 3, text: "Tôi thích sáng tạo, thể hiện bản thân qua nghệ thuật, viết lách hoặc thiết kế.", category: 'A' },
  { id: 4, text: "Tôi thích giúp đỡ, giảng dạy hoặc chăm sóc người khác.", category: 'S' },
  { id: 5, text: "Tôi thích lãnh đạo, thuyết phục người khác và quản lý dự án.", category: 'E' },
  { id: 6, text: "Tôi thích làm việc với các con số, dữ liệu và tổ chức thông tin ngăn nắp.", category: 'C' },
  { id: 7, text: "Tôi thích các hoạt động ngoài trời hoặc thể thao.", category: 'R' },
  { id: 8, text: "Tôi thích làm các thí nghiệm khoa học.", category: 'I' },
  { id: 9, text: "Tôi thích tham gia các hoạt động văn nghệ, diễn xuất.", category: 'A' },
  { id: 10, text: "Tôi thích lắng nghe và tư vấn cho bạn bè khi họ gặp khó khăn.", category: 'S' },
  { id: 11, text: "Tôi thích khởi xướng các phong trào hoặc kinh doanh nhỏ.", category: 'E' },
  { id: 12, text: "Tôi thích lập kế hoạch chi tiết và tuân thủ các quy tắc.", category: 'C' },
];

const categoryNames = {
  R: "Kỹ thuật (Realistic)",
  I: "Nghiên cứu (Investigative)",
  A: "Nghệ thuật (Artistic)",
  S: "Xã hội (Social)",
  E: "Quản lý (Enterprising)",
  C: "Nghiệp vụ (Conventional)"
};

export default function Quiz() {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [showResult, setShowResult] = useState(false);

  const toggleAnswer = (id: number) => {
    setAnswers(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const calculateResult = (): QuizResult => {
    const result: QuizResult = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    questions.forEach(q => {
      if (answers[q.id]) {
        result[q.category]++;
      }
    });
    return result;
  };

  const handleFinish = () => {
    setShowResult(true);
  };

  if (showResult) {
    const results = calculateResult();
    const sortedCategories = Object.entries(results).sort((a, b) => b[1] - a[1]);
    const topCategory = sortedCategories[0][0] as keyof typeof categoryNames;

    return (
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100 text-center space-y-8"
      >
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Kết quả của bạn</h2>
          <p className="text-slate-600">Dựa trên bài test Holland, nhóm tính cách nổi trội nhất của bạn là:</p>
        </div>
        
        <div className="bg-slate-50 p-6 rounded-2xl">
          <h3 className="text-2xl font-bold text-indigo-600 mb-2">{categoryNames[topCategory]}</h3>
          <p className="text-slate-700">
            Bạn có xu hướng phù hợp với các công việc thuộc nhóm này. Hãy đối chiếu kết quả này với nghề nghiệp của Influencer mà bạn đang theo dõi xem có thực sự khớp nhau không nhé!
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-left">
          {sortedCategories.map(([cat, score]) => (
            <div key={cat} className="bg-white p-4 rounded-xl border border-slate-200">
              <div className="text-sm text-slate-500 mb-1">{categoryNames[cat as keyof typeof categoryNames]}</div>
              <div className="font-semibold text-slate-900">{score} điểm</div>
            </div>
          ))}
        </div>

        <button 
          onClick={() => { setAnswers({}); setShowResult(false); }}
          className="text-indigo-600 font-medium hover:underline"
        >
          Làm lại bài test
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-slate-900">Khám phá Bản thân (Holland Test)</h2>
        <p className="text-slate-600">
          Chọn những câu phát biểu mà bạn cảm thấy đúng với bản thân mình nhất. Đừng chọn theo những gì bạn "muốn trở thành", hãy chọn theo những gì bạn "đang là".
        </p>
      </div>

      <div className="space-y-3">
        {questions.map((q) => (
          <div 
            key={q.id}
            onClick={() => toggleAnswer(q.id)}
            className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-4 ${
              answers[q.id] 
                ? 'border-indigo-600 bg-indigo-50/50' 
                : 'border-slate-100 bg-white hover:border-indigo-200'
            }`}
          >
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
              answers[q.id] ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'
            }`}>
              {answers[q.id] && <CheckCircle2 className="w-4 h-4 text-white" />}
            </div>
            <span className="text-slate-700 font-medium">{q.text}</span>
          </div>
        ))}
      </div>

      <button
        onClick={handleFinish}
        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
      >
        Xem kết quả <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
}
