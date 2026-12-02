"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import CartDrawer from "@/components/CartDrawer";
import CheckoutModal from "@/components/CheckoutModal";
import { PRODUCTS } from "@/data/products";
import { Occasion, Product } from "@/types/product";
import { Search, Sparkles, Truck, Gift, ShieldCheck, ArrowDownLeft } from "lucide-react";

const OCCASIONS: Occasion[] = ["الكل", "زفاف", "تخرج", "عيد ميلاد", "تهنئة", "حب"];

export default function Home() {
  const [selectedOccasion, setSelectedOccasion] = useState<Occasion>("الكل");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc">("default");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const matchesOccasion =
        selectedOccasion === "الكل" || p.occasion === selectedOccasion;
      const matchesSearch =
        p.name.includes(searchQuery.trim()) ||
        p.description.includes(searchQuery.trim());
      return matchesOccasion && matchesSearch;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedOccasion, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1B3B2B]">
      <Navbar />

      {/* قسم البداية (Luxury Botanical Hero) */}
      <section className="relative overflow-hidden bg-[#1B3B2B] text-[#FAF8F5]">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#B56576]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 text-right"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-[#F3D5DE] text-xs font-semibold px-3.5 py-1.5 rounded-full mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ورود طبيعية طازجة • توصيل مجاني للطلبات فوق $100</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              لأن كل مشاعر صادقة <br />
              <span className="text-[#E598A8]">تستحق باقة تليق بها</span>
            </h1>

            <p className="text-[#FAF8F5]/75 text-base sm:text-lg max-w-xl mb-8 leading-relaxed">
              في «بَتَلة» ننسّق لك باقات ورد طبيعي مختارة بعناية لكل مناسباتك، مع إمكانية تخصيص الحجم وإضافة بطاقة إهداء مكتوبة بلمسة فاخرة.
            </p>

            <div className="flex flex-wrap gap-3">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#catalog"
                className="px-7 py-3.5 bg-[#FAF8F5] hover:bg-[#F3D5DE] text-[#1B3B2B] font-bold rounded-2xl transition flex items-center gap-2"
              >
                <span>تصفح الباقات</span>
                <ArrowDownLeft className="w-4 h-4" />
              </motion.a>
              <a
                href="#features"
                className="px-7 py-3.5 bg-white/10 hover:bg-white/15 border border-white/15 text-[#FAF8F5] font-semibold rounded-2xl transition"
              >
                لماذا بَتَلة؟
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl aspect-[4/5] max-h-[460px] mx-auto">
              <img
                src="https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=80"
                alt="باقة ورد فاخرة من بَتَلة"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 inset-x-4 bg-[#1B3B2B]/85 backdrop-blur-md border border-white/15 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#E598A8] font-semibold">الأكثر طلباً اليوم</p>
                  <p className="font-bold text-sm text-white">باقة نسيم الفجر</p>
                </div>
                <button
                  onClick={() => setActiveProduct(PRODUCTS[0])}
                  className="px-4 py-2 rounded-xl bg-[#FAF8F5] text-[#1B3B2B] text-xs font-bold hover:bg-[#F3D5DE] transition cursor-pointer"
                >
                  اطلبها الآن
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* قسم الكتالوج والفلترة */}
      <main id="catalog" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1B3B2B]">
              تشكيلة الباقات
            </h2>
            <p className="text-sm text-[#1B3B2B]/60 mt-1">
              اختر المناسبة أو ابحث عن باقتك المفضلة
            </p>
          </div>

          {/* البحث والترتيب */}
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 sm:w-60">
              <Search className="w-4 h-4 text-[#1B3B2B]/40 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن باقة..."
                className="w-full pr-10 pl-4 py-2 rounded-full bg-white border border-[#1B3B2B]/15 text-sm focus:outline-none focus:border-[#B56576]"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "default" | "price-asc" | "price-desc")
              }
              className="px-4 py-2 rounded-full bg-white border border-[#1B3B2B]/15 text-sm font-medium focus:outline-none focus:border-[#B56576] cursor-pointer"
            >
              <option value="default">الترتيب الافتراضي</option>
              <option value="price-asc">السعر: من الأقل للأعلى</option>
              <option value="price-desc">السعر: من الأعلى للأقل</option>
            </select>
          </div>
        </div>

        {/* أزرار المناسبات */}
        <div className="flex flex-wrap gap-2 mb-10">
          {OCCASIONS.map((occ) => (
            <button
              key={occ}
              onClick={() => setSelectedOccasion(occ)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition cursor-pointer ${
                selectedOccasion === occ
                  ? "bg-[#1B3B2B] text-[#FAF8F5] shadow-sm"
                  : "bg-white text-[#1B3B2B]/75 border border-[#1B3B2B]/15 hover:border-[#1B3B2B]/40"
              }`}
            >
              {occ}
            </button>
          ))}
        </div>

        {/* شبكة المنتجات */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#1B3B2B]/10">
            <p className="font-bold text-[#1B3B2B]">لم يتم العثور على باقات مطابقة</p>
            <p className="text-xs text-[#1B3B2B]/55 mt-1">
              جرّب تغيير كلمة البحث أو اختيار مناسبة أخرى
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                index={idx}
                onSelect={(p) => setActiveProduct(p)}
              />
            ))}
          </div>
        )}
      </main>

      {/* قسم المميزات */}
      <section id="features" className="bg-white border-t border-[#1B3B2B]/10 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1B3B2B]">
              لماذا يختارنا عملاؤنا؟
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "ورود طازجة يومياً",
                desc: "نختار أجود أنواع الورود الطبيعية صباح كل يوم لضمان نضارة تدوم طويلاً.",
              },
              {
                icon: Gift,
                title: "بطاقة إهداء فاخرة مجاناً",
                desc: "نطبع رسالتك الخاصة على ورق فاخر ونرفقها مع كل باقة بدون أي تكلفة إضافية.",
              },
              {
                icon: Truck,
                title: "توصيل سريع ومبرّد",
                desc: "تصل باقتك بنفس النضارة والشكل الأنيق في الوقت الذي تختاره تماماً.",
              },
            ].map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-3xl bg-[#FAF8F5] border border-[#1B3B2B]/10"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#1B3B2B] text-[#FAF8F5] flex items-center justify-center mb-4">
                  <feat.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#1B3B2B] mb-1.5">{feat.title}</h3>
                <p className="text-sm text-[#1B3B2B]/65 leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* الفوتر */}
      <footer className="bg-[#1B3B2B] text-[#FAF8F5]/70 py-8 text-center text-sm">
        <p>© 2026 متجر بَتَلة للورود — جميع الحقوق محفوظة.</p>
      </footer>

      {/* النوافذ والسلة */}
      {activeProduct && (
        <ProductModal
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
        />
      )}

      <CartDrawer onCheckout={() => setIsCheckoutOpen(true)} />

      {isCheckoutOpen && (
        <CheckoutModal onClose={() => setIsCheckoutOpen(false)} />
      )}
    </div>
  );
}