import { STITCH_IMAGES } from './products';

export interface SourcingRegion {
  id: string;
  tag: string;
  title: string;
  province: string;
  hsCode: string;
  description: string;
  areaLabel: string;
  households: string;
  altitude: string;
  harvestSeason: string;
  cooperative: string;
  productId: string;
  archImage: string;
  archAlt: string;
  badgeFooter: string;
}

export interface HarvestScheduleRow {
  crop: string;
  mainSeason: string;
  coldStorageStock: string;
  deliveryCapability: string;
  productId: string;
}

export const SOURCING_REGIONS: SourcingRegion[] = [
  {
    id: 'yen-bai',
    tag: 'Vùng 1 • Yên Bái (Văn Yên)',
    title: 'Thủ phủ Quế Rừng',
    province: 'Yên Bái',
    hsCode: 'HS 0906.11.00 • YÊN BÁI',
    description:
      'Độ cao 600–900m, khí hậu ẩm mát quanh năm tạo nên vỏ quế dày và hàm lượng tinh dầu cao nhất Việt Nam.',
    areaLabel: 'Diện tích liên kết: 2.100 ha',
    households: '1.200+ Hộ liên kết',
    altitude: '600m – 900m (21°53\'N)',
    harvestSeason: 'Vụ Xuân (Tháng 3–5) & Vụ Thu (Tháng 8–10)',
    cooperative: 'HTX Quế Hữu cơ Đại Sơn & Viễn Sơn (Văn Yên)',
    productId: 'cigar-cassia',
    archImage: STITCH_IMAGES.cinnamonSticks,
    archAlt: 'Quế ống điếu Yên Bái',
    badgeFooter: '1.200+ Hộ liên kết',
  },
  {
    id: 'gia-lai',
    tag: 'Vùng 2 • Gia Lai (Chư Sê)',
    title: 'Cao nguyên Hồ tiêu',
    province: 'Gia Lai',
    hsCode: 'HS 0904.11.20 • GIA LAI',
    description:
      'Đất đỏ bazan màu mỡ, canh tác theo mô hình trụ sống sinh thái (cây muồng, keo) giúp giảm xói mòn và sâu bệnh.',
    areaLabel: 'Diện tích liên kết: 850 ha',
    households: '420+ Hộ liên kết',
    altitude: '500m – 700m (Cao nguyên Pleiku)',
    harvestSeason: 'Tháng 2 – Tháng 4 hàng năm',
    cooperative: 'HTX Nông nghiệp Bền vững Nam Yang & Chư Sê',
    productId: 'black-pepper-550',
    archImage: STITCH_IMAGES.blackPepperHome,
    archAlt: 'Hồ tiêu đen hữu cơ trên đất đỏ bazan Chư Sê, Gia Lai',
    badgeFooter: 'Chuẩn ASTA & FAQ',
  },
  {
    id: 'lang-son',
    tag: 'Vùng 3 • Lạng Sơn (Văn Quan)',
    title: 'Rừng Hồi Bản địa',
    province: 'Lạng Sơn',
    hsCode: 'HS 0909.61.00 • LẠNG SƠN',
    description:
      'Rừng hồi cổ thụ trên 25 năm tuổi, thu hái thủ công hai vụ Xuân và Thu để giữ nguyên 8 cánh đều đẹp.',
    areaLabel: 'Diện tích liên kết: 450 ha',
    households: '210+ Hộ liên kết',
    altitude: '450m – 800m (Vùng núi đá vôi)',
    harvestSeason: 'Vụ Mùa Thu – Đông (Tháng 8 – Tháng 11)',
    cooperative: 'Tổ hợp tác Rừng Hồi Văn Quan – Bình Gia',
    productId: 'star-anise',
    archImage: STITCH_IMAGES.starAnise,
    archAlt: 'Hoa hồi Lạng Sơn sấy khô',
    badgeFooter: 'Vụ Thu – Đông',
  },
];

export const HARVEST_CALENDAR: HarvestScheduleRow[] = [
  {
    crop: 'Quế Cassia Yên Bái',
    mainSeason: 'Tháng 3–5 (Vụ Xuân) & Tháng 8–10 (Vụ Thu)',
    coldStorageStock: '800 MT sẵn sàng',
    deliveryCapability: 'Quanh năm (14–21 ngày)',
    productId: 'cigar-cassia',
  },
  {
    crop: 'Hồ tiêu Đen & Trắng',
    mainSeason: 'Tháng 2 – Tháng 4 hàng năm',
    coldStorageStock: '1.200 MT sẵn sàng',
    deliveryCapability: 'Quanh năm (10–15 ngày)',
    productId: 'black-pepper-550',
  },
  {
    crop: 'Hoa Hồi 8 cánh',
    mainSeason: 'Tháng 8 – Tháng 11 (Vụ Mùa)',
    coldStorageStock: '350 MT sẵn sàng',
    deliveryCapability: 'Quanh năm (14–21 ngày)',
    productId: 'star-anise',
  },
];
