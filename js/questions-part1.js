// Chương 1 (Câu 1–20), Chương 2 (Câu 21–40), Chương 3 (Câu 41–47)
// Nguồn: Bộ Kĩ Năng A+ Vật lí Đại cương 2 – CLB Hỗ trợ Học tập Bách Khoa
window.CHAPTERS_META = [
  { id: 1, code: "C1", title: "Điện trường tĩnh", subtitle: "Coulomb, Gauss, điện thế & công", color: "#0284c7", soft: "#e0f2fe", icon: "bolt", sourceType: "pdf", originalCount: 20, pages: "Trang 4–10" },
  { id: 2, code: "C2", title: "Vật dẫn", subtitle: "Cân bằng tĩnh điện, điện dung & tụ điện", color: "#0369a1", soft: "#dbeafe", icon: "layers", sourceType: "pdf", originalCount: 20, pages: "Trang 26–31" },
  { id: 3, code: "C3", title: "Điện môi", subtitle: "Phân cực, điện cảm & điều kiện biên", color: "#0891b2", soft: "#cffafe", icon: "cube", sourceType: "pdf", originalCount: 7, pages: "Trang 38–41" },
  { id: 4, code: "C4", title: "Từ trường", subtitle: "Biot–Savart, Ampere, Lorentz & từ thông", color: "#0284c7", soft: "#e0f2fe", icon: "magnet", sourceType: "pdf", originalCount: 38, pages: "Trang 45–55" },
  { id: 5, code: "C5", title: "Cảm ứng điện từ", subtitle: "Faraday, Lenz, tự cảm & năng lượng từ", color: "#0e7490", soft: "#cffafe", icon: "loop", sourceType: "pdf", originalCount: 21, pages: "Trang 70–75" },
  { id: 6, code: "C6", title: "Vật liệu từ", subtitle: "Nghịch từ, thuận từ, sắt từ & Curie", color: "#0369a1", soft: "#e0f2fe", icon: "compass", sourceType: "pdf", originalCount: 4, pages: "Trang 81–82" },
  { id: 7, code: "C7", title: "Trường điện từ & Maxwell", subtitle: "Điện trường xoáy, dòng dịch & hệ Maxwell", color: "#0284c7", soft: "#e0f2fe", icon: "wave", sourceType: "theory", originalCount: 10, pages: "Trang 88–93" },
  { id: 8, code: "C8–9", title: "Dao động & Sóng điện từ", subtitle: "Mạch LC/RLC, cộng hưởng & vectơ Poynting", color: "#0891b2", soft: "#cffafe", icon: "pulse", sourceType: "theory", originalCount: 10, pages: "Trang 94–101" }
];

