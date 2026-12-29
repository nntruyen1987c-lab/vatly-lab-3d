/**
 * lab-catalog.js — Danh muc chuan 47 Phong Thi Nghiem Ao Vat Ly & KHTN (Lop 6 -> Lop 12)
 * Bam sat 100% SGK Ket Noi Tri Thuc (GDPT 2018) + mo rong truc quan.
 */
window.LAB_CATALOG = [
  // ===================== LOP 6 (KHTN 6 — 6 thi nghiem) =====================
  { id: "khtn6-01", file: "khtn6-01-phep-do.html", grade: 6, icon: "📏", sgk: "KHTN 6 · Bài 5–8", vars: "2 biến · Dễ hiểu",
    title: "Đo chiều dài, Thể tích bình chia độ & Nhiệt độ (°C ↔ °F)",
    desc: "Đọc GHĐ–ĐCNN trên thước, thả hòn đá vào bình chia độ đo thể tích và kéo nhiệt kế đổi độ C sang độ F." },
  { id: "khtn6-02", file: "khtn6-02-chuyen-the.html", grade: 6, icon: "🧊", sgk: "KHTN 6 · Bài 10", vars: "2 biến · Trực quan",
    title: "Ba thể Rắn – Lỏng – Khí & Sự nóng chảy, bay hơi, sôi",
    desc: "Kéo nhiệt độ từ -20°C đến 120°C để quan sát phân tử chuyển thể và điểm dừng nhiệt độ tại 0°C, 100°C." },
  { id: "khtn6-03", file: "khtn6-03-lo-xo-luc-ke.html", grade: 6, icon: "🔩", sgk: "KHTN 6 · Bài 42–43", vars: "2 biến · Dễ hiểu",
    title: "Biến dạng lò xo, Lực kế & Trọng lượng (P = 10m)",
    desc: "Treo từ 1 đến 5 quả nặng lên lò xo và lực kế để tự khám phá độ dãn tỉ lệ thuận với khối lượng." },
  { id: "khtn6-04", file: "khtn6-04-ma-sat-luc-can.html", grade: 6, icon: "🛷", sgk: "KHTN 6 · Bài 44–45", vars: "2 biến · Trực quan",
    title: "Lực ma sát (Băng / Gỗ / Giấy nhám) & Lực cản của nước",
    desc: "Kéo khối gỗ trên 3 mặt sàn khác nhau và đua 2 chiếc thuyền mũi nhọn – mũi bằng trong dòng nước." },
  { id: "khtn6-05", file: "khtn6-05-nang-luong-chuyen-hoa.html", grade: 6, icon: "💡", sgk: "KHTN 6 · Bài 46–51", vars: "2 biến · Dễ hiểu",
    title: "Chuyển hóa năng lượng & Năng lượng hao phí (Đèn LED vs Sợi đốt)",
    desc: "Chọn nguồn gió, nước, Mặt Trời để phát điện và so sánh trực quan phần năng lượng có ích – hao phí." },
  { id: "khtn6-06", file: "khtn6-06-pha-mat-trang-he-mat-troi.html", grade: 6, icon: "🌙", sgk: "KHTN 6 · Bài 52–55", vars: "2 biến · Thiên văn",
    title: "Các pha của Mặt Trăng & 8 hành tinh Hệ Mặt Trời",
    desc: "Kéo ngày Âm lịch từ mùng 1 đến 30 xem Trăng khuyết – Trăng tròn và khám phá quỹ đạo 8 hành tinh." },

  // ===================== LOP 7 (KHTN 7 — 6 thi nghiem) =====================
  { id: "khtn7-01", file: "khtn7-01-do-toc-do-do-thi-st.html", grade: 7, icon: "🚗", sgk: "KHTN 7 · Bài 8–10", vars: "2 biến · Đồ thị s–t",
    title: "Đo tốc độ cổng quang điện & Đồ thị quãng đường – thời gian",
    desc: "Cho xe chạy qua 2 cổng quang điện tự bấm giờ, xem trực tiếp độ dốc đồ thị s–t khi xe chạy nhanh, chậm hoặc dừng." },
  { id: "khtn7-02", file: "khtn7-02-khoang-cach-an-toan.html", grade: 7, icon: "🚦", sgk: "KHTN 7 · Bài 11", vars: "2 biến · Thực tế",
    title: "Tốc độ & An toàn giao thông (Quy tắc 3 giây & Quãng đường phanh)",
    desc: "Thay đổi tốc độ ô tô và mặt đường khô/ướt để kiểm chứng tầm quan trọng của khoảng cách an toàn." },
  { id: "khtn7-03", file: "khtn7-03-song-am-do-cao-do-to.html", grade: 7, icon: "🔊", sgk: "KHTN 7 · Bài 12–13", vars: "3 biến · Phát âm thật",
    title: "Sóng âm: Độ cao (f), Độ to (A) & Chuông trong chân không",
    desc: "Nghe trực tiếp âm thanh thật thay đổi theo tần số Hz, biên độ dao động và tắt dần khi hút chân không." },
  { id: "khtn7-04", file: "khtn7-04-phan-xa-am-tieng-vang.html", grade: 7, icon: "⛰️", sgk: "KHTN 7 · Bài 14", vars: "2 biến · Phát tiếng vang",
    title: "Phản xạ âm, Điều kiện Tiếng vang & Đo độ sâu đáy biển (Sonar)",
    desc: "Kéo khoảng cách tới vách núi để nghe tiếng vang thật khi d > 11,3 m và dùng sóng siêu âm đo độ sâu biển." },
  { id: "khtn7-05", file: "khtn7-05-phan-xa-guong-phang.html", grade: 7, icon: "🔦", sgk: "KHTN 7 · Bài 16–17", vars: "2 biến · Quang học",
    title: "Định luật phản xạ ánh sáng (i' = i) & Ảnh ảo qua gương phẳng",
    desc: "Xoay đèn laser chiếu vào gương phẳng đo góc tới – góc phản xạ và kéo ngọn nến quan sát ảnh đối xứng." },
  { id: "khtn7-06", file: "khtn7-06-tu-truong-nam-cham-dien.html", grade: 7, icon: "🧲", sgk: "KHTN 7 · Bài 18–20", vars: "3 biến · Từ học",
    title: "Đường sức từ, Kim la bàn & Chế tạo Nam châm điện đơn giản",
    desc: "Di chuyển la bàn quanh thanh nam châm và tăng số pin, vòng dây, lõi sắt non để hút thêm đinh ghim." },

  // ===================== LOP 8 (KHTN 8 — 7 thi nghiem) =====================
  { id: "khtn8-01", file: "khtn8-01-khoi-luong-rieng.html", grade: 8, icon: "⚖️", sgk: "KHTN 8 · Bài 13–14", vars: "2 biến · Thực hành đo",
    title: "Thực hành xác định Khối lượng riêng (D = m/V)",
    desc: "Đặt mẫu Gỗ, Nhôm, Sắt, Đồng lên cân điện tử rồi thả vào bình chia độ để đo khối lượng riêng chuẩn." },
  { id: "khtn8-02", file: "khtn8-02-ap-suat-ran-long-pascal.html", grade: 8, icon: "🧱", sgk: "KHTN 8 · Bài 15–16", vars: "3 biến · Áp suất",
    title: "Áp suất chất rắn (p = F/S) & Máy nén thủy lực Pascal",
    desc: "So sánh độ lún viên gạch nằm ngang/dựng đứng trên cát và nhấn pít-tông nhỏ nâng ô tô theo nguyên lí Pascal." },
  { id: "khtn8-03", file: "khtn8-03-luc-day-archimedes.html", grade: 8, icon: "🚢", sgk: "KHTN 8 · Bài 17", vars: "3 biến · Chìm – Nổi",
    title: "Thí nghiệm Lực đẩy Archimedes (F_A = d·V) & Điều kiện nổi",
    desc: "Hạ vật treo lực kế vào bình tràn Nước / Dầu / Nước muối để kiểm chứng lực đẩy và điều kiện chìm – nổi." },
  { id: "khtn8-04", file: "khtn8-04-moment-don-bay.html", grade: 8, icon: "⚖️", sgk: "KHTN 8 · Bài 18–19", vars: "3 biến · Đòn bẩy",
    title: "Moment lực & Cân bằng Đòn bẩy (F₁d₁ = F₂d₂)",
    desc: "Đặt quả nặng ở các vị trí trái – phải trên thanh đòn bẩy để tự tìm quy tắc cân bằng và lợi về lực." },
  { id: "khtn8-05", file: "khtn8-05-nhiem-dien-co-xat.html", grade: 8, icon: "⚡", sgk: "KHTN 8 · Bài 20", vars: "2 biến · Tĩnh điện",
    title: "Nhiễm điện do cọ xát & Tương tác hai loại điện tích",
    desc: "Cọ thanh nhựa vào mảnh len thấy electron dịch chuyển, sau đó thử hút giấy vụn và đẩy/hút quả cầu tích điện." },
  { id: "khtn8-06", file: "khtn8-06-mach-dien-ampe-von.html", grade: 8, icon: "🔋", sgk: "KHTN 8 · Bài 21–25", vars: "3 biến · Mạch điện",
    title: "Mạch điện đơn giản, Vật dẫn – Cách điện & Ampe kế – Vôn kế",
    desc: "Đóng khóa K, kẹp thử vật liệu Đồng/Sắt/Nhựa và đổi số pin để quan sát độ sáng đèn, số chỉ Ampe kế – Vôn kế." },
  { id: "khtn8-07", file: "khtn8-07-truyen-nhiet-no-vi-nhiet.html", grade: 8, icon: "🔥", sgk: "KHTN 8 · Bài 28–29", vars: "2 biến · Nhiệt học",
    title: "Dẫn nhiệt – Đối lưu & Băng kép nở vì nhiệt",
    desc: "Đun nóng thanh Đồng/Nhôm/Thủy tinh xem đinh sáp rơi theo thứ tự và hơ nóng băng kép Đồng – Thép uốn cong." },

  // ===================== LOP 9 (KHTN 9 — 7 thi nghiem) =====================
  { id: "khtn9-01", file: "khtn9-01-co-nang-con-lac-doc.html", grade: 9, icon: "🎢", sgk: "KHTN 9 · Bài 2–4", vars: "3 biến · Biểu đồ cột",
    title: "Động năng – Thế năng – Bảo toàn Cơ năng (Máng trượt cong)",
    desc: "Thả viên bi lăn trên đường ray cong (bật/tắt ma sát) quan sát 3 cột Động năng, Thế năng và Cơ năng biến đổi." },
  { id: "khtn9-02", file: "khtn9-02-khuc-xa-phan-xa-toan-phan.html", grade: 9, icon: "💎", sgk: "KHTN 9 · Bài 5–6", vars: "3 biến · Quang học",
    title: "Khúc xạ ánh sáng, Phản xạ toàn phần & Truyền sáng Cáp quang",
    desc: "Xoay góc tới qua mặt phân cách Không khí – Nước – Thủy tinh – Kim cương để tìm góc giới hạn i_gh và cáp quang." },
  { id: "khtn9-03", file: "khtn9-03-lang-kinh-tan-sac.html", grade: 9, icon: "🌈", sgk: "KHTN 9 · Bài 7", vars: "2 biến · Quang phổ",
    title: "Lăng kính & Tán sắc ánh sáng trắng (Thí nghiệm Newton)",
    desc: "Chiếu chùm sáng trắng hoặc đơn sắc qua lăng kính thủy tinh, xoay góc tới quan sát dải 7 màu cầu vồng." },
  { id: "khtn9-04", file: "khtn9-04-thau-kinh-kinh-lup.html", grade: 9, icon: "🔍", sgk: "KHTN 9 · Bài 8–10", vars: "3 biến · Dựng tia",
    title: "Thấu kính Hội tụ – Phân kì, Đo tiêu cự & Kính lúp",
    desc: "Kéo ngọn nến qua mọi khoảng d (từ d > 2f tới d < f) để tự động dựng 2 tia sáng đặc biệt, xem ảnh thật – ảnh ảo." },
  { id: "khtn9-05", file: "khtn9-05-dinh-luat-ohm-mach-dien.html", grade: 9, icon: "🔌", sgk: "KHTN 9 · Bài 11–13", vars: "3 biến · Đồ thị I–U",
    title: "Định luật Ohm (I = U/R), Mạch Nối tiếp – Song song & Công suất",
    desc: "Lắp mạch đơn, nối tiếp hoặc song song, kéo U và R₁, R₂ xem dòng electron, điện trở tương đương và công suất P." },
  { id: "khtn9-06", file: "khtn9-06-cam-ung-dien-tu-xoay-chieu.html", grade: 9, icon: "⚡", sgk: "KHTN 9 · Bài 14–15", vars: "3 biến · Điện từ",
    title: "Cảm ứng điện từ, Dòng xoay chiều & Máy biến áp",
    desc: "Đưa nam châm lại gần/ra xa cuộn dây xem kim điện kế đảo chiều và thử đổi tỉ số vòng dây N₁/N₂ máy biến áp." },
  { id: "khtn9-07", file: "khtn9-07-nang-luong-tai-tao.html", grade: 9, icon: "🌱", sgk: "KHTN 9 · Bài 16–17", vars: "3 biến · Môi trường",
    title: "Vòng năng lượng Trái Đất & Phối hợp Năng lượng tái tạo",
    desc: "Điều phối điện Mặt Trời, Gió, Thủy điện và Nhiệt điện theo thời tiết để cấp đủ điện thành phố với ít CO₂ nhất." },

  // ===================== LOP 10 (VAT LI 10 — 7 thi nghiem) =====================
  { id: "vl10-01", file: "vl10-bai01-galileo.html", grade: 10, icon: "🗼", sgk: "Vật lí 10 · Bài 1 & 10", vars: "3 biến · Nổi bật", featured: true,
    title: "Thí nghiệm Galileo Tháp nghiêng Pisa & Ống chân không Newton",
    desc: "Thả cầu sắt 10 kg vs 1 kg và lông chim trong không khí/chân không, vẽ song song đồ thị vận tốc v–t." },
  { id: "vl10-02", file: "vl10-02-do-thi-dt-vt-gia-toc.html", grade: 10, icon: "📈", sgk: "Vật lí 10 · Bài 7–9", vars: "3 biến · 2 Đồ thị",
    title: "Chuyển động thẳng biến đổi đều — Đồ thị (d–t) & (v–t)",
    desc: "Điều chỉnh v₀ và gia tốc a (dương/âm/bằng 0) để xe chạy và tự vẽ đồng bộ hai đồ thị d–t, v–t thời gian thực." },
  { id: "vl10-03", file: "vl10-03-chuyen-dong-nem.html", grade: 10, icon: "🎯", sgk: "Vật lí 10 · Bài 12", vars: "3 biến · Parabol",
    title: "Chuyển động Ném ngang & Ném xiên (Tầm cao H, Tầm xa L)",
    desc: "Bắn vật theo quỹ đạo parabol, giữ vết bắn cũ để trực tiếp kiểm chứng góc 45° cho tầm xa lớn nhất." },
  { id: "vl10-04", file: "vl10-04-tong-hop-luc-newton.html", grade: 10, icon: "➡️", sgk: "Vật lí 10 · Bài 13–16", vars: "3 biến · Vectơ & F=ma",
    title: "Tổng hợp lực Hình bình hành & Định luật II Newton (a = F/m)",
    desc: "Chỉnh F₁, F₂, góc θ quan sát hợp lực vectơ và đẩy xe lăn thay đổi khối lượng m, lực kéo F để đo gia tốc a." },
  { id: "vl10-05", file: "vl10-05-moment-can-bang-mat-nghieng.html", grade: 10, icon: "📐", sgk: "Vật lí 10 · Bài 17–21", vars: "3 biến · Mặt nghiêng",
    title: "Phân tích lực Mặt phẳng nghiêng (P, N, F_ms) & Điều kiện trượt",
    desc: "Nâng dần góc nghiêng α và đổi hệ số ma sát μ để thấy các thành phần vectơ lực thay đổi và tìm góc bắt đầu trượt." },
  { id: "vl10-06", file: "vl10-06-va-cham-dong-luong.html", grade: 10, icon: "💥", sgk: "Vật lí 10 · Bài 28–29", vars: "4 biến · Bảo toàn p",
    title: "Bảo toàn Động lượng: Va chạm đàn hồi & Va chạm mềm",
    desc: "Cho hai xe khối lượng m₁, m₂ va chạm, tự kiểm tra tổng động lượng trước – sau va chạm và độ hao hụt động năng." },
  { id: "vl10-07", file: "vl10-07-chuyen-dong-tron-dinh-luat-hooke.html", grade: 10, icon: "🎡", sgk: "Vật lí 10 · Bài 31–33", vars: "3 biến · Tròn đều & Hooke",
    title: "Chuyển động tròn đều (Lực hướng tâm) & Định luật Hooke",
    desc: "Quan sát vectơ vận tốc tiếp tuyến, gia tốc hướng tâm a_ht = ω²r và kiểm chứng định luật Hooke F = k|Δl|." },

  // ===================== LOP 11 (VAT LI 11 — 7 thi nghiem) =====================
  { id: "vl11-01", file: "vl11-01-dao-dong-dieu-hoa-vong-tron.html", grade: 11, icon: "🌀", sgk: "Vật lí 11 · Bài 1–4", vars: "3 biến · Vòng tròn pha",
    title: "Dao động điều hòa & Liên hệ Chuyển động tròn đều (x, v, a)",
    desc: "Chiếu điểm chuyển động tròn đều lên trục Ox vẽ đồng bộ đồ thị x(t), v(t), a(t) và góc pha φ." },
  { id: "vl11-02", file: "vl11-02-con-lac-nang-luong-cong-huong.html", grade: 11, icon: "⏱️", sgk: "Vật lí 11 · Bài 5–7", vars: "3 biến · Cộng hưởng",
    title: "Con lắc lò xo – Con lắc đơn, Năng lượng & Cộng hưởng cơ",
    desc: "Theo dõi động năng – thế năng tuần hoàn chu kì T/2 và quét tần số ngoại lực f chạm f₀ để bùng nổ cộng hưởng." },
  { id: "vl11-03", file: "vl11-03-song-ngang-song-doc-giao-thoa.html", grade: 11, icon: "🌊", sgk: "Vật lí 11 · Bài 8, 9, 12", vars: "3 biến · Giao thoa 2D",
    title: "Sóng ngang – Sóng dọc & Giao thoa sóng mặt nước 2 nguồn",
    desc: "So sánh hướng dao động của phần tử trong sóng ngang/dọc và quan sát vân cực đại, cực tiểu giao thoa 2 nguồn." },
  { id: "vl11-04", file: "vl11-04-song-dung-ong-cong-huong.html", grade: 11, icon: "🎸", sgk: "Vật lí 11 · Bài 13 & 15", vars: "3 biến · Sóng dừng",
    title: "Sóng dừng trên dây (Nút – Bụng) & Ống cộng hưởng âm",
    desc: "Chọn 2 đầu cố định hoặc 1 đầu tự do, chỉnh tần số f để hình thành k bó sóng dừng sắc nét và nghe âm hòa âm." },
  { id: "vl11-05", file: "vl11-05-giao-thoa-anh-sang-young.html", grade: 11, icon: "🌈", sgk: "Vật lí 11 · Bài 12 & 14", vars: "3 biến · Khe Young",
    title: "Thí nghiệm Giao thoa ánh sáng khe Young (i = λD/a)",
    desc: "Kéo bước sóng λ từ tím (380 nm) đến đỏ (760 nm), chỉnh a và D để đo trực tiếp khoảng vân i trên màn." },
  { id: "vl11-06", file: "vl11-06-dien-truong-tu-dien.html", grade: 11, icon: "⚡", sgk: "Vật lí 11 · Bài 16–21", vars: "3 biến · Đường sức E",
    title: "Định luật Coulomb, Đường sức Điện trường & Điện tích trong E đều",
    desc: "Đổi dấu/độ lớn q₁, q₂ vẽ bản đồ đường sức điện trường và bắn electron bay cong parabol giữa hai bản tụ." },
  { id: "vl11-07", file: "vl11-07-dinh-luat-ohm-toan-mach.html", grade: 11, icon: "🔋", sgk: "Vật lí 11 · Bài 23–26", vars: "3 biến · Đồ thị U(I)",
    title: "Định luật Ohm cho toàn mạch & Thực hành đo (E, r)",
    desc: "Kéo biến trở R đo I, U_N, vẽ trực tiếp đường đặc trưng U(I) cắt trục tung tại E và tìm công suất cực đại khi R = r." },

  // ===================== LOP 12 (VAT LI 12 — 7 thi nghiem) =====================
  { id: "vl12-01", file: "vl12-01-brown-chuyen-the-nhiet.html", grade: 12, icon: "🔬", sgk: "Vật lí 12 · Bài 1 & 8", vars: "3 biến · Chuyển động nhiệt",
    title: "Chuyển động Brown & Mô hình Động học Phân tử theo nhiệt độ",
    desc: "Quan sát hạt phấn hoa giật zích-zắc do va chạm với hàng trăm phân tử nước khi tăng nhiệt độ từ 10°C đến 90°C." },
  { id: "vl12-02", file: "vl12-02-dinh-luat-1-ndlh-piston.html", grade: 12, icon: "🌡️", sgk: "Vật lí 12 · Bài 2", vars: "3 biến · Quy ước dấu",
    title: "Nội năng & Định luật I NĐLH (ΔU = A + Q) — Xi-lanh Pít-tông",
    desc: "Nén/dãn pít-tông và hơ đèn cồn/làm lạnh để trực tiếp kiểm chứng quy ước dấu A, Q và biến thiên nội năng ΔU." },
  { id: "vl12-03", file: "vl12-03-cac-dinh-luat-khi-li-tuong.html", grade: 12, icon: "🎈", sgk: "Vật lí 12 · Bài 9–11", vars: "3 biến · Đồ thị p–V",
    title: "Định luật Boyle – Charles & Phương trình trạng thái Khí lí tưởng",
    desc: "Chuyển đổi 3 đẳng quá trình (Đẳng nhiệt, Đẳng áp, Đẳng tích) với đồng hồ áp suất và đồ thị p–V, V–T trực tiếp." },
  { id: "vl12-04", file: "vl12-04-luc-tu-can-dong-dien.html", grade: 12, icon: "🧲", sgk: "Vật lí 12 · Bài 14–15", vars: "3 biến · Cân dòng điện",
    title: "Lực từ (F = BIL sinα) & Thí nghiệm Cân dòng điện",
    desc: "Thay đổi chiều/cường độ I, cảm ứng từ B và góc α để xem quy tắc bàn tay trái và số chỉ cân điện tử." },
  { id: "vl12-05", file: "vl12-05-cam-ung-lenz-may-phat-ac.html", grade: 12, icon: "⚙️", sgk: "Vật lí 12 · Bài 16–18", vars: "3 biến · Đồ thị Φ–e",
    title: "Từ thông Φ = BS cosα, Định luật Lenz & Máy phát xoay chiều",
    desc: "Quay khung dây trong từ trường đều xem đồ thị từ thông Φ(t) và suất điện động e(t) vuông pha nhau." },
  { id: "vl12-06", file: "vl12-06-tan-xa-rutherford-hat-nhan.html", grade: 12, icon: "⚛️", sgk: "Vật lí 12 · Bài 21–22", vars: "3 biến · Hạt nhân",
    title: "Thí nghiệm Tán xạ hạt Alpha (Rutherford) & Phân hạch dây chuyền",
    desc: "Bắn hạt α qua lá vàng khám phá hạt nhân nhỏ đặc và điều khiển thanh hấp thụ neutron trong phản ứng U-235." },
  { id: "vl12-07", file: "vl12-07-phong-xa-chu-ki-ban-ra.html", grade: 12, icon: "☢️", sgk: "Vật lí 12 · Bài 23–24", vars: "3 biến · Tiếng Geiger",
    title: "Định luật Phóng xạ (N = N₀·2⁻ᵗ/ᵀ) & Định tuổi Carbon-14",
    desc: "Theo dõi 256 hạt nhân phân rã ngẫu nhiên kèm tiếng máy đếm Geiger thật và vẽ đường cong chu kì bán rã T." }
];

