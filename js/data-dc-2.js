/* 네트워크 코넬 노트 데이터 (dc2) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "dc-signal-capacity",
 "s": "dc",
 "area": "데이터 통신",
 "title": "신호와 전송 매체, 채널 용량",
 "kw": [
  "나이퀴스트 공식",
  "섀넌 용량",
  "SNR·dB",
  "보오(baud)",
  "감쇠·왜곡·잡음",
  "광섬유 분산",
  "페이딩",
  "링크 버짓"
 ],
 "cues": [
  [
   "나이퀴스트 공식과 섀넌 공식은 각각 무엇을 말하며 어떻게 함께 쓰는가?",
   "나이퀴스트는 무잡음 채널에서 C = 2B·log₂L(B: 대역폭, L: 신호 레벨 수)로 \"레벨을 늘리면 비트율이 오른다\"는 상한을 준다. 섀넌은 잡음 채널에서 C = B·log₂(1+SNR)로 레벨을 아무리 늘려도 넘을 수 없는 이론적 한계를 준다. 설계에서는 섀넌으로 상한을 구하고, 그보다 낮은 목표 비트율을 정한 뒤 나이퀴스트로 필요한 레벨 수 L을 구한다(예: B=1MHz, SNR=63 → C=6Mbps, 목표 4Mbps → L=4)."
  ],
  [
   "보오(baud)와 bps의 관계는? 16-QAM 1Mbaud는 몇 bps인가?",
   "보오는 초당 심벌(신호 요소) 수, bps는 초당 비트 수다. bps = baud × log₂M(M: 심벌 종류 수). 16-QAM은 심벌당 4비트이므로 1Mbaud면 4Mbps. 필요한 대역폭은 보오에 비례하므로(B ≈ (1+롤오프)×baud) 다치 변조는 같은 대역폭에서 비트율을 높이는 대신 더 높은 SNR을 요구한다."
  ],
  [
   "dB·dBm은 왜 쓰며, 3dB·열잡음 −174dBm/Hz는 무슨 뜻인가?",
   "전력비를 로그로 바꾸면 이득·손실을 곱셈 대신 덧셈으로 계산할 수 있다(dB = 10·log₁₀(P₂/P₁)). dBm은 1mW 기준 절대 전력(0dBm=1mW, 30dBm=1W). 3dB는 전력 2배(또는 ½). 열잡음 전력 N = kTB에서 T=290K일 때 1Hz당 약 −174dBm이므로 20MHz 채널의 잡음 바닥은 −174 + 10·log₁₀(2×10⁷) ≈ −101dBm이다."
  ],
  [
   "전송 장애 세 가지(감쇠·왜곡·잡음)를 구분하고 각각의 대책은?",
   "① 감쇠: 거리에 따라 신호 전력이 줄어듦(dB/km) → 증폭기·리피터, 낮은 손실 매체. ② 왜곡: 주파수 성분마다 전파 속도·감쇠가 달라 파형이 변형(지연 왜곡·분산) → 등화기(equalizer), 분산 보상, OFDM. ③ 잡음: 열잡음·누화(NEXT·FEXT)·임펄스·상호변조 → 차폐·트위스트, 대역 제한 필터, FEC. 디지털 리피터는 재생(regeneration)으로 잡음 누적을 끊는다는 점이 아날로그 증폭기와 다르다."
  ],
  [
   "단일 모드(SMF)와 다중 모드(MMF) 광섬유의 차이와 분산의 종류는?",
   "MMF는 코어가 굵어(50/62.5μm) 여러 모드가 다른 경로로 전파되므로 모드 분산이 커 거리가 짧다(850nm, 데이터센터 랙 간 수백 m). SMF는 코어 약 9μm로 한 모드만 전파해 모드 분산이 없고 1310/1550nm에서 수십~수천 km까지 간다. 분산은 모드 분산(MMF), 색 분산(파장마다 속도 차, 1550nm에서 큼), 편광 모드 분산(PMD, 고속 장거리에서 문제)이 있다."
  ],
  [
   "링크 버짓과 페이드 마진이란? 거리·주파수가 2배가 되면 자유 공간 손실은?",
   "링크 버짓은 수신 전력 = 송신 전력 + 안테나 이득 − 경로 손실 − 케이블·커넥터 손실로 계산해 수신 감도와 비교하는 것이다. 수신 전력과 감도의 차이가 페이드 마진으로, 페이딩·비·노화에 대비한 여유다. 자유 공간 손실은 (거리×주파수)²에 비례하므로 거리나 주파수가 2배가 되면 각각 약 6dB 늘어난다. 광 링크도 섬유 손실(dB/km)·커넥터·융착 손실 합과 송수신기 예산을 같은 방식으로 비교한다."
  ]
 ],
 "notes": "## 1. 신호의 기초\n- 주기 신호는 주파수 f = 1/T, 위상, 진폭으로 기술한다. 푸리에 해석으로 모든 신호는 정현파의 합이며, **대역폭 = 신호가 차지하는 주파수 범위**(f최대 − f최소).\n- 디지털(사각파) 신호는 이론상 무한한 홀수 고조파를 가진다. 유한 대역 채널을 지나면 모서리가 무뎌지므로 \"몇 번째 고조파까지 통과시키면 수신기가 0/1을 구분할 수 있는가\"가 비트율과 대역폭의 관계를 결정한다.\n- 보오(심벌률)와 비트율: bps = baud × log₂M. 대역폭은 보오에 비례하므로 다치 신호(PAM4·QAM)는 대역폭 대신 SNR을 소비한다.\n\n## 2. 채널 용량 공식\n| 구분 | 나이퀴스트 | 섀넌-하틀리 |\n|---|---|---|\n| 가정 | 무잡음, 이상적 저역 통과 채널 | 가우스 백색 잡음(AWGN) 채널 |\n| 식 | C = 2B·log₂L | C = B·log₂(1 + S/N) |\n| 의미 | 레벨 수 L로 비트율 결정 | 어떤 부호·변조로도 넘을 수 없는 상한 |\n| 설계 용도 | 필요한 레벨 수 산출 | 목표 비트율의 실현 가능성 판단 |\n\n- SNR(dB) = 10·log₁₀(S/N). 고SNR 영역에서 SNR을 3dB(2배) 올리면 용량은 대역폭 1Hz당 약 1bps 늘 뿐이지만, 대역폭을 2배로 늘리면 용량이 거의 2배가 된다(잡음도 kTB로 늘어남을 감안). **대역폭과 SNR은 맞바꿀 수 있는 자원**이다.\n- Eb/N0 = SNR × (B/R). 섀넌 한계에서 Eb/N0의 최솟값은 ln2 ≈ −1.59dB이다.\n\n~~~python\nimport math\n\ndef db(ratio):            # 전력비 → dB\n    return 10 * math.log10(ratio)\n\ndef shannon(B, snr_db):   # C = B·log₂(1+SNR)\n    return B * math.log2(1 + 10 ** (snr_db / 10))\n\ndef nyquist(B, L):        # 무잡음 채널 최대 비트율 = 2B·log₂L\n    return 2 * B * math.log2(L)\n\n# ① dB 덧셈: 증폭 +20dB, 케이블 −7dB ×2, 커넥터 −1.5dB\nprint(round(20 - 7 * 2 - 1.5, 1), 'dB')            # → 4.5 dB\nprint(round(10 ** (4.5 / 10), 2), '배')            # → 2.82 배\nprint(round(db(2), 2), db(1000))                   # → 3.01 30.0  (2배≈3dB, 1W=30dBm)\nprint(round(-174 + db(20e6), 1), 'dBm')            # → -101.0 dBm (20MHz 열잡음 바닥)\n\n# ② 전화선 B=3.1kHz, SNR 35dB → 섀넌 한계\nprint(f'{shannon(3100, 35) / 1000:.1f} kbps')       # → 36.0 kbps\n# ③ B=1MHz, SNR=63(18dB) → C=6Mbps, 여유 두고 4Mbps → 필요한 레벨 수\nB = 1e6\nC = B * math.log2(1 + 63)\nL = 2 ** (4e6 / (2 * B))\nprint(C / 1e6, L, nyquist(B, L) / 1e6)              # → 6.0 4.0 4.0\nassert nyquist(B, L) <= C\n# ④ 같은 1Gbps를 내려면: 대역폭 vs SNR 맞바꿈\nfor B in (100e6, 200e6, 500e6):\n    snr = 2 ** (1e9 / B) - 1\n    print(f'B={B/1e6:.0f}MHz → SNR ≥ {db(snr):.1f} dB')\n# → B=100MHz → SNR ≥ 30.1 dB\n# → B=200MHz → SNR ≥ 14.9 dB\n# → B=500MHz → SNR ≥ 4.8 dB\n~~~\n\n## 3. 전송 장애\n- **감쇠**: dB/km로 누적. 유선은 주파수가 높을수록 감쇠가 커서(표피 효과) 고속 링크일수록 거리가 짧다.\n- **왜곡**: 주파수 성분별 위상 속도 차이 → 심벌 간 간섭(ISI). 대책은 등화기, 분산 보상, 심벌을 길게 만드는 OFDM.\n- **잡음**: 열잡음(kTB), 누화(NEXT·FEXT: UTP 쌍 사이), 임펄스 잡음(버스트 오류 유발), 상호변조. 아날로그 증폭기는 잡음도 함께 증폭하지만 디지털 리피터는 0/1을 판정해 **재생**하므로 잡음이 누적되지 않는다.\n\n## 4. 유선·광 매체\n| 매체 | 대역(규격) | 대표 용도·거리 | 특징 |\n|---|---|---|---|\n| UTP Cat5e | 100MHz | 1000BASE-T, 100m | 4쌍 모두 양방향 사용 |\n| Cat6A | 500MHz | 10GBASE-T, 100m | 외부 누화(AXT) 대책 |\n| Cat8 | 2000MHz | 25G/40GBASE-T, 30m | IEEE 802.3bq-2016, 랙 내부용 |\n| 동축·트윈액스 DAC | 수 GHz | 서버-ToR 수 m | 저지연·저전력, 짧은 거리 |\n| MMF(OM3·OM4·OM5) | 850nm(OM5는 SWDM) | 10G-SR 300m(OM3)·400m(OM4) | 모드 분산이 거리 제한 |\n| SMF(OS2) | 1310/1550nm | 500m(DR)~80km 이상 | 색 분산·PMD, DWDM과 결합 |\n\n- 광섬유 손실은 대략 1310nm에서 0.3~0.4dB/km, 1550nm에서 0.2dB/km 수준(제품마다 다름). 1550nm는 손실이 낮고 EDFA 증폭이 가능해 장거리·DWDM에 쓰이지만 색 분산이 커서 보상이나 코히어런트 DSP가 필요하다.\n\n## 5. 무선 전파 특성과 링크 버짓\n- 자유 공간 경로 손실 FSPL(dB) = 20·log₁₀d(km) + 20·log₁₀f(MHz) + 32.44. 실제 환경은 반사·회절·산란으로 경로 손실 지수가 2보다 크다(실내 3~4).\n- 대규모 페이딩(음영, 로그 정규 분포)과 소규모 페이딩(다중 경로 간섭, 반파장 이동만으로 수십 dB 변동). 직접파가 없으면 레일리, 있으면 라이시안 분포. 지연 확산이 심벌보다 길면 ISI → OFDM·등화기, 도플러는 시간 변동.\n\n~~~python\nimport math\n\ndef fspl_db(d_km, f_mhz):   # 자유 공간 경로 손실(Friis)\n    return 20 * math.log10(d_km) + 20 * math.log10(f_mhz) + 32.44\n\n# ① 무선 링크 버짓: 5.5GHz 점대점, 2km\ntx, g_tx, g_rx, cable = 20, 23, 23, 2       # dBm, dBi, dBi, dB(양쪽 합)\nL = fspl_db(2, 5500)\nrx = tx + g_tx + g_rx - cable - L\nsens = -74                                   # 수신 감도(예: 고차 MCS 기준)\nprint(f'FSPL {L:.1f} dB, 수신 {rx:.1f} dBm, 페이드 마진 {rx - sens:.1f} dB')\n# → FSPL 113.3 dB, 수신 -49.3 dBm, 페이드 마진 24.7 dB\nprint(round(fspl_db(4, 5500) - L, 2), round(fspl_db(2, 11000) - L, 2))  # → 6.02 6.02\n\n# ② 광 링크 버짓: 1310nm SMF 20km\nloss = 20 * 0.35 + 2 * 0.5 + 6 * 0.1         # 섬유 + 커넥터 2개 + 융착 6곳\nbudget = -1 - (-14)                          # 송신 −1dBm, 수신 감도 −14dBm\nprint(f'손실 {loss:.1f} dB, 예산 {budget} dB, 여유 {budget - loss:.1f} dB')\n# → 손실 8.6 dB, 예산 13 dB, 여유 4.4 dB\nassert budget - loss >= 3                    # 노화·수리용 마진 3dB 확보\n~~~\n\n~~~python\nimport math, random\nrandom.seed(7)\n# 레일리 페이딩: 직접파 없이 N개 반사파(무작위 위상)가 합쳐질 때 수신 전력 분포\nN, trials = 20, 50_000\np = []\nfor _ in range(trials):\n    i = q = 0.0\n    for _ in range(N):\n        ph = random.uniform(0, 2 * math.pi)\n        i += math.cos(ph); q += math.sin(ph)\n    p.append((i * i + q * q) / N)            # 평균 전력 1로 정규화\nfor th_db in (-10, -20):\n    th = 10 ** (th_db / 10)\n    sim = sum(x < th for x in p) / trials\n    theory = 1 - math.exp(-th)               # 레일리: P(전력 < x) = 1 − e^(−x)\n    print(f'{th_db} dB 이하 깊은 페이드: 시뮬 {sim:.3f}, 이론 {theory:.3f}')\n# → -10 dB 이하 깊은 페이드: 시뮬 0.096, 이론 0.095\n# → -20 dB 이하 깊은 페이드: 시뮬 0.010, 이론 0.010\n~~~\n- 해석: 평균보다 10dB 낮은 깊은 페이드에 약 10%의 시간, 20dB 낮은 페이드에 약 1%가 머문다. 그래서 무선은 페이드 마진만으로 버티지 않고 다이버시티(MIMO·주파수 호핑)와 인터리빙·FEC를 함께 쓴다.\n\n## 6. 실무 연결·최신 동향\n- 고속 이더넷은 레인당 속도를 높이는 방향으로 간다: 25G NRZ → 50G·100G PAM4 → 200G/레인 PAM4. IEEE 802.3dj(200G·400G·800G·1.6T, 200Gb/s 레인)는 2026년 12월 IEEE SA 표준위원회 승인이 보도되었다. 레인 속도가 오를수록 채널 손실 예산이 빠듯해져 DAC 길이가 줄고, 리타이머·AEC·광으로 이동한다.\n- 데이터센터 광 모듈 선택(SR·DR·FR·LR)은 결국 링크 버짓과 분산 한계 문제다. 무선 AP 배치·mmWave 셀 반경도 같은 계산(FSPL + 마진)으로 판단한다.\n- 섀넌 한계는 오늘날 LDPC·폴라 부호와 고차 QAM으로 1dB 안팎까지 접근했다. 남은 용량 증가는 대역폭(6GHz·mmWave·테라헤르츠)과 공간(MIMO·SDM 광섬유)에서 나온다.\n\n> 기술사 포인트: 채널 용량 문제는 \"섀넌으로 상한 → 나이퀴스트로 레벨 수 → dB 링크 버짓으로 마진\"의 3단 계산을 보여 주고, 대역폭·SNR·거리 중 무엇을 맞바꿨는지 견해로 마무리한다.",
 "sum": "채널 용량은 무잡음일 때 나이퀴스트 C=2B·log₂L, 잡음이 있을 때 섀넌 C=B·log₂(1+SNR)이 상한이며, 대역폭과 SNR은 서로 맞바꿀 수 있는 자원이다. 감쇠·왜곡·잡음은 증폭·재생, 등화·분산 보상, 차폐·FEC로 대응하고, 유선(UTP·광)과 무선(경로 손실·페이딩) 모두 dB 단위 링크 버짓으로 마진을 확인해 설계한다.",
 "essay": {
  "q": "전송 채널의 용량에 대하여 가. 나이퀴스트 공식과 섀넌 공식의 의미와 차이 나. 대역폭 1MHz, SNR 63인 채널의 최대 용량과 4Mbps 전송에 필요한 신호 레벨 수 계산 다. 고속 이더넷과 무선 LAN이 섀넌 한계에 접근하기 위해 쓰는 기술",
  "intro": "채널 용량은 대역폭과 SNR로 정해지는 물리적 상한이며, 모든 변조·부호 설계는 이 상한에 얼마나 가까이 가는가의 문제다.",
  "body": [
   "나이퀴스트 C=2B·log₂L(무잡음, 레벨 수)과 섀넌 C=B·log₂(1+SNR)(AWGN, 이론적 상한) 비교표",
   "계산: C=10⁶·log₂64=6Mbps, 4Mbps는 2B·log₂L에서 L=4, 대역폭·SNR 트레이드오프(같은 용량에 필요한 SNR 표)",
   "전송 장애(감쇠·왜곡·잡음)와 dB 링크 버짓·페이드 마진 계산, SMF/MMF·분산",
   "한계 접근 기술: 고차 변조(PAM4·4096-QAM)+LDPC/RS-FEC, OFDM·등화, MIMO·채널 본딩, 적응 변조"
  ],
  "concl": "SNR을 올리는 것은 로그 이득에 그치므로, 실무에서는 대역폭(새 주파수·채널 폭)과 공간(MIMO·병렬 레인)을 늘리는 쪽이 용량 확대의 주된 방향이라고 본다.",
  "kw": [
   "나이퀴스트",
   "섀넌",
   "SNR",
   "대역폭",
   "log₂",
   "보오",
   "dB",
   "링크 버짓",
   "FEC"
  ]
 },
 "rel": [
  "dc-modulation-multiplexing",
  "dc-line-coding",
  "dc-performance"
 ]
},
{
 "id": "dc-line-coding",
 "s": "dc",
 "area": "데이터 통신",
 "title": "라인 코딩과 블록 코딩",
 "kw": [
  "NRZ-I",
  "맨체스터",
  "차분 맨체스터",
  "AMI",
  "B8ZS·HDB3",
  "4B/5B·8B/10B·64B/66B",
  "스크램블링",
  "PAM4"
 ],
 "cues": [
  [
   "라인 코딩이 갖춰야 할 요건과 각각이 필요한 이유는?",
   "① 자기 동기화: 신호 천이로 수신기가 클록을 복원(긴 0·1 연속이면 동기 상실). ② DC 성분 제거: 변압기·커패시터 결합 회선은 DC를 통과시키지 못하고 기준선 흔들림(baseline wander)이 생김. ③ 대역폭 효율: 신호율(보오)이 낮을수록 좋음. ④ 내장 오류 검출: AMI의 극성 위반처럼 규칙 위반으로 오류 감지. ⑤ 잡음 내성과 구현 복잡도."
  ],
  [
   "맨체스터와 차분 맨체스터 코딩의 규칙과 장단점은? (컴시응 132회)",
   "맨체스터는 비트 중앙에서 반드시 천이하고 천이 방향이 데이터를 나타낸다(IEEE 802.3: 0=High→Low, 1=Low→High). 차분 맨체스터는 중앙 천이는 클록용으로 항상 있고, 비트 시작에서 천이가 있으면 0, 없으면 1이다. 둘 다 자기 동기·DC 0이 장점이지만 보오가 비트율의 2배라 대역폭이 2배 필요하다. 차분 맨체스터는 천이 유무로 판정하므로 선로 극성이 뒤바뀌어도 복호된다. 사용 예: 10BASE-T(맨체스터), 토큰 링 802.5(차분 맨체스터)."
  ],
  [
   "AMI의 약점은 무엇이며 B8ZS와 HDB3는 어떻게 해결하는가?",
   "AMI는 1을 +/− 교대로 보내 DC가 없고 극성 위반으로 오류를 검출하지만, 0이 길게 이어지면 천이가 없어 동기를 잃는다. B8ZS(북미 T1)는 0 8개를 000VB0VB(V: 직전 펄스와 같은 극성의 위반, B: 정상 교대 펄스)로 바꾸고, HDB3(유럽·국내 E1)는 0 4개를 직전 치환 이후 펄스 수가 홀수면 000V, 짝수면 B00V로 바꿔 V의 극성이 교대되게 해 DC 균형을 유지한다. 수신 측은 의도된 위반 패턴을 찾아 0으로 되돌린다."
  ],
  [
   "4B/5B·8B/10B·64B/66B 블록 코딩을 비교하라.",
   "4B/5B는 4비트를 0이 연속 3개를 넘지 않는 5비트 코드로 바꿔 NRZ-I/MLT-3와 함께 쓰며 오버헤드 25%(100BASE-TX/FX, 125Mbaud). 8B/10B는 러닝 디스패리티로 DC 균형, 최대 5비트 연속, 콤마(K28.5) 정렬 문자를 제공하며 오버헤드 25%(1000BASE-X, PCIe 1·2, 1.25Gbaud). 64B/66B는 2비트 동기 헤더(01/10)와 스크램블링으로 천이를 확보해 오버헤드 3.125%(10GBASE-R, 10.3125Gbaud). 속도가 높아질수록 오버헤드가 작은 방식으로 이동했다."
  ],
  [
   "스크램블링은 블록 코딩과 무엇이 다르며 자기 동기 스크램블러의 단점은?",
   "블록 코딩은 코드표로 천이를 \"보장\"하지만 비트를 늘린다. 스크램블링은 LFSR 의사 난수와 XOR해 비트 수를 늘리지 않고 긴 0·1 연속을 \"확률적으로\" 깨뜨린다(64B/66B의 1+x³⁹+x⁵⁸). 자기 동기형은 수신기가 초기 상태를 몰라도 58비트 후 자동 동기되는 대신, 선로 비트 1개 오류가 탭 수만큼(3비트) 복제되는 오류 증식이 있어 CRC 설계에서 고려해야 한다."
  ],
  [
   "PAM4의 장점과 대가는? 고속 이더넷에서 왜 FEC가 필수인가?",
   "PAM4는 4레벨로 심벌당 2비트를 보내 같은 비트율에서 보오(대역폭)를 NRZ의 절반으로 줄인다. 대신 아이(eye) 높이가 1/3로 줄어 약 9.5dB(20·log₁₀3)의 SNR 불이익이 생기고, 선형성·반사·누화에 민감하다. 그래서 50G/100G/200G 레인 PAM4 링크는 RS(544,514) 같은 FEC로 원시 BER을 보정하는 것이 전제이며, 그레이 매핑(00·01·11·10)으로 인접 레벨 오판 시 1비트 오류만 나게 한다."
  ]
 ],
 "notes": "## 1. 개념 정리\n- **라인 코딩**: 비트열 → 선로 위 신호 레벨(디지털-디지털 변환). **블록 코딩**: m비트를 n비트(n>m)로 바꿔 동기·오류 검출 능력을 더함. **스크램블링**: 비트 수를 늘리지 않고 패턴을 바꿔 긴 연속을 없앰. 실제 PHY는 블록 코딩 → 스크램블링 → 라인 코딩을 겹쳐 쓴다(예: 100BASE-TX = 4B/5B + 스크램블 + MLT-3).\n- 신호율 S = c × N × 1/r (N: 비트율, r: 신호 요소당 비트 수, c: 경우 계수). 맨체스터는 r = ½이라 보오가 2배, PAM4는 r = 2라 보오가 절반.\n\n## 2. 라인 코딩 비교\n| 방식 | 규칙 | DC | 자기 동기 | 대역폭 | 사용 예 |\n|---|---|---|---|---|---|\n| 단극 NRZ | 1=+V, 0=0V | 있음 | 없음 | N/2 | 단순 회로 |\n| NRZ-L | 레벨로 표현 | 있음 | 긴 연속에 약함 | N/2 | RS-232 |\n| NRZ-I | 1이면 반전 | 있음 | 긴 0에 약함 | N/2 | 4B/5B와 결합(100BASE-FX) |\n| RZ | 반 비트 후 0 복귀 | 데이터 불균형 시 있음 | 있음 | N | 3레벨, 비효율 |\n| 맨체스터 | 중앙 천이 방향=데이터 | 0 | 있음 | N | 10BASE-T |\n| 차분 맨체스터 | 시작 천이 유무=데이터 | 0 | 있음 | N | 802.5 토큰 링 |\n| AMI | 1을 +/− 교대 | 0 | 긴 0에 약함 | N/2 | T1·E1(B8ZS/HDB3 결합) |\n| 의사3진 | 0을 +/− 교대 | 0 | 긴 1에 약함 | N/2 | ISDN 기본 접속 |\n| MLT-3 | 1마다 0→+→0→− 순환 | 거의 0 | 스크램블 필요 | N/4 | 100BASE-TX |\n| PAM4 | 4레벨, 2비트/심벌 | 0 | 스크램블 필요 | N/4 | 50G~200G/레인 이더넷 |\n\n~~~python\n# 비트열 → 반비트 단위 레벨 열 (+=+V, -=−V, 0=0V). 긴 0 연속이 들어간 입력\nbits = [1, 0, 0, 0, 0, 0, 0, 1]\n\ndef nrz_l(b): return [lv for x in b for lv in ('+' if x == 0 else '-',) * 2]  # 0→+V(교재 관례)\ndef nrz_i(b):\n    lv, out = '+', []\n    for x in b:\n        if x: lv = '-' if lv == '+' else '+'   # 1이면 비트 시작에서 반전\n        out += [lv, lv]\n    return out\ndef manchester(b):   # IEEE 802.3: 0=High→Low, 1=Low→High (비트 중앙 천이)\n    return [s for x in b for s in (('-', '+') if x else ('+', '-'))]\ndef diff_manchester(b):  # 중앙 천이는 항상, 비트 시작에 천이가 있으면 0\n    lv, out = '-', []\n    for x in b:\n        if x == 0: lv = '+' if lv == '-' else '-'\n        first = lv; lv = '+' if lv == '-' else '-'\n        out += [first, lv]\n    return out\ndef ami(b):          # 0→0V, 1→+/− 교대(바이폴라)\n    last, out = '-', []\n    for x in b:\n        if x: last = '+' if last == '-' else '-'; out += [last, last]\n        else: out += ['0', '0']\n    return out\n\nval = {'+': 1, '-': -1, '0': 0}\nfor name, f in [('NRZ-L', nrz_l), ('NRZ-I', nrz_i), ('Manch', manchester),\n                ('D-Man', diff_manchester), ('AMI', ami)]:\n    w = f(bits)\n    dc = sum(val[s] for s in w)\n    tr = sum(a != b for a, b in zip(w, w[1:]))\n    print(f'{name:6s}', ''.join(w), f'DC={dc:+d} 천이={tr}')\n# → NRZ-L  --++++++++++++-- DC=+8 천이=2\n# → NRZ-I  --------------++ DC=-12 천이=1\n# → Manch  -++-+-+-+-+-+--+ DC=+0 천이=13\n# → D-Man  -+-+-+-+-+-+-++- DC=+0 천이=14\n# → AMI    ++000000000000-- DC=+0 천이=2\nw = manchester(bits)                  # 복호: 반비트 쌍의 순서만 보면 된다\nassert [1 if (w[i], w[i + 1]) == ('-', '+') else 0 for i in range(0, len(w), 2)] == bits\n~~~\n- 해석: NRZ 계열은 DC가 쌓이고 천이가 1~2번뿐이라 클록을 잃는다. 맨체스터 계열은 비트마다 천이가 있어 동기가 확실하지만 천이 수(대역폭)가 크다. AMI는 DC는 없지만 0 구간에 천이가 없다 → B8ZS·HDB3가 필요한 이유.\n\n## 3. 스크램블링: B8ZS와 HDB3\n~~~python\ndef b8zs(bits):                   # 북미 T1: 0 8개 → 000VB0VB\n    out, last, i = [], -1, 0\n    while i < len(bits):\n        if bits[i:i + 8] == [0] * 8:\n            p = last              # V는 직전 펄스와 같은 극성(의도적 위반)\n            out += [0, 0, 0, p, -p, 0, -p, p]; i += 8\n        else:\n            if bits[i]: last = -last; out.append(last)\n            else: out.append(0)\n            i += 1\n    return out\n\ndef hdb3(bits):                   # 유럽·국내 E1: 0 4개 → 000V 또는 B00V\n    out, last, ones, i = [], -1, 0, 0\n    while i < len(bits):\n        if bits[i:i + 4] == [0] * 4:\n            if ones % 2:          # 직전 치환 이후 펄스 수 홀수 → 000V\n                out += [0, 0, 0, last]\n            else:                 # 짝수 → B00V (V 극성이 교대되어 DC 균형)\n                last = -last; out += [last, 0, 0, last]\n            ones = 0; i += 4\n        else:\n            if bits[i]: last = -last; out.append(last); ones += 1\n            else: out.append(0)\n            i += 1\n    return out\n\ndef hdb3_decode(sig):\n    out, last = [], 0\n    for x in sig:\n        if x and x == last:       # 극성 위반(V) → V와 앞 3칸을 0으로\n            out[-3:] = [0, 0, 0]; out.append(0)\n        else:\n            out.append(1 if x else 0)\n        if x: last = x\n    return out\n\ns = lambda v: ''.join({1: '+', -1: '-', 0: '0'}[x] for x in v)\nbits = [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]\nprint('B8ZS', s(b8zs(bits)))      # → B8ZS +-000-+0+-+0000-\nprint('HDB3', s(hdb3(bits)))      # → HDB3 +-+00+-00-+000+-\nassert hdb3_decode(hdb3(bits)) == bits\n~~~\n\n## 4. 블록 코딩과 자기 동기 스크램블러\n| 방식 | 오버헤드 | 핵심 장치 | 사용 예 |\n|---|---|---|---|\n| 4B/5B | 25% | 0 연속 ≤ 3 코드표, 제어 심벌 J/K/T/R | 100BASE-TX/FX, FDDI |\n| 8B/10B | 25% | 러닝 디스패리티(DC 균형), 콤마 K28.5 | 1000BASE-X, 파이버 채널, PCIe 1·2 |\n| 64B/66B | 3.125% | 동기 헤더 01/10 + 스크램블 | 10G·25G·40G·100GBASE-R |\n| 128b/130b | 1.54% | 동기 헤더 + 스크램블 | PCIe 3.0~5.0 |\n| 256B/257B | 0.39% | 64B/66B 4블록 트랜스코딩 | 100G 이상 RS-FEC 앞단 |\n\n~~~python\nimport re\nfor name, m, n, rate in [('4B/5B', 4, 5, 100e6), ('8B/10B', 8, 10, 1e9), ('64B/66B', 64, 66, 10e9)]:\n    print(f'{name:8s} 오버헤드 {(n - m) / m * 100:5.2f}%  선로 {rate * n / m / 1e9:.4f} Gbaud')\n# → 4B/5B    오버헤드 25.00%  선로 0.1250 Gbaud\n# → 8B/10B   오버헤드 25.00%  선로 1.2500 Gbaud\n# → 64B/66B  오버헤드  3.12%  선로 10.3125 Gbaud\nT = ['11110', '01001', '10100', '10101', '01010', '01011', '01110', '01111',\n     '10010', '10011', '10110', '10111', '11010', '11011', '11100', '11101']  # 4B/5B 데이터 코드\nprint(max(len(r) for a in T for b in T for r in (a + b).split('1')))  # → 3 (어떤 연결에도 0 연속 ≤ 3)\n\nM = (1 << 58) - 1                      # 64B/66B 스크램블러 1 + x³⁹ + x⁵⁸\ndef scramble(bits, st):\n    out = []\n    for b in bits:\n        o = b ^ (st >> 38 & 1) ^ (st >> 57 & 1); out.append(o); st = (st << 1 | o) & M\n    return out\ndef descramble(bits, st):\n    out = []\n    for o in bits:\n        out.append(o ^ (st >> 38 & 1) ^ (st >> 57 & 1)); st = (st << 1 | o) & M\n    return out\nlongest = lambda v: max(len(g.group()) for g in re.finditer(r'0+|1+', ''.join(map(str, v))))\ndata = [0] * 200                       # 최악 입력: 0만 200비트\ntx = scramble(data, 0x2D5A3C1F0E7B964)\nprint(longest(data), '→', longest(tx)) # → 200 → 8\nrx = descramble(tx, 0)                 # 수신기는 초기 상태를 몰라도 된다\nassert rx[58:] == data[58:]            # 58비트 이후 자동 동기(자기 동기형)\n~~~\n\n## 5. 다치 신호와 고속 이더넷 PHY\n- 1000BASE-T는 PAM5(4쌍 × 125Mbaud), 10GBASE-T는 PAM16(DSQ128 + LDPC), 50G 이상 레인은 PAM4가 표준이다. PAM4는 보오를 절반으로 줄이는 대신 아이 높이가 1/3 → 약 9.5dB SNR 불이익 → RS(544,514) FEC 전제.\n- 레인당 200G 시대(IEEE 802.3dj)에도 PAM4를 유지하며 보오를 높이는 방향이고, 장거리 광은 코히어런트(DP-16QAM 등)로 넘어간다.\n\n## 6. 실무 연결\n- 링크가 \"업\"인데 CRC 오류가 늘면 PHY 계층(케이블·광 레벨·FEC 정정 수)을 먼저 본다. 리눅스 ethtool의 FEC 통계(정정·미정정 코드워드)는 PAM4 링크 건강도의 핵심 지표다.\n- 64B/66B 스크램블러의 오류 증식(1비트 → 3비트)은 이더넷 CRC-32가 검출할 수 있는 범위 안에 있도록 설계되었다.\n\n> 기술사 포인트: 맨체스터·차분 맨체스터 문제는 같은 비트열로 두 파형을 나란히 그리고, \"자기 동기·DC 0 ↔ 대역폭 2배\"의 맞바꿈과 802.3/802.5 사용처를 비교표로 정리한다.",
 "sum": "라인 코딩은 동기화·DC 제거·대역폭·오류 검출 요건을 맞바꾸는 설계로, NRZ는 효율적이지만 동기에 약하고 맨체스터 계열은 동기·DC 0 대신 대역폭이 2배다. AMI의 긴 0 문제는 B8ZS(T1)·HDB3(E1) 스크램블링으로, 이더넷은 4B/5B·8B/10B(25%)에서 64B/66B(3.125%)·스크램블러로 오버헤드를 줄였고, 고속 레인은 PAM4+FEC가 표준이다.",
 "essay": {
  "q": "라인 코딩에 대하여 가. 라인 코딩의 요건 나. 맨체스터와 차분 맨체스터 코딩의 동작 원리를 비트열 01001110의 파형으로 비교 다. 고속 이더넷의 블록 코딩·스크램블링·PAM4 적용 동향",
  "intro": "라인 코딩은 비트를 선로 신호로 바꾸는 물리 계층의 첫 단계로, 동기화·DC 성분·대역폭 사이의 맞바꿈을 결정한다.",
  "body": [
   "요건: 자기 동기화, DC 성분 제거(기준선 흔들림), 대역폭 효율(신호율), 내장 오류 검출, 잡음 내성",
   "맨체스터(중앙 천이 방향=데이터, 802.3) vs 차분 맨체스터(시작 천이 유무=데이터, 극성 무관, 802.5) 파형과 비교표",
   "AMI의 긴 0 문제와 B8ZS(000VB0VB)·HDB3(000V/B00V) 치환 규칙",
   "4B/5B·8B/10B(25%) → 64B/66B(3.125%)·자기 동기 스크램블러, PAM4(보오 절반, 9.5dB 불이익)와 RS-FEC"
  ],
  "concl": "속도가 오를수록 대역폭이 가장 비싼 자원이 되어 오버헤드가 작은 블록 코딩과 다치 신호+FEC 조합이 주류가 되었으며, 운영자는 FEC 정정 통계를 링크 품질 지표로 관리해야 한다고 본다.",
  "kw": [
   "자기 동기화",
   "DC 성분",
   "맨체스터",
   "차분 맨체스터",
   "B8ZS",
   "HDB3",
   "64B/66B",
   "스크램블링",
   "PAM4"
  ]
 },
 "rel": [
  "dc-signal-capacity",
  "dc-ethernet",
  "dc-digital-hierarchy"
 ]
},
{
 "id": "dc-modulation-multiplexing",
 "s": "dc",
 "area": "데이터 통신",
 "title": "변조와 다중화",
 "kw": [
  "QAM 성상도",
  "비트/심벌",
  "BER·Eb/N0",
  "적응 변조(AMC)",
  "WDM",
  "CDMA 직교 코드",
  "OFDM·순환 전치",
  "MIMO"
 ],
 "cues": [
  [
   "ASK·FSK·PSK·QAM을 비교하고 잡음에 강한 순서와 이유는?",
   "ASK는 진폭, FSK는 주파수, PSK는 위상, QAM은 진폭+위상을 바꾼다. 같은 Eb/N0에서 BPSK·QPSK가 가장 강하고(점 사이 거리가 최대), FSK는 대역폭을 더 쓰는 대신 비선형 증폭에 강하며, ASK는 진폭 잡음·페이딩에 가장 약하다. QAM은 같은 대역폭에서 비트/심벌이 가장 많지만 차수가 오를수록 점 간 거리가 줄어 높은 SNR이 필요하다. 사용 예: 광 OOK(ASK), 블루투스 GFSK, 위성 QPSK, Wi-Fi·DOCSIS·LTE의 QAM."
  ],
  [
   "M-QAM의 차수를 높이면 무엇을 얻고 무엇을 잃는가?",
   "심벌당 log₂M비트를 보내 같은 대역폭에서 비트율이 오른다(16-QAM 4비트, 4096-QAM 12비트). 같은 평균 전력에서 최소 거리는 √(6/(M−1))에 비례해 줄어들므로 심벌당 2비트를 더할 때마다 약 6dB의 SNR이 더 필요하다. 또한 위상 잡음·증폭기 비선형성·EVM 요구가 엄격해져 고차 QAM은 AP 가까이 같은 좋은 채널에서만 쓴다."
  ],
  [
   "BER과 SNR(Eb/N0)의 관계와 적응 변조(AMC)의 원리는?",
   "BER은 Eb/N0의 함수로, BPSK는 Q(√(2Eb/N0))이며 Eb/N0가 수 dB 오를 때 BER은 몇 자릿수씩 급감한다. SNR = Eb/N0 × (R/B)로 스펙트럼 효율이 높을수록 같은 Eb/N0에 더 높은 SNR이 필요하다. AMC는 수신기가 채널 품질(CQI·SNR)을 보고하면 송신기가 목표 BLER(예: 10%)를 만족하는 가장 높은 변조·부호율(MCS)을 골라 처리량을 최대화하는 방식이다."
  ],
  [
   "동기식 TDM과 통계적 TDM의 차이는?",
   "동기식 TDM은 각 입력에 고정 타임슬롯을 배정해 보낼 데이터가 없어도 슬롯이 비어 낭비되지만 주소가 필요 없고 지연이 일정하다(T1·E1·SDH). 통계적(비동기) TDM은 데이터가 있는 입력에만 슬롯을 동적으로 배정해 링크 용량을 입력 합보다 작게 잡을 수 있지만(통계적 다중화 이득), 슬롯마다 주소가 필요하고 순간 부하가 몰리면 버퍼링·지연 변동이 생긴다. 패킷 교환은 통계적 다중화의 일반화다."
  ],
  [
   "OFDM의 원리와 순환 전치(CP)의 역할, 단점은?",
   "OFDM은 고속 데이터를 다수의 저속 부반송파로 나눠 병렬 전송하며, 부반송파 간격을 심벌 길이의 역수로 잡아 스펙트럼이 겹쳐도 직교하게 한다. 송신은 IFFT, 수신은 FFT로 구현한다. 심벌 앞에 끝부분을 복사한 CP를 붙이면 다중 경로 지연이 CP보다 짧은 한 선형 컨볼루션이 순환 컨볼루션이 되어 ISI가 사라지고, 주파수 선택적 채널이 부반송파별 1탭 등화로 단순해진다. 단점은 CP 오버헤드, 높은 PAPR(증폭기 효율 저하 → LTE 상향은 SC-FDMA), 주파수 오프셋·위상 잡음에 민감하다는 점이다."
  ],
  [
   "다중 접속 FDMA·TDMA·CDMA·OFDMA를 비교하고 각 세대 이동통신과 연결하라.",
   "FDMA는 주파수 대역을 나눠(1G AMPS), TDMA는 시간 슬롯을 나눠(2G GSM), CDMA는 직교·의사잡음 코드로 같은 시간·대역을 공유하고(IS-95, 3G WCDMA) 원근 문제로 정밀한 전력 제어가 필수다. OFDMA는 부반송파 묶음(RB·RU)을 시간-주파수 격자로 사용자에게 배정해 주파수 선택적 스케줄링이 가능하다(4G LTE 하향, 5G NR, Wi-Fi 6). 세대가 갈수록 넓은 대역·다중 경로 환경에서 효율적인 OFDMA로 수렴했다."
  ]
 ],
 "notes": "## 1. 변조의 개념\n- 기저대역 신호를 반송파 A·cos(2πft + φ)의 진폭·주파수·위상에 실어 대역 통과 채널(무선·동축·광)로 보내는 것. 이유: 안테나 크기(파장), 주파수 분할 공유, 채널 특성에 맞춘 스펙트럼 배치.\n- 심벌률 S와 비트율 N: N = S × log₂M. 필요한 대역폭 B ≈ (1 + d) × S (d: 롤오프 계수 0~1).\n\n| 방식 | 바꾸는 요소 | 비트/심벌 | 잡음·페이딩 내성 | 대표 사용 |\n|---|---|---|---|---|\n| ASK(OOK) | 진폭 | 1 | 약함 | 광 단거리, RFID |\n| FSK(GFSK) | 주파수 | 1~2 | 비선형 증폭에 강함 | 블루투스, LPWAN |\n| BPSK/QPSK | 위상 | 1/2 | 가장 강함 | 위성, 제어 채널, 셀 가장자리 |\n| M-QAM | 진폭+위상 | log₂M | 차수↑일수록 약함 | Wi-Fi(최대 4096-QAM), DOCSIS, LTE·NR |\n| 코히어런트 DP-QAM | 편광×진폭×위상 | 2·log₂M | DSP 보상 | 장거리·DCI 광 전송 |\n\n## 2. 성상도와 차수 증가의 대가\n~~~python\nimport math, itertools\n# 16-QAM 그레이 매핑: I·Q 각 2비트, 인접 점은 1비트만 다르다\ngray = {0b00: -3, 0b01: -1, 0b11: 1, 0b10: 3}\nconst = {b: complex(gray[b >> 2], gray[b & 3]) for b in range(16)}  # 상위 2비트→I, 하위→Q\nfor q in (3, 1, -1, -3):                                 # 성상도(위쪽이 +Q)\n    print(' '.join(format(b, '04b') for i in (-3, -1, 1, 3) for b in const if const[b] == complex(i, q)))\n# → 0010 0110 1110 1010\n# → 0011 0111 1111 1011\n# → 0001 0101 1101 1001\n# → 0000 0100 1100 1000\nEs = sum(abs(p) ** 2 for p in const.values()) / 16\ndmin = min(abs(a - b) for a, b in itertools.combinations(const.values(), 2))\nprint('평균 심벌 에너지', Es, '최소 거리', dmin)          # → 평균 심벌 에너지 10.0 최소 거리 2.0\nassert all(bin(a ^ b).count('1') == 1 for a in const for b in const if abs(const[a] - const[b]) == dmin)\nfor M in (4, 16, 64, 256, 1024, 4096):                   # Es=1 정규화 시 최소 거리 √(6/(M−1))\n    d = math.sqrt(6 / (M - 1))\n    print(f'{M:5d}-QAM {int(math.log2(M)):2d}비트  d={d:.3f}  QPSK 대비 +{20 * math.log10(math.sqrt(2) / d):.1f} dB')\n# →     4-QAM  2비트  d=1.414  QPSK 대비 +0.0 dB\n# →    16-QAM  4비트  d=0.632  QPSK 대비 +7.0 dB\n# →    64-QAM  6비트  d=0.309  QPSK 대비 +13.2 dB\n# →   256-QAM  8비트  d=0.153  QPSK 대비 +19.3 dB\n# →  1024-QAM 10비트  d=0.077  QPSK 대비 +25.3 dB\n# →  4096-QAM 12비트  d=0.038  QPSK 대비 +31.4 dB\n~~~\n- 해석: 2비트를 더할 때마다 약 6dB가 더 필요하다. Wi-Fi 7의 4096-QAM이 \"AP 근처에서만\" 쓰이는 이유이며, AMC는 채널 SNR에 따라 이 표에서 가장 높은 행을 고른다.\n\n~~~python\nimport math, random\nrandom.seed(3)\nQ = lambda x: 0.5 * math.erfc(x / math.sqrt(2))\nN = 200_000                                  # BPSK 이론 BER = Q(√(2Eb/N0)) vs AWGN 몬테카를로\nfor ebn0_db in (0, 4, 7):\n    ebn0 = 10 ** (ebn0_db / 10)\n    sigma = math.sqrt(1 / (2 * ebn0))        # Eb=1, 잡음 분산 N0/2\n    err = 0\n    for _ in range(N):\n        b = random.getrandbits(1)\n        err += ((1 if b else -1) + random.gauss(0, sigma) > 0) != b\n    print(f'Eb/N0={ebn0_db}dB  시뮬 {err / N:.2e}  이론 {Q(math.sqrt(2 * ebn0)):.2e}')\n# → Eb/N0=0dB  시뮬 7.84e-02  이론 7.86e-02\n# → Eb/N0=4dB  시뮬 1.23e-02  이론 1.25e-02\n# → Eb/N0=7dB  시뮬 7.60e-04  이론 7.73e-04\n~~~\n\n## 3. 다중화\n- **FDM**: 주파수 대역 분할 + 보호 대역(라디오·케이블 TV). **WDM**: 광 영역 FDM. CWDM은 20nm 간격 최대 18채널(저가, 비증폭), DWDM은 ITU-T 그리드(100·50GHz, 유연 그리드 12.5GHz 단위)로 수십~100여 채널을 EDFA로 함께 증폭.\n- **동기식 TDM**: 고정 슬롯, 주소 불필요, 빈 슬롯 낭비(T1·E1·SDH). **통계적 TDM**: 동적 슬롯, 주소 필요, 다중화 이득.\n- **CDMA**: 사용자마다 직교(왈시) 또는 의사잡음 코드로 확산 → 같은 시간·대역 공유. 수신기는 자기 코드와의 내적으로 역확산.\n\n~~~python\ndef walsh(n):                                 # 아다마르 행렬로 왈시 코드 생성\n    H = [[1]]\n    while len(H) < n:\n        H = [r + r for r in H] + [r + [-x for x in r] for r in H]\n    return H\nW = walsh(4)\nassert all(sum(a * b for a, b in zip(W[i], W[j])) == (4 if i == j else 0) for i in range(4) for j in range(4))\ndata = {0: +1, 1: -1, 2: 0, 3: +1}            # 사용자 2는 침묵(0)\nchan = [sum(data[u] * W[u][k] for u in range(4)) for k in range(4)]\nprint('채널 위 합성 칩', chan)                 # → 채널 위 합성 칩 [1, 1, -1, 3]\nrec = {u: sum(c * w for c, w in zip(chan, W[u])) / 4 for u in range(4)}\nprint(rec)                                     # → {0: 1.0, 1: -1.0, 2: 0.0, 3: 1.0}\nassert rec == {u: float(v) for u, v in data.items()}\n~~~\n\n## 4. OFDM과 순환 전치\n~~~python\nimport numpy as np\nrng = np.random.default_rng(5)\nN, CP = 64, 16                                       # 부반송파 64, CP 16샘플\nbits = rng.integers(0, 2, 2 * N)\nX = ((1 - 2 * bits[0::2]) + 1j * (1 - 2 * bits[1::2])) / np.sqrt(2)   # QPSK\nx = np.fft.ifft(X)                                   # 주파수 → 시간(IFFT)\ntx = np.concatenate([x[-CP:], x])                    # CP: 심벌 끝을 앞에 복사\nh = np.array([1.0, 0, 0, 0.6, 0, 0.3j])              # 3경로 채널, 최대 지연 5샘플 < CP\nnoise = 0.002 * (rng.standard_normal(N + CP) + 1j * rng.standard_normal(N + CP))\nrx = np.convolve(tx, h)[:N + CP] + noise\nH = np.fft.fft(h, N)                                 # 채널 주파수 응답\nXh = np.fft.fft(rx[CP:]) / H                         # CP 제거 → FFT → 부반송파별 1탭 등화\nbh = np.empty(2 * N, int); bh[0::2] = Xh.real < 0; bh[1::2] = Xh.imag < 0\nprint('비트 오류', int((bh != bits).sum()), '/', 2 * N)              # → 비트 오류 0 / 128\nprint('|H| 최소·최대', round(abs(H).min(), 2), round(abs(H).max(), 2))  # → |H| 최소·최대 0.13 1.88\n# CP 없이 보내면 이전 심벌 꼬리가 섞인다(ISI·ICI) — 잡음이 없어도 EVM 악화\nprev = np.fft.ifft(((1 - 2 * rng.integers(0, 2, N)) + 1j * (1 - 2 * rng.integers(0, 2, N))) / np.sqrt(2))\nZ = np.fft.fft(np.convolve(np.concatenate([prev, x]), h)[N:2 * N]) / H\nevm = lambda E: 20 * np.log10(np.sqrt(np.mean(abs(E - X) ** 2)))\nprint(f'EVM: CP 있음 {evm(Xh):.1f} dB, CP 없음 {evm(Z):.1f} dB')      # → EVM: CP 있음 -30.3 dB, CP 없음 -13.7 dB\n~~~\n- 해석: 채널 이득이 부반송파마다 0.13~1.88로 크게 다른(주파수 선택적) 채널도 CP 덕분에 나눗셈 한 번으로 등화된다. 대가는 CP 오버헤드 20%(16/80)이다.\n\n## 5. 다중 접속과 MIMO\n| 방식 | 자원 분할 | 핵심 과제 | 대표 시스템 |\n|---|---|---|---|\n| FDMA | 주파수 | 보호 대역 낭비 | 1G AMPS |\n| TDMA | 시간 슬롯 | 시간 동기, 버스트 전송 | 2G GSM |\n| CDMA | 코드 | 원근 문제 → 전력 제어 | IS-95, 3G WCDMA |\n| OFDMA | 부반송파×시간(RB·RU) | PAPR, 동기 | LTE 하향, 5G NR, Wi-Fi 6/7 |\n\n- MIMO: 공간 다중화(스트림 수 ≤ min(송신, 수신 안테나) → 용량이 거의 비례 증가), 공간 다이버시티(페이딩 완화), 빔포밍(위상 조정으로 에너지 집중), MU-MIMO(여러 단말에 동시 빔).\n\n## 6. 실무 연결\n- 5G NR은 CP-OFDM과 상향 DFT-s-OFDM(PAPR 완화)을 쓰고, 뉴머롤로지(부반송파 간격 15·30·60·120kHz…)로 CP 길이와 지연을 맞바꾼다. Wi-Fi 6/7은 OFDMA RU로 다수 단말의 작은 패킷을 한 번에 보내 경쟁 오버헤드를 줄인다.\n- 데이터센터 간(DCI) 400G·800G ZR 계열 광 모듈은 코히어런트 DP-16QAM 등으로 SMF 한 가닥에 DWDM 채널을 싣는다.\n\n> 기술사 포인트: 변조·다중화 문제는 \"성상도 그림 + 비트/심벌·SNR 맞바꿈 계산 + 다중 접속 비교표(세대별)\"를 갖추고, OFDM은 IFFT/CP/1탭 등화의 인과를 단계로 설명한다.",
 "sum": "디지털 변조는 진폭·주파수·위상(ASK·FSK·PSK·QAM)에 비트를 실으며, QAM 차수를 올리면 비트/심벌은 늘지만 2비트당 약 6dB의 SNR이 더 필요해 AMC로 채널에 맞춘다. 다중화는 FDM·WDM·TDM(동기·통계)·CDMA·OFDM이 있고, OFDM은 직교 부반송파와 순환 전치로 다중 경로를 1탭 등화로 해결해 LTE·5G·Wi-Fi의 OFDMA 다중 접속 기반이 되었다.",
 "essay": {
  "q": "변조와 다중화에 대하여 가. ASK·FSK·PSK·QAM의 원리와 비교 나. OFDM의 원리와 순환 전치(CP)의 역할 다. 다중 접속 방식(FDMA·TDMA·CDMA·OFDMA)의 비교와 이동통신 세대별 적용",
  "intro": "변조는 비트를 반송파에 싣는 방법이고 다중화·다중 접속은 한정된 대역을 여러 신호·사용자가 나눠 쓰는 방법으로, 둘의 조합이 무선·유선 전송 효율을 결정한다.",
  "body": [
   "ASK·FSK·PSK·QAM 비교표(바꾸는 요소, 비트/심벌, 잡음 내성, 사용처)와 16-QAM 그레이 성상도",
   "M-QAM 차수·SNR 맞바꿈(2비트당 약 6dB), BER-Eb/N0 관계, 적응 변조(AMC·MCS)",
   "OFDM: 직교 부반송파, IFFT/FFT, CP로 ISI 제거·1탭 등화, 단점(PAPR·CFO) 및 SC-FDMA",
   "FDMA(1G)·TDMA(2G)·CDMA(3G, 전력 제어)·OFDMA(4G·5G·Wi-Fi 6) 비교, MIMO·빔포밍"
  ],
  "concl": "넓은 대역과 다중 경로 환경에서는 OFDMA+MIMO+AMC 조합이 사실상 표준이 되었고, 향후 효율 개선은 변조 차수보다 공간·대역 확장과 AI 기반 링크 적응에서 나올 것으로 본다.",
  "kw": [
   "QAM",
   "성상도",
   "Eb/N0",
   "AMC",
   "OFDM",
   "순환 전치",
   "OFDMA",
   "CDMA",
   "MIMO"
  ]
 },
 "rel": [
  "dc-signal-capacity",
  "ad-wifi7",
  "ad-mobile-5g"
 ]
},
{
 "id": "dc-digital-hierarchy",
 "s": "dc",
 "area": "데이터 통신",
 "title": "PCM과 디지털 계위(PDH·SDH·SONET·OTN)",
 "kw": [
  "PCM 표본화·양자화·부호화",
  "64kbps(DS0)",
  "μ-law·A-law",
  "PDH 비트 스터핑",
  "STM-N·OC-N",
  "AU 포인터·ADM",
  "MS-SPRing 50ms",
  "OTN 디지털 래퍼"
 ],
 "cues": [
  [
   "PCM의 3단계와 음성 채널 64kbps가 나오는 과정을 설명하라.",
   "① 표본화: 나이퀴스트 표본화 정리에 따라 최고 주파수의 2배 이상으로 표본화한다. 음성 대역 300~3400Hz에 여유를 두어 8kHz(표본 간격 125μs). ② 양자화: 표본값을 유한 레벨로 근사(비균일 양자화로 작은 신호 보호). ③ 부호화: 256레벨 → 8비트. 따라서 8000 표본/s × 8비트 = 64kbps(DS0)이며, 125μs는 이후 T1·E1·SDH 프레임 주기의 기준이 된다."
  ],
  [
   "양자화 잡음과 6dB/비트 법칙, μ-law·A-law 압신의 목적은?",
   "양자화 잡음은 원 신호와 양자화값의 차이로, 균일 양자화에서 풀스케일 정현파의 SQNR ≈ 6.02n + 1.76dB(n: 비트 수)이므로 비트 1개당 약 6dB 개선된다. 그러나 균일 양자화는 작은 신호의 SQNR이 나빠지므로 로그 특성으로 압축(compress)한 뒤 양자화하고 수신 측에서 신장(expand)하는 압신을 쓴다. 북미·일본은 μ-law(μ=255), 유럽·국내는 A-law(ITU-T G.711)를 쓴다."
  ],
  [
   "PDH의 특징과 비트 스터핑(정렬), 그리고 PDH의 한계는?",
   "PDH는 각 장비가 독립 클록(허용 오차 ppm 내)으로 동작하는 준동기식으로, 하위 신호 4개를 묶을 때 클록 차이를 흡수하려고 스터핑(정렬) 비트를 넣는다. 그래서 E2=8.448Mbps로 4×E1(8.192)보다 크다. 한계: 상위 신호에서 특정 E1을 꺼내려면 전 단계를 역다중화해야 하는 다중화 산(mux mountain), 운용·관리 오버헤드 부족, 북미(T)·유럽(E)·일본 계위가 서로 호환되지 않음, 고속화 한계."
  ],
  [
   "SDH/SONET이 PDH보다 나은 점은?",
   "① 망 전체를 기준 클록에 동기화해 바이트 단위 인터리빙이 가능하다. ② AU/TU 포인터로 페이로드 위치를 가리켜 ADM이 전체 역다중화 없이 하위 신호를 바로 추가·분기한다. ③ SOH·POH의 풍부한 운용 오버헤드(성능 감시 B1·B2·B3, DCC 관리 채널, APS 바이트)를 제공한다. ④ 링 보호(SNCP/UPSR, MS-SPRing/BLSR)로 50ms 이내 절체한다. ⑤ 세계 공통 계위(STM-N·OC-N)로 상호 운용된다."
  ],
  [
   "STM-1 프레임 구조와 155.52Mbps가 나오는 계산은?",
   "STM-1 프레임은 9행 × 270열 바이트이며 125μs마다 1프레임을 보낸다. 앞 9열은 오버헤드(1~3행 RSOH, 4행 AU 포인터, 5~9행 MSOH), 나머지 261열이 VC-4(그 중 POH 1열, C-4 페이로드 260열)다. 속도는 9×270×8비트×8000 = 155.52Mbps, C-4 용량은 9×260×8×8000 = 149.76Mbps. STM-N은 N배이며 STM-1 = OC-3(51.84Mbps×3)이다."
  ],
  [
   "OTN은 무엇이며 SDH와 비교해 왜 필요한가?",
   "OTN(ITU-T G.709)은 WDM 파장 위에 클라이언트 신호(이더넷·SDH·FC 등)를 투명하게 담는 디지털 래퍼로, OPU(페이로드)·ODU(경로 감시·TCM)·OTU(구간, FEC) 계층을 가진다. SDH 대비 ① RS(255,239) 등 FEC로 장거리 전송, ② 10G·100G 이상 대용량 컨테이너(ODU2·ODU4·ODUflex·OTUCn), ③ 클라이언트 비트 투명성(이더넷 그대로), ④ 다중 구간 TCM 감시가 장점이다. 패킷 트래픽이 주류가 되면서 백본은 SDH에서 OTN+DWDM, 메트로는 PTN·캐리어 이더넷으로 이동했다."
  ]
 ],
 "notes": "## 1. PCM(펄스 부호 변조)\n- 아날로그 음성을 디지털로: **표본화 → 양자화 → 부호화**. 표본화 정리: fs ≥ 2·f최대(미만이면 에일리어싱). 음성 300~3400Hz에 여유를 둬 8kHz, 표본 간격 125μs.\n- 양자화: 균일 양자화 SQNR ≈ 6.02n + 1.76dB. 음성은 작은 진폭이 많아 로그 압신(μ-law 북미·일본, A-law 유럽·국내, G.711)으로 8비트에서도 넓은 동적 범위를 확보한다. 변형: DPCM·ADPCM(차분), 델타 변조(1비트).\n\n~~~python\nimport math\nprint(8000 * 8, 'bps, 표본 간격', 1e6 / 8000, 'μs')   # → 64000 bps, 표본 간격 125.0 μs\n\ndef sqnr(n, amp=1.0, mu=None, M=8000):\n    step = 2 / 2 ** n                                  # 범위 [−1, 1), 중간 상승 양자화\n    comp = lambda x: math.copysign(math.log1p(mu * abs(x)) / math.log1p(mu), x)\n    expd = lambda y: math.copysign((math.pow(1 + mu, abs(y)) - 1) / mu, y)\n    s = e = 0.0\n    for k in range(M):\n        x = amp * math.sin(2 * math.pi * 1013 * k / 8000)   # 1013Hz 정현파\n        y = comp(x) if mu else x\n        q = min(max((math.floor(y / step) + 0.5) * step, -1 + step / 2), 1 - step / 2)\n        q = expd(q) if mu else q\n        s += x * x; e += (x - q) ** 2\n    return 10 * math.log10(s / e)\nfor n in (8, 12):\n    print(f'{n}비트 균일: 측정 {sqnr(n):.1f} dB, 공식 {6.02 * n + 1.76:.1f} dB')\n# → 8비트 균일: 측정 49.8 dB, 공식 49.9 dB\n# → 12비트 균일: 측정 74.0 dB, 공식 74.0 dB\na = 10 ** (-30 / 20)                                   # 풀스케일 대비 −30dB의 작은 신호\nprint(f'−30dB 신호 8비트: 균일 {sqnr(8, a):.1f} dB, μ-law {sqnr(8, a, mu=255):.1f} dB')\n# → −30dB 신호 8비트: 균일 19.1 dB, μ-law 36.9 dB\n~~~\n- 해석: 균일 양자화는 신호가 30dB 작아지면 SQNR도 30dB 떨어지지만, μ-law는 작은 신호에서 약 18dB를 되찾는다. 13비트급 균일 성능을 8비트로 얻는 것이 압신의 목적이다.\n\n## 2. PDH(준동기식 디지털 계위)\n| 계위 | 북미(T/DS) | 유럽·국내(E) | 구성 |\n|---|---|---|---|\n| 1차 | T1 1.544Mbps (24ch) | E1 2.048Mbps (30ch) | T1: 24×64k + 8k 프레이밍, E1: 32×64k(TS0 동기, TS16 신호) |\n| 2차 | T2 6.312 | E2 8.448 | 하위 4개 + 스터핑 |\n| 3차 | T3 44.736 | E3 34.368 | |\n| 4차 | — | E4 139.264 | |\n\n- 각 지류가 독립 클록이라 다중화기는 슬롯을 약간 빠르게 잡고, 부족분을 **스터핑(정렬) 비트**로 채운 뒤 제어 비트로 알린다(양의 정렬).\n\n~~~python\n# 다중화 슬롯(프레임당 205비트, 그중 1비트가 스터핑 기회)이 지류 도착률보다 약간 크다\nslots = 205\ndef simulate(ppm, frames=20000):\n    rate = 204.5 * (1 + ppm * 1e-6)     # 프레임당 실제 도착 비트(지류 클록 오차 반영)\n    buf, stuffed = 0.0, 0\n    for _ in range(frames):\n        buf += rate\n        if buf >= slots: buf -= slots     # 충분하면 스터핑 기회 슬롯에도 데이터\n        else: buf -= slots - 1; stuffed += 1   # 모자라면 더미(스터프) 비트\n        assert -1 < buf < slots + 1      # 버퍼가 한계 안에서 유지\n    return stuffed / frames\nfor ppm in (-50, 0, +50):\n    r, theory = simulate(ppm), slots - 204.5 * (1 + ppm * 1e-6)\n    assert abs(r - theory) < 1e-3\n    print(f'지류 {ppm:+d} ppm → 스터핑 비율 {r:.3f} (이론 {theory:.3f})')\n# → 지류 -50 ppm → 스터핑 비율 0.510 (이론 0.510)\n# → 지류 +0 ppm → 스터핑 비율 0.500 (이론 0.500)\n# → 지류 +50 ppm → 스터핑 비율 0.490 (이론 0.490)\n~~~\n- 한계: 비트 단위 인터리빙 + 스터핑 때문에 140M에서 2M 하나를 꺼내려면 140→34→8→2로 모두 풀어야 한다(다중화 산). 관리 오버헤드가 거의 없고 지역 간 비호환.\n\n## 3. SDH·SONET(동기식 디지털 계위)\n- 망 전체를 1차 기준 클록(PRC, G.811)에 동기화 → 바이트 인터리빙 + **포인터**로 페이로드 위치를 가리켜, ADM이 역다중화 없이 VC-12(E1)·VC-4를 추가·분기한다.\n\n~~~text\n  ← 9열 →←──────────── 261열 ────────────→\n ┌───────┬──────────────────────────────────┐  1~3행  RSOH(재생기 구간: A1/A2 프레임 정렬, B1)\n │  SOH  │ P │                              │  4행    AU-4 포인터(H1/H2/H3)\n │  AU-P │ O │       C-4 페이로드 260열      │  5~9행  MSOH(다중화 구간: B2, K1/K2 APS, DCC)\n │       │ H │                              │  POH: VC-4 경로 감시(J1, B3, C2)\n └───────┴──────────────────────────────────┘  9행 × 270열 바이트, 125μs마다 반복\n~~~\n\n~~~python\nE = [('E1', 2.048), ('E2', 8.448), ('E3', 34.368), ('E4', 139.264)]\nfor (n1, r1), (n2, r2) in zip(E, E[1:]):\n    print(f'{n2} = 4×{n1} {4 * r1:.3f} + 오버헤드 {r2 - 4 * r1:.3f} Mbps')\n# → E2 = 4×E1 8.192 + 오버헤드 0.256 Mbps\n# → E3 = 4×E2 33.792 + 오버헤드 0.576 Mbps\n# → E4 = 4×E3 137.472 + 오버헤드 1.792 Mbps\nstm = lambda N: 9 * 270 * N * 8 * 8000 / 1e6           # 프레임 125μs 고정\nfor N in (1, 4, 16, 64, 256):\n    assert abs(stm(N) - 51.84 * 3 * N) < 1e-6           # STM-N = OC-3N\n    print(f'STM-{N:<3d} = OC-{3 * N:<4d} {stm(N):10.2f} Mbps')\n# → STM-1   = OC-3        155.52 Mbps\n# → STM-4   = OC-12       622.08 Mbps\n# → STM-16  = OC-48      2488.32 Mbps\n# → STM-64  = OC-192     9953.28 Mbps\n# → STM-256 = OC-768    39813.12 Mbps\nprint('C-4 페이로드', 9 * 260 * 8 * 8000 / 1e6, 'Mbps')   # → C-4 페이로드 149.76 Mbps\nfor k, f, base in [('OTU2', 255 / 237, 9.95328), ('OTU4', 255 / 227, 99.5328)]:\n    print(f'{k}: {f:.4f} × {base} = {f * base:.3f} Gbps')  # OTN: 오버헤드+RS(255,239) FEC\n# → OTU2: 1.0759 × 9.95328 = 10.709 Gbps\n# → OTU4: 1.1233 × 99.5328 = 111.810 Gbps\n~~~\n\n| 구분 | PDH | SDH/SONET | OTN |\n|---|---|---|---|\n| 동기 | 준동기(스터핑) | 동기(포인터) | 비동기 매핑 + 정렬(GMP 등) |\n| 다중화 단위 | 비트 | 바이트 | ODU 컨테이너 |\n| 분기·결합 | 전 단계 역다중화 | ADM으로 직접 | ODU 교환(OTN 스위치) |\n| 관리 | 거의 없음 | SOH·POH, DCC | ODU 경로 감시, TCM 6단계 |\n| 보호 | 없음 | APS 1+1, SNCP, MS-SPRing(50ms) | ODU SNCP, 광 계층 보호 |\n| 오류 정정 | 없음 | 없음(패리티 감시만) | FEC 내장 |\n| 최대 속도 | 140M | 40G(STM-256) | 100G(OTU4) 이상(OTUCn) |\n\n## 4. 실무 연결·동향\n- 컴시응 134회에 디지털 계위(PDH·SDH·SONET)가 출제되었다. 답안은 PDH 한계 → SDH 해결책(동기·포인터·오버헤드·링 보호) → OTN으로의 진화 순으로 쓴다.\n- 오늘날 통신사 백본은 OTN + DWDM(ROADM) 위에 IP/MPLS·SR이, 메트로·이동통신 백홀은 PTN(MPLS-TP)·캐리어 이더넷이 맡는다. TDM이 사라지면서 클록 전달은 SyncE(주파수)와 IEEE 1588 PTP(위상·시간)가 대신하며, 5G TDD는 기지국 간 정밀 시간 동기가 필수다.\n- SDH의 \"50ms 절체\"는 지금도 통신 사업자 SLA의 기준 문구로 남아 있고, MPLS FRR·TI-LFA도 이 목표치를 따른다.\n\n> 기술사 포인트: 계산(64kbps·T1·E1·STM-1 155.52Mbps)을 먼저 보여 주고, PDH→SDH→OTN→패킷 전송으로 \"무엇을 해결하려고 다음 세대가 나왔는가\"를 비교표로 정리하면 고득점 구조가 된다.",
 "sum": "PCM은 8kHz 표본화·압신 양자화·8비트 부호화로 64kbps 음성 채널(DS0)을 만들고, 이를 묶는 PDH는 준동기식 스터핑 때문에 분기·결합이 어렵고 관리 기능이 부족했다. SDH/SONET은 망 동기·포인터·ADM·풍부한 오버헤드·50ms 링 보호로 이를 해결했으며(STM-1=155.52Mbps), OTN은 FEC와 대용량 ODU 컨테이너로 WDM 위 투명 전송을 제공한다.",
 "essay": {
  "q": "디지털 계위에 대하여 가. PCM 과정과 64kbps 유도 나. PDH의 구조와 한계 다. SDH/SONET의 프레임 구조와 장점 라. OTN으로의 진화와 패킷 전송망 동향",
  "intro": "디지털 계위는 64kbps 음성 채널을 기본 단위로 고속 전송로를 구성하는 다중화 체계로, 준동기(PDH)에서 동기(SDH)와 광 전달망(OTN)으로 발전했다.",
  "body": [
   "PCM: 표본화 8kHz(나이퀴스트), 양자화(6dB/비트, μ-law·A-law 압신), 부호화 8비트 → 64kbps",
   "PDH: T1 1.544/E1 2.048, 비트 스터핑, 다중화 산·관리 부족·지역 비호환",
   "SDH/SONET: STM-1 9×270 바이트/125μs=155.52Mbps, SOH·포인터·VC, ADM, APS·MS-SPRing 50ms",
   "OTN(G.709): OPU/ODU/OTU, FEC, ODU0~ODU4·ODUflex·OTUCn, PTN·SyncE·PTP로의 이동"
  ],
  "concl": "전달망의 중심은 TDM 회선에서 패킷으로 옮겨 갔지만, SDH가 만든 동기·OAM·50ms 보호의 원칙은 OTN과 MPLS-TP·SR 기반 패킷 전송망에 그대로 계승되고 있다고 본다.",
  "kw": [
   "PCM",
   "64kbps",
   "PDH",
   "비트 스터핑",
   "SDH",
   "STM-1",
   "포인터",
   "ADM",
   "OTN"
  ]
 },
 "rel": [
  "dc-line-coding",
  "dc-modulation-multiplexing",
  "ip-mpls"
 ]
},
{
 "id": "dc-error-control",
 "s": "dc",
 "area": "데이터 통신",
 "title": "오류 검출과 정정",
 "kw": [
  "버스트 오류",
  "인터넷 체크섬",
  "CRC 생성 다항식",
  "해밍 거리",
  "해밍 코드",
  "LDPC·폴라",
  "인터리빙",
  "HARQ"
 ],
 "cues": [
  [
   "단일 비트 오류와 버스트 오류의 차이와, 버스트 오류에 대응하는 방법은?",
   "단일 비트 오류는 데이터 단위에서 1비트만 바뀌는 것이고, 버스트 오류는 첫 오류 비트부터 마지막 오류 비트까지 길이 L의 구간에서 여러 비트가 바뀌는 것이다(임펄스 잡음·페이딩으로 흔함). 대응: ① CRC는 r비트 검사로 길이 ≤ r의 모든 버스트를 검출, ② 인터리빙으로 버스트를 여러 부호어의 단일 오류로 흩뜨림, ③ 리드-솔로몬처럼 심벌(바이트) 단위 부호로 정정."
  ],
  [
   "인터넷 체크섬의 계산 방법과 약점은?",
   "데이터를 16비트 워드로 나눠 1의 보수 덧셈(끝자리 올림)을 하고 결과의 1의 보수를 체크섬으로 넣는다(RFC 1071). 수신 측은 체크섬을 포함해 다시 더해 0이면 정상이다. 계산이 간단하고 증분 갱신이 쉬워 IPv4 헤더·TCP·UDP에 쓰이지만, 16비트 워드 순서 바뀜, 서로 상쇄되는 오류, 0x0000↔0xFFFF 같은 오류를 검출하지 못해 CRC보다 훨씬 약하다. 그래서 링크 계층 CRC와 함께 쓴다."
  ],
  [
   "CRC의 원리와 생성 다항식이 보장하는 검출 능력은?",
   "메시지 M(x)에 xʳ을 곱해 생성 다항식 G(x)(r차)로 모듈로-2 나눈 나머지를 FCS로 붙여, 전송 다항식이 G(x)로 나누어떨어지게 한다. G(x)가 두 개 이상 항을 가지면 모든 단일 비트 오류, (x+1) 인수를 가지면 모든 홀수 개 오류, 길이 ≤ r의 모든 버스트를 검출하고, 길이 r+1 버스트는 1−2^−(r−1), 그보다 긴 버스트는 1−2^−r 확률로 검출한다. 예: 이더넷 CRC-32, HDLC CRC-16-CCITT, iSCSI·SCTP의 CRC-32C."
  ],
  [
   "해밍 거리와 검출·정정 능력의 관계는? 해밍(7,4) 부호는 어떻게 정정하는가?",
   "최소 해밍 거리가 d인 부호는 d−1개 오류를 검출하고 ⌊(d−1)/2⌋개를 정정한다. 해밍(7,4)는 d=3으로 1비트 정정(또는 2비트 검출). 위치 1·2·4에 패리티 비트를 두고 각 패리티가 자기 위치 비트가 켜진 위치들을 감시하므로, 수신 측에서 다시 계산한 신드롬이 곧 오류 위치(이진수)가 된다. 패리티 비트 수 r은 2ʳ ≥ m + r + 1을 만족해야 한다. 전체 패리티 1비트를 더하면 SECDED(ECC 메모리의 (72,64))가 된다."
  ],
  [
   "리드-솔로몬·LDPC·폴라 부호는 각각 어디에 쓰이는가?",
   "리드-솔로몬은 바이트(심벌) 단위로 버스트에 강해 CD·DVD·QR, OTN의 RS(255,239), 100G 이더넷 RS(528,514)·200G/400G의 RS(544,514)에 쓰인다. LDPC는 반복 복호로 섀넌 한계에 근접하며 Wi-Fi(802.11n 이후), 10GBASE-T, DVB-S2, 5G NR 데이터 채널에 쓰인다. 폴라 부호는 채널 양극화로 용량 달성이 증명된 부호로 5G NR 제어 채널(짧은 블록)에 채택되었다(3GPP TS 38.212). 터보 부호는 3G·4G 데이터 채널에서 쓰였다."
  ],
  [
   "ARQ, FEC, HARQ를 비교하고 언제 무엇을 쓰는가?",
   "ARQ는 오류를 검출해 재전송하므로 오버헤드가 적지만 왕복 지연이 필요해 RTT가 짧고 오류가 드문 유선에 적합하다(TCP, 이더넷은 상위 재전송). FEC는 잉여 비트로 수신 측이 스스로 정정해 지연이 일정하지만 항상 대역폭을 소비하며 단방향·장지연·고오류 채널(위성·방송·광 장거리·PAM4)에 적합하다. HARQ는 FEC로 대부분 정정하고 실패한 것만 재전송하되 이전 수신분을 버리지 않고 결합(체이스 결합, 증분 잉여)하므로 LTE·5G NR 같은 변동이 큰 무선 채널에 쓰인다."
  ]
 ],
 "notes": "## 1. 오류와 잉여\n- 오류 유형: **단일 비트 오류**, **버스트 오류**(길이 L = 첫 오류~마지막 오류). 비트율이 높을수록 같은 잡음 지속 시간에 더 많은 비트가 손상되므로 버스트가 일반적이다.\n- 검출(detection)은 재전송(ARQ)과, 정정(correction)은 FEC와 짝을 이룬다. 부호율 R = k/n, 잉여 = n − k.\n\n| 방식 | 원리 | 검출·정정 능력 | 사용 예 |\n|---|---|---|---|\n| 단순 패리티 | 1의 개수 짝/홀 | 홀수 개 오류 검출 | UART, 메모리(구형) |\n| 2차원 패리티 | 행·열 패리티 | 단일 오류 위치 찾아 정정, 일부 4비트 오류 미검출 | 교육용, RAID 개념 |\n| 인터넷 체크섬 | 16비트 1의 보수 합 | 약함(워드 순서 바뀜 미검출) | IPv4 헤더, TCP, UDP |\n| CRC-r | GF(2) 다항식 나눗셈 | 길이 ≤ r 버스트 100% | 이더넷 FCS, HDLC, 스토리지 |\n| 해밍 SEC/SECDED | 신드롬 = 오류 위치 | 1비트 정정(+2비트 검출) | ECC DRAM |\n| RS·LDPC·폴라 | 대수·반복 복호 | 다수 오류 정정 | 광·무선·고속 이더넷 |\n\n~~~python\nimport struct\ndef inet_checksum(data: bytes) -> int:              # RFC 1071\n    if len(data) % 2: data += b'\\x00'\n    s = sum(struct.unpack(f'!{len(data) // 2}H', data))\n    while s >> 16: s = (s & 0xFFFF) + (s >> 16)      # 끝자리 올림(end-around carry)\n    return ~s & 0xFFFF\nhdr = bytes.fromhex('450000730000400040110000c0a80001c0a800c7')  # IPv4 헤더(체크섬 칸 0)\nc = inet_checksum(hdr)\nprint(hex(c))                                          # → 0xb861\nfull = hdr[:10] + struct.pack('!H', c) + hdr[12:]\nprint(inet_checksum(full))                             # → 0 (수신 측 검증 통과)\nswapped = full[2:4] + full[0:2] + full[4:]             # 16비트 워드 두 개의 순서가 바뀜\nprint(inet_checksum(swapped))                          # → 0 (오류를 못 잡음!)\n\nrows = [[1, 0, 1, 1], [0, 1, 1, 0], [1, 1, 0, 0]]      # 2차원 패리티\npar = lambda v: sum(v) % 2\nrp = [par(r) for r in rows]; cp = [par(c) for c in zip(*rows)]\nrows[1][2] ^= 1                                        # 오류 주입\nprint([i for i, r in enumerate(rows) if par(r) != rp[i]],\n      [j for j, c in enumerate(zip(*rows)) if par(c) != cp[j]])   # → [1] [2] (교차점 = 오류 위치)\n~~~\n\n## 2. CRC(순환 중복 검사)\n- 송신: T(x) = xʳ·M(x) + [xʳ·M(x) mod G(x)] → T(x)는 G(x)로 나누어떨어짐. 수신: 나머지 ≠ 0이면 오류. 오류 다항식 E(x)가 G(x)의 배수일 때만 놓친다.\n- 대표 생성 다항식: CRC-32(0x04C11DB7, 이더넷·ZIP), CRC-16-CCITT(HDLC·PPP), CRC-32C(Castagnoli, iSCSI·SCTP·ext4 메타데이터; 최신 CPU 명령으로 가속).\n\n~~~python\nimport zlib, random\nrandom.seed(11)\ndef crc_div(data: str, gen: str):                      # 모듈로-2 나눗셈(손 계산 방식)\n    r = len(gen) - 1\n    a = list(map(int, data + '0' * r))                 # xʳ·M(x)\n    for i in range(len(data)):\n        if a[i]:\n            for j, g in enumerate(gen): a[i + j] ^= int(g)\n    return ''.join(map(str, a[-r:]))\nrem = crc_div('1101011011', '10011')                   # G(x) = x⁴ + x + 1\nprint('FCS =', rem, '/ 수신 검증 =', crc_div('1101011011' + rem, '10011'))  # → FCS = 1110 / 수신 검증 = 0000\n\ndef crc32(data: bytes) -> int:                         # 이더넷 CRC-32(반사형 0xEDB88320)\n    c = 0xFFFFFFFF\n    for b in data:\n        c ^= b\n        for _ in range(8): c = (c >> 1) ^ (0xEDB88320 if c & 1 else 0)\n    return c ^ 0xFFFFFFFF\nprint(hex(crc32(b'123456789')), crc32(b'123456789') == zlib.crc32(b'123456789'))  # → 0xcbf43926 True\n\nframe = bytes(random.getrandbits(8) for _ in range(1500))   # 1500바이트 프레임에 버스트 주입\ngood, miss = zlib.crc32(frame), 0\nfor _ in range(3000):\n    L = random.randint(1, 32); pos = random.randrange(1500 * 8 - L)\n    burst = (1 | (random.getrandbits(L - 1) << 1) | (1 << (L - 1))) if L > 1 else 1\n    v = int.from_bytes(frame, 'big') ^ (burst << pos)\n    miss += zlib.crc32(v.to_bytes(1500, 'big')) == good\nprint('길이 ≤ 32 버스트 미검출', miss, '/ 3000')          # → 길이 ≤ 32 버스트 미검출 0 / 3000\n~~~\n\n## 3. 해밍 거리와 해밍 코드, 인터리빙\n- 최소 해밍 거리 d: 검출 d − 1, 정정 ⌊(d − 1)/2⌋. 해밍 한계(완전 부호)와 싱글턴 한계 d ≤ n − k + 1(RS는 등호 성립 = MDS).\n\n~~~python\nimport itertools\ndef enc(d):                                   # 해밍(7,4): 패리티를 위치 1·2·4에\n    c = [0, 0, d[0], 0, d[1], d[2], d[3]]\n    for p in (1, 2, 4):\n        c[p - 1] = sum(c[i - 1] for i in range(1, 8) if i & p and i != p) % 2\n    return c\ndef dec(c):\n    c = c[:]\n    syn = sum(p for p in (1, 2, 4) if sum(c[i - 1] for i in range(1, 8) if i & p) % 2)\n    if syn: c[syn - 1] ^= 1                   # 신드롬 = 오류 위치\n    return [c[2], c[4], c[5], c[6]], syn\ncodes = [enc(list(d)) for d in itertools.product((0, 1), repeat=4)]\ndmin = min(sum(a != b for a, b in zip(x, y)) for x, y in itertools.combinations(codes, 2))\nprint('d =', dmin, '검출', dmin - 1, '정정', (dmin - 1) // 2)   # → d = 3 검출 2 정정 1\nprint('1011 →', ''.join(map(str, enc([1, 0, 1, 1]))))         # → 1011 → 0110011\nfor d in itertools.product((0, 1), repeat=4):                  # 모든 단일 오류 정정 확인\n    for pos in range(7):\n        c = enc(list(d)); c[pos] ^= 1\n        assert dec(c) == (list(d), pos + 1)\n\nwords = [[1, 0, 1, 1], [0, 1, 1, 0], [1, 1, 1, 1], [0, 0, 0, 1]]   # 인터리빙(4×7 블록)\ncw = [enc(w) for w in words]\ntx = [cw[r][col] for col in range(7) for r in range(4)]           # 열 우선 전송\nfor i in range(9, 13): tx[i] ^= 1                                  # 연속 4비트 버스트\nrx = [[tx[col * 4 + r] for col in range(7)] for r in range(4)]\nprint('인터리빙 O:', [dec(c)[0] for c in rx] == words)             # → 인터리빙 O: True\nseq = [b for c in cw for b in c]\nfor i in range(9, 13): seq[i] ^= 1\nprint('인터리빙 X:', [dec(seq[k:k + 7])[0] for k in range(0, 28, 7)] == words)  # → 인터리빙 X: False\n~~~\n\n## 4. FEC 계열과 ARQ·HARQ\n| 구분 | ARQ | FEC | HARQ |\n|---|---|---|---|\n| 원리 | 검출 후 재전송 | 잉여로 수신 측 정정 | FEC + 실패분 재전송·결합 |\n| 지연 | RTT만큼 증가, 가변 | 일정(복호 지연) | 짧은 RTT 전제(LTE 약 8ms 주기) |\n| 대역폭 | 오류 시에만 소비 | 항상 소비 | 적응적 |\n| 적합 채널 | 저오류·짧은 RTT 유선 | 단방향·장지연·고오류 | 변동 큰 무선 |\n| 예 | TCP, HDLC, 802.11 ACK | 위성·방송, OTN, PAM4 이더넷 | LTE·5G NR |\n\n- FEC 부호: 리드-솔로몬(버스트에 강함, RS(544,514) \"KP4\"는 200G·400G 이더넷), 컨볼루션+비터비(2G·구형 Wi-Fi), 터보(3G·4G 데이터), LDPC(Wi-Fi·10GBASE-T·5G NR 데이터), 폴라(5G NR 제어 채널, TS 38.212).\n- HARQ 유형: 체이스 결합(같은 부호어 재전송, SNR 누적), 증분 잉여(IR: 새 패리티 비트 전송, 부호율 낮춤).\n\n## 5. 실무 연결\n- 종단 간 원칙: 링크 CRC는 링크만 보호한다. 라우터 메모리·버스에서 깨진 데이터는 새 CRC가 다시 계산되어 통과하므로, TCP 체크섬·TLS 무결성·스토리지 체크섬(ZFS 등)이 최종 방어선이다.\n- 운영 지표: 이더넷 FCS 오류 증가는 케이블·광·트랜시버 문제, PAM4 링크는 FEC \"정정 수 증가 → 미정정 발생\" 추세가 장애 예고다. FEC는 링크마다 수십~수백 ns 지연을 더하므로 저지연 트레이딩·AI 패브릭에서는 FEC 모드 선택이 설계 변수다(값은 제품마다 다름).\n\n> 기술사 포인트: \"검출(패리티·체크섬·CRC) ↔ 정정(해밍·RS·LDPC·폴라)\" 축과 \"ARQ ↔ FEC ↔ HARQ\" 축을 표 두 개로 정리하고, CRC 나눗셈과 해밍 신드롬 계산을 직접 보여 준다.",
 "sum": "오류 제어는 패리티·인터넷 체크섬·CRC로 검출해 재전송(ARQ)하거나, 해밍·리드-솔로몬·LDPC·폴라 부호로 수신 측이 직접 정정(FEC)하는 두 축으로 나뉜다. 최소 해밍 거리 d는 d−1 검출, ⌊(d−1)/2⌋ 정정을 결정하고, CRC-r은 길이 r 이하 버스트를 모두 검출하며, 버스트는 인터리빙으로 흩어 정정하고 무선은 HARQ로 FEC와 재전송을 결합한다.",
 "essay": {
  "q": "오류 제어에 대하여 가. 오류 검출 기법(패리티·체크섬·CRC) 비교와 CRC 계산 예 나. 해밍 거리와 해밍 코드의 오류 정정 원리 다. ARQ·FEC·HARQ 비교와 5G·고속 이더넷의 적용",
  "intro": "오류 제어는 잡음 채널에서 신뢰성을 확보하는 기법으로, 오류를 검출해 재전송할지 잉여로 직접 정정할지가 지연·대역폭·채널 특성에 따라 결정된다.",
  "body": [
   "검출: 패리티·2차원 패리티·인터넷 체크섬(1의 보수, 약점)·CRC(GF(2) 나눗셈, 생성 다항식별 검출 능력) 비교표와 1101011011/10011 계산",
   "해밍 거리 d: 검출 d−1, 정정 ⌊(d−1)/2⌋; 해밍(7,4) 패리티 위치·신드롬=오류 위치, SECDED",
   "FEC 계열: RS(버스트, OTN·이더넷 KP4), LDPC(Wi-Fi·5G 데이터), 폴라(5G 제어), 인터리빙",
   "ARQ·FEC·HARQ(체이스 결합·증분 잉여) 비교표와 채널별 선택 기준"
  ],
  "concl": "고속화와 고차 변조로 원시 BER이 나빠지면서 FEC는 선택이 아닌 전제가 되었고, 링크 계층 보호와 별도로 종단 간 무결성 검사를 유지해야 한다고 본다.",
  "kw": [
   "버스트 오류",
   "인터넷 체크섬",
   "CRC",
   "생성 다항식",
   "해밍 거리",
   "신드롬",
   "LDPC",
   "폴라",
   "HARQ"
  ]
 },
 "rel": [
  "dc-flow-arq",
  "dc-hdlc-ppp",
  "dc-ethernet"
 ]
}
);
