/**
 * DỮ LIỆU CÁC KÊNH TIKTOK XÂY DỰNG TỪ CON SỐ 0
 * Dữ liệu số liệu thực tế (lượt xem, lượt tim, bình luận) được cập nhật chính xác từ TikTok
 */

export interface TikTokVideoItem {
  id: string;
  url?: string;
  title: string;
  tag?: string;
  type?: 'viral' | 'sales' | 'inbound' | 'vlog';
  thumbnail: string;
  /** File video lưu trên web, phát thẳng không cần khung của TikTok */
  videoSrc?: string;
  views?: string;
  likes?: string;
  comments?: string;
}

export interface TikTokVideoGroup {
  groupName: string;
  videos: TikTokVideoItem[];
}

export interface TikTokChannel {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  channelScreenshot: string;
  url: string;
  followers: string;
  likes: string;
  following: string;
  bio: string;
  timeframe: string;
  roles: string[];
  strategy: string;
  highlightMetric: string;
  colorScheme: 'pink' | 'matcha';
  groups: TikTokVideoGroup[];
}

/** Mục chỉ hiện video, không có thông tin kênh */
export interface VideoCollection {
  id: string;
  name: string;
  colorScheme: 'pink' | 'matcha';
  videos: TikTokVideoItem[];
}

