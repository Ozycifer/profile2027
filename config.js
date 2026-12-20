// Chỉnh nhanh toàn bộ thông tin cá nhân, dự án, nhạc & ảnh tại đây
window.PROFILE_CONFIG = {
  brand: "Bảo.",
  name: "Bảo Bảo",
  handle: "@lAngTuc0don",
  tagline: "Phát triển web, phần mềm & thiết kế giao diện.",
  statusText: "Sẵn sàng trao đổi công việc",
  statusColor: "#3e6b5c",
  bannerCaption: " ",

  // 01 · Giới thiệu (trang trọng, lịch sự, trưởng thành)
  about: [
    "Xin chào, tôi là <strong>Bảo Bảo</strong> — hiện đang làm việc và nghiên cứu trong lĩnh vực phát triển web, phần mềm và thiết kế giao diện tại Việt Nam. Tôi hướng tới những sản phẩm có cấu trúc rõ ràng, vận hành bền bỉ và đề cao sự tinh gọn trong trải nghiệm người dùng.",
    "Trang cá nhân này là nơi tổng hợp các dự án tiêu biểu, thông tin liên hệ."
  ],

  facts: [
    { label: "Khu vực", value: "Việt Nam (GMT+7)" },
    { label: "Chuyên môn", value: "Web, Phần mềm & UX/UI Design" },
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

  // 03 · Âm nhạc (chép file .mp3 vào assets/music/ rồi điền đường dẫn vào `src`, có thể thêm `cover` riêng)
  // Khi mở web, nhạc sẽ tự động phát tăng dần từ 2% lên `musicVolume` (mặc định 35%) trong `musicFadeMs` ms
  musicVolume: 0.35,
  musicFadeMs: 3200,
  music: [
    {
      title: "23:40",
      artist: "Hào",
      duration: "03:44",
      src: "assets/music/2340.mp3",
      cover: ""
    },
    {
      title: "Time machine",
      artist: "mj apanay (ft. aren park)",
      duration: "03:46",
      src: "assets/music/time_machine.mp3",
      cover: "assets/timemachine.jpg"
    },


  ],

  // Thông tin Discord (UID đã kiểm tra: cần vào server discord.gg/lanyard để tự động hiện trạng thái live)
  discordId: "940421178152071208",
  discordFallback: {
    username: "Bảo Bảo",
    tag: "@lAngTuc0don",
    status: "online",
    message: "Sẵn sàng trao đổi công việc và dự án."
  },

  // Kiểu khung: "fan" (quạt cổ phong & tua rua), "moon" (trăng sao), "wave" (sóng & cánh hoa), "ribbon" (nơ ruy-băng), "floral" (hoa tối giản), "none" (trơn)
  frameStyle: "fan",
  // Hiệu ứng động cho khung avatar: true (bật) hoặc false (tắt)
  avatarFrameAnim: true,

  // Màu khung (để trống "" để tự động đổi màu theo ảnh; hoặc điền 1 mã hex như "#c46d7b", "#4e7a63", "#c29b57")
  frameColor: "",

  // Ảnh trong thư mục assets/
  images: {
    background: "assets/hehe.jpg",
    banner: "assets/hehe.jpg",
    avatar: "assets/he.jpg",
    sideArt: "assets/art.jpg",
    sideArtCaption: "fig. 01 — thủy mặc liên hoa"
  },

  // Mạng xã hội & liên hệ
  links: {
    github: "https://github.com/Ozycifer",
    facebook: "https://www.facebook.com/phamdiepgiabao/?locale=vi_VN",
    discord: "https://discord.com/users/940421178152071208",
    instagram: "https://www.instagram.com/phamdiepgiabao/",
    youtube: "#",
    email: "giabaophamdiep@gmail.com"
  },

  quote: "“Tĩnh tại giữa nhịp sống vội vã, chỉn chu trong từng chi tiết nhỏ.”"
};
