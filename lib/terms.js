/**
 * Điều khoản dịch vụ (bản nháp, chờ chủ web duyệt và bổ sung).
 * Nguồn: trang Hỏi đáp và CNT_ProjectKnowledge/DichVu_CampNhaTho.md.
 * Mỗi mục là một đoạn văn; mục có `list` thì hiện thêm danh sách gạch đầu dòng.
 */

export const TERMS_UPDATED = '20/12/2026';

export const TERMS_INTRO =
  'Những điều dưới đây giúp hai bên hiểu rõ nhau trước khi lên đường. Khi đặt lịch với Camp Nhà Thỏ, bạn và các thành viên trong nhóm đồng ý với các điều khoản này.';

export const TERMS = [
  {
    id: 'dich-vu',
    title: 'Về dịch vụ',
    items: [
      {
        text: 'Camp Nhà Thỏ là dịch vụ camping share: tụi mình chia sẻ đồ camping, đưa đón và hỗ trợ dựng trại cho chuyến đi của nhóm bạn. Đây không phải tour ghép và cũng không phải dịch vụ cho thuê đồ đơn thuần.',
      },
      { text: 'Mỗi chuyến chỉ có nhóm của bạn. Tụi mình không ghép xe, không ghép chuyến với khách khác.' },
      { text: 'Hiện tụi mình chỉ nhận chuyến 2 ngày 1 đêm, chưa nhận đi trong ngày.' },
      {
        text: 'Tụi mình đón và trả khách ở Tokyo, Saitama và Kanagawa. Khu vực khác vui lòng liên hệ để được tư vấn.',
      },
    ],
  },
  {
    id: 'dat-lich',
    title: 'Đặt lịch',
    items: [
      { text: 'Bạn đặt lịch bằng cách nhắn tin cho Camp Nhà Thỏ qua Messenger.' },
      {
        text: 'Lịch được xác nhận khi hai bên đã thống nhất ngày đi, số người, điểm đón và tổng chi phí trong tin nhắn.',
      },
      {
        text: 'Không cần đặt cọc. Khi đặt lịch, bạn cung cấp giúp tụi mình link Facebook cá nhân của từng thành viên trong nhóm.',
      },
      { text: 'Mùa cao điểm bãi đẹp hết chỗ nhanh, bạn nên liên hệ càng sớm càng tốt.' },
    ],
  },
  {
    id: 'thanh-toan',
    title: 'Chi phí và thanh toán',
    items: [
      { text: 'Tổng chi phí được báo rõ trước khi bạn xác nhận đặt lịch.' },
      { text: 'Bạn thanh toán bằng tiền mặt trước khi khởi hành.' },
      {
        text: 'Các khoản sau không nằm trong chi phí chuyến đi và do bạn tự thanh toán:',
        list: [
          'Đồ ăn, thức uống mua thêm ở siêu thị trên đường đi.',
          'Vé onsen. Tụi mình đưa bạn tới onsen gần bãi miễn phí.',
        ],
      },
    ],
  },
  {
    id: 'doi-huy',
    title: 'Đổi lịch và huỷ chuyến',
    items: [
      {
        text: 'Bạn có thể đổi ngày nếu báo trước ít nhất 1 tuần và ngày mới vẫn còn chỗ.',
      },
      {
        text: 'Nếu bạn huỷ chuyến, một khoản phí chuẩn bị dịch vụ sẽ được áp dụng, vì đồ, xe và chỗ ở bãi đã được sắp xếp và giữ từ trước. Phí huỷ chuyến cố định là 15,000 yên.',
      },
      {
        text: 'Nếu bạn đến muộn hoặc không thể có mặt đúng giờ đón, vui lòng báo cho Camp Nhà Thỏ để tụi mình điều chỉnh giờ giấc.',
      },
      {
        text: 'Nếu tụi mình phải huỷ chuyến vì lý do từ phía Camp Nhà Thỏ, tụi mình sẽ báo sớm nhất có thể và cùng bạn chọn ngày khác hoặc hoàn lại số tiền đã thanh toán.',
      },
    ],
  },
  {
    id: 'thoi-tiet',
    title: 'Thời tiết',
    items: [
      { text: 'Mưa nhỏ chuyến đi vẫn diễn ra bình thường.' },
      {
        text: 'Khi thời tiết xấu, tụi mình sẽ báo trước và tư vấn dời lịch. Việc hoàn tiền hoặc dời lịch được hai bên thống nhất theo từng trường hợp.',
      },
      {
        text: 'Mùa đông tụi mình chọn bãi ít tuyết. Nếu tuyết rơi dày hoặc đường bị đóng, chuyến đi được dời lịch miễn phí.',
      },
      { text: 'Quyết định đi hay dời luôn ưu tiên an toàn của cả nhóm.' },
    ],
  },
  {
    id: 'thanh-vien',
    title: 'Thành viên trong nhóm',
    items: [
      {
        text: 'Mỗi nhóm tối đa 4 người. Nếu nhóm bạn đông hơn, vui lòng liên hệ trực tiếp để được tư vấn.',
      },
      {
        text: 'Tụi mình nhận trẻ em từ 6 tuổi trở lên, đi cùng bố mẹ. Trẻ em được tính như một người trong nhóm. Hiện chưa nhận trẻ dưới 6 tuổi.',
      },
      { text: 'Người lớn tuổi đi được. Bạn vui lòng báo trước nếu có thành viên cần lưu ý về sức khoẻ.' },
      { text: 'Hiện chưa nhận thú cưng, vì đồ được dùng chung cho nhiều nhóm và có khách bị dị ứng lông thú.' },
    ],
  },
  {
    id: 'hanh-ly',
    title: 'Hành lý và đồ mang theo',
    items: [
      { text: 'Mỗi người mang một balo vừa phải. Không dùng vali.' },
      { text: 'Vui lòng báo trước số lượng đồ ăn mang theo để tụi mình sắp xếp chỗ trên xe.' },
      { text: 'Nếu muốn mang đồ camping riêng, bạn báo trước để tránh thất lạc.' },
    ],
  },
  {
    id: 'tai-bai',
    title: 'Tại bãi cắm trại',
    items: [
      { text: 'Cả nhóm tuân theo nội quy của từng bãi, kể cả giờ yên lặng ban đêm và quy định phân loại rác.' },
      { text: 'Lửa trại tắt lúc 22:00.' },
      {
        text: 'Chỉ nướng đồ ăn khi bếp củi đã thành than hồng, không nướng khi củi còn cháy.',
      },
      {
        text: 'Bạn cùng tham gia dựng lều, tháo lều và thu dọn đồ. Tụi mình hướng dẫn và hỗ trợ từ đầu đến cuối.',
      },
      {
        text: 'Vì lý do an toàn và để nhóm bạn có không gian riêng, tụi mình không ở trực tiếp trong bãi cùng các bạn. Nếu có sự cố hoặc thắc mắc, bạn liên hệ ngay với Camp Nhà Thỏ.',
      },
      {
        text: 'Khi có cảnh báo về động vật hoang dã, thời tiết hoặc tình trạng bãi, tụi mình có thể đổi bãi hay điều chỉnh lịch trình để giữ an toàn cho nhóm.',
      },
    ],
  },
  {
    id: 'thuoc-la-ruou-bia',
    title: 'Thuốc lá, rượu bia và tiếng ồn',
    items: [
      { text: 'Không hút thuốc và không uống rượu bia trên xe.' },
      { text: 'Không hút thuốc tại bãi cắm trại.' },
      { text: 'Tại bãi, rượu bia chỉ được uống trong giờ quy định.' },
      { text: 'Không làm ồn, để giữ yên tĩnh cho nhóm mình và các nhóm cắm trại xung quanh.' },
    ],
  },
  {
    id: 'do-dung',
    title: 'Sử dụng đồ và hư hỏng',
    items: [
      { text: 'Bạn dùng đồ cẩn thận và báo ngay cho tụi mình khi có sự cố.' },
      {
        text: 'Hư hỏng nhẹ được xử lý nội bộ. Nếu hư hỏng nặng, chi phí sửa chữa trên 5,000 yên, bạn vui lòng bồi thường toàn bộ chi phí sửa chữa.',
      },
      { text: 'Mọi trường hợp đều được trao đổi rõ ràng với bạn trước khi xử lý.' },
    ],
  },
  {
    id: 'hinh-anh',
    title: 'Hình ảnh và quyền riêng tư',
    items: [
      {
        text: 'Tụi mình không quay, chụp khi chưa được bạn đồng ý, không đăng hình hay video nếu bạn không cho phép, và không chia sẻ thông tin của bạn cho bên thứ ba.',
      },
      {
        text: 'Tụi mình chụp ảnh kỷ niệm cho nhóm khi bạn muốn, nhưng không nhận retouch hay chỉnh màu ảnh.',
      },
      {
        text: 'Bạn được đăng ảnh chụp trong chuyến lên mạng xã hội. Vui lòng che mặt, biển số xe và các thông tin nhạy cảm như lịch trình, vị trí chính xác.',
      },
    ],
  },
  {
    id: 'trach-nhiem',
    title: 'Trách nhiệm',
    items: [
      { text: 'Bạn tự giữ đồ cá nhân và vật có giá trị trong suốt chuyến đi.' },
      {
        text: 'Camp Nhà Thỏ không chịu trách nhiệm khi xảy ra các sự cố như tai nạn, chấn thương, mất mát hay hư hỏng đồ cá nhân trong chuyến đi.',
      },
    ],
  },
  {
    id: 'thay-doi',
    title: 'Thay đổi điều khoản',
    items: [
      {
        text: 'Camp Nhà Thỏ có thể cập nhật các điều khoản này. Chuyến đi của bạn áp dụng bản điều khoản tại thời điểm bạn xác nhận đặt lịch.',
      },
    ],
  },
];
