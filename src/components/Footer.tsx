import { PageRoute, ProductCategory } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCategory?: (category: ProductCategory) => void;
}

export function Footer({ onNavigate, onSelectCategory }: FooterProps) {
  const goToCatalog = (cat: ProductCategory) => {
    if (onSelectCategory) {
      onSelectCategory(cat);
    }
    onNavigate('catalog');
  };

  return (
    <footer className="bg-on-surface text-surface border-t border-outline-variant mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left self-start"
          >
            <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                eco
              </span>
            </span>
            <span className="font-headline text-title-lg text-surface">Mộc Quế Việt</span>
          </button>
          <p className="font-body text-body-sm text-outline-variant">
            Công ty TNHH Xuất khẩu Gia vị &amp; Nông sản Hữu cơ Mộc Quế Việt. Kết nối nông sản bản địa với thị trường quốc tế.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 items-start">
          <span className="font-label text-label-md text-surface uppercase tracking-wider">Danh mục B2B</span>
          <button
            type="button"
            onClick={() => goToCatalog('cassia')}
            className="font-body text-body-sm text-outline-variant hover:text-surface text-left transition-colors"
          >
            Quế Rừng Yên Bái (Cassia)
          </button>
          <button
            type="button"
            onClick={() => goToCatalog('pepper')}
            className="font-body text-body-sm text-outline-variant hover:text-surface text-left transition-colors"
          >
            Hồ tiêu Đen &amp; Trắng
          </button>
          <button
            type="button"
            onClick={() => goToCatalog('anise-powder')}
            className="font-body text-body-sm text-outline-variant hover:text-surface text-left transition-colors"
          >
            Hoa Hồi &amp; Thảo quả
          </button>
          <button
            type="button"
            onClick={() => onNavigate('product-detail')}
            className="font-body text-body-sm text-outline-variant hover:text-surface text-left transition-colors"
          >
            Thông số &amp; Báo giá (RFQ)
          </button>
        </div>

        <div className="flex flex-col gap-2.5 items-start">
          <span className="font-label text-label-md text-surface uppercase tracking-wider">Năng lực &amp; Nguồn gốc</span>
          <button
            type="button"
            onClick={() => onNavigate('factory')}
            className="font-body text-body-sm text-outline-variant hover:text-surface text-left transition-colors"
          >
            Hồ sơ Nhà máy ISO 22000
          </button>
          <button
            type="button"
            onClick={() => onNavigate('sourcing')}
            className="font-body text-body-sm text-outline-variant hover:text-surface text-left transition-colors"
          >
            Vùng nguyên liệu Hữu cơ
          </button>
          <button
            type="button"
            onClick={() => onNavigate('factory')}
            className="font-body text-body-sm text-outline-variant hover:text-surface text-left transition-colors"
          >
            Chứng nhận USDA / EU Organic
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          <span className="font-label text-label-md text-surface uppercase tracking-wider">Phòng Xuất khẩu</span>
          <a
            href="mailto:export@mocqueviet.vn"
            className="font-body text-body-sm text-outline-variant hover:text-surface transition-colors"
          >
            export@mocqueviet.vn
          </a>
          <span className="font-body text-body-sm text-outline-variant tabular-nums">+84 24 3918 4500</span>
          <span className="font-body text-body-sm text-outline-variant">Nhà máy 1: KCN Nam Yên Bái</span>
          <span className="font-body text-body-sm text-outline-variant">Nhà máy 2: Chư Sê, Gia Lai</span>
        </div>
      </div>
    </footer>
  );
}
