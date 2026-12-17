import React, { useEffect, useState } from 'react';
import {
  Award,
  Building2,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FileText,
  ShieldCheck,
  X,
} from 'lucide-react';
import { COMPANY_INFO, PARTNER_BRANDS } from '../data/catalog';
import type { QuoteFormValues, QuoteRecord } from '../types/store';
import { validateQuoteForm } from '../utils/storeLogic';

interface QuoteModalProps {
  isOpen: boolean;
  defaultProduct?: string;
  onClose: () => void;
  onSubmitQuote: (record: QuoteRecord) => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  defaultProduct,
  onClose,
  onSubmitQuote,
}) => {
  const [form, setForm] = useState<QuoteFormValues>({
    fullName: '',
    company: '',
    phone: '',
    email: '',
    productSummary: defaultProduct || '',
    quantityNote: '',
    needCoCq: true,
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<QuoteRecord | null>(null);

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        productSummary: defaultProduct || prev.productSummary,
      }));
      setErrors({});
      setSubmittedRecord(null);
    }
  }, [isOpen, defaultProduct]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateQuoteForm(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const now = new Date();
    const record: QuoteRecord = {
      ...form,
      id: `BG-${Math.floor(10000 + Math.random() * 90000)}`,
      createdAt: `${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
      ).padStart(2, '0')} · ${String(now.getDate()).padStart(2, '0')}/${String(
        now.getMonth() + 1
      ).padStart(2, '0')}/${now.getFullYear()}`,
    };
    onSubmitQuote(record);
    setSubmittedRecord(record);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Yêu cầu báo giá dự án"
    >
      <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="px-6 py-4 bg-[#DC0A0A] text-white flex items-center justify-between sticky top-0">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5" />
            <h2 className="text-base font-extrabold">Yêu cầu báo giá dự án &amp; đại lý</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng biểu mẫu báo giá"
            className="p-1 rounded-lg hover:bg-white/15 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submittedRecord ? (
            <div className="text-center py-4 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-lg font-extrabold text-slate-900">
                Đã tiếp nhận yêu cầu #{submittedRecord.id}
              </h3>
              <p className="text-sm text-slate-600">
                Phòng kinh doanh dự án <strong>Hulatech Thịnh Phát</strong> sẽ gửi file báo giá chính thức (PDF/Excel kèm CO/CQ) đến{' '}
                <strong className="text-slate-900">{submittedRecord.email}</strong> trong vòng 15 phút làm việc.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-6 py-2.5 rounded-lg bg-[#DC0A0A] hover:bg-[#8F0007] text-white text-sm font-bold cursor-pointer"
              >
                Đóng cửa sổ
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <p className="text-xs text-slate-600">
                Điền thông tin danh mục vật tư cần báo giá. Hulatech cam kết giá chiết khấu tốt nhất cho nhà thầu, đại lý và dự án ELV.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="quote-name" className="block text-xs font-bold text-slate-700 mb-1">
                    Họ và tên *
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                    placeholder="Nguyễn Văn A"
                    className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#DC0A0A]"
                  />
                  {errors.fullName && <p className="text-xs text-[#DC0A0A] mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="quote-company" className="block text-xs font-bold text-slate-700 mb-1">
                    Tên công ty / Đơn vị
                  </label>
                  <input
                    id="quote-company"
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                    placeholder="Công ty TNHH..."
                    className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#DC0A0A]"
                  />
                </div>

                <div>
                  <label htmlFor="quote-phone" className="block text-xs font-bold text-slate-700 mb-1">
                    Số điện thoại / Zalo *
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="0973 464 486"
                    className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#DC0A0A]"
                  />
                  {errors.phone && <p className="text-xs text-[#DC0A0A] mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="quote-email" className="block text-xs font-bold text-slate-700 mb-1">
                    Email nhận báo giá *
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="muahang@congty.vn"
                    className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#DC0A0A]"
                  />
                  {errors.email && <p className="text-xs text-[#DC0A0A] mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="quote-products" className="block text-xs font-bold text-slate-700 mb-1">
                  Sản phẩm / Mã hàng cần báo giá *
                </label>
                <input
                  id="quote-products"
                  type="text"
                  value={form.productSummary}
                  onChange={(e) => setForm((f) => ({ ...f, productSummary: e.target.value }))}
                  placeholder="VD: 15 cuộn cáp Cat6 CommScope 1427254-6, 02 Tủ rack 20U..."
                  className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#DC0A0A]"
                />
                {errors.productSummary && (
                  <p className="text-xs text-[#DC0A0A] mt-1">{errors.productSummary}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <div>
                  <label htmlFor="quote-qty" className="block text-xs font-bold text-slate-700 mb-1">
                    Số lượng dự kiến
                  </label>
                  <input
                    id="quote-qty"
                    type="text"
                    value={form.quantityNote}
                    onChange={(e) => setForm((f) => ({ ...f, quantityNote: e.target.value }))}
                    placeholder="VD: 20 cuộn / Trọn gói dự án"
                    className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#DC0A0A]"
                  />
                </div>
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 pt-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.needCoCq}
                    onChange={(e) => setForm((f) => ({ ...f, needCoCq: e.target.checked }))}
                    className="w-4 h-4 accent-[#DC0A0A]"
                  />
                  <span>Cần đầy đủ chứng chỉ CO/CQ &amp; VAT</span>
                </label>
              </div>

              <div>
                <label htmlFor="quote-notes" className="block text-xs font-bold text-slate-700 mb-1">
                  Ghi chú thêm (Địa điểm giao hàng, tiến độ)
                </label>
                <textarea
                  id="quote-notes"
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  placeholder="Thông tin công trình hoặc yêu cầu kỹ thuật đặc biệt..."
                  className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#DC0A0A]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-[#DC0A0A] hover:bg-[#8F0007] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Gửi yêu cầu báo giá
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

interface CompanyProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenQuote: () => void;
}

export const CompanyProfileModal: React.FC<CompanyProfileModalProps> = ({
  isOpen,
  onClose,
  onOpenQuote,
}) => {
  if (!isOpen) return null;

  const handleDownloadProfile = () => {
    const text = [
      'HỒ SƠ NĂNG LỰC DOANH NGHIỆP',
      '==========================================',
      `Tên doanh nghiệp: ${COMPANY_INFO.companyName}`,
      `Mã số thuế: ${COMPANY_INFO.taxCode}`,
      `Địa chỉ: ${COMPANY_INFO.address}`,
      `Hotline: ${COMPANY_INFO.hotline} | Zalo: ${COMPANY_INFO.zalo}`,
      `Email: ${COMPANY_INFO.email}`,
      '',
      'LĨNH VỰC HOẠT ĐỘNG CHÍNH:',
      '1. Phân phối chính hãng Dây cáp mạng, Cáp quang, Cáp điều khiển, Cáp đồng trục.',
      '2. Cung cấp Thiết bị mạng Switch, Router, Wi-Fi doanh nghiệp, Server & NAS.',
      '3. Sản xuất & phân phối Tủ Rack 6U - 42U, Hộp phối quang ODF, Phụ kiện quang.',
      '4. Tư vấn giải pháp & cung cấp vật tư hệ thống Camera CCTV, Điện nhẹ ELV, UPS.',
      '',
      `ĐỐI TÁC PHÂN PHỐI: ${PARTNER_BRANDS.join(', ')}.`,
      '',
      'CAM KẾT PHÁP LÝ: 100% sản phẩm chính hãng, đầy đủ CO/CQ, xuất hóa đơn VAT điện tử.',
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Ho-So-Nang-Luc-Hulatech-Thinh-Phat.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Hồ sơ năng lực Hulatech Thịnh Phát"
    >
      <div className="bg-white rounded-xl max-w-xl w-full overflow-hidden shadow-2xl">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#DC0A0A]" />
            <h2 className="text-base font-extrabold">Hồ sơ năng lực — Hulatech Thịnh Phát</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hồ sơ năng lực"
            className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm text-slate-700">
          <div className="p-4 rounded-lg bg-[#FFF1F1] border border-[#DC0A0A]/20 space-y-1.5 text-xs">
            <div className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#DC0A0A]" />
              {COMPANY_INFO.companyName}
            </div>
            <div>
              <strong>Mã số thuế:</strong> <span className="font-mono-tech">{COMPANY_INFO.taxCode}</span>
            </div>
            <div>
              <strong>Trụ sở:</strong> {COMPANY_INFO.address}
            </div>
            <div>
              <strong>Hotline / Zalo:</strong> {COMPANY_INFO.hotline} · {COMPANY_INFO.zalo}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-lg font-extrabold text-[#DC0A0A] tabular-nums">100%</div>
              <div className="text-[11px] text-slate-600 mt-0.5">Đủ CO/CQ &amp; VAT</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-lg font-extrabold text-[#DC0A0A] tabular-nums">14+</div>
              <div className="text-[11px] text-slate-600 mt-0.5">Hãng đối tác toàn cầu</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-lg font-extrabold text-[#DC0A0A] tabular-nums">2–3h</div>
              <div className="text-[11px] text-slate-600 mt-0.5">Giao hỏa tốc Hà Nội</div>
            </div>
          </div>

          <div className="flex items-start gap-2 text-xs text-slate-600">
            <ShieldCheck className="w-4 h-4 text-[#DC0A0A] shrink-0 mt-0.5" />
            <span>
              Đáp ứng trọn gói hồ sơ thầu dự án, cam kết tiến độ cung ứng vật tư hạ tầng mạng, cáp quang, tủ rack và thiết bị an ninh trên toàn quốc.
            </span>
          </div>

          <div className="pt-2 flex flex-wrap justify-end gap-2.5">
            <button
              type="button"
              onClick={handleDownloadProfile}
              className="px-4 py-2 rounded-lg border border-slate-300 hover:border-[#DC0A0A] text-slate-800 hover:text-[#DC0A0A] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Tải bản tóm tắt hồ sơ
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenQuote();
              }}
              className="px-5 py-2 rounded-lg bg-[#DC0A0A] hover:bg-[#8F0007] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Nhận báo giá dự án
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
