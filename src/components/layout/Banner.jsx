// src/components/common/ImageSlider.jsx
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import '../style/banner.css';

const ImageSlider = () => {
  const { translate } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Dữ liệu slider - bạn có thể thay thế bằng ảnh thực tế
  const slides = [
    {
      id: 1,
      title: "FALL/WINTER COLLECTION",
      subtitle: "ESSENCE",
      imageUrl: "https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      link: "/lookbook/clara-essence-218"
    },
    {
      id: 2,
      title: "SPRING/SUMMER 2026",
      subtitle: "NEW ARRIVALS",
      imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      link: "/collections/spring-summer"
    },
    {
      id: 3,
      title: "HEATTECH COLLECTION",
      subtitle: "STAY WARM",
      imageUrl: "https://images.unsplash.com/photo-1558769132-cb1b64b32d5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      link: "/technology/heattech"
    },
    {
      id: 4,
      title: "LIFEWEAR",
      subtitle: "SIMPLICITY & QUALITY",
      imageUrl: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      link: "/philosophy/lifewear"
    },
    {
      id: 5,
      title: "UT COLLECTION",
      subtitle: "GRAPHIC TEES",
      imageUrl: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      link: "/collections/ut"
    }
  ];

  // Tự động chuyển slide mỗi 5 giây
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="image-slider">
      {/* Main Slide */}
      <div className="slider-container">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.imageUrl})` }}
          >
            <div className="slide-overlay"></div>
            <div className="slide-content">
              <h2 className="slide-title">{slide.title}</h2>
              <p className="slide-subtitle">{slide.subtitle}</p>
              <a href={slide.link} className="slide-button">
                {translate('hero.button') || 'DISCOVER MORE'}
              </a>
            </div>
          </div>
        ))}
        
        {/* Navigation Buttons */}
        <button className="slider-nav prev" onClick={goToPrevSlide}>
          <i className="fas fa-chevron-left"></i>
        </button>
        <button className="slider-nav next" onClick={goToNextSlide}>
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>
      
      {/* Thumbnail Navigation */}
      <div className="slider-thumbnails">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            className={`thumbnail ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          >
            <div 
              className="thumbnail-image"
              style={{ backgroundImage: `url(${slide.imageUrl})` }}
            />
            <div className="thumbnail-title">{slide.title}</div>
          </button>
        ))}
      </div>
      
      {/* Dots Indicator */}
      <div className="slider-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;