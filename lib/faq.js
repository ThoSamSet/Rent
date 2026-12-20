/**
 * FAQ content, carried over from the old site (branch v2.0, lib/faq/content.js).
 * Answers are trusted static HTML written by the site owner.
 * Questions about plans, prices and options were removed on 2026-12-20: those are being reworked.
 */

/** @type {{ id: string; label: string; items: { id: string; question: string; answerHtml: string }[] }[]} */
export const FAQ_CATEGORIES = [
  {
    "id": "service",
    "label": "Dịch vụ & ai phù hợp",
    "items": [
      {
        "id": "tour-or-rent",
        "question": "Camp Nhà Thỏ là dịch vụ cho thuê hay tour ghép?",
        "answerHtml": "<p>Camp Nhà Thỏ <strong>không phải tour ghép</strong> và cũng không đơn thuần là cho thuê.</p><p>Mô hình hoạt động là <strong>chia sẻ đồ camping</strong> kết hợp đưa đón và hỗ trợ setup cho chuyến đi của bạn.</p><p>Bạn và nhóm của mình <strong>đi riêng</strong>, không ghép chung với khách khác.</p>"
      },
      {
        "id": "solo-small-group",
        "question": "Tôi đi một mình hoặc nhóm nhỏ có được không?",
        "answerHtml": "<p>Hoàn toàn được.</p><p>Camp Nhà Thỏ phù hợp cho:</p><ul><li>Đi một mình</li><li>Couple</li><li>Nhóm bạn nhỏ, gia đình ít người</li></ul><p>Lịch trình linh hoạt theo nhu cầu của bạn.</p>"
      },
      {
        "id": "short-stay-tourists",
        "question": "Khách du lịch chỉ ở Nhật trong thời gian ngắn có sử dụng được dịch vụ Camp Nhà Thỏ không?",
        "answerHtml": "<p>Có.</p><p><span class=\"no-break\">Camp Nhà Thỏ</span> vẫn hỗ trợ khách du lịch ngắn ngày tại Nhật Bản.</p><p>Bạn chỉ cần cho chúng mình biết thời gian lưu trú và ngày mong muốn đi camping, <span class=\"no-break\">Camp Nhà Thỏ</span> sẽ tư vấn lịch trình phù hợp và hỗ trợ từ đưa đón, chuẩn bị đồ camp đến trải nghiệm camping cùng tụi mình.</p>"
      },
      {
        "id": "pickup-areas",
        "question": "Camp Nhà Thỏ nhận đón trả khách ở khu vực nào?",
        "answerHtml": "<p>Hiện tại, tụi mình nhận khách tại:</p><ul><li>Tokyo</li><li>Saitama</li><li>Kanagawa</li></ul><p>Nếu bạn ở khu vực khác, vui lòng liên hệ để được tư vấn thêm.</p>"
      },
      {
        "id": "privacy",
        "question": "Tính riêng tư trong lúc camping được đảm bảo như thế nào?",
        "answerHtml": "<p>Vì lý do an toàn và để nhóm bạn có không gian riêng, tụi mình <strong>không ở trực tiếp trong bãi</strong> cùng các bạn.</p><p>Nếu có sự cố hoặc thắc mắc, bạn liên hệ ngay với Camp Nhà Thỏ.</p><p>Tuy nhiên, Camp Nhà Thỏ cam kết:</p><ul><li>Không quay/chụp khi chưa được đồng ý</li><li>Không đăng hình, video nếu bạn không cho phép</li><li>Không chia sẻ thông tin cho bên thứ ba</li></ul><p>Sự thoải mái và quyền riêng tư của bạn luôn được tôn trọng.</p>"
      },
      {
        "id": "first-time-camping",
        "question": "Tôi chưa từng đi camping, có phù hợp không?",
        "answerHtml": "<p>Rất phù hợp.</p><p>Tụi mình sẽ:</p><ul><li>Chuẩn bị đầy đủ đồ</li><li>Hướng dẫn dựng lều</li><li>Chỉ cách dùng bếp, đèn, thiết bị</li></ul><p>Bạn không cần kinh nghiệm trước.</p>"
      },
      {
        "id": "kids-elderly",
        "question": "Có mang theo trẻ nhỏ hoặc người lớn tuổi được không?",
        "answerHtml": "<p>Tụi mình nhận <strong>trẻ em từ 6 tuổi trở lên</strong>, đi cùng bố mẹ. Trẻ em được tính như một người trong nhóm.</p><p>Hiện tại <strong>chưa nhận trẻ dưới 6 tuổi</strong> để đảm bảo an toàn.</p><p>Người lớn tuổi đi được.</p>"
      },
      {
        "id": "pets",
        "question": "Có mang theo thú cưng được không?",
        "answerHtml": "<p>Hiện tại Camp Nhà Thỏ <strong>chưa nhận thú cưng</strong>.</p><p>Lý do là đồ camping được dùng chung cho nhiều nhóm, và có khách bị dị ứng lông thú.</p>"
      }
    ]
  },
  {
    "id": "booking",
    "label": "Đặt lịch & thanh toán",
    "items": [
      {
        "id": "cancel-reschedule",
        "question": "Nếu tôi muốn đổi ngày hoặc huỷ chuyến thì sao?",
        "answerHtml": "<p>Bạn có thể điều chỉnh lịch trình nếu thông báo trước ít nhất 1 tuần và lịch mới vẫn còn khả dụng.</p><p>Đội ngũ Camp Nhà Thỏ luôn cố gắng hỗ trợ linh hoạt để chuyến đi của bạn được diễn ra trọn vẹn nhất.</p><p>Trong trường hợp cần huỷ chuyến, một khoản phí chuẩn bị dịch vụ sẽ được áp dụng, do các hạng mục chuẩn bị và giữ chỗ đã được sắp xếp từ trước.</p>"
      },
      {
        "id": "how-to-book",
        "question": "Cách đặt lịch như thế nào?",
        "answerHtml": "<p>Bạn có thể:</p><ul><li>Nhắn tin fanpage Facebook / Tiktok</li></ul>"
      },
      {
        "id": "deposit",
        "question": "Có cần đặt cọc không?",
        "answerHtml": "<p>Không cần đặt cọc.</p><p>Chỉ cần cung cấp link Facebook cá nhân của các thành viên.</p>"
      },
      {
        "id": "payment-timing",
        "question": "Thời gian thanh toán?",
        "answerHtml": "<p>Thanh toán <strong>bằng tiền mặt trước khi khởi hành</strong>.</p>"
      },
      {
        "id": "book-early",
        "question": "Tôi cần đặt lịch trước bao lâu?",
        "answerHtml": "<p>Bạn nên <strong>liên hệ càng sớm càng tốt</strong> để:</p><ul><li>Giữ được bãi đẹp</li><li>Chủ động lịch trình</li><li>Tránh tình trạng hết chỗ</li></ul><p>Đặc biệt vào mùa cao điểm,<br />việc đặt sớm là rất cần thiết.</p>"
      }
    ]
  },
  {
    "id": "travel",
    "label": "Di chuyển & xe",
    "items": [
      {
        "id": "car-charging",
        "question": "Có thể sạc thiết bị trên xe không?",
        "answerHtml": "<p>Có.</p><p>Tụi mình có <strong>sạc trên xe</strong> để:</p><ul><li>Sạc điện thoại</li><li>Máy ảnh</li><li>Đèn chiếu sáng</li></ul>"
      },
      {
        "id": "car-amenities",
        "question": "Trong lúc di chuyển, trên xe có những tiện nghi gì?",
        "answerHtml": "<p>Camp Nhà Thỏ sử dụng xe hơi với <strong>nội thất cao cấp</strong>, bao gồm:</p><ul><li>Ghế da cao cấp</li><li>Sưởi ghế tất cả các vị trí</li><li>Cửa sổ trời panorama toàn cảnh</li><li>Hệ thống âm thanh vòm 13 loa công suất lớn</li><li>Tự do mở nhạc theo yêu cầu<br />(qua màn hình tablet hoặc Bluetooth)</li><li>Cổng sạc Type-C & Lightning</li><li>Nước uống và đồ ăn vặt miễn phí</li></ul><p>Mang đến trải nghiệm di chuyển <strong>thoải mái và thư giãn</strong>.</p>"
      },
      {
        "id": "luggage-rules",
        "question": "Có quy định về hành lý mang theo không?",
        "answerHtml": "<p>Có.</p><p>Để đảm bảo không gian thoải mái, Camp Nhà Thỏ quy định:</p><ul><li>Chỉ mang <strong>balo kích thước vừa phải</strong></li><li><strong>Không sử dụng vali</strong></li></ul><p>Điều này giúp:</p><ul><li>Sắp xếp gọn gàng</li><li>Di chuyển thuận tiện</li><li>Sinh hoạt thoải mái hơn</li></ul><p><strong>Lưu ý về đồ ăn:</strong></p><p>Vui lòng báo trước số lượng đồ ăn mang theo.</p>"
      },
      {
        "id": "no-carpool",
        "question": "Camp Nhà Thỏ có nhận ghép xe hoặc ghép chuyến không?",
        "answerHtml": "<p>Hiện tại, Camp Nhà Thỏ <strong>chưa hỗ trợ ghép xe hoặc nối chuyến</strong><br />(ví dụ: bạn tự đi xe riêng rồi tập trung tại bãi camp).</p><p>Lý do:</p><ul><li>Số lượng đồ camping chỉ phục vụ tối đa <strong>4 người</strong></li><li>Bãi cắm trại có <strong>quy định giới hạn số người, số xe</strong></li><li>Đảm bảo chất lượng trải nghiệm cho từng nhóm</li></ul>"
      }
    ]
  },
  {
    "id": "camp",
    "label": "Tại bãi camp",
    "items": [
      {
        "id": "rabbit-sleep",
        "question": "Thỏ có ngủ chung lều với tụi mình không?",
        "answerHtml": "<p>Không.</p><p>Các bạn ngủ trong <strong>lều riêng</strong>. Vì lý do an toàn và riêng tư, tụi mình <strong>không ở trực tiếp trong bãi</strong> cùng các bạn.</p><p>Nếu có sự cố hoặc thắc mắc trong đêm, bạn liên hệ ngay với Camp Nhà Thỏ.</p>"
      },
      {
        "id": "evening-activities",
        "question": "Buổi tối có hoạt động gì?",
        "answerHtml": "<p>Tuỳ sở thích của nhóm, ví dụ:</p><ul><li>Đốt lửa, ăn uống</li><li>Chơi Nintendo Switch</li><li>Chụp ảnh đêm</li><li>Nghe nhạc, trò chuyện</li></ul>"
      },
      {
        "id": "photo-support",
        "question": "Có hỗ trợ chụp ảnh không?",
        "answerHtml": "<p>Có.</p><p>Camp Nhà Thỏ sử dụng <strong>Fujifilm X-T5</strong> để:</p><ul><li>Chụp ảnh kỷ niệm</li><li>Ảnh couple</li><li>Ảnh nhóm</li></ul><p><em>*Lưu ý: tụi mình không nhận retouch hoặc chỉnh màu.</em></p>"
      },
      {
        "id": "hours-rules",
        "question": "Có quy định về giờ giấc không?",
        "answerHtml": "<p><strong>Giờ di chuyển:</strong></p><p>Không quá cứng nhắc, linh hoạt theo nhóm nhưng vẫn đảm bảo an toàn.</p><p><strong>Giờ sinh hoạt tại bãi camp:</strong></p><p>Tuỳ quy định từng bãi,<br />Camp Nhà Thỏ xin phép quy định <strong>tắt lửa lúc 22:00</strong>.</p>"
      },
      {
        "id": "night-temperature",
        "question": "Nhiệt độ ban đêm tại bãi camp thường khoảng bao nhiêu?",
        "answerHtml": "<p>Ban đêm tại bãi camp thường <strong>rất lạnh</strong>, có thể xuống quanh mức <strong>0°C</strong><br />hoặc thấp hơn tuỳ thời điểm.</p><p>Để giữ ấm, Camp Nhà Thỏ đã chuẩn bị đầy đủ:</p><ul><li>Lò sưởi dầu công suất lớn (6kW)</li><li>Bếp củi</li><li>Túi ngủ</li><li>Chăn lông</li></ul><p>Bạn có thể yên tâm nghỉ ngơi thoải mái.</p>"
      },
      {
        "id": "tent-temperature",
        "question": "Nhiệt độ bên trong lều khoảng bao nhiêu?",
        "answerHtml": "<p>Khi nhiệt độ ngoài trời ở mức âm, nhiệt độ trong lều vẫn duy trì <strong>ổn định khoảng 10°C</strong>,<br />đủ ấm để nghỉ ngơi nhờ các thiết bị giữ nhiệt.</p>"
      },
      {
        "id": "shower-onsen",
        "question": "Tại bãi camp có chỗ tắm không?",
        "answerHtml": "<p>Tuỳ bãi camp sẽ <strong>có hoặc không có khu tắm</strong>.</p><p>Ngoài ra, bạn có thể lựa chọn đi <strong>onsen</strong> gần khu vực camping.</p><p>Camp Nhà Thỏ sẽ <strong>đưa bạn đi miễn phí</strong>,<br />chi phí onsen bạn tự thanh toán riêng.</p>"
      },
      {
        "id": "toilets",
        "question": "Nhà vệ sinh ở bãi thế nào? Ban đêm đi có tối không?",
        "answerHtml": "<p>Bãi nào tụi mình chọn cũng có <strong>nhà vệ sinh sạch sẽ</strong>, đa số là kiểu Nhật hiện đại.</p><p>Tuỳ bãi, từ trại đi bộ tới nhà vệ sinh mất vài phút. Tụi mình để sẵn <strong>đèn pin / đèn đeo trán</strong> để bạn đi lại ban đêm.</p>"
      },
      {
        "id": "wildlife",
        "question": "Ở bãi có gấu, côn trùng hay động vật hoang dã không?",
        "answerHtml": "<p>Tụi mình chỉ chọn <strong>bãi có người quản lý</strong>, theo dõi cảnh báo động vật của địa phương và <strong>đổi bãi nếu cần</strong>.</p><p>Mùa ấm thường có muỗi và côn trùng, bạn nhớ <strong>tự mang thuốc chống muỗi / côn trùng</strong>.</p><p>Buổi tối trước khi ngủ, đồ ăn được cất vào hộp kín để không thu hút thú rừng.</p>"
      },
      {
        "id": "firewood",
        "question": "Tôi có cần chuẩn bị củi không?",
        "answerHtml": "<p>Không cần.</p><p>Camp Nhà Thỏ đã chuẩn bị sẵn <strong>khoảng 1 bó củi</strong>.</p>"
      },
      {
        "id": "grill-rules",
        "question": "Tôi có được nướng đồ ăn trên bếp củi không?",
        "answerHtml": "<p>Có.</p><p>Tuy nhiên, vì lý do sức khoẻ, bạn vui lòng:</p><ul><li>Chỉ nướng khi <strong>có than hồng</strong></li><li><strong>Không nướng trực tiếp khi còn củi cháy</strong><br />(vì khói nhiều, không tốt cho sức khoẻ)</li></ul>"
      },
      {
        "id": "wifi",
        "question": "Có internet/WiFi không?",
        "answerHtml": "<p>Không.</p><p>Camp Nhà Thỏ <strong>không còn cung cấp WiFi</strong>.</p><p>Bạn có thể dùng 4G/5G trên điện thoại, nhưng do bãi camp thường nằm trên núi,<br /><strong>sóng có thể yếu</strong> hơn bình thường.</p>"
      },
      {
        "id": "sports",
        "question": "Tôi có thể chơi các môn thể thao như cầu lông, đá cầu không?",
        "answerHtml": "<p>Được.</p><p>Tuy nhiên, bạn vui lòng <strong>tự mang theo dụng cụ</strong>.</p>"
      },
      {
        "id": "tent-setup",
        "question": "Tôi có cần tham gia dựng và thu dọn lều không?",
        "answerHtml": "<p>Có.</p><p>Để đúng tinh thần <strong>trải nghiệm camping</strong>,<br />Camp Nhà Thỏ mong muốn bạn <strong>cùng tham gia</strong>:</p><ul><li>Dựng lều</li><li>Tháo lều</li><li>Thu dọn đồ</li></ul><p>Tụi mình sẽ <strong>hỗ trợ và hướng dẫn đầy đủ</strong>,<br />bạn có thể yên tâm.</p>"
      },
      {
        "id": "equipment-rules",
        "question": "Có quy định về sử dụng đồ không?",
        "answerHtml": "<p>Có:</p><ul><li>Sử dụng cẩn thận</li><li>Không làm hư hỏng</li><li>Báo ngay nếu có sự cố</li></ul>"
      },
      {
        "id": "special-setup",
        "question": "Có hỗ trợ setup đặc biệt không?",
        "answerHtml": "<p>Hiện tại <strong>chưa hỗ trợ setup đặc biệt</strong>,</p><p>nhưng bạn có thể liên hệ để được tư vấn thêm.</p>"
      },
      {
        "id": "damage-policy",
        "question": "Nếu lỡ làm bẩn hoặc hỏng đồ thì sao?",
        "answerHtml": "<p>Trong trường hợp xảy ra sự cố,<br />bạn vui lòng <strong>liên hệ với tụi mình sớm nhất</strong> để kiểm tra tình trạng.</p><ul><li>Nếu hư hỏng nhẹ → xử lý nội bộ</li><li>Nếu hư hỏng nặng, <strong>chi phí sửa chữa trên 5,000 yên</strong><br />→ bạn vui lòng <strong>bồi thường toàn bộ chi phí sửa chữa</strong></li></ul><p>Mọi trường hợp sẽ được trao đổi rõ ràng, minh bạch.</p>"
      }
    ]
  },
  {
    "id": "food",
    "label": "Đồ ăn & mang theo",
    "items": [
      {
        "id": "own-gear",
        "question": "Tôi có thể mang đồ camping riêng không?",
        "answerHtml": "<p>Có, để tránh bị thất lạc đồ, vui lòng liên hệ đồ bạn muốn mang cho tụi mình trước.</p>"
      },
      {
        "id": "supermarket-stop",
        "question": "Trên đường đi có thể ghé siêu thị mua đồ không?",
        "answerHtml": "<p>Được.</p><p>Camp Nhà Thỏ luôn <strong>hỗ trợ dừng siêu thị</strong> để bạn mua đồ theo nhu cầu.</p>"
      },
      {
        "id": "what-to-bring",
        "question": "Tôi cần tự chuẩn bị những gì?",
        "answerHtml": "<p>Bạn chỉ cần mang:</p><ul><li>Quần áo cá nhân</li><li>Đồ ăn, thức uống nhẹ</li><li>Đồ dùng cá nhân</li></ul><p>Mọi đồ camping đã có sẵn.</p>"
      }
    ]
  },
  {
    "id": "other",
    "label": "Khác",
    "items": [
      {
        "id": "trip-duration",
        "question": "Thời gian đi trong bao lâu?",
        "answerHtml": "<p>Hiện tại Camp Nhà Thỏ chỉ hỗ trợ chuyến <strong>2 ngày 1 đêm</strong>.</p><p>Tụi mình <strong>chưa nhận đi trong ngày</strong> hoặc các lịch trình theo yêu cầu khác.</p>"
      },
      {
        "id": "bad-weather",
        "question": "Thời tiết xấu có đi được không?",
        "answerHtml": "<p>Nếu mưa nhỏ vẫn có thể đi.</p><p>Nếu thời tiết xấu, tụi mình sẽ:</p><ul><li>Tư vấn đổi lịch</li><li>Hoàn tiền / dời lịch theo thoả thuận</li></ul><p>An toàn luôn được ưu tiên.</p>"
      },
      {
        "id": "winter-snow",
        "question": "Mùa đông có tuyết thì có đi không?",
        "answerHtml": "<p>Có. Mùa đông tụi mình vẫn nhận đặt, nhưng sẽ <strong>chọn bãi ít tuyết</strong> như vùng gần biển hoặc vùng thấp.</p><p>Nếu tuyết rơi dày hoặc đường bị đóng, tụi mình sẽ <strong>dời lịch miễn phí</strong>.</p>"
      },
      {
        "id": "sightseeing",
        "question": "Có đưa đi tham quan, chụp ảnh quanh khu vực camp không?",
        "answerHtml": "<p>Tuỳ thời gian và thời tiết,</p><p>tụi mình có thể dẫn bạn đi tham quan gần đó.</p>"
      },
      {
        "id": "outside-fuji",
        "question": "Camp Nhà Thỏ có nhận camping ngoài khu vực núi Phú Sĩ không?",
        "answerHtml": "<p>Hoàn toàn có thể.</p><p>Hiện tại, tụi mình hỗ trợ camping tại:</p><ul><li>Kanagawa</li><li>Saitama</li><li>Tây Tokyo</li><li>Chiba</li><li>Gunma</li><li>Và các khu vực lân cận khác</li></ul><p>Bạn chỉ cần nhắn địa điểm mong muốn,<br />tụi mình sẽ tư vấn chi tiết.</p>"
      },
      {
        "id": "social-media-photos",
        "question": "Khách có được sử dụng hình ảnh của Camp Nhà Thỏ để đăng lên mạng xã hội không?",
        "answerHtml": "<p>Có. Khách được phép sử dụng hình ảnh chụp trong quá trình sử dụng dịch vụ của Camp Nhà Thỏ để đăng lên mạng xã hội.</p><p>Tuy nhiên, vui lòng che mặt, biển số xe và các thông tin nhạy cảm như lịch trình di chuyển, vị trí chính xác hoặc thông tin cá nhân của người khác để đảm bảo quyền riêng tư và an toàn cho tất cả mọi người.</p>"
      }
    ]
  }
];
