import { useEffect, useState } from 'react';
import { EXPORT_PRODUCTS, STITCH_IMAGES } from '../data/products';
import { PageRoute, RfqSubmission } from '../types';
import { SafeImage } from '../components/SafeImage';
import { RfqForm } from '../components/RfqForm';
import { CoaModal } from '../components/CoaModal';

interface ProductDetailPageProps {
  selectedProductId: string;
  onSelectProduct: (productId: string) => void;
  onNavigate: (page: PageRoute) => void;
  onSubmitRfq: (submission: RfqSubmission) => void;
}

export function ProductDetailPage({
  selectedProductId,
  onSelectProduct,
  onNavigate,
  onSubmitRfq,
}: ProductDetailPageProps) {
  const product =
    EXPORT_PRODUCTS.find((p) => p.id === selectedProductId) ?? EXPORT_PRODUCTS[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [sampleRequested, setSampleRequested] = useState(false);
  const [coaOpen, setCoaOpen] = useState(false);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [product.id]);

  const scrollToRfq = (withSample: boolean) => {
    if (withSample) {
      setSampleRequested(true);
    }
    const el = document.getElementById('rfq-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeImage = product.gallery[activeImageIndex] ?? product.gallery[0];
  const fallbackImg =
    product.category === 'pepper'
      ? STITCH_IMAGES.blackPepperCatalog
      : product.id === 'star-anise'
      ? STITCH_IMAGES.starAnise
      : STITCH_IMAGES.cinnamonSticks;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl py-10 flex flex-col gap-12">
      {/* Breadcrumb & Quick Product Switcher */}
      <div className="flex flex-col gap-4">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-label text-label-md text-on-surface-variant"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-primary transition-colors"
          >
            Trang chủ
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="hover:text-primary transition-colors"
          >
            Danh mục Xuất khẩu
          </button>
          <span>/</span>
          <span className="text-on-surface">{product.englishName}</span>
        </nav>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {EXPORT_PRODUCTS.map((item) => {
            const isCurrent = item.id === product.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProduct(item.id)}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                  isCurrent
                    ? 'bg-on-surface text-surface'
                    : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Top B2B Product Overview (NO retail Add-to-Cart) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Arch Image Gallery */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4">
            <div className="overflow-hidden rounded-t-arch rounded-b-md aspect-[3/4] bg-surface-container-low">
              <SafeImage
                src={activeImage.src}
                fallbackSrc={fallbackImg}
                alt={activeImage.alt}
              />
            </div>
            <p className="font-body text-body-sm text-on-surface-variant mt-3 text-center">
              {activeImage.caption}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {product.gallery.map((img, idx) => {
              const isSelected = idx === activeImageIndex;
              return (
                <button
                  key={img.caption}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`overflow-hidden rounded-md aspect-[4/3] bg-surface-container transition-all ${
                    isSelected
                      ? 'border-2 border-primary'
                      : 'border border-outline-variant opacity-80 hover:opacity-100'
                  }`}
                >
                  <SafeImage
                    src={img.src}
                    fallbackSrc={
                      idx === 2 ? STITCH_IMAGES.factoryProcessingLine : fallbackImg
                    }
                    alt={img.alt}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* B2B Trade Summary & Key Metrics */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md">
              {product.certifications[0]}
            </span>
            <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md tabular-nums">
              HS Code: {product.hsCode}
            </span>
            <span className="px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant text-on-surface font-label text-label-md">
              Xuất xứ: {product.origin}
            </span>
          </div>

          <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
            {product.englishName}
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            {product.description}
          </p>

          {/* B2B Key Trade Specs Grid (MOQ, Lead Time, Port, Grade) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                MOQ Tối thiểu
              </span>
              <span className="font-title text-title-lg text-primary tabular-nums">
                {product.moq}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                1x20ft FCL: {product.fcl20Load}
              </span>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Tinh dầu (Oil)
              </span>
              <span className="font-title text-title-lg text-primary tabular-nums">
                {product.oilRange}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">ISO 6571</span>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Độ ẩm (Moisture)
              </span>
              <span className="font-title text-title-lg text-secondary tabular-nums">
                {product.moistureLimit}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">Chống nấm mốc</span>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Giao hàng
              </span>
              <span className="font-title text-title-lg text-on-surface tabular-nums">
                {product.leadTime}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                {product.port}
              </span>
            </div>
          </div>

          {/* Visual Oil & Moisture Bars */}
          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md text-on-surface">
                  Hàm lượng Tinh dầu (Volatile Oil)
                </span>
                <span className="font-title text-title-md text-primary tabular-nums">
                  {product.oilTested}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-surface-container-lowest overflow-hidden border border-outline-variant">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: `${product.oilBarPercent}%` }}
                />
              </div>
              <span className="font-body text-body-sm text-on-surface-variant">
                {product.oilCompareNote}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md text-on-surface">
                  Độ ẩm kiểm nghiệm (Moisture)
                </span>
                <span className="font-title text-title-md text-secondary tabular-nums">
                  {product.moistureTested}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-surface-container-lowest overflow-hidden border border-outline-variant">
                <div
                  className="h-full bg-secondary rounded-full"
                  style={{ width: `${product.moistureBarPercent}%` }}
                />
              </div>
              <span className="font-body text-body-sm text-on-surface-variant">
                {product.moistureNote}
              </span>
            </div>
          </div>

          {/* Primary B2B CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => scrollToRfq(false)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                request_quote
              </span>
              <span>Yêu cầu Báo giá (FOB / CIF)</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToRfq(true)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-lg hover:bg-surface-container-low transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                science
              </span>
              <span>Đặt Mẫu thử (Sample 500g)</span>
            </button>
            <button
              type="button"
              onClick={() => setCoaOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-DEFAULT text-primary font-label text-label-lg hover:underline"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                description
              </span>
              <span>Xem CoA mẫu ({product.coaReport.lotCode})</span>
            </button>
          </div>
        </div>
      </section>

      {/* Technical Specifications & Packaging Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <h2 className="font-headline text-headline-lg text-on-surface">
            Bảng Thông số Kỹ thuật (Technical Specifications)
          </h2>
          <div className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[480px]">
              <thead className="bg-surface-container-low border-b border-outline-variant">
                <tr>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-label text-label-md text-on-surface uppercase tracking-wider"
                  >
                    Chỉ tiêu
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-label text-label-md text-on-surface uppercase tracking-wider"
                  >
                    Thông số cam kết
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-label text-label-md text-on-surface uppercase tracking-wider"
                  >
                    Tiêu chuẩn
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {product.techSpecs.map((spec) => (
                  <tr key={spec.criterion}>
                    <td className="px-5 py-3.5 font-body text-body-md text-on-surface font-medium">
                      {spec.criterion}
                    </td>
                    <td
                      className={`px-5 py-3.5 font-body text-body-md tabular-nums ${
                        spec.highlight === 'secondary'
                          ? 'text-secondary font-semibold'
                          : spec.highlight === 'primary'
                          ? 'text-primary font-semibold'
                          : 'text-on-surface'
                      }`}
                    >
                      {spec.commitment}
                    </td>
                    <td className="px-5 py-3.5 font-body text-body-md text-on-surface-variant">
                      {spec.standard}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Packaging & Container Loadability */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h2 className="font-headline text-headline-lg text-on-surface">
            Quy cách Đóng gói &amp; Container
          </h2>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-5">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary mt-0.5" aria-hidden="true">
                package_2
              </span>
              <div>
                <h3 className="font-title text-title-md text-on-surface">
                  {product.packagingDetails.cartonTitle}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {product.packagingDetails.cartonDesc}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary mt-0.5" aria-hidden="true">
                shopping_bag
              </span>
              <div>
                <h3 className="font-title text-title-md text-on-surface">
                  {product.packagingDetails.bagTitle}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {product.packagingDetails.bagDesc}
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-outline-variant grid grid-cols-2 gap-4">
              <div className="bg-surface-container-low rounded-md p-3.5">
                <span className="font-label text-label-sm text-on-surface-variant block">
                  Container 20ft FCL
                </span>
                <span className="font-title text-title-md text-on-surface tabular-nums">
                  {product.fcl20Load}
                </span>
              </div>
              <div className="bg-surface-container-low rounded-md p-3.5">
                <span className="font-label text-label-sm text-on-surface-variant block">
                  Container 40ft HC
                </span>
                <span className="font-title text-title-md text-on-surface tabular-nums">
                  {product.hc40Load}
                </span>
              </div>
            </div>
            <div className="pt-2 flex flex-col gap-1.5 font-body text-body-sm text-on-surface-variant">
              <span>
                • Chứng từ xuất khẩu: Invoice, Packing List, B/L, C/O Form E/D/EUR.1, Phytosanitary, CoA.
              </span>
              <span>• Thanh toán: T/T 30/70 hoặc Irrevocable L/C at sight.</span>
            </div>
          </div>
        </div>
      </section>

      {/* B2B Request for Quotation (RFQ) Form */}
      <section
        id="rfq-form"
        className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sm:p-8 lg:p-10 scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <span className="font-label text-label-md text-primary uppercase tracking-wider">
              Báo giá Trực tiếp Nhà máy
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              Gửi Yêu cầu Báo giá (RFQ)
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Điền thông tin cảng đích và sản lượng dự kiến cho mặt hàng{' '}
              <strong className="text-on-surface">{product.name}</strong>. Chuyên viên Xuất khẩu sẽ gửi bảng báo giá FOB/CIF kèm bộ CoA mẫu trong vòng 24 giờ.
            </p>
            <div className="bg-surface-container-low rounded-lg p-4 flex flex-col gap-2 mt-2">
              <span className="font-label text-label-md text-secondary">
                Hỗ trợ Mẫu thử Quốc tế
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Gửi mẫu 500g qua DHL/FedEx trong 3–5 ngày cho đối tác có nhu cầu kiểm nghiệm độc lập.
              </span>
            </div>
          </div>

          <div className="lg:col-span-8">
            <RfqForm
              variant="pdp"
              selectedProductId={product.id}
              initialSampleChecked={sampleRequested}
              onSubmitRfq={onSubmitRfq}
            />
          </div>
        </div>
      </section>

      <CoaModal
        isOpen={coaOpen}
        onClose={() => setCoaOpen(false)}
        product={product}
        onRequestSample={() => scrollToRfq(true)}
      />
    </div>
  );
}
