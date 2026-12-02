export type Occasion = "الكل" | "زفاف" | "تخرج" | "عيد ميلاد" | "تهنئة" | "حب";

export type BouquetSize = "صغير" | "وسط" | "ملكي";

export interface Product {
  id: string;
  name: string;
  occasion: Exclude<Occasion, "الكل">;
  price: number; // السعر الأساسي للحجم الصغير
  description: string;
  image: string;
  badge?: string;
  inStock: boolean;
}

export interface CartItem {
  cartItemId: string; // معرف فريد (id + الحجم + الرسالة)
  product: Product;
  size: BouquetSize;
  unitPrice: number;
  quantity: number;
  giftMessage?: string;
}