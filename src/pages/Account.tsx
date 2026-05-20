import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { User as UserIcon, Package, Settings, LogOut, ArrowLeft, Clock, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";
import { auth } from "../lib/firebase";
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut,
  User as FirebaseUser
} from "firebase/auth";
import { firebaseService } from "../services/firebaseService";
import { apiService } from "../services/apiService";

export default function Account() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [userOrders, setUserOrders] = useState<any[]>([]);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        await firebaseService.syncUserProfile(currentUser);
        const orders = await firebaseService.getUserOrders(currentUser.uid);
        setUserOrders(orders || []);

        // Fetch latest status for each order from API
        if (orders && orders.length > 0) {
          const updatedOrders = await Promise.all(
            orders.map(async (order: any) => {
              if (order.base44OrderId) {
                const apiOrder = await apiService.getOrder(order.base44OrderId);
                if (apiOrder) {
                  return { ...order, status: apiOrder.status };
                }
              }
              return order;
            })
          );
          setUserOrders(updatedOrders);
        }
      } else {
        setUserOrders([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    setIsLoggingIn(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Sign in failed:", error);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-coffee-bg flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-coffee-primary animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-coffee-bg pt-48 pb-20 px-6">
        <div className="max-w-md mx-auto bg-white rounded-[40px] p-10 shadow-premium border border-coffee-primary/5 text-right space-y-10">
          <div className="space-y-4">
            <h1 className="text-4xl font-serif font-black text-coffee-deep">تسجيل الدخول</h1>
            <p className="text-coffee-brown/50 font-medium">سجل دخولك لمتابعة طلباتك والحصول على عروض حصرية.</p>
          </div>

          <div className="space-y-6">
            <div className="pt-8 border-t border-coffee-primary/5 text-center">
              <button 
                onClick={handleGoogleSignIn}
                disabled={isLoggingIn}
                className="w-full py-5 rounded-2xl bg-white border-2 border-coffee-primary/10 text-coffee-deep font-black uppercase tracking-widest hover:bg-coffee-bg transition-all shadow-sm active:scale-95 flex items-center justify-center gap-4 disabled:opacity-50"
              >
                {isLoggingIn ? <Loader2 size={24} className="animate-spin" /> : (
                  <>
                    <span>تسجيل الدخول عبر Google</span>
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-6 h-6" alt="Google" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-coffee-bg pt-48 pb-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-[32px] p-8 shadow-premium border border-coffee-primary/5 text-right space-y-8">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-24 h-24 rounded-full bg-coffee-card flex items-center justify-center text-coffee-primary border-4 border-coffee-bg overflow-hidden shadow-inner">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || ""} className="w-full h-full object-cover" />
                ) : (
                  <UserIcon size={40} />
                )}
              </div>
              <div>
                <h2 className="text-xl font-serif font-black text-coffee-deep">{user.displayName || "عميل قهوة"}</h2>
                <p className="text-xs text-coffee-brown/40 font-bold">{user.email}</p>
              </div>
            </div>

            <nav className="space-y-2">
              <button className="w-full flex items-center justify-end gap-3 p-4 rounded-2xl bg-coffee-primary text-white font-black text-xs uppercase tracking-widest transition-all">
                طلباتي
                <Package size={18} />
              </button>
              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-end gap-3 p-4 rounded-2xl text-red-500 hover:bg-red-50 font-black text-xs uppercase tracking-widest transition-all"
              >
                تسجيل الخروج
                <LogOut size={18} />
              </button>
            </nav>
          </div>
        </aside>

        {/* Content */}
        <main className="lg:col-span-3 space-y-8">
          <header className="flex items-center justify-between">
             <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-100">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>{userOrders.filter(o => o.status !== "مكتمل").length} شحنات نشطة</span>
             </div>
             <h1 className="text-3xl font-serif font-black text-coffee-deep text-right">مرحباً بك مجدداً</h1>
          </header>

          <div className="grid grid-cols-1 gap-6">
             <div className="bg-white p-8 rounded-[32px] border border-coffee-primary/5 shadow-sm text-right space-y-2">
                <span className="text-[10px] font-black text-coffee-brown/30 uppercase tracking-widest">إجمالي الطلبات</span>
                <p className="text-4xl font-display font-black text-coffee-deep">{userOrders.length}</p>
             </div>
          </div>

          <div className="bg-white rounded-[40px] shadow-premium border border-coffee-primary/5 overflow-hidden">
             <div className="p-8 border-b border-coffee-primary/5 flex items-center justify-between">
                <Link to="/products" className="text-coffee-secondary text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:translate-x-[-10px] transition-all">
                  طلبية جديدة
                  <ArrowLeft size={16} />
                </Link>
                <h3 className="text-xl font-serif font-black text-coffee-deep">آخر الطلبات</h3>
             </div>
             
             {userOrders.length > 0 ? (
               <div className="overflow-x-auto">
                  <table className="w-full text-right">
                    <thead>
                      <tr className="bg-coffee-card text-[10px] font-black uppercase tracking-widest text-coffee-primary/40">
                        <th className="p-6">الإجراءات</th>
                        <th className="p-6">الحالة</th>
                        <th className="p-6">الإجمالي</th>
                        <th className="p-6">التاريخ</th>
                        <th className="p-6">رقم الطلب</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-coffee-primary/5">
                      {userOrders.map(order => (
                        <tr key={order.id} className="hover:bg-coffee-bg/50 transition-colors">
                          <td className="p-6 text-xs">
                            <button className="text-coffee-secondary font-black underline underline-offset-4">التفاصيل</button>
                          </td>
                          <td className="p-6">
                            <span className={cn(
                              "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border",
                              order.status === "مكتمل" ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-coffee-secondary/5 text-coffee-secondary border-coffee-secondary/10"
                            )}>
                              {order.status}
                            </span>
                          </td>
                          <td className="p-6 font-display font-black text-coffee-deep">{order.totalPrice} LE</td>
                          <td className="p-6 text-sm text-coffee-brown/60 font-bold">
                            {order.createdAt?.toDate ? order.createdAt.toDate().toLocaleDateString('ar-EG') : new Date().toLocaleDateString('ar-EG')}
                          </td>
                          <td className="p-6 font-bold text-coffee-deep">#{order.orderNumber}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
               </div>
             ) : (
               <div className="p-20 text-center space-y-6">
                  <Package className="w-16 h-16 text-coffee-primary/10 mx-auto" />
                  <p className="text-coffee-brown/40 font-medium italic">لا توجد طلبات سابقة حتى الآن.</p>
                  <Link to="/products" className="inline-block px-8 py-3 bg-coffee-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest">تسوق الآن</Link>
               </div>
             )}
          </div>
        </main>
      </div>
    </div>
  );
}
