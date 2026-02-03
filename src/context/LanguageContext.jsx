// src/context/LanguageContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { translations, defaultLanguage } from '../data/translations';

// Tạo context
const LanguageContext = createContext();

// Provider component
export const LanguageProvider = ({ children }) => {
  // Lấy ngôn ngữ từ localStorage hoặc dùng mặc định
  const getStoredLanguage = () => {
    const stored = localStorage.getItem('language');
    return stored && translations[stored] ? stored : defaultLanguage;
  };

  const [language, setLanguage] = useState(getStoredLanguage);
  const [t, setT] = useState(() => translations[language]);

  // Cập nhật bản dịch khi ngôn ngữ thay đổi
  useEffect(() => {
    setT(translations[language]);
    localStorage.setItem('language', language);
    
    // Cập nhật thuộc tính lang cho thẻ html
    document.documentElement.lang = language;
  }, [language]);

  // Hàm chuyển đổi ngôn ngữ
  const changeLanguage = (langCode) => {
    if (translations[langCode]) {
      setLanguage(langCode);
    }
  };

  // Hàm dịch với nested keys (ví dụ: "nav.women")
  const translate = (key) => {
    const keys = key.split('.');
    let value = t;
    
    for (const k of keys) {
      if (value && value[k] !== undefined) {
        value = value[k];
      } else {
        console.warn(`Translation key "${key}" not found in ${language}`);
        return key; // Trả về key gốc nếu không tìm thấy
      }
    }
    
    return value;
  };

  const value = {
    language,
    t,
    translate,
    changeLanguage,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook để sử dụng context
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};