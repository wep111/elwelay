import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import ReactMarkdown from "react-markdown";
import { Calendar, User, ChevronLeft, ArrowRight, Share2, Tag, BookOpen } from "lucide-react";
import { apiService } from "../services/apiService";
import { BlogPost } from "../types";

export default function BlogPostDetails() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPost() {
      if (id) {
        const data = await apiService.getBlogPost(id);
        setPost(data);
        setLoading(false);
      }
    }
    loadPost();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-coffee-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF9F6] px-6">
        <h1 className="text-3xl font-black text-coffee-deep mb-4">المقال غير موجود</h1>
        <Link to="/blog" className="text-coffee-primary font-bold flex items-center gap-2">
          <ArrowRight size={20} />
          <span>العودة للمدونة</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] min-h-[400px] w-full overflow-hidden">
        <img 
          src={post.cover_image || "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070"} 
          alt={post.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-deep via-coffee-deep/40 to-transparent" />
        
        <div className="absolute inset-0 flex flex-col justify-end pb-12 md:pb-20">
          <div className="max-w-4xl mx-auto px-6 w-full text-center md:text-right">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-6 py-2 bg-coffee-secondary rounded-full text-white text-xs font-black shadow-lg mb-6"
            >
              {post.category || "مقالات القهوة"}
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-[1.1]"
            >
              {post.title}
            </motion.h1>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap items-center justify-center md:justify-start gap-8 text-white/80 font-bold"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border-2 border-white/20 overflow-hidden bg-coffee-primary/20 flex items-center justify-center">
                  <User size={24} className="text-white/60" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-white/40 uppercase tracking-widest leading-none mb-1">الكاتب</p>
                  <p className="text-sm font-arabic-calligraphy text-xl">يوسف البدري</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center text-white/60">
                  <Calendar size={20} />
                </div>
                <div className="text-right">
                  <p className="text-xs text-white/40 uppercase tracking-widest leading-none mb-1">التاريخ</p>
                  <p className="text-sm">{new Date(post.created_date).toLocaleDateString('ar-EG')}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative -mt-16 md:-mt-24 z-10 pb-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8 bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-coffee-primary/5 border border-coffee-primary/5">
            <div className="prose prose-lg max-w-none prose-headings:font-black prose-headings:text-coffee-deep prose-p:text-coffee-brown/70 prose-p:leading-loose prose-img:rounded-[2rem] prose-a:text-coffee-primary mb-12">
              <ReactMarkdown>{post.content}</ReactMarkdown>
            </div>

            {/* Author Signature */}
            <div className="flex flex-col items-end mt-12 mb-16 border-t border-coffee-primary/5 pt-8">
              <p className="text-coffee-brown/40 text-xs font-bold mb-2">توقيع الكاتب</p>
              <div className="text-coffee-primary text-4xl md:text-5xl font-arabic-calligraphy leading-relaxed">
                بقلم يوسف البدري
              </div>
            </div>

            {/* Tags */}
            {post.tags && (
              <div className="mt-16 pt-8 border-t border-coffee-primary/5 flex flex-wrap gap-3">
                <Tag size={20} className="text-coffee-secondary ml-2" />
                {post.tags.split(',').map((tag, idx) => (
                  <span key={idx} className="px-4 py-2 bg-[#FAF9F6] rounded-xl text-coffee-brown/60 text-sm font-bold">
                    #{tag.trim()}
                  </span>
                ))}
              </div>
            )}

            {/* Share */}
            <div className="mt-12 flex items-center gap-4">
              <span className="text-coffee-deep font-bold">شارك المقال:</span>
              <button className="w-10 h-10 rounded-full bg-coffee-primary/10 text-coffee-primary flex items-center justify-center hover:bg-coffee-primary hover:text-white transition-all">
                <Share2 size={18} />
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
            <div className="bg-[#FAF9F6] rounded-[2.5rem] p-10 border border-coffee-primary/5">
              <h3 className="text-xl font-black text-coffee-deep mb-6 flex items-center gap-3">
                <BookOpen size={20} className="text-coffee-secondary" />
                <span>عن الكاتب</span>
              </h3>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-coffee-primary flex items-center justify-center text-white">
                  <User size={32} />
                </div>
                <div>
                  <h4 className="font-bold text-coffee-deep font-arabic-calligraphy text-2xl">يوسف البدري</h4>
                  <p className="text-xs text-coffee-brown/40 font-bold uppercase tracking-widest">خبير تحميص وبن</p>
                </div>
              </div>
              <p className="text-coffee-brown/60 text-sm leading-relaxed italic">
                "القهوة ليست مجرد مشروب، إنها رحلة عبر القارات، وتاريخ يُكتب في كل رشفة."
              </p>
            </div>

            <div className="sticky top-28 bg-[#212121] rounded-[2.5rem] p-10 text-white overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-coffee-secondary/20 blur-3xl rounded-full" />
              <h3 className="text-xl font-black mb-6 relative z-10">تبحث عن التميز؟</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-8 relative z-10">
                تسوق الآن أجود أنواع البن في مصر، محمص بعناية فائقة ليصل إليك طازجاً وبأفضل سعر.
              </p>
              <Link 
                to="/"
                className="inline-flex items-center gap-3 px-8 py-4 bg-coffee-primary rounded-2xl text-sm font-black hover:bg-white hover:text-black transition-all relative z-10"
              >
                <span>شاهد المنتجات</span>
                <ChevronLeft size={20} />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