window.QUIZ_QUESTIONS_PART1 = [
  // ===================== CHƯƠNG 1: ĐIỆN TRƯỜNG TĨNH (1–20) =====================
  {
    id: 1,
    chapterId: 1,
    source: "pdf",
    question: "Phát biểu nào sau đây là **SAI**?",
    options: [
      "Hai điện tích cùng dấu thì đẩy nhau, trái dấu thì hút nhau.",
      "Điện tích của một hệ cô lập luôn không đổi.",
      "Điện tích của electron là điện tích nguyên tố.",
      "Lực tương tác giữa các điện tích điểm tỉ lệ nghịch với khoảng cách giữa chúng."
    ],
    answer: 3,
    formula: "F = \\frac{1}{4\\pi\\varepsilon\\varepsilon_0}\\frac{|q_1 q_2|}{r^2}",
    explanation: "Theo định luật Coulomb, độ lớn lực tương tác giữa hai điện tích điểm tỉ lệ thuận với tích độ lớn hai điện tích và **tỉ lệ nghịch với bình phương khoảng cách** ($r^2$) giữa chúng, không phải tỉ lệ nghịch với khoảng cách $r$.",
    wrongNotes: [
      "A đúng: tính chất cơ bản của tương tác tĩnh điện.",
      "B đúng: định luật bảo toàn điện tích trong hệ cô lập.",
      "C đúng: độ lớn điện tích của electron $|e| = 1{,}6\\cdot 10^{-19}\\,\\text{C}$ là điện tích nguyên tố."
    ]
  },
  {
    id: 2,
    chapterId: 1,
    source: "pdf",
    question: "Phát biểu nào sau đây là **SAI**?",
    options: [
      "Vectơ cường độ điện trường là đại lượng đặc trưng cho điện trường về phương diện tác dụng lực.",
      "Trong môi trường điện môi đẳng hướng, cường độ điện trường giảm $\\varepsilon$ lần so với trong chân không.",
      "Đơn vị đo cường độ điện trường là vôn trên mét ($\\text{V/m}$).",
      "Điện trường tĩnh là điện trường có cường độ $E$ không đổi tại mọi điểm."
    ],
    answer: 3,
    formula: "\\vec{E} = \\vec{E}(\\vec{r}) \\neq \\vec{E}(\\vec{r}, t) \\quad ; \\quad E = \\frac{E_0}{\\varepsilon}",
    explanation: "**Điện trường tĩnh** là điện trường có vectơ $\\vec{E}$ **không đổi theo thời gian** tại mỗi điểm xác định (do các điện tích đứng yên gây ra). Tuy nhiên giữa các điểm khác nhau trong không gian, $\\vec{E}$ vẫn có thể khác nhau. Phát biểu D đang nhầm lẫn giữa *điện trường tĩnh* và *điện trường đều*.",
    wrongNotes: [
      "A đúng: $\\vec{F} = q_0\\vec{E}$.",
      "B đúng: $E = E_0/\\varepsilon$ với $\\varepsilon$ là hằng số điện môi.",
      "C đúng: $1\\,\\text{V/m} = 1\\,\\text{N/C}$."
    ]
  },
  {
    id: 3,
    chapterId: 1,
    source: "pdf",
    question: "Một điện tích điểm $q < 0$ được đặt tại điểm $M$ trên trục của một vành khuyên tâm $O$ mang điện tích dương, sau đó được thả tự do. Kết luận nào sau đây là đúng?",
    options: [
      "Điện tích $q$ dịch chuyển về phía vành khuyên, đến tâm $O$ thì dừng lại.",
      "Điện tích $q$ dịch chuyển nhanh dần về phía vành khuyên, đến tâm $O$ và tiếp tục đi thẳng chậm dần, rồi dừng lại đổi chiều chuyển động.",
      "Điện tích $q$ đứng yên tại $M$.",
      "Điện tích $q$ dịch chuyển từ $M$ ra xa tâm $O$."
    ],
    answer: 1,
    formula: "E_{\\text{trục}} = \\frac{Q x}{4\\pi\\varepsilon_0(R^2 + x^2)^{3/2}} \\quad ; \\quad \\vec{F} = q\\vec{E}",
    explanation: "Vành mang điện dương $Q > 0$ tạo điện trường $\\vec{E}$ trên trục hướng ra xa tâm $O$. Vì $q < 0$ nên lực điện $\\vec{F} = q\\vec{E}$ luôn **hướng về tâm $O$**. Do đó $q$ tăng tốc về phía $O$; khi tới $O$, tuy lực bằng $0$ nhưng do quán tính ($v \\neq 0$), $q$ vượt qua $O$, lúc này lực điện đổi chiều kéo ngược lại nên $q$ chuyển động chậm dần, dừng lại rồi đổi chiều (dao động qua lại quanh $O$)."
  },
  {
    id: 4,
    chapterId: 1,
    source: "pdf",
    question: "Một điện tích điểm dương $q$, khối lượng $m$, lúc đầu đứng yên. Sau đó được thả nhẹ vào điện trường đều có vectơ cường độ điện trường $\\vec{E}$ hướng dọc theo chiều dương của trục $Ox$ (bỏ qua trọng lực và sức cản). Chuyển động của $q$ có tính chất nào sau đây?",
    options: [
      "Thẳng nhanh dần đều theo chiều dương của trục $Ox$ với gia tốc $\\dfrac{qE}{m}$.",
      "Thẳng nhanh dần đều theo chiều âm của trục $Ox$ với gia tốc $\\dfrac{qE}{m}$.",
      "Thẳng đều theo chiều dương của trục $Ox$.",
      "Thẳng đều theo chiều âm của trục $Ox$."
    ],
    answer: 0,
    formula: "\\vec{a} = \\frac{\\vec{F}}{m} = \\frac{q\\vec{E}}{m} = \\text{const}",
    explanation: "Vì $q > 0$ nên lực điện $\\vec{F} = q\\vec{E}$ không đổi và **cùng chiều** với $\\vec{E}$ (chiều dương $Ox$). Ban đầu hạt đứng yên ($v_0 = 0$) nên hạt chuyển động thẳng nhanh dần đều theo chiều dương $Ox$ với gia tốc $a = \\dfrac{qE}{m}$."
  },
  {
    id: 5,
    chapterId: 1,
    source: "pdf",
    question: "Phát biểu nào sau đây là đúng khi nói về cường độ điện trường tại điểm $M$ do điện tích điểm $Q$ gây ra?",
    options: [
      "Tỉ lệ nghịch với khoảng cách từ $Q$ đến $M$.",
      "Phụ thuộc vào giá trị của điện tích thử $q$ đặt vào $M$.",
      "Hướng ra xa $Q$ nếu $Q > 0$.",
      "A, B, C đều đúng."
    ],
    answer: 2,
    formula: "\\vec{E} = \\frac{Q}{4\\pi\\varepsilon\\varepsilon_0 r^2}\\,\\vec{e}_r",
    explanation: "Theo định nghĩa, vectơ cường độ điện trường do điện tích điểm $Q$ gây ra hướng **ra xa $Q$ nếu $Q > 0$** và hướng về phía $Q$ nếu $Q < 0$.",
    wrongNotes: [
      "A sai: $E$ tỉ lệ nghịch với **bình phương** khoảng cách ($r^2$), không phải $r$.",
      "B sai: $\\vec{E}$ chỉ phụ thuộc vào $Q$, môi trường và vị trí $M$, không phụ thuộc điện tích thử $q$."
    ]
  },
  {
    id: 6,
    chapterId: 1,
    source: "pdf",
    question: "Một điện trường có vectơ cường độ điện trường $\\vec{E}$ được biểu diễn bởi công thức: $\\vec{E} = E_x\\,\\vec{i} + E_y\\,\\vec{j} + E_z\\,\\vec{k}$, trong đó $E_x, E_y, E_z$ là các hằng số và $\\vec{i}, \\vec{j}, \\vec{k}$ là các vectơ đơn vị của hệ tọa độ Descartes. Điện trường này là:",
    options: [
      "Điện trường xoáy.",
      "Điện trường tĩnh, đều.",
      "Điện trường tĩnh, không đều.",
      "Điện trường biến thiên."
    ],
    answer: 1,
    formula: "\\vec{E} = \\text{const} \\implies \\frac{\\partial \\vec{E}}{\\partial t} = \\vec{0},\\quad \\vec{E}(\\vec{r}) = \\text{const}",
    explanation: "Vì các thành phần $E_x, E_y, E_z$ đều là hằng số nên vectơ $\\vec{E}$ vừa không đổi theo **thời gian** (điện trường tĩnh) vừa không đổi theo **vị trí** trong không gian (điện trường đều)."
  },
  {
    id: 7,
    chapterId: 1,
    source: "pdf",
    question: "Hai điện tích điểm $Q_1, Q_2$ lần lượt gây ra tại $M$ các vectơ cường độ điện trường $\\vec{E}_1$ và $\\vec{E}_2$. Phát biểu nào sau đây là đúng khi nói về vectơ cường độ điện trường tổng hợp tại $M$?",
    options: [
      "$\\vec{E} = \\vec{E}_1 + \\vec{E}_2$ nếu $Q_1, Q_2$ cùng dấu.",
      "$\\vec{E} = \\vec{E}_1 - \\vec{E}_2$ nếu $Q_1, Q_2$ trái dấu.",
      "Luôn được tính bởi công thức: $\\vec{E} = \\vec{E}_1 + \\vec{E}_2$.",
      "$E = E_1 + E_2$."
    ],
    answer: 2,
    formula: "\\vec{E} = \\sum_{i=1}^{n} \\vec{E}_i",
    explanation: "Theo **nguyên lý chồng chất điện trường**, vectơ cường độ điện trường tổng hợp luôn bằng **tổng vectơ** của các điện trường thành phần: $\\vec{E} = \\vec{E}_1 + \\vec{E}_2$, bất kể dấu hay vị trí của $Q_1, Q_2$.",
    wrongNotes: [
      "A và B sai vì giới hạn dấu không cần thiết (B còn sai dấu cộng vectơ).",
      "D sai vì độ lớn $E = \\sqrt{E_1^2 + E_2^2 + 2E_1 E_2\\cos\\alpha}$ chỉ bằng $E_1 + E_2$ khi $\\vec{E}_1 \\uparrow\\uparrow \\vec{E}_2$."
    ]
  },
  {
    id: 8,
    chapterId: 1,
    source: "pdf",
    question: "Gọi $\\vec{e}_r$ là vectơ đơn vị hướng từ điện tích điểm $Q$ đến điểm $M$; $r$ là khoảng cách từ $Q$ đến $M$; $\\varepsilon_0$ là hằng số điện, $\\varepsilon$ là hệ số điện môi của môi trường và $q$ là điện tích thử. Biểu thức nào sau đây xác định vectơ cường độ điện trường do điện tích $Q$ gây ra tại $M$?",
    options: [
      "$\\vec{E} = \\dfrac{Q}{4\\pi\\varepsilon\\varepsilon_0 r^2}\\,\\vec{e}_r$",
      "$\\vec{E} = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 r^2}\\,\\vec{e}_r$",
      "$\\vec{E} = \\dfrac{Qq}{4\\pi\\varepsilon\\varepsilon_0 r^2}\\,\\vec{e}_r$",
      "$\\vec{E} = \\dfrac{Q}{4\\pi\\varepsilon\\varepsilon_0 r^3}\\,\\vec{e}_r$"
    ],
    answer: 0,
    formula: "\\vec{E} = \\frac{Q}{4\\pi\\varepsilon\\varepsilon_0 r^2}\\,\\vec{e}_r = \\frac{Q}{4\\pi\\varepsilon\\varepsilon_0 r^3}\\,\\vec{r}",
    explanation: "Vì $\\vec{e}_r = \\dfrac{\\vec{r}}{r}$ là vectơ **đơn vị** ($|\\vec{e}_r| = 1$) nên mẫu số là $r^2$. Nếu viết theo vectơ vị trí $\\vec{r}$ (có độ lớn $r$) thì mẫu mới là $r^3$.",
    wrongNotes: [
      "B sai vì dùng điện tích thử $q$ thay vì $Q$.",
      "C sai vì đó là lực Coulomb $\\vec{F}$, không phải $\\vec{E}$.",
      "D sai vì dư một bậc $r$ ở mẫu khi đã dùng vectơ đơn vị $\\vec{e}_r$."
    ]
  },
  {
    id: 9,
    chapterId: 1,
    source: "pdf",
    question: "Mặt phẳng $(P)$ rộng vô hạn, tích điện đều với mật độ điện mặt $\\sigma$. Cường độ điện trường do mặt phẳng này gây ra tại điểm $M$ trong không khí, cách $(P)$ một khoảng $a$ được tính bởi biểu thức nào sau đây?",
    options: [
      "$E = \\dfrac{\\sigma}{\\varepsilon_0}$",
      "$E = \\dfrac{2\\sigma}{\\varepsilon_0}$",
      "$E = \\dfrac{\\sigma}{2\\varepsilon_0}$",
      "$E = \\dfrac{\\sigma}{2a\\varepsilon_0}$"
    ],
    answer: 2,
    formula: "\\oint\\limits_{(S)} \\vec{D}\\cdot d\\vec{S} = 2DS = \\sigma S \\implies E = \\frac{\\sigma}{2\\varepsilon_0}",
    explanation: "Áp dụng định lý Ostrogradski–Gauss cho mặt trụ kín xuyên qua mặt phẳng vô hạn: thông lượng qua hai đáy bằng $2DS = \\sigma S \\Rightarrow D = \\dfrac{\\sigma}{2}$. Trong không khí ($\\varepsilon \\approx 1$): $E = \\dfrac{D}{\\varepsilon_0} = \\dfrac{\\sigma}{2\\varepsilon_0}$, **không phụ thuộc khoảng cách $a$**."
  },
  {
    id: 10,
    chapterId: 1,
    source: "pdf",
    question: "Một vòng dây tròn, bán kính $R$ tích điện đều với điện tích tổng cộng là $Q$, đặt trong không khí. Cường độ điện trường tại tâm vòng dây được tính theo biểu thức nào sau đây?",
    options: [
      "$E = \\dfrac{k|Q|}{R^2}$",
      "$E = \\dfrac{k|Q|}{\\sqrt{2}R^2}$",
      "$E = \\dfrac{k|Q|}{2\\sqrt{2}R^2}$",
      "$E = 0$"
    ],
    answer: 3,
    formula: "E = \\frac{k|Q|h}{(R^2 + h^2)^{3/2}} \\xrightarrow{h=0} 0",
    explanation: "Do tính đối xứng cầu/tròn của vòng dây tích điện đều, mọi cặp phần tử $dq$ đối xứng qua tâm $O$ gây ra tại tâm hai vectơ $d\\vec{E}$ cùng độ lớn nhưng **ngược chiều**, triệt tiêu lẫn nhau hoàn toàn. Vì vậy $E = 0$."
  },
  {
    id: 11,
    chapterId: 1,
    source: "pdf",
    question: "Một sợi dây thẳng dài vô hạn, đặt trong không khí, tích điện đều với mật độ điện tích dài $\\lambda$. Cường độ điện trường do sợi dây này gây ra tại điểm $M$ cách dây một đoạn $h$ được tính bởi biểu thức nào sau đây? $\\left(k = 9\\cdot 10^9\\,\\dfrac{\\text{N}\\cdot\\text{m}^2}{\\text{C}^2}\\right)$",
    options: [
      "$E = \\dfrac{k|\\lambda|}{h}$",
      "$E = \\dfrac{2k|\\lambda|}{h}$",
      "$E = \\dfrac{k|\\lambda|}{h^2}$",
      "$E = \\dfrac{k|\\lambda|}{2h}$"
    ],
    answer: 1,
    formula: "E = \\frac{|\\lambda|}{2\\pi\\varepsilon_0 h} = 2\\cdot\\frac{1}{4\\pi\\varepsilon_0}\\frac{|\\lambda|}{h} = \\frac{2k|\\lambda|}{h}",
    explanation: "Cường độ điện trường của dây thẳng dài vô hạn là $E = \\dfrac{|\\lambda|}{2\\pi\\varepsilon_0 h}$. Nhân cả tử và mẫu với $2$ và thay $k = \\dfrac{1}{4\\pi\\varepsilon_0}$, ta được $E = \\dfrac{2k|\\lambda|}{h}$."
  },
  {
    id: 12,
    chapterId: 1,
    source: "pdf",
    question: "Phát biểu nào sau đây là **SAI**?",
    options: [
      "Thông lượng của vectơ cường độ điện trường gửi qua mặt $(S)$ gọi là điện thông $\\Phi_E$.",
      "Điện thông $\\Phi_E$ là đại lượng vô hướng có thể dương, âm hoặc bằng không.",
      "Điện thông $\\Phi_E$ gửi qua một mặt $(S)$ bất kì luôn bằng không.",
      "Trong hệ SI, đơn vị đo điện thông $\\Phi_E$ là vôn mét ($\\text{V}\\cdot\\text{m}$)."
    ],
    answer: 2,
    formula: "\\Phi_E = \\int\\limits_{(S)} \\vec{E}\\cdot d\\vec{S} \\quad ; \\quad \\oint\\limits_{(S_{\\text{kín}})} \\vec{D}\\cdot d\\vec{S} = \\sum q_i",
    explanation: "Điện thông qua một mặt $(S)$ bất kì **nói chung khác không** (nó có thể dương, âm hoặc bằng $0$ tùy góc giữa $\\vec{E}$ và pháp tuyến $d\\vec{S}$). Ngay cả với mặt kín, $\\Phi_E$ chỉ bằng $0$ khi tổng đại số điện tích bên trong mặt kín bằng $0$."
  },
  {
    id: 13,
    chapterId: 1,
    source: "pdf",
    question: "Đường sức của điện trường là đường:",
    options: [
      "vuông góc với vectơ cường độ điện trường $\\vec{E}$ tại điểm đó.",
      "mà tiếp tuyến với nó tại mỗi điểm trùng với phương của vectơ cường độ điện trường $\\vec{E}$ tại điểm đó.",
      "mà pháp tuyến với nó tại mỗi điểm trùng với phương của vectơ cường độ điện trường $\\vec{E}$ tại điểm đó.",
      "do các hạt nam châm sắt từ vẽ nên."
    ],
    answer: 1,
    formula: "\\vec{E} \\parallel \\text{tiếp tuyến đường sức}",
    explanation: "Theo định nghĩa, đường sức điện trường là đường mà **tiếp tuyến** tại mỗi điểm trùng với phương của vectơ $\\vec{E}$, và chiều của đường sức là chiều của $\\vec{E}$ tại điểm đó."
  },
  {
    id: 14,
    chapterId: 1,
    source: "pdf",
    question: "Điện tích $q$ di chuyển trong điện trường của điện tích $Q$, từ điểm $M$ đến điểm $N$, cách $Q$ những khoảng $r_M, r_N$ trong không khí. Biểu thức nào sau đây tính công của lực điện trường?",
    options: [
      "$A = q\\left(\\dfrac{kQ}{r_M} - \\dfrac{kQ}{r_N}\\right)$",
      "$A = |q|\\left(\\dfrac{kQ}{r_M} - \\dfrac{kQ}{r_N}\\right)$",
      "$A = q\\left(\\dfrac{kQ}{r_N} - \\dfrac{kQ}{r_M}\\right)$",
      "$A = |Qq|\\left(\\dfrac{k}{r_M} - \\dfrac{k}{r_N}\\right)$"
    ],
    answer: 0,
    formula: "A_{MN} = \\int\\limits_{r_M}^{r_N} \\frac{kQq}{r^2}\\,dr = q(V_M - V_N) = q\\left(\\frac{kQ}{r_M} - \\frac{kQ}{r_N}\\right)",
    explanation: "Công của lực tĩnh điện bằng tích điện tích $q$ nhân với **hiệu điện thế giữa điểm đầu và điểm cuối**: $A_{MN} = q(V_M - V_N)$. Lưu ý $q$ và $Q$ giữ nguyên **dấu đại số** (không lấy giá trị tuyệt đối)."
  },
  {
    id: 15,
    chapterId: 1,
    source: "pdf",
    question: "Công thức của định lý Ostrogradski–Gauss về điện trường:",
    options: [
      "$\\Phi_E = \\displaystyle\\int\\limits_{(S)} \\vec{E}\\cdot d\\vec{S}$",
      "$\\displaystyle\\oint\\limits_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum_i q_{i\\text{ trong }(S)}$",
      "$\\displaystyle\\oint\\limits_{(C)} \\vec{E}\\cdot d\\vec{\\ell} = 0$",
      "$\\displaystyle\\oint\\limits_{(S)} \\vec{E}\\cdot d\\vec{S} = \\sum_i q_{i\\text{ trong }(S)}$"
    ],
    answer: 1,
    formula: "\\oint\\limits_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum_i q_{i\\text{ trong }(S)}",
    explanation: "Định lý Ostrogradski–Gauss đối với điện trường phát biểu: thông lượng của **vectơ cảm ứng điện** $\\vec{D}$ gửi qua một mặt kín $(S)$ bất kì bằng tổng đại số các điện tích tự do nằm trong mặt kín đó.",
    wrongNotes: [
      "A chỉ là định nghĩa điện thông $\\Phi_E$ qua mặt hở.",
      "C là tính chất trường thế của điện trường tĩnh.",
      "D sai vì thiếu hằng số $\\varepsilon_0\\varepsilon$ (phải là $\\oint \\vec{E}\\cdot d\\vec{S} = \\frac{1}{\\varepsilon_0\\varepsilon}\\sum q_i$)."
    ]
  },
  {
    id: 16,
    chapterId: 1,
    source: "pdf",
    question: "Hai quả cầu kim loại nhỏ, giống hệt nhau, tích điện cùng dấu $q_1 \\neq q_2$, đặt cách nhau một khoảng $r$ trong không khí thì đẩy nhau một lực $F_1$. Nếu cho chúng chạm nhau rồi đưa về vị trí cũ thì chúng:",
    options: [
      "Hút nhau một lực $F_2 > F_1$.",
      "Đẩy nhau một lực $F_2 < F_1$.",
      "Đẩy nhau một lực $F_2 > F_1$.",
      "Không tương tác với nhau nữa."
    ],
    answer: 2,
    formula: "q' = \\frac{q_1 + q_2}{2} \\implies q'^2 = \\left(\\frac{q_1 + q_2}{2}\\right)^2 > q_1 q_2 \\quad (q_1 \\neq q_2)",
    explanation: "Vì hai quả cầu kim loại giống hệt nhau nên sau khi chạm nhau, điện tích chia đều: $q_1' = q_2' = \\dfrac{q_1 + q_2}{2}$ (vẫn cùng dấu nên **đẩy nhau**). Theo bất đẳng thức Cauchy (AM–GM) cho hai số cùng dấu khác nhau: $\\left(\\dfrac{q_1 + q_2}{2}\\right)^2 > q_1 q_2 \\Rightarrow F_2 > F_1$."
  },
  {
    id: 17,
    chapterId: 1,
    source: "pdf",
    question: "Diện tích phẳng $S$ nằm trong mặt phẳng $(Oxy)$, điện trường đều có vectơ cường độ điện trường $\\vec{E} = a\\,\\vec{i} + b\\,\\vec{j}$ với $a, b$ là những hằng số dương. Thông lượng điện trường $\\Phi_E$ qua diện tích $S$ sẽ là:",
    options: [
      "$\\Phi_E = \\sqrt{a^2 + b^2}\\,S$",
      "$\\Phi_E = aS$",
      "$\\Phi_E = 0$",
      "$\\Phi_E = bS$"
    ],
    answer: 2,
    formula: "\\vec{S} = \\pm S\\,\\vec{k} \\implies \\Phi_E = \\vec{E}\\cdot\\vec{S} = (a\\,\\vec{i} + b\\,\\vec{j})\\cdot(\\pm S\\,\\vec{k}) = 0",
    explanation: "Mặt phẳng $(Oxy)$ có vectơ pháp tuyến song song trục $Oz$, tức là $\\vec{S} = \\pm S\\,\\vec{k}$. Trong khi đó $\\vec{E} = a\\,\\vec{i} + b\\,\\vec{j}$ nằm hoàn toàn trong mặt phẳng $(Oxy)$ nên $\\vec{E} \\perp \\vec{S}$ ($\\alpha = 90^\\circ$), dẫn tới $\\Phi_E = \\vec{E}\\cdot\\vec{S} = 0$."
  },
  {
    id: 18,
    chapterId: 1,
    source: "pdf",
    question: "Một đĩa tròn bán kính $R$ tích điện đều với mật độ điện tích mặt $\\sigma$, đặt trong không khí. Phát biểu nào sau đây **SAI**, khi nói về vectơ cường độ điện trường tại những điểm nằm ngoài đĩa, gần tâm $O$ của đĩa?",
    options: [
      "Vuông góc với mặt phẳng của đĩa tròn.",
      "Hướng ra xa đĩa, nếu $\\sigma > 0$.",
      "$E = 0$.",
      "Hướng lại gần đĩa, nếu $\\sigma < 0$."
    ],
    answer: 2,
    formula: "E_{\\text{đĩa}} = \\frac{|\\sigma|}{2\\varepsilon_0}\\left(1 - \\frac{h}{\\sqrt{R^2 + h^2}}\\right) \\xrightarrow{h \\ll R} \\frac{|\\sigma|}{2\\varepsilon_0} \\neq 0",
    explanation: "Tại những điểm **nằm ngoài đĩa, rất gần tâm $O$** ($0 < h \\ll R$), đĩa tròn tác dụng như mặt phẳng vô hạn nên $E \\approx \\dfrac{|\\sigma|}{2\\varepsilon_0} \\neq 0$. Phát biểu $E = 0$ là **SAI** (chỉ tại đúng tâm $O$ trên mặt đĩa do đối xứng mới có thành phần trong mặt phẳng triệt tiêu)."
  },
  {
    id: 19,
    chapterId: 1,
    source: "pdf",
    question: "Phát biểu nào sau đây về đường sức điện là **sai**:",
    options: [
      "Đường sức điện có phương trùng với phương của lực điện trường.",
      "Đường sức điện đi ra từ điện tích dương và kết thúc là điện tích âm.",
      "Qua một điểm chỉ vẽ được duy nhất một đường sức điện.",
      "Tập hợp các đường sức của điện trường được gọi là điện phổ."
    ],
    answer: 0,
    pdfNote: "Câu hỏi gốc trong ngân hàng CLB HTHT chọn đáp án A vì đường sức điện nói chung là đường cong — phải phát biểu chính xác là \"tiếp tuyến với đường sức điện tại mỗi điểm có phương trùng với phương của lực điện trường\". (Lưu ý thêm: phát biểu B áp dụng cho điện trường tĩnh, C đúng tại mọi điểm thường không có $E=0$ hay điện tích điểm).",
    explanation: "Vì đường sức điện nói chung là một **đường cong**, bản thân đường cong không có \"một phương\" duy nhất. Phát biểu đúng phải là: **tiếp tuyến** tại mỗi điểm của đường sức điện mới trùng với phương của vectơ $\\vec{E}$ (và phương của lực điện trường $\\vec{F} = q\\vec{E}$)."
  },
  {
    id: 20,
    chapterId: 1,
    source: "pdf",
    question: "Hai mặt phẳng rộng vô hạn, tích điện đều với mật độ điện tích mặt $+\\sigma$ và $-\\sigma$, đặt trong không khí, song song nhau, cách nhau một khoảng $2a$. Chọn gốc điện thế tại mặt phẳng $+\\sigma$. Tính điện thế tại điểm nằm cách đều hai mặt phẳng một khoảng $a$.",
    options: [
      "$V = \\dfrac{a\\cdot\\sigma}{2\\varepsilon_0}$",
      "$V = -\\dfrac{a\\cdot\\sigma}{2\\varepsilon_0}$",
      "$V = \\dfrac{a\\cdot\\sigma}{\\varepsilon_0}$",
      "$V = -\\dfrac{a\\cdot\\sigma}{\\varepsilon_0}$"
    ],
    answer: 3,
    solutionDiagram: "two_planes_20",
    formula: "E = \\frac{\\sigma}{\\varepsilon_0} \\quad ; \\quad V_{+\\sigma} - V_M = E\\cdot a \\implies V_M = -\\frac{a\\sigma}{\\varepsilon_0}",
    explanation: "Trong khoảng giữa hai mặt phẳng vô hạn tích điện trái dấu $\\pm\\sigma$, điện trường đều có độ lớn $E = \\dfrac{\\sigma}{\\varepsilon_0}$ và hướng từ bản $+\\sigma$ sang bản $-\\sigma$. Vì $\\vec{E}$ hướng theo chiều điện thế giảm nên $V_{+\\sigma} - V_M = E\\cdot a$. Với mốc $V_{+\\sigma} = 0$, ta được $V_M = -Ea = -\\dfrac{a\\sigma}{\\varepsilon_0}$."
  },

  // ===================== CHƯƠNG 2: VẬT DẪN (21–40) =====================
  {
    id: 21,
    chapterId: 2,
    source: "pdf",
    question: "Chọn phát biểu **đúng**:",
    options: [
      "Hòn bi sắt nằm trên bàn gỗ khô, sau khi được tích điện thì điện tích phân bố đều trong thể tích hòn bi.",
      "Vật tích điện mà có điện tích phân bố trong thể tích của vật thì chắc chắn nó không phải là kim loại.",
      "Một lá thép hình lục giác đều được tích điện, thì điện tích sẽ phân bố đều trên bề mặt lá thép.",
      "Các vật bằng kim loại, nếu nhiễm điện thì điện tích luôn phân bố đều trên mặt ngoài của vật."
    ],
    answer: 1,
    formula: "\\vec{E}_{\\text{trong}} = \\vec{0} \\implies \\sum q_{\\text{trong}} = \\oint\\limits_{(S)} \\vec{D}\\cdot d\\vec{S} = 0",
    explanation: "Với vật dẫn (kim loại) ở trạng thái cân bằng tĩnh điện, điện tích **chỉ phân bố trên bề mặt ngoài** (và không đều nếu hình dạng không phải mặt cầu — tập trung mạnh ở góc/mũi nhọn). Do đó, nếu điện tích phân bố trong thể tích vật thì chắc chắn vật đó không phải là kim loại.",
    wrongNotes: [
      "A sai: bi sắt là kim loại nên điện tích chỉ nằm trên bề mặt.",
      "C sai: lá thép lục giác có các cạnh, đỉnh nhọn nên mật độ điện mặt không đều.",
      "D sai: chỉ phân bố đều trên vật dẫn có dạng mặt cầu cô lập."
    ]
  },
  {
    id: 22,
    chapterId: 2,
    source: "pdf",
    question: "Tích điện $Q < 0$ cho một quả tạ hình cầu bằng thép. Phát biểu nào sau đây là **SAI**?",
    options: [
      "Điện tích không phân bố trong lòng quả tạ.",
      "Ở trong lòng quả tạ, cường độ điện trường triệt tiêu.",
      "Điện tích phân bố đều trên bề mặt quả tạ.",
      "Điện thế tại tâm $O$ lớn hơn ở bề mặt quả tạ."
    ],
    answer: 3,
    formula: "V_{\\text{trong}} = V_{\\text{bề mặt}} = \\frac{Q}{4\\pi\\varepsilon_0 R} = \\text{const}",
    explanation: "Vật dẫn ở trạng thái cân bằng tĩnh điện là **vật đẳng thế**: vì $\\vec{E}_{\\text{trong}} = \\vec{0}$ nên $V_{\\text{tâm } O} - V_{\\text{bề mặt}} = \\int \\vec{E}\\cdot d\\vec{s} = 0 \\Rightarrow V_O = V_{\\text{bề mặt}}$ (dù $Q < 0$ hay $Q > 0$). Do đó D sai."
  },
  {
    id: 23,
    chapterId: 2,
    source: "pdf",
    question: "Một vật dẫn tích điện thì điện tích của vật dẫn đó sẽ phân bố:",
    options: [
      "đều trong toàn thể tích vật dẫn.",
      "đều trên bề mặt vật dẫn.",
      "chỉ bên trong lòng vật dẫn.",
      "chỉ trên bề mặt vật dẫn, phụ thuộc hình dáng bề mặt."
    ],
    answer: 3,
    explanation: "Khi vật dẫn cân bằng tĩnh điện, toàn bộ điện tích dư phân bố **chỉ trên bề mặt ngoài** và mật độ điện mặt $\\sigma$ phụ thuộc vào độ cong/hình dáng bề mặt (tập trung ở chỗ lồi nhọn, rất ít ở chỗ lõm)."
  },
  {
    id: 24,
    chapterId: 2,
    source: "pdf",
    question: "Tụ điện phẳng không khí được tích điện $Q$, rồi ngắt khỏi nguồn. Ta cho hai bản tụ rời xa nhau một chút thì:",
    options: [
      "điện tích $Q$ của tụ không đổi.",
      "hiệu điện thế giữa hai bản tụ không đổi.",
      "hiệu điện thế giữa hai bản tụ giảm.",
      "cường độ điện trường trong lòng tụ điện tăng."
    ],
    answer: 0,
    formula: "Q = \\text{const} \\quad ; \\quad C = \\frac{\\varepsilon_0 S}{d}\\downarrow \\implies U = \\frac{Q}{C}\\uparrow,\\quad E = \\frac{Q}{\\varepsilon_0 S} = \\text{const}",
    explanation: "Khi **ngắt tụ khỏi nguồn**, điện tích $Q$ trên hai bản tụ được cô lập nên **không đổi**. Khi tăng khoảng cách $d$, điện dung $C$ giảm $\\Rightarrow U = Q/C$ tăng, còn cường độ điện trường $E = \\dfrac{\\sigma}{\\varepsilon_0} = \\dfrac{Q}{\\varepsilon_0 S}$ vẫn không đổi."
  },
  {
    id: 25,
    chapterId: 2,
    source: "pdf",
    question: "Tụ điện phẳng không khí được mắc cố định với ắcqui. Cho hai bản tụ tiến lại gần nhau một chút. Phát biểu nào sau đây là **SAI**?",
    options: [
      "Cường độ điện trường trong lòng tụ tăng.",
      "Năng lượng của tụ không đổi.",
      "Hiệu điện thế giữa hai bản tụ không đổi.",
      "Điện dung của tụ tăng."
    ],
    answer: 1,
    formula: "U = \\text{const} \\quad ; \\quad d\\downarrow \\implies C = \\frac{\\varepsilon_0 S}{d}\\uparrow,\\quad E = \\frac{U}{d}\\uparrow,\\quad W = \\frac{1}{2}CU^2\\uparrow",
    explanation: "Vì tụ vẫn **mắc cố định với ắcqui** nên $U = \\text{const}$. Khi $d$ giảm thì điện dung $C = \\dfrac{\\varepsilon_0 S}{d}$ tăng, kéo theo năng lượng $W = \\dfrac{1}{2}CU^2$ **tăng lên**, không phải không đổi. Vậy B sai."
  },
  {
    id: 26,
    chapterId: 2,
    source: "pdf",
    question: "Tụ điện phẳng không khí được tích điện $Q$ rồi ngắt khỏi nguồn. Ta lấp đầy lòng tụ một chất điện môi $\\varepsilon = 3$, thì:",
    options: [
      "cường độ điện trường trong lòng tụ giảm.",
      "điện tích $Q$ của tụ giảm.",
      "điện dung của tụ giảm $3$ lần.",
      "điện áp giữa hai bản tụ không đổi."
    ],
    answer: 0,
    formula: "Q = \\text{const} \\implies C' = 3C,\\quad E' = \\frac{E_0}{3},\\quad U' = \\frac{U_0}{3}",
    explanation: "Ngắt tụ khỏi nguồn $\\Rightarrow Q = \\text{const}$. Đưa điện môi $\\varepsilon = 3$ lấp đầy lòng tụ làm $C' = \\varepsilon C = 3C$ (tăng 3 lần), do đó $U' = Q/C' = U_0/3$ và $E' = E_0/\\varepsilon = E_0/3$ (**giảm 3 lần**)."
  },
  {
    id: 27,
    chapterId: 2,
    source: "pdf",
    question: "Một tụ điện phẳng không khí được tích điện, điện tích trên bản cực là $Q$. Ngắt tụ khỏi nguồn và đưa khối điện môi có hằng số điện môi $\\varepsilon = 6$ lấp đầy khoảng không gian giữa hai bản cực. Câu nào dưới đây là **SAI**?",
    options: [
      "Điện tích ở hai bản cực không đổi.",
      "Trị số của vectơ điện cảm giảm đi $6$ lần.",
      "Cường độ điện trường trong tụ điện giảm đi $6$ lần.",
      "Hiệu điện thế giữa hai bản cực giảm đi $6$ lần."
    ],
    answer: 1,
    formula: "D = \\sigma = \\frac{Q}{S} = \\text{const} \\quad ; \\quad E = \\frac{D}{\\varepsilon_0\\varepsilon} = \\frac{E_0}{6}",
    explanation: "Vectơ điện cảm $\\vec{D}$ chỉ phụ thuộc vào **điện tích tự do**: $D = \\sigma = \\dfrac{Q}{S}$. Do ngắt nguồn nên $Q$ không đổi $\\Rightarrow$ độ lớn của $\\vec{D}$ **không đổi** (chỉ có $E$ và $U$ giảm $6$ lần). Vì vậy B sai."
  },
  {
    id: 28,
    chapterId: 2,
    source: "pdf",
    question: "Điện dung của hệ hai vật dẫn phụ thuộc vào:",
    options: [
      "điện tích của chúng.",
      "hiệu điện thế giữa chúng.",
      "điện trường giữa chúng.",
      "hình dạng, kích thước, khoảng cách giữa chúng."
    ],
    answer: 3,
    formula: "C = \\frac{\\varepsilon_0\\varepsilon S}{d} \\;(\\text{phẳng}) \\quad ; \\quad C = \\frac{4\\pi\\varepsilon_0\\varepsilon R_1 R_2}{R_2 - R_1} \\;(\\text{cầu})",
    explanation: "Điện dung $C$ là đặc trưng hình học – điện môi của tụ điện: chỉ phụ thuộc **hình dạng, kích thước, vị trí/khoảng cách** giữa hai vật dẫn và môi trường điện môi giữa chúng, không phụ thuộc $Q$ hay $U$."
  },
  {
    id: 29,
    chapterId: 2,
    source: "pdf",
    question: "Đặt một hộp kim loại kín vào điện trường đều có $\\vec{E}$ hướng sang phải. Phát biểu nào sau đây là **SAI**?",
    options: [
      "Các electron tự do của hộp kim loại tập trung về mặt bên phải.",
      "Trong hộp kín cường độ điện trường bằng không.",
      "Điện thế tại điểm bên trong hộp luôn bằng điện thế tại điểm trên mặt hộp.",
      "Mặt ngoài của hộp xuất hiện các điện tích trái dấu."
    ],
    answer: 0,
    formula: "\\vec{F}_e = q_e \\vec{E} = -|e|\\vec{E} \\quad (\\text{ngược chiều } \\vec{E})",
    explanation: "Electron mang điện âm ($q_e < 0$) nên lực điện $\\vec{F}_e = q_e\\vec{E}$ tác dụng lên electron hướng **sang trái** (ngược chiều $\\vec{E}$). Do đó electron tập trung ở mặt **bên trái** (nhiễm điện âm), còn mặt bên phải thiếu electron nên nhiễm điện dương. Vậy A sai."
  },
  {
    id: 30,
    chapterId: 2,
    source: "pdf",
    question: "Chọn phát biểu **đúng**: Điện trường giữa hai bản tụ điện",
    options: [
      "phẳng là điện trường đều.",
      "cầu là điện trường đều.",
      "trụ là điện trường đều.",
      "phẳng, cầu, trụ là các điện trường đều."
    ],
    answer: 0,
    formula: "E_{\\text{phẳng}} = \\frac{\\sigma}{\\varepsilon_0\\varepsilon} = \\text{const} \\quad ; \\quad E_{\\text{cầu}} \\propto \\frac{1}{r^2} \\quad ; \\quad E_{\\text{trụ}} \\propto \\frac{1}{r}",
    explanation: "Chỉ có tụ điện phẳng (khi bỏ qua hiệu ứng bờ) có vectơ $\\vec{E}$ giống nhau về phương, chiều và độ lớn tại mọi điểm bên trong nên là điện trường đều. Tụ cầu ($E \\propto 1/r^2$) và tụ trụ ($E \\propto 1/r$) đều có điện trường không đều."
  },
  {
    id: 31,
    chapterId: 2,
    source: "pdf",
    question: "Hai quả cầu kim loại ở khá xa nhau, tích điện $Q_1$ và $Q_2$. Nối hai quả cầu này bằng một dây dẫn có điện dung không đáng kể thì hai quả cầu sẽ:",
    options: [
      "mất hết điện tích.",
      "có cùng điện tích.",
      "có cùng điện thế.",
      "cùng điện thế và điện tích."
    ],
    answer: 2,
    formula: "V_1 = V_2 \\iff \\frac{Q_1'}{4\\pi\\varepsilon_0 R_1} = \\frac{Q_2'}{4\\pi\\varepsilon_0 R_2}",
    explanation: "Khi nối hai vật dẫn bằng dây dẫn mảnh, điện tích sẽ dịch chuyển cho đến khi đạt cân bằng tĩnh điện — toàn hệ trở thành **vật đẳng thế**, tức hai quả cầu có **cùng điện thế** ($V_1 = V_2$). Chúng chỉ có cùng điện tích nếu bán kính bằng nhau."
  },
  {
    id: 32,
    chapterId: 2,
    source: "pdf",
    question: "Hai quả cầu kim loại tích điện, có bán kính khác nhau, ở khá xa nhau, được nối với nhau bằng sợi dây dẫn mảnh, có điện dung không đáng kể. Quả cầu nào sẽ có mật độ điện tích mặt lớn hơn?",
    options: [
      "Quả bé.",
      "Quả lớn.",
      "Bằng nhau.",
      "Bằng nhau và bằng không."
    ],
    answer: 0,
    formula: "\\frac{Q_1}{R_1} = \\frac{Q_2}{R_2} \\implies \\frac{\\sigma_1}{\\sigma_2} = \\frac{Q_1 / (4\\pi R_1^2)}{Q_2 / (4\\pi R_2^2)} = \\frac{R_2}{R_1}",
    explanation: "Vì $V_1 = V_2 \\Rightarrow \\dfrac{Q_1}{R_1} = \\dfrac{Q_2}{R_2}$. Mà mật độ điện mặt $\\sigma = \\dfrac{Q}{4\\pi R^2} = \\dfrac{V\\varepsilon_0}{R}$, nên $\\sigma$ **tỉ lệ nghịch với bán kính $R$**. Do đó **quả bé** (bán kính nhỏ hơn) có mật độ điện tích mặt lớn hơn."
  },
  {
    id: 33,
    chapterId: 2,
    source: "pdf",
    question: "Vật dẫn cân bằng tĩnh điện **KHÔNG** có tính chất nào sau đây?",
    options: [
      "Điện tích phân bố đều trong thể tích của vật dẫn, nếu nó có dạng khối cầu.",
      "Trong lòng vật dẫn không có điện trường.",
      "Điện thế tại điểm trong lòng và điểm trên bề mặt vật dẫn luôn bằng nhau.",
      "Vectơ cường độ điện trường tại một điểm sát mặt ngoài vật dẫn luôn hướng theo pháp tuyến của bề mặt vật dẫn tại điểm đó."
    ],
    answer: 0,
    explanation: "Kể cả khi có dạng khối cầu, điện tích của vật dẫn ở trạng thái cân bằng tĩnh điện vẫn **chỉ phân bố đều trên bề mặt**, tuyệt đối không phân bố trong thể tích."
  },
  {
    id: 34,
    chapterId: 2,
    source: "pdf",
    question: "Hai khối kim loại, một khối hình lập phương cạnh $a$, một khối hình hộp chữ nhật cạnh $a, 2a, 3a$, khối lượng riêng của $2$ khối là như nhau, hai khối có điện dung không đáng kể. Điện thế lúc sau của các quả cầu sẽ như thế nào; quả nào có điện thế cao hơn? (gốc điện thế ở vô cùng).",
    options: [
      "Khối lập phương.",
      "Khối hình hộp chữ nhật.",
      "Bằng nhau.",
      "Bằng nhau và bằng không."
    ],
    answer: 0,
    pdfNote: "Câu hỏi gốc trong PDF bị khuyết giả thiết (ý đề gốc thường là truyền cùng một điện tích $Q$ cho hai khối cô lập không nối dây). Theo bảng đáp án gốc CLB HTHT, đáp án là A (khối lập phương).",
    formula: "V = \\frac{Q}{C} \\quad ; \\quad \\text{kích thước nhỏ hơn} \\implies C_{\\text{lp}} < C_{\\text{hcn}} \\implies V_{\\text{lp}} > V_{\\text{hcn}}",
    explanation: "Khi xét hai khối kim loại cô lập mang cùng một điện tích dương $Q$ (đặt xa nhau): khối lập phương cạnh $a$ có kích thước và diện tích bề mặt nhỏ hơn nhiều so với hình hộp chữ nhật $a\\times 2a\\times 3a$, nên điện dung $C_{\\text{lp}} < C_{\\text{hcn}}$, suy ra điện thế $V_{\\text{lp}} = \\dfrac{Q}{C_{\\text{lp}}} > V_{\\text{hcn}}$."
  },
  {
    id: 35,
    chapterId: 2,
    source: "pdf",
    question: "Chọn đáp án **đúng nhất**:",
    options: [
      "Khi vật dẫn ở trạng thái cân bằng tĩnh điện, điện tích chỉ phân bố trên bề mặt của vật dẫn. Bên trong vật dẫn điện tích khác $0$.",
      "Điện dung của hệ hai vật dẫn phụ thuộc vào khoảng cách giữa chúng.",
      "Sự phân bố điện tích trên mặt vật dẫn chỉ thuộc vào hình dạng của mặt đó.",
      "Điện trường giữa hai bản tụ điện cầu là điện trường đều."
    ],
    answer: 1,
    explanation: "Điện dung của hệ hai vật dẫn (như tụ điện) phụ thuộc vào hình dạng, kích thước, môi trường điện môi và **khoảng cách giữa chúng**. Do đó B đúng nhất.",
    wrongNotes: [
      "A sai: bên trong vật dẫn cân bằng tĩnh điện thì điện tích bằng $0$.",
      "C chưa chặt chẽ: nếu có vật mang điện khác ở gần, điện hưởng cũng làm thay đổi sự phân bố điện tích.",
      "D sai: tụ cầu có $E \\propto 1/r^2$, không đều."
    ]
  },
  {
    id: 36,
    chapterId: 2,
    source: "pdf",
    question: "Một quả cầu kim loại được tích điện đến điện thế $V_0$ (gốc điện thế ở vô cùng). Đặt quả cầu này vào trong một vỏ cầu rỗng trung hòa điện có bán kính lớn hơn, rồi nối quả cầu nhỏ với vỏ cầu bằng một dây kim loại. Điện thế mới của quả cầu là $V$. So sánh với $V_0$, ta thấy:",
    options: [
      "$V < V_0$",
      "$V > V_0$",
      "$V = 0{,}5V_0$",
      "$V = V_0$"
    ],
    answer: 0,
    formula: "V_0 = \\frac{Q}{4\\pi\\varepsilon_0 R_1} \\quad ; \\quad V = \\frac{Q}{4\\pi\\varepsilon_0 R_2} \\quad (R_2 > R_1) \\implies V < V_0",
    explanation: "Khi nối quả cầu nhỏ (bán kính $R_1$) với mặt trong vỏ cầu rỗng (bán kính $R_2 > R_1$), toàn bộ điện tích $Q$ truyền hết ra **mặt ngoài vỏ cầu** (nguyên lý máy phát tĩnh điện Van de Graaff). Điện thế toàn hệ là $V = \\dfrac{kQ}{R_2}$. Vì $R_2 > R_1$ nên $V < V_0$."
  },
  {
    id: 37,
    chapterId: 2,
    source: "pdf",
    question: "Hai vật dẫn tích điện, được nối với nhau bằng một sợi dây dẫn, khi chúng ở trạng thái cân bằng tĩnh điện thì:",
    options: [
      "Điện trường trên bề mặt $2$ vật có cường độ như nhau.",
      "Điện thế và điện tích $2$ vật đều như nhau.",
      "Điện tích $2$ vật bằng nhau.",
      "Điện thế $2$ vật bằng nhau."
    ],
    answer: 3,
    explanation: "Hai vật dẫn nối với nhau tạo thành một vật dẫn thống nhất. Ở trạng thái cân bằng tĩnh điện, mọi điểm trên vật dẫn đều có **cùng điện thế** ($V_1 = V_2$)."
  },
  {
    id: 38,
    chapterId: 2,
    source: "pdf",
    question: "Điện dung của một vật dẫn cô lập phụ thuộc vào điểm nào sau đây?",
    options: [
      "Hình dạng, kích thước vật dẫn.",
      "Điện tích chứa trên vật dẫn.",
      "Điện thế của vật dẫn.",
      "Cả $3$ yếu tố A, B, C."
    ],
    answer: 0,
    formula: "C = \\frac{Q}{V} = 4\\pi\\varepsilon_0\\varepsilon R \\;(\\text{với quả cầu bán kính } R)",
    explanation: "Tỉ số $C = Q/V$ là hằng số đối với mỗi vật dẫn cô lập: nó chỉ phụ thuộc vào **hình dạng, kích thước** của vật dẫn (và môi trường điện môi xung quanh), không phụ thuộc vào $Q$ hay $V$."
  },
  {
    id: 39,
    chapterId: 2,
    source: "pdf",
    question: "Hai tụ điện có điện dung $C_1, C_2$ mắc nối tiếp, $C_1 > C_2$. Gọi $Q_1, Q_2$ và $U_1, U_2$ là điện tích và hiệu điện thế của tụ $C_1, C_2$. Quan hệ nào sau đây là đúng?",
    options: [
      "$U_1 = U_2$ và $Q_1 = Q_2$",
      "$U_1 < U_2$ và $Q_1 = Q_2$",
      "$U_1 > U_2$ và $Q_1 = Q_2$",
      "$U_1 = U_2$ và $Q_1 > Q_2$"
    ],
    answer: 1,
    formula: "Q_1 = Q_2 = Q \\quad ; \\quad U = \\frac{Q}{C} \\implies \\frac{U_1}{U_2} = \\frac{C_2}{C_1} < 1",
    explanation: "Khi hai tụ mắc **nối tiếp**, chúng có cùng điện tích $Q_1 = Q_2$. Do $U = \\dfrac{Q}{C}$ tỉ lệ nghịch với điện dung nên vì $C_1 > C_2$, ta suy ra $U_1 < U_2$."
  },
  {
    id: 40,
    chapterId: 2,
    source: "pdf",
    question: "Hai tụ điện có điện dung $C_1, C_2$ mắc song song, $C_1 > C_2$. Gọi $Q_1, Q_2$ và $U_1, U_2$ là điện tích và hiệu điện thế của tụ $C_1, C_2$. Quan hệ nào sau đây là đúng?",
    options: [
      "$Q_1 = Q_2$ và $U_1 = U_2$",
      "$Q_1 < Q_2$ và $U_1 = U_2$",
      "$Q_1 > Q_2$ và $U_1 = U_2$",
      "$Q_1 = Q_2$ và $U_1 > U_2$"
    ],
    answer: 2,
    formula: "U_1 = U_2 = U \\quad ; \\quad Q = CU \\implies \\frac{Q_1}{Q_2} = \\frac{C_1}{C_2} > 1",
    explanation: "Khi hai tụ mắc **song song**, hiệu điện thế hai đầu hai tụ bằng nhau ($U_1 = U_2$). Do $Q = CU$ tỉ lệ thuận với điện dung nên vì $C_1 > C_2$, ta suy ra $Q_1 > Q_2$."
  },

  // ===================== CHƯƠNG 3: ĐIỆN MÔI (41–47) =====================
  {
    id: 41,
    chapterId: 3,
    source: "pdf",
    question: "Trên bề mặt vật dẫn, điện trường tại mọi điểm vuông góc với bề mặt, điều này dẫn tới:",
    options: [
      "Điện tích phân bố đều tại mọi điểm trên bề mặt.",
      "Điện trường tại mọi điểm trên bề mặt là như nhau.",
      "Điện thế tại mọi điểm trên bề mặt là như nhau.",
      "Lực điện sẽ thực hiện công khác không khi di chuyển điện tích trên bề mặt."
    ],
    answer: 2,
    formula: "V_M - V_N = \\int\\limits_M^N \\vec{E}\\cdot d\\vec{s} = \\int\\limits_M^N E_t\\,ds = 0 \\implies V_M = V_N",
    explanation: "Vì $\\vec{E}$ luôn vuông góc với bề mặt nên thành phần tiếp tuyến $E_t = 0$. Công dịch chuyển điện tích giữa hai điểm bất kì trên bề mặt bằng $0$, suy ra **điện thế tại mọi điểm trên bề mặt là như nhau** (mặt đẳng thế)."
  },
  {
    id: 42,
    chapterId: 3,
    source: "pdf",
    question: "Xét một quả cầu kim loại cô lập, tích điện. Nhúng quả cầu vào trong một chất lỏng điện môi có hằng số điện môi $\\varepsilon$. Ta có:",
    options: [
      "Điện thế quả cầu không thay đổi.",
      "Điện thế quả cầu giảm.",
      "Điện thế quả cầu tăng.",
      "Điện tích quả cầu giảm."
    ],
    answer: 1,
    formula: "V = \\frac{Q}{4\\pi\\varepsilon_0\\varepsilon R} = \\frac{V_0}{\\varepsilon} < V_0 \\quad (\\varepsilon > 1)",
    explanation: "Quả cầu cô lập nên điện tích $Q$ được bảo toàn. Khi nhúng vào chất lỏng điện môi có $\\varepsilon > 1$, cường độ điện trường và điện thế đều **giảm $\\varepsilon$ lần** so với trong không khí."
  },
  {
    id: 43,
    chapterId: 3,
    source: "pdf",
    question: "Khi xảy ra sự phân cực điện môi đối với khối chất điện môi **không đồng chất** thì:",
    options: [
      "Tất cả các phân tử chất điện môi đều không trở thành một lưỡng cực điện.",
      "Tổng mômen lưỡng cực điện phân tử trong toàn bộ khối chất điện môi luôn bằng không.",
      "Có sự xuất hiện điện tích trên bề mặt và bên trong khối chất điện môi.",
      "Chỉ có sự xuất hiện điện tích trên bề mặt khối điện môi."
    ],
    answer: 2,
    formula: "\\sigma'_{lk} = P_{en} \\quad ; \\quad \\rho'_{lk} = -\\mathrm{div}\\,\\vec{P}_e \\neq 0",
    explanation: "Nếu điện môi **đồng chất**, điện tích liên kết bên trong triệt tiêu từng đôi nên chỉ xuất hiện trên bề mặt. Ngược lại, với điện môi **không đồng chất**, mật độ phân cực thay đổi theo vị trí nên điện tích liên kết xuất hiện **cả trên bề mặt và bên trong** khối điện môi."
  },
  {
    id: 44,
    chapterId: 3,
    source: "pdf",
    question: "Khi đặt một thanh điện môi vào trong một điện trường đều, có đường sức song song với thanh thì một trong hai đầu thanh xuất hiện:",
    options: [
      "Điện tích dương.",
      "Các ion dương.",
      "Điện tích của các phân tử.",
      "(A) và (C) đúng."
    ],
    answer: 0,
    pdfNote: "Theo bảng đáp án gốc PDF (trang 41), đáp án là A. Trong hiện tượng phân cực điện môi, hai đầu thanh xuất hiện các điện tích liên kết trái dấu (một đầu dương $+\\sigma'$, một đầu âm $-\\sigma'$), không có ion tự do di chuyển tới hai đầu thanh.",
    explanation: "Dưới tác dụng của điện trường đều $\\vec{E}_0$ dọc theo thanh, các lưỡng cực điện định hướng cùng chiều $\\vec{E}_0$: một đầu thanh xuất hiện **điện tích liên kết dương** ($+\\sigma'$), đầu kia xuất hiện **điện tích liên kết âm** ($-\\sigma'$)."
  },
  {
    id: 45,
    chapterId: 3,
    source: "pdf",
    diagram: "capacitor_series",
    question: "Một tụ điện phẳng được lấp đầy bởi hai điện môi như hình vẽ. So sánh độ lớn của vectơ cường độ điện trường trong hai điện môi ta có:",
    options: [
      "$E_1 = E_2$",
      "$\\varepsilon_1 E_1 = \\varepsilon_2 E_2$",
      "$\\varepsilon_1 E_2 = \\varepsilon_2 E_1$",
      "$(\\varepsilon_1 - 1)E_2 = (\\varepsilon_2 - 1)E_1$"
    ],
    answer: 1,
    formula: "D_{1n} = D_{2n} \\implies \\varepsilon_0\\varepsilon_1 E_1 = \\varepsilon_0\\varepsilon_2 E_2 \\iff \\varepsilon_1 E_1 = \\varepsilon_2 E_2",
    explanation: "Mặt phân cách giữa hai lớp điện môi **song song với hai bản tụ**, nên $\\vec{E}$ và $\\vec{D}$ đều vuông góc với mặt phân cách (chỉ có thành phần pháp tuyến). Theo điều kiện biên (không có điện tích tự do ở mặt phân cách): $D_{1n} = D_{2n} \\Rightarrow \\varepsilon_0\\varepsilon_1 E_1 = \\varepsilon_0\\varepsilon_2 E_2 \\Rightarrow \\varepsilon_1 E_1 = \\varepsilon_2 E_2$."
  },
  {
    id: 46,
    chapterId: 3,
    source: "pdf",
    diagram: "capacitor_parallel",
    question: "Một tụ điện phẳng được lấp đầy bởi hai điện môi như hình vẽ. So sánh độ lớn của vectơ cảm ứng điện trong hai điện môi ta có:",
    options: [
      "$D_1 = D_2$",
      "$\\varepsilon_1 D_1 = \\varepsilon_2 D_2$",
      "$\\varepsilon_1 D_2 = \\varepsilon_2 D_1$",
      "$(\\varepsilon_1 - 1)D_2 = (\\varepsilon_2 - 1)D_1$"
    ],
    answer: 2,
    formula: "E_{1t} = E_{2t} \\implies \\frac{D_1}{\\varepsilon_0\\varepsilon_1} = \\frac{D_2}{\\varepsilon_0\\varepsilon_2} \\iff \\varepsilon_1 D_2 = \\varepsilon_2 D_1",
    explanation: "Mặt phân cách giữa hai lớp điện môi **vuông góc với hai bản tụ**, nên $\\vec{E}$ và $\\vec{D}$ đều song song với mặt phân cách (chỉ có thành phần tiếp tuyến). Theo điều kiện biên: $E_{1t} = E_{2t} \\Rightarrow \\dfrac{D_1}{\\varepsilon_0\\varepsilon_1} = \\dfrac{D_2}{\\varepsilon_0\\varepsilon_2} \\Rightarrow \\varepsilon_1 D_2 = \\varepsilon_2 D_1$."
  },
  {
    id: 47,
    chapterId: 3,
    source: "pdf",
    diagram: "capacitor_series",
    question: "Một tụ điện phẳng được lấp đầy bởi hai điện môi như hình vẽ (hai lớp dày bằng nhau). So sánh năng lượng điện trường trong hai điện môi ta có:",
    options: [
      "$U_1 = U_2$",
      "$\\varepsilon_1 U_1 = \\varepsilon_2 U_2$",
      "$\\varepsilon_1 U_2 = \\varepsilon_2 U_1$",
      "$(\\varepsilon_1 - 1)U_2 = (\\varepsilon_2 - 1)U_1$"
    ],
    answer: 1,
    formula: "w_e = \\frac{D^2}{2\\varepsilon_0\\varepsilon} \\; (D_1 = D_2,\\; V_1 = V_2) \\implies U_i = w_{ei} V_i = \\frac{D^2 V_i}{2\\varepsilon_0\\varepsilon_i} \\implies \\varepsilon_1 U_1 = \\varepsilon_2 U_2",
    explanation: "Vì hai lớp mắc nối tiếp nên $D_1 = D_2 = D$. Mặt khác hai lớp có cùng thể tích ($V_1 = V_2$), mà mật độ năng lượng điện trường $w_e = \\dfrac{D^2}{2\\varepsilon_0\\varepsilon}$ tỉ lệ nghịch với $\\varepsilon$, do đó năng lượng $U_i = w_{ei} V_i \\propto \\dfrac{1}{\\varepsilon_i} \\Rightarrow \\varepsilon_1 U_1 = \\varepsilon_2 U_2$."
  }
];
