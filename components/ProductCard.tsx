"use client";

import { Product } from "@/types/product";
import { motion } from "framer-motion";
import { Plus, Sparkles } from "lucide-react";

interface ProductCardProps {
  product: Product;
  index: number;
  onSelect: (product: Product) => void;
}

export default function ProductCard({ product, index, onSelect }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -5 }}
      className="group bg-white rounded-3xl border border-[#1B3B2B]/10 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#1B3B2B]/5 transition-all duration-300 flex flex-col"
    >
      {/* صورة الباقة */}
      <div
        onClick={() => onSelect(product)}
        className="relative h-64 w-full bg-[#F3EFE9] overflow-hidden cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <span className="absolute top-3.5 right-3.5 bg-[#FAF8F5]/95 backdrop-blur-sm text-[#1B3B2B] text-xs font-semibold px-3 py-1 rounded-full">
          {product.occasion}
        </span>

        {product.badge && (
          <span className="absolute top-3.5 left-3.5 bg-[#B56576] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
            <Sparkles className="w-3 h-3" />
            {product.badge}
          </span>
        )}
      </div>

      {/* التفاصيل */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-lg font-bold text-[#1B3B2B] group-hover:text-[#B56576] transition-colors">
            {product.name}
          </h3>
          <span className="text-lg font-extrabold text-[#1B3B2B] shrink-0">
            ${product.price}
          </span>
        </div>

        <p className="text-sm text-[#1B3B2B]/65 leading-relaxed mb-5 flex-1 line-clamp-2">
          {product.description}
        </p>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => onSelect(product)}
          className="w-full py-3 rounded-2xl bg-[#1B3B2B] hover:bg-[#B56576] text-[#FAF8F5] text-sm font-bold transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>تخصيص الباقة وإضافة للسلة</span>
        </motion.button>
      </div>
    </motion.div>
  );
}