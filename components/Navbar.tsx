"use client";

import { ShoppingBag, Flower2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/85 backdrop-blur-md border-b border-[#1B3B2B]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* الشعار */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-full bg-[#1B3B2B] text-[#FAF8F5] flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Flower2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-[#1B3B2B] block leading-none">
              بَتَلة
            </span>
            <span className="text-[10px] text-[#B56576] font-medium">
              BATALA FLOWERS
            </span>
          </div>
        </a>

        {/* روابط سريعة */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#1B3B2B]/80">
          <a href="#catalog" className="hover:text-[#1B3B2B] transition">
            تشكيلة الباقات
          </a>
          <a href="#features" className="hover:text-[#1B3B2B] transition">
            لماذا بَتَلة؟
          </a>
        </nav>

        {/* زر السلة */}
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => setIsCartOpen(true)}
          className="relative flex items-center gap-2 px-4 py-2 rounded-full bg-[#1B3B2B] text-[#FAF8F5] hover:bg-[#142d20] transition cursor-pointer shadow-sm"
        >
          <ShoppingBag className="w-4 h-4" />
          <span className="text-sm font-semibold">السلة</span>
          <AnimatePresence>
            {totalItems > 0 && (
              <motion.span
                key={totalItems}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="bg-[#B56576] text-white text-xs font-bold min-w-5 h-5 px-1.5 rounded-full flex items-center justify-center"
              >
                {totalItems}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </header>
  );
}