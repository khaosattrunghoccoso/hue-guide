import type { Localized } from "@/types/heritage";

/**
 * Huế music, craft villages and food: links out, not a walking route.
 *
 * Videos are embedded from their publishers' own YouTube channels. Photos load
 * from Wikimedia Commons and must keep their author and licence. Leave `photo`
 * out when no freely licensed picture of the subject exists.
 */
export interface CulturePhoto {
  /** File name on Wikimedia Commons, without the "File:" prefix. */
  file: string;
  author: string;
  license: string;
}

export interface CultureVideo {
  youtubeId: string;
  title: string;
  channel: string;
}

export interface CultureItem {
  id: string;
  name: Localized;
  summary: Localized;
  photo?: CulturePhoto;
  videos: CultureVideo[];
  /** A real place, opened in both Google Maps and Google Earth by name. */
  place?: { name: string; query: string };
  /** A Google Maps search, so the app never recommends one restaurant. */
  eatQuery?: string;
  source?: { title: string; url: string };
}

export interface CultureTopic {
  id: string;
  icon: "musical-notes" | "color-palette" | "restaurant";
  name: Localized;
  intro: Localized;
  channels: { name: string; url: string }[];
  items: CultureItem[];
}

export const cultureTopics: CultureTopic[] = [
  {
    id: "ca-hue",
    icon: "musical-notes",
    name: { vi: "Ca Huế", en: "Huế music" },
    intro: {
      vi: "Nghe tiếng đàn, lời ca của Huế, từ thính phòng, sông Hương đến cung đình.",
      en: "Listen to the music of Huế, from the salon and the river to the royal court.",
    },
    channels: [
      { name: "Báo và Phát thanh, Truyền hình Huế", url: "https://www.youtube.com/@thanhphohuetv" },
      { name: "HUẾ TV", url: "https://www.youtube.com/@TRTTube" },
      { name: "Cổ Nhạc Truyền Thống Huế", url: "https://www.youtube.com/@conhachue9861" },
      {
        name: "Trung tâm Bảo tồn Di tích Cố đô Huế",
        url: "https://www.youtube.com/@TrungtambaotonditichcodoHue",
      },
    ],
    items: [
      {
        id: "ca-hue",
        name: { vi: "Ca Huế", en: "Ca Huế singing" },
        summary: {
          vi: "Lối ca thính phòng với hai điệu chính: điệu Bắc tươi vui, trang trọng và điệu Nam man mác buồn. Ca Huế là di sản văn hóa phi vật thể quốc gia từ năm 2015.",
          en: "Chamber singing in two main modes: the bright, formal Bắc and the wistful Nam. It has been national intangible cultural heritage since 2015.",
        },
        photo: {
          file: "Buổi biểu diễn ca Huế trong không gian thính phòng.jpg",
          author: "NguCung12",
          license: "CC BY-SA 4.0",
        },
        videos: [
          { youtubeId: "40HN4CwbqdY", title: "Tìm hiểu về lịch sử ca Huế trên dòng sông Hương", channel: "VTV3" },
          {
            youtubeId: "UD7J-N9lrcU",
            title: "Nỗ lực gìn giữ không gian thính phòng nguyên bản của ca Huế",
            channel: "Báo và Phát thanh, Truyền hình Huế",
          },
        ],
        place: { name: "Bến thuyền Tòa Khâm", query: "Bến thuyền Tòa Khâm Huế" },
        source: {
          title: "Tạp chí Văn hóa Nghệ thuật, số 618 (2025)",
          url: "https://vjol.info.vn/tcvanhoanghethuat/article/download/140933/115195/",
        },
      },
      {
        id: "nha-nhac",
        name: { vi: "Nhã nhạc cung đình", en: "Royal court music" },
        summary: {
          vi: "Âm nhạc của cung đình triều Nguyễn, được UNESCO công nhận năm 2003. Duyệt Thị Đường là nhà hát nằm trong Đại Nội.",
          en: "The music of the Nguyễn court, recognised by UNESCO in 2003. Duyệt Thị Đường is the theatre inside the Imperial City.",
        },
        photo: { file: "Nhã nhạc cung đình Huế.JPG", author: "Lưu Ly", license: "Public domain" },
        videos: [
          {
            youtubeId: "4ZsCUW8fDvo",
            title: "Nhã nhạc và múa cung đình: khát vọng vươn tầm quốc tế",
            channel: "Báo và Phát thanh, Truyền hình Huế",
          },
        ],
        place: { name: "Nhà hát Duyệt Thị Đường", query: "Nhà hát Duyệt Thị Đường Huế" },
        source: {
          title: "Báo Pháp luật Việt Nam",
          url: "https://baophapluat.vn/nha-nhac-cung-dinh-hue-di-san-van-hoa-nhan-loai-post23170.html",
        },
      },
    ],
  },
  {
    id: "lang-nghe",
    icon: "color-palette",
    name: { vi: "Làng nghề", en: "Craft villages" },
    intro: {
      vi: "Những làng làm hương, hoa giấy, tranh, gốm, đồ đồng và nón lá quanh Huế.",
      en: "The villages around Huế that make incense, paper flowers, prints, pottery, bronze and hats.",
    },
    channels: [],
    items: [
      {
        id: "thuy-xuan",
        name: { vi: "Làng hương Thủy Xuân", en: "Thủy Xuân incense village" },
        summary: {
          vi: "Làng làm hương trên đường đến lăng Tự Đức. Bột hương trộn quế, đinh hương, trầm và nhiều hương liệu khác.",
          en: "An incense village on the road to Tự Đức's tomb. The powder blends cinnamon, clove, agarwood and other aromatics.",
        },
        photo: { file: "Incense village (1346181973).jpg", author: "thalling55", license: "CC BY 2.0" },
        videos: [
          { youtubeId: "Tbx1GYfkCE4", title: "Sắc màu làng hương Thủy Xuân", channel: "Tư liệu VOVTV" },
          {
            youtubeId: "EX9dzmiIWPw",
            title: "Làng hương Thủy Xuân: Nơi cội nguồn hương thơm xứ Huế",
            channel: "Báo Phụ Nữ Việt Nam",
          },
        ],
        place: { name: "Làng hương Thủy Xuân", query: "Làng hương Thủy Xuân Huế" },
        source: { title: "VnExpress", url: "https://vnexpress.net/lang-nghe-hue-don-tet-4421405.html" },
      },
      {
        id: "thanh-tien",
        name: { vi: "Hoa giấy Thanh Tiên", en: "Thanh Tiên paper flowers" },
        summary: {
          vi: "Hoa giấy nhiều màu để thờ cúng ngày Tết. Cả làng thường vào vụ làm hoa trong tháng Chạp.",
          en: "Bright paper flowers for household altars at Tết. The village traditionally makes them in the last lunar month.",
        },
        photo: { file: "Hoa giay Thanh Tien.JPG", author: "Lưu Ly", license: "CC BY-SA 3.0" },
        videos: [
          {
            youtubeId: "fIZPOx_C6m8",
            title: "Giữ hồn Tết Việt từ những cành hoa giấy Thanh Tiên ở xứ Huế",
            channel: "Vietnam Plus",
          },
          { youtubeId: "E-a5OoiGakM", title: "Sức sống mới ở làng hoa giấy Thanh Tiên", channel: "HUẾ TV" },
        ],
        place: { name: "Làng hoa giấy Thanh Tiên", query: "Hoa Giấy Thanh Tiên Huế" },
        source: { title: "VnExpress", url: "https://vnexpress.net/lang-nghe-hue-don-tet-4421405.html" },
      },
      {
        id: "lang-sinh",
        name: { vi: "Tranh làng Sình", en: "Sình village prints" },
        summary: {
          vi: "Tranh dân gian in nét bằng bản khắc gỗ rồi tô màu bằng tay, chủ yếu dùng để thờ cúng và cầu an.",
          en: "Folk prints outlined with a carved woodblock and coloured by hand, made mainly for worship and prayers for peace.",
        },
        photo: { file: "Tranh lang sinh.JPG", author: "Tranh dân gian", license: "Public domain" },
        videos: [
          { youtubeId: "e6drxseDBq8", title: "Tranh làng Sình", channel: "VTV4" },
          { youtubeId: "aDz__aAyFJ0", title: "Độc đáo tranh làng Sình xứ Huế", channel: "Báo Nhân Dân" },
        ],
        place: { name: "Tranh làng Sình", query: "Tranh làng Sình nghệ nhân Kỳ Hữu Phước Huế" },
        source: {
          title: "Báo Nhân Dân",
          url: "https://nhandan.vn/doc-dao-tranh-lang-sinh-xu-hue-post228489.html",
        },
      },
      {
        id: "phuoc-tich",
        name: { vi: "Gốm Phước Tích", en: "Phước Tích pottery" },
        summary: {
          vi: "Làng cổ hơn 500 năm bên sông Ô Lâu, từng làm nồi đất tiến vua triều Nguyễn.",
          en: "A village over 500 years old on the Ô Lâu river that once supplied clay rice pots to the Nguyễn court.",
        },
        photo: { file: "Phước Tích - panoramio (19).jpg", author: "Duy Nguyen", license: "CC BY-SA 3.0" },
        videos: [
          {
            youtubeId: "YUnYqPJxK4I",
            title: "Nghề gốm ở làng cổ Phước Tích",
            channel: "Báo và Phát thanh, Truyền hình Huế",
          },
        ],
        place: { name: "Làng cổ Phước Tích", query: "Làng cổ Phước Tích Huế" },
        source: {
          title: "VnExpress",
          url: "https://vnexpress.net/lang-lam-noi-dat-cho-vua-nguyen-4037629.html",
        },
      },
      {
        id: "phuong-duc",
        name: { vi: "Đúc đồng Phường Đúc", en: "Phường Đúc bronze casting" },
        summary: {
          vi: "Nghề đúc đồng bên bờ nam sông Hương, gắn với những tác phẩm như Cửu đỉnh trước Thế Miếu và chuông chùa Thiên Mụ.",
          en: "Bronze casting on the south bank of the Perfume River, linked to works such as the Nine Dynastic Urns and the Thiên Mụ bell.",
        },
        videos: [
          { youtubeId: "fjowiVgZmR4", title: "Nức tiếng làng nghề đúc đồng ở kinh đô Huế", channel: "Báo Thanh Niên" },
          { youtubeId: "_SQGOvh5br0", title: "Nghề đúc đồng ở Phường Đúc", channel: "HUẾ TV" },
        ],
        place: {
          name: "Trung tâm giới thiệu sản phẩm làng nghề đúc đồng",
          query: "Trung Tâm Giới Thiệu Sản Phẩm Làng Nghề Đúc Đồng Huế",
        },
        source: {
          title: "Pháp Luật TP.HCM",
          url: "https://plo.vn/nhung-lang-nghe-nuc-tieng-dat-co-do-bai-cuoi-vang-danh-phuong-duc-bao-vat-post716624.html",
        },
      },
      {
        id: "non-bai-tho",
        name: { vi: "Nón bài thơ", en: "Poem hats" },
        summary: {
          vi: "Nón lá có câu thơ ép giữa hai lớp lá, hiện ra khi soi lên ánh sáng. Làng Tây Hồ được xem là nơi khởi đầu, khoảng năm 1959–1960.",
          en: "Leaf hats with lines of verse pressed between two layers, visible against the light. They are traced to Tây Hồ village, around 1959–1960.",
        },
        photo: {
          file: "Making conical hats - Hue countryside.jpg",
          author: "Cyril Doussin",
          license: "CC BY-SA 2.0",
        },
        videos: [
          { youtubeId: "WEj-uA2MR9U", title: "Chiếc nón bài thơ xứ Huế", channel: "VTV4" },
          {
            youtubeId: "hqy2ogVEY9U",
            title: "Góc Huế trong tôi: Chuyện ở làng nón Mỹ Lam",
            channel: "Báo và Phát thanh, Truyền hình Huế",
          },
        ],
        place: { name: "Làng Tây Hồ", query: "Chùa làng Tây Hồ Phú Hồ Huế" },
        source: {
          title: "Báo Sài Gòn Giải Phóng",
          url: "https://www.sggp.org.vn/lang-non-tay-ho-160348.html",
        },
      },
    ],
  },
  {
    id: "mon-an",
    icon: "restaurant",
    name: { vi: "Món ăn Huế", en: "Huế food" },
    intro: {
      vi: "Những món quen thuộc của Huế, cùng video và gợi ý tìm quán gần bạn.",
      en: "Everyday dishes of Huế, with videos and a map search for places to try them.",
    },
    channels: [],
    items: [
      {
        id: "bun-bo",
        name: { vi: "Bún bò Huế", en: "Huế beef noodle soup" },
        summary: {
          vi: "Bún với thịt bò, giò heo, nước dùng thơm sả và ruốc. Tri thức dân gian về bún bò Huế là di sản văn hóa phi vật thể quốc gia từ năm 2025.",
          en: "Noodles with beef and pork hock in a broth of lemongrass and shrimp paste. The know-how behind it became national intangible heritage in 2025.",
        },
        photo: {
          file: "Bún bò Huế - Chợ Đông Ba (2024) - img 02.jpg",
          author: "Chainwit.",
          license: "CC BY 4.0",
        },
        videos: [
          { youtubeId: "twMobEGVEbY", title: "Linh hồn ẩm thực cố đô: Bún bò Huế lên tầm di sản", channel: "VTV4" },
          {
            youtubeId: "6vxZj7TN5C8",
            title: "Bún bò Huế: Từ món ăn đời thường đến di sản văn hóa phi vật thể",
            channel: "Báo và Phát thanh, Truyền hình Huế",
          },
        ],
        place: { name: "Chợ Đông Ba", query: "Chợ Đông Ba Huế" },
        eatQuery: "bún bò Huế tại thành phố Huế",
        source: {
          title: "Báo Tiền Phong",
          url: "https://tienphong.vn/bun-bo-hue-me-luc-tu-mon-an-duoc-dua-vao-danh-muc-di-san-van-hoa-phi-vat-the-post1757849.tpo",
        },
      },
      {
        id: "com-hen",
        name: { vi: "Cơm hến", en: "Baby clam rice" },
        summary: {
          vi: "Cơm nguội trộn hến, tóp mỡ, đậu phộng, rau sống và mắm ruốc, thường ăn rất cay.",
          en: "Cool rice tossed with baby clams, pork crackling, peanuts, herbs and shrimp paste, usually very spicy.",
        },
        photo: {
          file: "Lễ hội ẩm thực Cửa Việt th4n2023 đặc sản cơm hến Vĩ Dạ (1).jpg",
          author: "Phương Huy",
          license: "CC BY-SA 4.0",
        },
        videos: [
          { youtubeId: "phfMedoJ2aQ", title: "Cơm hến dân dã xứ Huế", channel: "Báo và Phát thanh, Truyền hình Huế" },
          { youtubeId: "wWJ2_aTRYtA", title: "Món cơm hến ngon đúng điệu Huế", channel: "S Vietnam" },
        ],
        place: { name: "Cồn Hến", query: "Cồn Hến Huế" },
        eatQuery: "cơm hến tại thành phố Huế",
        source: { title: "VnExpress", url: "https://vnexpress.net/thoi-su/4-mon-dac-san-o-hue-4050217.html" },
      },
      {
        id: "banh-beo-nam-loc",
        name: { vi: "Bánh bèo, nậm, lọc", en: "Bèo, nậm and lọc cakes" },
        summary: {
          vi: "Ba loại bánh nhỏ có tôm: bánh bèo hấp trong chén, bánh nậm gói lá chuối và bánh lọc bột sắn trong, dai.",
          en: "Three small shrimp cakes: bèo steamed in little cups, nậm wrapped in banana leaf, and chewy, clear tapioca lọc.",
        },
        photo: { file: "Bánh nậm - Huế (2024)02.jpg", author: "Chainwit.", license: "CC BY 4.0" },
        videos: [
          {
            youtubeId: "kQv06xytrFs",
            title: "Lần đầu tiên diễn ra hội thi làm bánh bèo, nậm, lọc truyền thống Huế",
            channel: "Vietnam Plus",
          },
          {
            youtubeId: "ysp7Ems31GE",
            title: "Làng nghề bánh bèo nậm lọc Đức Bưu Huế",
            channel: "Festival nghề truyền thống Huế",
          },
        ],
        eatQuery: "bánh bèo nậm lọc tại thành phố Huế",
        source: { title: "Vietnam.travel", url: "https://vietnam.travel/jp/node/862" },
      },
      {
        id: "banh-khoai",
        name: { vi: "Bánh khoái", en: "Bánh khoái" },
        summary: {
          vi: "Bánh bột gạo chiên giòn với tôm, thịt và giá, ăn kèm vả, khế, rau sống và nước chấm từ đậu phộng, gan heo.",
          en: "A crisp rice-flour pancake with shrimp, pork and bean sprouts, eaten with fig, starfruit, herbs and a peanut and liver sauce.",
        },
        photo: {
          file: "Banh Khoai (4265580561).jpg",
          author: "Charles Haynes",
          license: "CC BY-SA 2.0",
        },
        videos: [
          {
            youtubeId: "Nwo-b57tVig",
            title: "Huế - Miền ký ức (Tập 5): Bánh khoái",
            channel: "Báo và Phát thanh, Truyền hình Huế",
          },
        ],
        eatQuery: "bánh khoái tại thành phố Huế",
        source: { title: "Vietnam.travel", url: "https://vietnam.travel/jp/node/862" },
      },
      {
        id: "che-hue",
        name: { vi: "Chè Huế", en: "Huế sweet soups" },
        summary: {
          vi: "Món ngọt có nhiều loại, từ đậu đến hạt sen, bán ở quán nhỏ và gánh hàng.",
          en: "Sweet soups in many varieties, from beans to lotus seed, sold at small shops and street stalls.",
        },
        photo: {
          file: "Lễ hội ẩm thực Cửa Việt th4n2023 đặc sản món chè Huế (1).jpg",
          author: "Phương Huy",
          license: "CC BY-SA 4.0",
        },
        videos: [
          {
            youtubeId: "qRSmBpz2HJw",
            title: "Các món chè Huế và những quán ngon bạn nên thử",
            channel: "Báo và Phát thanh, Truyền hình Huế",
          },
        ],
        eatQuery: "chè Huế tại thành phố Huế",
      },
      {
        id: "me-xung",
        name: { vi: "Mè xửng", en: "Sesame candy" },
        summary: {
          vi: "Kẹo mạch nha dẻo với đậu phộng, phủ mè, thường được mua làm quà.",
          en: "Chewy malt candy with peanuts and a sesame coat, often bought as a gift.",
        },
        videos: [
          {
            youtubeId: "pFWP5CYptE4",
            title: "Huế nghề xưa - nghề nay: Nghề làm mè xửng",
            channel: "Báo và Phát thanh, Truyền hình Huế",
          },
        ],
        place: { name: "Chợ Đông Ba", query: "Chợ Đông Ba Huế" },
        eatQuery: "mè xửng Huế tại thành phố Huế",
      },
    ],
  },
];

export function getCultureTopic(id: string): CultureTopic | undefined {
  return cultureTopics.find((topic) => topic.id === id);
}

export const mapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const earthUrl = (query: string) =>
  `https://earth.google.com/web/search/${encodeURIComponent(query)}`;

export const photoUrl = (photo: CulturePhoto) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(photo.file)}?width=960`;

export const photoPageUrl = (photo: CulturePhoto) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.file.replace(/ /g, "_"))}`;
