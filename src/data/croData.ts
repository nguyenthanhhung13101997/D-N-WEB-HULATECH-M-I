import type { CustomerTestimonial, ProjectBundle } from '../types/store';

export const PROJECT_BUNDLES: ProjectBundle[] = [
  {
    id: 'office-50',
    name: 'Văn phòng 30–50 nhân sự',
    audience: 'Doanh nghiệp SME · Startup · Sàn giao dịch',
    summary:
      'Trọn bộ hạ tầng mạng LAN Gigabit + Wi-Fi 7 phủ sóng liền mạch, đấu nối gọn gàng trong tủ Rack 10U chuẩn kỹ thuật.',
    bundleDiscountPct: 6,
    deliveryNote: 'Giao hỏa tốc trọn bộ 2–3h tại Hà Nội · Xuất CO/CQ trong ngày',
    items: [
      {
        productId: 'cap-mang-cat6-commscope-1427254-6',
        defaultQty: 2,
        roleNote: '610m cáp lõi đồng chuẩn Fluke Test',
      },
      {
        productId: 'tu-rack-10u-d500-maxtel',
        defaultQty: 1,
        roleNote: 'Tủ treo tường cửa kính viền đỏ kèm quạt',
      },
      {
        productId: 'switch-poe-24-port-cisco',
        defaultQty: 1,
        roleNote: '24 cổng PoE+ cấp nguồn Wi-Fi & IP Phone',
      },
      {
        productId: 'wifi7-huawei-ap371',
        defaultQty: 2,
        roleNote: 'Phủ sóng Wi-Fi 7 cho 200+ thiết bị đồng thời',
      },
      {
        productId: 'patch-panel-24-port-commscope',
        defaultQty: 1,
        roleNote: 'Đấu nối cáp tập trung chuẩn rack 19"',
      },
      {
        productId: 'thanh-nguon-pdu-6-cong',
        defaultQty: 1,
        roleNote: 'Cấp nguồn chống quá tải có CB bảo vệ',
      },
    ],
  },
  {
    id: 'cctv-16',
    name: 'Hệ thống Camera 16 kênh',
    audience: 'Nhà xưởng · Tòa nhà · Chung cư · Showroom',
    summary:
      'Giải pháp giám sát IP 4MP AcuSense sắc nét kết hợp trục cáp mạng đồng nguyên chất và đường truyền quang chống nhiễu.',
    bundleDiscountPct: 7,
    deliveryNote: 'Hỗ trợ sơ đồ đấu nối & cấu hình từ xa miễn phí bởi kỹ sư Hulatech',
    items: [
      {
        productId: 'camera-ip-hikvision-4mp',
        defaultQty: 6,
        roleNote: 'Camera 4MP PoE nhận diện người & phương tiện',
      },
      {
        productId: 'cap-mang-cat6-norden-23awg',
        defaultQty: 2,
        roleNote: 'Cáp đồng 23AWG truyền tải PoE ổn định không sụt áp',
      },
      {
        productId: 'switch-poe-24-port-cisco',
        defaultQty: 1,
        roleNote: 'Cấp nguồn PoE+ ổn định 24/7 cho toàn bộ camera',
      },
      {
        productId: 'tu-rack-6u-d400-maxtel',
        defaultQty: 1,
        roleNote: 'Tủ kỹ thuật bảo vệ switch & đầu ghi an toàn',
      },
      {
        productId: 'odf-24fo-lap-rack',
        defaultQty: 1,
        roleNote: 'Đầu cuối quang kết nối về phòng trực an ninh',
      },
      {
        productId: 'day-nhay-quang-sm-lc-lc',
        defaultQty: 4,
        roleNote: 'Dây nhảy Singlemode suy hao cực thấp',
      },
    ],
  },
  {
    id: 'datacenter-core',
    name: 'Phòng Server & Lưu trữ',
    audience: 'Trung tâm dữ liệu · Bệnh viện · Trường học · Nhà máy',
    summary:
      'Hệ thống lưu trữ NAS 8-Bay nguồn dự phòng, lưu điện Smart-UPS 1500VA và đường trục quang 10Gbps chịu tải cao.',
    bundleDiscountPct: 8,
    deliveryNote: 'Chiết khấu dự án sâu nhất · Kèm đầy đủ hồ sơ năng lực & CO/CQ gốc',
    items: [
      {
        productId: 'nas-synology-rs1221rp',
        defaultQty: 1,
        roleNote: 'Lưu trữ tập trung 8 khay ổ cứng nguồn kép',
      },
      {
        productId: 'ups-apc-smart-1500va',
        defaultQty: 1,
        roleNote: 'Lưu điện 2U bảo vệ server khi mất điện đột ngột',
      },
      {
        productId: 'tu-rack-20u-d600-maxtel',
        defaultQty: 1,
        roleNote: 'Tủ đứng cửa lưới tản nhiệt tối ưu cho server',
      },
      {
        productId: 'module-sfp-wintop-10g',
        defaultQty: 4,
        roleNote: 'Module quang SFP+ 10Gbps uplink tốc độ cao',
      },
      {
        productId: 'odf-24fo-lap-rack',
        defaultQty: 1,
        roleNote: 'Hộp phối quang 24FO lắp chuẩn 1U',
      },
      {
        productId: 'thanh-nguon-pdu-6-cong',
        defaultQty: 2,
        roleNote: '2 thanh nguồn dự phòng cho hệ thống rack',
      },
    ],
  },
];

