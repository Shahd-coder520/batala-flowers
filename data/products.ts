import { Product } from "@/types/product";

export const SIZE_MULTIPLIER: Record<"صغير" | "وسط" | "ملكي", number> = {
  صغير: 0,
  وسط: 15,
  ملكي: 35,
};

export const PRODUCTS: Product[] = [
  {
    id: "b-1",
    name: "باقة نسيم الفجر",
    occasion: "تهنئة",
    price: 45,
    description: "تشكيلة ناعمة من ورود التوليب الأبيض والأوكالبتوس العطري بتغليف كتان طبيعي.",
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80",
    badge: "الأكثر مبيعاً",
    inStock: true,
  },
  {
    id: "b-2",
    name: "باقة عبق اللافندر والروز",
    occasion: "عيد ميلاد",
    price: 55,
    description: "مزيج حيوي من الجوري الوردي واللافندر الطبيعي يمنح بهجة تدوم طويلاً.",
    image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=800&q=80",
    badge: "جديد",
    inStock: true,
  },
  {
    id: "b-3",
    name: "باقة القصر الملكي",
    occasion: "زفاف",
    price: 85,
    description: "ورود بيضاء فاخرة مع لمسات من الأوركيد وأوراق الزيتون الفضية للمناسبات الراقية.",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80",
    badge: "إصدار فاخر",
    inStock: true,
  },
  {
    id: "b-4",
    name: "باقة شغف القرمز",
    occasion: "حب",
    price: 60,
    description: "جوري أحمر هولندي فاخر منسّق بعناية مع تغليف مخملي داكن وشريط حريري.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    inStock: true,
  },
  {
    id: "b-5",
    name: "باقة إشراقة النجاح",
    occasion: "تخرج",
    price: 50,
    description: "تنسيق مشرق من دوار الشمس والبابونج والورود الصفراء للاحتفال بالإنجازات.",
    image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80",
    inStock: true,
  },
  {
    id: "b-6",
    name: "باقة همس الباستيل",
    occasion: "عيد ميلاد",
    price: 65,
    description: "تدرجات ألوان الباستيل الهادئة من الفاوانيا والقرنفل بلمسة أوروبية عصرية.",
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=800&q=80",
    inStock: true,
  },
];