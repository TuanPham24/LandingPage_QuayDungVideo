/**
 * Single source of truth for all landing page copy.
 *
 * Source: client script "LandingPage_04_QuayDungVideoBanHangBangDienThoai.docx" (S01–S12),
 * cross-checked with the course profile "PRO FILE QUAY DUNG VIDEO.pdf". Where the two differ, the script wins.
 * Items still awaiting the client are tagged `// ⚑`.
 */

export const site = {
  name: "Khóa đào tạo Quay – Dựng video bán hàng bằng điện thoại",
  shortName: "Quay – Dựng video bán hàng",
  location: "Số 7 Nguyễn Thị Minh Khai, phường Sài Gòn, TP. Hồ Chí Minh",
} as const;

export const organizer = {
  name: "VTV Nam Bộ",
  fullName: "Trung tâm Truyền hình Việt Nam khu vực Nam Bộ (VTV Nam Bộ)",
  /** Logo lockup: VTV Nam Bộ | VSCN (script S01, S12). */
  logos: [
    { name: "VTV Nam Bộ", logo: "/images/brand/vtvnambo-logo.png", width: 443, height: 110, h: "h-6 sm:h-7" },
    { name: "VSCN — VTV South Creator Network", logo: "/images/brand/vscn-logo.png", width: 600, height: 376, h: "h-9 sm:h-10" },
  ],
} as const;

export const contact = {
  phones: [
    { label: "0972.22.00.77", href: "tel:+84972220077" },
    { label: "0916.005.095", href: "tel:+84916005095" },
  ],
  email: { label: "hocvienvtv9@gmail.com", href: "mailto:hocvienvtv9@gmail.com" },
  facebook: { label: "Hoccungvtv9", href: "https://www.facebook.com/hoccungvtv9" },
  website: { label: "vscn.edu.vn", href: "https://vscn.edu.vn" }, // supplied by client 2026-12-04
} as const;

/**
 * Google Form for S10 (supplied by the client, 2026-12-04).
 * Paste only the long ID from ".../forms/d/e/<ID>/viewform". While it is empty,
 * the registration card asks visitors to call the hotline instead.
 */
const FORM_ID = "1FAIpQLSe88YFNZA0MeuyrkPeQaR1IpAD5UssM-Qj67Gn11-DNHAdbJw";
export const REGISTRATION_FORM_URL = FORM_ID ? `https://docs.google.com/forms/d/e/${FORM_ID}/viewform` : "";
export const REGISTER_ANCHOR = "#dang-ky";
export const CTA_LABEL = "Đăng ký tư vấn";

export const navLinks = [
  { href: "#danh-cho-ai", label: "Dành cho ai" },
  { href: "#diem-noi-bat", label: "Điểm nổi bật" },
  { href: "#chuong-trinh", label: "Chương trình" },
  { href: "#thuc-hanh", label: "Thực hành" },
  { href: "#tuyen-sinh", label: "Tuyển sinh" },
  { href: "#hoi-dap", label: "Hỏi đáp" },
] as const;

/* S01 · Hero ----------------------------------------------------------- */

export const hero = {
  eyebrow: "Video Selling Masterclass",
  headline: ["Tự quay, tự dựng", "video bán hàng", "bằng điện thoại"],
  sub: "Qua 6 buổi học, rèn luyện kỹ năng quay, thu âm, dựng video bằng CapCut và xây dựng kịch bản phù hợp với từng sản phẩm. Thực hành từ thao tác camera đến hoàn thiện sản phẩm cuối khóa.",
  highlights: ["6 buổi thực chiến", "Kịch bản video bán hàng", "Thực hành quay – dựng cuối khóa"],
  secondaryCta: "Xem chương trình học",
} as const;

/* S02 · Who is it for -------------------------------------------------- */

export const audience = {
  eyebrow: "Khóa học dành cho ai?",
  title: "Bạn có sản phẩm muốn giới thiệu nhưng chưa biết bắt đầu làm video từ đâu?",
  body: "Khóa học hướng đến những người muốn tự sản xuất video bán hàng bằng điện thoại, từ lên ý tưởng, lựa chọn góc quay đến trình bày sản phẩm và dựng video.",
  items: [
    "Chủ shop, người kinh doanh online muốn chủ động tạo video giới thiệu sản phẩm.",
    "Nhân sự bán hàng, marketing muốn nâng cao kỹ năng xây dựng nội dung video.",
    "Người sáng tạo nội dung bán hàng muốn cải thiện kỹ năng quay, dựng và trình bày trước ống kính.",
  ],
} as const;

/* S03 · Highlights ----------------------------------------------------- */

