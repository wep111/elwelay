import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Calendar, User, ChevronLeft, BookOpen } from "lucide-react";
import { apiService } from "../services/apiService";
import { BlogPost } from "../types";

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      const data = await apiService.getBlogPosts();
      setPosts(data);
      setLoading(false);
    }
    loadPosts();
    window.scrollTo(0, 0);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-coffee-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-coffee-primary/10 text-coffee-primary text-[10px] font-black uppercase tracking-[0.2em] mb-8"
          >
            <BookOpen size={14} />
            <span>COFFEE JOURNAL</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-coffee-deep mb-8"
          >
            عالم القهوة في مقالات
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-coffee-brown/60 max-w-2xl mx-auto text-lg leading-relaxed font-bold"
          >
            استكشف أسرار التحميص، طرق التحضير المبتكرة، وأحدث أخبار سوق البن العالمي بقلم يوسف البدري.
          </motion.p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-32 bg-white rounded-[3rem] border border-coffee-primary/5 shadow-2xl shadow-coffee-primary/5">
            <p className="text-coffee-brown/40 text-lg font-bold">لا توجد مقالات منشورة حالياً.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
            {posts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-[3rem] overflow-hidden border border-coffee-primary/5 shadow-xl shadow-coffee-primary/5 hover:shadow-3xl hover:shadow-coffee-primary/10 transition-all duration-700 flex flex-col h-full ring-1 ring-black/5"
              >
                <Link to={`/blog/${post.id}`} className="block relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={post.cover_image || "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070"} 
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {post.category && (
                    <div className="absolute top-6 right-6">
                      <span className="px-5 py-2 whitespace-nowrap bg-white/95 backdrop-blur-md rounded-full text-coffee-deep text-[10px] font-black shadow-xl uppercase tracking-widest leading-none">
                        {post.category}
                      </span>
                    </div>
                  )}
                </Link>

                <div className="p-10 flex flex-col flex-grow">
                  <div className="flex items-center gap-5 text-[10px] text-coffee-brown/40 mb-6 font-black uppercase tracking-widest">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={12} className="text-coffee-secondary" />
                      <span>{new Date(post.created_date).toLocaleDateString('ar-EG')}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <User size={12} className="text-coffee-secondary" />
                      <span className="font-arabic-calligraphy text-base">بقلم {post.author || "يوسف البدري"}</span>
                    </div>
                  </div>

                  <Link to={`/blog/${post.id}`} className="block mb-4">
                    <h2 className="text-2xl font-black text-coffee-deep leading-tight group-hover:text-coffee-primary transition-colors duration-500 line-clamp-2 min-h-[64px]">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="text-coffee-brown/50 text-sm leading-relaxed mb-8 line-clamp-3 font-medium">
                    {post.summary || "اقرأ المزيد عن هذا المقال لاستكشاف التفاصيل والمعلومات القيمة حول عالم القهوة..."}
                  </p>

                  <div className="mt-auto pt-8 border-t border-coffee-primary/5">
                    <Link 
                      to={`/blog/${post.id}`}
                      className="inline-flex items-center gap-3 text-coffee-primary font-black text-xs group/btn uppercase tracking-widest"
                    >
                      <span>اقرأ المقال</span>
                      <ChevronLeft size={16} className="transition-transform group-hover/btn:-translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
