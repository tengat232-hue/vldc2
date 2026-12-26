// Sổ tay công thức tổng hợp từ "Bộ Kĩ Năng A+ Vật lí Đại cương 2 - CLB HTHT Bách Khoa"
window.FORMULAS_DATA = [
  {
    chapterId: 1,
    title: "Chương 1 — Điện trường tĩnh",
    shortTitle: "Điện trường tĩnh",
    icon: "bolt",
    sourcePages: "Trang 4–5",
    items: [
      {
        name: "Định luật Coulomb",
        tex: "\\vec{F} = \\frac{1}{4\\pi\\varepsilon\\varepsilon_0}\\frac{q_1 q_2}{r^2}\\,\\frac{\\vec{r}}{r} = k\\frac{q_1 q_2}{\\varepsilon r^2}\\,\\vec{e}_r",
        note: "Với $k = \\frac{1}{4\\pi\\varepsilon_0} \\approx 9\\cdot 10^9\\,\\text{N}\\cdot\\text{m}^2/\\text{C}^2$ và $\\varepsilon_0 \\approx 8{,}86\\cdot 10^{-12}\\,\\text{C}^2/(\\text{N}\\cdot\\text{m}^2)$."
      },
      {
        name: "Vectơ cường độ điện trường của điện tích điểm",
        tex: "\\vec{E} = \\frac{\\vec{F}}{q_0} = \\frac{q}{4\\pi\\varepsilon\\varepsilon_0 r^2}\\,\\frac{\\vec{r}}{r}",
        note: "Hướng ra xa $q$ nếu $q > 0$, hướng lại gần $q$ nếu $q < 0$. Không phụ thuộc điện tích thử $q_0$."
      },
      {
        name: "Nguyên lý chồng chất & phân bố liên tục",
        tex: "\\vec{E} = \\sum_{i=1}^{n} \\vec{E}_i \\qquad ; \\qquad \\vec{E} = \\int_{\\text{vật}} d\\vec{E} = \\int_{\\text{vật}} \\frac{dq}{4\\pi\\varepsilon\\varepsilon_0 r^2}\\,\\frac{\\vec{r}}{r}",
        note: "Áp dụng cho hệ điện tích điểm rời rạc hoặc vật mang điện liên tục."
      },
      {
        name: "Dây dẫn thẳng dài vô hạn tích điện đều",
        tex: "E = \\frac{|\\lambda|}{2\\pi\\varepsilon_0\\varepsilon r} = \\frac{2k|\\lambda|}{\\varepsilon r}",
        note: "$\\lambda = dq/dl$ là mật độ điện dài (C/m), $r$ là khoảng cách từ điểm xét đến dây."
      },
      {
        name: "Vành tròn & Đĩa tròn tích điện đều (trên trục)",
        tex: "E_{\\text{vành}} = \\frac{|Q|h}{4\\pi\\varepsilon_0\\varepsilon(R^2 + h^2)^{3/2}} \\qquad ; \\qquad E_{\\text{đĩa}} = \\frac{|\\sigma|}{2\\varepsilon_0\\varepsilon}\\left(1 - \\frac{h}{\\sqrt{R^2 + h^2}}\\right)",
        note: "Tại tâm vành ($h = 0$): $E = 0$. Gần tâm đĩa ($h \\ll R$): $E \\approx \\frac{|\\sigma|}{2\\varepsilon_0\\varepsilon}$."
      },
      {
        name: "Mặt phẳng vô hạn tích điện đều",
        tex: "E = \\frac{|\\sigma|}{2\\varepsilon_0\\varepsilon}",
        note: "Điện trường đều, không phụ thuộc khoảng cách tới mặt phẳng. Giữa hai mặt phẳng $\\pm\\sigma$: $E = \\frac{|\\sigma|}{\\varepsilon_0\\varepsilon}$."
      },
      {
        name: "Định lý Ostrogradski – Gauss (điện trường)",
        tex: "\\Phi_e = \\oint\\limits_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum_i q_{i\\text{ trong }(S)} \\qquad ; \\qquad \\Phi_E = \\int\\limits_{(S)} \\vec{E}\\cdot d\\vec{S}",
        note: "Với $\\vec{D} = \\varepsilon_0\\varepsilon\\vec{E}$. Điện thông $\\Phi_E$ qua mặt phẳng có đơn vị $\\text{V}\\cdot\\text{m}$."
      },
      {
        name: "Điện thế & Công của lực tĩnh điện",
        tex: "V_M = \\int\\limits_M^{\\infty} \\vec{E}\\cdot d\\vec{s} = \\int \\frac{dq}{4\\pi\\varepsilon_0\\varepsilon r} \\qquad ; \\qquad A_{MN} = \\int\\limits_M^N q_0\\vec{E}\\cdot d\\vec{s} = q_0(V_M - V_N)",
        note: "Trường tĩnh điện là trường thế: $\\displaystyle \\oint\\limits_{(C)} \\vec{E}\\cdot d\\vec{s} = 0$."
      },
      {
        name: "Liên hệ giữa $\\vec{E}$ và điện thế $V$",
        tex: "E_s = -\\frac{dV}{ds} \\qquad \\text{hay} \\qquad dV = -\\vec{E}\\cdot d\\vec{s}",
        note: "Vectơ $\\vec{E}$ luôn vuông góc mặt đẳng thế và hướng theo chiều điện thế giảm."
      }
    ]
  },
  {
    chapterId: 2,
    title: "Chương 2 — Vật dẫn",
    shortTitle: "Vật dẫn",
    icon: "layers",
    sourcePages: "Trang 26, 32–36",
    items: [
      {
        name: "Điều kiện cân bằng tĩnh điện",
        tex: "\\vec{E}_{\\text{trong}} = \\vec{0} \\qquad ; \\qquad \\vec{E}_t = \\vec{0} \\;(\\vec{E} = \\vec{E}_n) \\qquad ; \\qquad V = \\text{const}",
        note: "Toàn bộ vật dẫn là vật đẳng thế; điện tích chỉ phân bố trên bề mặt ngoài và tập trung ở chỗ mũi nhọn."
      },
      {
        name: "Điện dung của vật dẫn cô lập & tụ điện",
        tex: "C = \\frac{Q}{V} \\;(\\text{vật dẫn cô lập}) \\qquad ; \\qquad C = \\frac{Q}{V_1 - V_2} = \\frac{Q}{U} \\;(\\text{tụ điện})",
        note: "Quả cầu kim loại cô lập bán kính $R$: $C = 4\\pi\\varepsilon_0\\varepsilon R$. $C$ chỉ phụ thuộc hình dạng, kích thước, khoảng cách, điện môi."
      },
      {
        name: "Tụ điện phẳng",
        tex: "U = Ed = \\frac{\\sigma d}{\\varepsilon_0\\varepsilon} \\qquad ; \\qquad C = \\frac{\\varepsilon_0\\varepsilon S}{d}",
        note: "Điện trường trong lòng tụ phẳng là điện trường đều."
      },
      {
        name: "Tụ điện cầu & Tụ điện trụ",
        tex: "C_{\\text{cầu}} = \\frac{4\\pi\\varepsilon_0\\varepsilon R_1 R_2}{R_2 - R_1} \\qquad ; \\qquad C_{\\text{trụ}} = \\frac{2\\pi\\varepsilon_0\\varepsilon l}{\\ln\\left(\\frac{R_2}{R_1}\\right)}",
        note: "Với $R_1 < R_2$. Hiệu điện thế: $U_{\\text{cầu}} = \\frac{Q}{4\\pi\\varepsilon_0\\varepsilon}\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right)$, $U_{\\text{trụ}} = \\frac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon}\\ln\\frac{R_2}{R_1}$."
      },
      {
        name: "Ghép tụ điện",
        tex: "\\text{Nối tiếp: } Q_1 = Q_2,\\; \\frac{1}{C_b} = \\frac{1}{C_1}+\\frac{1}{C_2} \\qquad ; \\qquad \\text{Song song: } U_1 = U_2,\\; C_b = C_1+C_2",
        note: "Nối tiếp thì $U_1/U_2 = C_2/C_1$. Song song thì $Q_1/Q_2 = C_1/C_2$."
      },
      {
        name: "Năng lượng tụ điện & mật độ năng lượng điện trường",
        tex: "W = \\frac{1}{2}QU = \\frac{Q^2}{2C} = \\frac{1}{2}CU^2 \\qquad ; \\qquad w_e = \\frac{1}{2}\\varepsilon_0\\varepsilon E^2 = \\frac{1}{2}DE = \\frac{D^2}{2\\varepsilon_0\\varepsilon}",
        note: "Năng lượng điện trường trong thể tích $V$: $\\displaystyle W = \\int\\limits_V \\frac{1}{2}\\varepsilon_0\\varepsilon E^2\\,dV$."
      }
    ]
  },
  {
    chapterId: 3,
    title: "Chương 3 — Điện môi",
    shortTitle: "Điện môi",
    icon: "cube",
    sourcePages: "Trang 38, 42–43",
    items: [
      {
        name: "Vectơ phân cực điện môi",
        tex: "\\vec{P}_e = \\frac{\\sum_{i=1}^n \\vec{p}_{ei}}{\\Delta V} = \\varepsilon_0 \\chi_e \\vec{E} = \\varepsilon_0(\\varepsilon - 1)\\vec{E}",
        note: "Với $\\varepsilon = 1 + \\chi_e$ là hằng số điện môi ($\\varepsilon \\ge 1$). Đơn vị của $P_e$ là $\\text{C/m}^2$."
      },
      {
        name: "Vectơ điện cảm trong điện môi",
        tex: "\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}_e = \\varepsilon_0\\varepsilon\\vec{E}",
        note: "Đơn vị của $D$ là $\\text{C/m}^2$. Khi có điện môi đẳng hướng: $E = E_0/\\varepsilon$."
      },
      {
        name: "Mật độ điện mặt liên kết",
        tex: "\\sigma'_{lk} = P_n = \\varepsilon_0(\\varepsilon - 1)E_n = \\frac{\\varepsilon - 1}{\\varepsilon}\\sigma",
        note: "Nếu điện môi không đồng chất, điện tích liên kết xuất hiện cả ở bề mặt và bên trong khối điện môi."
      },
      {
        name: "Điều kiện biên giữa 2 điện môi",
        tex: "E_{1t} = E_{2t} \\;(\\text{song song } \\vec{E}) \\qquad ; \\qquad D_{1n} = D_{2n} \\;(\\text{vuông góc } \\vec{E})",
        note: "Lớp nối tiếp ($D_1 = D_2$): $\\varepsilon_1 E_1 = \\varepsilon_2 E_2$ và $\\varepsilon_1 U_1 = \\varepsilon_2 U_2$ (nếu $d_1 = d_2$). Lớp song song ($E_1 = E_2$): $\\varepsilon_2 D_1 = \\varepsilon_1 D_2$."
      },
      {
        name: "Mật độ & năng lượng điện trường",
        tex: "w_e = \\frac{1}{2}\\varepsilon_0\\varepsilon E^2 = \\frac{1}{2}DE \\qquad ; \\qquad W = \\frac{1}{2}\\int\\limits_V \\varepsilon_0\\varepsilon E^2\\,dV",
        note: "Dạng tích phân áp dụng được cho cả điện trường bất kì không đều."
      }
    ]
  },
  {
    chapterId: 4,
    title: "Chương 4 — Từ trường",
    shortTitle: "Từ trường",
    icon: "magnet",
    sourcePages: "Trang 45–46, 56–64",
    items: [
      {
        name: "Định luật Biot–Savart–Laplace",
        tex: "d\\vec{B} = \\frac{\\mu\\mu_0}{4\\pi}\\frac{I\\,d\\vec{l}\\times\\vec{r}}{r^3} \\qquad ; \\qquad dB = \\frac{\\mu\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2} \\qquad ; \\qquad \\vec{B} = \\mu\\mu_0\\vec{H}",
        note: "Với $\\mu_0 = 4\\pi\\cdot 10^{-7}\\,\\text{H/m}$. Tam diện thuận: $(d\\vec{l},\\,\\vec{r},\\,d\\vec{B})$."
      },
      {
        name: "Từ trường của dòng điện thẳng & dây vô hạn",
        tex: "B = \\frac{\\mu_0\\mu I}{4\\pi R}(\\cos\\theta_1 - \\cos\\theta_2) \\qquad ; \\qquad B_{\\infty} = \\frac{\\mu_0\\mu I}{2\\pi R},\\quad H_{\\infty} = \\frac{I}{2\\pi R}",
        note: "Chiều theo quy tắc nắm tay phải. Đồ thị $B(r)$ và $H(r)$ là nhánh hyperbol."
      },
      {
        name: "Từ trường của dòng điện tròn (trục & tâm)",
        tex: "B = \\frac{\\mu_0\\mu I R^2}{2(R^2 + h^2)^{3/2}} \\qquad ; \\qquad \\vec{B}_O = \\frac{\\mu_0\\mu I\\vec{S}}{2\\pi R^3},\\quad B_O = \\frac{\\mu_0\\mu I}{2R}",
        note: "Với vectơ mômen từ $\\vec{P}_m = I\\vec{S}$ ($S = \\pi R^2$)."
      },
      {
        name: "Ống dây thẳng dài (Solenoid) & Hình xuyến (Toroid)",
        tex: "H_{\\text{sol}} = n_0 I = \\frac{NI}{L} \\qquad ; \\qquad H_{\\text{tor}} = \\frac{NI}{2\\pi r}",
        note: "Trong lòng solenoid lý tưởng là từ trường đều. Bên ngoài toroid lý tưởng: $H = 0$."
      },
      {
        name: "Từ thông & Định lý Ostrogradski–Gauss từ trường",
        tex: "\\Phi_m = \\int\\limits_{(S)} \\vec{B}\\cdot d\\vec{S} = \\int\\limits_{(S)} B\\,dS\\cos\\alpha \\qquad ; \\qquad \\oint\\limits_{(S)} \\vec{B}\\cdot d\\vec{S} = 0",
        note: "Đơn vị: Wb ($1\\,\\text{Wb} = 1\\,\\text{T}\\cdot\\text{m}^2$). Đường sức từ là đường cong kín."
      },
      {
        name: "Định lý Ampere về dòng điện toàn phần",
        tex: "\\oint\\limits_{(C)} \\vec{H}\\cdot d\\vec{l} = \\sum_{i=1}^{n} I_i \\qquad ; \\qquad \\text{(chân không: } \\oint\\limits_{(C)} \\vec{B}\\cdot d\\vec{l} = \\mu_0\\sum I_i\\text{)}",
        note: "Dấu dòng điện theo quy tắc bàn tay phải dọc chiều lấy tích phân."
      },
      {
        name: "Lực Ampere & Tương tác 2 dòng song song",
        tex: "d\\vec{F} = I\\,d\\vec{l}\\times\\vec{B} \\qquad ; \\qquad F = \\frac{\\mu_0\\mu I_1 I_2 l}{2\\pi d}",
        note: "Tam diện thuận $(d\\vec{l},\\,\\vec{B},\\,d\\vec{F})$. Hai dòng cùng chiều hút nhau, ngược chiều đẩy nhau."
      },
      {
        name: "Công của lực từ & Mômen lực lên khung dây",
        tex: "A = I\\Delta\\Phi_m = I(\\Phi_{m2} - \\Phi_{m1}) \\qquad ; \\qquad W_m = -\\vec{P}_m\\cdot\\vec{B} \\qquad ; \\qquad M_{\\max} = NISB",
        note: "Khung dây quay theo chiều làm tăng từ thông (giảm góc $\\alpha$)."
      },
      {
        name: "Lực Lorentz & Chuyển động hạt tích điện",
        tex: "\\vec{F}_L = q\\vec{v}\\times\\vec{B} \\qquad ; \\qquad R = \\frac{mv\\sin\\alpha}{|q|B},\\quad T = \\frac{2\\pi m}{|q|B},\\quad h = \\frac{2\\pi mv\\cos\\alpha}{|q|B}",
        note: "Lực Lorentz không sinh công ($\\vec{F}_L \\perp \\vec{v}$). Khi $\\vec{v}\\perp\\vec{B}$: quỹ đạo tròn; xiên góc $\\alpha$: đường đinh ốc."
      },
      {
        name: "Mật độ dòng điện & Định luật Ohm vi phân",
        tex: "\\vec{j} = \\sigma\\vec{E} \\;\\left(\\sigma = \\frac{1}{\\rho}\\right) \\qquad ; \\qquad \\mathcal{E} = \\oint\\limits_{(C)} \\vec{E}^*\\cdot d\\vec{s}",
        note: "Suất điện động tổng quát do trường lạ $\\vec{E}^*$ sinh ra; $\\oint \\vec{E}_{\\text{tĩnh}}\\cdot d\\vec{s} = 0$."
      }
    ]
  },
  {
    chapterId: 5,
    title: "Chương 5 — Cảm ứng điện từ",
    shortTitle: "Cảm ứng điện từ",
    icon: "loop",
    sourcePages: "Trang 70, 76–78",
    items: [
      {
        name: "Định luật Faraday–Lenz",
        tex: "\\mathcal{E}_c = -\\frac{d\\Phi_m}{dt}",
        note: "Dấu trừ biểu diễn định luật Lenz (hệ quả của định luật bảo toàn năng lượng): dòng cảm ứng chống lại nguyên nhân sinh ra nó."
      },
      {
        name: "Suất điện động cảm ứng trong thanh chuyển động",
        tex: "|\\mathcal{E}_c| = B\\,l\\,v\\sin\\alpha",
        note: "Khi thanh dài $l$ chuyển động vuông góc với $\\vec{B}$ và vuông góc với chính nó: $\\mathcal{E} = Blv$."
      },
      {
        name: "Hiện tượng tự cảm & Hệ số tự cảm",
        tex: "\\Phi_m = LI \\qquad ; \\qquad \\mathcal{E}_{tc} = -L\\frac{dI}{dt} \\qquad ; \\qquad L_{\\text{ống dây}} = \\mu_0\\mu\\frac{N^2}{l}S",
        note: "Đơn vị độ tự cảm $L$ là Henry (H). Chỉ phụ thuộc hình dạng, kích thước, số vòng và lõi từ."
      },
      {
        name: "Năng lượng & Mật độ năng lượng từ trường",
        tex: "W_m = \\frac{1}{2}LI^2 \\qquad ; \\qquad w_m = \\frac{1}{2}BH = \\frac{B^2}{2\\mu_0\\mu} = \\frac{1}{2}\\mu_0\\mu H^2",
        note: "Trong thể tích bất kì $V$: $\\displaystyle W_m = \\int\\limits_V \\frac{1}{2}\\vec{B}\\cdot\\vec{H}\\,dV$."
      }
    ]
  },
  {
    chapterId: 6,
    title: "Chương 6 — Vật liệu từ",
    shortTitle: "Vật liệu từ",
    icon: "compass",
    sourcePages: "Trang 81, 83–85",
    items: [
      {
        name: "Vectơ từ độ & Hệ số từ hóa",
        tex: "\\vec{J} = \\frac{\\sum_{\\Delta V} \\vec{P}_{mi}}{\\Delta V} = \\chi_m\\vec{H} \\qquad ; \\qquad \\vec{B} = \\mu_0(\\vec{H} + \\vec{J}) = \\mu_0\\mu\\vec{H}",
        note: "Với $\\mu = 1 + \\chi_m$ là độ từ thẩm tỉ đối của vật liệu."
      },
      {
        name: "Phân loại 3 nhóm vật liệu từ",
        tex: "\\text{Nghịch từ: } \\chi_m < 0,\\; \\mu < 1 \\quad | \\quad \\text{Thuận từ: } \\chi_m > 0,\\; \\mu > 1 \\quad | \\quad \\text{Sắt từ: } \\mu \\gg 1",
        note: "Nghịch từ: $\\vec{B}' \\uparrow\\downarrow \\vec{B}_0$. Thuận từ & Sắt từ: $\\vec{B}' \\uparrow\\uparrow \\vec{B}_0$."
      },
      {
        name: "Mômen từ & Mômen động lượng quỹ đạo nguyên tử",
        tex: "\\vec{P}_m = i\\vec{S},\\; P_m = \\frac{evr}{2} \\qquad ; \\qquad \\vec{l} = \\vec{r}\\times m\\vec{v},\\; l = rmv",
        note: "Hiệu ứng nghịch từ có ở mọi nguyên tử: $\\Delta\\vec{P}_m = -\\frac{e^2 Z \\overline{r^2}}{6m}\\vec{B}_0$."
      },
      {
        name: "Nhiệt độ Curie & Từ trễ (Sắt từ)",
        tex: "T \\ge T_C \\implies \\text{mất tính sắt từ (và từ dư)}",
        note: "Mọi chất sắt từ đều có từ dư và chu trình từ trễ $B(H)$; gồm các miền từ hóa tự nhiên (đô-men từ)."
      }
    ]
  },
  {
    chapterId: 7,
    title: "Chương 7 — Trường điện từ & Maxwell",
    shortTitle: "Trường điện từ",
    icon: "wave",
    sourcePages: "Trang 88–92",
    items: [
      {
        name: "Luận điểm I Maxwell (Phương trình Maxwell–Faraday)",
        tex: "\\oint\\limits_{(C)} \\vec{E}\\cdot d\\vec{l} = -\\int\\limits_{(S)} \\frac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S} \\qquad \\Longleftrightarrow \\qquad \\mathrm{rot}\\,\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}",
        note: "Từ trường biến thiên theo thời gian sinh ra điện trường xoáy (đường sức khép kín)."
      },
      {
        name: "Mật độ dòng điện dịch & Dòng điện dẫn",
        tex: "\\vec{J}_{\\text{dịch}} = \\frac{\\partial\\vec{D}}{\\partial t} = \\varepsilon_0\\frac{\\partial\\vec{E}}{\\partial t} + \\frac{\\partial\\vec{P}_e}{\\partial t} \\qquad ; \\qquad \\vec{j}_{\\text{dẫn}} = \\sigma\\vec{E}",
        note: "Trong chân không, dòng điện dịch không tỏa nhiệt Joule–Lenz nhưng vẫn sinh ra từ trường."
      },
      {
        name: "Luận điểm II Maxwell (Phương trình Maxwell–Ampere)",
        tex: "\\oint\\limits_{(C)} \\vec{H}\\cdot d\\vec{l} = \\int\\limits_{(S)} \\left(\\vec{J} + \\frac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot d\\vec{S} \\qquad \\Longleftrightarrow \\qquad \\mathrm{rot}\\,\\vec{H} = \\vec{J} + \\frac{\\partial\\vec{D}}{\\partial t}",
        note: "Điện trường biến thiên theo thời gian sinh ra từ trường."
      },
      {
        name: "Hai định lý Gauss (Hệ phương trình Maxwell hoàn chỉnh)",
        tex: "\\oint\\limits_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum_i q_i \\;(\\mathrm{div}\\,\\vec{D} = \\rho) \\qquad ; \\qquad \\oint\\limits_{(S)} \\vec{B}\\cdot d\\vec{S} = 0 \\;(\\mathrm{div}\\,\\vec{B} = 0)",
        note: "Cùng 3 phương trình môi trường: $\\vec{D}=\\varepsilon_0\\varepsilon\\vec{E}$, $\\vec{J}=\\sigma\\vec{E}$, $\\vec{B}=\\mu_0\\mu\\vec{H}$."
      },
      {
        name: "Năng lượng trường điện từ",
        tex: "w = w_e + w_m = \\frac{1}{2}(\\varepsilon_0\\varepsilon E^2 + \\mu_0\\mu H^2) = \\frac{1}{2}(ED + BH) \\qquad ; \\qquad W = \\int\\limits_V w\\,dV",
        note: "Mật độ năng lượng tổng bằng tổng mật độ năng lượng điện trường và từ trường."
      }
    ]
  },
  {
    chapterId: 8,
    title: "Chương 8, 9 — Dao động & Sóng điện từ",
    shortTitle: "Dao động & Sóng",
    icon: "pulse",
    sourcePages: "Trang 94–101",
    items: [
      {
        name: "Dao động điện từ điều hòa (mạch LC)",
        tex: "\\frac{d^2 I}{dt^2} + \\omega_0^2 I = 0 \\qquad ; \\qquad \\omega_0 = \\frac{1}{\\sqrt{LC}},\\quad T = 2\\pi\\sqrt{LC},\\quad W = \\frac{Q_0^2}{2C} = \\frac{1}{2}LI_0^2",
        note: "Năng lượng điện từ bảo toàn. Dòng điện $i = dq/dt$ sớm pha $\\pi/2$ so với $q$ và $u$."
      },
      {
        name: "Dao động điện từ tắt dần (mạch RLC nối tiếp)",
        tex: "R < 2\\sqrt{\\frac{L}{C}} \\; ; \\quad \\beta = \\frac{R}{2L},\\quad \\omega = \\sqrt{\\frac{1}{LC} - \\left(\\frac{R}{2L}\\right)^2},\\quad \\delta = \\ln\\frac{A(t)}{A(t+T)} = \\beta T",
        note: "Biên độ $I(t) = I_0 e^{-\\beta t}\\cos(\\omega t + \\varphi)$, năng lượng giảm theo $e^{-2\\beta t}$. Nếu $R \\ge 2\\sqrt{L/C}$: không dao động."
      },
      {
        name: "Dao động cưỡng bức & Cộng hưởng điện",
        tex: "I_0 = \\frac{\\mathcal{E}_0}{\\sqrt{R^2 + \\left(\\Omega L - \\frac{1}{\\Omega C}\\right)^2}} \\qquad ; \\qquad \\text{Cộng hưởng: } \\Omega = \\omega_0 = \\frac{1}{\\sqrt{LC}}",
        note: "Độ lệch pha: $\\cot\\Phi = -\\frac{\\Omega L - 1/(\\Omega C)}{R}$ (với nguồn $\\mathcal{E} = \\mathcal{E}_0\\sin\\Omega t$, $I = I_0\\cos(\\Omega t + \\Phi)$)."
      },
      {
        name: "Phương trình & Vận tốc sóng điện từ",
        tex: "\\Delta\\vec{E} - \\frac{1}{v^2}\\frac{\\partial^2\\vec{E}}{\\partial t^2} = 0 \\qquad ; \\qquad v = \\frac{1}{\\sqrt{\\varepsilon_0\\varepsilon\\mu_0\\mu}} = \\frac{c}{\\sqrt{\\varepsilon\\mu}} = \\frac{c}{n}",
        note: "Trong chân không: $c \\approx 3\\cdot 10^8\\,\\text{m/s}$. Chiết suất tuyệt đối $n = \\sqrt{\\varepsilon\\mu}$."
      },
      {
        name: "Tính chất sóng điện từ phẳng đơn sắc",
        tex: "\\vec{E} \\perp \\vec{H} \\perp \\vec{v} \\;(\\text{tam diện thuận}) \\qquad ; \\qquad \\sqrt{\\varepsilon_0\\varepsilon}|\\vec{E}| = \\sqrt{\\mu_0\\mu}|\\vec{H}|",
        note: "$\\vec{E}$ và $\\vec{H}$ dao động cùng pha; mật độ năng lượng $w_e = w_m \\Rightarrow w = \\varepsilon_0\\varepsilon E^2 = \\mu_0\\mu H^2$."
      },
      {
        name: "Vectơ Poynting (mật độ năng thông) & Áp suất bức xạ",
        tex: "\\vec{\\mathcal{P}} = \\vec{E}\\times\\vec{H} = w\\vec{v},\\quad \\mathcal{P} = EH = wv \\qquad ; \\qquad p = (1 + k)w",
        note: "Với $0 \\le k \\le 1$ là hệ số phản xạ ($k = 0$: hấp thụ hoàn toàn; $k = 1$: phản xạ hoàn toàn)."
      }
    ]
  }
];
