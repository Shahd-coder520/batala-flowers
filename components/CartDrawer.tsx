"use client";

import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";

interface CartDrawerProps {
  onCheckout: () => void;
}

export default function CartDrawer({ onCheckout }: CartDrawerProps) {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
  } = useCart();

  const deliveryFee = subtotal > 0 ? (subtotal >= 100 ? 0 : 8) : 0;
  const total = subtotal + deliveryFee;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* الخلفية المعتمة */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-[#1B3B2B]/40 backdrop-blur-xs"
          />

          {/* الدرج الجانبي */}
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed top-0 left-0 bottom-0 z-50 w-full max-w-md bg-[#FAF8F5] shadow-2xl flex flex-col border-r border-[#1B3B2B]/10"
          >
            {/* الرأس */}
            <div className="p-5 border-b border-[#1B3B2B]/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#1B3B2B]" />
                <h2 className="text-lg font-bold text-[#1B3B2B]">سلة المشتريات</h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-9 h-9 rounded-full hover:bg-[#1B3B2B]/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* محتوى السلة */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#1B3B2B]/5 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#1B3B2B]/40" />
                  </div>
                  <p className="font-bold text-[#1B3B2B] mb-1">سلتك فارغة حالياً</p>
                  <p className="text-xs text-[#1B3B2B]/55">
                    أضف باقة ورد لتبدأ بتنسيق هديتك
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="bg-white p-3.5 rounded-2xl border border-[#1B3B2B]/10 flex gap-3.5"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-bold text-sm text-[#1B3B2B] truncate">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.cartItemId)}
                          className="text-[#1B3B2B]/40 hover:text-rose-600 transition cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs text-[#B56576] font-medium mt-0.5">
                        الحجم: {item.size} • ${item.unitPrice}
                      </p>

                      {item.giftMessage && (
                        <p className="text-[11px] text-[#1B3B2B]/65 bg-[#FAF8F5] px-2 py-1 rounded-lg mt-1.5 line-clamp-1">
                          البطاقة: &ldquo;{item.giftMessage}&rdquo;
                        </p>
                      )}

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2 bg-[#FAF8F5] border border-[#1B3B2B]/10 rounded-full px-2 py-0.5">
                          <button
                            onClick={() => updateQuantity(item.cartItemId, -1)}
                            className="w-6 h-6 flex items-center justify-center hover:text-[#B56576] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId, 1)}
                            className="w-6 h-6 flex items-center justify-center hover:text-[#B56576] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-extrabold text-sm text-[#1B3B2B]">
                          ${item.unitPrice * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* الملخص وزر إتمام الطلب */}
            {items.length > 0 && (
              <div className="p-5 bg-white border-t border-[#1B3B2B]/10 space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#1B3B2B]/70">
                    <span>المجموع الفرعي</span>
                    <span>${subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[#1B3B2B]/70">
                    <span>التوصيل {subtotal >= 100 && "(مجاني!)"}</span>
                    <span>{deliveryFee === 0 ? "مجاني" : `$${deliveryFee}`}</span>
                  </div>
                  <div className="flex justify-between font-extrabold text-base text-[#1B3B2B] pt-2 border-t border-[#1B3B2B]/10">
                    <span>الإجمالي</span>
                    <span>${total}</span>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setIsCartOpen(false);
                    onCheckout();
                  }}
                  className="w-full py-3.5 rounded-2xl bg-[#1B3B2B] hover:bg-[#B56576] text-[#FAF8F5] font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>إتمام الطلب</span>
                  <ArrowLeft className="w-4 h-4" />
                </motion.button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}