# 👕 CUSTOM OUTFIT - POD 쇼핑몰 구축 워크플로우

본 문서는 **CUSTOM OUTFIT** 쇼핑몰 개발의 전체 로드맵을 관리하며, 각 단계별 핵심 요구사항과 트레이너의 가이드를 포함합니다.

---

## [프로젝트 개요]
- **명칭**: CUSTOM OUTFIT
- **브랜드 정체성**: 
  - **Main Color**: **Orange** (Vibrant & Energetic)
  - **Font Mood**: Elegant Gothic (고급스러운 고딕체)
- **타겟**: 일반 소비자용 선물 제작 서비스를 지향
- **기술 스택**:
  - **Frontend**: React + Vite (Vanilla CSS, Modern UI)
  - **Backend**: Node.js + Express + Mongoose (5001 Port)
  - **Database**: MongoDB Atlas
  - **Storage**: Cloudinary (이미지 업로드)
  - **Canvas**: **Fabric.js** (상용 수준의 커스터마이징 구현)
  - **Payment**: KG이니시스 (정석 결제 연동)
  - **Deploy**: Heroku (Backend), Vercel (Frontend)

---

## [세부 기획 및 기능 정의]

### 1. 커스터마이징 사양
- **인쇄 영역**: 상의 및 모자 전면 중앙 (1곳 고정)
- **상품 라인업**:
  - 긴팔/반팔 라운드 티셔츠
  - 여성용 민소매 티셔츠
  - 후드 티셔츠
  - 모자 (야구모자, 베레모, 비니)
- **사용자 옵션**:
  - **의류 컬러**: 화이트, 블랙, 옐로, 블루, 그린, 핑크
  - **폰트 선택**: 궁서체, 고딕체, 필기체
  - **폰트 컬러**: 화이트, 블랙

---

## [전체 구현 로드맵]

### 🏗️ Phase 1: 기반 인프라 & 설계
1. **[기획]** 프로젝트 상세 기획 정립 (완료)
2. **[설계]** 데이터베이스 스키마 설계 (User, Product, CustomDesign, Cart, Order)
3. **[초기화]** 프로젝트 초기 세팅 (Front/Back) & 폴더 구조 설계
4. **[환경]** MongoDB Atlas 연결 & `.env` 환경변수 구성

### 🔐 Phase 2: 인증 & 권한 시스템
5. **[회원]** User 인증 시스템 (Signup/Login, JWT, Bcrypt)
6. **[미들웨어]** Auth/Admin Middleware 구현 (로그인 유지 & 접근 제어)
7. **[접근 차단]** 로그인 상태에 따른 페이지 라우팅 보호

### 📦 Phase 3: 상품 & 관리자 시스템
8. **[CRUD]** 상품(Product) 스키마 & API 구현 (컬러, 사이즈, 프린트 영역 정보)
9. **[업로드]** Cloudinary API 연동 (이미지 업로드 자동화)
10. **[데이터]** **Product Seeding 스크립트 작성** (기초 데이터 10개 이상)
11. **[UI]** 관리자(Admin) 페이지 UI (상품 등록/수정/삭제)

### 🎨 Phase 4: 사용자 쇼핑 & 커스텀 기능
12. **[리스트]** 상품 목록 페이지 (비주얼 중심, 오렌지 포인트 컬러 반영)
13. **[디테일]** 상품 상세 페이지 (기본 옵션 선택 UI)
14. **[커스텀]** **Fabric.js 기반** POD 커스터마이징 기능 구현
    - 텍스트 입력, 폰트 선택, 텍스트 위치(중앙 내 범위) 이동
15. **[캔버스]** 실시간 미리보기 기능 (Preview Canvas & Data URL 생성)
16. **[저장]** 커스터마이징 데이터 저장 구조 최적화 (JSON Schema)

### 🛒 Phase 5: 주문 & 결제 시스템
17. **[장바구니]** Cart 기능 (커스텀 옵션 + 미리보기 이미지 포함)
18. **[UI]** 장바구니 페이지 UI & 수량 관리
19. **[주문서]** 주문(Order) 스키마 및 배송 정보 입력 UI
20. **[결제]** KG이니시스 결제 모듈 연동 (요청/성공/실패 처리)
21. **[완료]** 주문 완료 페이지 & 주문 내역 조회

### 🚀 Phase 6: 고도화 & 배포
22. **[내 주문]** 마이페이지 주문 리스트
23. **[관리자 주문]** 전체 주문 관리 대시보드
24. **[Refactor]** 에러 처리 미들웨어, CORS 설정, 코드 최적화
25. **[Deploy]** Heroku (Server) & Vercel (Client) 배포 완료

---

## 📌 트레이너 (Antigravity) 가이드 & 체크리스트

> [!TIP]
> **브랜드 아이덴티티**: 
> 오렌지 컬러는 생동감이 넘치지만 과하면 눈이 피로할 수 있습니다. 배경은 깨끗한 화이트/Light Gray를 사용하고, 버튼이나 포인트 요소에 오렌지를 사용하여 '고급스러운 고딕' 무드를 유지합시다.

> [!IMPORTANT]
> **Fabric.js 활용**: 
> 텍스트 정중앙 배치를 위해 `canvas.centerObject(text)` 기능을 활용할 수 있습니다. 이미 고정 영역 한 군데로 정의했으므로, 캔버스 크기를 인쇄 영역 크기에 맞춰 고정하는 전략이 효율적입니다.

---
*Updated by Antigravity (Vibe Coding Trainer)*
