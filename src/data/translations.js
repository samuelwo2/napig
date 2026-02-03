// src/data/translations.js
export const translations = {
  vi: {
    // Navigation menu
    nav: {
      women: "NỮ",
      men: "NAM", 
      kids: "TRẺ EM",
      baby: "TRẺ SƠ SINH",
      lifewear: "LIFEWEAR",
      sale: "KHUYẾN MÃI",
      newArrivals: "NEW ARRIVALS"
    },
    
    // Header top
    header: {
      search: "Tìm kiếm",
      profile: "Hồ sơ",
      wishlist: "Yêu thích",
      cart: "Giỏ hàng"
    },
    
    // Dropdown sections
    dropdown: {
      badge: {
        new: "NEW",
        soon: "SẮP MỞ BÁN",
        newPrice: "GIÁ MỚI",
        sale: "KHUYẾN MÃI"
      },
      women: {
        jackets: "ÁO KHOÁC",
        jacketsItems: {
          wool: "Áo khoác dạ",
          puffer: "Áo khoác phao",
          coat: "Áo khoác len",
          blazer: "Áo vest"
        },
        // ... thêm các phần khác
      },
      // ... thêm các menu khác
    },
    
    // Hero section
    hero: {
      title: "LifeWear",
      subtitle: "What Makes Life Better?",
      description: "A simple question with the power to change everything.",
      button: "Khám phá bộ sưu tập"
    },
    
    // Features section
    features: {
      spring2026: "BỘ SƯU TẬP XUÂN/HÈ 2026",
      priceAdjustment: "Giá ĐIỀU CHỈNH - NEW Price",
      heattech: "HEATTECH",
      heattechDesc: "Giữ ấm mùa đông",
      uniqloC: "UNIQLO : C",
      uniqloCDesc: "Bộ sưu tập đặc biệt",
      sportWear: "SPORT UTILITY WEAR",
      sportWearDesc: "Thoải mái vận động"
    },// Thêm vào cả tiếng Việt và tiếng Anh
hero: {
  title: "LifeWear",
  subtitle: "What Makes Life Better?",
  description: "A simple question with the power to change everything.",
  button: "Khám phá bộ sưu tập"  // "Discover Collection"
}
  },
  en: {
    nav: {
      women: "WOMEN",
      men: "MEN",
      kids: "KIDS",
      baby: "BABY",
      lifewear: "LIFEWEAR",
      sale: "SALE",
      newArrivals: "NEW ARRIVALS"
    },
    header: {
      search: "Search",
      profile: "Profile",
      wishlist: "Wishlist",
      cart: "Cart"
    },
    dropdown: {
      badge: {
        new: "NEW",
        soon: "COMING SOON",
        newPrice: "NEW PRICE",
        sale: "SALE"
      },
      women: {
        jackets: "JACKETS",
        jacketsItems: {
          wool: "Wool Coat",
          puffer: "Puffer Jacket",
          coat: "Coat",
          blazer: "Blazer"
        }
      }
    },
    hero: {
      title: "LifeWear",
      subtitle: "What Makes Life Better?",
      description: "A simple question with the power to change everything.",
      button: "Discover Collection"
    },
    features: {
      spring2026: "SPRING/SUMMER 2026 COLLECTION",
      priceAdjustment: "PRICE ADJUSTMENT - NEW Price",
      heattech: "HEATTECH",
      heattechDesc: "Stay warm in winter",
      uniqloC: "UNIQLO : C",
      uniqloCDesc: "Special collection",
      sportWear: "SPORT UTILITY WEAR",
      sportWearDesc: "Comfortable for activities"
    }
  }
};

export const languages = [
  { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'en', name: 'English', flag: '🇺🇸' }
];

export const defaultLanguage = 'vi';