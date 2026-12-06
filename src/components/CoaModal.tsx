import { ExportProduct } from '../types';
import { CERTIFICATIONS } from '../data/factory';

interface CoaModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: ExportProduct;
  onRequestSample?: () => void;
}

export function CoaModal({ isOpen, onClose, product, onRequestSample }: CoaModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="coa-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
              Hồ sơ Kiểm nghiệm &amp; Chứng nhận Quốc tế
            </span>
            <h2 id="coa-modal-title" className="font-headline text-headline-md text-on-surface">
              {product
                ? `Chứng thư Phân tích (CoA) — ${product.name}`
                : 'Hệ thống Chứng nhận An toàn Thực phẩm & Hữu cơ'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ"
            className="w-9 h-9 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-on-surface flex items-center justify-center hover:bg-surface-container"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex flex-col gap-6">
          {product && (
            <div className="border border-outline-variant rounded-lg overflow-hidden bg-surface">
              <div className="px-4 py-3 bg-surface-container-low border-b border-outline-variant flex flex-wrap items-center justify-between gap-2">
                <span className="font-label text-label-md text-primary tabular-nums">
                  Lot Code: {product.coaReport.lotCode}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  Ngày kiểm: {product.coaReport.testDate} • {product.coaReport.labName}
                </span>
              </div>
              <dl className="divide-y divide-outline-variant">
                <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="font-body text-body-sm text-on-surface-variant">Hàm lượng Tinh dầu (Volatile Oil)</dt>
                  <dd className="font-title text-title-md text-primary tabular-nums">
                    {product.coaReport.volatileOilResult}
                  </dd>
                </div>
                <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="font-body text-body-sm text-on-surface-variant">Độ ẩm (Moisture)</dt>
                  <dd className="font-title text-title-md text-secondary tabular-nums">
                    {product.coaReport.moistureResult}
                  </dd>
                </div>
                <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="font-body text-body-sm text-on-surface-variant">Tạp chất (Admixture)</dt>
                  <dd className="font-body text-body-md text-on-surface tabular-nums">
                    {product.coaReport.admixtureResult}
                  </dd>
                </div>
                <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="font-body text-body-sm text-on-surface-variant">Hoạt chất đặc trưng</dt>
                  <dd className="font-body text-body-md text-on-surface">
                    {product.coaReport.coumarinOrPiperine}
                  </dd>
                </div>
                <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="font-body text-body-sm text-on-surface-variant">Chỉ tiêu Vi sinh</dt>
                  <dd className="font-body text-body-md text-secondary font-medium">
                    {product.coaReport.microbiologyResult}
                  </dd>
                </div>
                <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="font-body text-body-sm text-on-surface-variant">Aflatoxin B1 &amp; Tổng</dt>
                  <dd className="font-body text-body-md text-secondary font-medium">
                    {product.coaReport.aflatoxinResult}
                  </dd>
                </div>
              </dl>
            </div>
          )}

          <div className="flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-surface">
              Chứng nhận đang hiệu lực tại Nhà máy Mộc Quế Việt
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-surface-container-low border border-outline-variant rounded-lg p-4 flex flex-col gap-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-title text-title-md text-on-surface">{cert.title}</span>
                    <span className="font-label text-label-sm text-secondary tabular-nums">
                      Mã: {cert.certNumber} • Hiệu lực đến {cert.validUntil}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Tổ chức cấp: {cert.issuer} — {cert.scope}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-lg hover:bg-surface-container"
          >
            Đóng
          </button>
          {onRequestSample && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestSample();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg hover:opacity-90"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                request_quote
              </span>
              <span>Yêu cầu Bản sao CoA &amp; Báo giá</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