export const CUSTOMER_TESTIMONIALS: CustomerTestimonial[] = [
  {
    id: 't1',
    quote:
      'Hulatech báo giá trong chưa đầy 15 phút và giao đủ 48 thùng Cat6 CommScope cùng 12 tủ Rack Maxtel ngay trong buổi chiều, đầy đủ CO/CQ bản gốc để chúng tôi kịp nghiệm thu giai đoạn 1.',
    authorName: 'Kỹ sư Nguyễn Đức Anh',
    role: 'Trưởng phòng Thi công ELV',
    company: 'Công ty CP Cơ Điện Hoàng Gia',
    projectScale: 'Tòa nhà văn phòng 18 tầng · Cầu Giấy, Hà Nội',
    outcomeMetric: 'Rút ngắn 35% thời gian chờ vật tư',
  },
  {
    id: 't2',
    quote:
      'Trước đây mua lẻ từ 3 nhà cung cấp khiến đồng bộ phụ kiện quang và tủ rack rất mất công. Chuyển sang đặt trọn bộ BOM tại Hulatech giúp chi phí tối ưu hơn 9% mà kỹ thuật hỗ trợ cấu hình VLAN tận nơi.',
    authorName: 'Chị Lê Minh Hương',
    role: 'Giám đốc Mua hàng',
    company: 'Tập đoàn Logistics Bắc Việt',
    projectScale: 'Kho vận thông minh 12.000m² · Bắc Ninh',
    outcomeMetric: 'Tiết kiệm 9,2% ngân sách hạ tầng',
  },
  {
    id: 't3',
    quote:
      'Toàn bộ 240 nút mạng Cat6A và hệ thống Switch PoE Cisco đều vượt chuẩn đo kiểm Fluke ngay lần đầu. Chứng từ VAT và phiếu bảo hành điện tử gửi ngay trong ngày rất chuyên nghiệp.',
    authorName: 'Anh Phạm Tuấn Kiệt',
    role: 'IT Infrastructure Manager',
    company: 'Hệ thống Phòng khám Đa khoa An Tâm',
    projectScale: 'Chuỗi 4 cơ sở y tế · Hà Nội & Hải Phòng',
    outcomeMetric: '100% nút mạng đạt chuẩn Fluke Pass',
  },
];

export interface EnterpriseFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const ENTERPRISE_FAQS: EnterpriseFaqItem[] = [
  {
    id: 'faq-cocq',
    question: 'Thiết bị mạng & cáp tại Hulatech Thịnh Phát có đầy đủ CO/CQ và hóa đơn VAT không?',
    answer:
      'Có. 100% thiết bị CommScope, Cisco, Maxtel, Huawei, Hikvision, Synology và Alantek đều là hàng phân phối chính hãng, cấp đầy đủ chứng nhận xuất xứ (CO), chứng nhận chất lượng (CQ) bản sao y công chứng hoặc bản gốc theo lô cùng hóa đơn GTGT điện tử ngay trong ngày.',
  },
  {
    id: 'faq-discount',
    question: 'Chính sách chiết khấu số lượng và báo giá dự án ELV được áp dụng thế nào?',
    answer:
      'Hệ thống tự động chiết khấu 3% cho đơn từ 3 sản phẩm, 5% cho đơn từ 5 sản phẩm và 8% cho đơn từ 10 sản phẩm trở lên; ngoài ra khách doanh nghiệp có thể nhập thêm mã HULATECH5 hoặc DUAN10. Với khối lượng dự án lớn, đội ngũ kỹ sư Hulatech gửi báo giá riêng kèm file Excel/PDF trong vòng 15 phút.',
  },
  {
    id: 'faq-delivery',
    question: 'Thời gian giao hàng tại Hà Nội và các tỉnh thành khác mất bao lâu?',
    answer:
      'Đơn hàng sẵn kho tại Hà Nội được giao hỏa tốc trong 2–3 giờ nội thành (miễn phí vận chuyển cho đơn từ 5.000.000 đ). Đối với khách tỉnh và khu công nghiệp, Hulatech hỗ trợ gửi chành xe trong ngày hoặc chuyển phát nhanh 1–3 ngày làm việc kèm đóng gói chống sốc.',
  },
  {
    id: 'faq-cable',
    question: 'Làm sao phân biệt dây cáp mạng đồng nguyên chất chuẩn Fluke với cáp hợp kim CCA?',
    answer:
      'Cáp mạng chính hãng CommScope, Norden, Alantek tại Hulatech sử dụng lõi đồng nguyên chất 23AWG/24AWG có điện trở thấp, không bị sụt áp khi cấp nguồn PoE cho camera hoặc Wi-Fi 7 và đạt chuẩn đo kiểm Fluke Pass. Bạn có thể yêu cầu xem mẫu cắt lõi hoặc chứng chỉ test trước khi xuất kho.',
  },
  {
    id: 'faq-warranty',
    question: 'Chính sách bảo hành và hỗ trợ kỹ thuật sau bán hàng của Hulatech ra sao?',
    answer:
      'Tất cả thiết bị được bảo hành chính hãng 12–60 tháng theo tiêu chuẩn nhà sản xuất, hỗ trợ đổi mới linh hoạt trong 7 ngày đầu nếu phát sinh lỗi phần cứng. Kỹ sư Hulatech hỗ trợ tư vấn sơ đồ đấu nối tủ Rack, quang ODF và cấu hình Switch/VLAN từ xa miễn phí.',
  },
];

