import { useState } from 'react';
import { EXPORT_PRODUCTS, STITCH_IMAGES } from '../data/products';
import { PageRoute, ProductCategory } from '../types';
import { SafeImage } from '../components/SafeImage';

interface CatalogPageProps {
  selectedCategory: ProductCategory;
  onChangeCategory: (category: ProductCategory) => void;
  onSelectProduct: (productId: string) => void;
  onNavigate: (page: PageRoute) => void;
}

const FILTER_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả (6)' },
  { id: 'cassia', label: 'Quế Cassia' },
  { id: 'pepper', label: 'Hồ tiêu' },
  { id: 'anise-powder', label: 'Hoa Hồi & Bột' },
];

export function CatalogPage({
  selectedCategory,
  onChangeCategory,
  onSelectProduct,
  onNavigate,
}: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = EXPORT_PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.hsCode.toLowerCase().includes(q) ||
      product.origin.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const handleOpenProduct = (productId: string) => {
    onSelectProduct(productId);
    onNavigate('product-detail');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-gutter-xl py-12 flex flex-col gap-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-outline-variant pb-8">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-label text-label-md text-primary uppercase tracking-wider">
            Danh mục Xuất khẩu B2B
          </span>
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
            Gia vị &amp; Nông sản Hữu cơ Chuẩn Xuất khẩu
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Toàn bộ sản phẩm được cung ứng theo quy cách công nghiệp (Bulk 25kg/50kg) hoặc đóng gói theo yêu cầu đối tác nhập khẩu. Không bán lẻ.
          </p>
        </div>

        <div className="flex flex-col items-start lg:items-end gap-3">
          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_TABS.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onChangeCategory(tab.id)}
                  className={`px-4 py-2 rounded-full font-label text-label-md whitespace-nowrap transition-colors duration-state-change ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <span
              className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-title-md pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm tên hàng hoặc mã HS..."
              aria-label="Tìm kiếm mặt hàng hoặc mã HS"
              className="w-full rounded-DEFAULT border border-outline-variant bg-surface-container-lowest pl-9 pr-3 py-2 text-body-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-12 text-center flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-display-md text-outline" aria-hidden="true">
            inventory_2
          </span>
          <h2 className="font-headline text-headline-md text-on-surface">
            Không tìm thấy mặt hàng phù hợp
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Vui lòng thử lại với từ khóa khác hoặc chọn danh mục Tất cả.
          </p>
          <button
            type="button"
            onClick={() => {
              onChangeCategory('all');
              setSearchQuery('');
            }}
            className="mt-2 px-5 py-2.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg"
          >
            Xem tất cả 6 mặt hàng
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between gap-5 h-full transition-transform duration-state-change hover:-translate-y-0.5"
            >
              <div className="flex flex-col gap-4">
                <div
                  onClick={() => handleOpenProduct(product.id)}
                  className="overflow-hidden rounded-t-arch rounded-b-md aspect-[3/4] bg-surface-container-low cursor-pointer"
                >
                  <SafeImage
                    src={product.cardImage}
                    fallbackSrc={
                      product.category === 'pepper'
                        ? STITCH_IMAGES.blackPepperCatalog
                        : STITCH_IMAGES.cinnamonSticks
                    }
                    alt={product.cardAlt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-primary uppercase tabular-nums">
                    HS {product.hsCode} • MOQ: {product.moq.replace(' Tấn (MT)', ' MT')}
                  </span>
                  <h2 className="font-headline text-title-lg text-on-surface">
                    {product.name}
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {product.shortSubtitle}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-outline-variant">
                  <div>
                    <span className="font-label text-label-sm text-on-surface-variant block">
                      {product.oilLabel}
                    </span>
                    <span className="font-title text-title-md text-primary tabular-nums">
                      {product.oilRange}
                    </span>
                  </div>
                  <div>
                    <span className="font-label text-label-sm text-on-surface-variant block">
                      Độ ẩm tối đa
                    </span>
                    <span className="font-title text-title-md text-secondary tabular-nums">
                      {product.moistureLimit}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => handleOpenProduct(product.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
                >
                  <span>Xem thông số &amp; Báo giá</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
