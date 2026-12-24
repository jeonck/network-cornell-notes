/* 네트워크 코넬 노트 데이터 (ad4) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ad-qos",
 "s": "ad",
 "area": "운영·QoS·보안",
 "title": "QoS와 트래픽 관리",
 "kw": [
  "DiffServ",
  "DSCP·PHB",
  "IntServ·RSVP",
  "토큰 버킷",
  "폴리싱·셰이핑",
  "WFQ·DRR",
  "WRED",
  "5QI"
 ],
 "cues": [
  [
   "QoS 지표 4가지와 최선형(Best Effort) 인터넷의 한계는?",
   "① 대역폭(처리량) ② 지연 ③ 지터(지연 변동) ④ 손실률. 최선형은 모든 패킷을 FIFO로 같게 다뤄 혼잡 시 큐잉 지연과 꼬리 폐기가 모든 흐름에 무차별로 생긴다. 그래서 음성(편도 150ms·지터 30ms·손실 1% 수준 요구)처럼 민감한 트래픽을 보호하려면 분류·우선 처리·대역 보장이 필요하다."
  ],
  [
   "IntServ와 DiffServ를 비교하면?",
   "IntServ(RFC 1633)는 흐름마다 RSVP(RFC 2205)로 자원을 예약하고 모든 라우터가 흐름 상태를 유지해 종단 간 보장(Guaranteed·Controlled Load)을 주지만 코어에서 확장성이 없다. DiffServ(RFC 2474·2475)는 경계에서 DSCP 6비트로 마킹하고 코어는 클래스별 홉 단위 동작(PHB)만 수행해 상태가 없고 확장성이 높지만 보장은 상대적(통계적)이다. 실무는 코어 DiffServ + 필요 구간 MPLS-TE·예약 조합."
  ],
  [
   "DiffServ의 PHB 종류와 대표 DSCP 값은?",
   "① EF(RFC 3246, DSCP 46): 저지연·저지터·저손실, 음성. 우선 큐 + 상한 폴리싱 ② AF(RFC 2597): 4개 클래스 × 3개 드롭 우선순위, AFxy = 8x+2y(AF11=10, AF41=34), 같은 클래스 안에서는 y가 클수록 먼저 버림 ③ CS(클래스 셀렉터, IP Precedence 호환, CS6=48 네트워크 제어) ④ BE(DSCP 0) 기본."
  ],
  [
   "폴리싱과 셰이핑의 차이, 토큰 버킷 매개변수의 의미는?",
   "폴리싱은 약정 초과 패킷을 즉시 폐기하거나 재마킹(지연 없음, TCP 재전송 유발), 셰이핑은 큐에 버퍼링했다가 약정 속도로 내보냄(손실 대신 지연). 토큰 버킷은 속도 r(토큰 충전 속도)과 버킷 깊이 b(허용 버스트)로 정의되며 어떤 구간 t에서도 통과량 ≤ b + r·t를 보장한다. 리키 버킷은 출력을 일정 속도로 평탄화한다."
  ],
  [
   "PQ·WRR·WFQ·DRR 스케줄러의 특징과 선택 기준은?",
   "PQ(엄격 우선순위)는 지연 최소지만 하위 클래스 기아 위험 → EF 큐는 반드시 상한 폴리싱. RR·WRR은 패킷 수 기준이라 큰 패킷 클래스가 대역을 더 가져간다. WFQ는 가상 종료 시간으로 바이트 단위 가중 공정성을 근사하지만 계산이 무겁다. DRR은 퀀텀·결손 카운터로 O(1)에 바이트 공정성 달성. 실무는 LLQ(PQ 1개 + CBWFQ/DRR) 조합."
  ],
  [
   "WRED가 꼬리 폐기보다 나은 이유와 5G QoS 흐름(5QI)과의 연결은?",
   "꼬리 폐기는 큐가 가득 찰 때 여러 TCP 흐름을 동시에 떨어뜨려 전역 동기화와 버퍼블로트를 만든다. WRED는 평균 큐(EWMA)가 min_th~max_th 구간에서 드롭 확률을 선형 증가시키고 드롭 우선순위별 프로파일을 달리해 AF13을 AF11보다 먼저 버린다(ECN이면 마킹). 5G는 QoS 흐름(QFI)마다 5QI로 자원 유형·우선순위·지연 예산을 정한다(예: 5QI 1 음성 GBR 100ms, 5QI 9 기본 Non-GBR 300ms). 전달망에서는 5QI→DSCP 매핑으로 DiffServ와 이어진다."
  ]
 ],
 "notes": "## 1. 개념\n- QoS(Quality of Service): 한정된 링크·버퍼를 트래픽 유형별로 **차등 배분**해 지연·지터·손실·대역 목표를 맞추는 기술. 대역이 충분하면 필요 없고, **혼잡 지점(병목 큐)** 에서만 효과가 있다.\n- 처리 단계: 분류(Classification) → 마킹(Marking) → 미터링·폴리싱/셰이핑(Conditioning) → 큐잉·스케줄링 → 혼잡 회피(AQM). 경계에서 분류·마킹, 코어는 마킹만 보고 PHB 수행.\n\n## 2. IntServ vs DiffServ\n| 구분 | IntServ | DiffServ |\n|---|---|---|\n| 단위 | 흐름(5-튜플) | 클래스(DSCP 6비트, 64개) |\n| 신호 | RSVP PATH/RESV, 소프트 상태 | 없음(사전 정책) |\n| 코어 상태 | 흐름마다 유지 | 없음(클래스별 큐만) |\n| 보장 | 절대(GS)·부하 제어(CL) | 상대적·통계적 |\n| 확장성 | 낮음 | 높음 |\n| 쓰임 | MPLS-TE 대역 예약(RSVP-TE) | 기업·통신사 IP 백본 표준 |\n\n- DSCP는 IPv4 ToS 바이트(IPv6 Traffic Class)의 상위 6비트, 하위 2비트는 ECN.\n- 권장 클래스 매핑: RFC 4594(음성 EF, 화상 AF4x, 업무 AF2x, 대량 AF1x, 네트워크 제어 CS6). 무선 구간은 RFC 8325로 Wi-Fi 접근 범주(AC_VO·AC_VI 등)에 매핑.\n\n## 3. 트래픽 조절: 토큰 버킷과 리키 버킷\n- 토큰 버킷(r, b): 평균 속도 r, 최대 버스트 b 허용. 단일 속도 3색(srTCM)·2속도 3색(trTCM) 마커로 녹·황·적 판정 후 통과·재마킹·폐기.\n- 리키 버킷: 출력이 항상 일정 속도. 셰이퍼는 손실 대신 지연을 만든다.\n\n~~~python\n# 토큰 버킷(폴리서) vs 리키 버킷(셰이퍼): 같은 버스트 입력에 대한 처리 비교\n# 입력: (도착 시각 ms, 크기 바이트). 약정 속도 r = 1000 B/ms(=8 Mbps), 버킷 b = 3000 B\narr = [(0, 1500), (0, 1500), (0, 1500), (1, 1500), (2, 1500), (10, 1500), (10, 1500), (10, 1500)]\nr, b = 1000, 3000\n\n# ① 토큰 버킷 폴리서: 토큰이 있으면 통과(conform), 없으면 폐기(exceed)\ntokens, last, out = b, 0, []\nfor t, size in arr:\n    tokens = min(b, tokens + (t - last) * r); last = t\n    if tokens >= size:\n        tokens -= size; out.append('C')\n    else:\n        out.append('X')\nprint('폴리서 :', ''.join(out))          # → 폴리서 : CCXXCCCX\n\n# ② 리키 버킷 셰이퍼: 큐에 넣고 일정 속도 r로 내보냄(폐기 없음, 지연 발생)\nfree_at, delays = 0.0, []\nfor t, size in arr:\n    start = max(t, free_at)\n    free_at = start + size / r           # 1500B / 1000B/ms = 1.5ms 간격\n    delays.append(free_at - t)\nprint('셰이퍼 지연(ms):', [round(d, 1) for d in delays])\n# → 셰이퍼 지연(ms): [1.5, 3.0, 4.5, 5.0, 5.5, 1.5, 3.0, 4.5]\n\n# ③ 토큰 버킷 보장: 통과 트래픽은 어떤 구간 [s, e]에서도 b + r·(e−s) 이하\npassed = [(t, s) for (t, s), o in zip(arr, out) if o == 'C']\nfor s0 in range(0, 11):\n    for e0 in range(s0, 11):\n        vol = sum(sz for t, sz in passed if s0 <= t <= e0)\n        assert vol <= b + r * (e0 - s0)\nprint('통과 바이트:', sum(s for _, s in passed), '/ 입력', sum(s for _, s in arr))\n# → 통과 바이트: 7500 / 입력 12000\n~~~\n\n## 4. 스케줄링 비교\n| 방식 | 공정성 기준 | 장점 | 단점 |\n|---|---|---|---|\n| FIFO | 없음 | 단순 | 버스트가 모두를 지연 |\n| PQ(엄격 우선) | 우선순위 | 최저 지연 | 하위 기아 → 상한 필요 |\n| RR·WRR | 패킷 수 | 단순, O(1) | 패킷 크기 불공정 |\n| WFQ | 바이트(가상 종료 시간) | 정밀 가중 공정 | 계산 O(log n) |\n| DRR | 바이트(퀀텀·결손) | 공정 + O(1) | 지연 상한이 WFQ보다 느슨 |\n\n~~~python\n# 스케줄러 비교: 세 클래스가 항상 대기(포화)할 때 링크 몫(바이트 비율)\n# 음성(EF) 200B 패킷, 업무(AF) 1000B, 기타(BE) 1500B\nfrom collections import deque\nsize = {'EF': 200, 'AF': 1000, 'BE': 1500}\n\ndef run(pick, n=3000):\n    sent = {c: 0 for c in size}\n    for c in pick(n):\n        sent[c] += size[c]\n    tot = sum(sent.values())\n    return {c: round(100 * v / tot, 1) for c, v in sent.items()}\n\ndef rr(n):                     # 라운드 로빈: 패킷 수로 공평 → 큰 패킷이 이득\n    order = ['EF', 'AF', 'BE']\n    for i in range(n):\n        yield order[i % 3]\n\ndef wrr(n, w={'EF': 2, 'AF': 3, 'BE': 1}):   # 가중 RR: 패킷 수 가중\n    seq = [c for c in w for _ in range(w[c])]\n    for i in range(n):\n        yield seq[i % len(seq)]\n\ndef drr(n, q={'EF': 1000, 'AF': 2000, 'BE': 1500}):   # 결손 RR: 바이트 단위 퀀텀\n    deficit = {c: 0 for c in q}\n    k = 0\n    while True:\n        for c in q:\n            deficit[c] += q[c]\n            while deficit[c] >= size[c]:\n                deficit[c] -= size[c]; yield c; k += 1\n                if k == n:\n                    return\n\nprint('RR ', run(rr))    # → RR  {'EF': 7.4, 'AF': 37.0, 'BE': 55.6}\nprint('WRR', run(wrr))   # → WRR {'EF': 8.2, 'AF': 61.2, 'BE': 30.6}\nprint('DRR', run(drr))   # → DRR {'EF': 22.2, 'AF': 44.4, 'BE': 33.3}\n\n# 엄격 우선순위(PQ): EF가 항상 대기하면 하위 클래스는 기아(starvation)\npq = {'EF': deque(range(5)), 'AF': deque(range(5)), 'BE': deque(range(5))}\norder = []\nwhile any(pq.values()):\n    for c in ('EF', 'AF', 'BE'):\n        if pq[c]:\n            pq[c].popleft(); order.append(c); break\nprint(' '.join(order[:7]))   # → EF EF EF EF EF AF AF\n~~~\n\n- 결과 해석: RR은 1500B 클래스가 55.6%를 가져가 \"패킷 공정 ≠ 바이트 공정\"을 보여 주고, DRR은 퀀텀 비(1000:2000:1500)대로 정확히 나눈다. PQ는 EF가 남아 있는 한 아래 클래스를 굶긴다 → LLQ에서는 EF를 대역의 일정 비율(벤더 설계 가이드는 흔히 33% 이하 권장)로 폴리싱.\n\n## 5. 혼잡 회피: RED·WRED·AQM\n- RED: 평균 큐 avg ← (1−w)·avg + w·q(w 예: 2⁻⁹). avg < min_th → 통과, min_th ≤ avg < max_th → p = max_p·(avg−min_th)/(max_th−min_th), avg ≥ max_th → 폐기. 짧은 버스트는 평균에 거의 반영되지 않아 흡수된다.\n- WRED: AF 드롭 우선순위별로 다른 (min_th, max_th, max_p)를 둬 같은 큐 안에서 AF13을 AF11보다 먼저 버린다.\n\n~~~python\n# WRED: 평균 큐 길이(EWMA)에 따라 드롭 확률을 선형 증가, 드롭 우선순위별로 임계값을 다르게\n# AF11(낮은 드롭 우선순위) vs AF13(높은 드롭 우선순위) — 같은 클래스 큐를 공유\nprofiles = {'AF11': (30, 60, 0.10), 'AF13': (15, 40, 0.20)}   # (min_th, max_th, max_p) 패킷\n\ndef p_drop(avg, prof):\n    lo, hi, maxp = prof\n    if avg < lo:\n        return 0.0\n    if avg >= hi:\n        return 1.0                       # max_th 이상은 꼬리 폐기\n    return maxp * (avg - lo) / (hi - lo)\n\nprint('avg  AF11   AF13')\nfor avg in (10, 20, 35, 45, 60):\n    print(f'{avg:>3}  {p_drop(avg, profiles[\"AF11\"]):.3f}  {p_drop(avg, profiles[\"AF13\"]):.3f}')\n# →  10  0.000  0.000\n# →  20  0.000  0.040\n# →  35  0.017  0.160\n# →  45  0.050  1.000\n# →  60  1.000  1.000\n\n# EWMA 평균: avg ← (1−w)·avg + w·q,  w = 2⁻⁹ 이면 순간 버스트에 둔감\nw, avg = 2 ** -9, 0.0\nfor q in [80] * 200:                     # 순간 큐 80패킷 버스트가 200 패킷 시간 지속\n    avg = (1 - w) * avg + w * q\nprint(round(avg, 1))                     # → 25.9  (버스트가 짧으면 드롭이 거의 없음)\n~~~\n\n- 현대 AQM: CoDel·FQ-CoDel(체류 시간 기반), L4S·ECN 마킹(상세는 TCP 혼잡 제어 주제).\n\n## 6. 실무 연결·최신 동향\n- 5G: QoS 흐름(QFI) 단위, 5QI 표(3GPP TS 23.501 표 5.7.4-1) — 5QI 1 대화형 음성 GBR·우선순위 20·PDB 100ms·PER 10⁻², 5QI 9 버퍼링 스트리밍 Non-GBR·90·300ms·10⁻⁶, 5QI 82 이산 자동화 지연 임계 GBR·10ms. UPF·gNB 전달망에서는 5QI→DSCP 매핑으로 DiffServ와 연결.\n- 리눅스 tc: tbf(토큰 버킷), htb(계층 셰이핑), fq_codel·cake(AQM), mqprio·taprio(하드웨어 큐·시간 인지 셰이퍼). 쿠버네티스는 bandwidth CNI 플러그인으로 파드 ingress/egress 셰이핑.\n- 데이터센터: 손실 없는 RoCE용 PFC·ECN(DCQCN)과 클래스 분리. 클라우드 인터넷 구간은 DSCP가 보존되지 않는 경우가 많아 종단 간 QoS를 기대하기 어렵다.\n\n> 기술사 포인트: \"분류·마킹 → 조절 → 큐잉·스케줄링 → 혼잡 회피\" 처리 흐름도를 먼저 그리고, IntServ/DiffServ 비교표와 토큰 버킷 식(통과량 ≤ b + r·t)을 넣은 뒤 5QI→DSCP 매핑으로 유무선 종단 간 QoS를 연결하면 고득점.",
 "sum": "QoS는 혼잡 지점에서 분류·마킹·조절·스케줄링·혼잡 회피로 지연·지터·손실을 차등 관리하는 기술이다. 코어는 상태 없는 DiffServ(EF·AF·BE PHB)가 표준이고, 토큰 버킷(r, b)으로 약정을 강제하며, LLQ(PQ+DRR/WFQ)와 WRED로 우선 보호와 공정성을 동시에 노린다. 5G는 5QI 단위 QoS 흐름을 DSCP로 매핑해 전달망과 잇는다.",
 "essay": {
  "q": "네트워크 QoS에 대하여 가. IntServ와 DiffServ의 구조 비교 나. 토큰 버킷 기반 폴리싱과 셰이핑 다. 큐 스케줄링(PQ·WFQ·DRR)과 WRED 라. 5G 환경에서 종단 간 QoS 보장 방안",
  "intro": "음성·화상·제어 트래픽이 대량 데이터와 같은 링크를 공유하면서, 혼잡 지점에서 지연·손실을 차등 관리하는 QoS 설계가 필수가 되었다.",
  "body": [
   "QoS 지표와 처리 단계(분류·마킹→조절→큐잉·스케줄링→AQM) 흐름도",
   "IntServ(RSVP, 흐름 상태)와 DiffServ(DSCP·PHB: EF·AF·CS·BE) 비교표와 확장성 차이",
   "토큰 버킷(r, b) 동작과 폴리싱(폐기·재마킹)·셰이핑(지연) 비교, srTCM·trTCM",
   "LLQ(PQ+DRR/WFQ) 스케줄링, WRED 드롭 프로파일, 5QI→DSCP 매핑과 MPLS-TE·슬라이싱 연계"
  ],
  "concl": "대역 증설만으로는 버스트와 꼬리 지연을 막을 수 없으므로, 경계 마킹·상한 있는 우선 큐·AQM을 표준 정책으로 코드화하고 텔레메트리로 클래스별 지연을 상시 검증해야 한다.",
  "kw": [
   "DiffServ",
   "DSCP",
   "EF",
   "AF",
   "RSVP",
   "토큰 버킷",
   "셰이핑",
   "WRED",
   "5QI"
  ]
 },
 "rel": [
  "ip-tcp-congestion",
  "dc-performance",
  "ad-mobile-5g"
 ]
},
{
 "id": "ad-net-mgmt",
 "s": "ad",
 "area": "운영·QoS·보안",
 "title": "네트워크 관리와 자동화",
 "kw": [
  "FCAPS",
  "SNMPv3",
  "MIB·OID",
  "NetFlow·IPFIX",
  "gNMI 텔레메트리",
  "NETCONF·YANG",
  "인텐트 기반 네트워킹",
  "NetDevOps"
 ],
 "cues": [
  [
   "FCAPS란 무엇인가?",
   "ITU-T M.3400(TMN)의 5대 관리 기능: ① 장애(Fault: 탐지·격리·복구, 알람) ② 구성(Configuration: 인벤토리·설정·변경 이력) ③ 과금(Accounting: 사용량 측정) ④ 성능(Performance: 이용률·지연·손실 수집과 임계 경보) ⑤ 보안(Security: 접근 통제·감사). 관리 시스템 요구사항을 빠짐없이 정리하는 틀로 쓴다."
  ],
  [
   "SNMP의 구성 요소와 v1·v2c·v3 차이는?",
   "관리자(NMS)·에이전트·MIB(OID 트리로 식별되는 관리 객체)로 구성, UDP 161(질의)·162(Trap). v1은 Get·GetNext·Set·Trap과 평문 커뮤니티. v2c는 GetBulk·Inform·64비트 카운터(Counter64)를 추가했지만 여전히 커뮤니티 평문. v3(RFC 3411~3418)는 USM으로 인증·암호화, VACM으로 접근 제어를 제공해 운영망 표준이 되었다."
  ],
  [
   "폴링 기반 SNMP의 한계와 스트리밍 텔레메트리의 장점은?",
   "폴링은 5분 주기 평균이라 마이크로버스트를 놓치고, 대규모 장비에서 관리자 부하가 크며 Counter32는 10GbE에서 약 3.4초마다 랩된다. 스트리밍 텔레메트리(gNMI Subscribe 등)는 장비가 주기(sample) 또는 변경 시(on-change)로 구조화된 데이터(YANG 경로, protobuf)를 밀어 줘 초 단위 이하 가시성과 확장성을 준다."
  ],
  [
   "NetFlow·IPFIX·sFlow의 차이는?",
   "모두 \"누가 누구와 얼마나\" 통신했는지 보는 흐름 가시성 기술. NetFlow v9(RFC 3954)와 IPFIX(RFC 7011)는 장비가 5-튜플로 흐름 캐시를 만들고 활성·비활성 타임아웃 후 템플릿 기반 레코드로 내보낸다(IPFIX는 IETF 표준화된 v10). sFlow는 1:N 패킷 샘플링과 카운터 샘플링을 내보내 장비 부담이 작고 고속 스위치에 적합하지만 통계적 추정이다."
  ],
  [
   "NETCONF·RESTCONF·YANG·gNMI의 관계는?",
   "YANG(RFC 6020, 1.1은 RFC 7950)은 구성·상태 데이터를 기술하는 모델링 언어. NETCONF(RFC 6241)는 SSH 위 XML RPC로 running·candidate·startup 데이터스토어, lock·edit-config·validate·commit(트랜잭션·롤백)을 제공. RESTCONF(RFC 8040)는 같은 YANG 데이터를 HTTP REST로 노출. gNMI는 gRPC 위 Get·Set·Subscribe로 주로 OpenConfig YANG 모델과 함께 쓰인다."
  ],
  [
   "인텐트 기반 네트워킹(IBN)과 NetDevOps 파이프라인의 핵심은?",
   "IBN은 \"무엇을(의도)\" 선언하면 시스템이 ① 의도를 구성으로 변환 ② 배포 전 검증 ③ 자동 배포 ④ 텔레메트리로 상태를 계속 검증하고 드리프트를 교정하는 폐루프다. NetDevOps는 이를 Git(단일 진실 원천)·코드 리뷰·CI(문법·정책·Batfish 같은 모델 기반 도달성 검증)·점진 배포·자동 롤백으로 구현한다. AIOps는 텔레메트리 이상 탐지와 근본 원인 분석을 더한다."
  ]
 ],
 "notes": "## 1. 개념: 관리 기능과 진화\n- FCAPS(ITU-T M.3400): 장애·구성·과금·성능·보안. 관리 체계 설계 시 요구사항 체크리스트.\n- 진화: CLI 수작업 → SNMP 폴링 + 화면 스크래핑 → 모델 기반(YANG) API → 인텐트·폐루프 자동화. 핵심 변화는 **비정형 텍스트 → 스키마 있는 데이터**, **풀(pull) → 푸시(push)**, **장비 단위 → 네트워크 전체 상태**.\n\n## 2. SNMP 구조\n| 버전 | 추가 기능 | 보안 |\n|---|---|---|\n| v1(RFC 1157) | Get·GetNext·Set·Trap | 커뮤니티 문자열(평문) |\n| v2c(RFC 1901 등) | GetBulk·Inform·Counter64 | 커뮤니티(평문) |\n| v3(RFC 3411~3418) | 모듈형 구조 | USM(인증·암호화), VACM(뷰 기반 접근 제어) |\n\n- MIB: OID 트리(1.3.6.1.2.1 = mib-2). 인터페이스 카운터는 IF-MIB의 ifHCInOctets(64비트)를 써야 고속 링크에서 랩 문제가 없다.\n- GetNext는 **OID 사전식 순서**의 다음 객체를 돌려줘 테이블 walk를 가능하게 한다.\n\n~~~python\n# SNMP 관리 정보 모델 흉내: OID는 정수 튜플, GetNext는 사전식 다음 OID → walk\nmib = {\n    (1, 3, 6, 1, 2, 1, 1, 5, 0): 'leaf1',                         # sysName.0\n    (1, 3, 6, 1, 2, 1, 2, 2, 1, 2, 1): 'Ethernet1',               # ifDescr.1\n    (1, 3, 6, 1, 2, 1, 2, 2, 1, 2, 2): 'Ethernet2',               # ifDescr.2\n    (1, 3, 6, 1, 2, 1, 31, 1, 1, 1, 6, 1): 9_000_000_000,         # ifHCInOctets.1\n    (1, 3, 6, 1, 2, 1, 31, 1, 1, 1, 6, 2): 120_000,               # ifHCInOctets.2\n}\noids = sorted(mib)                      # 튜플 비교 = OID 사전식 순서(문자열 정렬과 다름)\n\ndef get_next(oid):\n    for o in oids:\n        if o > oid:\n            return o, mib[o]\n    return None, 'endOfMibView'\n\ndef walk(prefix):\n    cur = prefix\n    while True:\n        cur, val = get_next(cur)\n        if cur is None or cur[:len(prefix)] != prefix:\n            return\n        yield '.'.join(map(str, cur)), val\n\nfor o, v in walk((1, 3, 6, 1, 2, 1, 2, 2, 1, 2)):\n    print(o, v)\n# → 1.3.6.1.2.1.2.2.1.2.1 Ethernet1\n# → 1.3.6.1.2.1.2.2.1.2.2 Ethernet2\nprint(sorted(['1.3.6.1.2.1.2.10', '1.3.6.1.2.1.2.9'])[0])   # → 1.3.6.1.2.1.2.10  (문자열 정렬은 틀린 순서)\n\n# 폴링 기반 이용률: 카운터 차분 ÷ 폴링 주기. Counter32는 2³²에서 랩어라운드\ndef util(c1, c2, secs, speed_bps, bits=32):\n    delta = (c2 - c1) % (2 ** bits)     # 한 번 랩된 경우까지 보정\n    return 100 * delta * 8 / (secs * speed_bps)\n\n# 10GbE 링크, 300초 폴링: 32비트 카운터는 2³²×8 / 10¹⁰ ≈ 3.4초마다 한 바퀴 → 판정 불가\nprint(round(2 ** 32 * 8 / 10e9, 2), '초')                      # → 3.44 초\nprint(round(util(4_000_000_000, 500_000_000, 1, 10e9), 2), '%')  # → 63.6 %  (1초 폴링, 1회 랩)\nprint(round(util(10**12, 10**12 + 2.25e11, 300, 10e9, bits=64), 1), '%')  # → 60.0 %  (ifHC 64비트)\n~~~\n\n## 3. 흐름 가시성과 스트리밍 텔레메트리\n| 기술 | 방식 | 장점 | 한계 |\n|---|---|---|---|\n| SNMP 폴링 | 관리자가 주기 질의 | 범용 | 5분 평균, 버스트 놓침 |\n| NetFlow v9·IPFIX | 흐름 캐시 → 템플릿 레코드 | 5-튜플 단위 사용량·보안 분석 | 장비 메모리·CPU |\n| sFlow | 1:N 패킷 샘플링 | 고속 ASIC에 가벼움 | 통계 추정(작은 흐름 누락) |\n| gNMI 텔레메트리 | 장비가 sample·on-change 푸시 | 초 단위 이하, 구조화 | 수집·저장 파이프라인 필요 |\n\n- 샘플링 추정 오차는 표본 수의 제곱근에 반비례 → 큰 흐름(엘리펀트)은 정확, 짧은 흐름은 놓칠 수 있다.\n\n## 4. 모델 기반 관리: YANG·NETCONF·RESTCONF·gNMI\n~~~text\n       YANG 모델 (IETF·OpenConfig·벤더 네이티브)\n          │ 스키마\n  ┌───────┼──────────────┬────────────────┐\nNETCONF (SSH, XML)   RESTCONF (HTTPS)   gNMI (gRPC, protobuf)\n running / candidate / startup  ─ lock → edit-config → validate → commit (실패 시 롤백)\n~~~\n- NETCONF의 가치는 **트랜잭션**: 여러 장비에 candidate 구성을 넣고 검증 후 일괄 commit(confirmed-commit으로 일정 시간 내 확인 없으면 자동 롤백). NMDA(RFC 8342)는 의도(intended)와 운용(operational) 데이터스토어를 구분해 \"선언한 것 vs 실제 상태\" 비교를 표준화했다.\n\n~~~python\n# 인텐트(의도 구성) vs 실행 구성(running) 차이 계산 + 배포 전 검증(NetDevOps 사전 검사)\n# YANG 트리를 중첩 dict로 흉내: 리스트 키(interface name, vlan id)는 dict 키로 표현\nintended = {\n    'interfaces': {'Ethernet1': {'mtu': 9214, 'enabled': True, 'vlan': 10},\n                   'Ethernet2': {'mtu': 9214, 'enabled': True, 'vlan': 20}},\n    'vlans': {10: {'name': 'web'}, 20: {'name': 'db'}},\n}\nrunning = {\n    'interfaces': {'Ethernet1': {'mtu': 1500, 'enabled': True, 'vlan': 10},\n                   'Ethernet3': {'mtu': 9214, 'enabled': False, 'vlan': 30}},\n    'vlans': {10: {'name': 'web'}, 30: {'name': 'old'}},\n}\n\ndef diff(a, b, path=''):\n    # a=의도, b=현재 → (연산, 경로, 값) 목록. NETCONF edit-config의 merge/delete와 대응\n    ops = []\n    for k in sorted(set(a) | set(b), key=str):\n        p = f'{path}/{k}'\n        if k not in b:\n            ops.append(('create', p, a[k]))\n        elif k not in a:\n            ops.append(('delete', p, None))\n        elif isinstance(a[k], dict) and isinstance(b[k], dict):\n            ops += diff(a[k], b[k], p)\n        elif a[k] != b[k]:\n            ops.append(('replace', p, a[k]))\n    return ops\n\nfor op in diff(intended, running):\n    print(op)\n# → ('replace', '/interfaces/Ethernet1/mtu', 9214)\n# → ('create', '/interfaces/Ethernet2', {'mtu': 9214, 'enabled': True, 'vlan': 20})\n# → ('delete', '/interfaces/Ethernet3', None)\n# → ('create', '/vlans/20', {'name': 'db'})\n# → ('delete', '/vlans/30', None)\n\ndef validate(cfg):\n    # YANG의 range·leafref·must 제약을 흉내 낸 검사\n    errs = []\n    for name, i in cfg['interfaces'].items():\n        if not 68 <= i['mtu'] <= 9216:\n            errs.append(f'{name}: mtu {i[\"mtu\"]} 범위 밖')\n        if i['vlan'] not in cfg['vlans']:                 # leafref: 존재하는 VLAN만 참조\n            errs.append(f'{name}: vlan {i[\"vlan\"]} 미정의')\n    for v in cfg['vlans']:\n        if not 1 <= v <= 4094:\n            errs.append(f'vlan {v}: 1~4094 밖')\n    return errs\n\nassert validate(intended) == []\nbad = {'interfaces': {'Ethernet9': {'mtu': 10000, 'enabled': True, 'vlan': 99}}, 'vlans': {4095: {}}}\nprint(validate(bad))\n# → ['Ethernet9: mtu 10000 범위 밖', 'Ethernet9: vlan 99 미정의', 'vlan 4095: 1~4094 밖']\n~~~\n\n## 5. 인텐트 기반 네트워킹과 NetDevOps\n- IBN 폐루프: 의도 입력 → 변환(구성 생성) → **배포 전 검증** → 배포 → **보증(Assurance)**: 텔레메트리로 의도 충족 여부 상시 확인, 드리프트 자동 교정.\n- NetDevOps 파이프라인: Git의 소스 오브 트루스(인벤토리·변수·템플릿) → PR 리뷰 → CI(린트, YANG 검증, Batfish로 ACL·라우팅 도달성 시뮬레이션) → 카나리 배포(일부 장비) → 텔레메트리 기반 자동 판정·롤백.\n- AIOps: 기준선 학습으로 이상 탐지, 토폴로지 그래프로 알람 상관·근본 원인 추정. 단, 설명 가능성과 오탐 관리가 과제.\n\n## 6. 실무 연결·최신 동향\n- 데이터센터: gNMI·OpenConfig + SONiC 같은 화이트박스 NOS, EVPN 패브릭 구성을 템플릿으로 생성. 쿠버네티스 연산자 패턴(원하는 상태 ↔ 실제 상태 조정 루프)이 IBN 폐루프와 같은 사상이다.\n- 관측성 스택: 텔레메트리 수집기 → 시계열 DB(Prometheus 등) → 경보·대시보드, 흐름 레코드는 보안 분석(SIEM)과 용량 계획에 재사용.\n\n> 기술사 포인트: FCAPS로 요구사항을 정리하고, SNMP(폴링)→텔레메트리(푸시), CLI→YANG 모델 기반 API, 수작업→IBN 폐루프로 이어지는 진화표를 제시한 뒤 \"배포 전 검증 + 배포 후 보증\"을 NetDevOps 파이프라인 그림으로 보여 주면 좋다.",
 "sum": "네트워크 관리는 FCAPS 기능을 SNMP(MIB·OID 폴링)에서 흐름 기록(NetFlow·IPFIX·sFlow)과 스트리밍 텔레메트리(gNMI)로, CLI에서 YANG 모델 기반 API(NETCONF·RESTCONF·gNMI)로 진화시켜 왔다. 인텐트 기반 네트워킹과 NetDevOps는 Git·CI·배포 전 검증·텔레메트리 보증의 폐루프로 구성 오류와 드리프트를 줄인다.",
 "essay": {
  "q": "네트워크 관리 자동화에 대하여 가. FCAPS와 SNMP의 구조·한계 나. NETCONF/YANG 기반 모델 구동 관리 다. 스트리밍 텔레메트리와 흐름 모니터링 라. 인텐트 기반 네트워킹과 NetDevOps 파이프라인 설계",
  "intro": "장비 수와 변경 빈도가 늘면서 CLI 수작업과 5분 폴링으로는 구성 오류와 마이크로버스트를 통제할 수 없어, 모델 기반·폐루프 자동화로 관리 체계가 바뀌고 있다.",
  "body": [
   "FCAPS 5대 기능과 SNMP(관리자·에이전트·MIB·OID, v1/v2c/v3 비교, 폴링 한계)",
   "YANG 모델과 NETCONF(데이터스토어·트랜잭션·confirmed-commit)·RESTCONF·gNMI 비교",
   "흐름 모니터링(NetFlow·IPFIX·sFlow)과 gNMI 스트리밍 텔레메트리(sample·on-change)",
   "IBN 폐루프(변환·검증·배포·보증)와 NetDevOps(Git·CI·Batfish 사전 검증·카나리·자동 롤백), AIOps"
  ],
  "concl": "자동화의 목표는 속도보다 \"검증된 변경\"이므로, 소스 오브 트루스와 배포 전·후 검증을 먼저 갖추고 단계적으로 폐루프 범위를 넓혀야 한다.",
  "kw": [
   "FCAPS",
   "SNMPv3",
   "MIB",
   "NETCONF",
   "YANG",
   "gNMI",
   "IPFIX",
   "인텐트",
   "NetDevOps"
  ]
 },
 "rel": [
  "ad-sdn-nfv",
  "ad-dc-fabric",
  "dc-performance"
 ]
},
{
 "id": "ad-wan-sdwan",
 "s": "ad",
 "area": "운영·QoS·보안",
 "title": "WAN 기술의 진화와 SD-WAN·SASE",
 "kw": [
  "전용선",
  "프레임 릴레이",
  "MPLS VPN",
  "SD-WAN",
  "애플리케이션 인지 라우팅",
  "오버레이·언더레이",
  "SASE·SSE",
  "클라우드 WAN"
 ],
 "cues": [
  [
   "WAN 기술은 어떻게 진화했나?",
   "① 전용선(T1/E1, 점대점, 비싸고 고정 대역) ② X.25·프레임 릴레이(가상 회선, DLCI·CIR, 통계적 다중화) ③ ATM(53바이트 셀, QoS 클래스) ④ MPLS L3VPN(RFC 4364, 사업자 관리형 any-to-any, SLA·QoS) ⑤ 인터넷 IPsec VPN(저렴, 품질 비보장) ⑥ SD-WAN(여러 회선을 소프트웨어로 묶어 앱 인지 경로 선택) ⑦ SASE·클라우드 WAN(보안·네트워크를 클라우드 서비스로)."
  ],
  [
   "SD-WAN의 구조 요소는?",
   "① 오케스트레이터(관리 평면: 정책·템플릿·제로터치 프로비저닝) ② 컨트롤러(제어 평면: 엣지 간 경로·키 배포, 오버레이 토폴로지) ③ 엣지(데이터 평면: 지점·데이터센터·클라우드에 설치, IPsec 오버레이 터널, 회선 측정, 앱 식별, 경로 선택). 언더레이는 MPLS·인터넷·LTE/5G 등 이종 회선, 오버레이는 그 위의 암호화 터널 망이다."
  ],
  [
   "애플리케이션 인지 경로 선택은 어떻게 동작하나?",
   "엣지가 터널마다 BFD·프로브로 지연·손실·지터를 상시 측정하고, DPI·첫 패킷 식별로 애플리케이션을 분류한다. 앱별 SLA(예: 음성 지연 ≤150ms, 손실 ≤1%, 지터 ≤30ms)를 만족하는 경로 중 정책(비용·우선순위)에 맞는 회선을 고르며, 위반 시 수백 ms~수 초 안에 전환한다. 플래핑을 막으려 히스테리시스·유지 시간을 두고, 손실이 심하면 FEC·패킷 복제로 보완한다."
  ],
  [
   "SD-WAN과 MPLS VPN을 비교하면?",
   "MPLS는 사업자망 안에서 SLA·QoS가 보장되고 지연이 안정적이지만 비용이 높고 개통이 느리며 클라우드·SaaS 접근은 데이터센터 경유(백홀)가 된다. SD-WAN은 저렴한 인터넷 회선을 여럿 묶어 가용성을 높이고 지점에서 직접 클라우드로 나가며(로컬 브레이크아웃) 중앙 정책으로 운영하지만, 개별 인터넷 회선의 품질은 보장되지 않는다. 실무는 MPLS + 인터넷 하이브리드에서 점진 전환이 흔하다."
  ],
  [
   "SASE와 SSE의 개념은?",
   "SASE(Secure Access Service Edge)는 Gartner가 2019년에 제시한 개념으로 SD-WAN 네트워크 기능과 보안 기능(SWG·CASB·ZTNA·FWaaS 등)을 클라우드 POP에서 단일 서비스로 제공하는 아키텍처다. SSE(Security Service Edge)는 그중 보안 부분만 떼어 낸 것. 사용자·지점이 어디 있든 가장 가까운 POP에서 정책을 적용해 백홀을 없앤다(보안 기능 상세는 정보보안 사이트)."
  ],
  [
   "MEF 70 계열 표준과 클라우드 WAN의 의미는?",
   "MEF(현 Mplify Alliance) 70은 SD-WAN 서비스 속성(서비스 구성 요소, 애플리케이션 흐름, 정책, 언더레이 연결 서비스 등)을 정의해 사업자 간 용어·계약을 표준화했고 2023년 10월 MEF 70.2가 70.1을 대체했다. 클라우드 WAN은 AWS Cloud WAN·Azure Virtual WAN·Google Cloud WAN(2025년 발표)처럼 클라우드 사업자의 글로벌 백본을 기업 WAN 코어로 쓰는 흐름이다."
  ]
 ],
 "notes": "## 1. 개념과 진화\n- WAN(Wide Area Network): 지점·데이터센터·클라우드를 넓은 지역에 걸쳐 잇는 망. 설계 축은 **비용·품질(SLA)·민첩성(개통·변경 속도)·보안·클라우드 접근성**.\n\n| 세대 | 기술 | 교환 방식 | 특징 | 한계 |\n|---|---|---|---|---|\n| 1 | 전용선(T1 1.544M·E1 2.048M) | 회선 | 품질 고정, 보안 | 고가, 메시 구성 비용 폭증 |\n| 2 | X.25·프레임 릴레이 | 가상 회선(DLCI) | CIR·버스트, 통계적 다중화 | 속도 한계 |\n| 3 | ATM | 셀(53B) | QoS 클래스(CBR·VBR·ABR·UBR) | 셀 세금(헤더 5/53), 복잡 |\n| 4 | MPLS L3VPN | 레이블 스위칭 | any-to-any, SLA·QoS, 사업자 관리 | 비용, 클라우드 백홀 |\n| 5 | 인터넷 IPsec VPN | 패킷 | 저렴, 빠른 개통 | 품질 비보장, 수동 관리 |\n| 6 | SD-WAN | 오버레이 | 다중 회선, 앱 인지, 중앙 정책 | 인터넷 품질 의존 |\n| 7 | SASE·클라우드 WAN | 클라우드 POP·백본 | 네트워크 + 보안 서비스화 | 사업자 종속, 데이터 경로 가시성 |\n\n## 2. SD-WAN 구조\n~~~text\n [오케스트레이터] 관리 평면: 정책·템플릿·ZTP·가시성\n        │\n [컨트롤러]       제어 평면: 엣지 인증, 오버레이 경로·키 배포 (BGP/OMP류)\n        │\n 지점 엣지 ══ IPsec 오버레이 ══ DC 엣지 ══ 클라우드 엣지(가상 어플라이언스)\n   ║  언더레이: MPLS │ 광대역 인터넷 │ LTE/5G\n   ╚═ 로컬 브레이크아웃 → SaaS / SASE POP\n~~~\n- 핵심 기능: 제로터치 프로비저닝(ZTP), 앱 식별(DPI·첫 패킷·도메인), 회선 상시 측정(BFD·프로브), 앱별 SLA 정책, 경로 전환·로드 밸런싱, FEC·패킷 복제, 세그먼테이션(VRF), WAN 최적화.\n- 표준: MEF 70(2019) → 70.1 → 70.2(2023년 10월, 70.1 대체). MEF는 현재 Mplify Alliance로 이름을 바꿨다.\n\n## 3. 애플리케이션 인지 경로 선택(단계 추적)\n~~~python\n# SD-WAN 애플리케이션 인지 경로 선택: 링크 측정값(지연 ms, 손실 %, 지터 ms)을 SLA와 비교\n# 음성 SLA: 지연 ≤ 150, 손실 ≤ 1, 지터 ≤ 30. 만족 링크 중 비용 낮은 것 우선, 모두 위반이면 점수 최소\nlinks = {'MPLS': 3, 'INET': 1, 'LTE': 2}          # 비용 순위(작을수록 싸다)\nprobe = [  # 시각별 BFD/프로브 측정\n    {'MPLS': (40, 0.0, 2), 'INET': (60, 0.2, 8),  'LTE': (90, 0.5, 20)},\n    {'MPLS': (40, 0.0, 2), 'INET': (70, 2.5, 25), 'LTE': (95, 0.4, 18)},\n    {'MPLS': (41, 0.0, 3), 'INET': (65, 1.8, 40), 'LTE': (180, 3.0, 60)},\n    {'MPLS': (40, 0.1, 2), 'INET': (62, 0.3, 9),  'LTE': (90, 0.5, 20)},\n    {'MPLS': (40, 0.1, 2), 'INET': (64, 0.4, 9),  'LTE': (92, 0.6, 22)},\n]\nSLA = (150, 1.0, 30)\n\ndef ok(m):\n    return all(v <= lim for v, lim in zip(m, SLA))\n\ndef score(m):                                     # 위반 정도(정규화 합)\n    return sum(max(0, v / lim - 1) for v, lim in zip(m, SLA))\n\ncur, stable = None, 0\nfor t, meas in enumerate(probe):\n    good = sorted((links[l], l) for l in meas if ok(meas[l]))\n    best = good[0][1] if good else min(meas, key=lambda l: score(meas[l]))\n    # 히스테리시스: 현재 링크가 SLA를 지키면 2회 연속 더 좋은 후보가 보일 때만 되돌아감(플래핑 방지)\n    if cur is None or not ok(meas[cur]):\n        cur, stable = best, 0\n    elif best != cur:\n        stable += 1\n        if stable >= 2:\n            cur, stable = best, 0\n    else:\n        stable = 0\n    print(t, cur, [l for l in meas if ok(meas[l])])\n# → 0 INET ['MPLS', 'INET', 'LTE']\n# → 1 LTE ['MPLS', 'LTE']\n# → 2 MPLS ['MPLS']\n# → 3 MPLS ['MPLS', 'INET', 'LTE']\n# → 4 INET ['MPLS', 'INET', 'LTE']\n~~~\n\n- 추적 해석: t=1에 인터넷 회선의 손실(2.5%)이 SLA를 넘자 LTE로, t=2에 LTE도 위반하자 MPLS로 옮긴다. t=3에 인터넷이 회복돼도 바로 돌아가지 않고 2회 연속 확인 후(t=4) 되돌아간다 → **플래핑 방지 히스테리시스**.\n\n## 4. 왜 인터넷 2회선이 MPLS를 대체할 수 있나\n~~~python\n# 회선 이중화 가용성·손실 개선 계산: 왜 \"인터넷 2회선 + SD-WAN\"이 MPLS 1회선을 대체할 수 있나\ndef avail_parallel(*a):              # 독립 고장 가정: 모두 동시에 죽을 확률을 뺀다\n    down = 1.0\n    for x in a:\n        down *= (1 - x)\n    return 1 - down\n\ndef downtime_min(a):                 # 연간 다운타임(분)\n    return (1 - a) * 365 * 24 * 60\n\nfor name, a in [('MPLS 단일', 0.9995), ('인터넷 단일', 0.995),\n                ('인터넷×2', avail_parallel(0.995, 0.995)),\n                ('MPLS+인터넷', avail_parallel(0.9995, 0.995))]:\n    print(f'{name}: {a:.6f}, {downtime_min(a):.1f}분/년')\n# → MPLS 단일: 0.999500, 262.8분/년\n# → 인터넷 단일: 0.995000, 2628.0분/년\n# → 인터넷×2: 0.999975, 13.1분/년\n# → MPLS+인터넷: 0.999997, 1.3분/년\n\n# 패킷 복제(두 회선으로 동시 전송): 손실이 독립이면 p₁·p₂ 로 감소, 대신 대역 2배\np1, p2 = 0.02, 0.03\nprint(f'{p1 * p2:.4%}')              # → 0.0600%\n# FEC(k개 데이터 + 1 패리티): k+1개 중 2개 이상 잃을 때만 블록 복구 실패\nfrom math import comb\nk, p = 4, 0.02\nfail = sum(comb(k + 1, i) * p**i * (1 - p)**(k + 1 - i) for i in range(2, k + 2))\nprint(f'{fail:.4%}', f'오버헤드 {1 / k:.0%}')   # → 0.3842% 오버헤드 25%\n~~~\n\n- 독립 고장 가정에서 인터넷 2회선(각 99.5%)은 MPLS 단일(99.95%)보다 연간 다운타임이 짧다. 단, **같은 관로·같은 ISP** 를 쓰면 고장이 상관돼 계산이 무너진다 → 회선 다양성(사업자·매체·경로) 확보가 설계 핵심.\n- 패킷 복제는 손실을 p₁·p₂로 줄이지만 대역을 두 배 쓰므로 음성·제어 같은 소량 중요 트래픽에만 적용.\n\n## 5. SD-WAN vs MPLS, 그리고 SASE\n| 항목 | MPLS VPN | SD-WAN |\n|---|---|---|\n| 품질 | 사업자 SLA·QoS 보장 | 측정 기반 최선 선택 |\n| 비용 | 높음 | 낮음(광대역·LTE 활용) |\n| 개통 | 수주~수개월 | ZTP로 수일 |\n| 클라우드 | DC 백홀 | 로컬 브레이크아웃 |\n| 운영 | 사업자 의존 | 중앙 정책·가시성 |\n| 보안 | 망 분리 성격 | IPsec 오버레이 + SASE 연계 |\n\n- SASE = SD-WAN + SSE(SWG·CASB·ZTNA·FWaaS)를 클라우드 POP에서 단일 정책으로 제공(Gartner, 2019 제시). 원격 근무와 SaaS 확대로 \"트래픽이 데이터센터를 거치지 않는\" 구조가 동기다. 보안 기능 상세는 정보보안 사이트.\n\n## 6. 실무 연결·최신 동향\n- 클라우드 WAN: AWS Cloud WAN·Azure Virtual WAN·Google Cloud WAN(2025년 4월 Next '25에서 발표) 등 클라우드 백본을 WAN 코어로 쓰고, 지점 SD-WAN 엣지를 클라우드 허브에 붙이는 구성이 늘었다.\n- 플랫폼 엔지니어 관점: 멀티 클라우드 쿠버네티스 클러스터 간 연결도 같은 문제(오버레이 터널, 경로 품질 측정, 정책 중앙화)이며, 서비스 메시의 지역 장애 조치와 SD-WAN 경로 정책을 함께 설계해야 한다.\n\n> 기술사 포인트: WAN 진화표 → SD-WAN 3계층 구조도(오케스트레이터·컨트롤러·엣지, 언더레이/오버레이) → 앱 인지 경로 선택 절차 → MPLS 비교표 → 하이브리드 전환 로드맵(파일럿·이중 운용·MPLS 축소)과 SASE 연계를 견해로 제시.",
 "sum": "WAN은 전용선·프레임 릴레이·ATM·MPLS VPN·인터넷 VPN을 거쳐, 여러 이종 회선을 소프트웨어로 묶어 애플리케이션별 SLA로 경로를 고르는 SD-WAN으로 진화했다. SD-WAN은 오케스트레이터·컨트롤러·엣지 구조와 IPsec 오버레이, 측정 기반 경로 전환으로 비용과 가용성을 개선하고, SASE·클라우드 WAN은 보안과 백본까지 클라우드 서비스로 옮긴다.",
 "essay": {
  "q": "기업 WAN 고도화에 대하여 가. WAN 기술의 진화(전용선~SD-WAN) 나. SD-WAN의 구조와 애플리케이션 인지 경로 선택 다. SD-WAN과 MPLS VPN 비교 라. SASE 연계를 포함한 하이브리드 WAN 전환 방안",
  "intro": "SaaS·클라우드 이용과 원격 근무가 늘어 데이터센터 백홀 중심의 MPLS WAN이 비용·지연·민첩성 면에서 한계를 드러내 SD-WAN·SASE로의 전환이 진행되고 있다.",
  "body": [
   "WAN 진화표(전용선·프레임 릴레이·ATM·MPLS L3VPN·IPsec VPN·SD-WAN·SASE)와 교환 방식",
   "SD-WAN 구조(오케스트레이터·컨트롤러·엣지, 언더레이·오버레이, ZTP)와 앱 인지 경로 선택(BFD 측정·SLA·히스테리시스·FEC·복제)",
   "MPLS VPN 대비 품질·비용·개통·클라우드 접근·운영 비교표와 가용성 계산(병렬 회선, 회선 다양성)",
   "하이브리드 전환 로드맵(파일럿→이중 운용→MPLS 축소)과 SASE(SWG·CASB·ZTNA·FWaaS)·클라우드 WAN 연계, MEF 70.2 기반 서비스 정의"
  ],
  "concl": "SD-WAN은 회선 비용 절감 도구가 아니라 정책 중심 WAN 운영 모델이므로, 회선 다양성 설계와 보안 통합(SASE)을 함께 계획해야 기대 효과를 얻는다.",
  "kw": [
   "MPLS VPN",
   "SD-WAN",
   "오케스트레이터",
   "오버레이",
   "애플리케이션 인지",
   "SLA",
   "BFD",
   "SASE",
   "로컬 브레이크아웃"
  ]
 },
 "rel": [
  "ip-mpls",
  "ad-sdn-nfv",
  "ad-qos"
 ]
},
{
 "id": "ad-network-attack",
 "s": "ad",
 "area": "운영·QoS·보안",
 "title": "네트워크 공격과 방어 장비",
 "kw": [
  "스푸핑",
  "ARP 스푸핑·DAI",
  "DNS 캐시 포이즈닝",
  "반사·증폭 DDoS",
  "BCP 38·uRPF",
  "RTBH·스크러빙",
  "방화벽·IDS·IPS·WAF"
 ],
 "cues": [
  [
   "계층별 대표 네트워크 공격을 정리하면?",
   "① L2: ARP 스푸핑, MAC 플러딩, VLAN 호핑, STP 조작, DHCP 고갈·위장 ② L3: IP 스푸핑, ICMP 플러드·스머프, BGP 하이재킹, 단편화 공격 ③ L4: SYN 플러드, UDP 플러드, TCP 세션 하이재킹 ④ L7: DNS 캐시 포이즈닝, HTTP 플러드·슬로로리스, SQL 인젝션·XSS(WAF 대상). 계층마다 방어 장비·기법이 달라 계층별 지도로 답안을 구성한다."
  ],
  [
   "ARP·IP·DNS 스푸핑의 원리와 대응은? (컴시응 134회)",
   "① ARP: ARP는 인증이 없어 위조 응답(GARP)으로 게이트웨이 IP의 MAC을 공격자 MAC으로 바꿔 중간자 공격 → DHCP 스누핑 바인딩 테이블 기반 DAI, 정적 ARP, 포트 보안 ② IP: 출발지 주소 위조로 추적 회피·반사 공격 → BCP 38 진입 필터링, uRPF ③ DNS: 위조 응답을 리졸버 캐시에 주입(트랜잭션 ID·포트 추측) → 출발지 포트 무작위화, DNSSEC 검증, 0x20 인코딩, 신뢰 리졸버·DoT/DoH."
  ],
  [
   "반사·증폭 DDoS의 원리와 증폭률 예는?",
   "공격자가 피해자 IP로 출발지를 위조해 작은 UDP 요청을 공개 서버(반사기)에 보내면, 큰 응답이 피해자에게 몰린다. 대역폭 증폭률(BAF) = 응답 크기 ÷ 요청 크기. CISA TA14-017A 기준 DNS 28~54, NTP 556.9, SSDP 30.8, CLDAP 56~70, Memcached 10,000~51,000. 전제가 스푸핑이므로 근본 대책은 BCP 38이고, 반사기 측은 불필요한 UDP 서비스 차단(monlist 비활성 등)이다."
  ],
  [
   "BCP 38과 uRPF strict·loose 모드의 차이는?",
   "BCP 38(RFC 2827)은 고객 경계에서 할당된 접두사 외의 출발지 주소를 가진 패킷을 버리는 진입 필터링 권고다. uRPF(BCP 84, RFC 3704)는 FIB로 자동 수행: strict는 출발지로 가는 최적 경로의 인터페이스가 수신 인터페이스와 같아야 통과(위조 차단 강함, 비대칭 경로에서 정상 트래픽 손실), loose는 출발지 경로가 FIB에 존재(기본 경로 제외)하기만 하면 통과(비대칭 허용, 위조 차단 약함). 고객 경계 strict, 멀티홈·코어 loose가 원칙."
  ],
  [
   "DDoS 대응을 네트워크 관점에서 단계별로 설명하면?",
   "① 탐지: 흐름 기록(NetFlow·sFlow)·텔레메트리 기준선 대비 이상 ② 완화: RTBH(RFC 5635, BLACKHOLE 커뮤니티 65535:666, RFC 7999)로 피해 주소 트래픽을 상류에서 폐기(서비스는 희생), BGP Flowspec으로 세밀한 필터 배포, 스크러빙 센터로 BGP 우회 후 정상 트래픽만 GRE 등으로 반환 ③ 애니캐스트·CDN으로 분산 흡수 ④ L7은 WAF·레이트 리밋·챌린지 ⑤ 사후: 대응 절차·사업자 협력 체계 점검."
  ],
  [
   "방화벽 세대와 IDS·IPS·WAF를 비교하면? (컴시응 134회)",
   "방화벽: ① 패킷 필터(L3/L4 헤더 규칙, 상태 없음) ② 상태 검사(연결 테이블로 응답만 허용) ③ 애플리케이션 게이트웨이(프록시, L7) ④ 차세대 방화벽(앱·사용자 식별, IPS·TLS 검사 통합). IDS는 미러(탭·SPAN)로 받아 탐지·경보만(수동, 지연 영향 없음), IPS는 인라인으로 차단(오탐 시 서비스 영향, 장애 시 페일오픈/클로즈 정책). WAF는 HTTP/HTTPS 요청을 해석해 SQL 인젝션·XSS 등 웹 공격을 차단하는 L7 전용 장비다."
  ]
 ],
 "notes": "## 1. 계층별 공격 지도\n| 계층 | 공격 | 원리 | 네트워크 대응 |\n|---|---|---|---|\n| L2 | ARP 스푸핑 | 무인증 ARP 응답 위조 → 중간자 | DHCP 스누핑 + DAI, 정적 ARP |\n| L2 | MAC 플러딩 | CAM 테이블 고갈 → 플러딩(도청) | 포트 보안(MAC 수 제한) |\n| L2 | VLAN 호핑 | 이중 태깅·DTP 악용 | 네이티브 VLAN 미사용, DTP 끄기 |\n| L3 | IP 스푸핑 | 출발지 위조 | BCP 38, uRPF |\n| L3 | BGP 하이재킹 | 남의 접두사 광고 | RPKI-ROV, 접두사 필터 |\n| L4 | SYN 플러드 | 반개방 연결로 백로그 고갈 | SYN 쿠키, 레이트 리밋 |\n| L4/L7 | 반사·증폭 | 위조 요청 → 큰 응답 | BCP 38, 반사기 차단, 스크러빙 |\n| L7 | DNS 캐시 포이즈닝 | 위조 응답 캐시 주입 | 포트 무작위화, DNSSEC |\n| L7 | HTTP 플러드·슬로로리스 | 정상처럼 보이는 요청 폭주 | WAF, 레이트 리밋, CDN |\n\n## 2. 스푸핑 3종(컴시응 134회 출제)\n- ARP 스푸핑: 공격자가 \"게이트웨이 IP = 내 MAC\"이라는 응답을 주기적으로 보냄 → 피해자 트래픽이 공격자를 경유. 대응: 스위치가 DHCP 스누핑으로 (IP, MAC, 포트, VLAN) 바인딩을 학습하고 DAI가 바인딩과 다른 ARP를 폐기.\n- IP 스푸핑: TCP는 3-way 핸드셰이크 때문에 위조 출발지로 세션을 맺기 어렵지만, UDP·ICMP는 단방향으로도 공격이 성립 → 반사 공격의 전제.\n- DNS 스푸핑: 리졸버가 보낸 질의의 16비트 트랜잭션 ID와 출발지 포트를 맞힌 위조 응답이 먼저 도착하면 캐시가 오염(카민스키 공격은 존재하지 않는 하위 이름을 반복 질의해 시도 횟수를 늘림). 대응: 포트 무작위화(추측 공간 약 2¹⁶ × 2¹⁶), DNSSEC 서명 검증.\n\n## 3. 반사·증폭 DDoS 계산\n~~~python\n# 반사·증폭 DDoS 규모 계산. 대역폭 증폭률(BAF) = 응답 UDP 페이로드 ÷ 요청 UDP 페이로드\n# BAF 값은 CISA TA14-017A 표(대표값/범위의 상한)를 사용\nbaf = {'DNS': 54, 'NTP': 556.9, 'SSDP': 30.8, 'CLDAP': 70, 'Memcached': 51000}\n\ndef baf_of(req, resp):\n    return resp / req\n\n# 예: DNS ANY 질의 64바이트 → 응답 3,456바이트\nprint(round(baf_of(64, 3456), 1))                 # → 54.0\n\n# 공격자(스푸핑 가능한 봇) 총 업링크 1 Gbps가 반사 후 피해자에게 도달하는 양\nup_gbps = 1.0\nfor proto, f in baf.items():\n    print(f'{proto}: {up_gbps * f:,.1f} Gbps')\n# → DNS: 54.0 Gbps\n# → NTP: 556.9 Gbps\n# → SSDP: 30.8 Gbps\n# → CLDAP: 70.0 Gbps\n# → Memcached: 51,000.0 Gbps\n\n# 방어 측 관점: 100 Gbps 회선을 채우려면 스푸핑 업링크가 얼마나 필요한가\nfor proto in ('DNS', 'NTP'):\n    print(proto, f'{100 / baf[proto] * 1000:.0f} Mbps')\n# → DNS 1852 Mbps\n# → NTP 180 Mbps\n# 결론: 소스 주소 위조(스푸핑)가 가능해야 반사가 성립 → BCP 38 진입 필터링이 근본 대책\n~~~\n\n- 위 Memcached 값은 1 Gbps 위조 트래픽이 반사기 쪽 회선 용량에 막히지 않는다고 가정한 이론 상한이다. 실제 공격 규모는 반사기 수·회선 용량에 제한된다.\n- 볼류메트릭 공격은 피해자 쪽 장비(방화벽·IPS)로는 막을 수 없다: 회선 자체가 포화되므로 **상류(ISP·스크러빙)** 에서 걸러야 한다.\n\n## 4. 네트워크 관점 방어: BCP 38·uRPF·블랙홀·스크러빙\n~~~python\n# uRPF(역경로 검사)와 BCP 38 진입 필터링: 출발지 주소가 \"그 인터페이스로 돌아갈 수 있는가\"\nimport ipaddress as ip\nfib = {   # 접두사 → 출력 인터페이스\n    '203.0.113.0/24': 'cust1',      # 고객 1에 할당\n    '198.51.100.0/24': 'cust2',     # 고객 2에 할당\n    '192.0.2.0/24': 'upstream',\n    '0.0.0.0/0': 'upstream',        # 기본 경로\n}\nfib = {ip.ip_network(k): v for k, v in fib.items()}\n\ndef lookup(addr):                    # 최장 접두사 일치\n    a = ip.ip_address(addr)\n    cands = [n for n in fib if a in n]\n    return max(cands, key=lambda n: n.prefixlen) if cands else None\n\ndef urpf(src, in_if, mode):\n    n = lookup(src)\n    if n is None:\n        return 'drop'\n    if mode == 'strict':             # 최적 경로가 들어온 인터페이스여야 함\n        return 'pass' if fib[n] == in_if else 'drop'\n    if mode == 'loose':              # 기본 경로 말고 실제 경로가 있기만 하면 통과\n        return 'pass' if n.prefixlen > 0 else 'drop'\n\ntests = [('203.0.113.9', 'cust1'), ('198.51.100.9', 'cust1'), ('10.1.1.1', 'cust1'), ('192.0.2.5', 'upstream')]\nfor src, iif in tests:\n    print(src, iif, urpf(src, iif, 'strict'), urpf(src, iif, 'loose'))\n# → 203.0.113.9 cust1 pass pass\n# → 198.51.100.9 cust1 drop pass\n# → 10.1.1.1 cust1 drop drop\n# → 192.0.2.5 upstream pass pass\n# 해석: 고객 1이 고객 2 주소를 위조 → strict만 차단. loose는 위조 방지가 약하지만\n# 비대칭 경로(멀티홈)에서도 정상 트래픽을 떨어뜨리지 않음 → 고객 경계는 strict, 코어·피어링은 loose\n~~~\n\n- RTBH(RFC 5635): 피해 /32를 BLACKHOLE 커뮤니티(65535:666, RFC 7999)로 광고 → 상류가 null 경로로 폐기. 회선은 살리지만 해당 서비스는 희생(\"공격자의 목적 달성\"이 될 수 있음). 출발지 기반 RTBH는 uRPF loose와 결합.\n- BGP Flowspec(RFC 8955): 5-튜플·패킷 길이 조건과 동작(폐기·레이트 리밋·리다이렉트)을 BGP로 배포해 세밀하게 차단.\n- 스크러빙 센터: BGP로 피해 접두사를 끌어와 정제 후 GRE·전용 회선으로 정상 트래픽 반환. 애니캐스트 CDN은 공격을 여러 POP로 분산 흡수.\n\n## 5. 방어 장비 비교(컴시응 134회 출제)\n| 장비 | 위치 | 판단 기준 | 대응 | 주의 |\n|---|---|---|---|---|\n| 패킷 필터 방화벽 | 경계 인라인 | L3/L4 헤더 | 허용·차단 | 상태 없음, 응답 규칙 필요 |\n| 상태 검사 방화벽 | 경계 인라인 | 연결 상태 테이블 | 세션 기반 허용 | 상태 테이블 고갈(DDoS) |\n| 차세대 방화벽(NGFW) | 경계·내부 분리 | 앱·사용자·콘텐츠 | 정책·IPS 통합 | TLS 복호화 비용 |\n| IDS | 미러(SPAN·탭) | 시그니처·이상 행위 | 탐지·경보 | 차단 불가, 오탐 분석 부담 |\n| IPS | 인라인 | 시그니처·이상 행위 | 실시간 차단 | 오탐 시 장애, 페일오픈 정책 |\n| WAF | 웹 서버 앞 | HTTP 요청 해석 | 웹 공격 차단 | 우회 인코딩, 규칙 튜닝 |\n\n- 탐지 방식: 오용(시그니처) 탐지는 알려진 공격에 정확하지만 신종에 약하고, 이상(anomaly) 탐지는 신종 탐지 가능하지만 오탐이 많다. 운영 상세·망분리·제로 트러스트는 정보보안 사이트 참조.\n\n## 6. 실무 연결·최신 동향\n- 클라우드: 보안 그룹(상태 검사), 관리형 DDoS 방어(L3/4 상시 + L7 WAF), CDN 애니캐스트가 기본 구성이다. 쿠버네티스는 NetworkPolicy(L3/L4)·서비스 메시 mTLS·인그레스 WAF로 계층을 나눈다.\n- 대규모 공격 기록은 해마다 갱신되므로 수치는 사업자 공식 보고서로 확인해 인용한다.\n\n> 기술사 포인트: 계층별 공격 지도 표 → 스푸핑 3종 원리·대응 → 증폭률 계산 → \"피해자 측 장비로는 볼류메트릭 공격을 못 막는다\"는 논리로 BCP 38·uRPF·RTBH·스크러빙의 상류 방어를 제시하고, 방화벽·IDS·IPS·WAF 비교표로 마무리.",
 "sum": "네트워크 공격은 L2(ARP 스푸핑·MAC 플러딩)부터 L3(IP 스푸핑·BGP 하이재킹), L4(SYN 플러드), L7(DNS 포이즈닝·HTTP 플러드)까지 계층별로 정리된다. 반사·증폭 DDoS는 출발지 위조에 기대므로 BCP 38·uRPF가 근본 대책이고, 대규모 공격은 RTBH·Flowspec·스크러빙·애니캐스트로 상류에서 완화한다. 방화벽·IDS·IPS·WAF는 위치와 판단 계층이 달라 조합해 배치한다.",
 "essay": {
  "q": "네트워크 공격과 방어에 대하여 가. ARP·IP·DNS 스푸핑의 원리와 대응 나. 반사·증폭 DDoS의 원리와 증폭률 다. BCP 38·uRPF·RTBH·스크러빙 기반 방어 체계 라. 방화벽·IDS·IPS·WAF 비교",
  "intro": "프로토콜 대부분이 출발지와 응답의 진위를 검증하지 않는 신뢰 기반으로 설계되어, 스푸핑과 반사·증폭 DDoS가 지속적으로 대규모화되고 있다.",
  "body": [
   "계층별 공격 지도(L2~L7)와 스푸핑 3종(ARP·IP·DNS) 원리·대응(DAI·DHCP 스누핑, BCP 38, 포트 무작위화·DNSSEC)",
   "반사·증폭 DDoS 구조와 증폭률 계산(DNS·NTP·Memcached), SYN 플러드와 SYN 쿠키",
   "상류 방어: BCP 38 진입 필터링, uRPF strict/loose, RTBH·Flowspec, 스크러빙 센터·애니캐스트 CDN",
   "방화벽 세대·IDS·IPS·WAF 비교표와 계층형 배치(심층 방어)"
  ],
  "concl": "개별 조직의 장비만으로는 볼류메트릭 공격을 막을 수 없으므로, 모든 사업자의 출발지 검증(BCP 38) 확산과 사업자·클라우드와의 사전 대응 협약이 함께 가야 한다.",
  "kw": [
   "ARP 스푸핑",
   "DAI",
   "DNSSEC",
   "증폭률",
   "BCP 38",
   "uRPF",
   "RTBH",
   "스크러빙",
   "IPS"
  ]
 },
 "rel": [
  "ip-arp-icmp-igmp",
  "ip-tcp-connection",
  "ip-bgp"
 ]
},
{
 "id": "ad-tsn-detnet",
 "s": "ad",
 "area": "최신 동향",
 "title": "TSN·DetNet: 시간 확정 네트워크",
 "kw": [
  "결정적 지연",
  "gPTP(802.1AS)",
  "시간 인지 셰이퍼(802.1Qbv)",
  "프레임 선점",
  "FRER(802.1CB)",
  "스트림 예약(802.1Qcc)",
  "DetNet",
  "5G-TSN"
 ],
 "cues": [
  [
   "최선형 이더넷이 산업·차량 제어에 부족한 이유는?",
   "평균 지연은 작아도 최악 지연이 확정되지 않는다. ① 다른 트래픽과 큐를 공유해 큐잉 지연이 변동 ② 비선점 전송이라 최대 프레임(1 Gbps에서 약 12.3μs)만큼 막힘 ③ 혼잡 시 손실·재전송 ④ 시계가 장비마다 달라 동기화된 동작 불가. 제어 루프는 \"평균 1ms\"가 아니라 \"항상 X μs 이내, 손실 0에 가까움\"을 요구한다."
  ],
  [
   "TSN 핵심 표준을 기능별로 묶으면?",
   "① 시간 동기: 802.1AS(gPTP) ② 지연 보장(셰이핑·스케줄링): 802.1Qbv 시간 인지 셰이퍼, 802.1Qbu·802.3br 프레임 선점, 802.1Qch 순환 큐잉(CQF), 802.1Qcr 비동기 트래픽 셰이핑(ATS) ③ 신뢰성: 802.1CB FRER(복제·중복 제거), 802.1Qci 스트림별 필터링·폴리싱 ④ 자원 관리: 802.1Qcc(스트림 예약 개선, CUC·CNC 중앙 구성). 프로파일: 산업 IEC/IEEE 60802, 차량 802.1DG, 프런트홀 802.1CM."
  ],
  [
   "802.1Qbv 시간 인지 셰이퍼의 동작과 보호 대역은?",
   "포트의 8개 트래픽 클래스 큐마다 게이트가 있고, 게이트 제어 목록(GCL)이 사이클 안의 시간 창마다 어떤 게이트를 열지 정한다. 모든 브리지가 gPTP로 동기된 시각에 GCL을 실행해 TT(시간 임계) 프레임 창에는 다른 트래픽이 없게 한다. 창 직전에 시작한 큰 BE 프레임이 창을 침범하지 않도록, 끝나기 전 창이 시작되는 전송은 미리 막는 보호 대역(최대 프레임 전송 시간만큼)을 둔다. 낭비를 줄이려 프레임 선점과 결합한다."
  ],
  [
   "프레임 선점(802.1Qbu/802.3br)은 왜 필요한가?",
   "보호 대역은 최대 프레임 시간(1 Gbps에서 약 12.3μs)만큼 대역을 매 사이클 버린다. 선점은 MAC을 익스프레스·선점 가능 MAC으로 나눠 긴 BE 프레임 전송 중 익스프레스 프레임이 오면 BE를 조각으로 끊고 익스프레스를 먼저 보낸 뒤 나머지를 재개한다. 최소 조각 크기(64바이트) 규칙 때문에 선점 불가 구간이 최대 약 127바이트 수준으로 줄어(근사) 차단 지연과 보호 대역이 크게 감소한다."
  ],
  [
   "gPTP의 시각 동기 원리와 오차 요인은?",
   "양방향 타임스탬프 교환(t1~t4)으로 링크 지연 = ((t2−t1)+(t4−t3))/2, 오프셋 = ((t2−t1)−(t4−t3))/2를 구한다. gPTP는 이웃 간 Pdelay로 링크 지연을 재고, 그랜드마스터의 Sync를 홉마다 브리지가 체류 시간·링크 지연을 correctionField에 누적해 전달하며 주파수 비(rateRatio)도 보정한다. 오차 요인은 경로 비대칭(오프셋 오차 = 비대칭/2), 타임스탬프 분해능(하드웨어 PHY 타임스탬프 필요), 발진기 드리프트다."
  ],
  [
   "DetNet은 TSN과 무엇이 다르며 5G와는 어떻게 연계되나?",
   "TSN은 IEEE 802.1의 L2 브리지 기술, DetNet(IETF, 아키텍처 RFC 8655)은 IP·MPLS 라우팅 구간으로 결정적 서비스를 확장한다. DetNet은 서비스 하위 계층(PREOF: 패킷 복제·제거·순서 정렬)과 전달 하위 계층(자원 할당·명시적 경로)으로 나뉘고, 데이터 평면은 RFC 8938(프레임워크)·8939(IP)·8964(MPLS)로 정의된다. 3GPP Rel-16은 5G 시스템을 하나의 논리 TSN 브리지로 보이게 하는 통합(DS-TT·NW-TT·TSN AF)을 정의해 무선 구간을 TSN 망에 끼워 넣는다."
  ]
 ],
 "notes": "## 1. 개념: 왜 시간 확정(Deterministic)인가\n- 결정적 네트워크: **최악 지연 상한, 지터 상한, 손실 거의 0** 을 보장하는 망. 평균 성능이 아니라 꼬리(최악)를 설계 대상으로 삼는다.\n- 요구 분야: 공장 제어(모션 제어 주기 수십 μs~수 ms), 차량 내 네트워크(ADAS·파워트레인), 5G 프런트홀(eCPRI), 전력 변전소, 프로 오디오·비디오.\n- 역사: AVB(Audio Video Bridging) 작업 그룹이 2012년 TSN 작업 그룹으로 확대. 현재 기능은 대부분 IEEE 802.1Q-2022 본문에 통합되어 있다.\n\n## 2. TSN 표준 지도\n| 기능 | 표준 | 핵심 |\n|---|---|---|\n| 시간 동기 | 802.1AS-2020(gPTP) | PTP 프로파일, 서브 μs 동기 |\n| 시간 인지 셰이퍼 | 802.1Qbv-2015 | 게이트 제어 목록(GCL) |\n| 프레임 선점 | 802.1Qbu-2016 + 802.3br-2016 | 익스프레스 vs 선점 가능 MAC |\n| 순환 큐잉(CQF) | 802.1Qch-2017 | 홉마다 사이클 단위 전달 |\n| 비동기 셰이핑(ATS) | 802.1Qcr-2020 | 시간 동기 없이 지연 상한 |\n| 신뢰성(FRER) | 802.1CB-2017 | 순번 + 복제 + 중복 제거 |\n| 스트림 필터·폴리싱 | 802.1Qci-2017 | 스트림별 게이트·미터 |\n| 구성·예약 | 802.1Qcc-2018 | CUC·CNC 중앙 구성 모델 |\n| 프로파일 | IEC/IEEE 60802-2026(산업), 802.1DG-2025(차량), 802.1CM(프런트홀) | 분야별 기능 조합 |\n\n- IEC/IEEE 60802(산업 자동화 TSN 프로파일)는 IEEE 802.1 공식 페이지에 2026-06-29 발행으로 표시되어 있다.\n\n## 3. 시간 인지 셰이퍼(802.1Qbv)와 보호 대역\n~~~text\n사이클 500 μs (gPTP로 모든 브리지 정렬)\n|<- TT 창 30 μs ->|<-------------- BE 창 470 μs -------------->|\n GCL: T0 [TC7=open, TC0..6=closed]  T1 [TC7=closed, TC0..6=open]  → 반복\n BE 창 끝 부분: 끝나기 전에 TT 창이 시작될 BE 프레임은 전송 시작 금지(보호 대역)\n~~~\n\n~~~python\n# 802.1Qbv 시간 인지 셰이퍼(TAS) 이산 사건 시뮬레이션: 한 출력 포트, TT 큐와 BE 큐\n# 1 Gbps, 사이클 500 μs. GCL: [0,30) μs TT 게이트만 열림, [30,500) μs BE 게이트만 열림\nimport random\nrandom.seed(3)\nRATE = 1000                                  # 비트/μs (1 Gbps)\ndef tx(n):                                   # 프리앰블·SFD 8B + IFG 12B 포함 전송 시간(μs)\n    return (n + 20) * 8 / RATE\n\nCYCLE, TT_WIN, N = 500, 30, 200              # 200 사이클 = 100 ms\ntt = [(c * CYCLE + k * 0.5, 128) for c in range(N) for k in range(2)]   # 사이클마다 TT 2개\nbe, t = [], 0.0\nwhile t < N * CYCLE:                         # BE 배경 트래픽 약 60% 부하\n    size = random.choice((64, 512, 1518))\n    t += random.expovariate(0.6 * RATE / ((size + 20) * 8))\n    be.append((t, size))\n\ndef run(gated):\n    q_tt, q_be, now, i, j, worst = [], [], 0.0, 0, 0, 0.0\n    while i < len(tt) or q_tt:\n        while i < len(tt) and tt[i][0] <= now: q_tt.append(tt[i]); i += 1\n        while j < len(be) and be[j][0] <= now: q_be.append(be[j]); j += 1\n        off = now % CYCLE\n        tt_open = (not gated) or off < TT_WIN\n        be_open = (not gated) or off >= TT_WIN\n        nxt_win = now - off + CYCLE          # 다음 TT 창 시작\n        if q_tt and tt_open:                 # 엄격 우선순위: TT 먼저\n            a, s = q_tt.pop(0); now += tx(s); worst = max(worst, now - a)\n        elif q_be and be_open and (not gated or now + tx(q_be[0][1]) <= nxt_win):\n            a, s = q_be.pop(0); now += tx(s)  # 길이 인지 보호 대역: 창을 침범할 프레임은 보류\n        else:\n            cands = [x[0] for x in (tt[i:i+1] + be[j:j+1])]\n            if gated:\n                cands.append(now - off + (TT_WIN if off < TT_WIN else CYCLE))\n            now = max(now + 1e-9, min(cands)) if cands else now + 1\n    return round(worst, 3)\n\nideal = round(2 * tx(128) - 0.5, 3)          # 두 번째 TT 프레임: 앞 프레임 뒤에서 대기 후 전송\nungated, gated = run(False), run(True)\nassert gated == ideal                        # 게이트 적용: BE 간섭 0 → 지연이 확정(결정적)\nassert ungated <= tx(1518) + ideal           # 게이트 없음: 최대 BE 프레임 하나만큼 막힐 수 있음\nprint('우선순위만 TT 최악 지연:', ungated, 'μs')   # → 우선순위만 TT 최악 지연: 14.133 μs\nprint('Qbv 적용   TT 최악 지연:', gated, 'μs')     # → Qbv 적용   TT 최악 지연: 1.868 μs\nprint('최대 BE 프레임 차단 시간:', tx(1518), 'μs') # → 최대 BE 프레임 차단 시간: 12.304 μs\n~~~\n\n- 해석: 우선순위만 쓰면 TT 프레임도 이미 전송 중인 최대 BE 프레임(12.304 μs) 뒤에 막혀 최악 지연이 14 μs대로 커진다. Qbv + 길이 인지 보호 대역이면 BE 간섭이 0이 되어 지연이 자기 전송 시간만으로 **확정**된다. 대가는 TT 창과 보호 대역만큼의 대역 낭비 → 프레임 선점(802.3br)으로 보호 대역을 12.3 μs에서 약 1.2 μs 수준으로 줄인다(근사).\n\n## 4. 시각 동기(802.1AS gPTP)\n~~~python\n# gPTP(802.1AS) 시각 동기: 링크 지연 측정(Pdelay)과 오프셋 계산, 경로 비대칭의 영향\n# 타임스탬프 단위 ns. 슬레이브 시계는 마스터보다 +1500 ns 앞서 있다고 가정\nOFFSET, D_MS, D_SM = 1500, 400, 400      # 실제 오프셋, 마스터→슬레이브, 슬레이브→마스터 지연\n\ndef exchange(d_ms, d_sm, offset):\n    t1 = 10_000                          # 마스터 송신(마스터 시계)\n    t2 = t1 + d_ms + offset              # 슬레이브 수신(슬레이브 시계)\n    t3 = t2 + 5_000                      # 슬레이브 응답 송신(슬레이브 시계)\n    t4 = t3 - offset + d_sm              # 마스터 수신(마스터 시계)\n    delay = ((t2 - t1) + (t4 - t3)) / 2  # 평균 경로 지연 = 왕복/2 (대칭 가정)\n    off = ((t2 - t1) - (t4 - t3)) / 2    # 추정 오프셋\n    return delay, off\n\nprint(exchange(D_MS, D_SM, OFFSET))      # → (400.0, 1500.0)\n# 비대칭: 한쪽이 100 ns 더 길면 오프셋 추정이 (d_ms − d_sm)/2 = 50 ns 틀어짐 → 보정 파라미터 필요\nprint(exchange(450, 350, OFFSET))        # → (400.0, 1550.0)\n\n# 주파수 차(rateRatio): 마스터 주기 메시지 간격 대비 슬레이브가 잰 간격\nm = [0, 125_000_000, 250_000_000]                  # 마스터 시각(125 ms 간격 Sync)\ns = [x + x * 20e-6 for x in m]                     # 슬레이브 시계가 +20 ppm 빠름\nratio = (s[2] - s[0]) / (m[2] - m[0])\nprint(f'{(ratio - 1) * 1e6:.1f} ppm')              # → 20.0 ppm\n# 홉마다 브리지가 체류 시간(residence time)·링크 지연을 correctionField에 더해 누적 오차를 줄임\n~~~\n\n- 홉마다 하드웨어 타임스탬프와 체류 시간 보정이 있어야 다중 홉에서도 서브 μs 동기가 유지된다. 비대칭(예: 광 송수신 파장·케이블 차이)은 측정으로 알 수 없으므로 보정값을 구성해야 한다.\n\n## 5. 신뢰성: FRER(802.1CB)와 DetNet PREOF\n- 송신(또는 중간) 노드가 스트림 프레임에 순번(R-TAG)을 붙여 서로 겹치지 않는 두 경로로 복제하고, 합류 노드가 순번으로 중복을 제거한다. 경로별 손실이 독립 p이면 최종 손실 ≈ p², 재전송이 없어 **전환 시간 0(무손실 이중화)**. 대신 대역 2배와 경로 분리 설계가 필요하다.\n- DetNet은 같은 기능을 PREOF(Packet Replication·Elimination·Ordering Functions)로 IP/MPLS 계층에서 제공한다.\n\n## 6. DetNet과 5G-TSN, 실무 동향\n| 구분 | TSN | DetNet |\n|---|---|---|\n| 표준 기구 | IEEE 802.1 | IETF DetNet WG |\n| 계층 | L2 브리지 | L3(IP)·MPLS |\n| 범위 | 캠퍼스·공장·차량 내 | 광역·사업자망 |\n| 핵심 문서 | 802.1Q-2022 등 | RFC 8655(아키텍처), 8938·8939·8964(데이터 평면) |\n\n- 5G-TSN: 3GPP Rel-16에서 5G 시스템 전체를 논리 TSN 브리지로 노출(단말 측 DS-TT, 망 측 NW-TT, 제어는 TSN AF가 CNC와 연동). URLLC와 결합해 무선 구간을 산업 TSN에 포함.\n- 산업 응용: OPC UA over TSN(OPC UA FX)으로 벤더 간 제어 통신 통합 추진.\n- 리눅스: taprio qdisc(Qbv), etf qdisc(시각 기반 송신), linuxptp(ptp4l·phc2sys)로 NIC 하드웨어 타임스탬프를 활용해 시험망을 만들 수 있다.\n\n> 기술사 포인트: \"평균이 아니라 최악 지연\" 문제 제기 → 기능별 TSN 표준 지도(동기·셰이핑·신뢰성·구성) → Qbv GCL 그림과 보호 대역·선점 계산 → TSN vs DetNet 비교표 → 5G-TSN 연계와 도입 과제(구성 복잡도, 장비 호환, 스케줄 계산 도구)를 견해로.",
 "sum": "TSN은 IEEE 802.1의 시간 확정 이더넷 표준군으로, gPTP(802.1AS)로 시계를 맞추고 시간 인지 셰이퍼(802.1Qbv)·프레임 선점(802.1Qbu/802.3br)으로 최악 지연을 확정하며, FRER(802.1CB)로 무손실 이중화를, 802.1Qcc로 중앙 구성을 제공한다. IETF DetNet은 같은 보장을 IP·MPLS 구간으로 확장하고, 3GPP Rel-16은 5G 시스템을 논리 TSN 브리지로 통합한다.",
 "essay": {
  "q": "시간 확정 네트워크(TSN·DetNet)에 대하여 가. 최선형 이더넷의 한계와 결정적 지연 요구 나. TSN 핵심 표준(시간 동기·셰이핑·신뢰성·자원 관리) 다. 시간 인지 셰이퍼(802.1Qbv)와 프레임 선점의 동작 라. DetNet 및 5G-TSN 연계 방안",
  "intro": "스마트 팩토리·차량·5G 프런트홀은 평균 지연이 아니라 최악 지연과 손실 상한을 요구하며, 이를 표준 이더넷과 IP 위에서 보장하려는 기술이 TSN·DetNet이다.",
  "body": [
   "최선형 이더넷의 한계(큐 공유·비선점 차단·혼잡 손실·시계 불일치)와 결정적 네트워크 요건(지연·지터 상한, 무손실)",
   "TSN 표준 지도: 802.1AS(gPTP), 802.1Qbv·Qbu/802.3br·Qch·Qcr, 802.1CB·Qci, 802.1Qcc(CUC·CNC), 프로파일(IEC/IEEE 60802·802.1DG·802.1CM)",
   "Qbv 게이트 제어 목록과 보호 대역, 프레임 선점에 의한 차단 지연 감소 계산, gPTP 오프셋·비대칭 오차",
   "DetNet(RFC 8655, PREOF, IP/MPLS 데이터 평면)과 5G-TSN(DS-TT·NW-TT·TSN AF) 통합, 도입 과제"
  ],
  "concl": "TSN은 장비 기능보다 망 전체 스케줄 계산과 구성 자동화가 성패를 좌우하므로, 중앙 구성(CNC)과 YANG 기반 자동화를 함께 도입해야 한다.",
  "kw": [
   "결정적",
   "gPTP",
   "802.1Qbv",
   "게이트 제어 목록",
   "보호 대역",
   "프레임 선점",
   "FRER",
   "DetNet",
   "5G-TSN"
  ]
 },
 "rel": [
  "ad-qos",
  "dc-ethernet",
  "ad-mobile-5g"
 ]
}
);
