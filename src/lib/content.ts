export type ContentItem = { title:string; slug:string; category:string; excerpt:string; image:string; date?:string; details?:string[] };
export const materialItems: ContentItem[] = [
  {title:'Gỗ óc chó',slug:'go-oc-cho',category:'Wood',excerpt:'Vẻ đẹp trầm ấm, đường vân mềm mại và độ bền vượt thời gian.',image:'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1500&q=85'},
  //{title:'Đá tự nhiên',slug:'da-tu-nhien',category:'Stone',excerpt:'Mỗi phiến đá mang một cấu trúc nguyên bản, độc nhất cho không gian.',image:'https://images.unsplash.com/photo-1595515106969-1ce29566ff31?auto=format&fit=crop&w=1500&q=85'},
  {title:'Kim loại hoàn thiện',slug:'kim-loai-hoan-thien',category:'Metal',excerpt:'Những điểm nhấn đồng, thép và nhôm được xử lý thủ công tinh xảo.',image:'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1500&q=85'}
];
export const workItems: ContentItem[] = [
  {title:'The Garden Villa',slug:'the-garden-villa',category:'Villa',excerpt:'Một không gian sống mở, kết nối sâu sắc cùng thiên nhiên.',image:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1500&q=85',details:['300m²','Đông Anh, Hà Nội','2024']},
  {title:'Penthouse Lumière',slug:'penthouse-lumiere',category:'Penthouse',excerpt:'Sự cân bằng tinh tế giữa ánh sáng, vật liệu và nhịp sống đô thị.',image:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1500&q=85',details:['280m²','Hồ Chí Minh','2024']},
  {title:'The Harmony House',slug:'the-harmony-house',category:'House',excerpt:'Ngôi nhà yên bình được thiết kế cho những khoảnh khắc quây quần.',image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=85',details:['180m²','Vũng Tàu','2023']},
  {title:'Skyline Penthouse',slug:'skyline-penthouse',category:'Penthouse',excerpt:'Tầm nhìn thành phố được chuyển hóa thành một trải nghiệm sống ấm áp.',image:'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1500&q=85',details:['250m²','Hồ Chí Minh','2024']}
];
export const postItems: ContentItem[] = [
  {title:'10 Xu hướng nội thất nổi bật năm 2024',slug:'xu-huong-noi-that-2024',category:'Inspiration',date:'12.05.2024',excerpt:'Những chuyển động đáng chú ý trong ngôn ngữ thiết kế nội thất đương đại.',image:workItems[0].image},
  {title:'Gỗ óc chó: Vẻ đẹp vượt thời gian',slug:'go-oc-cho-ve-dep-vuot-thoi-gian',category:'Materials',date:'28.04.2024',excerpt:'Khám phá lý do gỗ óc chó luôn là lựa chọn của những không gian tinh tế.',image:workItems[1].image},
  {title:'Japandi – Sự cân bằng giữa tối giản và ấm áp',slug:'phong-cach-japandi',category:'Style',date:'15.04.2024',excerpt:'Một góc nhìn về triết lý sống nhẹ nhàng và có chủ đích.',image:workItems[2].image},
  {title:'Chi phí hoàn thiện nội thất biệt thự năm 2024',slug:'chi-phi-noi-that-biet-thu',category:'Guide',date:'03.04.2024',excerpt:'Các hạng mục cần cân nhắc để lập ngân sách đúng ngay từ đầu.',image:workItems[3].image}
];
export const services = ['Thiết kế nội thất','Thi công trọn gói','Sản xuất nội thất','Tư vấn vật liệu'];
