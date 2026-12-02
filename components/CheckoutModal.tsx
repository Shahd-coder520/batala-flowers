"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";
import { X, CheckCircle2, Truck, CreditCard, Banknote } from "lucide-react";

interface CheckoutModalProps {
  onClose: () => void;
}

export default function CheckoutModal({ onClose }: CheckoutModalProps) {
  const { items, subtotal, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [deliverySlot, setDeliverySlot] = useState("مساءً (4:00 - 8:00)");
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("cash");
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const deliveryFee = subtotal >= 100 ? 0 : 8;
  const total = subtotal + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomId = `BTL-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(randomId);
    clearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B3B2B]/55 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-[#FAF8F5] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#1B3B2B]/10 max-h-[90vh] flex flex-col"
      >
        {/* الرأس */}
        <div className="p-5 border-b border-[#1B3B2B]/10 flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#1B3B2B]">
            {orderNumber ? "تم تأكيد طلبك بنجاح" : "إتمام الطلب"}
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-[#1B3B2B]/10 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* المحتوى */}
        <div className="p-6 overflow-y-auto">
          {orderNumber ? (
            <div className="text-center py-6 space-y-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto"
              >
                <CheckCircle2 className="w-9 h-9" />
              </motion.div>

              <div>
                <h4 className="text-xl font-extrabold text-[#1B3B2B]">
                  شكراً لطلبك، {name}!
                </h4>
                <p className="text-sm text-[#1B3B2B]/65 mt-1">
                  بدأ فريقنا بتنسيق باقتك بكل حب وعناية.
                </p>
              </div>

              <div className="bg-white border border-[#1B3B2B]/10 rounded-2xl p-4 text-sm space-y-2 text-right">
                <div className="flex justify-between">
                  <span className="text-[#1B3B2B]/60">رقم الطلب:</span>
                  <span className="font-bold text-[#B56576]">{orderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1B3B2B]/60">موعد التوصيل:</span>
                  <span className="font-semibold text-[#1B3B2B]">{deliverySlot}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1B3B2B]/60">العنوان:</span>
                  <span className="font-semibold text-[#1B3B2B]">{address}</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-full py-3.5 rounded-2xl bg-[#1B3B2B] hover:bg-[#B56576] text-[#FAF8F5] font-bold text-sm transition cursor-pointer"
              >
                العودة للمتجر
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1B3B2B] mb-1.5">
                    اسم المستلم
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="الاسم الكامل"
                    className="w-full rounded-xl bg-white border border-[#1B3B2B]/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#B56576]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1B3B2B] mb-1.5">
                    رقم الهاتف
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09xxxxxxxx"
                    className="w-full rounded-xl bg-white border border-[#1B3B2B]/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#B56576]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1B3B2B] mb-1.5">
                  عنوان التوصيل بالتفصيل
                </label>
                <input
                  required
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="المدينة، الحي، الشارع..."
                  className="w-full rounded-xl bg-white border border-[#1B3B2B]/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#B56576]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-[#1B3B2B] mb-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#B56576]" />
                  <span>فترة التوصيل المفضلة</span>
                </label>
                <select
                  value={deliverySlot}
                  onChange={(e) => setDeliverySlot(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#1B3B2B]/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#B56576]"
                >
                  <option>صباحاً (10:00 - 2:00)</option>
                  <option>مساءً (4:00 - 8:00)</option>
                  <option>توصيل سريع خلال ساعتين</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1B3B2B] mb-2">
                  طريقة الدفع
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cash")}
                    className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
                      paymentMethod === "cash"
                        ? "bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]"
                        : "bg-white text-[#1B3B2B] border-[#1B3B2B]/15"
                    }`}
                  >
                    <Banknote className="w-4 h-4" />
                    <span>عند الاستلام</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
                      paymentMethod === "card"
                        ? "bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]"
                        : "bg-white text-[#1B3B2B] border-[#1B3B2B]/15"
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>بطاقة إلكترونية</span>
                  </button>
                </div>
              </div>

              {/* ملخص سريع */}
              <div className="bg-white rounded-2xl p-4 border border-[#1B3B2B]/10 flex justify-between items-center text-sm">
                <span className="text-[#1B3B2B]/70">
                  الإجمالي ({items.reduce((s, i) => s + i.quantity, 0)} باقات + التوصيل)
                </span>
                <span className="text-lg font-extrabold text-[#1B3B2B]">${total}</span>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-[#1B3B2B] hover:bg-[#B56576] text-[#FAF8F5] font-bold text-sm transition cursor-pointer"
              >
                تأكيد الطلب الآن
              </motion.button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}