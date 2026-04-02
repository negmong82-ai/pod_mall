import React from 'react';
import { Link } from 'react-router-dom';

// --- Sub Components ---

const Hero = () => {
  // 무한 스크롤 이미지를 위한 배열 (총 5종의 고퀄리티 라이프스타일 샷)
  const lifestyleImages = [
    '/Users/juyup/.gemini/antigravity/brain/4bc96793-593e-4819-aa7f-a440a74325b4/streetwear_lifestyle_1_1775115981411.png',
    '/Users/juyup/.gemini/antigravity/brain/4bc96793-593e-4819-aa7f-a440a74325b4/streetwear_lifestyle_2_1775116006476.png',
    '/Users/juyup/.gemini/antigravity/brain/4bc96793-593e-4819-aa7f-a440a74325b4/streetwear_lifestyle_3_1775116034630.png',
    '/Users/juyup/.gemini/antigravity/brain/4bc96793-593e-4819-aa7f-a440a74325b4/lifestyle_woman_tanktop_1775116270570.png',
    '/Users/juyup/.gemini/antigravity/brain/4bc96793-593e-4819-aa7f-a440a74325b4/lifestyle_person_beanie_beret_1775116323282.png',
  ];
  
  const marqueeImages = [...lifestyleImages, ...lifestyleImages, ...lifestyleImages, ...lifestyleImages];

  return (
    <section className="marquee-container">
      <div className="marquee-content">
        {marqueeImages.map((img, index) => (
          <div key={index} className="marquee-item">
            <img src={img} alt={`brand-lifestyle-${index}`} />
          </div>
        ))}
      </div>
    </section>
  );
};

const ProductCard = ({ name, price, category, image, isCustom }) => (
  <div className="product-card reveal">
    <div className="product-image-wrap">
      {isCustom && <span className="custom-badge">커스텀 가능</span>}
      <img src={image} alt={name} />
    </div>
    <div className="product-info">
      <p>{category}</p>
      <h3>{name}</h3>
      <div className="price">₩{price.toLocaleString()}</div>
    </div>
  </div>
);

// --- Page Main ---

const Home = () => {
  const sampleProducts = [
    { id: 1, name: "프리미엄 라운드 티셔츠", price: 29000, category: "티셔츠", isCustom: true, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=500&auto=format&fit=crop" },
    { id: 2, name: "오버사이즈 고딕 후드", price: 59000, category: "후드/맨투맨", isCustom: true, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=500&auto=format&fit=crop" },
    { id: 3, name: "미니멀리스트 비니", price: 18000, category: "악세서리", isCustom: false, image: "https://images.unsplash.com/photo-1576871337622-98d48d895e7e?q=80&w=500&auto=format&fit=crop" },
    { id: 4, name: "클래식 베이스볼 캡", price: 25000, category: "모자", isCustom: true, image: "https://images.unsplash.com/photo-1588850414684-22d73d1155d6?q=80&w=500&auto=format&fit=crop" },
  ];

  return (
    <>
      <Hero />
      <section className="product-section container">
        <div className="section-title">
          <div>
            <p style={{ color: 'var(--primary-color)', fontWeight: 800, marginBottom: '10px' }}>큐레이팅 가이드</p>
            <h2>이주의 베스트 상픔</h2>
          </div>
          <Link to="/products" style={{ fontWeight: 700, borderBottom: '2px solid black', paddingBottom: '5px' }}>전체 보기</Link>
        </div>
        
        <div className="product-grid">
          {sampleProducts.map(p => <ProductCard key={p.id} {...p} />)}
        </div>
      </section>
    </>
  );
};

export default Home;
