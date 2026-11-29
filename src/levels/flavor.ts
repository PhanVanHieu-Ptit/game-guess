import type { LevelId } from '@/domain/levels/types';

/** Mỗi lời mời nối thẳng sang màn tiếp theo trong thứ tự chiến dịch. */
export const LEVEL_FLAVOR = {
  '2d-01': [
    'Cuốn sổ của ngoại biến mất sáng mùng Một. Bé út bảo đã thấy ai cầm nó, nhưng cả nhà tìm mãi chưa ra bé.',
    'Bé út ló đầu: “Con thấy một người ra bờ ao. Nhưng con chỉ kể cho người tìm được con thôi!”',
    'Ngoài ao chỉ có tôm, cá và một nhân chứng hay đi ngang. Ngoại cười: “Muốn hỏi chuyện nó, con phải hiểu chữ càng.”',
  ],
  '2d-02': [
    'Ngoài ao chỉ có tôm, cá và một nhân chứng hay đi ngang. Ngoại cười: “Muốn hỏi chuyện nó, con phải hiểu chữ càng.”',
    'Cua chỉ về phía ngõ: “Người ấy đi cùng một bé. Hai chân thôi, không phải tám chân như tui!”',
    'Bé út chạy theo người cầm sổ rồi mắc kẹt bên kia đường. Đưa bé về để nghe nốt câu chuyện.',
  ],
  '2d-03': [
    'Bé út chạy theo người cầm sổ rồi mắc kẹt bên kia đường. Đưa bé về để nghe nốt câu chuyện.',
    'Về tới nơi, bé thì thầm: “Con thấy tờ giấy kẹp trên cây xoài. Con thấp quá, với không tới.”',
    'Có góc giấy ló ra trong tán xoài. Bé nhất quyết phải hái xoài trước: “Không được bỏ phí đồ ăn của ngoại!”',
  ],
  '2d-04': [
    'Có góc giấy ló ra trong tán xoài. Bé nhất quyết phải hái xoài trước: “Không được bỏ phí đồ ăn của ngoại!”',
    'Trong giỏ có một dòng chữ: “Người gọi cả xóm dậy biết đường đi.” Anh gà trên mái vẫn đang ngủ.',
    'Anh gà là người duy nhất thấy cả xóm lúc bình minh. Nhưng trời còn tối với anh ấy thì đừng hòng hỏi chuyện.',
  ],
  '2d-05': [
    'Anh gà là người duy nhất thấy cả xóm lúc bình minh. Nhưng trời còn tối với anh ấy thì đừng hòng hỏi chuyện.',
    'Gà gáy một tiếng rồi khai: “Ngoại giấu lời nhắn bên ao. Mà ao hôm nay chẳng có con cá nào!”',
    'Ngoại đưa bạn tờ nhắn cuối: “Mang cá về, con sẽ có mảnh thư đầu tiên.” Bạn nhìn ao. Trống trơn.',
  ],
  '2d-06': [
    'Ngoại đưa bạn tờ nhắn cuối: “Mang cá về, con sẽ có mảnh thư đầu tiên.” Bạn nhìn ao. Trống trơn.',
    'Ngoại nhận giỏ, rút mảnh thư từ tay áo. Khoan đã… sao ngoại biết trước bạn sẽ tìm được cá?',
    'Mảnh thư dẫn ra chợ. Cô bán cam nhận ra nét chữ ngay, nhưng bắt bạn nhìn kỹ hai quả cam trước đã.',
  ],
  '2d-07': [
    'Mảnh thư dẫn ra chợ. Cô bán cam nhận ra nét chữ ngay, nhưng bắt bạn nhìn kỹ hai quả cam trước đã.',
    '“Mắt cũng được đó!” Cô kể sáng nay có người gửi một gói hàng tới căn nhà không ai tìm thấy.',
    'Shipper đi quanh ngõ ba vòng. Căn nhà trong địa chỉ có thật, nhưng số nhà nhìn từ đường lại rất kỳ.',
  ],
  '3d-01': [
    'Shipper đi quanh ngõ ba vòng. Căn nhà trong địa chỉ có thật, nhưng số nhà nhìn từ đường lại rất kỳ.',
    'Gói hàng đã tới đúng cửa. Bên trong là bài kiểm tra có chữ của ngoại, không phải cuốn sổ.',
    'Người nhận hàng tự xưng là giám khảo. “Đọc hết rồi hẵng làm,” bác nói, và bấm đồng hồ năm phút.',
  ],
  '2d-09': [
    'Người nhận hàng tự xưng là giám khảo. “Đọc hết rồi hẵng làm,” bác nói, và bấm đồng hồ năm phút.',
    'Giám khảo bật cười: “Ngoại dặn đúng, con hay vội.” Bác chỉ sang đàn vịt đang làm ầm ngoài cửa.',
    'Đàn vịt chắn lối đi. Ai cũng kể một kiểu, thành ra chẳng ai biết có mấy con. Đếm cho rõ mới qua được.',
  ],
  '2d-10': [
    'Đàn vịt chắn lối đi. Ai cũng kể một kiểu, thành ra chẳng ai biết có mấy con. Đếm cho rõ mới qua được.',
    'Chủ vịt chịu nhường đường, nhưng đòi gọi đúng một thứ thuộc về bạn mà cả xóm vẫn dùng.',
    'Người giữ cổng biết bạn từ bé mà vẫn bắt xác nhận danh tính. “Của con đấy. Nhưng bác dùng còn nhiều hơn con.”',
  ],
  '2d-11': [
    'Người giữ cổng biết bạn từ bé mà vẫn bắt xác nhận danh tính. “Của con đấy. Nhưng bác dùng còn nhiều hơn con.”',
    'Bác gọi tên bạn rồi đưa chiếc rương. “Cầm đi. Bên trong có câu trả lời của ngoại.”',
    'Chiếc rương không có ổ khóa. Trên nắp chỉ có mấy chữ quen thuộc và một vết mực mới khô.',
  ],
  '2d-08': [
    'Chiếc rương không có ổ khóa. Trên nắp chỉ có mấy chữ quen thuộc và một vết mực mới khô.',
    'Mảnh thư thứ hai nằm dưới đáy. Ngoại đã đến đây trước bạn… và để lại một con ốc làm người dẫn đường.',
    'Ốc sên được giao dẫn đường nhưng trời sắp mưa. Nó bảo chỉ cần về nhà là sẽ nhớ ra đường tới ngoại.',
  ],
  '2d-25': [
    'Ốc sên được giao dẫn đường nhưng trời sắp mưa. Nó bảo chỉ cần về nhà là sẽ nhớ ra đường tới ngoại.',
    'Ốc đã an toàn. “Ra sạp cân nhé. Có người đang tính cả cái rổ vào tiền cam kìa!”',
    'Chủ sạp hứa kể đường đi nếu bạn cứu hóa đơn. Cân thì đúng, nhưng có thứ không nên tính vào tiền cam.',
  ],
  '2d-26': [
    'Chủ sạp hứa kể đường đi nếu bạn cứu hóa đơn. Cân thì đúng, nhưng có thứ không nên tính vào tiền cam.',
    'Cô trả tiền thừa rồi chỉ căn phòng tối bên đường. “Ngoại từng ngồi đó viết thư.”',
    'Phòng ngoại từng ngồi tối om. Nến, đèn dầu và một que diêm chờ sẵn. Muốn đọc thư, phải bắt đầu cho đúng.',
  ],
  '2d-30': [
    'Phòng ngoại từng ngồi tối om. Nến, đèn dầu và một que diêm chờ sẵn. Muốn đọc thư, phải bắt đầu cho đúng.',
    'Ánh sáng hiện lên tờ lịch hẹn ở sân chạy. Ai đó viết thêm: “Đến trước cũng chưa chắc đứng đầu.”',
    'Đám đông đang reo ở sân chạy. Một người vừa vượt lên. Muốn hỏi nhân chứng, bạn phải gọi đúng thứ hạng.',
  ],
  '2d-35': [
    'Đám đông đang reo ở sân chạy. Một người vừa vượt lên. Muốn hỏi nhân chứng, bạn phải gọi đúng thứ hạng.',
    'Nhân chứng gật đầu. “Đúng người rồi. Đi tiếp, nhớ nhìn màu, đừng chỉ đọc chữ.”',
    'Một tấm biển chỉ đường dùng màu mực để gây nhiễu. Bạn đi theo mắt hay đi theo thói quen?',
  ],
  '2d-36': [
    'Một tấm biển chỉ đường dùng màu mực để gây nhiễu. Bạn đi theo mắt hay đi theo thói quen?',
    'Tấm biển đã hết lừa được bạn. Cuối ngõ, chiếc xe của ngoại vẫn còn, chỉ thiếu chìa khóa.',
    'Xe của ngoại chưa hề rời nhà. Nếu tìm được chìa khóa, bạn sẽ biết người cầm sổ có thật sự đi xa không.',
  ],
  '3d-02': [
    'Xe của ngoại chưa hề rời nhà. Nếu tìm được chìa khóa, bạn sẽ biết người cầm sổ có thật sự đi xa không.',
    'Chìa khóa vẫn ở đây. Mảnh thư thứ ba ghi: “Đừng chạy theo ta. Hãy để ý những người con gặp.”',
    'Bạn quay lại xóm thì gặp một hàng xe bóp còi không ngớt. Không ai nghe được người phía trước đang nói gì.',
  ],
  '2d-12': [
    'Bạn quay lại xóm thì gặp một hàng xe bóp còi không ngớt. Không ai nghe được người phía trước đang nói gì.',
    'Trong khoảng lặng, bác tài chỉ lối qua cầu khỉ. Đôi khi làm ít hơn lại đi được xa hơn.',
    'Bé út đòi đi cùng để “giúp điều tra”. Nhưng cầu khỉ chòng chành, để bé tự đi thế này không ổn.',
  ],
  '2d-13': [
    'Bé út đòi đi cùng để “giúp điều tra”. Nhưng cầu khỉ chòng chành, để bé tự đi thế này không ổn.',
    'Bé qua cầu rồi giơ hai tay: “Thấy chưa, điều tra phải có đồng đội!” Ngoại đang nhờ bắt lươn bên kia.',
    'Bác hàng xóm giữ hộ một lời nhắn nhưng tay đang bận bắt lươn. Giúp bác xong mới hỏi được chuyện.',
  ],
  '2d-14': [
    'Bác hàng xóm giữ hộ một lời nhắn nhưng tay đang bận bắt lươn. Giúp bác xong mới hỏi được chuyện.',
    'Bác đưa lời nhắn: “Nhớ đếm đủ phần cho mọi người.” Bếp nấu bánh chưng đang đỏ lửa.',
    'Nồi bánh chưng che mất vài phần bánh. Ngoại từng bảo trong xóm này, không ai được thiếu phần.',
  ],
  '3d-03': [
    'Nồi bánh chưng che mất vài phần bánh. Ngoại từng bảo trong xóm này, không ai được thiếu phần.',
    'Bạn đếm đủ. Bác nấu bánh kể ngoại đã dặn từng nhà chờ bạn ghé qua. Chuyện này được sắp đặt từ bao giờ?',
    'Bà gánh hàng là người tiếp theo ngoại nhờ. Bà muốn nói lắm, nhưng gánh lệch làm vai bà đau quá.',
  ],
  '2d-16': [
    'Bà gánh hàng là người tiếp theo ngoại nhờ. Bà muốn nói lắm, nhưng gánh lệch làm vai bà đau quá.',
    'Gánh đã cân. Bà cười: “Con mải tìm một cuốn sổ, mà nãy giờ giúp được bao nhiêu người rồi?”',
    'Đến nhà cuối ngõ, bé con đang buồn ngủ mà ánh sáng vẫn chói. Nhẹ tay thôi, đừng đánh thức cả nhà.',
  ],
  '2d-21': [
    'Đến nhà cuối ngõ, bé con đang buồn ngủ mà ánh sáng vẫn chói. Nhẹ tay thôi, đừng đánh thức cả nhà.',
    'Bé ngủ yên. Mảnh thư thứ tư đặt bên gối: “Bí mật không nằm ở người chạy nhanh nhất.”',
    'Tờ thư nhắc một cái bóng làm dấu. Nhưng trong sân có một chiếc bóng không chịu đứng đúng chỗ.',
  ],
  '2d-22': [
    'Tờ thư nhắc một cái bóng làm dấu. Nhưng trong sân có một chiếc bóng không chịu đứng đúng chỗ.',
    'Bóng đúng đã chỉ ra đường. Dưới chân tường có tờ giấy bị cắt một góc.',
    'Tờ giấy ghi sơ đồ đường đi. Một góc đã bị cắt mất, nhưng ngoại lại ghi số góc khác với bạn đoán.',
  ],
  '2d-27': [
    'Tờ giấy ghi sơ đồ đường đi. Một góc đã bị cắt mất, nhưng ngoại lại ghi số góc khác với bạn đoán.',
    'Sơ đồ đã đọc được. Mặt sau nhắc cuộc hẹn mà “ngày mai của hôm qua” nghe rối cả đầu.',
    'Bà hàng xóm nhớ ngày gặp ngoại rất rõ. Chỉ có cách bà kể khiến hôm qua, hôm nay cứ đổi chỗ.',
  ],
  '2d-28': [
    'Bà hàng xóm nhớ ngày gặp ngoại rất rõ. Chỉ có cách bà kể khiến hôm qua, hôm nay cứ đổi chỗ.',
    'Bạn chốt đúng ngày. Bà đưa giỏ bánh nhờ chia cho ba bé trước khi kể tiếp.',
    'Ba bé đều muốn có bánh. Bà lại dặn chiếc giỏ vẫn phải còn bánh. Không ai chịu nhường phần cả.',
  ],
  '2d-31': [
    'Ba bé đều muốn có bánh. Bà lại dặn chiếc giỏ vẫn phải còn bánh. Không ai chịu nhường phần cả.',
    'Ai cũng có phần. Dưới đáy giỏ có hình con ốc và bức tường phía sau quán.',
    'Con ốc trên bức tường là dấu hiệu tiếp theo. Muốn biết khi nào nó tới đích, đừng tính thêm một đêm thừa.',
  ],
  '2d-32': [
    'Con ốc trên bức tường là dấu hiệu tiếp theo. Muốn biết khi nào nó tới đích, đừng tính thêm một đêm thừa.',
    'Vừa chạm đỉnh là tới nơi. Quán bánh bên cạnh có người đang giữ mảnh thư thứ năm.',
    'Cô bán bánh cầm sẵn phong thư. Nhưng hóa đơn bánh và túi chưa khớp, cô chưa thể rời quầy.',
  ],
  '2d-37': [
    'Cô bán bánh cầm sẵn phong thư. Nhưng hóa đơn bánh và túi chưa khớp, cô chưa thể rời quầy.',
    'Hóa đơn đúng, thư được trao. Ngoại viết: “Con đã bắt đầu biết dừng lại trước điều tưởng như hiển nhiên.”',
    'Mảnh thư mới dẫn đến lớp học cũ của ngoại. Trên bảng là một câu nhìn như người viết quên xóa chữ lặp.',
  ],
  '2d-15': [
    'Mảnh thư mới dẫn đến lớp học cũ của ngoại. Trên bảng là một câu nhìn như người viết quên xóa chữ lặp.',
    'Thầy chỉ gật đầu khi bạn đặt câu đúng. “Đọc cho hiểu, rồi sang quán cà phê hỏi giờ nhé.”',
    'Quán cà phê vắng, đồng hồ chỉ thấy qua gương. Lời hẹn của ngoại yêu cầu đúng giờ thực, không phải giờ nhìn thấy.',
  ],
  '2d-17': [
    'Quán cà phê vắng, đồng hồ chỉ thấy qua gương. Lời hẹn của ngoại yêu cầu đúng giờ thực, không phải giờ nhìn thấy.',
    'Giờ đã rõ. Chủ quán kể ngày xưa ngoại từng giải một vụ chia trâu làm cả xóm đau đầu.',
    'Ba anh em mang bài chia trâu của ngoại ra thử bạn. Con nào cũng phải nguyên vẹn, mà phần chia thì lẻ.',
  ],
  '2d-18': [
    'Ba anh em mang bài chia trâu của ngoại ra thử bạn. Con nào cũng phải nguyên vẹn, mà phần chia thì lẻ.',
    'Chia xong, đàn trâu vẫn đủ. “Hóa ra thứ còn thiếu đôi khi chỉ cần mượn,” người anh nói.',
    'Bên cạnh là phép tính ngoại viết bằng que diêm. Chỉ được chuyển một que. Chọn nhiều hơn là hỏng lời nhắn.',
  ],
  '2d-19': [
    'Bên cạnh là phép tính ngoại viết bằng que diêm. Chỉ được chuyển một que. Chọn nhiều hơn là hỏng lời nhắn.',
    'Một que đổi chỗ, cả phép tính đúng. Bạn bắt đầu nhận ra ngoại thích sửa bằng những thay đổi rất nhỏ.',
    'Hai cốc nước giữ một dấu hiệu nữa. Cùng mực nước, nhưng trong cốc còn có thứ đang chiếm chỗ.',
  ],
  '2d-23': [
    'Hai cốc nước giữ một dấu hiệu nữa. Cùng mực nước, nhưng trong cốc còn có thứ đang chiếm chỗ.',
    'Lượng nước đã rõ. Dưới đĩa lót hiện dòng chữ: “Bàn kế bên. Một lần nhấc thôi.”',
    'Bàn bên có sáu cốc xếp sẵn. Bạn phải làm chúng xen kẽ, nhưng chỉ được nhấc đúng một cốc.',
  ],
  '2d-29': [
    'Bàn bên có sáu cốc xếp sẵn. Bạn phải làm chúng xen kẽ, nhưng chỉ được nhấc đúng một cốc.',
    'Mảnh thư thứ sáu trượt ra từ khay: “Ta không giấu kho báu. Ta muốn con tự nhìn thấy nó.”',
    'Chỉ còn một mảnh thư. Bác giữ hội chợ muốn thử bạn bằng chín viên bi và đúng hai lần cân.',
  ],
  '2d-33': [
    'Chỉ còn một mảnh thư. Bác giữ hội chợ muốn thử bạn bằng chín viên bi và đúng hai lần cân.',
    'Viên bi nhẹ đã lộ. Bác mở lối vào bếp hội chợ, nơi nồi chè đang chờ nước.',
    'Nồi chè cho cả xóm cần đúng bốn lít nước. Hai chiếc bình không có vạch chia, không được đong bằng mắt.',
  ],
  '2d-38': [
    'Nồi chè cho cả xóm cần đúng bốn lít nước. Hai chiếc bình không có vạch chia, không được đong bằng mắt.',
    'Bốn lít vừa đủ. Mùi chè thơm lan ra, và bạn nhận ra mọi người đều đang đi về cùng một hướng.',
    'Gian trái cây chuẩn bị cho một bữa tụ họp. Ba nhãn đều dán sai. Chỉ được lấy mẫu một lần.',
  ],
  '2d-20': [
    'Gian trái cây chuẩn bị cho một bữa tụ họp. Ba nhãn đều dán sai. Chỉ được lấy mẫu một lần.',
    'Trái cây đã đúng giỏ. “Ngoại chờ con bên kia cổng,” cô bán hàng nói, rồi vội mang đĩa quả đi.',
    'Ba cổng, chỉ một tấm biển nói thật. Phía sau có tiếng cười quen thuộc, nhưng bạn vẫn phải tự tìm đường.',
  ],
  '2d-24': [
    'Ba cổng, chỉ một tấm biển nói thật. Phía sau có tiếng cười quen thuộc, nhưng bạn vẫn phải tự tìm đường.',
    'Đúng cổng. Bến đò ở ngay trước mắt, mà khách cuối cùng lại không thể ngồi yên cạnh nhau.',
    'Bác lái đò chở đồ cho buổi tụ họp: sói, dê và bắp cải. Chỉ cần sơ suất trên bờ là mất khách hoặc mất hàng.',
  ],
  '2d-34': [
    'Bác lái đò chở đồ cho buổi tụ họp: sói, dê và bắp cải. Chỉ cần sơ suất trên bờ là mất khách hoặc mất hàng.',
    'Cả đoàn cập bến nguyên vẹn. Ngoại đang ngồi đợi, cuốn sổ nằm trên bàn. “Còn một câu cuối, con nhé.”',
    'Ngoại đặt bốn thẻ xuống bàn: “Đừng cố tìm thứ chứng minh mình đúng. Hãy tìm thứ có thể khiến mình sai.”',
  ],
  '2d-39': [
    'Ngoại đặt bốn thẻ xuống bàn: “Đừng cố tìm thứ chứng minh mình đúng. Hãy tìm thứ có thể khiến mình sai.”',
    'Ngoại đẩy cuốn sổ về phía bạn. Bên trong là tên những người bạn vừa giúp. Không hề có vụ trộm — cả xóm đã cùng ngoại bày cuộc hẹn này.',
    'Cuốn sổ đã trở về. Ghép bảy mảnh thư để đọc trọn lời nhắn của ngoại.',
  ],
} satisfies Record<LevelId, readonly [string, string, string]>;

export function flavorOf(id: LevelId) {
  return LEVEL_FLAVOR[id as keyof typeof LEVEL_FLAVOR];
}