/**
 * Tu dong chen thanh dieu huong truoc / tiep theo cung khoi vao cuoi trang thi nghiem
 */
window.renderLabFooterNav = function (currentId) {
  const host = document.getElementById("labFooterNav");
  if (!host || !window.LAB_CATALOG) return;
  const cur = window.LAB_CATALOG.find((x) => x.id === currentId);
  if (!cur) return;
  const sameGrade = window.LAB_CATALOG.filter((x) => x.grade === cur.grade);
  const idx = sameGrade.findIndex((x) => x.id === currentId);
  const prev = idx > 0 ? sameGrade[idx - 1] : null;
  const next = idx < sameGrade.length - 1 ? sameGrade[idx + 1] : null;
  host.innerHTML = `
    <div>${prev ? `<a class="nav-link" href="${prev.file}">◀ ${prev.icon} ${prev.title.split("—")[0].slice(0, 34)}...</a>` : `<a class="nav-link" href="index.html">🏠 Về Trang chủ (47 thí nghiệm)</a>`}</div>
    <div class="footer-brand">Phòng Thí Nghiệm Ảo Vật Lý 6–12 • GV. Nguyễn Truyền (KNTT)</div>
    <div>${next ? `<a class="nav-link" href="${next.file}">${next.icon} ${next.title.split("—")[0].slice(0, 34)}... ▶</a>` : `<a class="nav-link" href="index.html">🏠 Chọn khối lớp khác ▶</a>`}</div>
  `;
};
