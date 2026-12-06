import { useState } from 'react';
import { STITCH_IMAGES } from '../data/products';
import { HARVEST_CALENDAR, SOURCING_REGIONS } from '../data/sourcing';
import { PageRoute } from '../types';
import { SafeImage } from '../components/SafeImage';

interface SourcingPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectProduct: (productId: string) => void;
}

export function SourcingPage({ onNavigate, onSelectProduct }: SourcingPageProps) {
  const [selectedRegionId, setSelectedRegionId] = useState<string>(SOURCING_REGIONS[0].id);

  const activeRegion =
    SOURCING_REGIONS.find((r) => r.id === selectedRegionId) ?? SOURCING_REGIONS[0];

  const handleOpenProduct = (productId: string) => {
    onSelectProduct(productId);
    onNavigate('product-detail');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-gutter-xl py-12 lg:py-16 flex flex-col gap-10">
      <div className="flex flex-col gap-4 max-w-3xl">
        <span className="font-label text-label-md text-secondary uppercase tracking-wider">
          Truy xuất Nguồn gốc &amp; Cộng đồng Nông dân
        </span>
        <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
          3.400 Hecta Rừng Gia vị Hữu cơ &amp; 1.800 Hộ Nông dân Liên kết
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant text-pretty">
          Chúng tôi ký hợp đồng bao tiêu trực tiếp với các hợp tác xã đồng bào Dao, Tày tại Yên Bái và Gia Rai tại Tây Nguyên — loại bỏ hoàn toàn thương lái trung gian và đảm bảo không sử dụng thuốc diệt cỏ Glyphosate.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-outline-variant aspect-[16/9] bg-surface-container">
        <SafeImage
          src={STITCH_IMAGES.sourcingYenBaiHills}
          alt="Đồi quế hữu cơ xanh mướt tại Văn Yên, Yên Bái lúc bình minh"
        />
      </div>

      {/* 3 Sourcing Regions Detail */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SOURCING_REGIONS.map((region) => {
          const isSelected = region.id === selectedRegionId;
          return (
            <article
              key={region.id}
              onClick={() => setSelectedRegionId(region.id)}
              className={`group bg-surface-container-lowest border rounded-lg p-6 flex flex-col gap-4 cursor-pointer transition-colors duration-state-change ${
                isSelected
                  ? 'border-primary ring-1 ring-primary'
                  : 'border-outline-variant hover:border-outline'
              }`}
            >
              <div className="overflow-hidden rounded-md aspect-[4/3] bg-surface-container">
                <SafeImage
                  src={region.archImage}
                  alt={region.archAlt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <span className="font-label text-label-md text-primary">{region.tag}</span>
                <h2 className="font-headline text-headline-md text-on-surface">{region.title}</h2>
                <p className="font-body text-body-md text-on-surface-variant flex-1">
                  {region.description}
                </p>
              </div>
              <span className="font-label text-label-md text-secondary pt-2 border-t border-outline-variant tabular-nums">
                {region.areaLabel}
              </span>
            </article>
          );
        })}
      </div>

      {/* Interactive Cooperative & Traceability Panel for Selected Region */}
      <div className="bg-surface-container-low border border-outline-variant rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
            Hồ sơ Truy xuất Vùng trồng: {activeRegion.province}
          </span>
          <h3 className="font-headline text-headline-md text-on-surface">
            {activeRegion.cooperative}
          </h3>
          <div className="flex flex-wrap gap-x-6 gap-y-2 font-body text-body-sm text-on-surface-variant pt-1">
            <span>• Quy mô: {activeRegion.households}</span>
            <span>• Độ cao địa hình: {activeRegion.altitude}</span>
            <span>• Mùa vụ: {activeRegion.harvestSeason}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => handleOpenProduct(activeRegion.productId)}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
        >
          <span>Xem sản phẩm vùng {activeRegion.province}</span>
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>

      {/* Harvest Calendar Table */}
      <div className="flex flex-col gap-4 pt-4">
        <h2 className="font-headline text-headline-lg text-on-surface">
          Lịch Thu hoạch &amp; Nguồn cung Ổn định Quanh năm
        </h2>
        <div className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead className="bg-surface-container-low border-b border-outline-variant">
              <tr>
                <th scope="col" className="px-5 py-3.5 font-label text-label-md text-on-surface uppercase">
                  Nông sản
                </th>
                <th scope="col" className="px-5 py-3.5 font-label text-label-md text-on-surface uppercase">
                  Vụ thu hoạch chính
                </th>
                <th scope="col" className="px-5 py-3.5 font-label text-label-md text-on-surface uppercase">
                  Tồn kho dự trữ lạnh
                </th>
                <th scope="col" className="px-5 py-3.5 font-label text-label-md text-on-surface uppercase">
                  Khả năng giao hàng
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {HARVEST_CALENDAR.map((row) => (
                <tr
                  key={row.crop}
                  onClick={() => handleOpenProduct(row.productId)}
                  className="hover:bg-surface-container-low transition-colors duration-state-change cursor-pointer"
                >
                  <td className="px-5 py-4 font-title text-title-md text-on-surface">
                    {row.crop}
                  </td>
                  <td className="px-5 py-4 font-body text-body-md text-on-surface-variant">
                    {row.mainSeason}
                  </td>
                  <td className="px-5 py-4 font-body text-body-md text-on-surface tabular-nums">
                    {row.coldStorageStock}
                  </td>
                  <td className="px-5 py-4 font-label text-label-md text-secondary">
                    {row.deliveryCapability}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
