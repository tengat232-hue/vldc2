// Hình vẽ vật lí SVG sắc nét cho câu hỏi & lời giải (tone trắng – xanh biển sáng mắt)
window.PHYSICS_DIAGRAMS = {
  // Câu 45 & 47: Tụ điện phẳng 2 lớp điện môi mắc nối tiếp (mặt phân cách song song 2 bản tụ)
  capacitor_series: `
    <svg viewBox="0 0 380 185" class="physics-svg" role="img" aria-label="Tụ điện phẳng gồm hai lớp điện môi ε1 và ε2 mắc nối tiếp">
      <defs>
        <pattern id="diagHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#0284c7" stroke-opacity="0.10" stroke-width="2"/>
        </pattern>
      </defs>
      <rect x="65" y="22" width="125" height="122" fill="#e0f2fe" rx="2"/>
      <rect x="190" y="22" width="125" height="122" fill="#f0f9ff" rx="2"/>
      <rect x="190" y="22" width="125" height="122" fill="url(#diagHatch)" rx="2"/>
      <!-- Bản tụ trái (+) và phải (-) -->
      <rect x="52" y="16" width="13" height="134" rx="3" fill="#0284c7"/>
      <rect x="315" y="16" width="13" height="134" rx="3" fill="#0369a1"/>
      <!-- Mặt phân cách -->
      <line x1="190" y1="22" x2="190" y2="144" stroke="#0c2340" stroke-width="2" stroke-dasharray="6 5"/>
      <!-- Ký hiệu điện môi -->
      <text x="127" y="88" text-anchor="middle" fill="#0c2340" font-size="20" font-weight="700" font-style="italic">ε<tspan dy="5" font-size="13" font-style="normal">1</tspan></text>
      <text x="252" y="88" text-anchor="middle" fill="#0c2340" font-size="20" font-weight="700" font-style="italic">ε<tspan dy="5" font-size="13" font-style="normal">2</tspan></text>
      <!-- Đường sức E ngang vuông góc mặt phân cách -->
      <line x1="80" y1="45" x2="298" y2="45" stroke="#0ea5e9" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arrowSky)"/>
      <rect x="206" y="29" width="52" height="19" rx="6" fill="#ffffff" fill-opacity="0.92" stroke="#bae6fd" stroke-width="1"/>
      <text x="232" y="42.5" text-anchor="middle" fill="#0284c7" font-size="11.5" font-weight="700">E, D</text>
      <!-- Dấu + - -->
      <text x="36" y="48" text-anchor="middle" fill="#0284c7" font-size="18" font-weight="700">+</text>
      <text x="36" y="90" text-anchor="middle" fill="#0284c7" font-size="18" font-weight="700">+</text>
      <text x="36" y="132" text-anchor="middle" fill="#0284c7" font-size="18" font-weight="700">+</text>
      <text x="344" y="48" text-anchor="middle" fill="#0369a1" font-size="20" font-weight="700">−</text>
      <text x="344" y="90" text-anchor="middle" fill="#0369a1" font-size="20" font-weight="700">−</text>
      <text x="344" y="132" text-anchor="middle" fill="#0369a1" font-size="20" font-weight="700">−</text>
      <!-- Chú thích -->
      <text x="190" y="170" text-anchor="middle" fill="#476582" font-size="12" font-weight="500">Mặt phân cách song song hai bản tụ (D₁ = D₂, nối tiếp)</text>
      <defs>
        <marker id="arrowSky" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"/>
        </marker>
      </defs>
    </svg>
  `,

  // Câu 46: Tụ điện phẳng 2 lớp điện môi mắc song song (mặt phân cách vuông góc 2 bản tụ)
  capacitor_parallel: `
    <svg viewBox="0 0 380 185" class="physics-svg" role="img" aria-label="Tụ điện phẳng gồm hai lớp điện môi ε1 và ε2 mắc song song">
      <defs>
        <pattern id="diagHatch2" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#0284c7" stroke-opacity="0.10" stroke-width="2"/>
        </pattern>
        <marker id="arrowSky2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"/>
        </marker>
      </defs>
      <rect x="65" y="22" width="250" height="61" fill="#e0f2fe" rx="2"/>
      <rect x="65" y="83" width="250" height="61" fill="#f0f9ff" rx="2"/>
      <rect x="65" y="83" width="250" height="61" fill="url(#diagHatch2)" rx="2"/>
      <!-- Bản tụ trái (+) và phải (-) -->
      <rect x="52" y="16" width="13" height="134" rx="3" fill="#0284c7"/>
      <rect x="315" y="16" width="13" height="134" rx="3" fill="#0369a1"/>
      <!-- Mặt phân cách ngang -->
      <line x1="65" y1="83" x2="315" y2="83" stroke="#0c2340" stroke-width="2" stroke-dasharray="6 5"/>
      <!-- Ký hiệu điện môi -->
      <text x="190" y="59" text-anchor="middle" fill="#0c2340" font-size="20" font-weight="700" font-style="italic">ε<tspan dy="5" font-size="13" font-style="normal">1</tspan></text>
      <text x="190" y="121" text-anchor="middle" fill="#0c2340" font-size="20" font-weight="700" font-style="italic">ε<tspan dy="5" font-size="13" font-style="normal">2</tspan></text>
      <!-- Vector E song song mặt phân cách -->
      <line x1="88" y1="36" x2="146" y2="36" stroke="#0ea5e9" stroke-width="1.8" marker-end="url(#arrowSky2)"/>
      <text x="155" y="40" fill="#0284c7" font-size="11.5" font-weight="600">E₁</text>
      <line x1="88" y1="130" x2="146" y2="130" stroke="#0ea5e9" stroke-width="1.8" marker-end="url(#arrowSky2)"/>
      <text x="155" y="134" fill="#0284c7" font-size="11.5" font-weight="600">E₂</text>
      <!-- Dấu + - -->
      <text x="36" y="56" text-anchor="middle" fill="#0284c7" font-size="18" font-weight="700">+</text>
      <text x="36" y="118" text-anchor="middle" fill="#0284c7" font-size="18" font-weight="700">+</text>
      <text x="344" y="56" text-anchor="middle" fill="#0369a1" font-size="20" font-weight="700">−</text>
      <text x="344" y="118" text-anchor="middle" fill="#0369a1" font-size="20" font-weight="700">−</text>
      <!-- Chú thích -->
      <text x="190" y="170" text-anchor="middle" fill="#476582" font-size="12" font-weight="500">Mặt phân cách vuông góc hai bản tụ (E₁ = E₂, song song)</text>
    </svg>
  `,

  // Câu 84: 3 dây dẫn thẳng song song (I1 chấm, I2 chữ thập, I3 chấm)
  three_wires_84: `
    <svg viewBox="0 0 340 215" class="physics-svg" role="img" aria-label="Ba dây dẫn thẳng song song tạo tam giác đều: I1 hướng ra, I2 hướng vào, I3 hướng ra">
      <!-- Cạnh tam giác đều -->
      <polygon points="170,40 90,170 250,170" fill="#f0f9ff" fill-opacity="0.55" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 4"/>
      <!-- I3 (đỉnh trên - hướng ra ⊙) -->
      <circle cx="170" cy="40" r="16" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
      <circle cx="170" cy="40" r="4.5" fill="#0284c7"/>
      <text x="142" y="34" text-anchor="end" fill="#0c2340" font-size="16" font-weight="700" font-style="italic">I<tspan dy="4" font-size="11.5" font-style="normal">3</tspan></text>
      <!-- I1 (đáy trái - hướng ra ⊙) -->
      <circle cx="90" cy="170" r="16" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
      <circle cx="90" cy="170" r="4.5" fill="#0284c7"/>
      <text x="64" y="166" text-anchor="end" fill="#0c2340" font-size="16" font-weight="700" font-style="italic">I<tspan dy="4" font-size="11.5" font-style="normal">1</tspan></text>
      <!-- I2 (đáy phải - hướng vào ⊗) -->
      <circle cx="250" cy="170" r="16" fill="#ffffff" stroke="#0369a1" stroke-width="2.5"/>
      <line x1="241" y1="161" x2="259" y2="179" stroke="#0369a1" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="259" y1="161" x2="241" y2="179" stroke="#0369a1" stroke-width="2.5" stroke-linecap="round"/>
      <text x="276" y="166" text-anchor="start" fill="#0c2340" font-size="16" font-weight="700" font-style="italic">I<tspan dy="4" font-size="11.5" font-style="normal">2</tspan></text>
      <!-- Chú thích ký hiệu -->
      <text x="170" y="203" text-anchor="middle" fill="#476582" font-size="11.5">⊙ : dòng đi ra khỏi trang   ·   ⊗ : dòng đi vào trang</text>
    </svg>
  `,

  // Câu 84 lời giải: kèm vector lực F13 (hút), F23 (đẩy), hợp lực F sang trái
  three_wires_84_sol: `
    <svg viewBox="0 0 360 220" class="physics-svg physics-svg-sm" role="img" aria-label="Phân tích lực tác dụng lên dây I3 trong câu 84">
      <defs>
        <marker id="arrForce" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
        </marker>
        <marker id="arrResult" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
        </marker>
      </defs>
      <polygon points="195,78 115,186 275,186" fill="#f0f9ff" fill-opacity="0.5" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 4"/>
      <!-- Hình bình hành -->
      <line x1="162" y1="122" x2="128" y2="78" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
      <line x1="162" y1="34" x2="128" y2="78" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
      <!-- F13 (hút về I1) -->
      <line x1="195" y1="78" x2="162" y2="122" stroke="#0284c7" stroke-width="2.2" marker-end="url(#arrForce)"/>
      <text x="172" y="133" fill="#0284c7" font-size="11.5" font-weight="700">F₁₃ (hút)</text>
      <!-- F23 (đẩy xa I2) -->
      <line x1="195" y1="78" x2="162" y2="34" stroke="#0284c7" stroke-width="2.2" marker-end="url(#arrForce)"/>
      <text x="170" y="29" fill="#0284c7" font-size="11.5" font-weight="700">F₂₃ (đẩy)</text>
      <!-- Hợp lực F sang trái -->
      <line x1="195" y1="78" x2="126" y2="78" stroke="#059669" stroke-width="3" marker-end="url(#arrResult)"/>
      <text x="118" y="74" text-anchor="end" fill="#059669" font-size="13" font-weight="800">F tổng hợp</text>
      <!-- Dây -->
      <circle cx="195" cy="78" r="12" fill="#fff" stroke="#0284c7" stroke-width="2"/>
      <circle cx="195" cy="78" r="3.5" fill="#0284c7"/>
      <text x="214" y="82" fill="#0c2340" font-size="13" font-weight="700">I₃</text>
      <circle cx="115" cy="186" r="12" fill="#fff" stroke="#0284c7" stroke-width="2"/>
      <circle cx="115" cy="186" r="3.5" fill="#0284c7"/>
      <text x="95" y="191" text-anchor="end" fill="#0c2340" font-size="13" font-weight="700">I₁</text>
      <circle cx="275" cy="186" r="12" fill="#fff" stroke="#0369a1" stroke-width="2"/>
      <line x1="268" y1="179" x2="282" y2="193" stroke="#0369a1" stroke-width="2"/>
      <line x1="282" y1="179" x2="268" y2="193" stroke="#0369a1" stroke-width="2"/>
      <text x="295" y="191" fill="#0c2340" font-size="13" font-weight="700">I₂</text>
    </svg>
  `,

  // Câu 85: 3 dây dẫn thẳng song song (cả 3 hướng vào ⊗)
  three_wires_85: `
    <svg viewBox="0 0 340 215" class="physics-svg" role="img" aria-label="Ba dây dẫn thẳng song song tạo tam giác đều: I1, I2, I3 đều hướng vào trang">
      <polygon points="170,40 90,170 250,170" fill="#f0f9ff" fill-opacity="0.55" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 4"/>
      <!-- I3 (⊗) -->
      <circle cx="170" cy="40" r="16" fill="#ffffff" stroke="#0369a1" stroke-width="2.5"/>
      <line x1="161" y1="31" x2="179" y2="49" stroke="#0369a1" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="179" y1="31" x2="161" y2="49" stroke="#0369a1" stroke-width="2.5" stroke-linecap="round"/>
      <text x="142" y="34" text-anchor="end" fill="#0c2340" font-size="16" font-weight="700" font-style="italic">I<tspan dy="4" font-size="11.5" font-style="normal">3</tspan></text>
      <!-- I1 (⊗) -->
      <circle cx="90" cy="170" r="16" fill="#ffffff" stroke="#0369a1" stroke-width="2.5"/>
      <line x1="81" y1="161" x2="99" y2="179" stroke="#0369a1" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="99" y1="161" x2="81" y2="179" stroke="#0369a1" stroke-width="2.5" stroke-linecap="round"/>
      <text x="64" y="166" text-anchor="end" fill="#0c2340" font-size="16" font-weight="700" font-style="italic">I<tspan dy="4" font-size="11.5" font-style="normal">1</tspan></text>
      <!-- I2 (⊗) -->
      <circle cx="250" cy="170" r="16" fill="#ffffff" stroke="#0369a1" stroke-width="2.5"/>
      <line x1="241" y1="161" x2="259" y2="179" stroke="#0369a1" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="259" y1="161" x2="241" y2="179" stroke="#0369a1" stroke-width="2.5" stroke-linecap="round"/>
      <text x="276" y="166" text-anchor="start" fill="#0c2340" font-size="16" font-weight="700" font-style="italic">I<tspan dy="4" font-size="11.5" font-style="normal">2</tspan></text>
      <text x="170" y="203" text-anchor="middle" fill="#476582" font-size="11.5">Cả 3 dòng điện cùng đi vào mặt phẳng hình vẽ (⊗)</text>
    </svg>
  `,

  // Câu 85 lời giải: kèm vector lực F13, F23 hút, hợp lực xuống dưới
  three_wires_85_sol: `
    <svg viewBox="0 0 340 215" class="physics-svg physics-svg-sm" role="img" aria-label="Phân tích lực hút tác dụng lên dây I3 trong câu 85">
      <defs>
        <marker id="arrForce85" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
        </marker>
        <marker id="arrRes85" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
        </marker>
      </defs>
      <polygon points="170,38 90,175 250,175" fill="#f0f9ff" fill-opacity="0.5" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 4"/>
      <line x1="138" y1="93" x2="170" y2="148" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
      <line x1="202" y1="93" x2="170" y2="148" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
      <line x1="170" y1="38" x2="138" y2="93" stroke="#0284c7" stroke-width="2.2" marker-end="url(#arrForce85)"/>
      <line x1="170" y1="38" x2="202" y2="93" stroke="#0284c7" stroke-width="2.2" marker-end="url(#arrForce85)"/>
      <line x1="170" y1="38" x2="170" y2="144" stroke="#059669" stroke-width="3" marker-end="url(#arrRes85)"/>
      <text x="128" y="92" text-anchor="end" fill="#0284c7" font-size="11" font-weight="700">F₁₃</text>
      <text x="212" y="92" text-anchor="start" fill="#0284c7" font-size="11" font-weight="700">F₂₃</text>
      <text x="180" y="154" fill="#059669" font-size="12" font-weight="800">F (xuống)</text>
      <circle cx="170" cy="38" r="12" fill="#fff" stroke="#0369a1" stroke-width="2"/>
      <line x1="163" y1="31" x2="177" y2="45" stroke="#0369a1" stroke-width="2"/>
      <line x1="177" y1="31" x2="163" y2="45" stroke="#0369a1" stroke-width="2"/>
      <circle cx="90" cy="175" r="12" fill="#fff" stroke="#0369a1" stroke-width="2"/>
      <line x1="83" y1="168" x2="97" y2="182" stroke="#0369a1" stroke-width="2"/>
      <line x1="97" y1="168" x2="83" y2="182" stroke="#0369a1" stroke-width="2"/>
      <circle cx="250" cy="175" r="12" fill="#fff" stroke="#0369a1" stroke-width="2"/>
      <line x1="243" y1="168" x2="257" y2="182" stroke="#0369a1" stroke-width="2"/>
      <line x1="257" y1="168" x2="243" y2="182" stroke="#0369a1" stroke-width="2"/>
    </svg>
  `,

  // Minh họa Câu 20: 2 mặt phẳng vô hạn +σ và -σ cách nhau 2a
  two_planes_20: `
    <svg viewBox="0 0 360 130" class="physics-svg physics-svg-sm" role="img" aria-label="Hai mặt phẳng song song tích điện +σ và -σ cách nhau 2a">
      <defs>
        <marker id="arrE20" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9"/>
        </marker>
      </defs>
      <rect x="64" y="18" width="10" height="78" fill="#0284c7" rx="2"/>
      <rect x="286" y="18" width="10" height="78" fill="#0369a1" rx="2"/>
      <text x="69" y="13" text-anchor="middle" fill="#0284c7" font-size="12" font-weight="700">+σ (V = 0)</text>
      <text x="291" y="13" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="700">−σ</text>
      <line x1="82" y1="36" x2="276" y2="36" stroke="#0ea5e9" stroke-width="1.7" marker-end="url(#arrE20)"/>
      <line x1="82" y1="57" x2="276" y2="57" stroke="#0ea5e9" stroke-width="1.7" marker-end="url(#arrE20)"/>
      <line x1="82" y1="78" x2="276" y2="78" stroke="#0ea5e9" stroke-width="1.7" marker-end="url(#arrE20)"/>
      <circle cx="180" cy="57" r="5" fill="#059669" stroke="#fff" stroke-width="1.5"/>
      <text x="180" y="48" text-anchor="middle" fill="#059669" font-size="12" font-weight="700">M</text>
      <line x1="74" y1="108" x2="180" y2="108" stroke="#476582" stroke-width="1.2"/>
      <line x1="180" y1="108" x2="286" y2="108" stroke="#476582" stroke-width="1.2"/>
      <text x="127" y="122" text-anchor="middle" fill="#476582" font-size="11.5">a</text>
      <text x="233" y="122" text-anchor="middle" fill="#476582" font-size="11.5">a</text>
      <text x="180" y="122" text-anchor="middle" fill="#0284c7" font-size="11" font-weight="600">E = σ/ε₀</text>
    </svg>
  `
};
