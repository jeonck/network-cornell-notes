/* 네트워크 코넬 노트 데이터 (dc3) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "dc-flow-arq",
 "s": "dc",
 "area": "데이터링크·LAN",
 "title": "흐름 제어와 ARQ",
 "kw": [
  "정지-대기",
  "슬라이딩 윈도",
  "Go-Back-N",
  "선택적 재전송",
  "이용률 U=1/(1+2a)",
  "순서 번호 공간",
  "피기배킹",
  "HARQ"
 ],
 "cues": [
  [
   "흐름 제어와 오류 제어(ARQ)는 각각 무엇을 막으며 어떻게 결합되는가?",
   "흐름 제어는 빠른 송신 측이 느린 수신 측 버퍼를 넘치게 하는 것을 막는 속도 조절(수신 측이 허용량·윈도를 알려 줌)이고, 오류 제어(ARQ, Automatic Repeat reQuest)는 손실·손상 프레임을 검출(CRC)·확인 응답(ACK/NAK)·타임아웃·재전송으로 복구하는 기능이다. 실제 프로토콜은 순서 번호와 윈도라는 같은 장치로 둘을 동시에 구현한다(HDLC, TCP)."
  ],
  [
   "정지-대기 ARQ의 이용률 공식과 a의 의미는? 위성·장거리 링크에서 문제는?",
   "U = Tf/(Tf+2Tp) = 1/(1+2a), a = Tp/Tf = 전파 지연/프레임 전송 시간(= 비트 단위 링크 길이/프레임 길이). 10 Mb/s·2,000 km·1,000 B 프레임이면 Tf=0.8 ms, Tp=10 ms, a=12.5로 U≈3.8%에 불과하다. 대역폭-지연 곱(BDP)이 큰 링크일수록 ACK를 기다리는 시간이 지배해 파이프가 비므로 슬라이딩 윈도가 필요하다."
  ],
  [
   "슬라이딩 윈도에서 링크를 꽉 채우려면 윈도 크기가 얼마여야 하는가?",
   "첫 프레임의 ACK가 돌아오는 시간(Tf+2Tp) 동안 계속 보낼 수 있어야 하므로 W ≥ 1+2a(프레임 단위), 즉 W·L ≥ BDP + L. 무손실 이용률은 U = min(1, W/(1+2a)). 위 예(a=12.5)에서는 W ≥ 26이 필요하므로 3비트 순서 번호(W≤7)로는 U≈27%에 그친다. 그래서 HDLC 확장 모드(7비트), TCP 윈도 스케일링이 생겼다."
  ],
  [
   "Go-Back-N과 선택적 재전송(SR)의 동작 차이와 장단점은?",
   "GBN: 수신 창 1, 순서가 틀린 프레임은 버리고 누적 ACK, 타임아웃 시 기준 프레임부터 그 뒤를 모두 재전송 → 수신 측 단순·버퍼 불필요, 오류율·BDP가 크면 대역폭 낭비. SR: 수신 측이 순서 밖 프레임을 버퍼링하고 개별 ACK(또는 NAK/SREJ), 손실 프레임만 재전송 → 효율 높음(U≈1−p), 수신 버퍼·재정렬·타이머가 프레임별로 필요해 복잡하다."
  ],
  [
   "k비트 순서 번호에서 GBN과 SR의 최대 윈도 크기가 다른 이유는?",
   "ACK가 모두 손실된 최악의 경우 송신 측은 옛 프레임 0..W−1을 재전송하는데, 수신 측의 새 수신 창과 번호가 겹치면 옛 프레임을 새 것으로 오인한다. GBN은 수신 창이 1개(다음 번호 W mod 2ᵏ)뿐이라 W ≤ 2ᵏ−1이면 안전하고, SR은 수신 창이 W개이므로 옛 창과 새 창이 겹치지 않으려면 2W ≤ 2ᵏ, 즉 W ≤ 2ᵏ⁻¹이다(k=3: GBN 7, SR 4)."
  ],
  [
   "오늘날 ARQ는 어디에 어떤 형태로 남아 있는가?",
   "① TCP: 누적 ACK(GBN 성격)+순서 밖 세그먼트 버퍼링·SACK(SR 성격)+빠른 재전송, 흐름 제어는 rwnd ② 이동통신: MAC 계층 HARQ(여러 개의 병렬 정지-대기 프로세스+소프트 컴바이닝, LTE FDD 8개·NR 최대 16개)와 RLC AM의 ARQ 이중 구조 ③ Wi-Fi: 블록 ACK(SR형) ④ 데이터센터 RDMA: RoCEv2는 GBN, 최신 NIC·UEC는 선택적 재전송 쪽으로 이동."
  ]
 ],
 "notes": "## 1. 개념\n- **흐름 제어(Flow Control)**: 송신 속도를 수신 측 처리·버퍼 능력에 맞추는 기능. 수신 측이 \"몇 개까지 더 받을 수 있다\"(윈도, RNR)를 알린다.\n- **오류 제어(Error Control)**: 손상(CRC 검출)·손실 프레임을 재전송으로 복구. 자동 재전송 요구(ARQ, Automatic Repeat reQuest)의 4요소 = 오류 검출 + 확인 응답(ACK/NAK) + 타임아웃 + 재전송, 그리고 중복 판별을 위한 **순서 번호**.\n- 정지-대기 → 슬라이딩 윈도(GBN·SR)로 진화한 이유는 단 하나, **대역폭-지연 곱(BDP)** 동안 파이프를 채우기 위해서다.\n\n## 2. 이용률 공식\n- a = Tp/Tf (전파 지연 ÷ 프레임 전송 시간). 첫 프레임 송신 시작부터 ACK 수신까지 1+2a(프레임 시간 단위, ACK 크기·처리 시간 무시).\n\n| 방식 | 무손실 U | 프레임 오류율 p | 수신 창 | 최대 W(k비트) |\n|---|---|---|---|---|\n| 정지-대기 | 1/(1+2a) | (1−p)/(1+2a) | 1 | 1 (번호 0/1) |\n| Go-Back-N | min(1, W/(1+2a)) | W≥1+2a일 때 (1−p)/(1+2ap) | 1 | 2ᵏ−1 |\n| 선택적 재전송 | min(1, W/(1+2a)) | W≥1+2a일 때 1−p | W | 2ᵏ⁻¹ |\n\n~~~python\n# 정지-대기 vs 슬라이딩 윈도 효율: 링크 10 Mb/s, 거리 2000 km, 프레임 1000 B\nR, d, v, L = 10e6, 2000e3, 2e8, 1000 * 8\nTf, Tp = L / R, d / v\na = Tp / Tf\nprint(f'Tf={Tf*1e3:.1f} ms, Tp={Tp*1e3:.1f} ms, a={a}')   # → Tf=0.8 ms, Tp=10.0 ms, a=12.5\n\ndef u_gbn(W, a, p):\n    if W >= 1 + 2 * a:\n        return (1 - p) / (1 + 2 * a * p)\n    return W * (1 - p) / ((1 + 2 * a) * (1 - p + W * p))\n\ndef u_sr(W, a, p):\n    return (1 - p) if W >= 1 + 2 * a else W * (1 - p) / (1 + 2 * a)\n\nprint(f'정지-대기 U={1 / (1 + 2 * a):.4f}')          # → 정지-대기 U=0.0385\nfor W in (7, 26):\n    print(f'W={W}: 무손실 U={min(1, W / (1 + 2 * a)):.3f}, '\n          f'p=0.01 GBN={u_gbn(W, a, 0.01):.3f} SR={u_sr(W, a, 0.01):.3f}')\n# → W=7: 무손실 U=0.269, p=0.01 GBN=0.251 SR=0.267\n# → W=26: 무손실 U=1.000, p=0.01 GBN=0.792 SR=0.990\nprint('파이프를 채우는 최소 W =', int(1 + 2 * a))     # → 파이프를 채우는 최소 W = 26\n~~~\n\n## 3. GBN·SR 동작과 손실 주입 시뮬레이션\n- **GBN**: 송신 창 W, 수신 창 1. 수신 측은 기대 번호만 받고 나머지는 폐기 후 누적 ACK(중복 ACK). 기준(base) 프레임 타이머 하나만 두고 만료 시 base부터 전부 재전송.\n- **SR**: 수신 측이 순서 밖 프레임을 버퍼링하고 개별 ACK. 프레임별 타이머, 손실 프레임만 재전송. 수신 측은 빈칸이 메워지면 상위로 순서대로 전달.\n- 아래는 슬롯 단위(1슬롯=Tf, RTT=1+2a=26슬롯) 시뮬레이션. 데이터 프레임을 p=1%로 버린다.\n\n~~~python\nimport random\n\ndef simulate(proto, N, W, rtt, p, seed=7):\n    rng = random.Random(seed)\n    t = base = nxt = sends = expected = 0\n    last_sent, acked, events = [None] * N, [False] * N, []\n    while base < N:\n        for ev in [e for e in events if e[0] == t]:     # ① 도착한 ACK\n            events.remove(ev)\n            if proto == 'GBN':\n                base = max(base, ev[1])                  # 누적 ACK\n            else:\n                acked[ev[1]] = True\n                while base < N and acked[base]:\n                    base += 1\n        if base >= N:\n            break\n        k = None                                         # ② 보낼 프레임 선택\n        if proto == 'GBN':\n            if last_sent[base] is not None and last_sent[base] + rtt <= t:\n                nxt = base                               # Go-Back-N\n        else:\n            for i in range(base, min(base + W, nxt)):\n                if not acked[i] and last_sent[i] + rtt <= t:\n                    k = i; break                         # 만료 프레임만 재전송\n        if k is None and nxt < min(base + W, N):\n            k, nxt = nxt, nxt + 1\n        if k is not None:                                # ③ 전송(손실 p)\n            sends += 1; last_sent[k] = t\n            if rng.random() >= p:\n                if proto == 'GBN':\n                    expected += (k == expected)\n                    events.append((t + rtt, expected))\n                else:\n                    events.append((t + rtt, k))\n        t += 1\n    return N / t, sends\n\nfor W in (7, 26, 52):\n    g, gs = simulate('GBN', 20000, W, 26, 0.01)\n    s, ss = simulate('SR', 20000, W, 26, 0.01)\n    print(f'W={W}: GBN U={g:.3f} (전송 {gs}) / SR U={s:.3f} (전송 {ss})')\n# → W=7: GBN U=0.256 (전송 21477) / SR U=0.257 (전송 20206)\n# → W=26: GBN U=0.790 (전송 25278) / SR U=0.824 (전송 20206)\n# → W=52: GBN U=0.790 (전송 25278) / SR U=0.983 (전송 20206)\nassert simulate('GBN', 2000, 26, 26, 0.0)[0] > 0.98\n~~~\n\n- 읽는 법: GBN은 손실 1회마다 RTT만큼의 프레임을 다시 보내 전송 수가 약 26% 늘고 U≈0.79(식 0.792와 일치). SR은 재전송이 손실 수만큼(≈1%)뿐이지만, W=1+2a로는 손실 프레임이 창을 막아 U=0.82에 그치고, **W≈2(1+2a)** 로 키워야 식의 1−p에 근접한다 → SR은 수신 버퍼도 그만큼 필요.\n\n## 4. 순서 번호 공간과 윈도 제약\n~~~python\n# 최악: 0..W-1을 보냈고 ACK가 전부 손실 → 옛 프레임 재전송이 새 수신 창과 겹치면 오인\ndef ambiguous(proto, k, W):\n    M = 2 ** k\n    old = {i % M for i in range(W)}\n    new = {W % M} if proto == 'GBN' else {(W + i) % M for i in range(W)}\n    return bool(old & new)\n\nfor k in (2, 3, 7):\n    gbn = max(W for W in range(1, 2 ** k + 1) if not ambiguous('GBN', k, W))\n    sr = max(W for W in range(1, 2 ** k + 1) if not ambiguous('SR', k, W))\n    print(f'k={k}: GBN 최대 W={gbn}, SR 최대 W={sr}')\n    assert gbn == 2 ** k - 1 and sr == 2 ** (k - 1)\n# → k=2: GBN 최대 W=3, SR 최대 W=2\n# → k=3: GBN 최대 W=7, SR 최대 W=4\n# → k=7: GBN 최대 W=127, SR 최대 W=64\n~~~\n\n- **피기배킹**: 양방향 데이터가 있을 때 ACK 번호를 역방향 데이터 프레임 헤더(HDLC I 프레임의 N(R), TCP의 ACK 필드)에 실어 보내 제어 프레임 수를 줄인다. 대가는 ACK 지연 → 지연 ACK 타이머로 상한을 둔다.\n- **타임아웃**: RTT보다 짧으면 불필요한 재전송(중복), 길면 복구 지연. 링크 계층은 RTT가 고정적이라 상수, TCP는 RTT 변동이 커 SRTT·RTTVAR로 RTO를 적응 계산한다.\n- **NAK/REJ/SREJ**: 수신 측이 빈칸을 발견하면 타임아웃을 기다리지 않고 즉시 재전송을 요구(HDLC REJ=GBN, SREJ=SR).\n\n## 5. 실무 연결·최신 동향\n- **TCP**: 누적 ACK·중복 ACK 3개 빠른 재전송(GBN적)+순서 밖 버퍼링·SACK(SR적) 혼합. 32비트 순서 번호와 윈도 스케일(최대 2³⁰ 바이트) → BDP가 큰 경로에서 윈도 제약을 푼 것이 이 토픽의 W≥1+2a 문제와 같다.\n- **이동통신 HARQ**: 정지-대기 프로세스를 여러 개 병렬로 돌려 파이프를 채운다(LTE FDD 8개, NR 최대 16개). FEC+재전송 결합(Chase combining·IR)이라 \"재전송이 버려지지 않는\" ARQ. 그 위에 RLC AM의 SR형 ARQ가 이중으로 있다.\n- **RDMA**: RoCEv2 NIC의 기본 복구는 GBN이라 손실 하나에 큰 재전송 → 무손실 패브릭(PFC)에 의존. 손실 허용형 선택적 재전송은 AI 클러스터 네트워크 토픽에서 다룬다.\n\n> 기술사 포인트: 공식(U=1/(1+2a), W≥1+2a, 2ᵏ−1·2ᵏ⁻¹)만 쓰지 말고 수치 예(a=12.5 → 3.8%)와 시퀀스 다이어그램(손실 후 GBN 재전송 범위 vs SR)을 함께 그리고, \"BDP를 채우는 것이 본질, TCP·HARQ가 그 현대판\"으로 견해를 맺는다.",
 "sum": "흐름 제어는 수신 측 능력에 송신 속도를 맞추고 ARQ는 검출·ACK·타임아웃·재전송으로 오류를 복구하며, 둘 다 순서 번호와 윈도로 구현된다. 정지-대기는 U=1/(1+2a)로 BDP가 크면 비효율적이므로 W≥1+2a의 슬라이딩 윈도가 필요하고, GBN(수신 창 1, W≤2ᵏ−1)은 단순하지만 오류 시 낭비가 크며 SR(W≤2ᵏ⁻¹)은 효율이 높은 대신 버퍼·타이머가 복잡하다.",
 "essay": {
  "q": "데이터링크 계층의 오류 제어에 대하여 가. 정지-대기 ARQ의 이용률 유도와 한계 나. Go-Back-N과 선택적 재전송 ARQ의 동작 비교 및 k비트 순서 번호에서의 윈도 크기 제약 다. 슬라이딩 윈도 원리가 TCP와 이동통신 HARQ에 적용된 방식",
  "intro": "ARQ는 오류 검출·확인 응답·타임아웃·재전송으로 신뢰성을 만들고, 그 효율은 대역폭-지연 곱(a=Tp/Tf)을 얼마나 채우느냐로 결정된다.",
  "body": [
   "정지-대기: 사이클 Tf+2Tp → U=1/(1+2a), 오류 시 (1−p)/(1+2a). 예: a=12.5면 3.8% → 장거리·고속 링크에서 부적합",
   "슬라이딩 윈도: W≥1+2a면 U=1, GBN(수신 창 1, 누적 ACK, base부터 재전송, U=(1−p)/(1+2ap)) vs SR(버퍼링·개별 ACK, U≈1−p) 비교표와 시퀀스 다이어그램",
   "윈도 제약: ACK 전부 손실 시 옛 프레임 오인 → GBN W≤2ᵏ−1, SR W≤2ᵏ⁻¹(k=3: 7과 4), 피기배킹·NAK(REJ/SREJ)",
   "TCP: 32비트 순서 번호·윈도 스케일·누적 ACK+SACK 혼합, rwnd 흐름 제어 / HARQ: 병렬 정지-대기(LTE 8, NR 최대 16)+소프트 컴바이닝, RLC ARQ 이중 구조"
  ],
  "concl": "ARQ 선택은 오류율·BDP·수신 측 자원의 트레이드오프이며, 고속·장거리화로 SR형 선택적 복구와 FEC 결합(HARQ)이 표준이 되었고 데이터센터 RDMA도 같은 길을 가고 있다.",
  "kw": [
   "1/(1+2a)",
   "대역폭-지연 곱",
   "Go-Back-N",
   "선택적 재전송",
   "2ᵏ−1",
   "2ᵏ⁻¹",
   "피기배킹",
   "HARQ",
   "SACK"
  ]
 },
 "rel": [
  "dc-error-control",
  "ip-tcp-flow",
  "dc-hdlc-ppp"
 ]
},
{
 "id": "dc-hdlc-ppp",
 "s": "dc",
 "area": "데이터링크·LAN",
 "title": "HDLC와 PPP",
 "kw": [
  "HDLC",
  "NRM·ARM·ABM",
  "I·S·U 프레임",
  "비트 스터핑",
  "PPP",
  "LCP·NCP",
  "PAP·CHAP",
  "PPPoE"
 ],
 "cues": [
  [
   "HDLC의 스테이션 유형, 링크 구성, 동작 모드를 정리하면?",
   "스테이션: 주국(Primary, 명령 송신)·종국(Secondary, 응답)·복합국(Combined, 둘 다). 구성: 불평형(주국 1+종국 다수, 점대점·멀티포인트)·평형(복합국 2개, 점대점). 모드: NRM(정규 응답, 종국은 주국 허락(폴) 후에만 송신, 멀티드롭 폴링)·ARM(비동기 응답, 종국이 허락 없이 송신 가능, 거의 안 씀)·ABM(비동기 평형, 복합국끼리 대등, LAPB·LAPD·PPP 계열의 기반)."
  ],
  [
   "HDLC 프레임 구조와 각 필드의 역할은?",
   "플래그(01111110, 프레임 경계·동기) | 주소(8비트 또는 확장, NRM에서 종국 식별) | 제어(8비트, 확장 모드 16비트: 프레임 종류·N(S)·N(R)·P/F) | 정보(가변) | FCS(CRC-16 또는 CRC-32) | 플래그. 연속 프레임은 플래그를 공유할 수 있고, 투명성은 비트 스터핑으로 확보한다."
  ],
  [
   "I·S·U 프레임은 각각 무엇이며 S 프레임 네 가지는?",
   "I(정보): 데이터 + N(S)·N(R)로 피기배킹 ACK, 첫 비트 0. S(감독): 흐름·오류 제어 전용, 첫 비트 10 — RR(수신 준비, ACK), RNR(수신 불가, 흐름 정지), REJ(N(R)부터 전부 재전송=GBN), SREJ(N(R) 하나만 재전송=SR). U(비번호): 링크 관리, 첫 비트 11 — SABM/SNRM(모드 설정), UA(확인), DISC(해제), DM, FRMR, UI(비번호 정보, PPP가 사용)."
  ],
  [
   "비트 스터핑과 바이트 스터핑의 원리와 차이는?",
   "비트 스터핑(HDLC 동기 전송): 송신 측이 데이터에서 1이 5개 연속되면 무조건 0을 삽입, 수신 측은 11111 뒤의 0을 제거 → 데이터에 플래그(01111110)가 나타나지 않음, 비트 단위라 임의 길이 데이터 가능. 바이트 스터핑(PPP 비동기, RFC 1662): 0x7E·0x7D(및 ACCM이 지정한 제어 문자)를 0x7D + (원래 값 XOR 0x20)으로 바꿈 → 바이트 지향 UART에 적합하지만 최악 2배 팽창."
  ],
  [
   "PPP의 링크 수립 단계와 LCP·NCP·인증의 역할은?",
   "Dead → Establish(LCP Configure-Request/Ack로 MRU·인증 방식·매직 넘버·ACCM·압축 협상) → Authenticate(PAP 또는 CHAP) → Network(NCP: IPCP로 IPv4 주소·DNS, IPv6CP로 인터페이스 ID 협상) → Open(데이터) → Terminate. LCP는 링크 자체, NCP는 상위 프로토콜마다 하나씩 있어 다중 프로토콜을 지원한다."
  ],
  [
   "PAP와 CHAP의 차이, PPPoE의 동작과 MTU 1492의 이유는?",
   "PAP: 2-way, ID·비밀번호를 평문으로 전송, 재생 공격에 취약. CHAP(RFC 1994): 3-way, 서버의 무작위 챌린지에 MD5(ID‖비밀‖챌린지) 응답, 비밀은 회선에 안 나가고 주기적 재인증 가능(단 MD5·공유 비밀 한계). PPPoE(RFC 2516): Discovery(PADI→PADO→PADR→PADS, EtherType 0x8863)로 세션 ID를 받고 Session(0x8864)에서 PPP 프레임을 이더넷에 싣는다. PPPoE 헤더 6B+PPP 프로토콜 2B로 1500−8=1492."
  ]
 ],
 "notes": "## 1. 개념\n- **HDLC(High-level Data Link Control)**: IBM SDLC를 ISO가 일반화한 비트 지향 동기식 데이터링크 프로토콜(현재 ISO/IEC 13239). LAPB(X.25), LAPD(ISDN D채널), LAPF(프레임 릴레이), LAPM(V.42 모뎀), PPP 프레이밍이 모두 HDLC 계열이다.\n- **PPP(Point-to-Point Protocol, RFC 1661)**: 점대점 링크에서 여러 네트워크 계층 프로토콜을 실어 나르는 표준. HDLC 유사 프레이밍(RFC 1662)+LCP+인증+NCP로 구성. 기본은 **재전송 없는 비번호(UI) 전송**으로, 오류 복구는 상위(TCP)에 맡긴다.\n\n## 2. HDLC 구조\n| 구분 | 종류 | 설명 |\n|---|---|---|\n| 스테이션 | 주국·종국·복합국 | 명령(주국) / 응답(종국) / 둘 다(복합국) |\n| 링크 구성 | 불평형·평형 | 주국 1+종국 n(멀티포인트 가능) / 복합국 2개 |\n| 동작 모드 | NRM | 종국은 주국 폴(P=1)을 받아야 송신, 멀티드롭 폴링 |\n| 동작 모드 | ARM | 종국이 허락 없이 송신(불평형), 실사용 드묾 |\n| 동작 모드 | ABM | 복합국끼리 대등하게 송신, LAPB·LAPD의 기반 |\n\n~~~text\n| Flag     | Address | Control       | Information | FCS        | Flag     |\n| 01111110 | 8비트+  | 8 또는 16비트 | 가변        | 16/32비트  | 01111110 |\nControl(모듈로 8, 비트1이 먼저 전송):\n I : 0 | N(S) 3 | P/F | N(R) 3\n S : 1 0 | S S (RR·RNR·REJ·SREJ) | P/F | N(R) 3\n U : 1 1 | M M | P/F | M M M     (SABM·SNRM·UA·DISC·DM·FRMR·UI ...)\n~~~\n\n- P/F 비트: 명령에서는 Poll(응답 요구), 응답에서는 Final(마지막 응답). NRM 폴링과 체크포인트 복구의 핵심.\n- 확장 모드(SABME 등)는 제어 필드 16비트·7비트 순서 번호(W≤127) → 위성처럼 a가 큰 링크용.\n\n~~~python\n# HDLC 제어 필드(모듈로 8) 해석: 비트1(LSB)이 먼저 전송됨\nS_NAMES = {0: 'RR', 1: 'RNR', 2: 'REJ', 3: 'SREJ'}\nU_NAMES = {0x2F: 'SABM', 0x6F: 'SABME', 0x83: 'SNRM', 0x43: 'DISC',\n           0x63: 'UA', 0x0F: 'DM', 0x87: 'FRMR', 0x03: 'UI'}\n\ndef parse(c):\n    pf = c >> 4 & 1\n    if c & 1 == 0:\n        return f'I  N(S)={c >> 1 & 7} N(R)={c >> 5 & 7} P/F={pf}'\n    if c & 3 == 1:\n        return f'S  {S_NAMES[c >> 2 & 3]} N(R)={c >> 5 & 7} P/F={pf}'\n    return f'U  {U_NAMES.get(c & ~0x10, \"?\")} P/F={pf}'\n\n# ABM 연결 수립 → 데이터 교환 → 오류 복구 → 해제 추적\nfor c in (0x3F, 0x73, 0x00, 0x22, 0x41, 0x49, 0x53):\n    print(f'0x{c:02X} → {parse(c)}')\n# → 0x3F → U  SABM P/F=1\n# → 0x73 → U  UA P/F=1\n# → 0x00 → I  N(S)=0 N(R)=0 P/F=0\n# → 0x22 → I  N(S)=1 N(R)=1 P/F=0\n# → 0x41 → S  RR N(R)=2 P/F=0\n# → 0x49 → S  REJ N(R)=2 P/F=0\n# → 0x53 → U  DISC P/F=1\nassert parse(0x03).startswith('U  UI')      # PPP의 제어 필드 0x03 = UI\n~~~\n\n## 3. 투명성: 비트 스터핑 vs 바이트 스터핑\n~~~python\nFLAG = '01111110'\n\ndef stuff(bits):\n    out, run = [], 0\n    for b in bits:\n        out.append(b)\n        run = run + 1 if b == '1' else 0\n        if run == 5:\n            out.append('0'); run = 0          # 1이 5개면 0 삽입\n    return ''.join(out)\n\ndef destuff(bits):\n    out, run, i = [], 0, 0\n    while i < len(bits):\n        out.append(bits[i])\n        run = run + 1 if bits[i] == '1' else 0\n        if run == 5:\n            i += 1; run = 0                   # 뒤따르는 0 제거\n        i += 1\n    return ''.join(out)\n\ndata = '0111111111111100' + FLAG              # 데이터 안에 플래그 모양\ntx = stuff(data)\nprint(tx, len(tx) - len(data))                # → 011111011111011100011111010 3\nassert FLAG not in tx and destuff(tx) == data\n~~~\n\n~~~python\n# PPP(RFC 1662) 비동기 프레이밍: FCS-16 + 바이트 스터핑(0x7E/0x7D/제어문자 → 0x7D, x^0x20)\nimport struct\n\ndef fcs16(data, fcs=0xFFFF):                  # CRC-16/X.25 (반사 다항식 0x8408)\n    for byte in data:\n        fcs ^= byte\n        for _ in range(8):\n            fcs = (fcs >> 1) ^ 0x8408 if fcs & 1 else fcs >> 1\n    return fcs\n\nassert fcs16(b'123456789') ^ 0xFFFF == 0x906E  # 표준 검사값\n\ndef escape(data, accm=0xFFFFFFFF):             # 기본 ACCM: 0x00~0x1F 모두 이스케이프\n    out = bytearray()\n    for b in data:\n        if b in (0x7E, 0x7D) or (b < 0x20 and accm >> b & 1):\n            out += bytes([0x7D, b ^ 0x20])\n        else:\n            out.append(b)\n    return bytes(out)\n\ndef unescape(data):\n    out, it = bytearray(), iter(data)\n    for b in it:\n        out.append(next(it) ^ 0x20 if b == 0x7D else b)\n    return bytes(out)\n\nbody = b'\\xff\\x03' + struct.pack('!H', 0x0021) + bytes([0x45, 0x7E, 0x11, 0x7D])\nbody += struct.pack('<H', fcs16(body) ^ 0xFFFF)     # 주소 FF·제어 03·IPv4(0x0021)·FCS\nwire = b'\\x7e' + escape(body) + b'\\x7e'\nprint(body.hex(' '))   # → ff 03 00 21 45 7e 11 7d e9 7e\nprint(wire.hex(' '))   # → 7e ff 7d 23 7d 20 21 45 7d 5e 7d 31 7d 5d e9 7d 5e 7e\nrx = unescape(wire[1:-1])\nprint(hex(fcs16(rx)))  # → 0xf0b8  (정상 프레임의 FCS 잔여값)\nassert rx == body\n~~~\n\n- 10바이트 본문이 16바이트로 팽창(FCS 바이트 0x7E까지 이스케이프). LCP로 ACCM을 0으로 협상하면 제어 문자 이스케이프를 끌 수 있다. 동기 링크(SONET 위 PPP, RFC 2615)에서는 비트 스터핑 대신 옥텟 스터핑을 쓴다.\n\n## 4. PPP 구성 요소\n| 단계·요소 | 역할 | 비고 |\n|---|---|---|\n| LCP | 링크 수립·종료·품질, MRU·인증·매직 넘버(루프 검출)·ACCM·PFC/ACFC 압축 협상 | Echo-Request로 생존 확인 |\n| 인증 | PAP(2-way, 평문) / CHAP(3-way 챌린지-응답, MD5, 주기적 재인증) / EAP | 기업망은 RADIUS 연동 |\n| NCP | IPCP(IPv4 주소·DNS), IPv6CP(인터페이스 ID), 기타 프로토콜별 | 프로토콜 필드로 다중화 |\n| PPPoE | Discovery(PADI·PADO·PADR·PADS·PADT, 0x8863) → Session(0x8864) | MTU 1492, MSS 클램핑 필요 |\n\n## 5. 실무 연결·오늘날 쓰임\n- **PPPoE**: 가입자 단위 인증·과금·세션 관리가 필요한 FTTH·DSL 접속망에서 BRAS/BNG가 종단한다. 1492 MTU 때문에 TCP MSS 클램핑(1452)이 표준 운영 항목이며, RFC 4638로 1500 MTU(베이비 점보) 협상도 가능하다. 리눅스는 pppd·rp-pppoe·커널 PPPoE 모듈로 처리.\n- **HDLC 계열의 잔존**: Cisco 직렬 인터페이스 기본 캡슐화(독자 HDLC, 프로토콜 필드 추가), LAPD·LAPB, 위성·산업 제어 링크. HDLC의 I·S·U, REJ·SREJ, P/F 개념은 이동통신 RLC·LAPDm, 블루투스 L2CAP 재전송 모드에 그대로 남아 있다.\n- 기술사 관점 대비: HDLC는 **신뢰성(재전송)을 링크에서**, PPP는 **링크는 단순 전달·신뢰성은 종단에서**(종단 간 원칙) — 오류율 낮은 광링크 시대에 후자가 이긴 이유를 설명할 수 있어야 한다.\n\n> 기술사 포인트: 컴시응 134회처럼 HDLC가 나오면 ①스테이션·구성·모드 표 ②프레임 구조 그림 ③I·S·U와 S 프레임 4종(REJ=GBN, SREJ=SR) ④비트 스터핑 예시 순으로 쓰고, PPP·PPPoE로 \"오늘날 쓰임\"을 연결해 차별화한다.",
 "sum": "HDLC는 플래그·주소·제어·FCS로 구성된 비트 지향 프로토콜로, 주국·종국·복합국과 NRM·ARM·ABM 모드, I·S·U 프레임(REJ=GBN, SREJ=SR)으로 흐름·오류 제어를 수행하고 비트 스터핑으로 투명성을 확보한다. PPP는 HDLC 유사 프레이밍(바이트 스터핑)에 LCP·인증(PAP/CHAP)·NCP를 더해 다중 프로토콜 점대점 링크를 만들며, PPPoE로 오늘날 가입자 접속망에서 쓰인다.",
 "essay": {
  "q": "HDLC(High-level Data Link Control)에 대하여 가. 스테이션 유형, 링크 구성, 동작 모드 나. 프레임 구조와 I·S·U 프레임의 기능 다. 비트 스터핑의 원리와 PPP 바이트 스터핑과의 비교 라. PPP·PPPoE로의 발전과 오늘날의 쓰임",
  "intro": "HDLC는 SDLC에서 유래한 ISO 표준 비트 지향 데이터링크 프로토콜로, LAPB·LAPD·PPP 등 대부분의 점대점 링크 프로토콜의 원형이다.",
  "body": [
   "주국·종국·복합국, 불평형·평형 구성, NRM(폴링)·ARM·ABM(대등) 비교표",
   "프레임: 플래그 01111110·주소·제어(N(S)·N(R)·P/F)·정보·FCS(CRC-16/32), I(피기배킹 ACK)·S(RR·RNR·REJ·SREJ)·U(SABM·UA·DISC·UI)",
   "비트 스터핑: 1이 5개 연속 시 0 삽입 → 플래그 모방 방지, 예시 비트열 / PPP 바이트 스터핑: 0x7D + x XOR 0x20, ACCM, 최악 2배 팽창",
   "PPP: LCP→인증(PAP 평문 2-way vs CHAP 챌린지 3-way)→NCP(IPCP·IPv6CP), 재전송 없는 UI 전송 / PPPoE: PADI·PADO·PADR·PADS, 0x8863·0x8864, MTU 1492와 MSS 클램핑"
  ],
  "concl": "링크 계층 재전송(HDLC)에서 종단 간 신뢰성(PPP+TCP)으로의 이동은 저오류 광링크 시대의 합리적 선택이며, HDLC의 제어 개념은 이동통신 RLC·블루투스에 계속 살아 있다.",
  "kw": [
   "NRM",
   "ABM",
   "비트 스터핑",
   "P/F",
   "REJ",
   "SREJ",
   "LCP",
   "CHAP",
   "PPPoE"
  ]
 },
 "rel": [
  "dc-flow-arq",
  "dc-error-control",
  "ad-wan-sdwan"
 ]
},
{
 "id": "dc-mac",
 "s": "dc",
 "area": "데이터링크·LAN",
 "title": "매체 접근 제어(MAC)",
 "kw": [
  "ALOHA",
  "CSMA 지속 방식",
  "CSMA/CD",
  "최소 프레임 크기",
  "이진 지수 백오프",
  "CSMA/CA",
  "토큰 패싱",
  "CDMA"
 ],
 "cues": [
  [
   "MAC 방식의 3대 분류와 대표 기술은?",
   "① 경쟁(랜덤 접근): ALOHA·슬롯 ALOHA·CSMA·CSMA/CD(유선 이더넷)·CSMA/CA(무선 LAN) — 저부하에서 지연이 작고 분산적이지만 고부하에서 충돌로 효율 저하 ② 제어 접근: 예약·폴링·토큰 패싱 — 결정적 지연, 제어 오버헤드·단일 장애점 ③ 채널화: FDMA·TDMA·CDMA(·OFDMA) — 자원을 미리 나눠 충돌이 없지만 유휴 자원이 낭비된다."
  ],
  [
   "순수 ALOHA 18.4%와 슬롯 ALOHA 36.8%는 어떻게 유도되는가?",
   "프레임 시도가 포아송(평균 G/프레임 시간)이라 가정하면 k개 발생 확률은 Gᵏe⁻ᴳ/k!. 순수 ALOHA는 취약 구간이 2T이므로 성공 확률 e⁻²ᴳ, 처리율 S=Ge⁻²ᴳ, dS/dG=0에서 G=0.5, S=1/(2e)≈0.184. 슬롯 ALOHA는 슬롯 경계에서만 송신해 취약 구간이 T로 줄어 S=Ge⁻ᴳ, G=1에서 S=1/e≈0.368."
  ],
  [
   "CSMA의 1-지속·비지속·p-지속 방식의 차이는?",
   "1-지속: 채널이 바쁘면 계속 감지하다 비는 즉시 송신 → 지연 작지만 대기자가 여럿이면 동시에 송신해 충돌(이더넷 CSMA/CD). 비지속: 바쁘면 무작위 시간 후 다시 감지 → 충돌 감소, 저부하에서 유휴 낭비·지연 증가. p-지속: 슬롯 채널에서 비면 확률 p로 송신, 1−p로 다음 슬롯 대기 → 둘의 절충, p를 스테이션 수에 맞춰야 한다."
  ],
  [
   "CSMA/CD의 최소 프레임 크기는 왜 필요하며 어떻게 계산하는가?",
   "송신 측은 송신 중에만 충돌을 감지하므로 가장 먼 스테이션까지 갔다 오는 왕복 시간 동안 송신이 계속돼야 한다: Tframe ≥ 2Tprop → Lmin = 2·d·R/v. 10 Mb/s 이더넷은 중계기 지연 등을 포함한 슬롯 타임 512비트(51.2 μs)=64바이트로 정했다. 속도가 10배면 같은 64바이트로 허용 거리가 1/10이 되므로 1G 반이중은 캐리어 확장(슬롯 512바이트)·프레임 버스팅을 도입했다."
  ],
  [
   "이진 지수 백오프(BEB)의 동작과 의도는?",
   "n번째 충돌 후 0~2^min(n,10)−1 슬롯 중 하나를 무작위로 골라 대기하고, 16번 연속 실패하면 상위에 오류를 보고한다. 충돌이 반복될수록(=경쟁자가 많을수록) 선택 범위를 두 배로 늘려 부하에 자동 적응한다. 대가로 공정성 문제(방금 성공한 스테이션이 유리한 capture effect)와 꼬리 지연이 생긴다."
  ],
  [
   "무선 LAN이 CSMA/CD 대신 CSMA/CA를 쓰는 이유와 동작은?",
   "① 무선 송수신기는 자기 송신 신호가 수신 신호보다 수십 dB 강해 송신 중 충돌 감지가 어렵다 ② 숨은 단말 문제로 송신 측이 수신 측의 충돌을 알 수 없다. 그래서 충돌 \"회피\": DIFS 동안 비어 있음 확인 → 무작위 백오프(경쟁 윈도) 카운트다운(바쁘면 정지) → 송신 → 수신 측 SIFS 후 ACK, 없으면 CW를 두 배로. RTS/CTS와 NAV(가상 반송파 감지)로 숨은 단말을 완화한다."
  ],
  [
   "폴링·토큰 패싱과 FDMA·TDMA·CDMA는 각각 어떤 특성이 있는가?",
   "폴링: 주국이 차례로 묻는 방식, 충돌 없음, 폴링 지연·주국 단일 장애점(블루투스 피코넷). 토큰 패싱: 토큰을 가진 스테이션만 송신, 최대 대기 시간 보장(결정적), 토큰 분실·중복 관리 필요(Token Ring·FDDI). FDMA: 주파수 분할+보호 대역, TDMA: 시간 슬롯+보호 시간·동기 필요(GSM), CDMA: 직교 부호로 같은 시간·주파수 공유, 원근 문제 때문에 정밀한 전력 제어가 필수(IS-95·WCDMA)."
  ]
 ],
 "notes": "## 1. 개념과 분류\n- 여러 스테이션이 하나의 매체(버스·무선 채널)를 공유할 때 **누가 언제 보낼지** 정하는 데이터링크 하위 계층(IEEE 802의 MAC, LLC 아래).\n- 설계 축: 저부하 지연 vs 고부하 처리율, 분산 vs 중앙 제어, 확률적 vs 결정적 지연.\n\n| 분류 | 방식 | 장점 | 단점 | 사례 |\n|---|---|---|---|---|\n| 경쟁 | ALOHA·CSMA·CSMA/CD·CSMA/CA | 분산·저부하 지연 작음 | 고부하 충돌, 확률적 지연 | 초기 이더넷, Wi-Fi |\n| 제어 | 예약·폴링·토큰 패싱 | 충돌 없음, 지연 상한 | 제어 오버헤드, 단일 장애점 | Token Ring, FDDI, 블루투스 |\n| 채널화 | FDMA·TDMA·CDMA·OFDMA | 충돌 없음, QoS 쉬움 | 유휴 자원 낭비, 동기·전력 제어 | GSM, WCDMA, LTE/5G |\n\n## 2. ALOHA 처리율 유도\n- 시도 수 ~ 포아송(G). 순수 ALOHA 취약 구간 2T → S = G·e⁻²ᴳ, 최대 1/(2e) ≈ 0.184(G=0.5). 슬롯 ALOHA 취약 구간 T → S = G·e⁻ᴳ, 최대 1/e ≈ 0.368(G=1).\n\n~~~python\nimport math, random\nrandom.seed(3)\n\npure = lambda G: G * math.exp(-2 * G)\nslot = lambda G: G * math.exp(-G)\nGs = [i / 1000 for i in range(1, 3001)]\ngp, gs = max(Gs, key=pure), max(Gs, key=slot)\nprint(f'순수 ALOHA 최대 S={pure(gp):.3f} @G={gp}')   # → 순수 ALOHA 최대 S=0.184 @G=0.5\nprint(f'슬롯 ALOHA 최대 S={slot(gs):.3f} @G={gs}')   # → 슬롯 ALOHA 최대 S=0.368 @G=1.0\n\n# 몬테카를로: 50대가 슬롯마다 확률 G/50으로 송신, 정확히 1대일 때만 성공\ndef sim_slotted(G, n=50, slots=40000):\n    ok = 0\n    for _ in range(slots):\n        ok += sum(random.random() < G / n for _ in range(n)) == 1\n    return ok / slots\n\nfor G in (0.5, 1.0, 2.0):\n    s = sim_slotted(G)\n    print(f'G={G}: 시뮬 S={s:.3f}, 식={slot(G):.3f}')\n    assert abs(s - slot(G)) < 0.02\n# → G=0.5: 시뮬 S=0.306, 식=0.303\n# → G=1.0: 시뮬 S=0.370, 식=0.368\n# → G=2.0: 시뮬 S=0.272, 식=0.271\n~~~\n\n- G>1 구간은 부하를 늘릴수록 처리율이 떨어지는 **불안정 영역** → 백오프로 G를 1 근처에 묶어야 한다.\n\n## 3. CSMA와 CSMA/CD\n- \"말하기 전에 듣기\"로 충돌 확률을 낮추지만 전파 지연 동안은 서로 못 들어 충돌이 남는다. 효율 근사(Kurose): CSMA/CD ≈ 1/(1+5a), a = Tprop/Ttrans → a가 작을수록(짧은 망·긴 프레임) 1에 가깝다.\n- 1-지속(이더넷)·비지속·p-지속(슬롯 채널)은 단서 질문 참조. CSMA/CD는 충돌을 감지하면 즉시 중단하고 **32비트 재밍 신호**를 보내 모두가 충돌을 알게 한 뒤 BEB로 재시도한다.\n\n~~~python\n# 최소 프레임: Tframe ≥ 2·Tprop. 이상 전파 속도 2×10⁸ m/s, 중계기 지연 무시\nimport random\nv = 2e8\nprint(2 * 2500 / v * 10e6)     # → 250.0  (2.5 km 망 이상값; 표준은 장비 지연 포함 512비트)\nfor rate in (10e6, 100e6, 1e9):\n    t = 512 / rate\n    print(f'{rate/1e6:.0f} Mb/s: 64B 송신 {t*1e6:.3f} μs → 이론 최대 거리 {t*v/2:.1f} m')\n# → 10 Mb/s: 64B 송신 51.200 μs → 이론 최대 거리 5120.0 m\n# → 100 Mb/s: 64B 송신 5.120 μs → 이론 최대 거리 512.0 m\n# → 1000 Mb/s: 64B 송신 0.512 μs → 이론 최대 거리 51.2 m\n\n# 이진 지수 백오프: n번째 충돌 후 0..2^min(n,10)-1 슬롯 중 무작위\nrandom.seed(1)\ndef resolve(stations, trials=20000):\n    total = 0\n    for _ in range(trials):\n        n = 1\n        while True:\n            ks = [random.randrange(2 ** min(n, 10)) for _ in range(stations)]\n            if ks.count(min(ks)) == 1:     # 가장 이른 슬롯을 혼자 고르면 성공\n                break\n            n += 1\n        total += n\n    return total / trials\n\nfor s in (2, 5, 20):\n    print(f'{s}대 동시 충돌 → 평균 {resolve(s):.2f}번째 백오프에서 해소')\n# → 2대 동시 충돌 → 평균 1.65번째 백오프에서 해소\n# → 5대 동시 충돌 → 평균 2.43번째 백오프에서 해소\n# → 20대 동시 충돌 → 평균 4.28번째 백오프에서 해소\n~~~\n\n- 경쟁자가 많아질수록 백오프 범위가 2ⁿ로 커져 log₂(경쟁자 수) 정도의 라운드로 수렴한다 — BEB가 부하를 \"추정\"하는 방식.\n\n## 4. CSMA/CA, 제어 접근, 채널화\n- **CSMA/CA(802.11 DCF)**: DIFS 감지 → 무작위 백오프(CWmin~CWmax, 바쁘면 카운터 정지) → 송신 → SIFS 후 ACK. ACK가 없으면 충돌로 간주해 CW를 두 배로. RTS/CTS의 Duration으로 주변 단말이 NAV를 설정(가상 반송파 감지). 802.11e EDCA는 접근 범주별로 AIFS·CW를 달리해 QoS를 준다.\n- **폴링·토큰**: 지연 상한이 보장되는 결정적 방식. 토큰 회전 시간 상한 = 스테이션 수 × (최대 보유 시간 + 링크 지연). 오늘날에는 산업용 필드버스·10BASE-T1S PLCA(물리 계층 충돌 회피, 순번제 송신 기회)로 같은 아이디어가 돌아왔다.\n- **CDMA**: 직교 부호(왈시)로 동시 송신을 분리한다.\n\n~~~python\n# 4대 중 3대가 같은 시간·주파수에서 동시 송신 → 내적으로 분리\ndef walsh(n):\n    H = [[1]]\n    while len(H) < n:\n        H = [r + r for r in H] + [r + [-x for x in r] for r in H]\n    return H\n\nC = walsh(4)\nbits = {0: +1, 1: -1, 2: None, 3: +1}            # 1→+1, 0→−1, 스테이션 2 침묵\nchannel = [0] * 4\nfor s, b in bits.items():\n    if b is not None:\n        channel = [c + b * x for c, x in zip(channel, C[s])]\nprint('합성 신호', channel)                       # → 합성 신호 [1, 1, -1, 3]\ndec = [sum(c * x for c, x in zip(channel, C[s])) // 4 for s in range(4)]\nprint('복조', dec)                                # → 복조 [1, -1, 0, 1]\nassert dec == [b or 0 for b in bits.values()]\n~~~\n\n## 5. 실무 연결·최신 동향\n- 스위치드 전이중 이더넷에는 공유 매체가 없어 **CSMA/CD가 실제로 동작하지 않는다**(충돌 도메인 = 포트 하나). 64바이트 최소 프레임·IFG는 호환성 때문에 남았다. 혼잡은 MAC이 아니라 스위치 버퍼·PFC·ECN의 문제로 옮겨 갔다.\n- Wi-Fi 6 이후는 CSMA/CA로 채널을 얻은 AP가 트리거 프레임으로 **OFDMA 자원 단위**를 배분하는 \"경쟁+스케줄링\" 혼합 구조 — 경쟁 방식의 고밀도 한계를 채널화로 보완한 것이다.\n- LTE/5G는 기지국 스케줄러가 OFDMA 자원을 배정하는 중앙 제어형이고, 경쟁은 초기 접속(RACH, 슬롯 ALOHA 계열)에만 남아 있다.\n\n> 기술사 포인트: 3분류 비교표 → ALOHA 유도(취약 구간 그림) → CSMA/CD 최소 프레임 계산 → CSMA/CA가 필요한 이유(감지 불가·숨은 단말) 순으로 쓰고, \"부하·지연 요구에 따라 경쟁과 스케줄링을 섞는 것이 현대 MAC의 방향\"으로 견해를 맺는다.",
 "sum": "MAC은 공유 매체 접근을 경쟁(ALOHA·CSMA/CD·CSMA/CA)·제어(폴링·토큰)·채널화(FDMA·TDMA·CDMA)로 조정하며, ALOHA는 취약 구간 차이로 최대 18.4%·36.8% 처리율을 가진다. CSMA/CD는 송신 중 충돌 감지를 위해 왕복 전파 시간 이상의 최소 프레임(64바이트)과 이진 지수 백오프가 필요하고, 무선은 충돌 감지가 어려워 CSMA/CA·RTS/CTS를 쓴다.",
 "essay": {
  "q": "매체 접근 제어(MAC)에 대하여 가. 경쟁·제어·채널화 방식의 분류와 비교 나. 순수 ALOHA와 슬롯 ALOHA의 최대 처리율 유도 다. CSMA/CD의 최소 프레임 크기 산정과 이진 지수 백오프 라. 무선 LAN이 CSMA/CA를 사용하는 이유",
  "intro": "MAC은 공유 매체에서 충돌·지연·공정성을 조정하는 데이터링크 하위 계층으로, 부하 수준과 지연 보장 요구에 따라 경쟁·제어·채널화 방식이 선택된다.",
  "body": [
   "분류표: 경쟁(분산·저부하 유리·확률적) / 제어(폴링·토큰, 결정적 지연·오버헤드) / 채널화(FDMA·TDMA·CDMA, 충돌 없음·유휴 낭비)",
   "ALOHA: 포아송 가정, 취약 구간 2T vs T → S=Ge⁻²ᴳ(최대 0.184@G=0.5), S=Ge⁻ᴳ(최대 0.368@G=1), G>1 불안정",
   "CSMA/CD: Tframe ≥ 2Tprop → Lmin=2dR/v, 10M 슬롯 512비트=64B, 속도↑ 시 거리↓(1G 캐리어 확장), 재밍·BEB(2^min(n,10), 16회 포기)",
   "CSMA/CA: 송신 중 감지 불가·숨은 단말 → DIFS·백오프·ACK, RTS/CTS·NAV, EDCA, Wi-Fi 6 OFDMA 혼합"
  ],
  "concl": "전이중 스위칭으로 유선의 경쟁 MAC은 사라졌지만 무선·차량·산업망에서는 경쟁과 스케줄링을 결합하는 방향으로 계속 진화하고 있다.",
  "kw": [
   "취약 구간",
   "1/(2e)",
   "1/e",
   "최소 프레임",
   "2Tprop",
   "이진 지수 백오프",
   "숨은 단말",
   "RTS/CTS",
   "토큰 패싱"
  ]
 },
 "rel": [
  "dc-ethernet",
  "ad-wlan-80211",
  "dc-modulation-multiplexing"
 ]
},
{
 "id": "dc-ethernet",
 "s": "dc",
 "area": "데이터링크·LAN",
 "title": "이더넷의 진화와 프레임",
 "kw": [
  "IEEE 802.3",
  "이더넷 프레임",
  "EtherType",
  "MAC 주소(OUI·I/G·U/L)",
  "전이중 스위칭",
  "PAM4·FEC",
  "자동 협상",
  "10BASE-T1S"
 ],
 "cues": [
  [
   "이더넷 프레임 구조와 최소·최대 크기의 근거는?",
   "프리앰블 7B(10101010…)+SFD 1B(10101011) | 목적지 MAC 6 | 출발지 MAC 6 | 타입/길이 2 | 페이로드 46~1500 | FCS 4(CRC-32). 프레임은 MAC 주소부터 FCS까지 64~1518B(802.1Q 태그 시 1522B). 64B는 CSMA/CD 슬롯 타임(512비트)에서, 1500B는 초기 트랜시버 버퍼·공정성 제약에서 왔다. 프레임 사이에는 IFG 12B(96비트 시간)를 둔다."
  ],
  [
   "이더넷 II와 IEEE 802.3 프레임의 구분 방법은?",
   "타입/길이 필드 값이 1500(0x05DC) 이하이면 길이로 보고 뒤에 802.2 LLC(DSAP·SSAP·제어, 필요 시 SNAP)가 오는 802.3 형식, 1536(0x0600) 이상이면 EtherType으로 보는 이더넷 II(DIX) 형식이다(0x0800 IPv4, 0x86DD IPv6, 0x0806 ARP, 0x8100 802.1Q, 0x88CC LLDP). 오늘날 IP 트래픽은 거의 이더넷 II이고, STP BPDU 등 일부 제어 프로토콜이 LLC를 쓴다."
  ],
  [
   "MAC 주소의 구조와 특수 비트는?",
   "48비트 = 상위 24비트 OUI(IEEE가 제조사에 할당)+하위 24비트(제조사 일련번호). 첫 옥텟의 최하위 비트가 I/G(0 유니캐스트, 1 그룹·멀티캐스트), 그다음 비트가 U/L(0 전역 고유, 1 로컬 관리). 전송은 옥텟마다 최하위 비트부터라 I/G 비트가 가장 먼저 나간다. 브로드캐스트는 FF:FF:FF:FF:FF:FF, IPv4 멀티캐스트는 01:00:5E+하위 23비트, IPv6는 33:33+하위 32비트. 컨테이너·VM·랜덤 MAC(프라이버시)은 U/L=1을 쓴다."
  ],
  [
   "공유 이더넷에서 스위치드 전이중 이더넷으로의 변화가 의미하는 것은?",
   "허브(버스·반이중, 하나의 충돌 도메인, CSMA/CD) → 브리지·스위치(포트별 충돌 도메인 분리, MAC 학습·필터링) → 전이중(송수신 쌍 분리, 충돌 자체가 없어 CSMA/CD 비활성, 거리 제한이 매체 감쇠로만 결정). 결과적으로 이더넷은 \"공유 버스 MAC\"에서 \"점대점 링크+스위치 패브릭\"이 되었고, 혼잡 제어는 버퍼·PAUSE·PFC·ECN의 영역으로 옮겨 갔다."
  ],
  [
   "고속 이더넷 PHY에서 PAM4와 FEC가 필수가 된 이유는?",
   "레인당 속도를 올리려면 보드율을 높이거나 심볼당 비트를 늘려야 하는데, 채널 손실 때문에 보드율 증가에 한계가 있어 50G/레인부터 PAM4(심볼당 2비트)를 쓴다. PAM4는 눈 높이가 NRZ의 1/3이라 SNR 약 9.5 dB 손해 → BER이 나빠져 RS(544,514) \"KP4\" FEC가 필수가 되고, FEC는 지연(수십~수백 ns)을 더한다. 회선 속도 = MAC 속도×257/256(트랜스코딩)×544/514 → 100G 레인은 106.25 Gb/s = 53.125 GBd PAM4."
  ],
  [
   "자동 협상(Auto-Negotiation)의 원리와 운영상 함정은?",
   "트위스트 페어(Clause 28)는 링크 펄스 사이의 FLP 버스트로 능력(속도·이중 모드·PAUSE)을 교환해 공통 최고 모드를 고르고, 1000BASE-T는 마스터/슬레이브 클록도 정한다. 백플레인(Clause 73)·고속 DAC는 별도 협상과 FEC 모드 협상이 있다. 함정: 한쪽만 속도·이중 고정이면 상대가 병렬 감지로 반이중을 택해 이중 모드 불일치(늦은 충돌·CRC 오류·처리율 급락)가 생긴다. 고속 광 포트는 협상 없이 FEC 설정이 양단 일치해야 링크가 오른다."
  ]
 ],
 "notes": "## 1. 개념과 진화\n- **이더넷(IEEE 802.3)**: 1973년 Xerox PARC에서 시작해 1983년 IEEE 802.3(10BASE5)으로 표준화된 LAN 기술. 프레임 형식(48비트 MAC, 최소 64B)은 유지한 채 매체·속도·토폴로지를 바꿔 가며 LAN·데이터센터·통신사 백홀·차량까지 \"하나의 L2\"가 되었다.\n\n| 시기 | 표준 | 속도·핵심 |\n|---|---|---|\n| 1983 | 802.3 10BASE5 | 동축 버스, CSMA/CD |\n| 1990 | 802.3i 10BASE-T | UTP 성형, 허브 |\n| 1995 | 802.3u 100BASE-TX | 고속 이더넷, 자동 협상 |\n| 1998~1999 | 802.3z / 802.3ab | 1G(광 / 1000BASE-T) |\n| 2002 / 2006 | 802.3ae / 802.3an | 10G(전이중 전용) / 10GBASE-T |\n| 2010 | 802.3ba | 40G·100G(10G·25G 레인 묶음) |\n| 2016 | 802.3by / 802.3bz | 25G / 2.5G·5GBASE-T |\n| 2017 | 802.3bs | 200G·400G, PAM4·RS(544,514) |\n| 2024.2 | 802.3df | 800G(100G 레인 ×8) |\n| 2026 | 802.3dj | 200G 레인, 1.6T(200G ×8) (확인 필요) |\n\n- 802.3df-2024는 2024년 2월 16일 IEEE-SA 표준위원회가 승인했다(802.3df 태스크포스 페이지). 802.3dj는 2026년 2월 IEEE 802 집행위원회가 조건부 승인으로 다음 단계 진행을 허가했고, 2026년 12월 9일 IEEE SA 승인이 보도됐다(1차 공식 발표는 확인 필요).\n\n## 2. 프레임 구조\n~~~text\n| 프리앰블 7B | SFD 1B | 목적지 6B | 출발지 6B | (802.1Q 4B) | 타입/길이 2B | 페이로드 46~1500B | FCS 4B | IFG 12B\n 10101010×7   10101011                         TPID 0x8100                  (부족하면 패딩)        CRC-32\n              └────────────── 프레임 64~1518B(태그 시 1522B) ──────────────────────────────┘\n~~~\n\n~~~python\n# 이더넷 II 프레임 조립: 최소 크기 패딩 + FCS(CRC-32, zlib.crc32와 같은 다항식)\nimport struct, zlib\n\nmac = lambda s: bytes.fromhex(s.replace(':', ''))\nhdr = mac('ff:ff:ff:ff:ff:ff') + mac('02:42:ac:11:00:02') + struct.pack('!H', 0x0806)\npayload = b'ARP?' * 7                                   # 28바이트(ARP 크기)\nbody = hdr + payload\nbody += b'\\x00' * max(0, 60 - len(body))                # FCS 제외 60바이트까지 패딩\nframe = body + struct.pack('<I', zlib.crc32(body))      # FCS는 하위 바이트부터\nprint(len(frame), '바이트, 패딩', 60 - len(hdr) - len(payload))   # → 64 바이트, 패딩 18\nprint('FCS', frame[-4:].hex())                          # → FCS 34e9bf14\nprint('수신 잔여값', hex(zlib.crc32(frame)))             # → 수신 잔여값 0x2144df1c\nbad = bytearray(frame); bad[20] ^= 0x01                 # 1비트 오류 주입\nassert zlib.crc32(frame) == 0x2144DF1C != zlib.crc32(bytes(bad))\nfor v in (0x0800, 0x86DD, 0x8100, 46):\n    print(hex(v), 'EtherType' if v >= 0x0600 else '길이(802.3+LLC)')\n# → 0x800 EtherType\n# → 0x86dd EtherType\n# → 0x8100 EtherType\n# → 0x2e 길이(802.3+LLC)\n~~~\n\n- 점보 프레임(약 9000B 페이로드)은 IEEE 표준이 아닌 업계 관행 → 경로 전체 MTU 일치가 전제. 스토리지·VXLAN 오버레이·RDMA 망에서 효율과 CPU 부하 때문에 쓴다.\n\n## 3. MAC 주소\n~~~python\nimport ipaddress\n\ndef describe(m):\n    o = bytes.fromhex(m.replace(':', ''))\n    ig, ul = o[0] & 1, o[0] >> 1 & 1\n    kind = '브로드캐스트' if o == b'\\xff' * 6 else ('멀티캐스트' if ig else '유니캐스트')\n    return f'{m} I/G={ig} U/L={ul} {kind}'\n\ndef ipv4_mcast_mac(ip):                       # 01:00:5e + IPv4 하위 23비트\n    low = int(ipaddress.IPv4Address(ip)) & 0x7FFFFF\n    return '01:00:5e:' + ':'.join(f'{b:02x}' for b in low.to_bytes(3, 'big'))\n\nfor m in ('00:1b:21:3a:4f:10', '02:42:ac:11:00:02', ipv4_mcast_mac('224.0.0.251'), 'ff:ff:ff:ff:ff:ff'):\n    print(describe(m))\n# → 00:1b:21:3a:4f:10 I/G=0 U/L=0 유니캐스트\n# → 02:42:ac:11:00:02 I/G=0 U/L=1 유니캐스트\n# → 01:00:5e:00:00:fb I/G=1 U/L=0 멀티캐스트\n# → ff:ff:ff:ff:ff:ff I/G=1 U/L=1 브로드캐스트\nprint(ipv4_mcast_mac('224.1.1.1') == ipv4_mcast_mac('239.129.1.1'))   # → True (32:1 중첩)\n~~~\n\n## 4. 고속 PHY: 레인·PAM4·FEC와 프레임률\n- 고속 이더넷 = **레인 묶음**(4×25G=100G, 8×100G=800G). PCS는 64B/66B 부호화, PAM4 구간은 256B/257B 트랜스코딩 후 RS(544,514) FEC.\n\n~~~python\n# 프레임당 회선 점유 = 프리앰블·SFD 8 + 프레임 + IFG 12 바이트\nfor gbps in (10, 100, 400, 800):\n    pps = gbps * 1e9 / ((64 + 20) * 8)\n    print(f'{gbps}G: 64B 최대 {pps/1e6:.2f} Mpps')\n# → 10G: 64B 최대 14.88 Mpps\n# → 100G: 64B 최대 148.81 Mpps\n# → 400G: 64B 최대 595.24 Mpps\n# → 800G: 64B 최대 1190.48 Mpps\nfor size in (64, 1518, 9018):\n    print(f'{size}B 효율 {(size - 18) / (size + 20):.1%}')\n# → 64B 효율 54.8%\n# → 1518B 효율 97.5%\n# → 9018B 효율 99.6%\nfor lane in (50, 100, 200):\n    line = lane * 257 / 256 * 544 / 514           # 트랜스코딩 × KP4 FEC\n    print(f'{lane}G 레인: {line:.3f} Gb/s = PAM4 {line/2:.4f} GBd')\n# → 50G 레인: 53.125 Gb/s = PAM4 26.5625 GBd\n# → 100G 레인: 106.250 Gb/s = PAM4 53.1250 GBd\n# → 200G 레인: 212.500 Gb/s = PAM4 106.2500 GBd\n~~~\n\n- 100G에서 64B 패킷 하나에 6.72 ns — 소프트웨어 패킷 처리(커널 스택 대비 DPDK·XDP·SmartNIC)가 필요한 이유. 200G/레인의 106.25 GBd PAM4 수치는 위 공식에서 나온 값으로 802.3dj 사양 원문 대조는 확인 필요.\n\n## 5. 자동 협상·흐름 제어·특수 이더넷\n| 기능 | 내용 | 운영 포인트 |\n|---|---|---|\n| 자동 협상(Clause 28/73) | FLP·DME로 속도·이중·PAUSE·FEC 교환 | 한쪽 고정 시 이중 불일치 |\n| PAUSE(802.3x) | 링크 전체 일시 정지 | HOL 블로킹 → 데이터센터는 PFC(802.1Qbb, 우선순위별) |\n| 10BASE-T1S(802.3cg-2019) | 단일 페어 10 Mb/s, 멀티드롭, PLCA | 차량·산업 센서 버스 대체 |\n| 100BASE-T1·1000BASE-T1·802.3ch | 단일 페어 차량용(최대 10G) | TSN과 결합해 차량 백본 |\n\n## 6. 실무 연결·최신 동향\n- **데이터센터**: 서버 25/50/100G → 리프-스파인 400/800G. AI 백엔드 망은 800G 포트와 51.2T급 이상 스위치가 주력이고, 200G 레인 기반 1.6T가 다음 단계다(Ultra Ethernet·RoCE는 AI 네트워크 토픽).\n- **쿠버네티스·리눅스**: veth·브리지·VXLAN 모두 이더넷 프레임을 다룬다. 오버레이는 50B(VXLAN) 헤더만큼 MTU를 줄이거나 언더레이 점보를 써야 하며, ethtool -S의 rx_crc_errors·fec 카운터가 물리 계층 장애의 1차 지표다.\n\n> 기술사 포인트: 프레임 그림(필드·바이트·64/1518 근거) → MAC 주소 비트 → 공유→스위치→전이중의 의미 → 속도 진화표(레인·PAM4·FEC)를 쓰고, \"프레임 형식은 지키고 PHY만 바꾼 하위 호환 전략이 이더넷 승리의 원인\"으로 견해를 낸다.",
 "sum": "이더넷은 64~1518바이트 프레임(프리앰블·SFD·MAC·타입/길이·FCS)과 48비트 MAC 주소(OUI·I/G·U/L)를 유지한 채, 공유 CSMA/CD 버스에서 스위치드 전이중 점대점 링크로, 10 Mb/s에서 800G·1.6T로 진화했다. 고속화는 레인 묶음·PAM4·RS FEC로 이루어졌고, 단일 페어 차량·산업 이더넷까지 영역이 넓어졌다.",
 "essay": {
  "q": "이더넷(IEEE 802.3)에 대하여 가. 프레임 구조와 최소·최대 프레임 크기의 근거 나. MAC 주소 구조와 유니캐스트·멀티캐스트·로컬 관리 비트 다. 공유 이더넷에서 스위치드 전이중 이더넷으로의 변화 라. 400G 이후 고속 이더넷의 PHY 기술(PAM4·FEC)과 표준화 동향",
  "intro": "이더넷은 프레임 형식의 하위 호환을 지키면서 매체·속도·토폴로지를 바꿔 LAN에서 데이터센터·차량까지 확장한 범용 L2 기술이다.",
  "body": [
   "프레임: 프리앰블 7B·SFD·목적지/출발지 MAC·타입/길이(≤1500 길이, ≥0x0600 EtherType)·페이로드 46~1500·FCS CRC-32, 64B=슬롯 타임 512비트, IFG 12B, 802.1Q 1522B, 점보",
   "MAC 주소: OUI 24+일련번호 24, I/G·U/L 비트, 브로드캐스트·IPv4(01:00:5E+23비트)·IPv6(33:33) 멀티캐스트, 랜덤·로컬 관리 MAC",
   "허브(반이중·충돌 도메인) → 스위치(포트별 분리·MAC 학습) → 전이중(CSMA/CD 불필요), 혼잡은 PAUSE·PFC·ECN으로",
   "고속 PHY: 레인 묶음, 50G/레인부터 PAM4(눈 높이 1/3), RS(544,514) FEC, 802.3df(800G, 2024)·802.3dj(1.6T, 200G 레인), 단일 페어 10BASE-T1S·차량 이더넷"
  ],
  "concl": "이더넷의 경쟁력은 프레임 호환성과 PHY 혁신의 분리에 있으며, AI 클러스터 수요가 200G 레인·1.6T와 손실 허용 전송 같은 차세대 이더넷을 끌고 가고 있다.",
  "kw": [
   "프리앰블",
   "SFD",
   "EtherType",
   "64바이트",
   "FCS",
   "OUI",
   "I/G",
   "전이중",
   "PAM4"
  ]
 },
 "rel": [
  "dc-mac",
  "dc-switching-vlan",
  "ad-ai-network"
 ]
}
);
