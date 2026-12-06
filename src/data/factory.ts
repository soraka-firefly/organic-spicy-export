export interface ProcessingStep {
  stepNumber: number;
  title: string;
  description: string;
  controlPoint: string;
  equipment: string;
}

export interface CertificationDetail {
  id: string;
  title: string;
  icon: string;
  accent: 'primary' | 'secondary';
  summary: string;
  certNumber: string;
  issuer: string;
  validUntil: string;
  scope: string;
}

export const FACTORY_SCALE_METRICS = [
  {
    value: '30.000 m²',
    title: 'Tổng diện tích 2 Nhà máy',
    subtitle: 'KCN Nam Yên Bái & Chư Sê, Gia Lai',
    colorClass: 'text-primary',
  },
  {
    value: '12.000 MT',
    title: 'Công suất chế biến / năm',
    subtitle: 'Đáp ứng hợp đồng dài hạn 12 tháng',
    colorClass: 'text-primary',
  },
  {
    value: '100%',
    title: 'Tiệt trùng hơi nước (Steam)',
    subtitle: 'Không chiếu xạ, an toàn vi sinh EU',
    colorClass: 'text-secondary',
  },
  {
    value: '45+ Cont/tháng',
    title: 'Năng lực xuất khẩu FCL',
    subtitle: 'Cảng Hải Phòng & Cát Lái',
    colorClass: 'text-on-surface',
  },
];

export const PROCESSING_STEPS: ProcessingStep[] = [
  {
    stepNumber: 1,
    title: 'Bước 1 • Tiếp nhận & Phân loại',
    description: 'Kiểm tra độ ẩm đầu vào, mã hóa lô hàng theo từng hợp tác xã trồng quế/tiêu.',
    controlPoint: 'Độ ẩm nguyên liệu thô & truy xuất mã hộ liên kết (Lot ID)',
    equipment: 'Cân sàn điện tử & Máy đo ẩm hồng ngoại nhanh',
  },
  {
    stepNumber: 2,
    title: 'Bước 2 • Rửa sạch & Sấy nhiệt kín',
    description: 'Sấy tuần hoàn ở 45–50°C giúp giữ nguyên hàm lượng tinh dầu và màu sắc tự nhiên.',
    controlPoint: 'Nhiệt độ sấy ≤ 50°C bảo toàn ≥ 95% tinh dầu bay hơi',
    equipment: 'Buồng sấy đối lưu tuần hoàn khí nóng khép kín',
  },
  {
    stepNumber: 3,
    title: 'Bước 3 • Tách màu Laser & Sàng rung',
    description: 'Loại bỏ hoàn toàn tạp chất, hạt lép và mảnh vỡ dưới 0.5%.',
    controlPoint: 'Tạp chất sau phân loại ≤ 0.5% theo tiêu chuẩn ISO 927 / ASTA',
    equipment: 'Máy tách màu quang học AI & Sàng phân cỡ đa tầng',
  },
  {
    stepNumber: 4,
    title: 'Bước 4 • Tiệt trùng Hơi nước (Steam)',
    description: 'Diệt khuẩn 99.9% (Salmonella, E.Coli âm tính) mà không làm biến đổi hương vị.',
    controlPoint: 'Salmonella âm tính / 25g, không dùng khí EtO hoặc chiếu xạ',
    equipment: 'Buồng tiệt trùng hơi nước bão hòa liên tục công suất 2 tấn/giờ',
  },
  {
    stepNumber: 5,
    title: 'Bước 5 • Dò kim loại & Đóng gói',
    description: 'Kiểm tra qua máy dò kim loại Fe/Non-Fe/SUS trước khi niêm phong bao Kraft/Carton.',
    controlPoint: 'CCP dò kim loại 100% bao/thùng trước khi đóng pallet',
    equipment: 'Máy dò kim loại băng tải đa tần số & Máy đóng bao chân không',
  },
  {
    stepNumber: 6,
    title: 'Bước 6 • Cấp CoA & Xuất cảng',
    description: 'Lưu mẫu đối chứng 24 tháng, cấp CoA độc lập SGS/Eurofins theo yêu cầu Buyer.',
    controlPoint: 'Bộ chứng từ B/L, C/O, Phytosanitary & CoA hoàn tất trước ETD',
    equipment: 'Kho lạnh kiểm soát ẩm 55% RH & Phòng lưu mẫu đối chứng',
  },
];

export const CERTIFICATIONS: CertificationDetail[] = [
  {
    id: 'iso-haccp',
    title: 'ISO 22000:2018 & HACCP',
    icon: 'verified_user',
    accent: 'primary',
    summary: 'Hệ thống quản lý an toàn thực phẩm được tái đánh giá định kỳ hàng năm bởi tổ chức quốc tế.',
    certNumber: 'VN-22K-88412',
    issuer: 'SGS United Kingdom Ltd.',
    validUntil: '12/2027',
    scope: 'Sơ chế, tiệt trùng hơi nước, nghiền và đóng gói gia vị khô xuất khẩu.',
  },
  {
    id: 'usda-eu-organic',
    title: 'USDA & EU Organic',
    icon: 'eco',
    accent: 'secondary',
    summary: 'Chứng nhận vùng nguyên liệu và dây chuyền chế biến hữu cơ tách biệt hoàn toàn với hàng thông thường.',
    certNumber: 'CU-849201-ORG',
    issuer: 'Control Union Certifications',
    validUntil: '09/2027',
    scope: '3.400 ha vùng trồng quế Yên Bái, hồ tiêu Gia Lai, hoa hồi Lạng Sơn & 2 nhà máy chế biến.',
  },
  {
    id: 'fda-halal-kosher',
    title: 'FDA, Halal & Kosher',
    icon: 'public',
    accent: 'primary',
    summary: 'Đăng ký cơ sở thực phẩm FDA Hoa Kỳ và chứng nhận Halal/Kosher cho thị trường Trung Đông & Bắc Mỹ.',
    certNumber: 'FDA-19402847510',
    issuer: 'US FDA / Jakim Halal / OU Kosher',
    validUntil: '2027–2028',
    scope: 'Xuất khẩu chính ngạch sang Mỹ, Canada, UAE, Ả Rập Xê Út và Israel.',
  },
];
