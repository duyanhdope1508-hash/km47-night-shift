# Game Brief: Trạm Xăng Km 47

## In your words
"lam thu 1 prototype game kinh di ca truc dem" (phong cách tham khảo: Chilla's Art)
1. Nơi trực: trạm xăng ven đường
2. Mối đe dọa: một vị khách lạ ghé lại nhiều lần, mỗi lần "sai" hơn một chút, cuối đêm thì đuổi theo bạn
3. Vũ khí: không có, chỉ trốn và chạy
4. Cảm giác: sợ từ từ: im lặng lâu, tiếng động không rõ
5. Hình ảnh: PS1 low-poly có dither, ánh sáng đèn huỳnh quang lạnh
6. Độ khó: từ mốc lưu gần nhất
8. Phạm vi: một lát cắt game hoàn chỉnh, một ca đêm khoảng 10 phút từ đầu đến cuối

**Pitch:** Bạn trực ca đêm một mình ở trạm xăng giữa đường quốc lộ vắng. Cùng một vị khách cứ quay lại, mỗi lần một khác, và đến gần sáng thì hắn không đến để mua gì nữa.

**Genre:** kinh dị góc nhìn thứ nhất, kết hợp survival-horror và walking-sim

**Controls:** WASD để đi, chuột để nhìn, E để tương tác hoặc trốn, giữ Shift để chạy (có thanh thể lực) *(guessed)*

**Question:** Một ca đêm 10 phút toàn việc vặt có đủ đáng sợ chỉ nhờ vị khách thay đổi dần và âm thanh không? *(inferred (strong))*

**Hooks:** Vị khách quay lại 4 lần, mỗi lần sai thêm một chi tiết, và người chơi phải tự nhận ra những chỗ sai đó.

**Intent:** payoff builds *(inferred (strong))*

## Look and references
- Look: 3D low-poly kiểu PS1 có dither, texture rung nhẹ, độ phân giải thấp. Ánh sáng là đèn huỳnh quang trắng xanh dưới mái che cột bơm và trong cửa hàng; ngoài vùng sáng là bóng tối đặc, có sương mỏng. Bảng màu: xanh lạnh cho ánh sáng, đen xanh cho bóng tối, đỏ bảng hiệu là điểm nhấn duy nhất. Chi tiết đặc trưng: một bóng đèn huỳnh quang chập chờn, và bóng tối đó dày dần theo mỗi lần khách đến. Mọi hình đều vẽ bằng khối, không dùng emoji hay hình tròn trơn.
- References: Chilla's Art (việc vặt đời thường, khách lạ, nhịp sợ chậm), Crow Country và Signalis (phong cách PS1 dither).
- View: 3D · Camera: góc nhìn thứ nhất, có lắc nhẹ khi đi (tắt được)

## First minute
Bạn bắt đầu lúc 22:00, đứng sau quầy thu ngân. Trên tường dán tờ "Quy tắc ca đêm" gồm 3 dòng. Tờ giấy nhiệm vụ trên quầy ghi việc đầu tiên: xếp hàng lên kệ. Bạn đi lấy thùng hàng trong kho và đặt lên kệ bằng phím E; mỗi bước đều có tiếng chân và tiếng tủ lạnh rè. Một chiếc xe rẽ vào, đèn pha quét qua cửa kính. Vị khách bước vào, mua bao thuốc, nói một câu bình thường rồi đi. Mọi thứ đều có vẻ bình thường, nhưng bạn đã nhớ mặt hắn. *(guessed)*

## Challenge
Lần 1 (khoảng phút 1): khách bình thường. Lần 2 (khoảng phút 3–4): cùng quần áo đó, nhưng hỏi mua món trạm không bán và đứng hơi lâu. Lần 3 (khoảng phút 6): đến mà không nghe tiếng xe, đầu nghiêng sai góc, và đèn bắt đầu chập chờn. Lần 4 (khoảng phút 8–9): hắn săn bạn; hắn đi theo tiếng động, tìm ở chỗ thấy bạn lần cuối, và lùi ra một lúc sau một đợt rượt dài. Bạn sống sót bằng cách trốn vào tủ đồ trong kho hoặc nhà vệ sinh, và chạy khi cần. Bị bắt thì chơi lại từ mốc lưu gần nhất, tức đầu mỗi lần khách đến. Không bao giờ bắt người chơi phải chạy ngay trong phút đầu.

## Core loop
- Nhận việc vặt (xếp kệ, lau sàn, đổ rác, kiểm tra cột bơm) → đồng hồ chạy tới.
- Khách đến → bạn thanh toán và quan sát → tự nhận ra điều gì đã khác.
- Làm theo hoặc phá "quy tắc ca đêm" → quyết định kết thúc.
- Đến lần 4 thì trốn và chạy cho tới 6:00. Bị bắt thì quay về mốc lưu.
- Leads: walking-sim dẫn nhịp và nơi chốn, horror dẫn mối đe dọa và nỗi sợ.

## Goal & fail state
- Mục tiêu: sống sót đến 6:00 sáng; hai kết thúc tùy đã làm theo quy tắc hay chưa. *(provisional)*
- Thất bại: bị vị khách bắt, sau đó chơi lại từ mốc lưu gần nhất.

## Features
- [x] Trạm xăng 3D: cửa hàng (quầy, 3 kệ, tủ lạnh), kho, nhà vệ sinh, sân có 2 cột bơm, đường quốc lộ tối
- [x] Đồng hồ ca đêm từ 22:00 đến 6:00, rút gọn còn khoảng 10 phút
- [x] 4–5 việc vặt có tương tác bằng E
- [x] Vị khách 4 lần ghé, mỗi lần sai thêm chi tiết: lời thoại hiện dưới màn hình, không có hộp thoại chặn
- [x] Đoạn săn cuối: kẻ săn nghe tiếng động, tìm chỗ thấy bạn lần cuối, lùi lại sau đợt rượt dài; có 2 chỗ trốn và thanh thể lực
- [ ] Âm thanh tổng hợp bằng code: tiếng chân, tiếng đèn rè, tiếng xe, tiếng hắn trước khi thấy hắn
- [x] Mốc lưu ở đầu mỗi lần khách đến, 2 màn hình kết thúc

## Your systems
- trốn và chạy · in the slice
- vị khách quay lại nhiều lần · in the slice
- lưu từ mốc gần nhất · in the slice
- việc vặt ca đêm · in the slice *(guessed)*
- quy tắc ca đêm và 2 kết thúc · thin stand-in *(guessed)*

## Keep
-

## Avoid
- Tên, nhân vật, bối cảnh và hình ảnh của các game Chilla's Art
- Vũ khí và chiến đấu
- Jumpscare dồn dập (cảm giác bạn chọn là sợ từ từ) *(inferred (strong))*

## Out of scope
- Nhiều đêm và câu chuyện dài hơn: grow it
- Âm thanh bị tường và cửa chặn: add it as a feature
- Bản chơi lại có biến đổi: grow it

## Build order
1. Lát cắt: một ca đêm trọn vẹn với việc vặt, 4 lần khách đến, đoạn săn, mốc lưu và 2 kết thúc.
2. Chỉnh nhịp: thời điểm mỗi lần khách đến và các chi tiết "sai".
3. Polish âm thanh và ánh sáng.

---
**Kill condition:** Nếu chơi xong mà không thấy rợn ở lần khách thứ 2–3, tức chỉ thấy đó là chuỗi việc vặt. *(guessed)*

**Who it's for / what they feel:** Người thích kinh dị chậm kiểu indie Nhật; họ thấy bất an vì những thứ quen thuộc đang lệch dần. *(guessed)*

**Games you love / don't:** Love Chilla's Art (việc vặt đời thường, khách lạ). *(guessed)*
