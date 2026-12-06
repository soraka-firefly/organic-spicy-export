import { EXPORT_PRODUCTS, STITCH_IMAGES } from '../data/products';
import { SOURCING_REGIONS } from '../data/sourcing';
import { PageRoute } from '../types';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectProduct: (productId: string, requestSample?: boolean) => void;
}

const HOME_SPEC_ROWS = [
  {
    productId: 'cigar-cassia',
    name: 'Quế Ống Điếu (Cinnamon Stick)',
    hsCode: '0906.11.00',
    oil: '≥ 4.0%',
    moisture: '≤ 13.5%',
    moq: '5 MT',
  },
  {
    productId: 'split-cassia',
    name: 'Quế Chẻ / Vụn (Split / Broken)',
    hsCode: '0906.19.00',
    oil: '≥ 3.5%',
    moisture: '≤ 13.5%',
    moq: '10 MT',
  },
  {
    productId: 'black-pepper-550',
    name: 'Hồ tiêu Đen 550g/L (Steam)',
    hsCode: '0904.11.20',
    oil: '≥ 2.2%',
    moisture: '≤ 12.5%',
    moq: '15 MT',
  },
  {
    productId: 'white-pepper-630',
    name: 'Hồ tiêu Trắng (White Pepper)',
    hsCode: '0904.11.10',
    oil: '≥ 2.0%',
    moisture: '≤ 12.0%',
    moq: '10 MT',
  },
  {
    productId: 'star-anise',
    name: 'Hoa Hồi 8 cánh (Star Anise)',
    hsCode: '0909.61.00',
    oil: '≥ 8.0%',
    moisture: '≤ 13.0%',
    moq: '5 MT',
  },
];

