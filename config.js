// Chỉnh nhanh toàn bộ thông tin cá nhân, dự án, nhạc & ảnh tại đây
window.PROFILE_CONFIG = {
  brand: "Bảo.",
  name: "Bảo Bảo",
  handle: "@lAngTuc0don",
  tagline: "Phát triển web, phần mềm & thiết kế giao diện.",
  statusText: "Sẵn sàng trao đổi công việc",
  statusColor: "#3e6b5c",
  bannerCaption: "tĩnh tại & chỉn chu",

  // 01 · Giới thiệu (trang trọng, lịch sự, trưởng thành)
  about: [
    "Xin chào, tôi là <strong>Bảo Bảo</strong> — hiện đang làm việc và nghiên cứu trong lĩnh vực phát triển web, phần mềm và thiết kế giao diện tại Việt Nam. Tôi hướng tới những sản phẩm có cấu trúc rõ ràng, vận hành bền bỉ và đề cao sự tinh gọn trong trải nghiệm người dùng.",
    "Trang cá nhân này là nơi tổng hợp các dự án tiêu biểu, thông tin liên hệ."
  ],

  facts: [
    { label: "Khu vực", value: "Việt Nam (GMT+7)" },
    { label: "Chuyên môn", value: "Web, Phần mềm & UI Design" },
    { label: "Quan tâm", value: "Thiết kế hệ thống, đọc sách & trà đạo" }
  ],

  // 02 · Dự án tiêu biểu (trưởng thành, chuyên nghiệp)
  projects: [
    {
      year: "2026",
      title: "Hệ thống Quản lý Tri thức & Tài liệu",
      desc: "Nền tảng tổ chức ghi chú Markdown, tìm kiếm toàn văn và lưu trữ cục bộ an toàn cho công việc cá nhân.",
      url: "https://github.com"
    },
    {
      year: "2025",
      title: "Ứng dụng Quản lý Thời gian & Tập trung",
      desc: "Công cụ hỗ trợ làm việc sâu theo phiên, tối ưu hiệu suất với giao diện tiết chế và hoạt động ngoại tuyến.",
      url: "https://github.com"
    },
    {
      year: "2025",
      title: "Hệ thống Thành phần Giao diện (UI Kit)",
      desc: "Bộ quy chuẩn thiết kế, kiểu chữ và bảng màu độ tương phản cao dành cho các ứng dụng web hiện đại.",
      url: "https://github.com"
    }
  ],

  // 03 · Danh sách nhạc (thêm đường dẫn file .mp3 vào `src`, ví dụ: "assets/music/bai1.mp3")
  // Nếu `src` để trống "", trình phát sẽ phát giai điệu không lời nhẹ nhàng (nhạc nền mẫu)
  music: [
    {
      title: "Tĩnh Dạ · Độc Tấu Cầm & Mưa",
      artist: "Nhạc Không Lời Tập Trung",
      duration: "03:20",
      src: "",
      preset: "guzheng"
    },
    {
      title: "Hương Trà Chiều · Piano Tối Giản",
      artist: "Acoustic Study Sessions",
      duration: "02:55",
      src: "",
      preset: "piano"
    },
    {
      title: "Liên Hoa · Giai Điệu Cổ Phong Nhẹ",
      artist: "Instrumental Archive",
      duration: "03:45",
      src: "",
      preset: "ambient"
    }
  ],

  // Thông tin Discord (UID đã kiểm tra: cần vào server discord.gg/lanyard để tự động hiện trạng thái live)
  discordId: "940421178152071208",
  discordFallback: {
    username: "Bảo Bảo",
    tag: "@lAngTuc0don",
    status: "online",
    message: "Sẵn sàng trao đổi công việc và dự án."
  },

  // Ảnh trong thư mục assets/
  images: {
    background: "assets/alt-banner.jpg",
    banner: "assets/alt-banner.jpg",
    avatar: "assets/alt-avatar.jpg",
    sideArt: "assets/art.jpg",
    sideArtCaption: "fig. 01 — thủy mặc liên hoa"
  },

  // Mạng xã hội & liên hệ
  links: {
    github: "https://github.com",
    facebook: "https://facebook.com",
    discord: "https://discord.com/users/940421178152071208",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    email: "you@example.com"
  },

  quote: "“Tĩnh tại giữa nhịp sống vội vã, chỉn chu trong từng chi tiết nhỏ.”"
};
