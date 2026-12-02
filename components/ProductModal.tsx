"use client";

import { useState } from "react";
import { BouquetSize, Product } from "@/types/product";
import { SIZE_MULTIPLIER } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";
import { X, Gift, ShoppingBag } from "lucide-react";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

const SIZES: { label: BouquetSize; desc: string }[] = [
  { label: "صغير", desc: "أنيق ومختصر" },
  { label: "وسط", desc: "+$15 • الأكثر طلباً" },
  { label: "ملكي", desc: "+$35 • فخامة مضاعفة" },
];

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { addToCart } = useCart();
  const [size, setSize] = useState<BouquetSize>("وسط");
  const [giftMessage, setGiftMessage] = useState("");

  const finalPrice = product.price + SIZE_MULTIPLIER[size];

  const handleAdd = () => {
    addToCart(product, size, giftMessage);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B3B2B]/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-[#FAF8F5] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#1B3B2B]/10 grid grid-cols-1 md:grid-cols-2"
      >
        {/* الصورة */}
        <div className="relative h-60 md:h-auto bg-[#F3EFE9]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="md:hidden absolute top-3 left-3 w-9 h-9 rounded-full bg-white/90 text-[#1B3B2B] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* خيارات التخصيص */}
        <div className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between mb-2">
              <span className="text-xs font-semibold text-[#B56576] bg-[#B56576]/10 px-2.5 py-1 rounded-full">
                {product.occasion}
              </span>
              <button
                onClick={onClose}
                className="hidden md:flex w-8 h-8 rounded-full hover:bg-[#1B3B2B]/10 text-[#1B3B2B] items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="text-xl font-bold text-[#1B3B2B] mb-1">{product.name}</h3>
            <p className="text-xs text-[#1B3B2B]/65 leading-relaxed mb-5">
              {product.description}
            </p>

            {/* اختيار الحجم */}
            <label className="block text-xs font-bold text-[#1B3B2B] mb-2">
              اختر حجم الباقة:
            </label>
            <div className="grid grid-cols-3 gap-2 mb-5">
              {SIZES.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setSize(s.label)}
                  className={`p-2.5 rounded-2xl border text-center transition cursor-pointer ${
                    size === s.label
                      ? "bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]"
                      : "bg-white text-[#1B3B2B] border-[#1B3B2B]/15 hover:border-[#1B3B2B]/40"
                  }`}
                >
                  <span className="block text-sm font-bold">{s.label}</span>
                  <span
                    className={`block text-[10px] mt-0.5 ${
                      size === s.label ? "text-[#FAF8F5]/80" : "text-[#1B3B2B]/55"
                    }`}
                  >
                    {s.desc.split("•")[0]}
                  </span>
                </button>
              ))}
            </div>

            {/* بطاقة الإهداء */}
            <label className="flex items-center gap-1.5 text-xs font-bold text-[#1B3B2B] mb-2">
              <Gift className="w-3.5 h-3.5 text-[#B56576]" />
              <span>رسالة بطاقة الإهداء (اختياري — مجاناً):</span>
            </label>
            <textarea
              rows={2}
              value={giftMessage}
              onChange={(e) => setGiftMessage(e.target.value)}
              placeholder="اكتب عبارتك اللطيفة هنا..."
              className="w-full rounded-2xl bg-white border border-[#1B3B2B]/15 p-3 text-sm text-[#1B3B2B] placeholder:text-[#1B3B2B]/35 focus:outline-none focus:border-[#B56576] mb-5 resize-none"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleAdd}
            className="w-full py-3.5 rounded-2xl bg-[#1B3B2B] hover:bg-[#B56576] text-[#FAF8F5] font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>إضافة للسلة — ${finalPrice}</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}