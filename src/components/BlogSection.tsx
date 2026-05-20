import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import { apiService } from "../services/apiService";
import { BlogPost } from "../types";

export function BlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    async function loadPosts() {
      const data = await apiService.getBlogPosts();
      setPosts(data.slice(0, 3)); // Only show top 3
    }
    loadPosts();
  }, []);

  if (posts.length === 0) return null;

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="text-right">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 bg-coffee-secondary/10 text-coffee-secondary rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-4"
            >
              COFFEE JOURNAL
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-coffee-deep leading-tight"
            >
              مدونة خبراء القهوة
            </motion.h2>
          </div>
          <Link 
            to="/blog"
            className="group flex items-center gap-3 text-coffee-primary font-black text-sm pb-2 border-b-2 border-coffee-primary/20 hover:border-coffee-primary transition-all"
          >
            <span>عرض كل المقالات</span>
            <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {posts.map((post, index) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col h-full bg-[#FAF9F6] rounded-[2.5rem] overflow-hidden border border-coffee-primary/5 hover:bg-white hover:shadow-2xl hover:shadow-coffee-primary/10 transition-all duration-500"
            >
              <Link to={`/blog/${post.id}`} className="relative h-64 overflow-hidden block">
                <img 
                  src={post.cover_image || "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070"} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-deep/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-[10px] text-coffee-brown/40 mb-4 font-bold uppercase tracking-widest">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={12} className="text-coffee-secondary" />
                    <span>{new Date(post.created_date).toLocaleDateString('ar-EG')}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User size={12} className="text-coffee-secondary" />
                    <span className="font-arabic-calligraphy text-base">{post.author || "يوسف البدري"}</span>
                  </div>
                </div>

                <h3 className="text-xl font-black text-coffee-deep mb-4 leading-[1.4] line-clamp-2 min-h-[56px] group-hover:text-coffee-primary transition-colors">
                  <Link to={`/blog/${post.id}`}>{post.title}</Link>
                </h3>
                
                <p className="text-coffee-brown/60 text-sm leading-relaxed line-clamp-3 mb-6">
                  {post.summary || "اكتشف المزيد عن أسرار القهوة وكواليس صناعتها مع خبيرنا يوسف البدري..."}
                </p>

                <div className="mt-auto pt-6 border-t border-coffee-primary/5">
                  <Link 
                    to={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 text-coffee-primary font-black text-sm group/btn"
                  >
                    <span>قراءة المزيد</span>
                    <ArrowLeft size={16} className="transition-transform group-hover/btn:-translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
