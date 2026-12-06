import { useState } from 'react';
import {
  CERTIFICATIONS,
  FACTORY_SCALE_METRICS,
  PROCESSING_STEPS,
} from '../data/factory';
import { STITCH_IMAGES } from '../data/products';
import { PageRoute } from '../types';
import { SafeImage } from '../components/SafeImage';
import { CoaModal } from '../components/CoaModal';

interface FactoryPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function FactoryPage({ onNavigate }: FactoryPageProps) {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [coaModalOpen, setCoaModalOpen] = useState(false);

  const currentStepData =
    PROCESSING_STEPS.find((s) => s.stepNumber === activeStep) ?? PROCESSING_STEPS[0];

  return (
    <div>
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-gutter-xl py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              Hồ sơ Năng lực Nhà máy (Factory Profile)
            </span>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
              Quy mô 12.000 Tấn/Năm &amp; Kiểm soát An toàn Thực phẩm Toàn diện
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Hai tổ hợp nhà máy chế biến tại Yên Bái (18.000 m²) và Gia Lai (12.000 m²) được đầu tư dây chuyền tiệt trùng hơi nước, máy tách màu quang học và kho lạnh bảo quản độ ẩm tiêu chuẩn quốc tế.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('rfq')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  event_available
                </span>
                <span>Đặt lịch Audit Nhà máy</span>
              </button>
              <button
                type="button"
                onClick={() => setCoaModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-lg hover:bg-surface-container-low transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  description
                </span>
                <span>Xem Chứng nhận &amp; CoA</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-outline-variant aspect-[16/9] bg-surface-container">
              <SafeImage
                src={STITCH_IMAGES.factoryProcessingLine}
                alt="Dây chuyền tiệt trùng hơi nước và đóng gói tại nhà máy Mộc Quế Việt"
              />
            </div>
          </div>
        </div>

        {/* 4 Scale Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {FACTORY_SCALE_METRICS.map((metric) => (
            <div
              key={metric.title}
              className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-1"
            >
              <span className={`font-headline text-headline-md sm:text-headline-lg ${metric.colorClass} tabular-nums`}>
                {metric.value}
              </span>
              <span className="font-title text-title-md text-on-surface">{metric.title}</span>
              <span className="font-body text-body-sm text-on-surface-variant">
                {metric.subtitle}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Quality Control & Processing Flow */}
      <section className="bg-surface-container-low border-y border-outline-variant py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-t-arch rounded-b-lg p-4">
              <div className="overflow-hidden rounded-t-arch rounded-b-md aspect-[4/3] bg-surface-container">
                <SafeImage
                  src={STITCH_IMAGES.factoryQcLab}
                  fallbackSrc={STITCH_IMAGES.factoryProcessingLine}
                  alt="Phòng Lab kiểm nghiệm tinh dầu và vi sinh"
                />
              </div>
              <div className="pt-4 px-2 pb-1">
                <span className="font-label text-label-md text-secondary block">
                  PHÒNG LAB NỘI BỘ CHUẨN ISO/IEC 17025
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Kiểm tra tinh dầu, độ ẩm, tro tổng và tạp chất trước khi đóng kiện.
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-primary uppercase tracking-wider">
                Quy trình Chế biến 6 Bước Khép kín
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface">
                Từ vùng nguyên liệu đến Container xuất khẩu
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROCESSING_STEPS.map((step) => {
                const isSelected = activeStep === step.stepNumber;
                return (
                  <button
                    key={step.stepNumber}
                    type="button"
                    onClick={() => setActiveStep(step.stepNumber)}
                    className={`text-left rounded-lg p-5 flex flex-col gap-1.5 border transition-colors duration-state-change ${
                      isSelected
                        ? 'bg-surface-container-lowest border-primary ring-1 ring-primary'
                        : 'bg-surface-container-lowest border-outline-variant hover:border-outline'
                    }`}
                  >
                    <span className="font-label text-label-md text-primary">{step.title}</span>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {step.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Step QC Details */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
                  Điểm kiểm soát chất lượng ({currentStepData.title})
                </span>
                <span className="font-title text-title-md text-on-surface">
                  {currentStepData.controlPoint}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Thiết bị: {currentStepData.equipment}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Food Safety Certifications */}
      <section className="max-w-7xl mx-auto px-4 sm:px-gutter-xl py-16 flex flex-col gap-8">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider">
            Chứng nhận Quốc tế
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface">
            Sẵn sàng thông quan tại các thị trường khó tính nhất
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              onClick={() => setCoaModalOpen(true)}
              className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-3 cursor-pointer hover:border-primary transition-colors duration-state-change"
            >
              <div className="flex items-center justify-between">
                <span className="font-title text-title-lg text-on-surface">{cert.title}</span>
                <span
                  className={`material-symbols-outlined ${
                    cert.accent === 'secondary' ? 'text-secondary' : 'text-primary'
                  }`}
                  aria-hidden="true"
                >
                  {cert.icon}
                </span>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">{cert.summary}</p>
              <span className="font-label text-label-sm text-primary mt-auto pt-2">
                Mã: {cert.certNumber} • Xem chi tiết →
              </span>
            </article>
          ))}
        </div>
      </section>

      <CoaModal
        isOpen={coaModalOpen}
        onClose={() => setCoaModalOpen(false)}
        onRequestSample={() => onNavigate('rfq')}
      />
    </div>
  );
}