export const tiktokChannelsData: TikTokChannel[] = [
  {
    "id": "trum-visa-trung-quoc",
    "name": "Trùm Visa Trung Quốc",
    "handle": "@happybook.visatrungquoc",
    "avatar": "/brands/happybook.jpg",
    "channelScreenshot": "/channels/channel_visatrungquoc.jpg",
    "url": "https://www.tiktok.com/@happybook.visatrungquoc",
    "followers": "5.193",
    "likes": "80.9K",
    "following": "0",
    "bio": "HappyBook Visa • Chuyên tư vấn visa Trung Quốc - HongKong. Inbox trực tiếp tại TikTok hoặc liên hệ 0.9.0.2.7.6.7.7.1.5",
    "timeframe": "5/2025 - 5/2026",
    "roles": [
      "Định hướng tuyến nội dung kênh",
      "Viết content",
      "Làm VJ kênh",
      "Edit video"
    ],
    "strategy": "Nhận thấy tiềm năng từ thị trường visa Trung Quốc, mình xây dựng kênh với hai tuyến nội dung chủ lực: thông tin nóng và bán hàng. Nội dung viral giúp thu hút đúng tệp khách hàng và tăng độ nhận diện; nội dung bán hàng tiếp tục khơi gợi nhu cầu và thúc đẩy chuyển đổi.",
    "highlightMetric": "Gần 200 tin nhắn tự nhiên mỗi tháng",
    "colorScheme": "pink",
    "groups": [
      {
        "groupName": "Video Viral",
        "videos": [
          {
            "id": "7509492482032323847",
            "url": "https://www.tiktok.com/@happybook.visatrungquoc/video/7509492482032323847",
            "title": "Lần đầu nhập cảnh Trung Quốc thì đừng bỏ qua video này nhé 🥰",
            "tag": "Viral",
            "type": "viral",
            "thumbnail": "/tiktok-thumbs/7509492482032323847.jpg",
            "videoSrc": "/tiktok-videos/7509492482032323847.mp4",
            "views": "336.7K",
            "likes": "24.4K",
            "comments": "246"
          },
          {
            "id": "7528035489178340616",
            "url": "https://www.tiktok.com/@happybook.visatrungquoc/video/7528035489178340616",
            "title": "Lấy chồng Trung Quốc, SƯỚNG hay KHỔ?",
            "tag": "Viral",
            "type": "viral",
            "thumbnail": "/tiktok-thumbs/7528035489178340616.jpg",
            "videoSrc": "/tiktok-videos/7528035489178340616.mp4",
            "views": "80.3K",
            "likes": "6.5K",
            "comments": "116"
          },
          {
            "id": "7523241260308598024",
            "url": "https://www.tiktok.com/@happybook.visatrungquoc/video/7523241260308598024",
            "title": "Bạn có đang hiểu lầm về 3 sự thật này tại Trung Quốc?",
            "tag": "Viral",
            "type": "viral",
            "thumbnail": "/tiktok-thumbs/7523241260308598024.jpg",
            "videoSrc": "/tiktok-videos/7523241260308598024.mp4",
            "views": "82.5K",
            "likes": "3.3K",
            "comments": "29"
          }
        ]
      },
      {
        "groupName": "Video Bán Hàng",
        "videos": [
          {
            "id": "7507619030430141703",
            "url": "https://www.tiktok.com/@happybook.visatrungquoc/video/7507619030430141703",
            "title": "Mấy bà chuẩn bị lấy chồng Trung Quốc nhưng còn phân vân không biết chọn loại visa nào thì xem ngay video nhé 🥰",
            "tag": "Bán Hàng",
            "type": "sales",
            "thumbnail": "/tiktok-thumbs/7507619030430141703.jpg",
            "videoSrc": "/tiktok-videos/7507619030430141703.mp4",
            "views": "36.9K",
            "likes": "1.8K",
            "comments": "32"
          },
          {
            "id": "7579207025867951378",
            "url": "https://www.tiktok.com/@happybook.visatrungquoc/video/7579207025867951378",
            "title": "Chị em sắp du lịch Trung Quốc xem hết video này để chọn loại visa phù hợp nhé!",
            "tag": "Bán Hàng",
            "type": "sales",
            "thumbnail": "/tiktok-thumbs/7579207025867951378.jpg",
            "videoSrc": "/tiktok-videos/7579207025867951378.mp4",
            "views": "47.8K",
            "likes": "1.2K",
            "comments": "58"
          },
          {
            "id": "7523142347803151634",
            "url": "https://www.tiktok.com/@happybook.visatrungquoc/video/7523142347803151634",
            "title": "Visa dán nhiều thủ tục phức tạp 👉 Visa đoàn là chân ái cho chuyến đi lịch Trung Quốc sắp tới của bạn 🥰",
            "tag": "Bán Hàng",
            "type": "sales",
            "thumbnail": "/tiktok-thumbs/7523142347803151634.jpg",
            "videoSrc": "/tiktok-videos/7523142347803151634.mp4",
            "views": "6K",
            "likes": "30",
            "comments": "53"
          },
          {
            "id": "7611566903655451922",
            "url": "https://www.tiktok.com/@happybook.visatrungquoc/video/7611566903655451922",
            "title": "Lưu ngay 3 mẹo đi Cung Yến Hàng Châu để có trải nghiệm tiệc cung đình đáng nhớ khi sang Trung Quốc nha.",
            "tag": "Bán Hàng",
            "type": "sales",
            "thumbnail": "/tiktok-thumbs/7611566903655451922.jpg",
            "videoSrc": "/tiktok-videos/7611566903655451922.mp4",
            "views": "13.3K",
            "likes": "283",
            "comments": "20"
          },
          {
            "id": "7574765286365187336",
            "url": "https://www.tiktok.com/@happybook.visatrungquoc/video/7574765286365187336",
            "title": "Từ 20/11/2025 Trung Quốc có yêu cầu nhập cảnh mới đối với diện visa du lịch L15 và L30",
            "tag": "Viral",
            "type": "viral",
            "thumbnail": "/tiktok-thumbs/7574765286365187336.jpg",
            "videoSrc": "/tiktok-videos/7574765286365187336.mp4",
            "views": "101.4K",
            "likes": "3.5K",
            "comments": "84"
          }
        ]
      }
    ]
  },
  {
    "id": "govietnam-happybook",
    "name": "Go VietNam with HappyBook",
    "handle": "@happybook.inbound",
    "avatar": "/brands/happybook.jpg",
    "channelScreenshot": "/channels/channel_happybook_inbound.jpg",
    "url": "https://www.tiktok.com/@happybook.inbound",
    "followers": "7.278",
    "likes": "36.4K",
    "following": "0",
    "bio": "Vietnam evisa & Airport Fast Track • Whatapp/Zalo: 0.9.0.9.3.7.6.4.2.1",
    "timeframe": "7/2025 - 3/2026",
    "roles": [
      "Định hướng tuyến nội dung kênh",
      "Viết content",
      "Edit video"
    ],
    "strategy": "Fast Track - Dịch vụ hỗ trợ ưu tiên xuất nhập cảnh tại sân bay, không phải sản phẩm mới, nhưng cách truyền thông trên thị trường vẫn chưa thực sự nổi bật. Mình đề xuất hướng nội dung gần gũi, đi thẳng vào những “nỗi đau” thực tế của khách hàng và biến một dịch vụ khá xa lạ trở nên dễ hiểu, dễ tiếp cận hơn. Từ con số 0, kênh trở thành một trong những kênh nổi bật về nội dung Fast Track.",
    "highlightMetric": "Gần 700 tin nhắn tự nhiên/tháng",
    "colorScheme": "matcha",
    "groups": [
      {
        "groupName": "Video Sản Phẩm & Dịch Vụ Fast Track Sân Bay",
        "videos": [
          {
            "id": "7547668459866541319",
            "url": "https://www.tiktok.com/@happybook.inbound/video/7547668459866541319",
            "title": "Cần dịch vụ đón tiễn ưu tiên sân bay 👉 Inbox Bách Khoa Hộ Chiếu ngay!",
            "tag": "Dịch Vụ",
            "type": "inbound",
            "thumbnail": "/tiktok-thumbs/7547668459866541319.jpg",
            "videoSrc": "/tiktok-videos/7547668459866541319.mp4",
            "views": "198.3K",
            "likes": "2.4K",
            "comments": "657"
          },
          {
            "id": "7584474947158854930",
            "url": "https://www.tiktok.com/@happybook.inbound/video/7584474947158854930",
            "title": "Đừng nói Fast Track là dịch vụ mồi chài hay trái phép khi bạn chưa sử dụng. Fast Track là dịch vụ hợp pháp giúp bạn có trải nghiệm bay trọn vẹn hơn",
            "tag": "Dịch Vụ",
            "type": "inbound",
            "thumbnail": "/tiktok-thumbs/7584474947158854930.jpg",
            "videoSrc": "/tiktok-videos/7584474947158854930.mp4",
            "views": "25.9K",
            "likes": "196",
            "comments": "55"
          },
          {
            "id": "7550173757961293064",
            "url": "https://www.tiktok.com/@happybook.inbound/video/7550173757961293064",
            "title": "Sợ xuất/nhập cảnh đông đúc 👉 Đặt Fast Track ngay!",
            "tag": "Dịch Vụ",
            "type": "inbound",
            "thumbnail": "/tiktok-thumbs/7550173757961293064.jpg",
            "videoSrc": "/tiktok-videos/7550173757961293064.mp4",
            "views": "45.2K",
            "likes": "337",
            "comments": "131"
          },
          {
            "id": "7552857971101863175",
            "url": "https://www.tiktok.com/@happybook.inbound/video/7552857971101863175",
            "title": "Đón người thân ở sân bay thì đặt ngay Fast Track bạn nhé!",
            "tag": "Dịch Vụ",
            "type": "inbound",
            "thumbnail": "/tiktok-thumbs/7552857971101863175.jpg",
            "videoSrc": "/tiktok-videos/7552857971101863175.mp4",
            "views": "26.7K",
            "likes": "254",
            "comments": "36"
          }
        ]
      }
    ]
  },
  {
    "id": "nguyen-nguyen",
    "name": "Nguyễn Nguyễn",
    "handle": "@nguyennguyeniuiu",
    "avatar": "/brands/nguyennguyen.jpg",
    "channelScreenshot": "/channels/channel_nguyennguyen.jpg",
    "url": "https://www.tiktok.com/@nguyennguyeniuiu",
    "followers": "1.259",
    "likes": "88.6K",
    "following": "25",
    "bio": "Plan B: Phép thuật winx en chan tíck • Contact for work: hiennguyen.ebba.neu@gmail.com",
    "timeframe": "6/2026 - 9/2026",
    "roles": [
      "Định hướng tuyến nội dung kênh",
      "Viết content",
      "Edit video"
    ],
    "strategy": "Từ trải nghiệm của Nguyễn Nguyễn, một người chơi cầu lông không chuyên, mình định hướng nội dung theo góc nhìn gần gũi, biến những câu chuyện rất đời thường trên sân cầu thành chất liệu thu hút người xem.",
    "highlightMetric": "Hơn 15 video viral & nhận booking có phí khi chưa đầy 1.000 followers",
    "colorScheme": "pink",
    "groups": [
      {
        "groupName": "Video Viral & Booking Nhãn Hàng Sân Cầu",
        "videos": [
          {
            "id": "7646019319406546194",
            "url": "https://www.tiktok.com/@nguyennguyeniuiu/video/7646019319406546194",
            "title": "Tui chọn đánh cầu lông sân máy lạnh vì Hoả Diệm Sơn nay đã có chi nhánh SG 😭🏸",
            "tag": "Viral",
            "type": "viral",
            "thumbnail": "/tiktok-thumbs/7646019319406546194.jpg",
            "videoSrc": "/tiktok-videos/7646019319406546194.mp4",
            "views": "476.2K",
            "likes": "15.6K",
            "comments": "146"
          },
          {
            "id": "7638968218714934546",
            "url": "https://www.tiktok.com/@nguyennguyeniuiu/video/7638968218714934546",
            "title": "Mọi người thích đánh cầu sân thường hay sân máy lạnh 💃🏻",
            "tag": "Viral",
            "type": "viral",
            "thumbnail": "/tiktok-thumbs/7638968218714934546.jpg",
            "videoSrc": "/tiktok-videos/7638968218714934546.mp4",
            "views": "133K",
            "likes": "3.7K",
            "comments": "105"
          },
          {
            "id": "7669439467001842952",
            "url": "https://www.tiktok.com/@nguyennguyeniuiu/video/7669439467001842952",
            "title": "Mọi người ăn uống gì trước lúc đi đánh cầu lông z, còn tui thì chọn 👉🏻",
            "tag": "Viral",
            "type": "viral",
            "thumbnail": "/tiktok-thumbs/7669439467001842952.jpg",
            "videoSrc": "/tiktok-videos/7669439467001842952.mp4",
            "views": "3.4M",
            "likes": "10.7K",
            "comments": "52"
          },
          {
            "id": "7669081597085322503",
            "url": "https://www.tiktok.com/@nguyennguyeniuiu/video/7669081597085322503",
            "title": "Mọi người đang chơi vợt nào z, newbie hơn 1 năm chơi cầu như tui nên đổi vợt nào thì ngon zị các lông thủ ơiiii",
            "tag": "Viral",
            "type": "viral",
            "thumbnail": "/tiktok-thumbs/7669081597085322503.jpg",
            "videoSrc": "/tiktok-videos/7669081597085322503.mp4",
            "views": "335.6K",
            "likes": "9.3K",
            "comments": "139"
          },
          {
            "id": "7665749926600592658",
            "url": "https://www.tiktok.com/@nguyennguyeniuiu/video/7665749926600592658",
            "title": "Các bác thấy món gì đầu tư là phí tiền khi chơi cầu lông zạa",
            "tag": "Viral",
            "type": "viral",
            "thumbnail": "/tiktok-thumbs/7665749926600592658.jpg",
            "videoSrc": "/tiktok-videos/7665749926600592658.mp4",
            "views": "314.1K",
            "likes": "11.9K",
            "comments": "134"
          },
          {
            "id": "7662787609327881490",
            "url": "https://www.tiktok.com/@nguyennguyeniuiu/video/7662787609327881490",
            "title": "Các bác mua đồ cầu lông hết bnhiu rùiii",
            "tag": "Viral",
            "type": "viral",
            "thumbnail": "/tiktok-thumbs/7662787609327881490.jpg",
            "videoSrc": "/tiktok-videos/7662787609327881490.mp4",
            "views": "178.9K",
            "likes": "7.6K",
            "comments": "175"
          },
          {
            "id": "7667966172469546258",
            "url": "https://www.tiktok.com/@nguyennguyeniuiu/video/7667966172469546258",
            "title": "Mng chơi cầu lông bao lâu rùi, chia sẻ kinh nghiệm cho newbie với nè",
            "tag": "Viral",
            "type": "viral",
            "thumbnail": "/tiktok-thumbs/7667966172469546258.jpg",
            "videoSrc": "/tiktok-videos/7667966172469546258.mp4",
            "views": "57.7K",
            "likes": "2.6K",
            "comments": "23"
          },
          {
            "id": "7672783496095517970",
            "url": "https://www.tiktok.com/@nguyennguyeniuiu/video/7672783496095517970",
            "title": "Đi đánh cầu lông ở sân máy lạnh sẽ như thế nàooo",
            "tag": "Viral",
            "type": "viral",
            "thumbnail": "/tiktok-thumbs/7672783496095517970.jpg",
            "videoSrc": "/tiktok-videos/7672783496095517970.mp4",
            "views": "114.2K",
            "likes": "3K",
            "comments": "51"
          }
        ]
      }
    ]
  }
];

