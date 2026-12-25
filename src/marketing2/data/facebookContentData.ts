import { FacebookBrandShowcase } from '../types/portfolio.ts';

export const facebookContentBrands: FacebookBrandShowcase[] = [
  // 1. NHA KHOA WILSON
  {
    id: 'wilson',
    name: 'Nha khoa Wilson',
    category: 'Nha khoa & Răng hàm mặt 5 sao',
    logo: '/brands/wilson.jpg',
    roles: [
      'Viết kịch bản',
      'Phỏng vấn khách hàng',
      'Tham gia ghi hình',
      'Brief edit video',
      'Viết caption',
      'Brief thiết kế'
    ],
    strategy: 'Nha khoa Wilson định hướng hình ảnh theo phong cách sang trọng, chuẩn 5 sao. Để tăng sự tin tưởng và tạo sự kết nối với khách hàng trong ngành nha khoa, thay vì đi theo hướng content bác sĩ chia sẻ kiến thức quen thuộc, mình xây dựng kịch bản theo hướng chân thật, để khách hàng tự chia sẻ chính câu chuyện của mình.',
    colorScheme: 'pink',
    reels: [
      {
        id: 'wilson-reel-1',
        url: 'https://www.facebook.com/reel/1081079129816071',
        title: 'Khoảnh khắc tuyệt vời của Wilson là được mang đến nụ cười trọn vẹn cho khách hàng',
        description: 'Khoảnh khắc xúc động khi trao tặng nụ cười mới và sự tự tin rạng rỡ cho khách hàng.',
        thumbnail: '/facebook-posts/reels/wilson-reel-1.jpg',
        tag: ''
      },
      {
        id: 'wilson-reel-2',
        url: 'https://www.facebook.com/reel/1348835589111645',
        title: 'Cô chú nào có gặp tình trạng như chú Bé thì nhanh chóng đi trồng Implant để có hàm răng chắc khỏe nhé',
        description: 'Lắng nghe tâm sự chân thành từ khách hàng thực tế sau hành trình trồng răng Implant an toàn.',
        thumbnail: '/facebook-posts/reels/wilson-reel-2.jpg',
        tag: ''
      },
      {
        id: 'wilson-reel-3',
        url: 'https://www.facebook.com/reel/1478697306338116',
        title: 'Niềng răng có bồ là thật - Hành trình thăng hạng nhan sắc cùng Nha khoa Wilson',
        description: 'Góc nhìn trẻ trung, gần gũi về câu chuyện niềng răng mắc cài và sự thay đổi diện mạo bất ngờ.',
        thumbnail: '/facebook-posts/reels/wilson-reel-3.jpg',
        tag: ''
      },
      {
        id: 'wilson-reel-4',
        url: 'https://www.facebook.com/reel/485705944058855',
        title: 'Nhổ bỏ "siêu cầu răng sứ" và quá trình cấy 4 trụ Implant - Khách Hàng Anh Tuấn (47 tuổi)',
        description: 'Trực quan quá trình cấy ghép Implant không đau, giúp phục hồi chức năng ăn nhai hoàn hảo.',
        thumbnail: '/facebook-posts/reels/wilson-reel-4.jpg',
        tag: ''
      }
    ],
    posts: [
      {
        id: 'wilson-post-1',
        url: 'https://www.facebook.com/nhakhoawilson/posts/pfbid0myUP7s23FymsWP7zsY5dNTawctwwniruJNnqgTTxrzTo9RQz5Nm5nRtQdNjdC67cl',
        title: 'TRỒNG IMPLANT - ĂN NHAI THOẢI MÁI, TẬN HƯỞNG TUỔI GIÀ',
        excerpt: 'Một vị khách hàng lớn tuổi đến thăm khám tại Wilson có chia sẻ rằng: “Lúc trước nhìn ông/bà không có răng ăn nhai vẫn thấy bình thường lắm, nhưng tới khi mình bị mất răng mới thấy khổ sở thế nào...” Trồng răng Implant giúp khôi phục khả năng ăn nhai trọn vẹn và an tâm tận hưởng cuộc sống.',
        image: '/facebook-posts/wilson-post-1.jpg',
        imageRatio: 1,
        tag: '',
        date: 'Nha khoa Wilson Dentistry'
      },
      {
        id: 'wilson-post-2',
        url: 'https://www.facebook.com/nhakhoawilson/posts/pfbid02jBjp7p68PJwPTsDB7hYzPU5GbqsmPj8Dwn8ihefknNDKcfxYwq8RvaoWdK93VbUGl',
        title: 'CẤY GHÉP IMPLANT CHO NỤ CƯỜI THÊM TRỌN VẸN',
        excerpt: 'Nhiều người vẫn thường ví von câu “Ăn được, ngủ được là tiên”. Nghe tưởng chừng đơn giản nhưng với nhiều cô chú lớn tuổi, có một hàm răng chắc khỏe là niềm mong mỏi lớn nhất sau nhiều năm hy sinh cho gia đình.',
        image: '/facebook-posts/wilson-post-2.jpg',
        imageRatio: 1,
        tag: '',
        date: 'Nha khoa Wilson Dentistry'
      },
      {
        id: 'wilson-post-3',
        url: 'https://www.facebook.com/nhakhoawilson/posts/pfbid02brNBXf34EA8MiVCxJkJGhZEi5bjonMDGKUiZDBA95stTzHP9XAXt1najZFPxH5Utl',
        title: 'MỘT NĂM NỖ LỰC, KIẾN TẠO VÀ TỰ HÀO CÙNG NHA KHOA WILSON',
        excerpt: 'Một năm qua cùng nhau nỗ lực, kiến thức, kinh nghiệm và trải nghiệm thì cũng kha khá rồi, bức tranh Wilson cũng dần đa sắc màu hơn nhờ sự gắn kết của nhiều mảnh ghép riêng biệt mang nhiều tâm huyết và tình yêu nghề.',
        image: '/facebook-posts/wilson-post-3.jpg',
        imageRatio: 1.5,
        tag: '',
        date: 'Nha khoa Wilson Dentistry'
      }
    ]
  },

  // 2. NHÀ IN COLORBOOK
  {
    id: 'colorbook',
    name: 'Nhà in Colorbook',
    category: 'In ấn cưới & Photobook lâu đời',
    logo: '/brands/colorbook.jpg',
    roles: [
      'Viết kịch bản',
      'Quay video',
      'Brief edit video'
    ],
    strategy: 'Colorbook, một thương hiệu in ấn lâu đời trong ngành cưới. Với “đề bài” là đưa sản phẩm gần hơn với tệp khách lẻ trẻ tuổi, mình đề xuất hướng nội dung hài dí dỏm. Tuyến nội dung này giúp thương hiệu dễ tiếp cận tới khách hàng và đưa sản phẩm tới khách hàng dễ dàng hơn.',
    colorScheme: 'matcha',
    reels: [
      {
        id: 'colorbook-reel-1',
        url: 'https://www.facebook.com/reel/1138963877139965',
        title: 'Muốn ghép nhiều ảnh Colorbook hỗ trợ, cà da chỉnh sáng xử lý giùm luôn - Ảnh cổng cưới 60x90',
        description: 'Chỉ cần dâu rể chốt đơn Ảnh Cổng size 60x90cm trở lên là tụi em MIỄN PHÍ thiết kế cho mình nha!',
        thumbnail: '/facebook-posts/reels/colorbook-reel-1.jpg',
        tag: ''
      },
      {
        id: 'colorbook-reel-2',
        url: 'https://www.facebook.com/reel/2175264512807015',
        title: 'Đặt Album cưới tặng phí thiết kế còn được quà mang về? Tin được không?',
        description: 'Phải tin chớ, bởi vì tại Colorbook rất nhiều chương trình ưu đãi hấp dẫn đang chờ đón mọi người!',
        thumbnail: '/facebook-posts/reels/colorbook-reel-2.jpg',
        tag: ''
      },
      {
        id: 'colorbook-reel-3',
        url: 'https://www.facebook.com/reel/26151428594448072',
        title: 'Ảnh Nam Châm Khung Nhôm - Không chỉ là ảnh cổng mà còn là một hệ tư tưởng phong cách sống',
        description: 'Dòng sản phẩm khung ảnh nam châm cao cấp, tháo lắp thông minh tiện lợi cho căn hộ hiện đại.',
        thumbnail: '/facebook-posts/reels/colorbook-reel-3.jpg',
        tag: ''
      },
      {
        id: 'colorbook-reel-4',
        url: 'https://www.facebook.com/reel/1382261839106616',
        title: 'Cuối tháng tụi em review sản phẩm hết mình, bất chấp mọi thứ để chạy KPIs',
        description: 'Tuyến nội dung hài hước bắt trend viral giúp kéo lượng lớn khách trẻ ghé thăm showroom xem mẫu.',
        thumbnail: '/facebook-posts/reels/colorbook-reel-4.jpg',
        tag: ''
      }
    ],
    posts: []
  },

  // 3. NGÀNH CƯỚI (CILOVE BRIDAL)
  {
    id: 'cilove',
    name: 'Ngành cưới (CiLove Bridal)',
    category: 'Váy cưới thiết kế & Dịch vụ cưới cao cấp',
    logo: '/brands/cilove.jpg',
    roles: [
      'Viết kịch bản',
      'Tham gia ghi hình',
      'Brief edit video',
      'Viết caption',
      'Tìm source ảnh',
      'Brief thiết kế'
    ],
    strategy: '',
    colorScheme: 'pink',
    reels: [
      {
        id: 'cilove-reel-1',
        url: 'https://www.facebook.com/reel/1028113658588698',
        title: 'Mẫu váy best choice cho các tín đồ yêu vẻ đẹp kiêu sa - BST Blooming mùa cưới 2024',
        description: 'Thiết kế ấn tượng thuộc BST Blooming dành tặng riêng các nàng dâu trong mùa cưới.',
        thumbnail: '/facebook-posts/reels/cilove-reel-1.jpg',
        tag: ''
      },
      {
        id: 'cilove-reel-2',
        url: 'https://www.facebook.com/reel/8676782289006818',
        title: 'Chiều lòng các nàng dâu yêu thích phong cách sang trọng chuẩn style Châu Âu - Thiết kế Eternity',
        description: 'Mẫu váy khiến nàng trở thành tâm điểm của mọi ánh nhìn với vẻ đẹp thanh lịch và quyến rũ khó cưỡng.',
        thumbnail: '/facebook-posts/reels/cilove-reel-2.jpg',
        tag: ''
      },
      {
        id: 'cilove-reel-3',
        url: 'https://www.facebook.com/reel/496043716652570',
        title: 'Thiết kế Shimmering Dress ngọt ngào trong BST Fall In Love - CiLove Bridal',
        description: 'Từng chi tiết ren được đính kết tỉ mỉ trên nền vải lấp lánh, hớp hồn người xem ngay từ ánh nhìn đầu tiên.',
        thumbnail: '/facebook-posts/cilove-reel-3.jpg',
        tag: ''
      },
      {
        id: 'cilove-reel-4',
        url: 'https://www.facebook.com/reel/1577929242790918',
        title: 'Nhiều deal chụp cưới siêu hot chỉ có trong phiên livestream LoveNote & BST Váy CiLove',
        description: 'Phiên livestream đặc biệt đem lại hàng chục lượt đăng ký gói chụp ảnh cưới và thuê váy cưới cao cấp.',
        thumbnail: '/facebook-posts/reels/cilove-reel-4.jpg',
        tag: ''
      }
    ],
    posts: [
      {
        id: 'cilove-post-1',
        url: 'https://www.facebook.com/cilovebridal/posts/pfbid09s8hgsTGwRGQtxF2G5eUQpABRYUS2Yb3HC4ybHW6WN6HCeZboW7U4wFqYC4d38oLl',
        title: 'KIỆT TÁC THANH LỊCH CHO NÀNG DÂU KIÊU SA',
        excerpt: 'Thiết kế A-line xòe nhẹ giúp tôn vòng eo thon gọn, tạo hiệu ứng đôi chân dài và phù hợp với nhiều dáng người. Tà váy thướt tha kết hợp hoa 3D đính kết thủ công tinh xảo mang lại vẻ đẹp thanh tao tuyệt đối.',
        image: '/facebook-posts/cilove-post-1.jpg',
        tag: '',
        date: 'CiLove Bridal'
      },
      {
        id: 'cilove-post-2',
        url: 'https://www.facebook.com/share/p/18nFB8FCZp/',
        title: 'VẺ ĐẸP KIÊU HÃNH VÀ TINH KHÔI TRONG NGÀY TRỌNG ĐẠI',
        excerpt: 'Mỗi đường cắt may, từng lớp voan lụa đều được chăm chút tỉ mỉ để tôn lên vẻ rạng rỡ của cô dâu trong khoảnh khắc thiêng liêng nhất của cuộc đời.',
        image: '/facebook-posts/cilove-post-2.jpg',
        tag: '',
        date: 'CiLove Bridal'
      },
      {
        id: 'cilove-post-3',
        url: 'https://www.facebook.com/share/p/1EikNK75Jg/',
        title: 'PHONG CÁCH CHỤP ẢNH CƯỚI THANH LỊCH VƯỢT THỜI GIAN',
        excerpt: 'Tone màu ấm áp, nhẹ nhàng theo chuẩn gu cưới hiện đại. Không màu mè phô trương, sự tự nhiên trong ánh mắt và nụ cười mới là điều giữ lại mãi theo năm tháng.',
        image: '/facebook-posts/cilove-post-3.jpg',
        tag: '',
        date: 'CiLove Bridal'
      },
      {
        id: 'cilove-post-4',
        url: 'https://www.facebook.com/share/p/1GxJFTdCij/',
        title: 'TRẢI NGHIỆM THỬ VÁY CƯỚI 1:1 CÙNG STYLIST CHUYÊN NGHIỆP',
        excerpt: 'Đến với CiLove, nàng dâu sẽ được tư vấn tận tâm phom dáng váy phù hợp nhất với vóc dáng, không gian tiệc cưới và concept chụp ảnh mong muốn.',
        image: '/facebook-posts/cilove-post-4.jpg',
        tag: '',
        date: 'CiLove Bridal'
      }
    ]
  },

  // 4. NGÀNH YẾN SÀO (YẾN SÀO YẾN HUỲNH)
  {
    id: 'yenhuynh',
    name: 'Ngành Yến Sào (Yến Sào Yến Huỳnh)',
    category: 'Yến chưng tươi nguyên bản & Quà tặng sức khỏe',
    logo: '/brands/yen-huynh.jpg',
    roles: [
      'Viết kịch bản',
      'Tham gia ghi hình',
      'Brief edit video',
      'Viết caption',
      'Tìm source ảnh',
      'Brief thiết kế'
    ],
    strategy: '',
    colorScheme: 'matcha',
    reels: [
      {
        id: 'yenhuynh-reel-1',
        url: 'https://www.facebook.com/reel/1144096304159588',
        title: 'Hé lộ quy trình chưng yến tươi thơm ngon, chuẩn vị tại Yến Huỳnh - 12+ vị yến chưng hấp dẫn',
        description: 'Từng công đoạn đều được chăm chút tỉ mỉ, đảm bảo phương châm Vị Yến Việt Nguyên Bản.',
        thumbnail: '/facebook-posts/reels/yenhuynh-reel-1.jpg',
        tag: ''
      }
    ],
    posts: [
      {
        id: 'yenhuynh-post-1',
        url: 'https://www.facebook.com/yensaoyenhuynh/posts/pfbid02xq5NnpBH2gAtjJgJ1zAFVjQ2APf9n4THmiga1tV73EhSRMv7Gw1eyzNq1srvJByAl',
        title: 'YẾN CHƯNG TƯƠI THƠM NÓNG GIÁ CHỈ TỪ 6X',
        excerpt: 'Nhiều người vẫn nghĩ yến sào là món xa xỉ, khó mua. Nhưng thực ra, tại Yến Huỳnh thức uống bổ dưỡng này đã trở nên vô cùng thân thuộc, giao nóng hổi trong 45-60 phút đến tận tay khách hàng.',
        image: '/facebook-posts/yenhuynh-post-1.jpg',
        tag: '',
        date: 'Yến sào Yến Huỳnh'
      },
      {
        id: 'yenhuynh-post-2',
        url: 'https://www.facebook.com/yensaoyenhuynh/posts/pfbid0g2GVM2K7qN29rPBipVRCrvYXVQtcj72BKm2wh6L62rDArsMUGfuEZHpCJRqw5qYAl',
        title: 'YẾN SÀO YẾN HUỲNH - VỊ YẾN VIỆT NGUYÊN BẢN',
        excerpt: 'Nếu bạn đang tìm một món quà sức khỏe thật ý nghĩa, hoặc đơn giản muốn bồi bổ cho những người thân yêu - hãy thử trải nghiệm yến sào nguyên chất tại Yến Huỳnh với nguyên liệu tuyển chọn khắt khe.',
        image: '/facebook-posts/yenhuynh-post-2.jpg',
        tag: '',
        date: 'Yến sào Yến Huỳnh'
      },
      {
        id: 'yenhuynh-post-3',
        url: 'https://www.facebook.com/yensaoyenhuynh/posts/pfbid028fGDtAYmUpAV8PeMZ96uKV7EQtBDo7JDEpx1D3Ch5NzzbWmEKcd66Vf2cj8DN857l',
        title: 'YẾN CHƯNG TƯƠI - SỨC KHỎE CHO CON, THƯ THÁI CHO MẸ',
        excerpt: 'Hành trình làm mẹ là vô vàn yêu thương, nhưng mẹ luôn trăn trở liệu con đã đủ dinh dưỡng, đề kháng có vững vàng. Yến tươi chưng đường phèn là giải pháp dinh dưỡng thanh mát và an tâm.',
        image: '/facebook-posts/yenhuynh-post-3.jpg',
        imageRatio: 1.5,
        tag: '',
        date: 'Yến sào Yến Huỳnh'
      }
    ]
  }
];