export function HomePage({ onNavigate, onSelectProduct }: HomePageProps) {
  const openProduct = (productId: string) => {
    onSelectProduct(productId, false);
    onNavigate('product-detail');
  };

  return (
    <div>
      {/* Hero Storytelling Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-gutter-xl py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-secondary-container text-on-secondary-container">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                verified
              </span>
              <span className="font-label text-label-md">
                USDA Organic • EU Organic • ISO 22000:2018
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Từ đại ngàn Yên Bái đến chuỗi cung ứng toàn cầu
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Mộc Quế Việt trực tiếp liên kết 1.800+ hộ nông dân canh tác hữu cơ tại Yên Bái, Lạng Sơn và Gia Lai — cung ứng quế thanh, hồ tiêu và hồi đạt chuẩn tinh dầu cao, truy xuất nguồn gốc minh bạch cho nhà nhập khẩu B2B tại 28 quốc gia.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => openProduct(EXPORT_PRODUCTS[0].id)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg transition-opacity duration-state-change hover:opacity-90"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  inventory_2
                </span>
                <span>Xem Danh mục &amp; Thông số B2B</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('factory')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-lg transition-colors duration-state-change hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  factory
                </span>
                <span>Hồ sơ Năng lực Nhà máy</span>
              </button>
            </div>

            {/* Key Export Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-outline-variant mt-2">
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-md sm:text-headline-lg text-primary tabular-nums">
                  12.000+
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Tấn công suất xuất khẩu / năm
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-md sm:text-headline-lg text-secondary tabular-nums">
                  ≥ 4.2%
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Hàm lượng tinh dầu Quế Yên Bái
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-md sm:text-headline-lg text-on-surface tabular-nums">
                  28
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Thị trường EU, Mỹ, Nhật, UAE
                </span>
              </div>
            </div>
          </div>

          {/* Arch-shaped Hero Image */}
          <div className="lg:col-span-5">
            <div className="group relative bg-surface-container-low p-4 rounded-t-arch rounded-b-lg border border-outline-variant">
              <div className="overflow-hidden rounded-t-arch rounded-b-md aspect-[3/4] bg-surface-container">
                <SafeImage
                  src={STITCH_IMAGES.heroCinnamonHarvest}
                  alt="Phơi quế hữu cơ trên nong tre tại vùng núi Văn Yên, Yên Bái"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 px-2 pb-2 flex items-center justify-between gap-4">
                <div>
                  <span className="font-label text-label-md text-primary block">
                    VỤ THU HOẠCH XUÂN – THU
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Văn Yên, Yên Bái • Độ cao 750m
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-sm text-on-surface tabular-nums shrink-0">
                  21°53&apos;N
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vertical Storytelling: Vùng nguyên liệu (3 Arch Cards) */}
      <section className="bg-surface-container-low border-y border-outline-variant py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                Hành trình Vùng nguyên liệu
              </span>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                Ba vùng thổ nhưỡng tạo nên hương vị nguyên bản
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('sourcing')}
              className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline self-start md:self-auto"
            >
              <span>Xem bản đồ vùng trồng &amp; Truy xuất</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {SOURCING_REGIONS.map((region) => (
              <article
                key={region.id}
                onClick={() => openProduct(region.productId)}
                className="group bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-5 h-full cursor-pointer transition-transform duration-state-change hover:-translate-y-0.5"
              >
                <div className="overflow-hidden rounded-t-arch rounded-b-md aspect-[3/4] bg-surface-container">
                  <SafeImage
                    src={region.archImage}
                    alt={region.archAlt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-col gap-2 flex-1">
                  <span className="font-label text-label-md text-primary tabular-nums">
                    {region.hsCode}
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {region.id === 'yen-bai'
                      ? 'Quế Rừng Văn Yên'
                      : region.id === 'gia-lai'
                      ? 'Hồ tiêu Đen Chư Sê'
                      : 'Hoa Hồi Văn Quan'}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {region.id === 'yen-bai'
                      ? 'Cây quế 12–15 năm tuổi cho lớp vỏ dày, vị ngọt cay nồng và hàm lượng tinh dầu Cinnamaldehyde vượt trội trên 4.0%.'
                      : region.id === 'gia-lai'
                      ? 'Trồng trên đất đỏ bazan Tây Nguyên, hạt chắc đạt tỷ trọng 550–600 g/L, tiệt trùng hơi nước giữ trọn hương Piperine.'
                      : 'Hồi 8 cánh đều màu cánh gián, phơi sấy tự nhiên giữ nguyên hàm lượng Anethole và tinh dầu thơm nồng đặc trưng.'}
                  </p>
                </div>
                <div className="pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
                  <span className="font-label text-label-md text-secondary">
                    {region.badgeFooter}
                  </span>
                  <button
                    type="button"
                    onClick={() => openProduct(region.productId)}
                    className="font-label text-label-lg text-primary hover:underline whitespace-nowrap"
                  >
                    Thông số B2B →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Essential Oil & Moisture Specs Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-gutter-xl py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-label text-label-md text-primary uppercase tracking-wider">
              Kiểm soát Chất lượng Phòng Lab
            </span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
              Bảng chỉ số Tinh dầu &amp; Độ ẩm trực quan
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Mỗi lô hàng trước khi đóng container đều được kiểm nghiệm tại phòng Lab nội bộ và cấp Chứng thư Phân tích (CoA) độc lập bởi SGS / Eurofins.
            </p>

            {/* Visual Bar Indicators */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-5 mt-2">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-lg text-on-surface">
                    Tinh dầu Quế (Volatile Oil)
                  </span>
                  <span className="font-title text-title-md text-primary tabular-nums">
                    4.2% (Chuẩn ≥ 3.5%)
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: '84%' }} />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-lg text-on-surface">
                    Tinh dầu Hoa Hồi (Anethole)
                  </span>
                  <span className="font-title text-title-md text-primary tabular-nums">
                    8.5% (Chuẩn ≥ 7.0%)
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: '90%' }} />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-lg text-on-surface">
                    Độ ẩm an toàn (Moisture Max)
                  </span>
                  <span className="font-title text-title-md text-secondary tabular-nums">
                    12.5% (Giới hạn ≤ 13.5%)
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                  <div className="h-full bg-secondary rounded-full" style={{ width: '62%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead className="bg-surface-container-low border-b border-outline-variant">
                  <tr>
                    <th scope="col" className="px-5 py-4">
                      <span className="font-label text-label-md text-on-surface uppercase tracking-wider">
                        Mặt hàng xuất khẩu
                      </span>
                    </th>
                    <th scope="col" className="px-5 py-4">
                      <span className="font-label text-label-md text-on-surface uppercase tracking-wider">
                        HS Code
                      </span>
                    </th>
                    <th scope="col" className="px-5 py-4">
                      <span className="font-label text-label-md text-on-surface uppercase tracking-wider">
                        Tinh dầu
                      </span>
                    </th>
                    <th scope="col" className="px-5 py-4">
                      <span className="font-label text-label-md text-on-surface uppercase tracking-wider">
                        Độ ẩm
                      </span>
                    </th>
                    <th scope="col" className="px-5 py-4">
                      <span className="font-label text-label-md text-on-surface uppercase tracking-wider">
                        MOQ
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {HOME_SPEC_ROWS.map((row) => (
                    <tr
                      key={row.productId}
                      onClick={() => openProduct(row.productId)}
                      className="hover:bg-surface-container-low transition-colors duration-state-change cursor-pointer"
                    >
                      <td className="px-5 py-4 font-title text-title-md text-on-surface">
                        <span className="hover:text-primary transition-colors">{row.name}</span>
                      </td>
                      <td className="px-5 py-4 font-body text-body-md text-on-surface-variant tabular-nums">
                        {row.hsCode}
                      </td>
                      <td className="px-5 py-4 font-title text-title-md text-primary tabular-nums">
                        {row.oil}
                      </td>
                      <td className="px-5 py-4 font-title text-title-md text-secondary tabular-nums">
                        {row.moisture}
                      </td>
                      <td className="px-5 py-4 font-body text-body-md text-on-surface tabular-nums">
                        {row.moq}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant mt-3">
              Nhấp vào từng dòng mặt hàng để xem chi tiết thông số B2B, đóng gói container và báo giá FOB/CIF.
            </p>
          </div>
        </div>
      </section>

      {/* Panoramic Highland Forest Visual Interlude */}
      <section className="max-w-7xl mx-auto px-4 sm:px-gutter-xl pb-16">
        <div className="group relative overflow-hidden rounded-xl border border-outline-variant aspect-[16/9] sm:aspect-[21/9] bg-surface-container">
          <SafeImage
            src={STITCH_IMAGES.sourcingYenBaiHills}
            alt="Rừng quế hữu cơ Văn Yên, Yên Bái trong nắng sớm"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-on-surface/35 to-transparent flex items-end p-6 sm:p-10">
            <div className="max-w-2xl flex flex-col gap-2 text-surface">
              <span className="font-label text-label-md text-secondary-container uppercase tracking-wider">
                3.400 Hecta Rừng Gia vị Hữu cơ Liên kết
              </span>
              <h2 className="font-headline text-headline-md sm:text-headline-lg text-surface text-balance">
                Canh tác bền vững cùng 1.800+ hộ nông dân vùng cao
              </h2>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('sourcing')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container-low transition-colors"
                >
                  <span>Khám phá Vùng nguyên liệu</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Factory Capabilities Teaser Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-gutter-xl pb-16">
        <div className="group bg-surface-container-lowest border border-outline-variant rounded-xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              Năng lực Sản xuất &amp; An toàn Thực phẩm
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              Nhà máy tiệt trùng hơi nước &amp; Tách màu Laser khép kín
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Đáp ứng đầy đủ kiểm định vi sinh (Salmonella, E.Coli âm tính), không chiếu xạ, sẵn sàng cho các đơn hàng OEM và Container FCL đi cảng Hải Phòng &amp; Cát Lái.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('factory')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
              >
                <span>Xem Hồ sơ Nhà máy</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectProduct(EXPORT_PRODUCTS[0].id, true);
                  onNavigate('rfq');
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-lg hover:bg-surface-container-low transition-colors duration-state-change"
              >
                <span>Đặt mẫu thử (Sample 500g)</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg aspect-[16/9] border border-outline-variant bg-surface-container">
              <SafeImage
                src={STITCH_IMAGES.factoryProcessingLine}
                alt="Dây chuyền chế biến gia vị xuất khẩu chuẩn ISO 22000"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
