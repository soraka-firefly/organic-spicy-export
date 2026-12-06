import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { FactoryPage } from './pages/FactoryPage';
import { SourcingPage } from './pages/SourcingPage';
import { ContactRfqPage } from './pages/ContactRfqPage';
import { EXPORT_PRODUCTS } from './data/products';
import { PageRoute, ProductCategory, RfqSubmission } from './types';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Mộc Quế Việt — Xuất khẩu Gia vị & Nông sản Hữu cơ',
  catalog: 'Danh mục Sản phẩm Xuất khẩu — Mộc Quế Việt',
  'product-detail': 'Chi tiết Sản phẩm B2B — Mộc Quế Việt',
  factory: 'Hồ sơ Năng lực Nhà máy — Mộc Quế Việt',
  sourcing: 'Vùng Nguyên liệu & Phát triển Bền vững — Mộc Quế Việt',
  rfq: 'Liên hệ & Yêu cầu Báo giá (RFQ) — Mộc Quế Việt',
};

const VALID_ROUTES: PageRoute[] = [
  'home',
  'catalog',
  'product-detail',
  'factory',
  'sourcing',
  'rfq',
];

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [selectedProductId, setSelectedProductId] = useState<string>(EXPORT_PRODUCTS[0].id);
  const [rfqSamplePrefill, setRfqSamplePrefill] = useState<boolean>(false);
  const [submittedRfqs, setSubmittedRfqs] = useState<RfqSubmission[]>(() => {
    try {
      const saved = localStorage.getItem('mqv_rfq_history');
      return saved ? (JSON.parse(saved) as RfqSubmission[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace('#', '') as PageRoute;
      if (VALID_ROUTES.includes(next)) {
        setCurrentPage(next);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageRoute) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (productId: string, requestSample = false) => {
    setSelectedProductId(productId);
    setRfqSamplePrefill(requestSample);
  };

  const handleSubmitRfq = (submission: RfqSubmission) => {
    setSubmittedRfqs((prev) => {
      const next = [submission, ...prev];
      try {
        localStorage.setItem('mqv_rfq_history', JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectProduct={handleSelectProduct}
          />
        )}
        {currentPage === 'catalog' && (
          <CatalogPage
            selectedCategory={selectedCategory}
            onChangeCategory={setSelectedCategory}
            onSelectProduct={(id) => handleSelectProduct(id, false)}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'product-detail' && (
          <ProductDetailPage
            selectedProductId={selectedProductId}
            onSelectProduct={(id) => handleSelectProduct(id, false)}
            onNavigate={navigate}
            onSubmitRfq={handleSubmitRfq}
          />
        )}
        {currentPage === 'factory' && <FactoryPage onNavigate={navigate} />}
        {currentPage === 'sourcing' && (
          <SourcingPage
            onNavigate={navigate}
            onSelectProduct={(id) => handleSelectProduct(id, false)}
          />
        )}
        {currentPage === 'rfq' && (
          <ContactRfqPage
            selectedProductId={selectedProductId}
            initialSampleChecked={rfqSamplePrefill}
            submittedRfqs={submittedRfqs}
            onSubmitRfq={handleSubmitRfq}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onSelectCategory={(category) => setSelectedCategory(category)}
      />
    </div>
  );
}
