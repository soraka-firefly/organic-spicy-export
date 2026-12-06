import { FormEvent, useEffect, useState } from 'react';
import { EXPORT_PRODUCTS } from '../data/products';
import { RfqSubmission } from '../types';

interface RfqFormProps {
  variant?: 'pdp' | 'full';
  selectedProductId?: string;
  initialSampleChecked?: boolean;
  onSubmitRfq: (submission: RfqSubmission) => void;
}

export function RfqForm({
  variant = 'full',
  selectedProductId,
  initialSampleChecked = false,
  onSubmitRfq,
}: RfqFormProps) {
  const defaultProduct =
    EXPORT_PRODUCTS.find((p) => p.id === selectedProductId) ?? EXPORT_PRODUCTS[0];

  const [contactName, setContactName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [destinationPort, setDestinationPort] = useState('');
  const [productName, setProductName] = useState(
    `${defaultProduct.name} (HS ${defaultProduct.hsCode})`
  );
  const [incoterms, setIncoterms] = useState('FOB Hải Phòng / Cát Lái');
  const [volume, setVolume] = useState('');
  const [packaging, setPackaging] = useState('Thùng Carton 10kg / 20kg Net');
  const [notes, setNotes] = useState('');
  const [requestSample, setRequestSample] = useState(initialSampleChecked);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<RfqSubmission | null>(null);

  useEffect(() => {
    const matched = EXPORT_PRODUCTS.find((p) => p.id === selectedProductId);
    if (matched) {
      setProductName(`${matched.name} (HS ${matched.hsCode})`);
    }
  }, [selectedProductId]);

  useEffect(() => {
    if (initialSampleChecked) {
      setRequestSample(true);
    }
  }, [initialSampleChecked]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (variant === 'full' && !contactName.trim()) {
      setErrorMsg('Vui lòng nhập họ tên và chức vụ người liên hệ.');
      return;
    }
    if (!companyName.trim()) {
      setErrorMsg('Vui lòng nhập tên doanh nghiệp nhập khẩu.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setErrorMsg('Vui lòng nhập địa chỉ email doanh nghiệp hợp lệ.');
      return;
    }
    if (!destinationPort.trim()) {
      setErrorMsg('Vui lòng nhập quốc gia và cảng đích (POD).');
      return;
    }

    const codeNum = Math.floor(1000 + Math.random() * 9000);
    const submission: RfqSubmission = {
      id: `RFQ-2026-${codeNum}`,
      submittedAt: new Date().toLocaleString('vi-VN'),
      contactName: contactName.trim() || undefined,
      companyName: companyName.trim(),
      email: email.trim(),
      destinationPort: destinationPort.trim(),
      productName,
      incoterms,
      volume: volume.trim() || '1x20ft FCL (Tiêu chuẩn)',
      packaging,
      notes: notes.trim() || undefined,
      requestSample,
    };

    onSubmitRfq(submission);
    setSubmittedRecord(submission);
  };

  if (submittedRecord) {
    return (
      <div className="bg-surface-container-low border border-secondary/40 rounded-xl p-6 sm:p-8 flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              check_circle
            </span>
          </span>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider tabular-nums">
              Mã hồ sơ: {submittedRecord.id}
            </span>
            <h3 className="font-headline text-headline-md text-on-surface">
              Đã tiếp nhận Yêu cầu Báo giá (RFQ) thành công
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Phòng Xuất khẩu Mộc Quế Việt đã ghi nhận yêu cầu cho{' '}
              <strong className="text-on-surface">{submittedRecord.companyName}</strong> và sẽ gửi báo giá{' '}
              {submittedRecord.incoterms} kèm bộ CoA tới{' '}
              <strong className="text-on-surface">{submittedRecord.email}</strong> trong vòng 24 giờ làm việc.
            </p>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-body-sm">
          <div>
            <span className="text-on-surface-variant block">Mặt hàng:</span>
            <span className="font-medium text-on-surface">{submittedRecord.productName}</span>
          </div>
          <div>
            <span className="text-on-surface-variant block">Cảng đích (POD):</span>
            <span className="font-medium text-on-surface">{submittedRecord.destinationPort}</span>
          </div>
          <div>
            <span className="text-on-surface-variant block">Sản lượng / Điều kiện:</span>
            <span className="font-medium text-on-surface tabular-nums">
              {submittedRecord.volume} • {submittedRecord.incoterms}
            </span>
          </div>
          <div>
            <span className="text-on-surface-variant block">Mẫu thử &amp; Chứng nhận:</span>
            <span className="font-medium text-secondary">
              {submittedRecord.requestSample
                ? 'Có gửi kèm Sample 500g + USDA/EU Organic'
                : 'Chỉ nhận Báo giá & CoA điện tử'}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              setSubmittedRecord(null);
              setVolume('');
              setNotes('');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add
            </span>
            <span>Tạo Yêu cầu Báo giá khác</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {errorMsg && (
        <div
          role="alert"
          className="sm:col-span-2 rounded-DEFAULT border border-error bg-primary-container/60 px-4 py-3 flex items-center gap-2.5 text-body-sm text-on-primary-container"
        >
          <span className="material-symbols-outlined text-title-md text-error" aria-hidden="true">
            error
          </span>
          <span>{errorMsg}</span>
        </div>
      )}

      {variant === 'full' && (
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface">
            Họ tên &amp; Chức vụ người liên hệ *
          </span>
          <input
            type="text"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="VD: Nguyễn Minh Tuấn — Purchasing Manager"
            className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </label>
      )}

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-on-surface">
          {variant === 'full' ? 'Tên Công ty Nhập khẩu *' : 'Tên doanh nghiệp nhập khẩu *'}
        </span>
        <input
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          placeholder={variant === 'full' ? 'VD: EuroSpice Trading GmbH' : 'VD: EuroSpice GmbH'}
          className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-on-surface">Email doanh nghiệp *</span>
        <div className="relative flex items-center">
          {variant === 'pdp' && (
            <span
              className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-title-md pointer-events-none"
              aria-hidden="true"
            >
              mail
            </span>
          )}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={variant === 'full' ? 'buyer@company.com' : 'procurement@company.com'}
            className={`w-full rounded-DEFAULT border border-outline-variant bg-surface py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary ${
              variant === 'pdp' ? 'pl-10 pr-4' : 'px-4'
            }`}
          />
        </div>
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-on-surface">Quốc gia &amp; Cảng đích (POD) *</span>
        <input
          type="text"
          value={destinationPort}
          onChange={(e) => setDestinationPort(e.target.value)}
          placeholder={
            variant === 'full' ? 'VD: Rotterdam, Netherlands' : 'VD: Hamburg Port, Germany'
          }
          className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </label>

      {variant === 'full' && (
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface">Mặt hàng quan tâm</span>
          <select
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {EXPORT_PRODUCTS.map((p) => (
              <option key={p.id} value={`${p.name} (HS ${p.hsCode})`}>
                {p.name} — HS {p.hsCode}
              </option>
            ))}
          </select>
        </label>
      )}

      {variant === 'pdp' && (
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface">
            Điều kiện giao hàng (Incoterms)
          </span>
          <select
            value={incoterms}
            onChange={(e) => setIncoterms(e.target.value)}
            className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option>FOB Hải Phòng / Cát Lái</option>
            <option>CIF Cảng đích</option>
            <option>CNF / CFR Cảng đích</option>
          </select>
        </label>
      )}

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-on-surface">
          {variant === 'full'
            ? 'Sản lượng & Điều kiện (Incoterms)'
            : 'Sản lượng dự kiến (MT / Container)'}
        </span>
        <input
          type="text"
          value={volume}
          onChange={(e) => setVolume(e.target.value)}
          placeholder={
            variant === 'full' ? 'VD: 1x40ft HC — CIF Rotterdam' : 'VD: 1x20ft FCL (~6.5 MT)'
          }
          className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </label>

      {variant === 'pdp' && (
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface">Quy cách đóng gói mong muốn</span>
          <select
            value={packaging}
            onChange={(e) => setPackaging(e.target.value)}
            className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option>Thùng Carton 10kg / 20kg Net</option>
            <option>Bao PP / Kraft 25kg Net</option>
            <option>Đóng gói OEM theo nhãn riêng</option>
          </select>
        </label>
      )}

      {variant === 'full' && (
        <label className="sm:col-span-2 flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface">
            Yêu cầu kỹ thuật riêng (Tinh dầu, độ ẩm, đóng gói OEM)
          </span>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ghi rõ yêu cầu về hàm lượng tinh dầu, chứng nhận Organic hoặc bao bì nhãn riêng..."
            className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </label>
      )}

      <label className="sm:col-span-2 flex items-center gap-3 pt-1 cursor-pointer">
        <input
          type="checkbox"
          checked={requestSample}
          onChange={(e) => setRequestSample(e.target.checked)}
          className="w-4 h-4 rounded-sm border-outline-variant text-primary focus:ring-primary accent-primary"
        />
        <span className="font-body text-body-md text-on-surface">
          Tôi muốn nhận kèm mẫu thử 500g và bản sao Chứng nhận USDA/EU Organic
        </span>
      </label>

      <div className="sm:col-span-2 pt-2">
        <button
          type="submit"
          className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change ${
            variant === 'full' ? 'w-full sm:w-auto' : ''
          }`}
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            send
          </span>
          <span>
            {variant === 'full' ? 'Gửi Yêu cầu Báo giá Chính thức' : 'Gửi Yêu cầu Báo giá (RFQ)'}
          </span>
        </button>
      </div>
    </form>
  );
}
