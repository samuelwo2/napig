import React, { useState, useRef, useEffect } from 'react';
import '../style/header.css';
import { useLanguage } from '../../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import ImageSlider from '../layout/Banner'; // THÊM IMPORT

function Header() {
  const [activeMenu, setActiveMenu] = useState(null);
  const { translate } = useLanguage();
  const timeoutRef = useRef(null);
  
  // Dữ liệu menu theo hình ảnh UNIQLO đã cung cấp
  const menuData = {
    women: {
      title: translate('nav.women'),
      sections: [
        {
          title: 'ÁO KHOÁC',
          items: ['Áo khoác dạ', 'Áo khoác phao', 'Áo khoác len', 'Áo vest']
        },
        {
          title: 'QUẦN',
          items: ['Quần jeans', 'Quần âu', 'Quần shorts', 'Quần jogger']
        },
        {
          title: 'ĐỒ MẶC TRONG & ĐỒ LÓT',
          items: ['Áo lót', 'Đồ lót nam', 'Đồ lót nữ']
        },
        {
          title: 'LINEN',
          items: ['Áo linen', 'Quần linen', 'Đầm linen']
        },
        {
          title: 'UT: Áo Thun In Hoa Tiết',
          items: ['UT graphic tees', 'UT collaboration']
        }
      ]
    },
    men: {
      title: translate('nav.men'),
      sections: [
        {
          title: 'ÁO THUN, ÁO NỈ & ÁO GIÁ LỒNG CỬU',
          items: ['Áo thun cổ tròn', 'Áo thun cổ bẻ', 'Áo nỉ hoodie', 'Áo nỉ sweater']
        },
        {
          title: 'QUẦN',
          items: ['Quần jeans nam', 'Quần âu nam', 'Quần shorts nam', 'Quần chinos']
        },
        {
          title: 'HEATTECH',
          items: ['Áo Heattech', 'Quần Heattech', 'Đồ lót Heattech']
        },
        {
          title: 'SPORT UTILITY WEAR',
          items: ['Áo thể thao', 'Quần thể thao', 'Đồ tập gym']
        }
      ]
    },
    kids: {
      title: translate('nav.kids'),
      sections: [
        {
          title: 'TRẺ EM',
          items: ['Bé gái (6 tháng - 5 tuổi)', 'Bé trai (6 tháng - 5 tuổi)', 'Trẻ em (6-14 tuổi)']
        },
        {
          title: 'ÁO LEN & ÁO DỆT KIM',
          items: ['Áo len trẻ em', 'Áo dệt kim', 'Cardigan']
        },
        {
          title: 'BỘ SƯU TẬP XUÂN/HÈ 2026',
          items: ['Xuân/Hè 2026 - Bé gái', 'Xuân/Hè 2026 - Bé trai']
        },
        {
          title: 'The Picture Book Collection',
          items: ['Bộ sưu tập sách tranh']
        }
      ]
    },
    baby: {
      title: translate('nav.baby'),
      sections: [
        {
          title: 'EM BÉ (0-24 THÁNG)',
          items: ['Sơ sinh (0-3 tháng)', 'Nhũ nhi (3-12 tháng)', 'Tập đi (12-24 tháng)']
        },
        {
          title: 'EM BÉ (6 THÁNG - 5 TUỔI)',
          items: ['Bé gái (6 tháng - 5 tuổi)', 'Bé trai (6 tháng - 5 tuổi)']
        },
        {
          title: 'AIRism',
          items: ['Đồ AIRism cho bé', 'Quần áo thoáng mát']
        },
        {
          title: 'UV. PROTECTION',
          items: ['Áo chống nắng', 'Mũ chống nắng', 'Đồ bơi']
        }
      ]
    }
  };

  // Menu không có dropdown
  const otherMenuItems = [
    { key: 'lifewear', title: translate('nav.lifewear'), hasDropdown: false },
    { key: 'sale', title: translate('nav.sale'), hasDropdown: false },
    { key: 'newArrivals', title: translate('nav.newArrivals'), hasDropdown: false }
  ];

  // Xử lý hover menu - CHỈ menu có dropdown mới hiển thị dropdown
  const handleMouseEnter = (menu) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    // CHỈ set activeMenu nếu menu có trong menuData (có dropdown)
    if (menuData[menu]) {
      setActiveMenu(menu);
    } else {
      // Nếu menu không có dropdown (lifewear, sale, newArrivals) thì đóng dropdown
      setActiveMenu(null);
    }
  };

  const handleMouseLeave = () => {
    // Delay để người dùng có thể di chuột vào dropdown
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 300);
  };

  // Clear timeout khi component unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Render dropdown menu
  const renderDropdown = () => {
    if (!activeMenu || !menuData[activeMenu]) return null;

    const menu = menuData[activeMenu];
    
    return (
      <div 
        className="dropdown-menu"
        onMouseEnter={() => {
          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
          }
          setActiveMenu(activeMenu);
        }}
        onMouseLeave={handleMouseLeave}
      >
        <div className="container">
          <div className="dropdown-content">
            {menu.sections.map((section, idx) => (
              <div key={idx} className="dropdown-section">
                <h4 className="section-title">{section.title}</h4>
                <ul className="section-items">
                  {section.items.map((item, itemIdx) => (
                    <li key={itemIdx}>
                      <a href="#">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            
            {/* Phần đặc biệt cho mỗi menu */}
            {activeMenu === 'women' && (
              <div className="dropdown-special">
                <div className="special-item">
                  <span className="special-badge">NEW</span>
                  <span>HÀNG MỚI VỀ</span>
                </div>
                <div className="special-item">
                  <span className="special-badge">SẮP MỞ BÁN</span>
                  <span>EXTRA SIZE</span>
                </div>
              </div>
            )}
            
            {activeMenu === 'men' && (
              <div className="dropdown-special">
                <div className="special-item">
                  <span className="special-badge">GIÁ MỚI</span>
                  <span>NEW Price</span>
                </div>
                <div className="special-item">
                  <span className="special-badge">KHUYẾN MÃI</span>
                  <span>KHUYẾN MÃI CÓ HẠN</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="header-top">
          <div className="container">
            <div className="header-top-content">
              <div className="logo">
                <h1>UNIQLO</h1>
              </div>
              
              <div className="header-actions">
                {/* Sử dụng LanguageSwitcher component */}
                <LanguageSwitcher />
                
                <div className="header-icons">
                  <button className="icon-btn" title={translate('header.search')}>
                    <i className="fas fa-search"></i>
                  </button>
                  <button className="icon-btn" title={translate('header.profile')}>
                    <i className="fas fa-user"></i>
                  </button>
                  <button className="icon-btn" title={translate('header.wishlist')}>
                    <i className="fas fa-heart"></i>
                  </button>
                  <button className="icon-btn" title={translate('header.cart')}>
                    <i className="fas fa-shopping-bag"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* HEADER BOTTOM VỚI DROPDOWN */}
        <div 
          className="header-bottom"
          onMouseLeave={handleMouseLeave}
        >
          <div className="container">
            <nav className="main-nav">
              <ul className="nav-list">
                {/* Các menu CÓ dropdown */}
                {Object.keys(menuData).map(key => (
                  <li 
                    key={key}
                    className={`nav-item ${activeMenu === key ? 'active' : ''}`}
                    onMouseEnter={() => handleMouseEnter(key)}
                  >
                    <a href="#" className="nav-link">
                      {menuData[key].title}
                    </a>
                  </li>
                ))}
                
                {/* Các menu KHÔNG có dropdown */}
                {otherMenuItems.map(item => (
                  <li 
                    key={item.key}
                    className={`nav-item ${item.key === 'newArrivals' ? 'highlight' : ''}`}
                    onMouseEnter={() => {
                      // Khi hover vào menu không có dropdown, đóng dropdown ngay lập tức
                      if (timeoutRef.current) {
                        clearTimeout(timeoutRef.current);
                      }
                      setActiveMenu(null);
                    }}
                  >
                    <a href="#" className="nav-link">
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          
          {/* DROPDOWN MENU */}
          {renderDropdown()}
        </div>
      </header>

      {/* Nội dung chính - ĐÃ THAY THẾ BẰNG IMAGE SLIDER */}
      <main className="main-content">
        {/* THÊM IMAGE SLIDER VÀO ĐÂY */}
        <ImageSlider />
        
        <div className="container">
          {/* ĐÃ XÓA HERO SECTION CŨ */}
          
          <div className="features">
            <div className="feature">
              <h3>{translate('features.spring2026')}</h3>
              <p>{translate('features.priceAdjustment')}</p>
            </div>
            <div className="feature">
              <h3>{translate('features.heattech')}</h3>
              <p>{translate('features.heattechDesc')}</p>
            </div>
            <div className="feature">
              <h3>{translate('features.uniqloC')}</h3>
              <p>{translate('features.uniqloCDesc')}</p>
            </div>
            <div className="feature">
              <h3>{translate('features.sportWear')}</h3>
              <p>{translate('features.sportWearDesc')}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Header;