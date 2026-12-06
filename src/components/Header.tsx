import { useState } from 'react';
import { PageRoute } from '../types';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { page: PageRoute; label: string }[] = [
  { page: 'home', label: 'Trang chủ' },
  { page: 'catalog', label: 'Sản phẩm' },
  { page: 'product-detail', label: 'Chi tiết B2B' },
  { page: 'factory', label: 'Nhà máy' },
  { page: 'sourcing', label: 'Vùng nguyên liệu' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl py-4 flex items-center justify-between gap-4 sm:gap-6">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 shrink-0 text-left focus-visible:outline-2 focus-visible:outline-primary rounded-DEFAULT"
        >
          <span className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              eco
            </span>
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-on-surface leading-none whitespace-nowrap">
              Mộc Quế Việt
            </span>
            <span className="font-label text-label-sm text-secondary uppercase tracking-wider whitespace-nowrap mt-0.5">
              Organic Spices Export
            </span>
          </div>
        </button>

        <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-primary rounded-sm ${
                  isActive
                    ? 'text-primary border-b-2 border-primary pb-1'
                    : 'text-on-surface-variant hover:text-primary pb-1 border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('rfq')}
            className={`inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-DEFAULT font-label text-label-lg whitespace-nowrap shrink-0 transition-opacity duration-state-change focus-visible:outline-2 focus-visible:outline-primary ${
              currentPage === 'rfq'
                ? 'bg-on-surface text-surface'
                : 'bg-primary text-on-primary hover:opacity-90'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              request_quote
            </span>
            <span className="hidden sm:inline">Yêu cầu Báo giá (RFQ)</span>
            <span className="sm:hidden">RFQ</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Mở menu điều hướng"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="lg:hidden border-t border-outline-variant bg-surface-container-lowest px-4 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left px-3 py-2.5 rounded-DEFAULT font-label text-label-lg transition-colors ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