export const highlights = {
  eyebrow: "Điểm nổi bật của khóa học",
  title: "Từ camera điện thoại đến video bán hàng hoàn chỉnh",
  items: [
    {
      title: "Làm chủ camera",
      body: "Khai thác camera điện thoại, bố cục và chuyển động để tạo khung hình thu hút.",
    },
    {
      title: "Hậu kỳ với CapCut",
      body: "Rèn kỹ năng cắt ghép, chuyển cảnh, chèn nhạc và điều chỉnh tốc độ.",
    },
    {
      title: "Tư duy nội dung bán hàng",
      body: "Xây dựng ý tưởng và kịch bản phù hợp với từng sản phẩm.",
    },
    {
      title: "Học qua thực hành",
      body: "Tiếp cận phần mềm, thiết bị, ánh sáng và vận dụng kỹ năng vào sản phẩm cuối khóa.",
    },
  ],
  cta: "Xem chương trình học",
} as const;

/* S04 · Curriculum — 6 sessions ---------------------------------------- */

export const curriculum = {
  title: "6 buổi học – từ làm chủ thiết bị đến hoàn thiện video bán hàng",
  sessions: [
    {
      title: "Hiểu biết về thiết bị",
      points: [
        "Tổng quan tư duy hình ảnh và quay phim bằng điện thoại.",
        "Cài đặt, tối ưu thông số camera trên iPhone/Android; làm quen với các ứng dụng hỗ trợ quay, chụp chuyên nghiệp.",
        "Thực hành thao tác cầm máy, quay và chụp cơ bản.",
      ],
    },
    {
      title: "Kỹ thuật quay và thu âm hiện trường",
      points: [
        "Thực hành các cú máy và chuyển động trong quay video.",
        "Bố cục, góc máy và các yếu tố tạo hình khung hình cuốn hút.",
        "Kỹ thuật thu âm, lọc tạp âm và sử dụng micro cho điện thoại.",
      ],
    },
    {
      title: "Hậu kỳ với CapCut",
      points: [
        "Làm quen giao diện và kỹ thuật dựng video cơ bản trên CapCut.",
        "Thực hành cắt ghép, chuyển cảnh, chèn nhạc và điều chỉnh tốc độ.",
      ],
    },
    {
      title: "Tư duy nội dung & nền tảng",
      points: [
        "Xây dựng ý tưởng và kịch bản video bán hàng.",
        "Rèn kỹ năng diễn xuất, trình bày tự tin và cuốn hút trước ống kính.",
        "Cập nhật chính sách, thuật toán và những lưu ý khi làm nội dung trên TikTok, Facebook.",
      ],
    },
    {
      title: "Các dạng video phổ biến",
      points: [
        "Tiếp tục rèn tư duy xây dựng ý tưởng và kịch bản video bán hàng.",
        "Rèn kỹ năng diễn xuất và trình bày tự tin, cuốn hút trước ống kính.",
      ],
    },
    {
      title: "Thực hành & tổng kết",
      points: [
        "Học viên thực hành quay – dựng sản phẩm cuối khóa tại chỗ.",
        "Giảng viên nhận xét, chấm điểm và hướng dẫn rút kinh nghiệm.",
        "Lễ tổng kết và trao Giấy chứng nhận hoàn thành khóa học.",
      ],
    },
  ],
} as const;

/* S05 · Final practice ------------------------------------------------- */

export const practice = {
  eyebrow: "Thực hành cuối khóa",
  title: "Đưa ý tưởng bán hàng thành sản phẩm video thực tế",
  body: "Ở buổi cuối, học viên thực hành quay – dựng sản phẩm tại chỗ, vận dụng những kỹ năng đã học. Giảng viên nhận xét, chấm điểm và hướng dẫn rút kinh nghiệm để học viên nhận diện những điểm cần cải thiện trong sản phẩm của mình.",
  // Photos from the course profile (illustrative). ⚑ Replace with real class photos when the client has them.
  photos: [
    { src: "/images/thuc-hanh/quay-nhom.jpg", w: 999, h: 666, alt: "Nhóm học viên ghi hình bằng máy quay và điện thoại đặt trên chân máy" },
    { src: "/images/thuc-hanh/quay-ngoai-canh.jpg", w: 1200, h: 800, alt: "Giảng viên hướng dẫn học viên quay bằng điện thoại ngoài trời" },
    { src: "/images/thuc-hanh/trao-chung-nhan.jpg", w: 1000, h: 666, alt: "Học viên nhận giấy chứng nhận trong buổi tổng kết" },
    { src: "/images/thuc-hanh/viet-kich-ban.jpg", w: 1000, h: 666, alt: "Ghi chú, chỉnh sửa kịch bản video trên giấy" },
    { src: "/images/thuc-hanh/capcut-giao-dien.jpg", w: 1000, h: 563, alt: "Giao diện dựng video CapCut trên điện thoại" },
  ],
} as const;

