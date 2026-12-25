export interface AdsCampaign {
  id: string;
  name: string;
  goal: string;
  brand: string;
  image: string;
  url?: string;
  content: string;
  metrics: { label: string; value: string }[];
  notes: { label: string; text: string }[];
}

// Số liệu lấy từ Trình quản lý quảng cáo, khoảng ngày 01/05/2026 - 24/12/2026
export const adsCampaigns: AdsCampaign[] = [
  {
    id: 'camp-du-thuyen-21-5',
    name: 'Mess Du thuyền - 21/5',
    goal: 'Mục tiêu: Tin nhắn',
    brand: 'HappyBook Du Thuyền',
    image: '/ads/camp-du-thuyen-21-5.jpg',
    url: 'https://www.facebook.com/100065020270290/posts/1400245772152752/',
    content: '5 mức giá 5 phong cách! Đâu là chiếc du thuyền ăn buffet trên sông Sài Gòn dành cho bạn?',
    metrics: [
      { label: 'Lượt nhắn tin', value: '1.319' },
      { label: 'Chi phí / tin nhắn', value: '22.891đ' },
      { label: 'CTR (tất cả)', value: '6,90%' },
      { label: 'Đã chi tiêu', value: '30,2 triệu' },
      { label: 'Ngân sách / ngày', value: '200.000đ' },
      { label: 'Người tiếp cận', value: '83.846' }
    ],
    notes: [
      { label: 'Chọn content', text: 'Khách đặt du thuyền thường phân vân vì có quá nhiều tàu và nhiều mức giá. Vì vậy mình chọn video so sánh các du thuyền với nhau, để khách biết tàu nào hợp với mình rồi nhắn tin hỏi đặt.' },
      { label: 'Key set ads', text: 'Làm mới video liên tục trong cùng một camp. Khách luôn thấy nội dung mới, còn camp vẫn giữ được những gì đã học về tệp khách.' }
    ]
  },
  {
    id: 'camp-website',
    name: 'Tương tác website - Du thuyền',
    goal: 'Mục tiêu: Lượt xem trang đích',
    brand: 'HappyBook Du Thuyền',
    image: '/ads/camp-website.jpg',
    url: 'https://www.facebook.com/100065020270290/posts/1529900912520570/',
    content: 'Bật mí cách đặt du thuyền siêu hời?! Bạn không nên bỏ lỡ.',
    metrics: [
      { label: 'Lượt xem trang đích', value: '3.618' },
      { label: 'Chi phí / lượt xem', value: '522đ' },
      { label: 'CTR (vào liên kết)', value: '5,55%' },
      { label: 'Đã chi tiêu', value: '1,89 triệu' },
      { label: 'Ngân sách / ngày', value: '50.000đ' },
      { label: 'Người tiếp cận', value: '44.423' }
    ],
    notes: [
      { label: 'Chọn content', text: 'Nhiều gia đình muốn đi du thuyền nhưng chưa biết đặt sao cho đúng và được giá tốt. Mình chọn video giải đáp thắc mắc này, rồi mời khách vào website để xem chi tiết từng tàu.' },
      { label: 'Key set ads', text: 'Chọn đúng mục tiêu. Mình tối ưu theo người thật sự mở và xem trang, không chạy theo lượt click, nên ngân sách nhỏ vẫn mang về lượt truy cập chất lượng.' }
    ]
  },
  {
    id: 'camp-visa-chau-au',
    name: 'Mess Visa Châu Âu - 7/8',
    goal: 'Mục tiêu: Khách hàng tiềm năng',
    brand: 'HappyBook Visa',
    image: '/ads/camp-visa-chau-au.jpg',
    content: 'Hộ chiếu trắng, công việc tự do vẫn đậu visa Pháp. Nhiều người nghĩ hồ sơ như vậy rất khó xin visa Châu Âu.',
    metrics: [
      { label: 'Khách tiềm năng', value: '128' },
      { label: 'Chi phí / khách', value: '69.985đ' },
      { label: 'CTR (tất cả)', value: '4,26%' },
      { label: 'Đã chi tiêu', value: '8,96 triệu' },
      { label: 'Ngân sách / ngày', value: '150.000đ' },
      { label: 'Người tiếp cận', value: '23.386' }
    ],
    notes: [
      { label: 'Chọn content', text: 'Người có hộ chiếu trắng hoặc làm việc tự do thường nghĩ mình khó đậu visa Châu Âu. Mình chọn kể lại một hồ sơ thật đã đậu, để khách có hoàn cảnh tương tự tin là mình cũng có cơ hội và nhắn tin nhờ tư vấn.' },
      { label: 'Key set ads', text: 'Tối ưu theo khách hàng tiềm năng thay vì số tin nhắn. Visa cần tư vấn kỹ, nên mình ưu tiên người có nhu cầu thật hơn là người chỉ hỏi cho biết.' }
    ]
  },
  {
    id: 'camp-du-thuyen-25-11',
    name: 'Mess Du thuyền - 25/11',
    goal: 'Mục tiêu: Tin nhắn',
    brand: 'HappyBook Du Thuyền',
    image: '/ads/camp-du-thuyen-25-11.jpg',
    url: 'https://www.facebook.com/100065020270290/posts/1528398709337457/',
    content: '5 du thuyền sông Sài Gòn "hot" nhất hiện nay! Đâu là du thuyền phù hợp với bạn?',
    metrics: [
      { label: 'Lượt nhắn tin', value: '123' },
      { label: 'Chi phí / tin nhắn', value: '31.602đ' },
      { label: 'CTR (tất cả)', value: '5,41%' },
      { label: 'Đã chi tiêu', value: '3,89 triệu' },
      { label: 'Ngân sách / ngày', value: '150.000đ' },
      { label: 'Người tiếp cận', value: '13.060' }
    ],
    notes: [
      { label: 'Chọn content', text: 'Cuối năm nhiều người tìm chỗ đi chơi nhưng ngại tự tìm hiểu từng tàu. Mình chọn video gợi ý những du thuyền được quan tâm nhất và kết bằng một câu hỏi, để khách dễ mở lời nhắn tin.' },
      { label: 'Key set ads', text: 'Kế thừa cách set đã chạy tốt ở camp trước và chỉ thay góc content. Nhờ vậy camp mới không phải thử lại từ đầu.' }
    ]
  }
];
