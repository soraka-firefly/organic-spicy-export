import { useState } from 'react';
import { STITCH_IMAGES } from '../data/products';
import { RfqSubmission } from '../types';
import { RfqForm } from '../components/RfqForm';
import { SafeImage } from '../components/SafeImage';

interface ContactRfqPageProps {
  selectedProductId?: string;
  initialSampleChecked?: boolean;
  submittedRfqs: RfqSubmission[];
  onSubmitRfq: (submission: RfqSubmission) => void;
}

export function ContactRfqPage({
  selectedProductId,
  initialSampleChecked,
  submittedRfqs,
  onSubmitRfq,
}: ContactRfqPageProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = (field: 'email' | 'phone', value: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-gutter-xl py-12 lg:py-16 flex flex-col gap-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Export Desk Info */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <span className="font-label text-label-md text-primary uppercase tracking-wider">
            Cổng Giao dịch B2B &amp; Xuất khẩu
          </span>
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
            Kết nối Trực tiếp Phòng Xuất khẩu Mộc Quế Việt
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Chúng tôi làm việc trực tiếp với nhà nhập khẩu, nhà máy chế biến thực phẩm và chuỗi phân phối quốc tế. Hỗ trợ báo giá FOB/CIF, gửi mẫu kiểm nghiệm và đặt lịch tham quan nhà máy.
          </p>

          <div className="overflow-hidden rounded-lg border border-outline-variant aspect-[16/9] bg-surface-container">
            <SafeImage
              src={STITCH_IMAGES.factoryProcessingLine}
              alt="Nhà máy chế biến gia vị hữu cơ xuất khẩu Mộc Quế Việt"
            />
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary mt-0.5" aria-hidden="true">
                  mail
                </span>
                <div>
                  <span className="font-label text-label-md text-on-surface block">
                    Phòng Kinh doanh Xuất khẩu (Export Desk)
                  </span>
                  <a
                    href="mailto:export@mocqueviet.vn"
                    className="font-body text-body-md text-on-surface-variant hover:text-primary"
                  >
                    export@mocqueviet.vn
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('email', 'export@mocqueviet.vn')}
                className="font-label text-label-sm text-primary hover:underline shrink-0"
              >
                {copiedField === 'email' ? 'Đã chép' : 'Sao chép'}
              </button>
            </div>

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary mt-0.5" aria-hidden="true">
                  call
                </span>
                <div>
                  <span className="font-label text-label-md text-on-surface block">
                    Hotline / WhatsApp / WeChat B2B
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant tabular-nums">
                    +84 24 3918 4500 • +84 912 884 210
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('phone', '+84 912 884 210')}
                className="font-label text-label-sm text-primary hover:underline shrink-0"
              >
                {copiedField === 'phone' ? 'Đã chép' : 'Sao chép'}
              </button>
            </div>

            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary mt-0.5" aria-hidden="true">
                location_on
              </span>
              <div>
                <span className="font-label text-label-md text-on-surface block">
                  Trụ sở &amp; Nhà máy
                </span>
                <span className="font-body text-body-sm text-on-surface-variant block">
                  VP Hà Nội: Tầng 8, Tòa nhà Nam Á, Cầu Giấy, Hà Nội
                </span>
                <span className="font-body text-body-sm text-on-surface-variant block">
                  Nhà máy 1: KCN Nam Yên Bái • Nhà máy 2: Chư Sê, Gia Lai
                </span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-5 flex flex-col gap-2">
            <span className="font-label text-label-md text-secondary">
              Điều khoản Thương mại Tiêu chuẩn
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              • Incoterms: FOB Hải Phòng / Cát Lái, CIF, CFR
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              • Thanh toán: T/T (30% cọc, 70% theo bản sao B/L) hoặc L/C at sight
            </span>
          </div>
        </div>

        {/* Right Complete RFQ Form */}
        <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sm:p-8">
          <h2 className="font-headline text-headline-lg text-on-surface mb-2">
            Phiếu Yêu cầu Báo giá &amp; Mẫu thử (RFQ)
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant mb-6">
            Phản hồi báo giá chính thức bằng tiếng Việt hoặc tiếng Anh trong vòng 24 giờ.
          </p>

          <RfqForm
            variant="full"
            selectedProductId={selectedProductId}
            initialSampleChecked={initialSampleChecked}
            onSubmitRfq={onSubmitRfq}
          />
        </div>
      </div>

      {/* Session RFQ History (if any submitted) */}
      {submittedRfqs.length > 0 && (
        <div className="flex flex-col gap-4 border-t border-outline-variant pt-10">
          <h2 className="font-headline text-headline-md text-on-surface">
            Yêu cầu Báo giá đã gửi trong phiên làm việc ({submittedRfqs.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {submittedRfqs.map((item) => (
              <div
                key={item.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-md text-primary tabular-nums">
                    {item.id}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {item.submittedAt}
                  </span>
                </div>
                <span className="font-title text-title-md text-on-surface">
                  {item.productName}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {item.companyName} • Cảng đích: {item.destinationPort} • {item.volume}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