export const videoCollections: VideoCollection[] = [
  {
    id: 'travel-vlog',
    name: 'Travel Vlog',
    colorScheme: 'matcha',
    videos: [
    {
      "id": "7683187313895050517",
      "url": "https://www.tiktok.com/@talitungtang/video/7683187313895050517",
      "title": "Lần đầu nhập cảnh Thái Lan bà nào lo lắng chưa biết chuẩn bị gì thì xem hết video nha",
      "tag": "Vlog",
      "type": "vlog",
      "thumbnail": "/tiktok-thumbs/7683187313895050517.jpg",
      "videoSrc": "/tiktok-videos/7683187313895050517.mp4",
      "views": "56.3K",
      "likes": "2.7K",
      "comments": "25"
    },
    {
      "id": "7664622564756573460",
      "url": "https://www.tiktok.com/@talitungtang/video/7664622564756573460",
      "title": "Du lịch Thái Lan, đi tự túc hay đi tour vui hơn. Xem hết vlog ngày 1 của Tali để biết nhoaaaa",
      "tag": "Vlog",
      "type": "vlog",
      "thumbnail": "/tiktok-thumbs/7664622564756573460.jpg",
      "videoSrc": "/tiktok-videos/7664622564756573460.mp4",
      "views": "38K",
      "likes": "1.7K",
      "comments": "33"
    },
    {
      "id": "7659057379027242261",
      "url": "https://www.tiktok.com/@talitungtang/video/7659057379027242261",
      "title": "Du lịch Thái Lan 3n3đ tốn bao nhiêu xiền",
      "tag": "Vlog",
      "type": "vlog",
      "thumbnail": "/tiktok-thumbs/7659057379027242261.jpg",
      "videoSrc": "/tiktok-videos/7659057379027242261.mp4",
      "views": "24.6K",
      "likes": "812",
      "comments": "30"
    },
    {
      "id": "7634537563453279509",
      "url": "https://www.tiktok.com/@talitungtang/video/7634537563453279509",
      "title": "Bình Hưng liệu có không đáng trải nghiệm như cđm hay nói. Cùng xem Tali ăn chơi gì tại Bình Hưng nha",
      "tag": "Vlog",
      "type": "vlog",
      "thumbnail": "/tiktok-thumbs/7634537563453279509.jpg",
      "videoSrc": "/tiktok-videos/7634537563453279509.mp4",
      "views": "33.5K",
      "likes": "608",
      "comments": "36"
    }
  ]
  },
  {
    id: 'trung-tam-ielts',
    name: 'Trung tâm IELTS',
    colorScheme: 'pink',
    videos: [
      {
        id: 'ielts-1',
        title: 'Phân biệt TRUE / FALSE / NOT GIVEN trong IELTS Reading',
        thumbnail: '/ielts-videos/posters/ielts-1.jpg',
        videoSrc: '/ielts-videos/ielts-1.mp4'
      },
      {
        id: 'ielts-2',
        title: 'Cách viết Overview trong IELTS Writing Task 1',
        thumbnail: '/ielts-videos/posters/ielts-2.jpg',
        videoSrc: '/ielts-videos/ielts-2.mp4'
      },
      {
        id: 'ielts-3',
        title: 'Câu hỏi thi thật IELTS Speaking Part 1 tháng 12',
        thumbnail: '/ielts-videos/posters/ielts-3.jpg',
        videoSrc: '/ielts-videos/ielts-3.mp4'
      },
      {
        id: 'ielts-4',
        title: 'Luyện nghe IELTS bằng Dictation và Shadowing',
        thumbnail: '/ielts-videos/posters/ielts-4.jpg',
        videoSrc: '/ielts-videos/ielts-4.mp4'
      }
    ]
  }
];
