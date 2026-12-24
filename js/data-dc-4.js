/* 네트워크 코넬 노트 데이터 (dc4) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "dc-poe",
 "s": "dc",
 "area": "데이터링크·LAN",
 "title": "PoE(Power over Ethernet)",
 "kw": [
  "PSE·PD",
  "엔드스팬·미드스팬",
  "802.3af/at/bt",
  "검출·분류",
  "전력 예산",
  "I²R 케이블 손실",
  "LLDP 전력 협상",
  "SPoE·PoDL"
 ],
 "cues": [
  [
   "PoE의 구성 요소 PSE·PD와 엔드스팬·미드스팬의 차이는?",
   "PSE(Power Sourcing Equipment)는 전력을 공급하는 쪽, PD(Powered Device)는 받는 쪽(AP·IP 카메라·IP 전화)이다. 엔드스팬은 PoE 스위치 자체가 PSE인 방식이고, 미드스팬은 일반 스위치와 PD 사이에 PoE 인젝터(패치 패널형)를 끼워 전력만 더하는 방식이다. 기존 스위치를 유지하며 PoE를 추가할 때 미드스팬, 신규 구축은 엔드스팬이 일반적이다."
  ],
  [
   "802.3af·at·bt의 Type별 PSE 출력·PD 수전 전력과 사용 쌍 수는?",
   "① Type 1(802.3af, 2003): PSE 15.4 W/PD 12.95 W, 2쌍, Cat3 이상 ② Type 2(802.3at, PoE+, 2009): 30 W/25.5 W, 2쌍, Cat5e ③ Type 3(802.3bt, 2018): 60 W/51 W, 4쌍(Class 5·6) ④ Type 4(802.3bt): 90 W/71.3 W, 4쌍(Class 7·8). PSE 출력 전압은 Type 1이 44~57 V, Type 2·3이 50~57 V, Type 4가 52~57 V."
  ],
  [
   "PSE가 PD에 전원을 넣기까지의 절차는?",
   "① 검출(Detection): 2.8~10 V 저전압을 두 점에서 걸어 ΔV/ΔI로 25 kΩ 시그니처 저항을 확인(일반 NIC를 보호) ② 분류(Classification): 15.5~20.5 V 클래스 이벤트를 걸어 PD의 분류 전류(Class 0~4 시그니처)를 읽고, 802.3bt는 이벤트를 최대 5회 반복해 Class 5~8을 식별 ③ 전원 인가(Power-on): 돌입 전류 제한하며 44~57 V 인가 ④ 운전 중 MPS(유지 전력 시그니처) 감시, 끊기면 차단 ⑤ 필요 시 LLDP로 0.1 W 단위 재협상."
  ],
  [
   "PD가 받는 전력이 PSE 출력보다 적은 이유와 Type 2의 손실 계산은?",
   "케이블 루프 저항에서 I²R 열손실이 생기기 때문이다. Type 2는 최저 전압 50 V에서 30 W를 내므로 I = 0.6 A, 100 m 채널 루프 저항 12.5 Ω에서 손실 = 0.6² × 12.5 = 4.5 W, PD 수전 = 25.5 W. 4쌍(Type 3·4)은 두 쌍 세트가 병렬이라 저항이 6.25 Ω로 줄어 같은 전력에서 손실이 절반 수준이다."
  ],
  [
   "대규모 AP·CCTV 구축에서 스위치 PoE 전력 예산을 어떻게 설계하는가?",
   "① PD 클래스 합이 아니라 실사용 전력과 할당 방식(클래스 기준·LLDP 협상·실측 기반 Autoclass)으로 포트 수를 산정 ② 스위치 전체 PoE 예산과 전원 공급 장치 N+1 이중화(PSU 1대 장애 시 우선순위 기반 차단 정책) ③ 케이블 등급(Cat5e 이상, 4쌍 고전력은 Cat6A 권장)과 번들 내 발열 ④ 시동 돌입·히터(실외 카메라) 피크 여유 ⑤ 중요 PD에 포트 우선순위 지정."
  ],
  [
   "SPoE(단일 쌍 PoE, PoDL)는 무엇이며 4쌍 PoE와 어떻게 다른가?",
   "단일 쌍 이더넷(SPE) 한 쌍으로 데이터와 전력을 함께 보내는 PoDL(Power over Data Lines)이다. IEEE 802.3bu-2016이 100BASE-T1·1000BASE-T1용 Class 0~9(PD 최대 50 W)를, 802.3cg-2019가 10BASE-T1L용 Class 10~15(최대 52 W)를 정의했다. 저항 검출·다중 이벤트 대신 SCCP라는 직렬 분류 프로토콜을 쓰고, 산업 IoT 센서·차량 네트워크처럼 배선 무게·공간이 중요한 곳에 쓰인다."
  ]
 ],
 "notes": "## 1. 개념과 구성\n- PoE는 UTP 꼬임쌍에 직류 전력(공칭 48 V 계열)을 데이터와 함께 실어 보내는 기술이다. 전원 콘센트가 없는 천장·외벽에 AP·IP 카메라를 붙이고, 스위치에서 원격으로 전원을 껐다 켤(리부트) 수 있게 해 준다.\n- 구성: **PSE**(공급 장비) ↔ 채널(케이블·패치 코드, 최대 100 m) ↔ **PD**(수전 장비).\n- **엔드스팬**: PoE 스위치 포트가 PSE. **미드스팬**: 일반 스위치와 PD 사이의 인젝터가 PSE.\n- 전력 전달 쌍: Alternative A(데이터 쌍 1/2·3/6), Alternative B(예비 쌍 4/5·7/8), 802.3bt 4쌍 모드는 두 쌍 세트를 모두 쓴다. 차동 신호에는 공통 모드로 직류가 실리므로 데이터와 간섭하지 않는다(트랜스포머 센터 탭으로 분리).\n\n## 2. 표준 비교\n| 구분 | Type 1 (802.3af) | Type 2 (802.3at, PoE+) | Type 3 (802.3bt) | Type 4 (802.3bt) |\n|---|---|---|---|---|\n| 승인 | 2003 | 2009 | 2018 | 2018 |\n| PSE 출력(최대) | 15.4 W | 30 W | 60 W | 90 W |\n| PD 수전(최대) | 12.95 W | 25.5 W | 51 W | 71.3 W |\n| 클래스 | 0~3 | 4 | 1~6 | 7~8 |\n| 전력 쌍 | 2쌍 | 2쌍 | 2쌍 또는 4쌍 | 4쌍 |\n| PSE 전압 | 44~57 V | 50~57 V | 50~57 V | 52~57 V |\n| 쌍 세트 루프 저항 | 20 Ω (Cat3) | 12.5 Ω (Cat5e) | 12.5 Ω | 12.5 Ω |\n| 분류 이벤트 | 1 | 2 | 최대 4 | 최대 5 |\n\n## 3. 검출·분류·전원 인가 절차\n~~~text\nPSE                                                PD\n |-- 검출: 2.8~10 V, 2점 측정 → ΔV/ΔI ≈ 25 kΩ ? ---->|  (아니면 전원 안 넣음)\n |-- 분류: 15.5~20.5 V 클래스 이벤트 + 7~10 V 마크 -->|  분류 전류 0~44 mA 응답\n |   (bt: 첫 이벤트 88~105 ms로 길게 → 상호 식별)    |\n |-- 전원 인가: 돌입 전류 제한, 44~57 V ------------>|  부팅\n |<- MPS(최소 전류 주기 유지) / LLDP 전력 재협상 ---->|\n |-- MPS 소실 시 수백 ms 안에 전원 차단 ------------>|\n~~~\n- Class 5~8 PD는 첫 두 이벤트에 Class 4 시그니처, 이후 이벤트에 0~3을 보여 요청 클래스를 알린다. PSE가 이벤트를 적게 만들면 PD는 낮은 클래스로 **강등(demotion)** 되어 적은 전력으로 동작해야 한다.\n\n~~~python\n# PSE의 검출(2점 측정 → 기울기 저항)과 다중 이벤트 분류(단순화 모델)\ndef detect(v1, i1_ma, v2, i2_ma):\n    # 오프셋 전압·다이오드 영향을 없애려고 두 점의 차분으로 저항을 구한다\n    r_k = (v2 - v1) / ((i2_ma - i1_ma) / 1000) / 1000\n    return r_k, 19.0 <= r_k <= 26.5      # PSE가 유효로 받는 범위(kΩ)\n\nfor name, pts in {'정상 PD': (4.0, 0.08, 9.0, 0.28),\n                  'PoE 미지원 NIC(저저항)': (4.0, 2.0, 9.0, 4.0)}.items():\n    r, ok = detect(*pts)\n    print(f'{name}: {r:.1f} kΩ → {\"전원 인가 진행\" if ok else \"전원 인가 안 함\"}')\n# → 정상 PD: 25.0 kΩ → 전원 인가 진행\n# → PoE 미지원 NIC(저저항): 2.5 kΩ → 전원 인가 안 함\n\n# 단일 시그니처 PD의 이벤트별 클래스 시그니처(4,4 다음 값으로 Class 5~8 표현)\nSIG = {3: (3, 3, 3), 4: (4, 4, 4), 6: (4, 4, 1, 1), 8: (4, 4, 3, 3, 3)}\nPSE_W = {3: 15.4, 4: 30.0, 5: 45.0, 6: 60.0, 7: 75.0, 8: 90.0}\n\ndef assign(pd_class, events, pse_max):\n    seen = SIG[pd_class][:events]          # PSE가 만든 이벤트 수만큼만 본다\n    if events == 1:\n        got = 3 if seen[0] == 4 else seen[0]          # Type1 PSE: Class 3 수준\n    elif seen[:2] == (4, 4) and len(seen) >= 3:\n        got = {4: 4, 0: 5, 1: 6, 2: 7, 3: 8}[seen[2]]\n    else:\n        got = seen[0]\n    return min(got, pse_max)               # PSE 능력만큼 강등(demotion)\n\nfor events, pse, mx in ((1, 'Type1', 3), (2, 'Type2', 4), (4, 'Type3', 6), (5, 'Type4', 8)):\n    c = assign(8, events, mx)\n    print(f'Class 8 PD + {pse} PSE({events} 이벤트) → Class {c}, {PSE_W[c]} W 할당')\n# → Class 8 PD + Type1 PSE(1 이벤트) → Class 3, 15.4 W 할당\n# → Class 8 PD + Type2 PSE(2 이벤트) → Class 4, 30.0 W 할당\n# → Class 8 PD + Type3 PSE(4 이벤트) → Class 6, 60.0 W 할당\n# → Class 8 PD + Type4 PSE(5 이벤트) → Class 8, 90.0 W 할당\nassert assign(4, 2, 4) == 4 and assign(6, 4, 6) == 6\n~~~\n\n## 4. 전력 예산 계산\n- 최악 조건(최저 PSE 전압, 100 m 최대 루프 저항)에서 PD 수전 = P_PSE − I²R. 표준의 PD 전력 값은 이 계산에서 나온다.\n\n~~~python\n# 802.3 PoE Type별 전력 예산: PD 수전 전력 = PSE 출력 − 케이블 손실(I²R)\n# 최악 조건: PSE 최저 출력전압, 채널 루프 저항 최대(100 m)\ntypes = [\n    # (이름, PSE 최대 전력 W, PSE 최저 전압 V, 쌍 세트 수, 쌍 세트당 루프 저항 Ω)\n    ('Type1 802.3af', 15.4, 44.0, 1, 20.0),\n    ('Type2 802.3at', 30.0, 50.0, 1, 12.5),\n    ('Type3 802.3bt', 60.0, 50.0, 2, 12.5),\n    ('Type4 802.3bt', 90.0, 52.0, 2, 12.5),\n]\nfor name, p_pse, v, sets, r_pair in types:\n    i_total = p_pse / v                 # 총 전류\n    r_eff = r_pair / sets               # 2쌍 세트 병렬 → 6.25 Ω\n    loss = i_total ** 2 * r_eff         # 케이블 발열 손실\n    p_pd = p_pse - loss\n    print(f'{name}: I={i_total:.3f}A  손실={loss:5.2f}W  PD={p_pd:5.2f}W')\n# → Type1 802.3af: I=0.350A  손실= 2.45W  PD=12.95W\n# → Type2 802.3at: I=0.600A  손실= 4.50W  PD=25.50W\n# → Type3 802.3bt: I=1.200A  손실= 9.00W  PD=51.00W\n# → Type4 802.3bt: I=1.731A  손실=18.72W  PD=71.28W\n~~~\n\n- 실제 설계는 반대로 \"PD가 필요한 전력 → PSE가 내야 할 전력\"을 구하고, 스위치 전체 예산(예: 740 W)에서 할당 방식을 고른다. 클래스 기준 할당은 안전하지만 낭비가 크고, LLDP(0.1 W 단위)나 Autoclass(전원 인가 직후 PD 최대 소비를 실측해 여유분만 더함)는 같은 예산으로 더 많은 포트를 살린다.\n\n~~~python\nimport math\n# ① 케이블 길이에 따른 PSE 필요 전력: PD가 40 W를 받으려면? (4쌍, 50 V)\nV, P_PD = 50.0, 40.0\nfor length in (10, 50, 100):\n    r = 6.25 * length / 100            # 4쌍 병렬 루프 저항 (100 m에서 6.25 Ω)\n    i = (V - math.sqrt(V * V - 4 * r * P_PD)) / (2 * r)   # P_PD = I·(V − I·R) 해\n    p_pse = V * i\n    assert abs(i * (V - i * r) - P_PD) < 1e-9\n    print(f'{length:3d} m: I={i:.3f}A  PSE={p_pse:.2f}W  손실={p_pse - P_PD:.2f}W')\n# →  10 m: I=0.808A  PSE=40.41W  손실=0.41W\n# →  50 m: I=0.845A  PSE=42.23W  손실=2.23W\n# → 100 m: I=0.902A  PSE=45.08W  손실=5.08W\n\n# ② 스위치 PoE 예산 740 W에 Class 6 AP(실사용 32 W)를 몇 대 붙일 수 있나\nbudget, ap_real = 740, 32.0\nalloc = {\n    '클래스 기준(PSE 60 W)': 60.0,\n    'LLDP 협상(요청 34 W)': 34.0,\n    '실측 기반(Autoclass류, 32+0.75 W)': 32.75,\n}\nfor how, w in alloc.items():\n    print(f'{how}: {int(budget // w)}대')\n# → 클래스 기준(PSE 60 W): 12대\n# → LLDP 협상(요청 34 W): 21대\n# → 실측 기반(Autoclass류, 32+0.75 W): 22대\n~~~\n\n## 5. 설계 고려사항과 적용\n- **열**: 4쌍 고전력은 케이블 번들 중심 온도를 올려 삽입 손실과 수명에 영향을 준다. 번들 크기 제한·Cat6A 이상 사용 권장(TIA TSB-184-A, ISO/IEC TS 29125 지침).\n- **커넥터 아크**: 부하 중 플러그를 뽑으면 접점 손상 가능 → PoE 정격 잭·패치 패널.\n- **적용**: Wi-Fi 6E·7 AP(다중 라디오로 30 W 초과 사례), PTZ·히터 내장 실외 카메라, 출입 통제, PoE 조명(직류 배전형 스마트 빌딩), 소형 셀, 키오스크.\n- **이중화**: PSU N+1, 포트 우선순위(critical/high/low), 정전 시 UPS 용량에 PoE 부하 반영.\n\n## 6. 실무 연결·최신 동향\n- 데이터센터보다는 캠퍼스·건물·공장 엣지에서 쓰이며, 스위치 관리 포인트는 포트별 할당/소비 전력, 클래스, 과전류 차단 이벤트를 SNMP·텔레메트리로 수집하는 것이다.\n- 벤더 독자 규격(예: 시스코 UPOE 60 W)이 표준 이전 고전력을 먼저 열었고, 802.3bt 이후에는 Type 4 기반 90 W 제품(UPOE+ 등)으로 정리되었다.\n- **SPoE**: 단일 쌍 이더넷 + PoDL. 802.3bu-2016(Class 0~9), 802.3cg-2019(10BASE-T1L, 최대 약 1 km, Class 10~15). 분류는 SCCP 직렬 프로토콜. 공정 자동화(APL)·차량 존 아키텍처에서 확산.\n\n> 기술사 포인트: 정의 → PSE·PD 구성 → 검출·분류·인가 절차 → Type 비교표 → I²R 전력 예산 계산(0.6² × 12.5 = 4.5 W) → 설계 고려(열·케이블·예산·이중화) → SPoE 동향 순서로 쓰고, 계산 한 줄을 반드시 넣으면 차별화된다.",
 "sum": "PoE는 꼬임쌍 공통 모드에 48 V 계열 직류를 실어 PSE가 PD에 전력을 주는 기술로, 검출(25 kΩ)→분류(클래스 이벤트)→전원 인가→MPS 유지 순서로 안전하게 동작한다. 802.3af 15.4 W, at 30 W, bt Type 3 60 W·Type 4 90 W(PD 기준 12.95/25.5/51/71.3 W)이며 차이는 케이블 I²R 손실이다. 설계는 실사용 기반 전력 예산, 케이블 등급·발열, PSU 이중화가 핵심이고 단일 쌍 PoDL(SPoE)로 확장 중이다.",
 "essay": {
  "q": "PoE(Power over Ethernet)에 대하여 가. PSE·PD 구성과 전원 인가 절차(검출·분류·인가·유지) 나. IEEE 802.3af·at·bt 비교와 케이블 손실을 고려한 전력 예산 계산 다. 대규모 무선 AP·CCTV 구축 시 설계 고려사항과 SPoE 동향",
  "intro": "전원 배선 없이 AP·카메라·IoT 장치를 배치하고 원격 전원 제어까지 가능하게 하는 PoE는 802.3bt로 90 W까지 확대되어 건물 엣지 인프라의 전원 계층이 되었다.",
  "body": [
   "구성: PSE(엔드스팬·미드스팬)·PD·채널, Alternative A/B와 4쌍 전력 전달, 공통 모드 직류",
   "절차: 25 kΩ 검출 → 클래스 이벤트 분류(다중 이벤트·강등) → 돌입 제한 전원 인가 → MPS 유지·LLDP 재협상",
   "Type 1~4 비교표와 P_PD = P_PSE − I²R 계산(Type 2: 0.6 A, 12.5 Ω, 4.5 W 손실 → 25.5 W)",
   "설계: 실사용 기반 예산(LLDP·Autoclass), PSU N+1·포트 우선순위, Cat6A·번들 발열, SPoE(802.3bu·802.3cg)"
  ],
  "concl": "PoE는 네트워크 장비가 전원 설비가 되는 것이므로, 클래스 합이 아닌 실측 기반 전력 예산과 발열·이중화를 함께 설계해야 하며 단일 쌍 PoDL로 OT 영역까지 통합될 것이다.",
  "kw": [
   "PSE",
   "PD",
   "검출",
   "분류",
   "MPS",
   "802.3bt",
   "I²R",
   "전력 예산",
   "LLDP"
  ]
 },
 "rel": [
  "dc-ethernet",
  "ad-wifi7",
  "dc-switching-vlan"
 ]
},
{
 "id": "dc-switching-vlan",
 "s": "dc",
 "area": "데이터링크·LAN",
 "title": "스위칭과 VLAN",
 "kw": [
  "MAC 학습",
  "플러딩·필터링",
  "에이징",
  "저장 후 전달·컷스루",
  "802.1Q 태그",
  "트렁크·네이티브 VLAN",
  "QinQ(802.1ad)",
  "VLAN 호핑"
 ],
 "cues": [
  [
   "투명 브리지(L2 스위치)의 다섯 가지 동작은?",
   "① 학습: 수신 프레임의 출발지 MAC과 수신 포트를 FDB(MAC 테이블)에 기록 ② 포워딩: 목적지 MAC이 다른 포트에 있으면 그 포트로만 전송 ③ 필터링: 목적지가 수신 포트와 같은 포트에 있으면 폐기 ④ 플러딩: 브로드캐스트·멀티캐스트·미지 유니캐스트는 수신 포트 외 전체로 전송 ⑤ 에이징: 일정 시간(802.1D 기본 300초) 갱신 없는 항목 삭제. 호스트 설정 없이 동작해 \"투명\"하다."
  ],
  [
   "저장 후 전달·컷스루·프래그먼트 프리 방식의 차이와 선택 기준은?",
   "저장 후 전달은 프레임 전체를 받아 FCS를 검사한 뒤 보내 오류 프레임을 막지만 프레임 길이만큼 지연(10G에서 1518 B ≈ 1.2 μs)이 홉마다 쌓인다. 컷스루는 목적지 주소(헤더)만 읽고 바로 보내 지연이 작지만 오류 프레임이 전파된다. 프래그먼트 프리는 64바이트(충돌 조각 판별)까지 받고 보낸다. 입출력 포트 속도가 다르거나 출력 포트가 혼잡하면 컷스루도 결국 버퍼링한다."
  ],
  [
   "IEEE 802.1Q 태그의 구조와 VLAN이 4094개인 이유는?",
   "출발지 MAC 뒤에 4바이트가 삽입된다: TPID 16비트(0x8100) + TCI 16비트(PCP 3비트 우선순위, DEI 1비트 폐기 적격, VID 12비트). VID 0은 우선순위 태그(VLAN 없음), 4095(0xFFF)는 예약이라 사용 가능한 VLAN은 4094개다. 태그 때문에 최대 프레임은 1518에서 1522바이트가 되고 FCS는 다시 계산한다."
  ],
  [
   "트렁크와 네이티브 VLAN, VLAN 호핑 공격과 대응은?",
   "트렁크는 여러 VLAN을 태그로 구분해 한 링크에 싣고, 네이티브 VLAN은 태그 없이 보내는 VLAN이다. VLAN 호핑은 ① 스위치 스푸핑(자동 트렁크 협상 악용) ② 이중 태깅(바깥 태그가 네이티브 VLAN이라 제거된 뒤 안쪽 태그로 다른 VLAN에 도달, 단방향)이다. 대응: 액세스 포트 트렁크 협상 비활성화, 네이티브 VLAN을 미사용 VLAN으로 바꾸거나 네이티브도 태깅, 미사용 포트 셧다운."
  ],
  [
   "QinQ(802.1ad)의 목적과 한계는?",
   "사업자가 고객의 C-태그(0x8100) 바깥에 S-태그(TPID 0x88A8)를 하나 더 씌워 고객 VLAN을 그대로 투명하게 전달하는 방식(Provider Bridge)이다. VLAN 공간이 4094 × 4094로 늘고 고객 간 VLAN 번호 충돌이 사라진다. 그러나 사업자 망의 코어가 여전히 고객 MAC을 학습해야 해 MAC 테이블 확장성 문제가 남고(→ PBB 802.1ah의 MAC-in-MAC), 데이터센터에서는 VXLAN(24비트 VNI, 약 1,600만)으로 대체되었다."
  ],
  [
   "VLAN 간 라우팅 방식과 사설 VLAN(PVLAN)은?",
   "VLAN 간 통신은 L3 장비가 필요하다: ① 라우터 온 어 스틱(트렁크 하나에 서브인터페이스) ② L3 스위치 SVI(VLAN 인터페이스, 하드웨어 라우팅) ③ 데이터센터 분산 애니캐스트 게이트웨이(모든 리프가 같은 게이트웨이 IP·MAC). PVLAN은 한 서브넷 안에서 L2 격리를 주는 기법으로 Promiscuous(게이트웨이)·Isolated(서로 차단)·Community(그룹 안끼리만 통신) 포트를 둔다."
  ]
 ],
 "notes": "## 1. 투명 브리지의 동작\n- 스위치는 다중 포트 브리지다. 출발지 MAC으로 위치를 **학습**하고, 목적지 MAC으로 **포워딩·필터링·플러딩**을 결정하며, 오래된 항목은 **에이징**으로 지운다. 하드웨어에서는 FDB를 CAM·해시 테이블로 두고 라인 레이트로 조회한다.\n- 미지 유니캐스트 플러딩은 정상 동작이지만, MAC 테이블을 가짜 MAC으로 채우는 **MAC 플러딩 공격**이나 비대칭 라우팅·에이징 불일치(예: 시스코 기본값 ARP 4시간 vs MAC 5분)로 미지 유니캐스트가 폭증하는 원인이 된다.\n\n~~~python\n# 투명 브리지: 학습(learning)·포워딩·필터링·플러딩·에이징\nAGING = 300   # 초 (802.1D 기본 에이징 시간)\n\nclass Bridge:\n    def __init__(self, ports):\n        self.ports, self.fdb = ports, {}          # fdb: MAC → (포트, 마지막 시각)\n\n    def rx(self, t, in_port, src, dst):\n        self.fdb = {m: v for m, v in self.fdb.items() if t - v[1] < AGING}   # 에이징\n        self.fdb[src] = (in_port, t)              # 출발지 MAC 학습\n        if dst == 'ff:ff':\n            return 'flood', [p for p in self.ports if p != in_port]\n        if dst in self.fdb:\n            out = self.fdb[dst][0]\n            return ('filter', []) if out == in_port else ('forward', [out])\n        return 'flood', [p for p in self.ports if p != in_port]   # 미지 유니캐스트\n\nbr = Bridge([1, 2, 3, 4])\nevents = [\n    (0,   1, 'A', 'ff:ff'),   # A가 ARP 요청(브로드캐스트)\n    (1,   2, 'B', 'A'),       # B 응답 → A 위치를 이미 학습\n    (2,   1, 'A', 'B'),\n    (3,   1, 'C', 'A'),       # A와 C가 같은 허브(포트 1) 아래\n    (400, 2, 'B', 'A'),       # 300초 지나 A 항목 소멸 → 다시 플러딩\n]\nfor t, p, s, d in events:\n    act, out = br.rx(t, p, s, d)\n    print(f't={t:3d} {s}→{d:5s} in={p}: {act:7s} {out}  FDB={sorted((m, v[0]) for m, v in br.fdb.items())}')\n# → t=  0 A→ff:ff in=1: flood   [2, 3, 4]  FDB=[('A', 1)]\n# → t=  1 B→A     in=2: forward [1]  FDB=[('A', 1), ('B', 2)]\n# → t=  2 A→B     in=1: forward [2]  FDB=[('A', 1), ('B', 2)]\n# → t=  3 C→A     in=1: filter  []  FDB=[('A', 1), ('B', 2), ('C', 1)]\n# → t=400 B→A     in=2: flood   [1, 3, 4]  FDB=[('B', 2)]\n~~~\n\n## 2. 전달 방식\n| 방식 | 전달 시작 시점 | 오류 프레임 | 지연 | 용도 |\n|---|---|---|---|---|\n| 저장 후 전달 | 프레임 전체 수신 + FCS 검사 | 차단 | 프레임 길이 비례 | 범용, 속도 변환 포트 |\n| 컷스루 | 목적지 주소(헤더) 수신 직후 | 전파(뒤 장비가 폐기) | 최소, 일정 | 저지연 금융·HPC·DC |\n| 프래그먼트 프리 | 64바이트 수신 후 | 충돌 조각만 차단 | 중간 | 반이중 시대 절충 |\n\n~~~python\n# 전달 방식별 스위치 1대당 지연: 결정에 필요한 바이트를 받을 때까지 기다리는 시간\ndef us(nbytes, gbps):\n    return nbytes * 8 / (gbps * 1e3)      # μs\n\nFRAME = 1518                              # 최대 표준 프레임(태그 없음)\nmodes = {'저장 후 전달': FRAME, '프래그먼트 프리': 64, '컷스루(헤더 14B)': 14}\nfor gbps in (1, 10, 100):\n    row = ', '.join(f'{m} {us(b, gbps):.3f}' for m, b in modes.items())\n    print(f'{gbps:3d}G: {row} μs')\n# →   1G: 저장 후 전달 12.144, 프래그먼트 프리 0.512, 컷스루(헤더 14B) 0.112 μs\n# →  10G: 저장 후 전달 1.214, 프래그먼트 프리 0.051, 컷스루(헤더 14B) 0.011 μs\n# → 100G: 저장 후 전달 0.121, 프래그먼트 프리 0.005, 컷스루(헤더 14B) 0.001 μs\n\n# 5홉 경로에서 직렬화 지연 누적 차이(10G, 처리 지연 제외)\nhops = 5\nsf = hops * us(FRAME, 10) + us(FRAME, 10)          # 홉마다 전체 수신 + 마지막 송신\nct = hops * us(14, 10) + us(FRAME, 10)\nprint(f'5홉 10G: 저장 후 전달 {sf:.2f} μs vs 컷스루 {ct:.2f} μs')   # → 5홉 10G: 저장 후 전달 7.29 μs vs 컷스루 1.27 μs\n~~~\n\n## 3. VLAN 개념과 종류\n- VLAN은 물리 배선과 무관하게 **브로드캐스트 도메인을 논리적으로 분리**한다. 효과: 브로드캐스트 범위 축소, 부서·용도별 보안 경계, 이동·변경 비용 감소.\n\n| 종류 | 소속 결정 기준 | 특징 |\n|---|---|---|\n| 포트 기반 | 스위치 포트 | 가장 일반적, 정적 |\n| MAC 기반 | 출발지 MAC | 단말 이동성, 관리 부담 |\n| 프로토콜 기반 | EtherType(IPv4·IPv6 등) | 레거시 다중 프로토콜 |\n| 정책·인증 기반 | 802.1X/RADIUS 속성 | 사용자별 동적 VLAN 할당 |\n\n## 4. 802.1Q 태그\n| 필드 | 비트 | 설명 |\n|---|---|---|\n| TPID | 16 | 0x8100(C-태그), 0x88A8(S-태그, 802.1ad) |\n| PCP | 3 | 우선순위 0~7(802.1p, QoS 클래스) |\n| DEI | 1 | 혼잡 시 먼저 폐기 가능 표시 |\n| VID | 12 | VLAN ID 1~4094(0·4095 예약) |\n\n~~~python\nimport struct\n# 802.1Q 태그 = TPID(16) + TCI(PCP 3 | DEI 1 | VID 12) — 4바이트가 SA 뒤에 끼어든다\ndef tag(tpid, pcp, dei, vid):\n    assert 0 <= vid < 4096\n    return struct.pack('!HH', tpid, (pcp << 13) | (dei << 12) | vid)\n\ndef parse(frame):\n    dst, src = frame[:6], frame[6:12]\n    off, tags = 12, []\n    while True:\n        (etype,) = struct.unpack_from('!H', frame, off)\n        if etype in (0x8100, 0x88A8):              # C-태그 / S-태그(802.1ad)\n            (tci,) = struct.unpack_from('!H', frame, off + 2)\n            tags.append((hex(etype), tci >> 13, (tci >> 12) & 1, tci & 0xFFF))\n            off += 4\n        else:\n            return tags, hex(etype), off\n\ndst = bytes.fromhex('ffffffffffff'); src = bytes.fromhex('020000000001')\nf1 = dst + src + tag(0x8100, 5, 0, 100) + struct.pack('!H', 0x0800)\nprint(f1[12:18].hex(' '))                  # → 81 00 a0 64 08 00\nprint(parse(f1))                           # → ([('0x8100', 5, 0, 100)], '0x800', 16)  (태그 없으면 12)\n\n# QinQ: 사업자가 고객 VLAN 100 위에 S-VLAN 2000을 씌운다\nf2 = dst + src + tag(0x88A8, 0, 0, 2000) + tag(0x8100, 5, 0, 100) + struct.pack('!H', 0x0800)\ntags, et, hdr = parse(f2)\nprint(tags, hdr)   # → [('0x88a8', 0, 0, 2000), ('0x8100', 5, 0, 100)] 20  (EtherType 위치)\nprint('VLAN 수: 단일', 2**12 - 2, '/ QinQ', (2**12 - 2) ** 2)   # → VLAN 수: 단일 4094 / QinQ 16760836\n~~~\n\n## 5. 트렁크·QinQ·VLAN 간 라우팅·PVLAN\n- **트렁크**: 허용 VLAN 목록을 명시(전체 허용은 불필요한 플러딩 확산). 네이티브 VLAN 불일치는 VLAN 누수 원인.\n- **QinQ**: 사업자 메트로 이더넷, 데이터센터 테넌트 VLAN 확장. 한계(코어 MAC 학습) → PBB, 오늘날엔 VXLAN·EVPN.\n- **VLAN 간 라우팅**: 라우터 온 어 스틱 → L3 스위치 SVI → 분산 애니캐스트 게이트웨이(EVPN IRB).\n- **PVLAN**: 호스팅·DMZ에서 같은 서브넷 서버끼리 L2 격리(Isolated), 게이트웨이(Promiscuous)만 통신.\n\n## 6. 보안: VLAN 호핑과 802.1X\n~~~cisco\ninterface Gi1/0/10\n switchport mode access            ! 트렁크 자동 협상 금지\n switchport nonegotiate\n switchport access vlan 20\n authentication port-control auto  ! 802.1X: 인증 전 EAPOL만 허용\n dot1x pae authenticator\ninterface Gi1/0/48\n switchport mode trunk\n switchport trunk native vlan 999  ! 미사용 VLAN을 네이티브로\n switchport trunk allowed vlan 10,20,30\n~~~\n- **802.1X**: 서플리컨트(단말)–인증자(스위치)–인증 서버(RADIUS) 구조, EAPOL로 인증 후 포트 개방, RADIUS 속성으로 동적 VLAN·ACL 부여(상세는 정보보안 사이트 참조).\n\n## 7. 실무 연결·최신 동향\n- 리눅스 브리지는 vlan_filtering을 켜면 포트별 VID를 다루고, bridge fdb·bridge vlan 명령으로 FDB와 VLAN을 확인한다. 쿠버네티스에서는 Multus·SR-IOV VF에 VLAN을 붙여 파드별 L2 분리를 한다.\n- 데이터센터는 VLAN 4094개 한계와 L2 확장성 문제로 리프에서 VLAN을 VXLAN VNI로 매핑하고 EVPN으로 MAC을 광고하는 구조가 표준이 되었다. 현행 표준은 IEEE 802.1Q-2022(브리지와 브리지 네트워크)로, 802.1ad·STP·MSTP 등이 통합되어 있다.\n\n> 기술사 포인트: 브리지 5동작을 FDB 변화표로 보이고, 802.1Q 태그를 필드·비트 표로 그린 뒤 VLAN 호핑 대응과 VXLAN으로의 진화를 연결하면 \"원리 + 보안 + 확장성\" 세 축을 모두 채운다.",
 "sum": "L2 스위치는 출발지 MAC 학습과 목적지 MAC 조회로 포워딩·필터링·플러딩하고 에이징으로 테이블을 관리하며, 저장 후 전달과 컷스루는 오류 차단과 지연을 맞바꾼다. VLAN은 802.1Q 4바이트 태그(VID 12비트, 4094개)로 브로드캐스트 도메인을 논리 분리하고, 트렁크·QinQ·SVI·PVLAN으로 확장한다. 네이티브 VLAN을 악용한 VLAN 호핑을 막아야 하며, 대규모 환경은 VXLAN·EVPN으로 넘어갔다.",
 "essay": {
  "q": "LAN 스위칭과 VLAN에 대하여 가. 투명 브리지의 동작(학습·포워딩·필터링·플러딩·에이징)과 전달 방식 비교 나. IEEE 802.1Q 태그 구조와 트렁크·QinQ 다. VLAN 호핑 공격과 대응, VLAN 확장성 한계의 해결 방향",
  "intro": "VLAN은 물리 토폴로지와 무관하게 브로드캐스트 도메인을 나누는 L2 가상화의 출발점이며, 그 원리와 한계를 이해해야 VXLAN·EVPN 같은 오버레이 설계를 정당화할 수 있다.",
  "body": [
   "투명 브리지 5동작과 FDB 변화 추적, 저장 후 전달·컷스루·프래그먼트 프리 지연 비교(10G 1518 B ≈ 1.2 μs)",
   "802.1Q 태그(TPID·PCP·DEI·VID 12비트), 트렁크·네이티브 VLAN, QinQ S-태그 0x88A8",
   "VLAN 간 라우팅(SVI·애니캐스트 게이트웨이)과 PVLAN",
   "VLAN 호핑(스위치 스푸핑·이중 태깅) 대응, 802.1X 동적 VLAN, 4094 한계 → VXLAN 24비트 VNI"
  ],
  "concl": "VLAN은 여전히 접속 계층의 기본 분리 수단이지만 대규모·멀티테넌트 환경에서는 L3 언더레이 위 VXLAN-EVPN으로 L2 도메인을 최소화하는 것이 바람직하다.",
  "kw": [
   "MAC 학습",
   "플러딩",
   "에이징",
   "컷스루",
   "802.1Q",
   "VID",
   "네이티브 VLAN",
   "QinQ",
   "VXLAN"
  ]
 },
 "rel": [
  "dc-stp",
  "dc-ethernet",
  "ad-dc-fabric"
 ]
},
{
 "id": "dc-stp",
 "s": "dc",
 "area": "데이터링크·LAN",
 "title": "STP와 L2 이중화, 링크 집성",
 "kw": [
  "브로드캐스트 폭풍",
  "루트 브리지",
  "루트 포트·지정 포트",
  "BPDU",
  "RSTP 제안·합의",
  "MSTP",
  "LACP(802.1AX)",
  "MC-LAG"
 ],
 "cues": [
  [
   "L2 루프가 치명적인 이유는?",
   "이더넷 프레임에는 IP의 TTL 같은 수명 필드가 없어 루프에 들어간 브로드캐스트·미지 유니캐스트가 소멸하지 않는다. 결과는 ① 브로드캐스트 폭풍(링크·CPU 포화, 메시에서는 지수적 증가) ② MAC 테이블 불안정(같은 MAC이 여러 포트에서 학습되며 플래핑) ③ 중복 프레임 수신이다. 그래서 물리적 이중화 링크를 두면서 논리적으로는 트리를 만드는 STP가 필요하다."
  ],
  [
   "STP(802.1D) 선출 절차와 비교 순서는?",
   "① 루트 브리지 선출: 브리지 ID(우선순위 4비트 + 시스템 ID 확장 12비트 + MAC)가 가장 작은 브리지 ② 비루트 브리지마다 루트 포트(RP) 1개: 루트 경로 비용 최소 → 상대 브리지 ID 최소 → 상대 포트 ID 최소 순 ③ 세그먼트마다 지정 포트(DP) 1개: 루트 경로 비용이 작은 브리지 쪽(동률이면 브리지 ID) ④ 나머지는 차단. 비용은 802.1D-2004 기준 1G=20,000, 10G=2,000."
  ],
  [
   "STP 포트 상태와 타이머, 수렴이 30~50초 걸리는 이유는?",
   "상태는 차단(Blocking) → 청취(Listening) → 학습(Learning) → 전달(Forwarding)(+비활성). 타이머는 Hello 2초, Max Age 20초, Forward Delay 15초. 간접 장애는 BPDU 정보가 Max Age(20초)로 만료될 때까지 기다린 뒤 청취·학습 각 15초를 거쳐 약 50초, 직접 링크 장애는 30초다. 타이머 기반으로 루프 없음을 \"기다려서\" 보장하기 때문에 느리다."
  ],
  [
   "RSTP(802.1w)가 빠르게 수렴하는 원리와 MSTP(802.1s)와의 차이는?",
   "RSTP는 ① 대체(Alternate)·백업 포트를 미리 계산해 루트 포트 장애 시 즉시 전환 ② 점대점 링크에서 제안(Proposal)·합의(Agreement) 핸드셰이크와 동기화(sync)로 타이머 없이 지정 포트를 전달 상태로 ③ 엣지 포트(PortFast)는 즉시 전달 ④ Hello 3회(6초) 미수신으로 장애 감지 — 보통 1초 내외 수렴한다. MSTP는 여러 VLAN을 몇 개의 인스턴스(MSTI)에 묶어 인스턴스마다 다른 루트로 부하를 분산하고, 리전(이름·리비전·VLAN 매핑 일치) 단위로 동작한다."
  ],
  [
   "BPDU 가드·루트 가드·루프 가드의 차이는?",
   "① BPDU 가드: 엣지(PortFast) 포트에서 BPDU를 받으면 포트를 err-disable — 사용자가 스위치를 꽂아 루프나 루트 탈취를 일으키는 것을 막음 ② 루트 가드: 지정 포트에서 더 우월한 BPDU를 받으면 root-inconsistent로 차단 — 루트 브리지 위치를 고정 ③ 루프 가드: 차단·루트 포트에서 BPDU가 끊기면(단방향 링크) 전달로 넘어가지 않고 loop-inconsistent로 유지. 보호 대상이 각각 접속 포트·루트 위치·단방향 장애다."
  ],
  [
   "LACP 링크 집성의 동작과 해시 분산의 한계는?",
   "LACP(IEEE 802.1AX, 원래 802.3ad)는 LACPDU(1초 fast 또는 30초 slow 주기)로 양단의 시스템 ID·키를 맞춰 여러 물리 링크를 하나의 논리 링크로 묶는다. 프레임 순서를 지키기 위해 흐름 단위로 해시(MAC·IP·포트)해 멤버를 고르므로 ① 흐름 수가 적거나 L3 해시만 쓰면 불균형 ② 코끼리 흐름 1개는 멤버 1개 속도를 넘지 못함 ③ 멤버 증감 시 mod 재계산으로 흐름 재배치가 생긴다."
  ],
  [
   "MC-LAG의 의미와 데이터센터가 STP 대신 L3 Clos·EVPN으로 가는 이유는?",
   "MC-LAG는 서로 다른 두 스위치가 하나의 LACP 상대처럼 보이게 해(벤더 vPC·MLAG, 표준 DRNI) 단말을 액티브-액티브로 이중 연결하고 STP 차단 링크를 없앤다. 그러나 피어 링크·스플릿 브레인 관리가 필요하고 2대 한정이다. Clos 패브릭은 L3 ECMP로 모든 링크를 쓰고 장애 영향을 줄이며, EVPN 멀티호밍(ESI)이 MC-LAG를 표준 방식으로 대체해 L2 도메인과 STP를 최소화한다."
  ]
 ],
 "notes": "## 1. L2 루프 문제\n- 이중화 링크는 가용성을 높이지만 L2에서는 루프를 만든다. 프레임에 TTL이 없어 브로드캐스트가 끝없이 돌고, 스위치마다 플러딩하므로 메시에서는 매 홉 증폭된다.\n\n~~~python\n# L2 루프의 브로드캐스트 폭풍: 이더넷 프레임에는 TTL이 없다\n# 스위치 3대가 삼각형으로 연결(A-B, B-C, C-A), 호스트가 A에 브로드캐스트 1개 전송\nlinks = {'A': ['B', 'C'], 'B': ['A', 'C'], 'C': ['A', 'B']}\n\ndef storm(rounds, stp_block=None):\n    inflight = [('host', 'A')]                 # (보낸 곳, 받은 스위치)\n    counts = []\n    for _ in range(rounds):\n        nxt = []\n        for frm, sw in inflight:\n            for nb in links[sw]:\n                if nb == frm or {sw, nb} == stp_block:\n                    continue                    # 들어온 포트·차단 포트 제외 플러딩\n                nxt.append((sw, nb))\n        inflight = nxt\n        counts.append(len(inflight))\n    return counts\n\nprint('STP 없음 :', storm(6))                       # → STP 없음 : [2, 2, 2, 2, 2, 2]\nprint('STP 차단 :', storm(6, stp_block={'B', 'C'}))  # → STP 차단 : [2, 0, 0, 0, 0, 0]\n\n# 메시(스위치 4대 완전 연결)에서는 프레임 수가 지수적으로 늘어난다\nlinks = {s: [t for t in 'ABCD' if t != s] for s in 'ABCD'}\nprint('4대 메시 :', storm(6))                       # → 4대 메시 : [3, 6, 12, 24, 48, 96]\n\n# STP(802.1D) 기본 타이머로 본 최악 재수렴 시간\nhello, max_age, fwd_delay = 2, 20, 15\nprint('간접 장애:', max_age + 2 * fwd_delay, '초 / 직접 장애:', 2 * fwd_delay, '초')   # → 간접 장애: 50 초 / 직접 장애: 30 초\n~~~\n\n## 2. STP(802.1D) 선출과 BPDU\n| BPDU 필드 | 바이트 | 의미 |\n|---|---|---|\n| Protocol ID·Version·Type | 2·1·1 | 0, 0(STP)/2(RSTP), 구성·TCN |\n| Flags | 1 | TC·TCA(RSTP는 포트 역할·제안·합의 비트 추가) |\n| Root ID | 8 | 루트 브리지 ID(우선순위 + MAC) |\n| Root Path Cost | 4 | 보낸 브리지의 루트까지 비용 |\n| Bridge ID·Port ID | 8·2 | 보낸 브리지와 포트 |\n| Message Age·Max Age·Hello·Forward Delay | 2씩 | 타이머(1/256초 단위) |\n\n- BPDU는 01:80:C2:00:00:00(브리지 그룹 주소)으로 Hello 2초마다 루트에서 시작해 아래로 전파된다. 각 브리지는 받은 BPDU 중 가장 우월한 것(루트 ID → 비용 → 브리지 ID → 포트 ID 순으로 작은 것)을 기억한다.\n- 우선순위는 4096 단위(하위 12비트가 VLAN ID, PVST·MSTP의 시스템 ID 확장). 운영에서는 코어 스위치를 우선순위 4096·8192로 명시 지정해 루트를 의도한 곳에 둔다.\n\n~~~python\n# STP(802.1D) 선출 추적: 루트 브리지 → 루트 포트 → 지정 포트 → 나머지 차단\n# 브리지 ID = (우선순위, MAC), 작을수록 우선. 경로 비용은 802.1D-2004 값(1G=20000, 10G=2000)\nbridges = {'S1': (32768, '00:0a'), 'S2': (32768, '00:05'), 'S3': (4096, '00:0f'), 'S4': (32768, '00:01')}\nlinks = [  # (브리지A, 포트A, 브리지B, 포트B, 비용)\n    ('S1', 1, 'S2', 1, 20000), ('S1', 2, 'S3', 1, 2000), ('S2', 2, 'S3', 2, 20000),\n    ('S2', 3, 'S4', 1, 20000), ('S3', 3, 'S4', 2, 20000),\n]\nroot = min(bridges, key=bridges.get)\nprint('루트 브리지:', root, bridges[root])        # → 루트 브리지: S3 (4096, '00:0f')\n\n# 루트까지 비용(벨만-포드식 반복: BPDU가 퍼지며 수렴하는 과정과 같다)\ncost = {b: (0 if b == root else float('inf')) for b in bridges}\nfor _ in bridges:\n    for a, pa, b, pb, c in links:\n        cost[a] = min(cost[a], cost[b] + c)\n        cost[b] = min(cost[b], cost[a] + c)\nprint('루트 경로 비용:', cost)   # → 루트 경로 비용: {'S1': 2000, 'S2': 20000, 'S3': 0, 'S4': 20000}\n\n# 루트 포트: (루트 경로 비용, 상대 브리지 ID, 상대 포트 ID)가 가장 작은 포트\nrole = {}\nfor me in bridges:\n    if me == root:\n        continue\n    cands = []\n    for a, pa, b, pb, c in links:\n        if me in (a, b):\n            my_p, peer, peer_p = (pa, b, pb) if me == a else (pb, a, pa)\n            cands.append((cost[peer] + c, bridges[peer], peer_p, my_p))\n    role[(me, min(cands)[3])] = 'RP'\n\n# 지정 포트: 세그먼트마다 (루트 경로 비용, 브리지 ID)가 작은 쪽\nfor a, pa, b, pb, c in links:\n    for me, p in ((a, pa), (b, pb)):\n        if (me, p) in role:\n            continue\n        other, op = (b, pb) if me == a else (a, pa)\n        role[(me, p)] = 'DP' if (cost[me], bridges[me]) < (cost[other], bridges[other]) else 'BLK'\nprint(' '.join(f'{b}.p{p}={r}' for (b, p), r in sorted(role.items())))\n# → S1.p1=DP S1.p2=RP S2.p1=BLK S2.p2=RP S2.p3=BLK S3.p1=DP S3.p2=DP S3.p3=DP S4.p1=DP S4.p2=RP\nblocked = [k for k, v in role.items() if v == 'BLK']\nassert len(blocked) == len(links) - (len(bridges) - 1)     # 남는 링크 = 트리 간선 수\n~~~\n\n## 3. 포트 상태·타이머와 RSTP·MSTP\n| 항목 | STP 802.1D | RSTP 802.1w | MSTP 802.1s |\n|---|---|---|---|\n| 포트 상태 | 차단·청취·학습·전달 | 폐기·학습·전달 | RSTP와 동일 |\n| 포트 역할 | 루트·지정·차단 | 루트·지정·대체·백업 | + 마스터, 인스턴스별 역할 |\n| 수렴 | 30~50초(타이머) | 1초 내외(제안·합의) | RSTP 수준 |\n| 트리 수 | 1개 | 1개 | 인스턴스(MSTI)별, 최대 64개 |\n| 토폴로지 변경 | TCN → 루트 → TC 플래그, FDB 에이징 15초 | 변경 감지 브리지가 직접 TC 전파, 즉시 FDB 플러시 | 인스턴스별 |\n\n- 현재 표준에서는 STP·RSTP·MSTP가 모두 IEEE 802.1Q에 통합되어 있다(802.1D-2004부터 RSTP가 기본).\n- **보호 기능**: BPDU 가드(엣지 포트), 루트 가드(루트 위치 고정), 루프 가드·UDLD(단방향 링크), 스톰 컨트롤(브로드캐스트 비율 제한).\n\n## 4. 링크 집성(LACP)과 MC-LAG\n- LACP(802.1AX-2020 현행): 시스템 우선순위+MAC, 포트 우선순위, 키로 집성 그룹을 협상. Active/Passive 모드, fast(1초)/slow(30초) LACPDU, 3회 미수신 시 멤버 제외. STP는 LAG 전체를 링크 1개로 본다.\n- 해시는 흐름 단위라 순서는 지키지만 분산은 통계적이다. 흐름 수가 적은 백업·스토리지 트래픽은 L3+L4 해시가 필요하고, 멤버 장애 시 흐름 재배치를 줄이는 \"탄력적(resilient) 해시\"를 지원하는 장비도 있다.\n\n~~~python\nimport random, zlib\nfrom collections import Counter\nrandom.seed(7)\n# LAG 멤버 선택 = hash(흐름 키) mod 링크 수 → 흐름 단위로 순서는 지키지만 균등은 보장 못 함\ndef member(key, n):\n    return zlib.crc32(key.encode()) % n\n\n# 백업 서버 3대 → 스토리지 1대, 흐름 2000개(포트만 다름)\nflows = [(f'10.0.0.{random.randint(1, 3)}', '10.1.0.10',\n          random.randint(1024, 65535), 443) for _ in range(2000)]\n\ndef spread(fields, n=4):\n    c = Counter(member('|'.join(map(str, f[:fields])), n) for f in flows)\n    return [c[i] for i in range(n)]\n\nprint('L3(src,dst)   :', spread(2))     # → L3(src,dst)   : [0, 0, 667, 1333]  (호스트 3개 → 링크 2개만 사용)\nprint('L4 4-튜플     :', spread(4))     # → L4 4-튜플     : [488, 488, 516, 508]\n\n# 코끼리 흐름 1개(10 Gb/s)는 해시가 아무리 좋아도 링크 1개(10G)를 넘지 못한다\nelephant = ('10.0.0.1', '10.1.0.10', 50000, 443)\nprint('코끼리 흐름 → 멤버', member('|'.join(map(str, elephant)), 4))   # → 코끼리 흐름 → 멤버 0\n\n# 멤버 하나 장애(4→3): mod 재계산으로 흐름 대부분이 다른 링크로 이동\nmoved = sum(member('|'.join(map(str, f)), 4) != member('|'.join(map(str, f)), 3) for f in flows)\nprint(f'링크 4→3에서 이동한 흐름 비율: {moved / len(flows):.0%}')   # → 링크 4→3에서 이동한 흐름 비율: 76%\n~~~\n\n- **MC-LAG**(vPC·MLAG 등 벤더 방식, 표준 DRNI): 스위치 2대가 같은 시스템 ID로 LACPDU를 보내 단말·하위 스위치는 하나의 상대로 인식한다. STP 차단 없이 액티브-액티브. 피어 링크·피어 킵얼라이브·스플릿 브레인 대비가 필수다.\n\n## 5. 실무 연결·최신 동향\n- 캠퍼스: 접속–분배 구간에 RSTP/MSTP + LACP, 접속 포트는 엣지 + BPDU 가드가 기본. 장애 사례 다수가 \"누군가 꽂은 소형 스위치\"와 \"단방향 광링크\"에서 시작된다.\n- 데이터센터: 리프–스파인 L3 Clos + ECMP로 STP를 없애고, 서버 이중 연결은 EVPN 멀티호밍(RFC 7432의 이더넷 세그먼트, ESI-LAG)으로 MC-LAG를 대체하는 흐름이다. 쿠버네티스 노드는 리눅스 bonding(mode 802.3ad, xmit_hash_policy layer3+4)으로 LACP를 맞춘다.\n\n> 기술사 포인트: 루프 문제(TTL 없음) → 선출 4단계를 예시 토폴로지 표로 추적 → 타이머 계산(20 + 2 × 15 = 50초) → RSTP 제안·합의 → 가드 3종 → LACP 해시 한계 → MC-LAG·EVPN으로의 진화를 이어 쓰면 \"왜 STP를 줄이는가\"라는 견해까지 자연스럽게 연결된다.",
 "sum": "L2 루프는 TTL이 없어 브로드캐스트 폭풍과 MAC 불안정을 일으키므로, STP는 최소 브리지 ID로 루트를 뽑고 루트 포트·지정 포트를 정해 나머지를 차단해 논리 트리를 만든다. 802.1D는 타이머 기반이라 30~50초 걸리지만 RSTP는 제안·합의와 대체 포트로 1초 내외, MSTP는 VLAN 그룹별 다중 트리로 부하를 나눈다. LACP는 흐름 해시로 링크를 묶되 불균형 한계가 있고, MC-LAG·EVPN 멀티호밍과 L3 Clos가 STP 의존을 줄이는 방향이다.",
 "essay": {
  "q": "L2 이중화에 대하여 가. L2 루프의 문제와 STP의 루트 브리지·포트 역할 선출 절차 나. STP·RSTP·MSTP 비교(수렴 시간과 원리) 다. 링크 집성(LACP)과 MC-LAG, 데이터센터에서 STP를 대체하는 방향",
  "intro": "이중화 링크는 가용성의 전제지만 L2에서는 루프가 되므로, 루프 없는 논리 트리와 모든 링크 활용이라는 상충 목표를 어떻게 푸는지가 L2 설계의 핵심이다.",
  "body": [
   "L2 루프: TTL 없음, 브로드캐스트 폭풍·MAC 플래핑·중복 프레임",
   "STP 선출 4단계(루트 브리지·루트 포트·지정 포트·차단)와 BPDU 비교 순서, 예시 토폴로지 추적",
   "포트 상태·타이머(50초)와 RSTP 제안·합의·대체 포트, MSTP 인스턴스, BPDU·루트·루프 가드",
   "LACP 흐름 해시와 불균형·코끼리 흐름 한계, MC-LAG(vPC·DRNI), L3 Clos ECMP·EVPN 멀티호밍"
  ],
  "concl": "STP는 접속 계층의 안전장치로 남기되, 링크 활용과 장애 범위 축소를 위해 L3 Clos와 EVPN 멀티호밍으로 L2 도메인을 최소화하는 것이 바람직하다.",
  "kw": [
   "브로드캐스트 폭풍",
   "루트 브리지",
   "BPDU",
   "루트 포트",
   "RSTP",
   "MSTP",
   "BPDU 가드",
   "LACP",
   "MC-LAG"
  ]
 },
 "rel": [
  "dc-switching-vlan",
  "ad-dc-fabric",
  "dc-ethernet"
 ]
}
);