/* S06 · Outcomes ------------------------------------------------------- */

export const outcomes = {
  eyebrow: "Kết quả sau khóa học",
  title: "Chủ động hơn trong việc sản xuất video bán hàng",
  items: [
    "Biết cài đặt và khai thác camera điện thoại, lựa chọn bố cục, góc máy và chuyển động phù hợp.",
    "Biết sử dụng micro và vận dụng kỹ thuật thu âm, lọc tạp âm khi ghi hình.",
    "Rèn kỹ năng xây dựng ý tưởng, kịch bản và trình bày sản phẩm trước ống kính.",
    "Biết dựng video cơ bản bằng CapCut: cắt ghép, chuyển cảnh, chèn nhạc và chỉnh tốc độ.",
    "Nắm các lưu ý về nội dung trên TikTok, Facebook và vận dụng kiến thức vào sản phẩm thực hành cuối khóa.",
  ],
} as const;

/* S07 · Certificate ---------------------------------------------------- */

export const certificate = {
  eyebrow: "Giấy chứng nhận",
  title: "Ghi nhận kết quả học tập",
  body: "Chương trình kết thúc bằng buổi thực hành, nhận xét, chấm điểm, tổng kết và trao Giấy chứng nhận hoàn thành khóa học.",
  // ⚑ Issuing body not stated in the script — add it here once the client confirms.
} as const;

/* S08 · Admission ------------------------------------------------------ */

export const admission = {
  eyebrow: "Thông tin tuyển sinh",
  title: "Bắt đầu học quay – dựng video bán hàng bằng điện thoại",
  duration: "6 buổi học",
  note: "Đăng ký để tìm hiểu học phí, lịch khai giảng và thông tin tham gia khóa học.",
  // ⚑ Tuition, start date and venue: given at consultation (script S08, S09 Q5) — not shown on the page.
} as const;

/* S09 · FAQ ------------------------------------------------------------ */

export const faqs = [
  {
    q: "Tôi sử dụng điện thoại iPhone hoặc Android có học được không?",
    a: "Chương trình có nội dung cài đặt và tối ưu camera trên cả iPhone và Android.",
  },
  {
    q: "Khóa học có hướng dẫn dựng video không?",
    a: "Có. Bạn được làm quen với CapCut và thực hành cắt ghép, chuyển cảnh, chèn nhạc, điều chỉnh tốc độ.",
  },
  {
    q: "Tôi có được học xây dựng kịch bản bán hàng không?",
    a: "Có. Chương trình có nội dung xây dựng ý tưởng, kịch bản video bán hàng và rèn kỹ năng trình bày trước ống kính.",
  },
  {
    q: "Cuối khóa có thực hành và cấp giấy chứng nhận không?",
    a: "Buổi thứ 6 có thực hành quay – dựng tại chỗ, giảng viên nhận xét, chấm điểm, tổng kết và trao Giấy chứng nhận hoàn thành khóa học.",
  },
  {
    q: "Học phí, lịch khai giảng và địa điểm học như thế nào?",
    a: "Đăng ký tư vấn hoặc gọi hotline để biết thông tin tuyển sinh cụ thể.",
  },
] as const;

/* S10 · Registration --------------------------------------------------- */

export const register = {
  title: "Đăng ký tư vấn khóa Quay – Dựng video bán hàng bằng điện thoại",
  sub: "Để lại thông tin để được tư vấn về khóa học và cách thức tham gia.",
  /** What the Google Form asks (script S10) — shown so visitors know what to prepare. */
  fields: [
    "Họ và tên, số điện thoại / Zalo, email",
    "Bạn đang là: chủ shop, người kinh doanh · nhân sự bán hàng, marketing · người sáng tạo nội dung · khác",
    "Kinh nghiệm quay dựng: chưa có · đã từng thử · đang thực hiện thường xuyên",
  ],
  button: "Đăng ký tư vấn",
  privacy: "Thông tin đăng ký được sử dụng cho mục đích tư vấn khóa học.",
} as const;

/* S11 · Thank-you message — paste into the Google Form's confirmation message. */
export const thankYou = {
  title: "Cảm ơn bạn đã đăng ký!",
  body: "Thông tin đăng ký của bạn đã được ghi nhận. Bạn có thể liên hệ hotline để tìm hiểu thêm về khóa học.",
  buttons: ["Liên hệ tư vấn", "Xem lại chương trình học"],
} as const;
