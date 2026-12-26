// Chương 4 (Câu 48–85), Chương 5 (Câu 86–106), Chương 6 (Câu 107–110) — PDF gốc
// Chương 7 (Câu 111–120), Chương 8–9 (Câu 121–130) — tổng hợp từ tóm tắt lý thuyết & bài tập PDF (trang 88–101)
window.QUIZ_QUESTIONS_PART2 = [
  // ===================== CHƯƠNG 4: TỪ TRƯỜNG (48–85) =====================
  {
    id: 48,
    chapterId: 4,
    source: "pdf",
    question: "Cường độ từ trường của một dòng điện thẳng dài vô hạn tại một điểm cách dòng điện $r$ là (biết cường độ dòng điện có độ lớn là $I$):",
    options: [
      "$H = \\dfrac{I}{2\\pi r}$",
      "$H = \\dfrac{I}{\\pi r}$",
      "$H = \\dfrac{\\mu_0 I}{\\pi r}$",
      "$H = \\dfrac{\\mu_0 I}{2\\pi r}$"
    ],
    answer: 0,
    pdfNote: "Bản PDF gốc trang 47 in thiếu chữ $I$ ở đáp án A ($H = \\frac{1}{2\\pi r}$); ở đây đã sửa lại cho chuẩn công thức $H = \\frac{I}{2\\pi r}$.",
    formula: "H_{\\infty} = \\frac{I}{2\\pi r} \\qquad ; \\qquad B_{\\infty} = \\mu\\mu_0 H_{\\infty} = \\frac{\\mu\\mu_0 I}{2\\pi r}",
    explanation: "Cường độ từ trường $H$ do dòng điện thẳng dài vô hạn gây ra tại điểm cách dây khoảng $r$ là $H = \\dfrac{I}{2\\pi r}$ (đơn vị $\\text{A/m}$), **không chứa $\\mu_0$** (khác với cảm ứng từ $B = \\dfrac{\\mu\\mu_0 I}{2\\pi r}$)."
  },
  {
    id: 49,
    chapterId: 4,
    source: "pdf",
    question: "Đồ thị của từ trường tạo bởi dây dẫn thẳng dài vô hạn có dòng điện chạy qua theo khoảng cách tới dây dẫn là:",
    options: [
      "Đường tròn",
      "Đường thẳng",
      "Đường hyperbol",
      "Đường parabol"
    ],
    answer: 2,
    formula: "B(r) = \\frac{\\mu\\mu_0 I}{2\\pi r} = \\frac{\\text{const}}{r}",
    explanation: "Độ lớn $B(r)$ và $H(r)$ của dây thẳng dài vô hạn **tỉ lệ nghịch** với khoảng cách $r$ (dạng $y = \\dfrac{a}{x}$), nên đồ thị là một nhánh **đường hyperbol**."
  },
  {
    id: 50,
    chapterId: 4,
    source: "pdf",
    question: "Biểu thức định lý Ampere về dòng điện toàn phần (trong chân không) là:",
    options: [
      "$\\displaystyle\\oint\\limits_{(C)} \\vec{H}\\cdot d\\vec{l} = 0$",
      "$\\displaystyle\\oint\\limits_{(C)} \\vec{H}\\cdot d\\vec{l} = \\mu_0 \\sum I$",
      "$\\displaystyle\\oint\\limits_{(C)} \\vec{B}\\cdot d\\vec{l} = 0$",
      "$\\displaystyle\\oint\\limits_{(C)} \\vec{B}\\cdot d\\vec{l} = \\mu_0 \\sum I$"
    ],
    answer: 3,
    formula: "\\oint\\limits_{(C)} \\vec{H}\\cdot d\\vec{l} = \\sum_{i=1}^n I_i \\iff \\oint\\limits_{(C)} \\vec{B}\\cdot d\\vec{l} = \\mu_0 \\sum_{i=1}^n I_i \\;(\\text{chân không})",
    explanation: "Trong chân không ($\\vec{B} = \\mu_0\\vec{H}$), lưu số của vectơ cảm ứng từ dọc theo đường cong kín $(C)$ bằng $\\mu_0$ nhân tổng đại số các dòng điện xuyên qua mặt tựa trên $(C)$.",
    wrongNotes: [
      "A sai: chỉ đúng khi không có dòng điện bao quanh.",
      "B sai: thừa $\\mu_0$ (với $\\vec{H}$ vế phải chỉ là $\\sum I$).",
      "C sai: lưu số của $\\vec{B}$ khác $0$ nên từ trường là trường xoáy, không phải trường thế."
    ]
  },
  {
    id: 51,
    chapterId: 4,
    source: "pdf",
    question: "Trong biểu thức định lý Ampere, dấu của dòng điện được xác định theo quy tắc:",
    options: [
      "Bàn tay phải: Uốn cong các ngón tay phải theo chiều lấy tích phân dọc theo đường kín, ngón tay cái choãi ra sẽ cho chiều dòng điện có đóng góp dương.",
      "Bàn tay phải: Uốn cong các ngón tay phải theo chiều lấy tích phân dọc theo đường kín, ngón tay cái choãi ra sẽ cho chiều dòng điện có đóng góp âm.",
      "Bàn tay trái: Uốn cong các ngón tay trái theo chiều lấy tích phân dọc theo đường kín, ngón tay cái choãi ra sẽ cho chiều dòng điện có đóng góp dương.",
      "Bàn tay trái: Uốn cong các ngón tay phải theo chiều lấy tích phân dọc theo đường kín, ngón tay cái choãi ra sẽ cho chiều dòng điện có đóng góp âm."
    ],
    answer: 0,
    explanation: "Theo quy tắc **bàn tay phải** (hay quy tắc vặn nút chai): khi 4 ngón tay phải uốn theo chiều dương lấy tích phân dọc đường cong kín $(C)$, chiều ngón cái choãi ra là chiều dương của pháp tuyến mặt $(S)$ — dòng điện cùng chiều ngón cái mang dấu **dương** ($+$), ngược chiều mang dấu **âm** ($-$)."
  },
  {
    id: 52,
    chapterId: 4,
    source: "pdf",
    question: "Biểu thức định nghĩa từ thông ($\\theta$ là góc hợp bởi vectơ pháp tuyến $\\vec{n}$ của mặt $S$ và vectơ cảm ứng từ $\\vec{B}$):",
    options: [
      "$\\Phi = B\\cdot S$",
      "$\\Phi = B\\cdot S\\cdot\\cos\\theta$",
      "$\\Phi = B\\cdot S\\cdot\\sin\\theta$",
      "$\\Phi = B\\cdot S\\cdot\\theta$"
    ],
    answer: 1,
    formula: "\\Phi_m = \\vec{B}\\cdot\\vec{S} = B\\cdot S\\cdot\\cos\\theta",
    explanation: "Từ thông qua diện tích phẳng $S$ đặt trong từ trường đều $\\vec{B}$ được tính bằng tích vô hướng $\\vec{B}\\cdot\\vec{S} = BS\\cos\\theta$, với $\\theta = (\\vec{B}, \\vec{n})$."
  },
  {
    id: 53,
    chapterId: 4,
    source: "pdf",
    question: "Phát biểu nào sau đây là **SAI**? Từ trường có ở xung quanh:",
    options: [
      "Các dòng điện",
      "Các nam châm",
      "Các điện tích đứng yên",
      "Các vật nhiễm từ"
    ],
    answer: 2,
    explanation: "**Các điện tích đứng yên** chỉ tạo ra **điện trường tĩnh**, không tạo ra từ trường. Từ trường chỉ tồn tại xung quanh điện tích chuyển động (dòng điện), nam châm, vật nhiễm từ hoặc điện trường biến thiên."
  },
  {
    id: 54,
    chapterId: 4,
    source: "pdf",
    question: "Phát biểu nào sau đây **không đúng** khi nói về từ thông?",
    options: [
      "Biểu thức định nghĩa của từ thông là $\\Phi = BS\\cos\\alpha$.",
      "Đơn vị của từ thông là Vêbe ($\\text{Wb}$).",
      "Từ thông đối với một mặt là tích phân mặt của cảm ứng từ trên toàn mặt đó.",
      "Từ thông là một đại lượng có hướng."
    ],
    answer: 3,
    formula: "\\Phi_m = \\int\\limits_{(S)} \\vec{B}\\cdot d\\vec{S} \\in \\mathbb{R}",
    explanation: "Từ thông $\\Phi_m$ là tích vô hướng của $\\vec{B}$ và $d\\vec{S}$, nên nó là một **đại lượng vô hướng** (có thể dương, âm hoặc bằng $0$), **không phải** đại lượng có hướng."
  },
  {
    id: 55,
    chapterId: 4,
    source: "pdf",
    question: "Phát biểu nào sau đây **không đúng**?",
    options: [
      "Từ thông là một đại lượng vô hướng.",
      "Từ thông qua mặt phẳng khung dây bằng $0$ khi khung dây dẫn đặt trong từ trường có các đường sức từ song song với mặt phẳng khung dây.",
      "Từ thông qua một mặt kín luôn khác $0$.",
      "Từ thông đối với một mặt kín bất kì bằng không."
    ],
    answer: 2,
    pdfNote: "Đáp án gốc trong PDF trang 55 in nhầm là D. Theo định lý Ostrogradski–Gauss về từ trường $\\oint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0$, phát biểu KHÔNG ĐÚNG phải là **C**.",
    formula: "\\oint\\limits_{(S)} \\vec{B}\\cdot d\\vec{S} = 0",
    explanation: "Vì trong tự nhiên không tồn tại từ tích (đường sức từ luôn khép kín), theo định lý O–G đối với từ trường, từ thông gửi qua **bất kì mặt kín nào cũng luôn bằng $0$**. Do đó phát biểu **C** (\"luôn khác $0$\") là **không đúng**."
  },
  {
    id: 56,
    chapterId: 4,
    source: "pdf",
    question: "Đơn vị của từ thông có thể là:",
    options: [
      "$\\text{T/m}$",
      "$\\text{T}\\cdot\\text{m}$",
      "$\\text{T/m}^2$",
      "$\\text{T}\\cdot\\text{m}^2$"
    ],
    answer: 3,
    formula: "1\\,\\text{Wb} = 1\\,\\text{T}\\cdot\\text{m}^2",
    explanation: "Vì $\\Phi_m = BS\\cos\\theta$, trong đó $B$ có đơn vị Tesla ($\\text{T}$) và diện tích $S$ có đơn vị $\\text{m}^2$, nên đơn vị của từ thông là $1\\,\\text{Wb} = 1\\,\\text{T}\\cdot\\text{m}^2$."
  },
  {
    id: 57,
    chapterId: 4,
    source: "pdf",
    question: "Biểu thức mô tả định lý Gauss đối với từ trường là:",
    options: [
      "$\\displaystyle\\oint\\limits_{(S)} \\vec{B}\\cdot d\\vec{S} = \\frac{\\sum i}{\\mu_0}$",
      "$\\displaystyle\\oint\\limits_{(S)} \\vec{B}\\cdot d\\vec{S} = \\sum i$",
      "$\\displaystyle\\oint\\limits_{(S)} \\vec{B}\\cdot d\\vec{S} = \\frac{\\sum q}{\\varepsilon_0}$",
      "$\\displaystyle\\oint\\limits_{(S)} \\vec{B}\\cdot d\\vec{S} = 0$"
    ],
    answer: 3,
    formula: "\\oint\\limits_{(S)} \\vec{B}\\cdot d\\vec{S} = 0 \\qquad \\Longleftrightarrow \\qquad \\mathrm{div}\\,\\vec{B} = 0",
    explanation: "Định lý Gauss cho từ trường khẳng định từ thông toàn phần gửi qua một mặt kín $(S)$ bất kì luôn bằng $0$ (do không có đơn cực từ cô lập)."
  },
  {
    id: 58,
    chapterId: 4,
    source: "pdf",
    question: "Từ thông qua khung dây có diện tích $S$ đặt trong từ trường đều đạt giá trị cực đại khi:",
    options: [
      "các đường sức từ vuông góc với mặt phẳng khung dây.",
      "các đường sức từ song song với mặt phẳng khung dây.",
      "các đường sức từ hợp với mặt phẳng khung dây góc $0^\\circ$.",
      "các đường sức từ hợp với mặt phẳng khung dây góc $60^\\circ$."
    ],
    answer: 0,
    formula: "\\Phi_{\\max} = BS \\iff \\cos\\theta = 1 \\iff \\theta = (\\vec{B},\\,\\vec{n}) = 0^\\circ",
    explanation: "Từ thông đạt cực đại khi vectơ $\\vec{B}$ song song với **vectơ pháp tuyến $\\vec{n}$** ($\\theta = 0^\\circ$), tức là các đường sức từ **vuông góc với mặt phẳng khung dây**."
  },
  {
    id: 59,
    chapterId: 4,
    source: "pdf",
    question: "Biểu thức mô tả lực từ (lực Ampere) tác dụng lên dòng điện đặt trong từ trường:",
    options: [
      "$\\vec{F} = q\\vec{v}\\times\\vec{B}$",
      "$F = Bqv\\sin\\theta$",
      "$\\vec{F} = I\\,\\vec{l}\\times\\vec{B}$",
      "$F = IlB\\cos\\theta$"
    ],
    answer: 2,
    formula: "d\\vec{F} = I\\,d\\vec{l}\\times\\vec{B} \\quad ; \\quad F = IlB\\sin\\theta",
    explanation: "Lực từ Ampere tác dụng lên đoạn dây dẫn thẳng mang dòng điện $I$ đặt trong từ trường đều là $\\vec{F} = I\\,\\vec{l}\\times\\vec{B}$ (độ lớn $F = IlB\\sin\\theta$, không phải $\\cos\\theta$). A và B là công thức lực Lorentz tác dụng lên hạt điện tích."
  },
  {
    id: 60,
    chapterId: 4,
    source: "pdf",
    question: "Xét lực từ tác dụng lên dòng điện đặt trong từ trường. Phát biểu nào sau đây đúng?",
    options: [
      "$\\vec{F};\\,\\vec{B};\\,\\vec{l}$ theo thứ tự hợp thành tam diện thuận.",
      "$\\vec{B};\\,\\vec{F};\\,\\vec{l}$ theo thứ tự hợp thành tam diện thuận.",
      "$\\vec{l};\\,\\vec{F};\\,\\vec{B}$ theo thứ tự hợp thành tam diện thuận.",
      "$\\vec{l};\\,\\vec{B};\\,\\vec{F}$ theo thứ tự hợp thành tam diện thuận."
    ],
    answer: 3,
    formula: "\\vec{F} = I\\,\\vec{l}\\times\\vec{B} \\implies (\\vec{l},\\,\\vec{B},\\,\\vec{F}) \\text{ là tam diện thuận}",
    explanation: "Theo tính chất tích có hướng $\\vec{c} = \\vec{a}\\times\\vec{b}$, ba vectơ $(\\vec{a}, \\vec{b}, \\vec{c})$ theo đúng thứ tự lập thành **tam diện thuận**. Vì $\\vec{F} = I\\,\\vec{l}\\times\\vec{B}$ nên thứ tự tam diện thuận là $(\\vec{l};\\,\\vec{B};\\,\\vec{F})$."
  },
  {
    id: 61,
    chapterId: 4,
    source: "pdf",
    question: "Phát biểu nào sau đây là **đúng**?",
    options: [
      "Hai dây dẫn có dòng điện cùng chiều thì đẩy nhau.",
      "Hai dây dẫn có dòng điện cùng chiều thì hút nhau.",
      "Hai dây dẫn có dòng điện ngược chiều thì hút nhau.",
      "Hai dây dẫn có dòng điện thì không hút cũng không đẩy nhau."
    ],
    answer: 1,
    formula: "F = \\frac{\\mu_0\\mu I_1 I_2 l}{2\\pi d}",
    explanation: "Áp dụng quy tắc nắm tay phải và tích có hướng lực Ampere: hai dây dẫn song song có dòng điện **cùng chiều thì hút nhau**, còn ngược chiều thì đẩy nhau (ngược với quy luật dấu của điện tích!)."
  },
  {
    id: 62,
    chapterId: 4,
    source: "pdf",
    question: "Xét hai dòng điện song song có chiều dài $l$ đặt cách nhau một khoảng là $d$. Cường độ dòng điện trong dây thứ nhất là $I_1$, cường độ dòng điện trong dây thứ hai là $I_2$. Lực do dòng điện $I_2$ tác dụng lên một đoạn dài $l$ của dòng điện $I_1$ là:",
    options: [
      "$F = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}\\cdot l$",
      "$F = \\dfrac{\\mu_0 I_1 I_2}{\\pi d}\\cdot l$",
      "$F = \\dfrac{\\mu_0 I_1 I_2}{4\\pi d}\\cdot l$",
      "$F = \\dfrac{\\mu_0 I_1 I_2}{2\\pi l}\\cdot d$"
    ],
    answer: 0,
    formula: "B_2 = \\frac{\\mu_0 I_2}{2\\pi d} \\implies F_{21} = I_1 l B_2 = \\frac{\\mu_0 I_1 I_2}{2\\pi d}\\cdot l",
    explanation: "Dòng điện $I_2$ tạo cảm ứng từ $B_2 = \\dfrac{\\mu_0 I_2}{2\\pi d}$ vuông góc với dây $1$. Lực Ampere tác dụng lên đoạn dài $l$ của dây $1$ là $F = I_1 l B_2 = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}\\cdot l$."
  },
  {
    id: 63,
    chapterId: 4,
    source: "pdf",
    question: "Cuộn dây gồm $N$ vòng, có diện tích một vòng dây là $S$ được đặt trong từ trường đều $B$. Cường độ dòng điện chạy trong cuộn dây có độ lớn là $I$. Mômen lực từ lớn nhất có thể tác dụng lên cuộn dây bằng:",
    options: [
      "$NISB$",
      "$NIS$",
      "$BIS$",
      "$0$"
    ],
    answer: 0,
    formula: "\\vec{M} = \\vec{P}_m\\times\\vec{B} = NI\\vec{S}\\times\\vec{B} \\implies M_{\\max} = NISB \\;(\\sin\\alpha = 1)",
    explanation: "Mômen lực từ tác dụng lên cuộn dây $N$ vòng có độ lớn $M = NISB\\sin\\alpha$, đạt giá trị lớn nhất khi $\\sin\\alpha = 1$ (mặt phẳng cuộn dây song song với đường sức từ), tức $M_{\\max} = NISB$."
  },
  {
    id: 64,
    chapterId: 4,
    source: "pdf",
    question: "Khi nói về đường cảm ứng từ, phát biểu nào sau đây là **SAI**?",
    options: [
      "Đường cảm ứng từ là đường mà tiếp tuyến với nó tại mỗi điểm trùng với phương của vectơ cảm ứng từ tại điểm đó.",
      "Tập hợp các đường cảm ứng từ cho ta cảm nhận trực quan về phân bố từ trường trong không gian.",
      "Độ lớn của vectơ cảm ứng từ tỉ lệ thuận với mật độ đường cảm ứng từ tại nơi khảo sát.",
      "Nơi nào các đường cảm ứng từ đồng dạng với nhau thì tại đó có từ trường đều."
    ],
    answer: 3,
    explanation: "Để có từ trường đều, các đường cảm ứng từ phải **song song và cách đều nhau**. Các đường tròn đồng tâm quanh dòng điện thẳng dài đều **đồng dạng** về mặt hình học nhưng $B = \\dfrac{\\mu_0 I}{2\\pi r}$ thay đổi theo $r$, không phải từ trường đều! Vậy D sai."
  },
  {
    id: 65,
    chapterId: 4,
    source: "pdf",
    question: "Các đường cảm ứng từ gây bởi dòng điện thẳng dài vô hạn, **KHÔNG** có đặc điểm nào sau đây?",
    options: [
      "Là những đường tròn đồng tâm",
      "Có chiều xác định theo quy tắc \"nắm tay phải\"",
      "Nằm trong các mặt phẳng vuông góc với dòng điện",
      "Chúng đồng dạng với nhau"
    ],
    answer: 0,
    pdfNote: "Lưu ý quan trọng về đề gốc: Theo bảng đáp án PDF trang 55, đáp án ghi là **A**. Tuy nhiên về mặt vật lí và hình học, CẢ BỐN đặc điểm A, B, C, D đều đúng với dòng điện thẳng dài vô hạn (mọi đường tròn đều đồng dạng nhau; thường đề gốc có lỗi đánh máy hoặc thiếu từ \"cách đều nhau\"). Ở đây giữ đáp án A để khớp ngân hàng CLB HTHT khi thi.",
    explanation: "Các đường cảm ứng từ của dòng điện thẳng dài vô hạn thực chất là **những đường tròn đồng tâm** (tâm nằm trên dây), nằm trong mặt phẳng vuông góc với dây, chiều theo quy tắc nắm tay phải, và mọi đường tròn đều đồng dạng với nhau (nhưng **không cách đều nhau** theo cùng mật độ từ trường vì $B \\propto 1/r$)."
  },
  {
    id: 66,
    chapterId: 4,
    source: "pdf",
    question: "Xét một đoạn dây dẫn thẳng, có dòng điện $I$, đặt trong từ trường. Chọn phát biểu **đúng**:",
    options: [
      "Đoạn dây dẫn luôn bị lực từ tác dụng.",
      "Lực từ tác dụng lên đoạn dây có phương hợp với dây dẫn một góc bất kì.",
      "Chiều của lực từ luôn xác định theo quy tắc bàn tay trái.",
      "Lực có phương song song với dây dẫn."
    ],
    answer: 2,
    formula: "F = IlB\\sin\\alpha \\quad ; \\quad \\vec{F} \\perp \\vec{l},\\; \\vec{F} \\perp \\vec{B}",
    explanation: "Chiều của lực từ Ampere luôn xác định được theo quy tắc **bàn tay trái** (hoặc tam diện thuận $(\\vec{l}, \\vec{B}, \\vec{F})$).",
    wrongNotes: [
      "A sai: khi dây song song đường sức ($\\alpha = 0^\\circ$ hoặc $180^\\circ$) thì $F = 0$.",
      "B và D sai: lực từ luôn **vuông góc** với cả dây dẫn và vectơ $\\vec{B}$."
    ]
  },
  {
    id: 67,
    chapterId: 4,
    source: "pdf",
    question: "Đoạn dây dẫn thẳng có dòng điện $I$ chạy qua, đặt trong từ trường đều và vuông góc với các đường sức từ. Lực từ tác dụng lên đoạn dây có phương:",
    options: [
      "song song với các đường cảm ứng từ",
      "song song với dây dẫn",
      "vuông góc với dây dẫn và song song với các đường cảm ứng từ",
      "vuông góc với dây dẫn và vuông góc với đường cảm ứng từ"
    ],
    answer: 3,
    formula: "\\vec{F} = I\\,\\vec{l}\\times\\vec{B} \\implies \\vec{F} \\perp (\\vec{l},\\,\\vec{B})",
    explanation: "Vì $\\vec{F}$ là tích có hướng của $I\\,\\vec{l}$ và $\\vec{B}$, vectơ lực từ luôn **vuông góc với mặt phẳng chứa cả dây dẫn và đường cảm ứng từ**."
  },
  {
    id: 68,
    chapterId: 4,
    source: "pdf",
    question: "Từ thông $\\Phi_m$ gửi qua mặt $(S)$ nào đó sẽ cho biết:",
    options: [
      "từ trường tại $(S)$ mạnh hay yếu",
      "số đường cảm ứng từ gửi qua mặt $(S)$ nhiều hay ít",
      "trong mặt $(S)$ đó có nam châm hay không",
      "phân bố từ trường tại mặt $(S)$"
    ],
    answer: 1,
    explanation: "Ý nghĩa hình học của từ thông $\\Phi_m = \\int_{(S)} \\vec{B}\\cdot d\\vec{S}$ là diễn tả **số đường cảm ứng từ** xuyên qua diện tích $(S)$ nhiều hay ít. (Còn độ mạnh yếu của từ trường tại một điểm do $B$ — mật độ đường sức — đặc trưng)."
  },
  {
    id: 69,
    chapterId: 4,
    source: "pdf",
    question: "Đường cảm ứng từ gây bởi nam châm thẳng có đặc điểm nào sau đây?",
    options: [
      "Có chiều đi ra ở cực S và đi vào cực N của nam châm",
      "Là đường khép kín",
      "Là đường tròn nằm trong mặt phẳng vuông góc với trục của thanh nam châm",
      "Là đường tròn nằm trong mặt phẳng chứa trục của thanh nam châm"
    ],
    answer: 1,
    explanation: "Mọi đường sức từ (kể cả của nam châm thẳng) đều là **đường cong khép kín**: bên ngoài nam châm đi ra từ cực **Bắc (N)**, đi vào cực **Nam (S)**, và bên trong nam châm đi từ **S** về **N**."
  },
  {
    id: 70,
    chapterId: 4,
    source: "pdf",
    question: "Xét một mặt kín $(S)$ bất kì, nằm trong không gian có từ trường. Phát biểu nào sau đây là **đúng**?",
    options: [
      "Nếu có một đường cảm ứng từ chui vào $(S)$ thì nó sẽ chui ra khỏi $(S)$.",
      "Nếu trong mặt kín có nam châm thì đường cảm ứng từ chui ra khỏi $(S)$ sẽ đi ra xa mà không chui vào $(S)$.",
      "Từ thông gửi qua $(S)$ sẽ khác không nếu trong mặt kín có nam châm.",
      "Từ thông gửi qua mặt kín bất kì bằng tổng các dòng điện xuyên qua mặt kín đó."
    ],
    answer: 0,
    formula: "\\oint\\limits_{(S)} \\vec{B}\\cdot d\\vec{S} = 0",
    explanation: "Vì các đường cảm ứng từ là những đường cong **khép kín** (không có điểm bắt đầu hay kết thúc), nên cứ có đường cảm ứng từ chui vào mặt kín $(S)$ thì chắc chắn nó phải chui ra khỏi $(S)$, làm tổng từ thông luôn bằng $0$."
  },
  {
    id: 71,
    chapterId: 4,
    source: "pdf",
    question: "Bắn một hạt điện tích $q$ vào từ trường đều theo phương vuông góc với các đường sức từ. Nếu nhìn theo hướng của đường sức từ, ta sẽ thấy điện tích $q$:",
    options: [
      "quay cùng chiều kim đồng hồ, nếu $q > 0$ và ngược chiều kim đồng hồ, nếu $q < 0$",
      "quay ngược chiều kim đồng hồ, nếu $q > 0$ và cùng chiều kim đồng hồ, nếu $q < 0$",
      "luôn quay cùng chiều kim đồng hồ",
      "luôn quay ngược chiều kim đồng hồ"
    ],
    answer: 1,
    formula: "\\vec{F}_L = q\\vec{v}\\times\\vec{B}",
    explanation: "Khi nhìn theo hướng đường sức từ ($\\vec{B}$ đi **vào** mặt phẳng giấy, $\\otimes$): giả sử $q > 0$ bay sang phải ($\\vec{v} \\rightarrow$). Theo quy tắc bàn tay trái (hoặc tích có hướng $\\vec{v}\\times\\vec{B}$), lực Lorentz $\\vec{F}_L$ hướng **lên trên** ($\\uparrow$) đóng vai trò lực hướng tâm $\\Rightarrow$ hạt uốn lên trên và quay **ngược chiều kim đồng hồ**. Với $q < 0$, lực ngược lại nên quay **cùng chiều kim đồng hồ**."
  },
  {
    id: 72,
    chapterId: 4,
    source: "pdf",
    question: "Bắn một điện tích $q$ vào từ trường **không đều**. Phát biểu nào sau đây là **SAI**?",
    options: [
      "Tốc độ chuyển động của $q$ không đổi",
      "Động năng của $q$ không đổi",
      "Lực Lorentz tác dụng lên $q$ có độ lớn không đổi",
      "Động lượng của $q$ có độ lớn không đổi"
    ],
    answer: 2,
    formula: "\\vec{F}_L \\perp \\vec{v} \\implies A_{\\text{Lorentz}} = 0,\\; v = \\text{const} \\quad ; \\quad F_L = |q|vB(\\vec{r})\\sin\\alpha \\neq \\text{const}",
    explanation: "Lực Lorentz luôn vuông góc với $\\vec{v}$ nên không sinh công $\\Rightarrow$ tốc độ $v$, động năng $\\frac{1}{2}mv^2$ và độ lớn động lượng $mv$ đều **không đổi**. Nhưng vì từ trường **không đều** ($B$ thay đổi theo vị trí) nên độ lớn lực Lorentz $F_L = |q|vB\\sin\\alpha$ **bị thay đổi**. Vậy C sai."
  },
  {
    id: 73,
    chapterId: 4,
    source: "pdf",
    question: "Một electron bay vào từ trường đều với vận tốc $v$, có phương vuông góc với vectơ cảm ứng từ $\\vec{B}$. Nhận xét nào dưới đây là **không đúng**?",
    options: [
      "Chu kỳ quay của electron trên quỹ đạo không phụ thuộc vào vận tốc.",
      "Quỹ đạo của electron trong từ trường là đường tròn.",
      "Chu kỳ tỷ lệ nghịch với vận tốc.",
      "Chu kỳ tỷ lệ thuận với gia tốc."
    ],
    answer: 2,
    pdfNote: "Đáp án gốc trong PDF trang 55 in nhầm là **A** (nhầm sang nhận xét đúng!). Theo công thức $T = \\frac{2\\pi m}{|q|B}$, chu kỳ **không phụ thuộc $v$**, nên **C** chắc chắn sai (lưu ý thêm D cũng không đúng vì $T$ độc lập với gia tốc hướng tâm $a = \\frac{|q|vB}{m}$).",
    formula: "R = \\frac{mv}{|q|B} \\qquad ; \\qquad T = \\frac{2\\pi R}{v} = \\frac{2\\pi m}{|q|B}",
    explanation: "Từ $T = \\dfrac{2\\pi m}{|q|B}$, chu kỳ quay của electron chỉ phụ thuộc $m, |q|, B$ và **hoàn toàn không phụ thuộc vào vận tốc $v$** (vì $R$ tỉ lệ thuận với $v$ nên $v$ ở tử và mẫu triệt tiêu). Do đó phát biểu **C** (\"tỷ lệ nghịch với vận tốc\") là **không đúng**."
  },
  {
    id: 74,
    chapterId: 4,
    source: "pdf",
    question: "Điện trường không đổi $\\vec{E}$ hướng theo trục $Oz$ của hệ tọa độ Descartes $Oxyz$. Một từ trường $\\vec{B}$ được đặt hướng theo trục $Ox$. Điện tích $q > 0$ có khối lượng $m$ bắt đầu chuyển động theo trục $Oy$ với vận tốc $v$. Bỏ qua trọng lực. Giá trị vận tốc của điện tích để nó chuyển động thẳng đều là:",
    options: [
      "$\\dfrac{E}{B}$",
      "$\\sqrt{\\dfrac{EB}{m}}$",
      "$mEB$",
      "$\\dfrac{EB}{m}$"
    ],
    answer: 0,
    pdfNote: "Trong PDF gốc trang 52 bị gõ nhầm cụm từ \"Quỹ đạo của điện tích khi chuyển động thẳng A. E/B\" — ý đề chuẩn là hỏi **vận tốc** $v$ để hạt chuyển động thẳng đều.",
    formula: "\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B}) = \\vec{0} \\implies qE = qvB \\implies v = \\frac{E}{B}",
    explanation: "Với $\\vec{E} = E\\vec{k}$, $\\vec{B} = B\\vec{i}$ và $\\vec{v} = v\\vec{j}$, ta có $\\vec{v}\\times\\vec{B} = vB(\\vec{j}\\times\\vec{i}) = -vB\\vec{k}$ (ngược chiều $\\vec{E}$). Để hạt chuyển động thẳng đều, tổng lực phải triệt tiêu: $qE - qvB = 0 \\Rightarrow v = \\dfrac{E}{B}$."
  },
  {
    id: 75,
    chapterId: 4,
    source: "pdf",
    question: "Xét một electron chuyển động trong từ trường đều sao cho phương của vận tốc $\\vec{v}$ vuông góc với cảm ứng từ $\\vec{B}$. Quỹ đạo của electron là:",
    options: [
      "Đường elip.",
      "Đường thẳng.",
      "Đường tròn.",
      "Đường xoắn ốc."
    ],
    answer: 2,
    formula: "R = \\frac{mv}{|e|B} = \\text{const}",
    explanation: "Khi $\\vec{v} \\perp \\vec{B}$, lực Lorentz $F_L = |e|vB$ không đổi về độ lớn và luôn vuông góc với $\\vec{v}$, đóng vai trò lực hướng tâm nên quỹ đạo là **đường tròn** nằm trong mặt phẳng vuông góc với $\\vec{B}$."
  },
  {
    id: 76,
    chapterId: 4,
    source: "pdf",
    question: "Cường độ từ trường tại tâm một vòng dây tròn là $H$ khi hiệu điện thế giữa hai đầu vòng dây là $U$. Nếu bán kính vòng dây tăng gấp đôi nhưng cường độ từ trường tại tâm vòng dây không đổi thì hiệu điện thế giữa hai đầu vòng dây phải thay đổi như thế nào?",
    options: [
      "Tăng $2$ lần.",
      "Giảm $2$ lần.",
      "Giảm $4$ lần.",
      "Tăng $4$ lần."
    ],
    answer: 3,
    formula: "H = \\frac{I}{2r} = \\frac{U}{2r R_{\\text{dây}}},\\quad R_{\\text{dây}} = \\rho\\frac{2\\pi r}{S} \\implies H = \\frac{US}{4\\pi\\rho r^2} \\propto \\frac{U}{r^2}",
    explanation: "Khi bán kính vòng dây $r$ tăng gấp đôi ($r' = 2r$): (1) để $H = \\dfrac{I}{2r}$ không đổi thì $I$ phải **tăng $2$ lần**; (2) chiều dài dây $l = 2\\pi r$ tăng $2$ lần nên điện trở $R_{\\text{dây}}$ cũng **tăng $2$ lần**. Vậy $U' = I'R' = (2I)(2R) = 4U$ (**tăng $4$ lần**)."
  },
  {
    id: 77,
    chapterId: 4,
    source: "pdf",
    question: "Một electron bay vào từ trường đều với vận tốc $v$ có phương vuông góc với vectơ cảm ứng từ $\\vec{B}$. Nhận xét nào dưới đây là **không đúng**?",
    options: [
      "Quỹ đạo của electron trong từ trường là đường tròn.",
      "Bán kính quỹ đạo của electron tỷ lệ thuận với vận tốc.",
      "Chu kỳ quay của electron trên quỹ đạo tỷ lệ nghịch với vận tốc.",
      "Chu kỳ quay của electron trên quỹ đạo không phụ thuộc vào vận tốc."
    ],
    answer: 2,
    formula: "R = \\frac{mv}{|e|B} \\propto v \\qquad ; \\qquad T = \\frac{2\\pi m}{|e|B} = \\text{const}(v)",
    explanation: "Bán kính $R = \\dfrac{mv}{|e|B}$ tỉ lệ thuận với $v$, còn chu kỳ $T = \\dfrac{2\\pi R}{v} = \\dfrac{2\\pi m}{|e|B}$ **không phụ thuộc vào $v$**. Vậy nhận xét C là **không đúng**."
  },
  {
    id: 78,
    chapterId: 4,
    source: "pdf",
    question: "Vectơ cảm ứng từ $\\vec{B}$ và vectơ cường độ từ trường $\\vec{H}$ có mối quan hệ nào sau đây?",
    options: [
      "$\\vec{H} = \\mu\\mu_0 \\vec{B}$",
      "$\\vec{H} = \\dfrac{\\vec{B}}{\\mu\\mu_0}$",
      "$\\vec{B} = \\dfrac{\\vec{H}}{\\mu\\mu_0}$",
      "$\\vec{B}\\cdot\\vec{H} = \\mu\\mu_0$"
    ],
    answer: 1,
    formula: "\\vec{B} = \\mu\\mu_0\\vec{H} \\iff \\vec{H} = \\frac{\\vec{B}}{\\mu\\mu_0}",
    explanation: "Trong môi trường từ đẳng hướng có độ từ thẩm tỉ đối $\\mu$, mối liên hệ giữa cảm ứng từ $\\vec{B}$ và cường độ từ trường $\\vec{H}$ là $\\vec{B} = \\mu\\mu_0\\vec{H} \\Leftrightarrow \\vec{H} = \\dfrac{\\vec{B}}{\\mu\\mu_0}$."
  },
  {
    id: 79,
    chapterId: 4,
    source: "pdf",
    question: "Vectơ cường độ từ trường $d\\vec{H}$ gây bởi một yếu tố dòng điện $I\\,d\\vec{l}$ **KHÔNG** có đặc điểm nào sau đây?",
    options: [
      "Phương: vuông góc với mặt phẳng chứa yếu tố dòng $I\\,d\\vec{l}$ và điểm khảo sát.",
      "Chiều: tuân theo quy tắc \"cái đinh ốc\" — xoay cái đinh ốc sao cho nó tiến theo chiều của dòng điện thì chiều quay của cái đinh ốc là chiều của vectơ cường độ từ trường.",
      "Độ lớn: $dH = \\mu_0\\,\\dfrac{I\\,dl\\sin\\varphi}{4\\pi^2}$.",
      "Điểm đặt: tại điểm khảo sát."
    ],
    answer: 2,
    formula: "d\\vec{H} = \\frac{I\\,d\\vec{l}\\times\\vec{r}}{4\\pi r^3} \\implies dH = \\frac{I\\,dl\\sin\\varphi}{4\\pi r^2}",
    explanation: "Biểu thức ở C sai ở hai chỗ: cường độ từ trường $dH$ **không có $\\mu_0$** và mẫu số phải là **$4\\pi r^2$** (không phải $4\\pi^2$)."
  },
  {
    id: 80,
    chapterId: 4,
    source: "pdf",
    question: "Khi nói về vectơ cảm ứng từ $\\vec{B}$ do dòng điện thẳng dài vô hạn $I$ gây ra tại điểm $M$ cách dòng điện $I$ một khoảng $h$, phát biểu nào sau đây là **SAI**?",
    options: [
      "Phương: nằm trong mặt phẳng chứa dòng điện $I$ và điểm $M$.",
      "Chiều: tuân theo quy tắc \"nắm tay phải\" — nắm tay phải lại, sao cho ngón cái hướng dọc theo chiều của dòng điện thì $4$ ngón còn lại sẽ ôm theo chiều của $\\vec{B}$.",
      "Độ lớn: $B = \\dfrac{\\mu\\mu_0 I}{2\\pi h}$.",
      "Điểm đặt: tại điểm khảo sát."
    ],
    answer: 0,
    explanation: "Vectơ cảm ứng từ $\\vec{B}$ tại điểm $M$ phải **vuông góc** với mặt phẳng chứa dây dẫn $I$ và điểm $M$ (tiếp tuyến với đường tròn đồng tâm đi qua $M$), chứ không phải nằm trong mặt phẳng đó. Vậy A sai."
  },
  {
    id: 81,
    chapterId: 4,
    source: "pdf",
    question: "Khi nói về vectơ cảm ứng từ $\\vec{B}$ do dòng điện $I$ chạy trong vòng dây dẫn tròn, bán kính $R$, gây ra tại điểm $M$ trên trục vòng dây, cách tâm $O$ một khoảng $h$, phát biểu nào sau đây là **SAI**?",
    options: [
      "Phương: là trục của vòng dây.",
      "Chiều: luôn hướng xa tâm $O$.",
      "Độ lớn: $B = \\dfrac{\\mu\\mu_0 I R^2}{2(R^2 + h^2)^{3/2}}$.",
      "Điểm đặt: tại điểm khảo sát."
    ],
    answer: 1,
    explanation: "Chiều của $\\vec{B}$ trên trục vòng dây tuân theo quy tắc **nắm tay phải** (khum ngón theo chiều dòng $I$, ngón cái chỉ chiều $\\vec{B}$): tùy chiều dòng điện và vị trí $M$ ở phía nào của tâm $O$ mà $\\vec{B}$ có thể hướng ra xa hoặc hướng lại gần tâm $O$, không phải lúc nào cũng hướng xa $O$."
  },
  {
    id: 82,
    chapterId: 4,
    source: "pdf",
    question: "Một ống dây hình xuyến (toroid) có dòng điện $I$ chạy qua. Kết luận nào sau đây là **đúng**?",
    options: [
      "Bên ngoài ống dây không có từ trường.",
      "Từ trường bên trong ống dây là từ trường đều.",
      "Vectơ cường độ từ trường luôn có phương qua tâm của ống dây.",
      "Có độ lớn tỉ lệ nghịch với mật độ vòng dây."
    ],
    answer: 0,
    formula: "H_{\\text{trong}} = \\frac{NI}{2\\pi r} \\quad ; \\quad H_{\\text{ngoài}} = 0",
    explanation: "Theo định lý Ampere, mọi đường tròn đồng tâm nằm **bên ngoài** toroid quấn sát lý tưởng đều bao quanh tổng dòng điện bằng $0$ (mỗi vòng dây xuyên qua mặt $1$ lần đi vào và $1$ lần đi ra), nên từ trường bên ngoài bằng **$0$**.",
    wrongNotes: [
      "B sai: bên trong toroid $H = \\frac{NI}{2\\pi r}$ phụ thuộc $r$ nên không đều.",
      "C sai: $\\vec{H}$ tiếp tuyến với các đường tròn đồng tâm (vuông góc với bán kính qua tâm).",
      "D sai: tỉ lệ **thuận** với số vòng dây $N$."
    ]
  },
  {
    id: 83,
    chapterId: 4,
    source: "pdf",
    question: "Cường độ từ trường $H$ trong lòng ống dây thẳng, dài (solenoid) có đặc điểm nào sau đây?",
    options: [
      "Có phương vuông góc với trục ống dây.",
      "Thay đổi theo khoảng cách từ điểm khảo sát tới trục ống dây.",
      "Tỉ lệ nghịch với mật độ vòng dây.",
      "Là từ trường đều."
    ],
    answer: 3,
    formula: "H = n_0 I = \\frac{N}{L} I = \\text{const}",
    explanation: "Trong lòng ống dây thẳng dài vô hạn (solenoid lý tưởng), vectơ $\\vec{H}$ song song với trục ống dây và có độ lớn $H = n_0 I$ không phụ thuộc vào vị trí trong lòng ống $\\Rightarrow$ **là từ trường đều**."
  },
  {
    id: 84,
    chapterId: 4,
    source: "pdf",
    diagram: "three_wires_84",
    solutionDiagram: "three_wires_84_sol",
    question: "Có $3$ dây dẫn thẳng song song, vuông góc với mặt phẳng hình vẽ, có dòng điện $I_1, I_2, I_3$ chạy qua như hình vẽ (tam giác đều, $I_1 = I_2$). Dòng $I_1$ và $I_2$ được giữ chặt. Dòng $I_3$ sẽ chuyển động:",
    options: [
      "Lên trên.",
      "Xuống dưới.",
      "Sang phải.",
      "Sang trái."
    ],
    answer: 3,
    explanation: "Áp dụng quy tắc **cùng chiều hút, ngược chiều đẩy**:\n• $I_1$ ($\\odot$) **cùng chiều** $I_3$ ($\\odot$) $\\Rightarrow$ lực $\\vec{F}_{13}$ **hút** $I_3$ về phía $I_1$ (hướng xuống – trái).\n• $I_2$ ($\\otimes$) **ngược chiều** $I_3$ ($\\odot$) $\\Rightarrow$ lực $\\vec{F}_{23}$ **đẩy** $I_3$ ra xa $I_2$ (hướng lên – trái).\n• Tổng hợp hai lực có cùng độ lớn (đối xứng qua đường ngang): thành phần thẳng đứng triệt tiêu, hợp lực $\\vec{F}$ hướng thẳng **sang trái**."
  },
  {
    id: 85,
    chapterId: 4,
    source: "pdf",
    diagram: "three_wires_85",
    solutionDiagram: "three_wires_85_sol",
    question: "Có $3$ dây dẫn thẳng song song, vuông góc với mặt phẳng hình vẽ, có dòng điện $I_1, I_2, I_3$ chạy qua như hình vẽ (tam giác đều, $I_1 = I_2$, cả $3$ cùng chiều $\\otimes$). Dòng $I_1$ và $I_2$ được giữ chặt. Dòng $I_3$ sẽ chuyển động:",
    options: [
      "Lên trên.",
      "Xuống dưới.",
      "Sang phải.",
      "Sang trái."
    ],
    explanation: "Cả $I_1$ và $I_2$ đều **cùng chiều** ($\\otimes$) với $I_3$ ($\\otimes$), nên cả hai đều **hút** $I_3$ về phía mình ($\\vec{F}_{13}$ hướng xuống – trái, $\\vec{F}_{23}$ hướng xuống – phải). Tổng hợp theo quy tắc hình bình hành: hai thành phần ngang triệt tiêu, hợp lực $\\vec{F}$ hướng thẳng **xuống dưới**."
  },

  // ===================== CHƯƠNG 5: CẢM ỨNG ĐIỆN TỪ (86–106) =====================
  {
    id: 86,
    chapterId: 5,
    source: "pdf",
    question: "Phát biểu nào sau đây là **đúng** về định luật Lenz?",
    options: [
      "Suất điện động cảm ứng sinh ra trong một mạch luôn có hướng làm tăng tốc độ biến đổi từ thông qua mạch.",
      "Suất điện động cảm ứng sinh ra trong một mạch luôn có hướng làm giảm từ thông ban đầu.",
      "Dòng điện cảm ứng sinh ra trong mạch kín có hướng chống lại nguyên nhân sinh ra nó.",
      "Dòng điện cảm ứng sinh ra trong mạch kín có hướng làm tăng từ trường ban đầu."
    ],
    answer: 2,
    formula: "\\mathcal{E}_c = -\\frac{d\\Phi_m}{dt}",
    explanation: "Định luật Lenz phát biểu: dòng điện cảm ứng xuất hiện trong mạch kín có chiều sao cho từ trường do nó sinh ra có tác dụng **chống lại nguyên nhân đã sinh ra nó** (tức chống lại sự *biến thiên* từ thông — không phải luôn làm giảm hay luôn làm tăng từ thông ban đầu)."
  },
  {
    id: 87,
    chapterId: 5,
    source: "pdf",
    question: "Phát biểu nào sau đây **đúng** với định luật Faraday về cảm ứng điện từ?",
    options: [
      "Suất điện động cảm ứng trong mạch kín luôn có giá trị không đổi bất kể tốc độ thay đổi từ thông.",
      "Suất điện động cảm ứng trong mạch kín tỉ lệ với tốc độ biến đổi từ thông qua mạch.",
      "Suất điện động cảm ứng trong mạch kín tỉ lệ với diện tích mạch và không phụ thuộc vào sự biến đổi từ thông.",
      "Suất điện động cảm ứng trong mạch kín luôn làm tăng từ trường xuyên qua mạch."
    ],
    answer: 1,
    pdfNote: "Đáp án gốc trong PDF trang 75 in nhầm là **C**. Theo định luật Faraday $|\\mathcal{E}_c| = \\left|\\frac{d\\Phi}{dt}\\right|$, phát biểu đúng chắc chắn là **B**.",
    formula: "\\mathcal{E}_c = -\\frac{d\\Phi_m}{dt}",
    explanation: "Định luật Faraday về cảm ứng điện từ khẳng định độ lớn suất điện động cảm ứng trong mạch kín bằng (hay tỉ lệ với) **tốc độ biến đổi từ thông** $\\left|\\dfrac{d\\Phi_m}{dt}\\right|$ gửi qua diện tích của mạch."
  },
  {
    id: 88,
    chapterId: 5,
    source: "pdf",
    question: "Công thức nào sau đây biểu thị **đúng** suất điện động tự cảm?",
    options: [
      "$\\mathcal{E} = -L\\cdot I$",
      "$\\mathcal{E} = -L\\cdot\\dfrac{dI}{dt}$",
      "$\\mathcal{E} = L\\cdot\\dfrac{dI}{dt}$",
      "$\\mathcal{E} = -\\dfrac{d\\Phi}{dt}$"
    ],
    answer: 1,
    formula: "\\Phi_m = LI \\implies \\mathcal{E}_{tc} = -\\frac{d(LI)}{dt} = -L\\,\\frac{dI}{dt}",
    explanation: "Suất điện động tự cảm tỉ lệ thuận và trái dấu với tốc độ biến thiên cường độ dòng điện trong chính mạch đó: $\\mathcal{E}_{tc} = -L\\,\\dfrac{dI}{dt}$. (D là công thức tổng quát của suất điện động cảm ứng Faraday, chưa tách riêng dạng tự cảm)."
  },
  {
    id: 89,
    chapterId: 5,
    source: "pdf",
    question: "Phát biểu nào sau đây đúng với hiện tượng cảm ứng điện từ trong vật dẫn chuyển động?",
    options: [
      "Suất điện động cảm ứng trong vật dẫn chuyển động tỉ lệ với khối lượng của vật dẫn.",
      "Suất điện động cảm ứng trong vật dẫn chuyển động tỉ lệ với tốc độ chuyển động của vật và vuông góc với từ trường.",
      "Suất điện động cảm ứng trong vật dẫn chuyển động luôn bằng không nếu vật chuyển động trong từ trường đều.",
      "Suất điện động cảm ứng trong vật dẫn chuyển động không phụ thuộc vào tốc độ của vật."
    ],
    answer: 1,
    formula: "|\\mathcal{E}_c| = Blv\\sin\\alpha",
    explanation: "Khi thanh dẫn chuyển động cắt đường sức từ trong từ trường đều, suất điện động cảm ứng xuất hiện do lực Lorentz tách điện tích có độ lớn $|\\mathcal{E}_c| = Blv\\sin\\alpha$, tỉ lệ thuận với tốc độ $v$ (và thành phần vận tốc vuông góc với từ trường)."
  },
  {
    id: 90,
    chapterId: 5,
    source: "pdf",
    question: "Công thức nào sau đây biểu thị đúng suất điện động cảm ứng xuất hiện trong một vật dẫn dài $l$ chuyển động vuông góc với từ trường đều $B$ với vận tốc $v$ (và vuông góc với thanh)?",
    options: [
      "$\\mathcal{E} = B\\cdot l\\cdot v$",
      "$\\mathcal{E} = \\dfrac{B\\cdot v}{l}$",
      "$\\mathcal{E} = B\\cdot l\\cdot\\dfrac{1}{v}$",
      "$\\mathcal{E} = \\dfrac{B}{l\\cdot v}$"
    ],
    answer: 0,
    formula: "\\mathcal{E} = \\frac{|d\\Phi|}{dt} = \\frac{B\\cdot l\\,v\\,dt}{dt} = Blv",
    explanation: "Trong thời gian $dt$, thanh quét qua diện tích $dS = l\\cdot v\\,dt$, làm từ thông biến thiên $|d\\Phi| = Blv\\,dt \\Rightarrow |\\mathcal{E}| = \\dfrac{|d\\Phi|}{dt} = Blv$."
  },
  {
    id: 91,
    chapterId: 5,
    source: "pdf",
    question: "Hiện tượng tự cảm xảy ra khi nào?",
    options: [
      "Dòng điện trong mạch không đổi và từ thông qua mạch tăng.",
      "Từ thông qua mạch thay đổi do dòng điện trong mạch biến thiên.",
      "Từ thông qua mạch không đổi nhưng dòng điện trong mạch thay đổi.",
      "Dòng điện trong mạch và từ thông đều không thay đổi."
    ],
    answer: 1,
    formula: "\\mathcal{E}_{tc} = -L\\,\\frac{dI}{dt} \\neq 0 \\iff \\frac{dI}{dt} \\neq 0",
    explanation: "Hiện tượng tự cảm là trường hợp riêng của cảm ứng điện từ, xảy ra khi **cường độ dòng điện trong chính mạch đó biến thiên**, khiến từ thông riêng $\\Phi_m = LI$ gửi qua mạch thay đổi theo thời gian."
  },
  {
    id: 92,
    chapterId: 5,
    source: "pdf",
    question: "Công thức nào sau đây đúng với suất điện động tự cảm?",
    options: [
      "$\\mathcal{E}_c = -L\\cdot I$",
      "$\\mathcal{E}_c = L\\cdot\\dfrac{dI}{dt}$",
      "$\\mathcal{E}_c = -L\\cdot\\dfrac{dI}{dt}$",
      "$\\mathcal{E}_c = \\dfrac{\\Phi_m}{L}$"
    ],
    answer: 2,
    formula: "\\mathcal{E}_c = -L\\,\\frac{dI}{dt}",
    explanation: "Tương tự câu 88, theo định luật Faraday–Lenz với từ thông riêng $\\Phi_m = LI$, suất điện động tự cảm là $\\mathcal{E}_c = -L\\,\\dfrac{dI}{dt}$ (phải có dấu trừ thể hiện định luật Lenz)."
  },
  {
    id: 93,
    chapterId: 5,
    source: "pdf",
    question: "Độ tự cảm của một cuộn dây phụ thuộc vào yếu tố nào sau đây?",
    options: [
      "Chỉ phụ thuộc vào cường độ dòng điện chạy qua cuộn dây.",
      "Chỉ phụ thuộc vào vật liệu làm lõi cuộn dây.",
      "Phụ thuộc vào số vòng dây, diện tích tiết diện của cuộn dây, chiều dài cuộn dây và môi trường từ.",
      "Không phụ thuộc vào hình dạng và cấu trúc của cuộn dây."
    ],
    answer: 2,
    formula: "L = \\mu_0\\mu\\,\\frac{N^2}{l}\\,S",
    explanation: "Từ công thức độ tự cảm của ống dây thẳng dài $L = \\mu_0\\mu\\dfrac{N^2}{l}S$, ta thấy $L$ phụ thuộc vào **số vòng dây $N$, tiết diện $S$, chiều dài $l$ và độ từ thẩm $\\mu$ của lõi** (môi trường từ), không phụ thuộc vào dòng điện $I$."
  },
  {
    id: 94,
    chapterId: 5,
    source: "pdf",
    question: "Biểu thức nào sau đây đúng với độ tự cảm $L$ của một cuộn dây?",
    options: [
      "$L = \\dfrac{\\mathcal{E}_c}{I}$",
      "$L = \\dfrac{\\Phi_m}{I}$",
      "$L = \\Phi_m\\cdot I$",
      "$L = \\dfrac{I}{\\Phi_m}$"
    ],
    answer: 1,
    formula: "\\Phi_m = LI \\implies L = \\frac{\\Phi_m}{I}",
    explanation: "Theo định nghĩa, độ tự cảm $L$ của một mạch điện có trị số bằng từ thông riêng $\\Phi_m$ gửi qua mạch khi dòng điện có cường độ $1\\,\\text{A}$: $L = \\dfrac{\\Phi_m}{I}$."
  },
  {
    id: 95,
    chapterId: 5,
    source: "pdf",
    question: "Đâu là ứng dụng điển hình trực tiếp của hiện tượng **tự cảm**?",
    options: [
      "Cuộn cảm trong mạch điện xoay chiều.",
      "Máy biến áp.",
      "Hiện tượng phát sáng của bóng đèn sợi đốt khi có dòng điện đi qua.",
      "Các thiết bị bảo vệ điện áp khi ngắt mạch."
    ],
    answer: 0,
    pdfNote: "Đáp án gốc PDF trang 75 chọn **A** (cuộn cảm trong mạch điện xoay chiều — dựa trên cảm kháng $Z_L = \\omega L$ sinh ra trực tiếp do tự cảm). Máy biến áp (B) hoạt động dựa trên hiện tượng hỗ cảm giữa hai cuộn dây.",
    explanation: "**Cuộn cảm (cuộn choke/inductor)** trong mạch điện xoay chiều hoạt động trực tiếp nhờ hiện tượng tự cảm ($\\mathcal{E}_{tc} = -L\\frac{dI}{dt}$), tạo ra cảm kháng cản trở sự biến thiên nhanh của dòng điện xoay chiều."
  },
  {
    id: 96,
    chapterId: 5,
    source: "pdf",
    question: "Đâu **không phải** là ứng dụng của hiện tượng tự cảm?",
    options: [
      "Giảm sốc điện áp trong mạch điện khi ngắt mạch.",
      "Lưu trữ năng lượng từ trường trong cuộn cảm.",
      "Sự phát sáng của bóng đèn LED trong mạch điện một chiều.",
      "Hoạt động của cuộn cảm trong bộ lọc tần số."
    ],
    answer: 2,
    explanation: "Đèn LED phát sáng dựa trên hiện tượng **phát xạ ánh sáng tại tiếp giáp bán dẫn P–N** (tái hợp electron và lỗ trống), hoàn toàn không phải ứng dụng của hiện tượng tự cảm."
  },
  {
    id: 97,
    chapterId: 5,
    source: "pdf",
    question: "Phát biểu nào sau đây **đúng** với năng lượng từ trường?",
    options: [
      "Năng lượng từ trường chỉ tồn tại trong cuộn dây khi không có dòng điện chạy qua.",
      "Năng lượng từ trường được xác định bởi mật độ năng lượng và thể tích từ trường.",
      "Năng lượng từ trường không phụ thuộc vào dòng điện qua cuộn dây.",
      "Mật độ năng lượng từ trường bằng tích của $B$ và $H$."
    ],
    answer: 1,
    formula: "W_m = \\int\\limits_V w_m\\,dV \\qquad ; \\qquad w_m = \\frac{1}{2}BH",
    explanation: "Năng lượng từ trường định xứ trong không gian có từ trường và được tính bằng tích phân của **mật độ năng lượng từ trường** $w_m$ trên toàn bộ **thể tích $V$** có từ trường.",
    wrongNotes: [
      "A và C sai: $W_m = \\frac{1}{2}LI^2$ phụ thuộc vào $I$ (bằng $0$ khi $I = 0$).",
      "D sai: thiếu hệ số $\\frac{1}{2}$ (phải là $w_m = \\frac{1}{2}BH$)."
    ]
  },
  {
    id: 98,
    chapterId: 5,
    source: "pdf",
    question: "Biểu thức nào sau đây đúng với năng lượng từ trường trong một thể tích $V$?",
    options: [
      "$W_m = \\displaystyle\\int\\limits_V B\\cdot H\\,dV$",
      "$W_m = \\displaystyle\\int\\limits_V \\frac{1}{2} B\\cdot H\\,dV$",
      "$W_m = \\displaystyle\\int\\limits_V \\frac{1}{2} B^2\\,dV$",
      "$W_m = \\dfrac{1}{2}\\displaystyle\\int\\limits_V H^2\\,dV$"
    ],
    answer: 1,
    formula: "w_m = \\frac{1}{2}BH = \\frac{B^2}{2\\mu_0\\mu} = \\frac{1}{2}\\mu_0\\mu H^2 \\implies W_m = \\int\\limits_V \\frac{1}{2}B\\cdot H\\,dV",
    explanation: "Mật độ năng lượng từ trường là $w_m = \\dfrac{1}{2}BH$. Tích phân trên toàn bộ thể tích $V$ cho ta $W_m = \\int_V \\frac{1}{2}BH\\,dV$. (C và D thiếu thừa số $\\mu_0\\mu$)."
  },
  {
    id: 99,
    chapterId: 5,
    source: "pdf",
    question: "Giá trị tuyệt đối của từ thông qua diện tích $S$ đặt vuông góc với cảm ứng từ $\\vec{B}$:",
    options: [
      "Tỉ lệ với số đường sức qua một đơn vị diện tích $S$.",
      "Tỉ lệ với độ lớn chu vi của diện tích $S$.",
      "Là giá trị của cảm ứng từ $B$ tại nơi đặt diện tích $S$.",
      "Tỉ lệ với số đường sức qua diện tích $S$."
    ],
    answer: 3,
    pdfNote: "Đáp án gốc PDF trang 75 in nhầm là **A**. Số đường sức qua *một đơn vị diện tích* là độ lớn cảm ứng từ $B$, còn từ thông $|\\Phi_m| = BS$ tỉ lệ với **số đường sức qua cả diện tích $S$** $\\Rightarrow$ đáp án đúng là **D**.",
    formula: "|\\Phi_m| = B\\cdot S",
    explanation: "Từ thông qua diện tích $S$ (đặt vuông góc $\\vec{B}$) đặc trưng cho tổng số đường cảm ứng từ **xuyên qua diện tích $S$** đó (chứ không phải qua một đơn vị diện tích — đại lượng đó là $B$)."
  },
  {
    id: 100,
    chapterId: 5,
    source: "pdf",
    question: "Từ thông phụ thuộc vào các yếu tố nào sau đây?",
    options: [
      "Điện trở suất dây dẫn làm khung.",
      "Đường kính dây dẫn làm khung.",
      "Hình dạng và kích thước của khung dây dẫn.",
      "Điện trở của dây dẫn."
    ],
    answer: 2,
    formula: "\\Phi_m = \\int\\limits_{(S)} \\vec{B}\\cdot d\\vec{S}",
    explanation: "Từ thông $\\Phi_m$ phụ thuộc vào từ trường $\\vec{B}$, góc đặt khung và **hình dạng, kích thước của khung dây** (yếu tố quyết định diện tích $S$); không phụ thuộc vào vật liệu, điện trở hay đường kính sợi dây."
  },
  {
    id: 101,
    chapterId: 5,
    source: "pdf",
    question: "Một vòng dây dẫn được đặt trong một từ trường đều, sao cho mặt phẳng của vòng dây vuông góc với đường cảm ứng. Hiện tượng cảm ứng điện từ xảy ra khi:",
    options: [
      "Nó bị làm cho biến dạng.",
      "Nó được quay xung quanh pháp tuyến của nó.",
      "Nó được dịch chuyển tịnh tiến.",
      "Nó được quay xung quanh một trục trùng với đường cảm ứng từ."
    ],
    answer: 0,
    formula: "\\Phi_m = BS\\cos\\alpha \\implies \\Delta\\Phi_m \\neq 0 \\text{ khi } S \\text{ thay đổi}",
    explanation: "Khi vòng dây **bị biến dạng**, diện tích $S$ thay đổi $\\Rightarrow$ từ thông $\\Phi_m = BS\\cos\\alpha$ biến thiên $\\Rightarrow$ xuất hiện dòng điện cảm ứng. Ba thao tác còn lại đều giữ nguyên $B, S, \\alpha$ nên $\\Phi_m$ không đổi."
  },
  {
    id: 102,
    chapterId: 5,
    source: "pdf",
    question: "Chọn câu **đúng**:",
    options: [
      "Số đường sức và từ thông là hai khái niệm khác nhau, vì vậy không thể có mối quan hệ gì với nhau.",
      "Từ thông qua một diện tích bằng với số đường sức qua diện tích đó.",
      "Từ thông qua diện tích $S$ chính là giá trị của cảm ứng từ tại đó.",
      "Người ta dùng khái niệm từ thông để diễn tả số đường sức từ qua một diện tích nào đó."
    ],
    answer: 3,
    explanation: "Số đường sức được vẽ mang tính quy ước (tỉ lệ với $B$), nên từ thông không *bằng tuyệt đối* số đường sức mà được dùng để **diễn tả (đặc trưng cho) số đường sức từ** xuyên qua một diện tích nào đó."
  },
  {
    id: 103,
    chapterId: 5,
    source: "pdf",
    question: "Định luật Lenz về chiều của dòng điện cảm ứng là hệ quả của định luật bảo toàn nào?",
    options: [
      "Năng lượng.",
      "Điện tích.",
      "Động lượng.",
      "Khối lượng."
    ],
    answer: 0,
    explanation: "Nếu dòng cảm ứng *ủng hộ* nguyên nhân sinh ra nó thì năng lượng sẽ tự sinh ra vô hạn (trái vật lí). Để có dòng điện cảm ứng (điện năng), bắt buộc phải tốn cơ năng hoặc năng lượng ngoài thắng lực cản — đó chính là hệ quả của **định luật bảo toàn năng lượng**."
  },
  {
    id: 104,
    chapterId: 5,
    source: "pdf",
    question: "Khung dây kín đặt vuông góc với các đường sức của một từ trường đều, rộng. Trong trường hợp nào sau đây, từ thông qua khung dây **không thay đổi**?",
    options: [
      "Khung dây chuyển động tịnh tiến với tốc độ tăng dần.",
      "Khung dây quay quanh một đường kính của nó.",
      "Khung dây đứng yên nhưng bị bóp méo.",
      "Khung dây vừa chuyển động tịnh tiến, vừa bị bóp méo."
    ],
    answer: 0,
    pdfNote: "Đáp án gốc PDF trang 75 in nhầm là **B**. Khi quay quanh đường kính, góc $\\alpha$ thay đổi nên $\\Phi = BS\\cos\\alpha$ biến thiên! Chuyển động tịnh tiến trong từ trường đều rộng giữ nguyên $B, S, \\alpha$ $\\Rightarrow$ đáp án đúng là **A**.",
    formula: "\\Phi = BS\\cos\\alpha = \\text{const}",
    explanation: "Khi khung dây **chuyển động tịnh tiến** trong một từ trường **đều và rộng** (kể cả có gia tốc), cả ba đại lượng $B$, $S$ và góc $\\alpha = (\\vec{B}, \\vec{n})$ đều không thay đổi, nên từ thông qua khung **không đổi**."
  },
  {
    id: 105,
    chapterId: 5,
    source: "pdf",
    question: "Từ thông qua một mạch điện phụ thuộc vào:",
    options: [
      "đường kính của dây dẫn làm mạch điện.",
      "điện trở suất của dây dẫn.",
      "khối lượng riêng của dây dẫn.",
      "hình dạng và kích thước của mạch điện."
    ],
    answer: 3,
    pdfNote: "Đáp án gốc PDF trang 75 in nhầm là **C** (khối lượng riêng của dây dẫn không ảnh hưởng tới từ thông!). Theo $\\Phi_m = \\int_{(S)} \\vec{B}\\cdot d\\vec{S}$, đáp án đúng chắc chắn là **D**.",
    formula: "\\Phi_m = \\int\\limits_{(S)} \\vec{B}\\cdot d\\vec{S}",
    explanation: "Giống câu 100, từ thông qua mạch điện phụ thuộc vào **hình dạng và kích thước của mạch điện** (quyết định mặt tích phân $S$), cảm ứng từ $\\vec{B}$ và vị trí tương đối giữa chúng."
  },
  {
    id: 106,
    chapterId: 5,
    source: "pdf",
    question: "Định luật Lenz được dùng để xác định:",
    options: [
      "Độ lớn của suất điện động cảm ứng trong một mạch điện kín.",
      "Chiều dòng điện cảm ứng xuất hiện trong một mạch điện kín.",
      "Cường độ của dòng điện cảm ứng xuất hiện trong một mạch điện kín.",
      "Sự biến thiên của từ thông qua một mạch điện kín, phẳng."
    ],
    answer: 1,
    explanation: "Định luật Faraday cho biết *độ lớn* suất điện động cảm ứng, còn **định luật Lenz** (biểu thị bởi dấu trừ trong $\\mathcal{E}_c = -\\frac{d\\Phi}{dt}$) dùng để xác định **chiều của dòng điện cảm ứng**."
  },

  // ===================== CHƯƠNG 6: VẬT LIỆU TỪ (107–110) =====================
  {
    id: 107,
    chapterId: 6,
    source: "pdf",
    question: "Trong những phát biểu sau, phát biểu nào **đúng**?",
    options: [
      "Từ độ $J$ của sắt từ tỷ lệ nghịch với $H$.",
      "Mọi chất sắt từ đều có tính từ dư.",
      "Khi sự từ hóa đạt trạng thái bão hòa, đại lượng $B$ giảm tuyến tính theo đại lượng $H$.",
      "Khi nung nóng khối sắt từ đến nhiệt độ Curie, thì tính từ dư của sắt từ vẫn còn."
    ],
    answer: 1,
    formula: "B = \\mu_0(H + J) \\qquad ; \\qquad T \\ge T_C \\implies \\text{mất tính sắt từ và từ dư}",
    explanation: "Một trong các đặc trưng cốt lõi của vật liệu sắt từ là có **hiện tượng từ trễ** và **tính từ dư** (khi ngắt từ trường ngoài $H = 0$, cảm ứng từ $B = B_d \\neq 0$).",
    wrongNotes: [
      "A sai: $J$ tăng (phi tuyến) theo $H$ cho tới khi bão hòa.",
      "C sai: khi $J = J_{\\text{bh}}$ bão hòa, $B = \\mu_0 H + \\mu_0 J_{\\text{bh}}$ vẫn **tăng** tuyến tính theo $H$.",
      "D sai: đạt nhiệt độ Curie $T_C$, tính từ dư mất hẳn và sắt từ chuyển sang thuận từ."
    ]
  },
  {
    id: 108,
    chapterId: 6,
    source: "pdf",
    question: "Trong những phát biểu sau, phát biểu nào **sai**?",
    options: [
      "Đối với các chất nghịch từ, vectơ từ độ luôn ngược chiều với từ trường ngoài.",
      "Độ từ hóa của các chất nghịch từ trong từ trường ngoài luôn dương.",
      "Nhôm và sắt đều có thể bị từ hóa.",
      "Nếu xảy ra hiệu ứng nghịch từ, nguyên tử có thêm mômen từ phụ ngược chiều với từ trường ngoài."
    ],
    answer: 1,
    formula: "\\vec{J} = \\chi_m\\vec{H} \\quad ; \\quad \\text{Nghịch từ: } \\chi_m = -\\frac{n_0 e^2 Z \\overline{r^2}}{6m}\\mu_0 < 0",
    explanation: "Với chất **nghịch từ**, mômen từ phụ $\\Delta\\vec{P}_m$ và vectơ từ độ $\\vec{J}$ luôn **ngược chiều** với từ trường ngoài $\\vec{H}$, nên độ từ hóa (hệ số từ hóa) $\\chi_m$ luôn **âm** ($\\chi_m < 0$, $\\mu < 1$). Do đó B sai."
  },
  {
    id: 109,
    chapterId: 6,
    source: "pdf",
    question: "Trong các phát biểu sau, phát biểu nào **sai**?",
    options: [
      "Mọi chất đặt trong từ trường đều bị từ hóa.",
      "Trong các chất thuận từ, từ trường phụ cùng phương cùng chiều với vectơ cảm ứng từ của từ trường ban đầu.",
      "Trong các chất nghịch từ, từ trường phụ cùng phương cùng chiều với vectơ cảm ứng từ của từ trường ban đầu.",
      "Hiệu ứng nghịch từ có ở mọi nguyên tử đặt trong từ trường ngoài."
    ],
    answer: 2,
    formula: "\\vec{B} = \\vec{B}_0 + \\vec{B}' \\quad ; \\quad \\text{Nghịch từ: } \\vec{B}' \\uparrow\\downarrow \\vec{B}_0 \\implies |\\vec{B}| < |\\vec{B}_0|",
    explanation: "Trong các chất **nghịch từ**, từ trường phụ $\\vec{B}'$ **ngược chiều** với từ trường ngoài $\\vec{B}_0$ (làm yếu từ trường tổng hợp bên trong vật). Phát biểu C sai."
  },
  {
    id: 110,
    chapterId: 6,
    source: "pdf",
    question: "Một ống dây dẫn thẳng dài, hai đầu dây để ở hiệu điện thế không đổi, trong ống dây là chân không. Năng lượng từ trường trong ống là $\\frac{1}{2}L_0 I_0^2$. Nếu đổ đầy vào trong ống một chất sắt từ có độ từ thẩm $\\mu$ thì năng lượng từ trường thay đổi như thế nào?",
    options: [
      "Năng lượng từ trường không đổi vì năng lượng dòng điện cung cấp không đổi.",
      "Năng lượng từ trường giảm vì hệ số tự cảm $L$ tăng lên ($L = \\mu L_0$) làm cho trở kháng tăng, do đó $I^2$ giảm.",
      "Năng lượng từ trường tăng lên $\\mu$ lần vì các mômen nguyên tử sắp xếp theo từ trường.",
      "Năng lượng từ trường tăng lên vì làm cho các nguyên tử sắp xếp có trật tự làm giảm mức độ chuyển động nhiệt hỗn loạn, tức chuyển một phần năng lượng nhiệt thành năng lượng từ trường."
    ],
    answer: 2,
    formula: "L = \\mu L_0,\\; I_0 = \\frac{U}{R} = \\text{const} \\implies W = \\frac{1}{2}LI_0^2 = \\mu\\left(\\frac{1}{2}L_0 I_0^2\\right)",
    explanation: "Với nguồn một chiều hiệu điện thế không đổi $U$, sau khi dòng điện ổn định thì $I_0 = \\dfrac{U}{R}$ không đổi (cuộn cảm không gây cảm kháng với dòng DC ổn định). Lấp lõi sắt từ có độ từ thẩm $\\mu$ làm $L = \\mu L_0$, do đó năng lượng từ trường $W = \\dfrac{1}{2}LI_0^2$ **tăng lên $\\mu$ lần**."
  },

  // ===================== CHƯƠNG 7: TRƯỜNG ĐIỆN TỪ & MAXWELL (111–120, TỔNG HỢP TỪ PDF TR.88–93) =====================
  {
    id: 111,
    chapterId: 7,
    source: "theory",
    question: "Nội dung **luận điểm I của Maxwell** là gì?",
    options: [
      "Mọi điện tích đứng yên đều sinh ra điện trường xoáy.",
      "Bất kì một từ trường nào biến đổi theo thời gian cũng sinh ra một điện trường xoáy.",
      "Bất kì một điện trường nào biến đổi theo thời gian cũng sinh ra một từ trường.",
      "Từ thông gửi qua một mặt kín bất kì luôn bằng không."
    ],
    answer: 1,
    formula: "\\oint\\limits_{(C)} \\vec{E}\\cdot d\\vec{l} = -\\int\\limits_{(S)} \\frac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S} \\iff \\mathrm{rot}\\,\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}",
    explanation: "Theo **luận điểm I của Maxwell** (trang 89–90 PDF): bất kì một **từ trường nào biến đổi theo thời gian** cũng sinh ra một **điện trường xoáy** (có đường sức là đường cong kín)."
  },
  {
    id: 112,
    chapterId: 7,
    source: "theory",
    question: "Đặc điểm nào sau đây **đúng** về **điện trường xoáy**?",
    options: [
      "Đường sức điện xuất phát từ điện tích dương và kết thúc ở điện tích âm.",
      "Lưu số của $\\vec{E}$ dọc theo một đường cong kín luôn bằng $0$.",
      "Đường sức điện là những đường cong kín.",
      "Chỉ tồn tại xung quanh các vật dẫn cân bằng tĩnh điện."
    ],
    answer: 2,
    formula: "\\oint\\limits_{(C)} \\vec{E}_{\\text{xoáy}}\\cdot d\\vec{l} = -\\int\\limits_{(S)} \\frac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S} \\neq 0",
    explanation: "Khác với điện trường tĩnh (trường thế có đường sức hở, $\\oint \\vec{E}\\cdot d\\vec{l} = 0$), **điện trường xoáy** hình thành do từ trường biến thiên theo thời gian nên có **đường sức là những đường cong kín** và lưu số dọc đường kín khác $0$."
  },
  {
    id: 113,
    chapterId: 7,
    source: "theory",
    question: "Biểu thức mật độ **dòng điện dịch** trong môi trường điện môi bất kì (có $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}_e$) là:",
    options: [
      "$\\vec{J}_{\\text{dịch}} = \\sigma\\vec{E}$",
      "$\\vec{J}_{\\text{dịch}} = \\dfrac{\\partial\\vec{D}}{\\partial t} = \\varepsilon_0\\dfrac{\\partial\\vec{E}}{\\partial t} + \\dfrac{\\partial\\vec{P}_e}{\\partial t}$",
      "$\\vec{J}_{\\text{dịch}} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$",
      "$\\vec{J}_{\\text{dịch}} = \\varepsilon_0\\dfrac{\\partial\\vec{B}}{\\partial t}$"
    ],
    answer: 1,
    formula: "\\vec{J}_{\\text{dịch}} = \\frac{\\partial\\vec{D}}{\\partial t} = \\varepsilon_0\\frac{\\partial\\vec{E}}{\\partial t} + \\frac{\\partial\\vec{P}_e}{\\partial t}",
    explanation: "Theo trang 88 & 90 PDF, mật độ dòng điện dịch bằng đạo hàm riêng theo thời gian của vectơ cảm ứng điện $\\vec{D}$. Trong chân không ($\\vec{P}_e = \\vec{0}$) thì $\\vec{J}_{\\text{dịch}} = \\varepsilon_0\\dfrac{\\partial\\vec{E}}{\\partial t}$; còn trong môi trường có thêm số hạng phân cực $\\dfrac{\\partial\\vec{P}_e}{\\partial t}$."
  },
  {
    id: 114,
    chapterId: 7,
    source: "theory",
    question: "So sánh **dòng điện dịch** (trong chân không) và **dòng điện dẫn**, điểm **GIỐNG NHAU** là:",
    options: [
      "Đều là dòng chuyển dời có hướng của các hạt mang điện.",
      "Đều gây ra tỏa nhiệt Joule–Lenz.",
      "Đều sinh ra từ trường $\\vec{B}$.",
      "Đều tuân theo định luật Ohm $\\vec{j} = \\sigma\\vec{E}$."
    ],
    answer: 2,
    formula: "\\oint\\limits_{(C)} \\vec{H}\\cdot d\\vec{l} = \\int\\limits_{(S)} \\left(\\vec{J}_{\\text{dẫn}} + \\frac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot d\\vec{S}",
    explanation: "Dòng điện dịch trong chân không không phải dòng hạt mang điện và **không tỏa nhiệt Joule–Lenz**, nhưng nó hoàn toàn tương đương với dòng điện dẫn ở điểm: **đều gây ra từ trường $\\vec{B}$** (trang 90 PDF)."
  },
  {
    id: 115,
    chapterId: 7,
    source: "theory",
    question: "Phương trình **Maxwell–Ampere** dạng tích phân là:",
    options: [
      "$\\displaystyle\\oint\\limits_{(C)} \\vec{E}\\cdot d\\vec{l} = -\\int\\limits_{(S)} \\frac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S}$",
      "$\\displaystyle\\oint\\limits_{(C)} \\vec{H}\\cdot d\\vec{l} = \\int\\limits_{(S)} \\left(\\vec{J} + \\frac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot d\\vec{S}$",
      "$\\displaystyle\\oint\\limits_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum_i q_i$",
      "$\\displaystyle\\oint\\limits_{(S)} \\vec{B}\\cdot d\\vec{S} = 0$"
    ],
    answer: 1,
    formula: "\\oint\\limits_{(C)} \\vec{H}\\cdot d\\vec{l} = I_{\\text{dẫn}} + I_{\\text{dịch}} = \\int\\limits_{(S)} \\left(\\vec{J} + \\frac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot d\\vec{S}",
    explanation: "Lưu số của vectơ cường độ từ trường $\\vec{H}$ dọc đường cong kín $(C)$ bằng tổng dòng điện toàn phần (dòng dẫn + dòng dịch) xuyên qua mặt $(S)$ giới hạn bởi $(C)$."
  },
  {
    id: 116,
    chapterId: 7,
    source: "theory",
    question: "Cặp phương trình dạng **vi phân** của định lý O–G đối với điện trường và từ trường trong hệ Maxwell là:",
    options: [
      "$\\mathrm{div}\\,\\vec{D} = \\rho$ và $\\mathrm{div}\\,\\vec{B} = 0$",
      "$\\mathrm{rot}\\,\\vec{D} = \\rho$ và $\\mathrm{rot}\\,\\vec{B} = 0$",
      "$\\mathrm{div}\\,\\vec{E} = 0$ và $\\mathrm{div}\\,\\vec{H} = \\rho$",
      "$\\mathrm{div}\\,\\vec{D} = 0$ và $\\mathrm{div}\\,\\vec{B} = \\rho$"
    ],
    answer: 0,
    formula: "\\mathrm{div}\\,\\vec{D} = \\rho \\qquad ; \\qquad \\mathrm{div}\\,\\vec{B} = 0",
    explanation: "Từ dạng tích phân $\\oint \\vec{D}\\cdot d\\vec{S} = \\int \\rho\\,dV$ và $\\oint \\vec{B}\\cdot d\\vec{S} = 0$, áp dụng định lý O–G ta thu được $\\mathrm{div}\\,\\vec{D} = \\rho$ và $\\mathrm{div}\\,\\vec{B} = 0$ (trang 91–92 PDF)."
  },
  {
    id: 117,
    chapterId: 7,
    source: "theory",
    question: "Phương trình **Maxwell–Faraday** dạng vi phân là:",
    options: [
      "$\\mathrm{rot}\\,\\vec{E} = \\dfrac{\\partial\\vec{B}}{\\partial t}$",
      "$\\mathrm{rot}\\,\\vec{E} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$",
      "$\\mathrm{rot}\\,\\vec{H} = \\vec{J} + \\dfrac{\\partial\\vec{D}}{\\partial t}$",
      "$\\mathrm{div}\\,\\vec{E} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$"
    ],
    answer: 1,
    formula: "\\mathrm{rot}\\,\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}",
    explanation: "Theo trang 90–91 PDF, phương trình Maxwell–Faraday dạng vi phân mang dấu trừ (định luật Lenz): $\\mathrm{rot}\\,\\vec{E} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$."
  },
  {
    id: 118,
    chapterId: 7,
    source: "theory",
    question: "Biểu thức mật độ năng lượng của **trường điện từ** trong môi trường đẳng hướng là:",
    options: [
      "$w = \\varepsilon_0\\varepsilon E^2 + \\mu_0\\mu H^2$",
      "$w = \\dfrac{1}{2}(\\varepsilon_0\\varepsilon E^2 + \\mu_0\\mu H^2) = \\dfrac{1}{2}(ED + BH)$",
      "$w = \\dfrac{1}{2}(EB + HD)$",
      "$w = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2 - \\dfrac{1}{2}\\mu_0\\mu H^2$"
    ],
    answer: 1,
    formula: "w = w_e + w_m = \\frac{1}{2}(\\varepsilon_0\\varepsilon E^2 + \\mu_0\\mu H^2) = \\frac{1}{2}(ED + BH)",
    explanation: "Mật độ năng lượng trường điện từ bằng **tổng** mật độ năng lượng điện trường $w_e = \\frac{1}{2}ED$ và mật độ năng lượng từ trường $w_m = \\frac{1}{2}BH$ (trang 92 PDF)."
  },
  {
    id: 119,
    chapterId: 7,
    source: "theory",
    question: "(Theo Bài tập 23, trang 93 PDF) Một tụ điện phẳng có hằng số điện môi $\\varepsilon = 5$, mắc vào điện áp $u = 200\\cos(100\\pi t)\\,\\text{V}$. Giá trị cực đại của mật độ dòng điện dịch là $0{,}56\\cdot 10^{-3}\\,\\text{A/m}^2$. Khoảng cách $d$ giữa hai bản tụ xấp xỉ bằng: ($\\varepsilon_0 = 8{,}86\\cdot 10^{-12}\\,\\text{C}^2/\\text{N}\\cdot\\text{m}^2$)",
    options: [
      "$5\\,\\text{mm}$",
      "$2{,}5\\,\\text{mm}$",
      "$10\\,\\text{mm}$",
      "$0{,}5\\,\\text{mm}$"
    ],
    answer: 0,
    formula: "|J_d|_{\\max} = \\frac{\\varepsilon_0\\varepsilon U_0\\omega}{d} \\implies d = \\frac{\\varepsilon_0\\varepsilon U_0\\omega}{|J_d|_{\\max}}",
    explanation: "Ta có $E = \\dfrac{u}{d} = \\dfrac{U_0}{d}\\cos\\omega t \\Rightarrow |J_d| = \\varepsilon_0\\varepsilon\\left|\\dfrac{\\partial E}{\\partial t}\\right| = \\dfrac{\\varepsilon_0\\varepsilon U_0\\omega}{d}|\\sin\\omega t|$. Thay số: $d = \\dfrac{8{,}86\\cdot 10^{-12}\\cdot 5\\cdot 200\\cdot 100\\pi}{0{,}56\\cdot 10^{-3}} \\approx 5\\cdot 10^{-3}\\,\\text{m} = 5\\,\\text{mm}$."
  },
  {
    id: 120,
    chapterId: 7,
    source: "theory",
    question: "(Theo Bài tập 24, trang 93 PDF) Điện trường biến thiên $E = E_0\\cos\\omega t$ trong kim loại có $\\varepsilon = 2$, điện dẫn suất $\\sigma = 5{,}8\\cdot 10^7\\,\\Omega^{-1}\\text{m}^{-1}$. Tỉ số $N = \\dfrac{|J_d|_{\\max}}{|J_{\\text{dẫn}}|_{\\max}}$ được xác định bởi biểu thức:",
    options: [
      "$N = \\dfrac{\\sigma}{\\varepsilon_0\\varepsilon\\omega}$",
      "$N = \\dfrac{\\varepsilon_0\\varepsilon\\omega}{\\sigma}$",
      "$N = \\dfrac{\\varepsilon_0\\varepsilon}{\\sigma\\omega}$",
      "$N = \\varepsilon_0\\varepsilon\\sigma\\omega$"
    ],
    answer: 1,
    formula: "|J_d|_{\\max} = \\varepsilon_0\\varepsilon\\omega E_0,\\; |J_{\\text{dẫn}}|_{\\max} = \\sigma E_0 \\implies N = \\frac{\\varepsilon_0\\varepsilon\\omega}{\\sigma} = \\frac{2\\pi\\varepsilon_0\\varepsilon}{\\sigma T}",
    explanation: "Cực đại mật độ dòng điện dịch là $\\varepsilon_0\\varepsilon\\omega E_0$, còn cực đại mật độ dòng điện dẫn là $\\sigma E_0$. Suy ra tỉ số $N = \\dfrac{\\varepsilon_0\\varepsilon\\omega}{\\sigma}$. Từ đó với $N = 3{,}06\\cdot 10^{-12}$ tính được chu kì $T = \\dfrac{2\\pi\\varepsilon_0\\varepsilon}{\\sigma N} \\approx 2\\pi\\cdot 10^{-7}\\,\\text{s}$."
  },

  // ===================== CHƯƠNG 8, 9: DAO ĐỘNG & SÓNG ĐIỆN TỪ (121–130, TỔNG HỢP TỪ PDF TR.94–101) =====================
  {
    id: 121,
    chapterId: 8,
    source: "theory",
    question: "Trong mạch dao động điện từ điều hòa $LC$ lý tưởng ($R = 0$), tần số góc riêng $\\omega_0$ và chu kì $T$ của dao động là:",
    options: [
      "$\\omega_0 = \\sqrt{LC},\\; T = \\dfrac{2\\pi}{\\sqrt{LC}}$",
      "$\\omega_0 = \\dfrac{1}{\\sqrt{LC}},\\; T = 2\\pi\\sqrt{LC}$",
      "$\\omega_0 = \\dfrac{1}{LC},\\; T = 2\\pi LC$",
      "$\\omega_0 = \\dfrac{2\\pi}{\\sqrt{LC}},\\; T = \\sqrt{LC}$"
    ],
    answer: 1,
    formula: "\\frac{d^2 I}{dt^2} + \\frac{1}{LC} I = 0 \\implies \\omega_0 = \\frac{1}{\\sqrt{LC}},\\quad T = \\frac{2\\pi}{\\omega_0} = 2\\pi\\sqrt{LC}",
    explanation: "Từ bảo toàn năng lượng $\\frac{q^2}{2C} + \\frac{1}{2}LI^2 = \\text{const}$, đạo hàm theo thời gian cho phương trình dao động điều hòa với $\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$ và $T = 2\\pi\\sqrt{LC}$."
  },
  {
    id: 122,
    chapterId: 8,
    source: "theory",
    question: "Điều kiện về điện trở $R$ để trong mạch $RLC$ nối tiếp thực sự có **dao động điện từ tắt dần** là:",
    options: [
      "$R > 2\\sqrt{\\dfrac{L}{C}}$",
      "$R < 2\\sqrt{\\dfrac{L}{C}}$",
      "$R = 2\\sqrt{\\dfrac{L}{C}}$",
      "$R < \\dfrac{1}{2}\\sqrt{\\dfrac{C}{L}}$"
    ],
    answer: 1,
    formula: "\\omega = \\sqrt{\\frac{1}{LC} - \\left(\\frac{R}{2L}\\right)^2} \\in \\mathbb{R}^+ \\iff R < 2\\sqrt{\\frac{L}{C}}",
    explanation: "Mạch chỉ dao động tắt dần khi $\\omega_0 > \\beta \\Leftrightarrow \\dfrac{1}{LC} > \\dfrac{R^2}{4L^2} \\Leftrightarrow R < 2\\sqrt{\\dfrac{L}{C}}$. Nếu $R \\ge 2\\sqrt{\\dfrac{L}{C}}$ thì không còn hiện tượng dao động (xem Bài tập 27, trang 101 PDF)."
  },
  {
    id: 123,
    chapterId: 8,
    source: "theory",
    question: "Trong dao động điện từ tắt dần $I(t) = I_0 e^{-\\beta t}\\cos(\\omega t + \\varphi)$ với $\\beta = \\dfrac{R}{2L}$, năng lượng điện từ của mạch giảm theo quy luật:",
    options: [
      "$W(t) = W_0 e^{-\\beta t}$",
      "$W(t) = W_0 e^{-2\\beta t}$",
      "$W(t) = W_0 e^{-\\beta t/2}$",
      "$W(t) = W_0 (1 - \\beta t)$"
    ],
    answer: 1,
    formula: "W(t) = \\frac{1}{2}L I_{\\max}^2(t) = \\frac{1}{2}L\\left(I_0 e^{-\\beta t}\\right)^2 = \\frac{1}{2}L I_0^2 e^{-2\\beta t}",
    explanation: "Biên độ dòng điện giảm theo hàm mũ $e^{-\\beta t}$, mà năng lượng tỉ lệ với **bình phương biên độ** ($I_{\\max}^2$), do đó năng lượng giảm theo quy luật $e^{-2\\beta t}$ (trang 94 PDF)."
  },
  {
    id: 124,
    chapterId: 8,
    source: "theory",
    question: "Giảm lượng lôga $\\delta$ của dao động điện từ tắt dần được tính bằng công thức:",
    options: [
      "$\\delta = \\ln\\dfrac{A(t)}{A(t + T)} = \\beta T$",
      "$\\delta = \\dfrac{A(t)}{A(t + T)} = e^{-\\beta T}$",
      "$\\delta = \\ln\\dfrac{A(t + T)}{A(t)} = \\beta T$",
      "$\\delta = \\dfrac{\\beta}{T}$"
    ],
    answer: 0,
    formula: "\\delta = \\ln\\frac{A(t)}{A(t+T)} = \\ln\\frac{I_0 e^{-\\beta t}}{I_0 e^{-\\beta(t+T)}} = \\beta T",
    explanation: "Giảm lượng lôga là lôgarit tự nhiên của tỉ số hai biên độ liên tiếp cách nhau một chu kì $T$: $\\delta = \\ln\\dfrac{A(t)}{A(t+T)} = \\beta T$ (trang 97 PDF)."
  },
  {
    id: 125,
    chapterId: 8,
    source: "theory",
    question: "Trong mạch $RLC$ nối tiếp chịu suất điện động cưỡng bức $\\mathcal{E} = \\mathcal{E}_0\\sin\\Omega t$, hiện tượng **cộng hưởng điện** xảy ra khi:",
    options: [
      "$\\Omega = \\sqrt{LC}$",
      "$\\Omega = \\dfrac{1}{\\sqrt{LC}} = \\omega_0$",
      "$\\Omega L + \\dfrac{1}{\\Omega C} = 0$",
      "$R = \\Omega L$"
    ],
    answer: 1,
    formula: "I_0 = \\frac{\\mathcal{E}_0}{\\sqrt{R^2 + \\left(\\Omega L - \\frac{1}{\\Omega C}\\right)^2}} \\implies I_{0\\max} = \\frac{\\mathcal{E}_0}{R} \\text{ khi } \\Omega = \\frac{1}{\\sqrt{LC}}",
    explanation: "Biên độ dòng điện $I_0$ đạt cực đại khi cảm kháng bằng dung kháng: $\\Omega L = \\dfrac{1}{\\Omega C} \\Leftrightarrow \\Omega = \\dfrac{1}{\\sqrt{LC}} = \\omega_0$."
  },
  {
    id: 126,
    chapterId: 8,
    source: "theory",
    question: "Vận tốc truyền sóng điện từ trong môi trường đồng nhất, đẳng hướng có hằng số điện môi $\\varepsilon$ và độ từ thẩm $\\mu$ là:",
    options: [
      "$v = c\\sqrt{\\varepsilon\\mu}$",
      "$v = \\dfrac{c}{\\sqrt{\\varepsilon\\mu}}$",
      "$v = \\dfrac{c}{\\varepsilon\\mu}$",
      "$v = \\sqrt{\\varepsilon_0\\varepsilon\\mu_0\\mu}$"
    ],
    answer: 1,
    formula: "v = \\frac{1}{\\sqrt{\\varepsilon_0\\varepsilon\\mu_0\\mu}} = \\frac{c}{\\sqrt{\\varepsilon\\mu}} = \\frac{c}{n}",
    explanation: "Với $c = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} \\approx 3\\cdot 10^8\\,\\text{m/s}$, vận tốc truyền sóng điện từ trong môi trường giảm đi $n = \\sqrt{\\varepsilon\\mu}$ lần: $v = \\dfrac{c}{\\sqrt{\\varepsilon\\mu}}$ (trang 95 & 98 PDF)."
  },
  {
    id: 127,
    chapterId: 8,
    source: "theory",
    question: "Đối với **sóng điện từ phẳng, đơn sắc**, mối quan hệ giữa ba vectơ $\\vec{E}$, $\\vec{H}$ và $\\vec{v}$ là:",
    options: [
      "$\\vec{E}$ và $\\vec{H}$ ngược pha, cùng phương với $\\vec{v}$.",
      "$\\vec{E}$, $\\vec{H}$ và $\\vec{v}$ đôi một vuông góc, theo thứ tự hợp thành tam diện thuận; $\\vec{E}$ và $\\vec{H}$ dao động cùng pha.",
      "$\\vec{E}$ và $\\vec{H}$ lệch pha nhau $\\dfrac{\\pi}{2}$ và vuông góc với $\\vec{v}$.",
      "$\\vec{E} \\parallel \\vec{H} \\perp \\vec{v}$."
    ],
    answer: 1,
    formula: "\\vec{E} \\perp \\vec{H} \\perp \\vec{v} \\;(\\text{tam diện thuận}) \\quad ; \\quad \\sqrt{\\varepsilon_0\\varepsilon}|\\vec{E}| = \\sqrt{\\mu_0\\mu}|\\vec{H}|",
    explanation: "Sóng điện từ là **sóng ngang**: $(\\vec{E}, \\vec{H}, \\vec{v})$ lập thành **tam diện thuận** đôi một vuông góc; $\\vec{E}$ và $\\vec{H}$ **luôn dao động cùng pha** và tỉ lệ với nhau theo $\\sqrt{\\varepsilon_0\\varepsilon}|\\vec{E}| = \\sqrt{\\mu_0\\mu}|\\vec{H}|$."
  },
  {
    id: 128,
    chapterId: 8,
    source: "theory",
    question: "Mật độ **năng thông sóng điện từ** (vectơ Poynting $\\vec{\\mathcal{P}}$) được xác định bởi biểu thức:",
    options: [
      "$\\vec{\\mathcal{P}} = \\vec{E}\\cdot\\vec{H}$",
      "$\\vec{\\mathcal{P}} = \\vec{E}\\times\\vec{H} = w\\vec{v}$",
      "$\\vec{\\mathcal{P}} = \\vec{H}\\times\\vec{E}$",
      "$\\vec{\\mathcal{P}} = \\dfrac{\\vec{E}}{\\vec{H}}$"
    ],
    answer: 1,
    formula: "\\vec{\\mathcal{P}} = \\vec{E}\\times\\vec{H} = w\\vec{v} \\qquad ; \\qquad \\mathcal{P} = EH = wv",
    explanation: "Theo trang 99 PDF, vectơ mật độ năng thông (vectơ Poynting) hướng cùng chiều vận tốc truyền sóng $\\vec{v}$, vuông góc cả $\\vec{E}$ lẫn $\\vec{H}$ nên $\\vec{\\mathcal{P}} = \\vec{E}\\times\\vec{H}$ với độ lớn $\\mathcal{P} = EH = wv$."
  },
  {
    id: 129,
    chapterId: 8,
    source: "theory",
    question: "Trong sóng điện từ phẳng đơn sắc, phần mật độ năng lượng điện trường $w_e$ và từ trường $w_m$ có quan hệ như thế nào?",
    options: [
      "$w_e = w_m$, do đó $w = \\varepsilon_0\\varepsilon E^2 = \\mu_0\\mu H^2$.",
      "$w_e = 2w_m$.",
      "$w_m = 2w_e$.",
      "Chỉ có năng lượng điện trường, $w_m = 0$."
    ],
    answer: 0,
    formula: "\\sqrt{\\varepsilon_0\\varepsilon}E = \\sqrt{\\mu_0\\mu}H \\implies \\varepsilon_0\\varepsilon E^2 = \\mu_0\\mu H^2 \\implies w_e = w_m = \\frac{1}{2}w",
    explanation: "Vì $\\sqrt{\\varepsilon_0\\varepsilon}|\\vec{E}| = \\sqrt{\\mu_0\\mu}|\\vec{H}|$, bình phương hai vế ta thấy $w_e = \\frac{1}{2}\\varepsilon_0\\varepsilon E^2$ **bằng đúng** $w_m = \\frac{1}{2}\\mu_0\\mu H^2$. Do đó $w = w_e + w_m = \\varepsilon_0\\varepsilon E^2 = \\mu_0\\mu H^2 = \\sqrt{\\varepsilon_0\\varepsilon\\mu_0\\mu}\\,EH$ (trang 99 PDF)."
  },
  {
    id: 130,
    chapterId: 8,
    source: "theory",
    question: "(Theo Bài tập 25, trang 100 PDF) Một mạch dao động $LC$ có $C = 0{,}25\\,\\mu\\text{F}$, $L = 1{,}015\\,\\text{H}$, $R = 0$. Ban đầu tụ được tích điện tới $Q_0 = 2{,}5\\cdot 10^{-6}\\,\\text{C}$. Năng lượng điện từ của mạch là:",
    options: [
      "$6{,}25\\cdot 10^{-6}\\,\\text{J}$",
      "$12{,}5\\cdot 10^{-6}\\,\\text{J}$",
      "$25\\cdot 10^{-6}\\,\\text{J}$",
      "$2{,}5\\cdot 10^{-6}\\,\\text{J}$"
    ],
    answer: 1,
    formula: "W = \\frac{Q_0^2}{2C} = \\frac{(2{,}5\\cdot 10^{-6})^2}{2\\cdot 0{,}25\\cdot 10^{-6}} = 12{,}5\\cdot 10^{-6}\\,\\text{J}",
    explanation: "Vì điện trở $R = 0$ nên năng lượng điện từ bảo toàn và bằng năng lượng điện trường cực đại ban đầu trên tụ: $W = \\dfrac{Q_0^2}{2C} = \\dfrac{6{,}25\\cdot 10^{-12}}{0{,}5\\cdot 10^{-6}} = 12{,}5\\cdot 10^{-6}\\,\\text{J}$."
  }
];

window.QUIZ_QUESTIONS = [].concat(window.QUIZ_QUESTIONS_PART1, window.QUIZ_QUESTIONS_PART2);
