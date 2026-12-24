/* 네트워크 코넬 노트 데이터 (ip3) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ip-routing-basics",
 "s": "ip",
 "area": "라우팅",
 "title": "라우팅의 원리와 라우팅 테이블",
 "kw": [
  "라우팅 vs 포워딩",
  "제어 평면·데이터 평면",
  "RIB·FIB",
  "최장 접두사 일치",
  "관리 거리(AD)",
  "메트릭",
  "ECMP",
  "VRF·PBR"
 ],
 "cues": [
  [
   "라우팅(routing)과 포워딩(forwarding)은 어떻게 다르며, RIB와 FIB는 어떤 관계인가?",
   "라우팅은 제어 평면(control plane)이 프로토콜·정적 설정으로 목적지별 최적 경로를 \"계산\"하는 일(수 초~분 단위)이고, 포워딩은 데이터 평면(data plane)이 패킷마다 테이블을 \"조회\"해 출력 포트로 내보내는 일(ns~μs 단위)이다. 프로토콜별 후보 경로를 모은 RIB(Routing Information Base)에서 최적 경로만 골라 FIB(Forwarding Information Base)로 내려 보내고, FIB는 하드웨어(TCAM·트라이)에 설치된다."
  ],
  [
   "최장 접두사 일치(Longest Prefix Match)란 무엇이고 왜 필요한가?",
   "목적지 주소와 일치하는 엔트리가 여럿일 때 접두사 길이가 가장 긴(가장 구체적인) 경로를 고르는 규칙. CIDR로 주소를 집약(10.0.0.0/8)하면서도 그 안의 일부(10.1.2.0/24)만 다른 곳으로 보내는 예외를 표현할 수 있어야 하기 때문이다. 0.0.0.0/0 기본 경로는 길이 0이라 항상 마지막 후보가 된다. 구현은 이진/다중 비트 트라이, 하드웨어 TCAM(길이순 우선순위)으로 한다."
  ],
  [
   "경로 선택 순서에서 관리 거리(AD)와 메트릭은 각각 무엇을 비교하는가?",
   "순서는 ① 최장 접두사 일치(서로 다른 접두사는 경쟁하지 않고 모두 FIB에 들어감) ② 같은 접두사면 AD가 낮은 출처(프로토콜 간 신뢰도: Cisco 기본 connected 0, static 1, eBGP 20, OSPF 110, IS-IS 115, RIP 120, iBGP 200) ③ 같은 프로토콜 안에서는 메트릭이 낮은 경로 ④ 메트릭까지 같으면 ECMP. AD는 서로 단위가 다른 메트릭(홉 수 vs 비용)을 비교할 수 없어서 둔 장치이며 장비 벤더별 값이라 표준이 아니다."
  ],
  [
   "거리 벡터·링크 상태·경로 벡터 알고리즘을 비교하면?",
   "거리 벡터는 이웃에게 \"목적지별 거리\"만 알리고 벨만-포드로 계산(RIP·EIGRP), 정보가 적고 단순하지만 수렴이 느리고 무한대 카운트 위험이 있다. 링크 상태는 전체에 \"내 링크 상태\"를 플러딩해 모두가 같은 지도(LSDB)로 다익스트라 SPF 계산(OSPF·IS-IS), 수렴이 빠르고 루프가 적지만 메모리·CPU를 쓰고 영역 설계가 필요하다. 경로 벡터는 거리 대신 거쳐 온 AS 목록(AS_PATH)을 실어 루프를 막고 정책을 적용(BGP)하며 도메인 간 확장성과 정책성이 강점이다."
  ],
  [
   "ECMP는 어떻게 트래픽을 나누며, 링크 하나가 빠지면 어떤 문제가 생기는가?",
   "ECMP(Equal-Cost Multi-Path)는 비용이 같은 다음 홉 여러 개에 5-튜플 해시로 플로 단위 분산을 해서 플로 안의 순서를 지킨다(패킷 단위 분산은 재정렬 유발). 단순 \"해시 mod N\"은 N이 바뀌면 대부분의 플로가 다른 경로로 옮겨져 상태 기반 장비(LB·방화벽)에서 연결이 끊긴다. 그래서 버킷 테이블을 두고 빠진 다음 홉의 버킷만 재배정하는 resilient hashing을 쓴다. 엘리펀트 플로가 한 링크에 몰리는 해시 극화(polarization)도 한계다."
  ],
  [
   "VRF와 정책 기반 라우팅(PBR)은 각각 언제 쓰는가?",
   "VRF(Virtual Routing and Forwarding)는 한 장비 안에 독립된 라우팅 테이블 여러 개를 만들어 주소가 겹치는 고객·테넌트·관리망을 분리한다(MPLS L3VPN의 PE, 리눅스 VRF 디바이스). PBR은 목적지 대신 출발지·포트·DSCP 등 다른 조건으로 다음 홉을 정한다(특정 대역만 다른 ISP로, 리눅스 ip rule + 다중 테이블). 둘 다 최장 접두사 일치라는 기본 규칙 위에 \"어느 테이블을 볼지\"를 정하는 장치다."
  ]
 ],
 "notes": "## 1. 개념 — 라우팅과 포워딩\n- 라우팅은 \"어디로 가야 하는가\"를 계산하는 제어 평면 작업, 포워딩은 \"이 패킷을 어느 포트로 보낼까\"를 조회하는 데이터 평면 작업이다. 두 평면을 나눴기 때문에 라우팅 프로토콜이 느려도(초 단위) 패킷 처리는 선속도(ns 단위)를 유지한다.\n- 라우터는 홉 단위로 다음 홉만 정한다. 종단 간 경로는 각 라우터 결정의 연쇄이므로 테이블이 서로 어긋나면 루프·블랙홀이 생긴다.\n\n| 구분 | 제어 평면 | 데이터 평면 |\n|---|---|---|\n| 일 | 경로 계산·교환(OSPF·BGP·정적) | 헤더 조회·TTL 감소·체크섬·큐잉 |\n| 자료구조 | RIB(프로토콜별 후보 전체) | FIB(최적 경로만, 다음 홉·인터페이스) |\n| 시간 척도 | 수 ms~수 분(수렴) | ns~μs(패킷마다) |\n| 구현 | 라우팅 엔진 CPU, FRR·BIRD | ASIC·TCAM, 리눅스 커널 fib_trie |\n| SDN에서 | 중앙 컨트롤러로 분리 | 스위치에 남음 |\n\n## 2. 라우팅 테이블의 구성\n- 경로 출처: ① 직접 연결(connected) ② 정적(static, 플로팅 정적 = AD를 높게 준 백업) ③ 동적(IGP·BGP) ④ 기본 경로 0.0.0.0/0(게이트웨이 오브 라스트 리조트).\n- 엔트리 필드: 목적지 접두사/길이, 다음 홉, 출력 인터페이스, 출처·AD, 메트릭, 경과 시간. 리눅스에서는 다음처럼 보인다.\n\n~~~bash\n$ ip route show\ndefault via 203.0.113.1 dev eth0 proto static metric 100\n10.1.0.0/16 nhid 31 proto ospf metric 20\n\tnexthop via 10.0.0.1 dev eth1 weight 1\n\tnexthop via 10.0.0.2 dev eth2 weight 1\n$ ip route get 10.1.2.200      # 실제로 어떤 경로가 선택되는지(LPM 결과) 확인\n~~~\n\n## 3. 최장 접두사 일치(LPM)와 트라이 구현\n- CIDR 이후 목적지 주소에는 클래스 경계가 없으므로 \"일치하는 엔트리 중 가장 긴 것\"을 찾는 문제가 된다. 이진 트라이는 주소 비트를 하나씩 따라 내려가며 마지막으로 만난 경로를 기억한다(최대 32단계, IPv6는 128단계). 실제 구현은 경로 압축(Patricia)·다중 비트 스트라이드(LC-trie, 리눅스 fib_trie)·TCAM으로 단계를 줄인다.\n\n~~~python\nimport ipaddress\n\nclass Node:\n    __slots__ = ('child', 'route')\n    def __init__(self):\n        self.child = [None, None]\n        self.route = None\n\nroot = Node()\n\ndef insert(prefix, nh):\n    net = ipaddress.ip_network(prefix)\n    node, v = root, int(net.network_address)\n    for i in range(net.prefixlen):\n        b = (v >> (31 - i)) & 1\n        if node.child[b] is None:\n            node.child[b] = Node()\n        node = node.child[b]\n    node.route = (prefix, nh)\n\ndef lookup(addr):\n    node, best, v, steps = root, root.route, int(ipaddress.ip_address(addr)), 0\n    for i in range(32):\n        node = node.child[(v >> (31 - i)) & 1]\n        if node is None:\n            break\n        steps += 1\n        if node.route:\n            best = node.route        # 더 긴 일치를 만날 때마다 갱신\n    return best, steps\n\ntable = [('0.0.0.0/0', 'ISP'), ('10.0.0.0/8', 'core'), ('10.1.0.0/16', 'dc1'),\n         ('10.1.2.0/24', 'rack7'), ('10.1.2.128/25', 'fw')]\nfor p, nh in table:\n    insert(p, nh)\n\nfor a in ['10.1.2.200', '10.1.2.5', '10.1.9.9', '10.200.0.1', '8.8.8.8']:\n    (p, nh), steps = lookup(a)\n    brute = max((ipaddress.ip_network(q) for q, _ in table\n                 if ipaddress.ip_address(a) in ipaddress.ip_network(q)),\n                key=lambda n: n.prefixlen)\n    assert str(brute) == p             # 전수 비교와 일치\n    print(f'{a:<11} → {p:<14} {nh:<5} (트라이 {steps}단계)')\n# → 10.1.2.200  → 10.1.2.128/25  fw    (트라이 25단계)\n# → 10.1.2.5    → 10.1.2.0/24    rack7 (트라이 24단계)\n# → 10.1.9.9    → 10.1.0.0/16    dc1   (트라이 20단계)\n# → 10.200.0.1  → 10.0.0.0/8     core  (트라이 8단계)\n# → 8.8.8.8     → 0.0.0.0/0      ISP   (트라이 6단계)\n~~~\n\n## 4. 경로 선택 순서 — LPM → AD → 메트릭 → ECMP\n| 출처(Cisco 기본 AD) | AD | 출처 | AD |\n|---|---|---|---|\n| 직접 연결 | 0 | OSPF | 110 |\n| 정적 | 1 | IS-IS | 115 |\n| eBGP | 20 | RIP | 120 |\n| EIGRP 내부 | 90 | iBGP | 200 |\n| EIGRP 외부 | 170 | 사용 안 함 | 255 |\n\n- AD는 벤더별 값(주니퍼는 \"preference\"로 OSPF 내부 10 등 다름)이라 표준이 아니다. 접두사가 다르면 AD를 비교하지 않는다: OSPF의 10.1.2.0/24는 정적 10.1.0.0/16보다 AD가 높아도 그 대역에서는 이긴다.\n\n~~~python\n# RIB(프로토콜별 후보) → FIB(접두사별 최적) 선택, 장애 시 플로팅 정적 경로로 전환\nrib = [  # (접두사, 출처, AD, 메트릭, 다음 홉)\n    ('10.1.0.0/16', 'ospf', 110, 20, '10.0.0.1'),\n    ('10.1.0.0/16', 'rip', 120, 2, '10.0.0.9'),\n    ('10.1.0.0/16', 'static', 250, 0, '10.0.0.5'),   # 플로팅 정적(백업)\n    ('10.2.0.0/16', 'ospf', 110, 30, '10.0.0.1'),\n    ('10.2.0.0/16', 'ospf', 110, 30, '10.0.0.2'),    # 동일 비용 → ECMP\n    ('10.2.0.0/16', 'ibgp', 200, 0, '172.16.0.1'),\n    ('0.0.0.0/0', 'static', 1, 0, '203.0.113.1'),\n]\n\ndef build_fib(rib, max_paths=4):\n    fib = {}\n    for p in sorted({r[0] for r in rib}):\n        cands = [r for r in rib if r[0] == p]\n        best = min((r[2], r[3]) for r in cands)          # AD 먼저, 다음 메트릭\n        nhs = [r[4] for r in cands if (r[2], r[3]) == best][:max_paths]\n        src = next(r[1] for r in cands if (r[2], r[3]) == best)\n        fib[p] = (src, best, nhs)\n    return fib\n\nfor p, v in build_fib(rib).items():\n    print(p, v)\n# → 0.0.0.0/0 ('static', (1, 0), ['203.0.113.1'])\n# → 10.1.0.0/16 ('ospf', (110, 20), ['10.0.0.1'])\n# → 10.2.0.0/16 ('ospf', (110, 30), ['10.0.0.1', '10.0.0.2'])\n\ndown = [r for r in rib if not (r[0] == '10.1.0.0/16' and r[1] in ('ospf', 'rip'))]\nprint(build_fib(down)['10.1.0.0/16'])   # → ('static', (250, 0), ['10.0.0.5'])\n~~~\n\n## 5. 라우팅 알고리즘 분류\n| 항목 | 거리 벡터 | 링크 상태 | 경로 벡터 |\n|---|---|---|---|\n| 알리는 정보 | 목적지별 거리 | 내 링크 상태(LSA) | 목적지별 AS 경로 + 속성 |\n| 받는 대상 | 직접 이웃 | 영역 전체(플러딩) | 피어(TCP 세션) |\n| 계산 | 분산 벨만-포드 | 각자 다익스트라 SPF | 정책 + 결정 과정 |\n| 수렴 | 느림, 무한대 카운트 | 빠름 | 느림(분 단위 가능) |\n| 루프 방지 | 스플릿 호라이즌 등 | 동일 LSDB | AS_PATH에 자기 AS 있으면 폐기 |\n| 대표 | RIP, EIGRP(DUAL) | OSPF, IS-IS | BGP |\n\n- IGP(Interior Gateway Protocol)는 한 관리 도메인(AS) 안에서 최단 경로를, EGP(BGP)는 AS 사이에서 정책에 맞는 경로를 찾는다. 정적 라우팅은 계산이 없지만 장애를 스스로 감지하지 못한다(BFD·IP SLA 추적과 결합).\n- 수렴 중에는 라우터마다 FIB 갱신 시점이 달라 잠깐의 마이크로루프가 생긴다. TTL이 무한 순환을 막고, LFA·TI-LFA(세그먼트 라우팅)가 미리 계산한 백업으로 50 ms 안팎의 보호를 노린다.\n\n## 6. ECMP — 해시 분산과 재해싱 문제\n\n~~~python\nimport zlib\nflows = [f'10.0.{i // 250}.{i % 250}:{40000 + i}>10.9.0.1:443/tcp' for i in range(1000)]\nh = [zlib.crc32(f.encode()) for f in flows]          # 결정적 해시(5-튜플)\n\nmod4 = [x % 4 for x in h]\nprint([mod4.count(k) for k in range(4)])             # → [246, 254, 246, 254]\n\n# 다음 홉 3이 빠짐 ① 단순 mod N 재계산\nmod3 = [x % 3 for x in h]\nmoved_mod = sum(a != b for a, b in zip(mod4, mod3))\n# ② resilient hashing: 버킷 64개, 빠진 다음 홉의 버킷만 남은 홉에 재배정\nbuckets = [b % 4 for b in range(64)]\nalive = [0, 1, 2]\nnew = [nh if nh in alive else alive[b % 3] for b, nh in enumerate(buckets)]\nbefore = [buckets[x % 64] for x in h]\nafter = [new[x % 64] for x in h]\nmoved_res = sum(a != b for a, b in zip(before, after))\nprint(moved_mod, moved_res)                          # → 755 254\nassert moved_res == before.count(3)                  # 끊긴 링크의 플로만 이동\n~~~\n\n- 단순 mod N은 약 3/4의 플로가 이동했지만, resilient hashing은 원래 링크 3에 있던 플로만 옮겨졌다. 리눅스는 nexthop group의 resilient 타입, 스위치 ASIC은 resilient ECMP로 제공한다.\n\n## 7. 정책 기반 라우팅과 VRF\n- PBR: 출발지·DSCP·포트로 테이블을 고른다. 리눅스는 ip rule(우선순위 목록)로 어떤 테이블을 볼지 정한 뒤 그 테이블 안에서 LPM을 한다.\n- VRF: 테이블 자체를 인스턴스로 나눠 주소 중복을 허용한다. MPLS L3VPN의 PE는 고객별 VRF와 RD/RT로 경로를 구분하고(ip-mpls), 데이터센터 EVPN은 테넌트별 L3VNI-VRF를 둔다.\n\n## 8. 실무 연결·최신 동향\n- 클라우드 VPC 라우트 테이블도 LPM이며 \"더 구체적인 경로가 이긴다\"는 규칙으로 방화벽 어플라이언스 삽입·트래픽 우회를 설계한다.\n- 쿠버네티스: Calico·Cilium·MetalLB는 노드에서 BGP로 파드 CIDR·서비스 VIP를 광고하고, 노드 커널 FIB가 실제 포워딩을 한다. kube-proxy는 라우팅이 아니라 NAT(DNAT) 계층이다.\n- 인터넷 풀 테이블은 2026년 1월 기준 IPv4 약 105만, IPv6 약 24만 개 접두사다(APNIC \"BGP in 2025\"). 이를 TCAM·외부 메모리에 담아야 하므로 경로 집약과 FIB 압축이 하드웨어 비용과 직결된다.\n\n> 기술사 포인트: \"라우팅 = 계산(제어 평면), 포워딩 = 조회(데이터 평면)\"로 시작해 LPM → AD → 메트릭 → ECMP 순서를 표로 쓰고, 트라이 조회 추적과 플로팅 정적·resilient ECMP 같은 운영 장치를 견해로 연결하면 차별화된다.",
 "sum": "라우팅은 제어 평면이 RIB에서 최적 경로를 계산하는 일, 포워딩은 데이터 평면이 FIB를 최장 접두사 일치로 조회하는 일이다. 같은 접두사는 AD → 메트릭 → ECMP 순으로 고르며, 알고리즘은 거리 벡터·링크 상태·경로 벡터로 나뉜다. VRF·PBR은 어느 테이블을 볼지 정하고, ECMP는 resilient hashing으로 장애 시 플로 이동을 줄인다.",
 "essay": {
  "q": "IP 라우팅에 대하여 가. 라우팅과 포워딩, RIB와 FIB의 관계 나. 최장 접두사 일치와 경로 선택 순서(관리 거리·메트릭) 다. 거리 벡터·링크 상태·경로 벡터 비교 라. 데이터센터에서 ECMP 설계 시 고려 사항",
  "intro": "라우팅은 제어 평면의 경로 계산, 포워딩은 데이터 평면의 패킷 조회로 분리되어 확장성과 선속도 처리를 동시에 달성한다.",
  "body": [
   "제어/데이터 평면 비교표, RIB(프로토콜별 후보) → 최적 선택 → FIB(TCAM·트라이) 설치 흐름",
   "LPM 정의와 트라이 조회 추적(10.1.2.200 → /25), 선택 순서 LPM → AD(connected 0·static 1·eBGP 20·OSPF 110·RIP 120) → 메트릭 → ECMP, 플로팅 정적 경로",
   "거리 벡터(벨만-포드·무한대 카운트)·링크 상태(LSA 플러딩·SPF)·경로 벡터(AS_PATH·정책) 비교표와 IGP/EGP 구분",
   "ECMP 5-튜플 해시와 플로 순서 보장, mod N 재해싱 문제와 resilient hashing, 엘리펀트 플로·해시 극화 대응"
  ],
  "concl": "경로 계산보다 \"장애 시 무엇이 얼마나 흔들리는가\"가 운영 품질을 결정하므로, LPM 설계(집약)와 resilient ECMP·빠른 감지(BFD)를 함께 설계해야 한다.",
  "kw": [
   "제어 평면",
   "데이터 평면",
   "RIB",
   "FIB",
   "최장 접두사 일치",
   "관리 거리",
   "메트릭",
   "ECMP",
   "VRF"
  ]
 },
 "rel": [
  "ip-ipv4-subnet",
  "ip-link-state",
  "ip-bgp"
 ]
},
{
 "id": "ip-distance-vector",
 "s": "ip",
 "area": "라우팅",
 "title": "거리 벡터 라우팅과 RIP",
 "kw": [
  "벨만-포드 방정식",
  "홉 수",
  "무한대 카운트",
  "스플릿 호라이즌",
  "포이즌 리버스",
  "홀드다운",
  "트리거드 업데이트",
  "DUAL"
 ],
 "cues": [
  [
   "벨만-포드 방정식으로 거리 벡터 라우팅의 동작을 설명하면?",
   "D_x(y) = min_v { c(x,v) + D_v(y) } — x에서 y까지의 최소 비용은 이웃 v까지의 링크 비용과 v가 알려 준 y까지의 거리 합 중 최솟값이다. 각 라우터는 자기 거리 벡터를 이웃에게만 주기적·변경 시 보내고, 받은 벡터로 다시 계산하는 일을 반복한다(분산·비동기·반복). 전체 지도를 모르고 \"소문\"만으로 계산하므로 좋은 소식은 빨리, 나쁜 소식은 느리게 퍼진다."
  ],
  [
   "RIP의 메트릭과 타이머, 규모 제약은?",
   "메트릭은 홉 수이며 최대 15, 16을 무한대(도달 불가)로 정의해 망 지름이 15홉으로 제한된다. RFC 2453 기준 30초마다 전체 테이블 갱신(동기화 방지를 위해 무작위 흔들기), 180초 동안 갱신이 없으면 경로를 16으로 표시(timeout), 다시 120초 뒤 삭제(garbage-collection). UDP 520(RIPng는 521)을 쓰고 메시지당 최대 25개 경로를 싣는다. 링크 대역폭을 반영하지 않는 것도 한계다."
  ],
  [
   "무한대 카운트(count-to-infinity) 문제는 어떻게 생기는가?",
   "A—B—C에서 C 쪽 목적지가 끊기면, C의 \"도달 불가\" 소식보다 먼저 B가 A로부터 \"나는 그 목적지까지 3\"이라는 옛 정보를 받는다. A의 경로는 사실 B를 거치는 것인데 B는 이를 모르고 A를 경유한다고 믿어 4로 갱신하고, A는 다시 5로… 서로를 거쳐 가는 루프가 생기며 거리가 한 번에 1~2씩 16까지 올라간다. 30초 주기로는 수 분간 루프와 블랙홀이 지속된다."
  ],
  [
   "무한대 카운트의 해결책 네 가지와 한계는?",
   "① 스플릿 호라이즌: 경로를 배운 인터페이스로는 그 경로를 광고하지 않음 ② 포이즌 리버스: 광고하되 16(무한대)으로 광고해 확실히 끊음(메시지 증가) ③ 홀드다운: 경로가 나빠지면 일정 시간 더 좋은 듯한 정보를 무시(수렴 지연) ④ 트리거드 업데이트: 변경 즉시 알림. 그러나 스플릿 호라이즌·포이즌 리버스는 두 라우터 사이 루프만 막고, 세 대 이상이 고리를 이루면 메시지 손실·타이밍에 따라 여전히 무한대 카운트가 생긴다. 근본 해결은 경로 벡터(AS_PATH)나 DUAL 같은 루프 없는 조건이다."
  ],
  [
   "RIPv1·RIPv2·RIPng의 차이는?",
   "RIPv1(RFC 1058)은 클래스풀(서브넷 마스크 없음)이라 VLSM·CIDR 불가, 브로드캐스트 갱신, 인증 없음. RIPv2(RFC 2453)는 서브넷 마스크·다음 홉·라우트 태그 필드를 넣어 클래스리스를 지원하고 224.0.0.9 멀티캐스트와 인증을 쓴다. RIPng(RFC 2080)는 IPv6용으로 UDP 521, FF02::9 멀티캐스트를 쓰고 인증은 IPsec에 맡긴다."
  ],
  [
   "EIGRP의 DUAL에서 실현 가능 후속자(feasible successor)와 실현 가능 조건은?",
   "FD(Feasible Distance)는 내가 가진 최적 거리, RD(Reported Distance)는 이웃이 알려 준 그 이웃의 거리다. 실현 가능 조건(FC)은 RD < FD이며, 이를 만족하는 이웃은 나를 거쳐 돌아올 수 없으므로 루프가 없다. 최적 이웃이 후속자(successor), FC를 만족하는 나머지가 실현 가능 후속자이며, 후속자가 죽으면 계산 없이 즉시 실현 가능 후속자로 전환한다. 없으면 Active 상태로 이웃에게 질의(query)를 보낸다."
  ]
 ],
 "notes": "## 1. 개념 — 벨만-포드 방정식\n- 거리 벡터(Distance Vector)는 각 라우터가 \"목적지별 (거리, 다음 홉)\" 표를 이웃과만 교환하는 방식이다. 핵심 식은 D_x(y) = min_v { c(x,v) + D_v(y) }.\n- 특성: ① 분산 — 전체 지도 없이 이웃 정보만 ② 반복 — 변화가 없을 때까지 ③ 비동기 — 라우터마다 다른 시점에 갱신. 정당성 증명은 알고리즘 사이트에서 다루고, 여기서는 프로토콜 동작과 장애 시 거동을 본다.\n\n~~~python\nimport heapq\n# 5개 라우터, 링크 비용. 매 라운드 모든 라우터가 이웃에게 벡터를 보내고 다시 계산\nlinks = {('A', 'B'): 1, ('A', 'C'): 5, ('B', 'C'): 2, ('B', 'D'): 4, ('C', 'D'): 1, ('D', 'E'): 3}\nnbr = {}\nfor (u, v), c in links.items():\n    nbr.setdefault(u, {})[v] = c\n    nbr.setdefault(v, {})[u] = c\nnodes = sorted(nbr)\nINF = float('inf')\nD = {x: {y: (0 if x == y else INF) for y in nodes} for x in nodes}\n\nrnd = 0\nwhile True:\n    new = {x: {y: 0 if x == y else min(c + D[v][y] for v, c in nbr[x].items())\n               for y in nodes} for x in nodes}\n    rnd += 1\n    print(f'라운드 {rnd}: A의 벡터', [new['A'][y] for y in nodes])\n    if new == D:\n        break\n    D = new\n# → 라운드 1: A의 벡터 [0, 1, 5, inf, inf]\n# → 라운드 2: A의 벡터 [0, 1, 3, 5, inf]\n# → 라운드 3: A의 벡터 [0, 1, 3, 4, 8]\n# → 라운드 4: A의 벡터 [0, 1, 3, 4, 7]\n# → 라운드 5: A의 벡터 [0, 1, 3, 4, 7]\n\ndef dijkstra(s):\n    dist, pq = {s: 0}, [(0, s)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if d > dist[u]:\n            continue\n        for v, c in nbr[u].items():\n            if d + c < dist.get(v, INF):\n                dist[v] = d + c\n                heapq.heappush(pq, (d + c, v))\n    return dist\nassert all(D[x][y] == dijkstra(x)[y] for x in nodes for y in nodes)\nprint('수렴 = 다익스트라 결과와 일치')   # → 수렴 = 다익스트라 결과와 일치\n~~~\n\n- 라운드 3에서 A→E가 8(A-B-D-E)이었다가 라운드 4에 7(A-B-C-D-E)로 줄었다. 좋은 소식은 망 지름만큼의 라운드면 퍼진다.\n\n## 2. RIP 프로토콜\n| 항목 | RIPv1 | RIPv2 | RIPng |\n|---|---|---|---|\n| 표준 | RFC 1058 (1988) | RFC 2453 (1998) | RFC 2080 (1997) |\n| 주소 | 클래스풀(마스크 없음) | 클래스리스(마스크·다음 홉·태그) | IPv6 접두사 |\n| 전송 | UDP 520 브로드캐스트 | UDP 520, 224.0.0.9 | UDP 521, FF02::9 |\n| 인증 | 없음 | 평문·MD5(이후 확장) | IPsec에 위임 |\n| 공통 | 홉 수 메트릭, 16 = 무한대, 30초 주기 갱신 | | |\n\n~~~text\nRIPv2 메시지 (UDP 520)\n| command(1) | version(1)=2 | must be zero(2) |\n+-- 경로 엔트리 20바이트 × 최대 25개 -------------------+\n| address family(2)=2      | route tag(2)              |\n| IP address(4)                                         |\n| subnet mask(4)                                        |\n| next hop(4)                                           |\n| metric(4) : 1~15, 16 = 도달 불가                      |\n~~~\n\n- 타이머(RFC 2453): 갱신 30초(±무작위), timeout 180초 후 메트릭 16 표시, garbage-collection 120초 후 삭제. 시스코는 여기에 홀드다운 180초·flush 240초를 둔다.\n\n## 3. 무한대 카운트 재현\n- 직선 A—B—C, 망 N은 C에 직접 연결(C의 메트릭 1). C–N 인터페이스가 다운되면? 매 라운드 동시에 광고하고, 받은 광고만으로 다시 계산하는 단순 모델이다(광고가 없으면 \"모름\" = 16).\n\n~~~python\nINF = 16\nnbrs = {'A': ['B'], 'B': ['A', 'C'], 'C': ['B']}\n\ndef run(mode, max_rounds=30):\n    dist = {'A': 3, 'B': 2, 'C': 16}            # C–N 다운 직후\n    nh = {'A': 'B', 'B': 'C', 'C': None}\n    hist = [tuple(dist.values())]\n    for _ in range(max_rounds):\n        adv = {}\n        for x in nbrs:\n            for v in nbrs[x]:\n                if nh[x] == v and mode == 'split':\n                    continue                     # 배운 쪽으로는 광고 안 함\n                adv[(x, v)] = INF if (nh[x] == v and mode == 'poison') else dist[x]\n        nd, nn = {}, {}\n        for x in nbrs:\n            best, via = INF, None\n            for v in nbrs[x]:\n                if (v, x) in adv and min(INF, adv[(v, x)] + 1) < best:\n                    best, via = min(INF, adv[(v, x)] + 1), v\n            nd[x], nn[x] = best, via\n        if nd == dist:\n            break\n        dist, nh = nd, nn\n        hist.append(tuple(dist.values()))\n    return hist\n\nfor mode in ('none', 'split', 'poison'):\n    h = run(mode)\n    print(f'{mode:<6} {len(h) - 1:2d}라운드', h[:4], *(['...'] if len(h) > 4 else []))\n# → none   14라운드 [(3, 2, 16), (3, 4, 3), (5, 4, 5), (5, 6, 5)] ...\n# → split   2라운드 [(3, 2, 16), (3, 16, 16), (16, 16, 16)]\n# → poison  2라운드 [(3, 2, 16), (3, 16, 16), (16, 16, 16)]\n~~~\n\n- 보호 장치가 없으면 14라운드(30초 주기면 약 7분) 동안 A와 B가 서로를 다음 홉으로 가리키는 루프가 남는다. 스플릿 호라이즌·포이즌 리버스는 2라운드에 끝낸다.\n\n| 기법 | 동작 | 효과 | 한계 |\n|---|---|---|---|\n| 스플릿 호라이즌 | 배운 인터페이스로 재광고 금지 | 2노드 루프 제거 | 3노드 이상 고리에서는 실패 가능 |\n| 포이즌 리버스 | 배운 쪽으로 16으로 광고 | 잘못된 경로를 능동 삭제 | 갱신 메시지 크기 증가 |\n| 홀드다운 | 나빠진 경로는 일정 시간 새 정보 무시 | 잘못된 \"부활\" 방지 | 수렴 지연(분 단위) |\n| 트리거드 업데이트 | 변경 즉시 광고 | 수렴 가속 | 갱신 폭주 → 지연 타이머 필요 |\n| 최대 홉 16 | 무한대를 16으로 정의 | 카운트에 상한 | 망 지름 15홉 제한 |\n\n- 스플릿 호라이즌의 한계: 삼각형 A·B·C와 C에 붙은 D에서 C–D가 끊기고, C의 \"16\" 광고가 A에만 도착하면 B가 A에게 \"D까지 2\"를 알려 A→B→C→A 고리로 무한대 카운트가 다시 생긴다.\n\n## 4. EIGRP와 DUAL\n- EIGRP(RFC 7868, 2016 Informational로 공개된 시스코 프로토콜)는 대역폭·지연 기반 복합 메트릭과 DUAL(Diffusing Update Algorithm)로 \"루프가 없음이 보장된\" 백업을 미리 고른다. 전체 주기 갱신 대신 변경분만 보내고 Hello로 이웃을 유지한다.\n\n~~~python\n# 목적지 N에 대한 이웃 테이블: (이웃, 이웃이 알린 거리 RD, 이웃까지 링크 비용)\ntable = [('B', 20, 10), ('C', 25, 10), ('D', 40, 5), ('E', 10, 30)]\n\ndef dual(table):\n    total = {n: rd + c for n, rd, c in table}\n    succ = min(total, key=total.get)\n    fd = total[succ]\n    fs = [n for n, rd, c in table if n != succ and rd < fd]   # 실현 가능 조건 RD < FD\n    return succ, fd, fs\n\nprint(dual(table))                         # → ('B', 30, ['C', 'E'])\nt2 = [r for r in table if r[0] != 'B']     # 후속자 B 장애\nsucc, fd, fs = dual(t2)\nprint('새 후속자', succ, fd, '(질의 없이 전환: C가 FS였음)')   # → 새 후속자 C 35 (질의 없이 전환: C가 FS였음)\nprint(dual([('D', 40, 5)]))                # → ('D', 45, [])\n~~~\n\n- D는 RD 40 ≥ FD 30이라 FS가 아니다(D의 경로가 나를 거칠 수도 있다). 이처럼 FS가 없으면 Active로 질의를 확산하고, 응답이 오지 않으면 SIA(Stuck-In-Active)가 된다.\n\n## 5. 장단점과 쓰임\n- 장점: 구현·설정이 단순, 메모리·CPU 적음, 작은 망·스텁 망에 충분. 단점: 느린 수렴, 홉 수 메트릭, 15홉 제한, 주기적 전체 갱신 오버헤드.\n- 오늘날 RIP는 소규모·레거시·교육용이며, 거리 벡터의 아이디어는 BGP(경로 벡터)와 Babel(RFC 8966) 같은 프로토콜로 이어졌다. 데이터센터 언더레이는 OSPF·IS-IS·eBGP가 표준적이다.\n\n> 기술사 포인트: 벨만-포드 식 → 수렴 추적 → 무한대 카운트 재현 표 → 해결책 4가지와 \"3노드 이상에서는 실패\" 한계 → DUAL의 FC(RD < FD)로 루프 없는 백업을 보장하는 흐름으로 쓰면 고득점이다.",
 "sum": "거리 벡터는 이웃에게 목적지별 거리만 알리고 벨만-포드 식으로 분산 계산한다. RIP는 홉 수 메트릭(16 = 무한대)과 30초 주기 갱신을 쓰며, 무한대 카운트를 스플릿 호라이즌·포이즌 리버스·홀드다운·트리거드 업데이트로 완화하지만 3노드 이상 루프는 남는다. EIGRP의 DUAL은 RD < FD 조건으로 루프 없는 실현 가능 후속자를 미리 골라 즉시 전환한다.",
 "essay": {
  "q": "거리 벡터 라우팅에 대하여 가. 벨만-포드 방정식과 동작 원리 나. 무한대 카운트 문제의 발생 과정 다. 해결 기법과 한계 라. EIGRP DUAL의 루프 방지 원리",
  "intro": "거리 벡터는 이웃의 거리 정보만으로 최단 경로를 분산 계산하는 가장 단순한 동적 라우팅으로, 단순성 대신 수렴과 루프 문제를 안고 있다.",
  "body": [
   "D_x(y) = min_v{c(x,v) + D_v(y)}, 분산·반복·비동기, 라운드별 벡터 수렴 추적",
   "A—B—C 직선 망에서 C 쪽 장애 시 옛 정보 교환으로 3→4→5…16 증가, 루프·블랙홀 지속 시간(30초 × 라운드)",
   "스플릿 호라이즌·포이즌 리버스·홀드다운·트리거드 업데이트 비교표, 삼각형 고리에서의 실패, RIPv1/v2/RIPng 비교",
   "DUAL의 FD·RD·실현 가능 조건(RD < FD), 후속자·실현 가능 후속자, Active 질의와 SIA"
  ],
  "concl": "거리 벡터의 약점은 \"경로의 출처를 모른다\"는 데 있으므로, 경로 정보(AS_PATH)나 루프 없는 조건(DUAL)을 추가한 진화형을 쓰는 것이 현대 망의 해법이다.",
  "kw": [
   "벨만-포드",
   "거리 벡터",
   "RIP",
   "홉 수",
   "무한대 카운트",
   "스플릿 호라이즌",
   "포이즌 리버스",
   "홀드다운",
   "DUAL"
  ]
 },
 "rel": [
  "ip-routing-basics",
  "ip-link-state",
  "ip-bgp"
 ]
},
{
 "id": "ip-link-state",
 "s": "ip",
 "area": "라우팅",
 "title": "링크 상태 라우팅: OSPF와 IS-IS",
 "kw": [
  "LSA 플러딩",
  "LSDB",
  "다익스트라 SPF",
  "인접 관계 상태",
  "DR/BDR",
  "백본 영역 0",
  "ABR·ASBR",
  "IS-IS TLV"
 ],
 "cues": [
  [
   "링크 상태 라우팅의 동작 4단계는?",
   "① 이웃 발견·유지: Hello로 이웃을 찾고 생존 확인(OSPF 기본 Hello 10초·Dead 40초) ② LSA 생성·플러딩: 자기 링크와 비용을 LSA(Link State Advertisement)로 만들어 영역 전체에 신뢰성 있게 플러딩(순서 번호·나이·체크섬으로 최신본 판별) ③ LSDB 동기화: 영역 안 모든 라우터가 같은 지도(LSDB)를 갖게 됨 ④ SPF 계산: 각자 자신을 루트로 다익스트라를 돌려 최단 경로 트리를 만들고 RIB에 설치."
  ],
  [
   "OSPF 인접 관계 상태(Down→Full)와 각 단계에서 교환하는 패킷은?",
   "Down → Init(상대 Hello 수신) → 2-Way(상대 Hello에 내 RID가 보임, 여기서 DR/BDR 선출) → ExStart(마스터/슬레이브와 DBD 순서 번호 결정, RID 큰 쪽이 마스터) → Exchange(DBD로 LSA 헤더 목록 교환) → Loading(없는 LSA를 LSR로 요청, LSU로 받고 LSAck) → Full. 브로드캐스트 망의 DROther끼리는 2-Way에 머무는 것이 정상이며, ExStart/Exchange에서 멈추면 MTU 불일치를 의심한다."
  ],
  [
   "DR/BDR은 왜 필요하고 어떻게 선출되는가?",
   "이더넷 같은 다중 접근 망에서 n대가 모두 인접하면 n(n−1)/2개 인접과 LSA 중복 플러딩이 생긴다. DR(Designated Router)과 BDR을 두면 나머지는 DR·BDR과만 Full 인접(2(n−2)+1개)을 맺고, DR이 Network LSA(Type 2)를 대표로 생성한다. 선출은 인터페이스 우선순위가 가장 높은 라우터(0은 불참), 같으면 RID가 큰 라우터이며, 비선점(non-preemptive)이라 나중에 더 높은 라우터가 와도 기존 DR이 유지된다."
  ],
  [
   "OSPF 영역 구조와 주요 LSA 유형은?",
   "모든 영역은 백본 영역 0에 붙어야 하고(아니면 가상 링크), 영역 경계에 ABR, 외부 경로를 들여오는 곳에 ASBR이 있다. LSA: Type 1 Router(영역 내 각 라우터 링크), Type 2 Network(DR이 생성), Type 3 Summary(ABR이 영역 간 경로 요약), Type 4 ASBR Summary(ASBR 위치), Type 5 AS External(외부 경로, 전체 플러딩), Type 7 NSSA External. 스텁 영역은 Type 5를, 완전 스텁은 Type 3·4·5를 막고 기본 경로로 대체해 LSDB와 SPF 부담을 줄인다."
  ],
  [
   "OSPF 비용은 어떻게 계산하며 참조 대역폭 함정은 무엇인가?",
   "비용 = 참조 대역폭 ÷ 인터페이스 대역폭(최소 1)이며 경로 비용은 나가는 인터페이스 비용의 합이다. 시스코 기본 참조 대역폭은 100 Mbps라 1G·10G·100G가 모두 비용 1이 되어 10G 두 홉(2)보다 1G 한 홉(1)을 선호하는 잘못된 선택이 생긴다. 모든 라우터에서 auto-cost reference-bandwidth를 최대 링크 속도 이상으로 같게 맞추거나 비용을 명시한다."
  ],
  [
   "OSPF와 IS-IS의 차이와 대형 사업자가 IS-IS를 선호하는 이유는?",
   "OSPF는 IP 위(프로토콜 89)에서 동작하고 영역 경계가 라우터 안(ABR)에 있으며 OSPFv2(IPv4)와 OSPFv3(IPv6)가 별개다. IS-IS는 IP가 아닌 L2 위 CLNS로 직접 동작하고, 경계가 링크에 있으며(L1/L2), TLV 구조라 IPv6·TE·세그먼트 라우팅 확장을 새 TLV 추가로 쉽게 받아들인다. 그래서 단일 프로세스로 v4/v6를 다루고, IP 기반 공격 표면이 작고, 큰 단일 L2 영역에서도 안정적이라 사업자 백본에서 선호된다."
  ]
 ],
 "notes": "## 1. 개념과 동작 단계\n- 링크 상태(Link State)는 \"모두가 같은 지도를 갖고 각자 길을 찾는\" 방식이다. 거리 벡터가 소문(거리)을 전하는 것과 달리, 각 라우터는 자기 주변 사실(링크·비용)만 영역 전체에 알리고, 경로 계산은 각자 한다.\n\n| 단계 | 하는 일 | OSPF 구현 |\n|---|---|---|\n| 이웃 발견 | Hello로 양방향 확인·생존 감시 | Hello 10초 / Dead 40초(브로드캐스트), 224.0.0.5 |\n| LSA 생성·플러딩 | 링크 상태를 신뢰성 있게 전파 | LSU + LSAck, 순서 번호·LS Age(최대 3600초)·30분 재생성 |\n| LSDB 동기화 | 새 인접 시 DB 요약 교환 | DBD → LSR → LSU |\n| SPF 계산 | 자신을 루트로 다익스트라 | 최단 경로 트리 → RIB, SPF 스로틀링 |\n\n## 2. OSPF 패킷과 인접 관계 상태\n| 유형 | 패킷 | 용도 |\n|---|---|---|\n| 1 | Hello | 이웃 발견, DR/BDR 선출, 파라미터(영역·타이머·인증) 일치 확인 |\n| 2 | DBD | LSDB 요약(LSA 헤더) 교환 |\n| 3 | LSR | 빠진 LSA 요청 |\n| 4 | LSU | LSA 전달(플러딩) |\n| 5 | LSAck | 수신 확인 |\n\n~~~text\nDown ─Hello 수신→ Init ─내 RID가 상대 Hello에 보임→ 2-Way\n  (다중 접근 망: DROther끼리는 여기서 정지, DR/BDR과만 다음 단계)\n2-Way → ExStart(마스터/슬레이브, DBD 순서 번호; MTU 불일치 시 여기서 멈춤)\n      → Exchange(DBD 교환) → Loading(LSR/LSU) → Full\n~~~\n\n## 3. SPF 계산 추적\n- LSDB는 가중 그래프이고, 각 라우터는 자신을 루트로 다익스트라를 돈다. 확정 집합에 넣을 때마다 이웃의 잠정 거리를 갱신하고, 루트에서 처음 나간 홉을 다음 홉으로 기록한다(정당성 증명은 알고리즘 사이트 참고).\n\n~~~python\nimport heapq\nlsdb = {('R1', 'R2'): 2, ('R1', 'R3'): 5, ('R2', 'R3'): 1, ('R2', 'R4'): 3,\n        ('R3', 'R4'): 1, ('R3', 'R5'): 4, ('R4', 'R5'): 1, ('R4', 'R6'): 6, ('R5', 'R6'): 2}\ng = {}\nfor (u, v), c in lsdb.items():\n    g.setdefault(u, {})[v] = c\n    g.setdefault(v, {})[u] = c\n\ndef spf(root):\n    dist, nh, done = {root: 0}, {root: None}, []\n    pq = [(0, root, None)]\n    while pq:\n        d, u, first = heapq.heappop(pq)\n        if u in done:\n            continue\n        done.append(u)\n        print(f'확정 {u}(비용 {d})  잠정:', {v: dist[v] for v in sorted(dist) if v not in done})\n        for v, c in g[u].items():\n            if v not in done and d + c < dist.get(v, 99):\n                dist[v] = d + c\n                nh[v] = v if u == root else first\n                heapq.heappush(pq, (d + c, v, nh[v]))\n    return dist, nh\n\ndist, nh = spf('R1')\nfor r in sorted(dist):\n    if r != 'R1':\n        print(f'{r}: 비용 {dist[r]}, 다음 홉 {nh[r]}')\n# → 확정 R1(비용 0)  잠정: {}\n# → 확정 R2(비용 2)  잠정: {'R3': 5}\n# → 확정 R3(비용 3)  잠정: {'R4': 5}\n# → 확정 R4(비용 4)  잠정: {'R5': 7}\n# → 확정 R5(비용 5)  잠정: {'R6': 10}\n# → 확정 R6(비용 7)  잠정: {}\n# → R2: 비용 2, 다음 홉 R2\n# → R3: 비용 3, 다음 홉 R2\n# → R4: 비용 4, 다음 홉 R2\n# → R5: 비용 5, 다음 홉 R2\n# → R6: 비용 7, 다음 홉 R2\n~~~\n\n- 링크가 하나 바뀌면 그 LSA만 플러딩되고 모든 라우터가 SPF를 다시 돈다. 대형 망에서는 부분 SPF(PRC)·증분 SPF와 SPF/LSA 스로틀링(지수 백오프)으로 CPU 폭주를 막는다.\n\n## 4. DR/BDR 선출과 인접 수\n\n~~~python\n# (RID, 인터페이스 우선순위). 우선순위 0은 선출 불참\nrouters = [('1.1.1.1', 1), ('2.2.2.2', 1), ('3.3.3.3', 0), ('4.4.4.4', 10), ('5.5.5.5', 1)]\nkey = lambda r: (r[1], tuple(map(int, r[0].split('.'))))\nelig = sorted((r for r in routers if r[1] > 0), key=key, reverse=True)\ndr, bdr = elig[0][0], elig[1][0]\nprint('DR', dr, 'BDR', bdr)              # → DR 4.4.4.4 BDR 5.5.5.5\n\nfor n in (5, 10, 20):\n    mesh, with_dr = n * (n - 1) // 2, 2 * (n - 2) + 1\n    print(f'n={n:2d}: 전체 인접 {mesh:3d} → DR/BDR 사용 {with_dr:2d}')\n# → n= 5: 전체 인접  10 → DR/BDR 사용  7\n# → n=10: 전체 인접  45 → DR/BDR 사용 17\n# → n=20: 전체 인접 190 → DR/BDR 사용 37\n~~~\n\n- 비선점: 우선순위 255인 라우터가 나중에 붙어도 DR이 바뀌지 않는다. DR이 죽으면 BDR이 DR로 승격하고 BDR만 새로 뽑는다. 점대점(P2P) 링크로 설정하면 DR 선출 자체를 없애 수렴이 빨라지므로 데이터센터 패브릭은 보통 point-to-point를 쓴다.\n\n## 5. 영역 구조와 LSA 유형\n| LSA | 생성자 | 범위 | 내용 |\n|---|---|---|---|\n| Type 1 Router | 모든 라우터 | 영역 내 | 자기 링크·비용 |\n| Type 2 Network | DR | 영역 내 | 다중 접근 망에 붙은 라우터 목록 |\n| Type 3 Summary | ABR | 다른 영역 | 영역 간 접두사(거리 벡터처럼 전달) |\n| Type 4 ASBR Summary | ABR | 다른 영역 | ASBR까지의 비용 |\n| Type 5 AS External | ASBR | AS 전체 | 재분배된 외부 경로 |\n| Type 7 NSSA External | NSSA의 ASBR | NSSA 내 | ABR에서 Type 5로 변환 |\n\n- 2계층 구조(백본 0 + 일반 영역)로 SPF 범위와 LSDB 크기를 줄인다. 영역 간에는 Type 3로 \"요약된 거리\"만 전달되므로, 영역 간 루프 방지를 위해 모든 영역이 백본을 거치게 강제한다.\n- 비용 = 참조 대역폭 ÷ 링크 대역폭. 기본 100 Mbps 참조값은 현대 링크에서 함정이다.\n\n~~~python\nifs = {'100M': 100, '1G': 1_000, '10G': 10_000, '25G': 25_000, '100G': 100_000, '400G': 400_000}\nfor ref in (100, 400_000):                           # Mbps\n    cost = {k: max(1, ref // bw) for k, bw in ifs.items()}\n    pathA = 2 * cost['10G']                          # 10G 링크 두 홉\n    pathB = cost['1G']                               # 1G 링크 한 홉\n    print(f'ref={ref}M', cost, '선택:', '10G×2' if pathA < pathB else '1G×1 (잘못된 선택)')\n# → ref=100M {'100M': 1, '1G': 1, '10G': 1, '25G': 1, '100G': 1, '400G': 1} 선택: 1G×1 (잘못된 선택)\n# → ref=400000M {'100M': 4000, '1G': 400, '10G': 40, '25G': 16, '100G': 4, '400G': 1} 선택: 10G×2\n~~~\n\n## 6. IS-IS와 OSPF 비교\n| 항목 | OSPF | IS-IS |\n|---|---|---|\n| 표준 | OSPFv2 RFC 2328, OSPFv3 RFC 5340 | ISO/IEC 10589, IP 확장 RFC 1195 |\n| 전송 | IP 프로토콜 89 | L2 위 CLNS(IP 아님) |\n| 영역 경계 | 라우터 안(ABR) | 링크 위(L1/L2 라우터) |\n| 계층 | 백본 0 + 일반 영역 | L1(영역 내) / L2(백본) |\n| 확장 방식 | LSA 유형 추가, v4/v6 별도 프로토콜 | TLV 추가, 단일 인스턴스로 v4/v6 |\n| 다중 접근 망 | DR/BDR | DIS(선점형, 백업 없음) |\n| 주 사용처 | 기업망, 데이터센터 | 통신사 백본, 대형 클라우드 |\n\n## 7. 실무 연결·최신 동향\n- 데이터센터: RFC 7938은 대규모 Clos에 IGP 대신 eBGP만 쓰는 설계를 제시했지만, EVPN 패브릭 언더레이로 OSPF·IS-IS(P2P, BFD)를 쓰는 사례도 많다. 리프-스파인에서는 같은 비용 경로가 많아 ECMP와 SPF 계산량이 함께 늘어난다.\n- 빠른 수렴: BFD로 수십 ms 단위 장애 감지 → LFA·TI-LFA(세그먼트 라우팅)로 미리 계산한 백업 경로에 전환 → 이후 SPF로 정상화.\n- 리눅스·오픈소스: FRRouting의 ospfd/isisd가 화이트박스 스위치(SONiC)와 쿠버네티스 노드 라우팅에 쓰인다.\n\n> 기술사 포인트: 동작 4단계 표 → 인접 상태 전이 → SPF 추적 표(확정 순서·다음 홉) → DR/BDR 인접 수 계산 → LSA·영역 표 → OSPF vs IS-IS 비교로 구성하고, 참조 대역폭 함정과 P2P·BFD 같은 운영 견해로 마무리한다.",
 "sum": "링크 상태 라우팅은 각 라우터가 자기 링크 정보를 LSA로 플러딩해 같은 LSDB를 만들고 각자 다익스트라 SPF로 최단 경로를 계산한다. OSPF는 Hello → 2-Way → ExStart → Exchange → Loading → Full로 인접을 맺고, 다중 접근 망에서 DR/BDR로 인접 수를 줄이며, 백본 영역 0 중심 2계층과 LSA 유형으로 확장성을 확보한다. IS-IS는 L2 위에서 TLV로 확장해 사업자 백본에서 선호된다.",
 "essay": {
  "q": "링크 상태 라우팅 프로토콜에 대하여 가. 동작 원리(LSA 플러딩·LSDB·SPF) 나. OSPF 인접 관계 형성 과정과 DR/BDR 다. OSPF 영역 구조와 LSA 유형 라. OSPF와 IS-IS 비교",
  "intro": "링크 상태 라우팅은 모든 라우터가 동일한 망 지도(LSDB)를 공유하고 각자 SPF로 경로를 계산해 빠른 수렴과 루프 없는 경로를 제공한다.",
  "body": [
   "Hello·LSA 플러딩(순서 번호·나이)·LSDB 동기화·다익스트라 SPF 4단계와 SPF 확정 순서·다음 홉 추적 표",
   "Down → Init → 2-Way → ExStart → Exchange → Loading → Full, DBD·LSR·LSU·LSAck, DR/BDR 선출(우선순위·RID·비선점)과 인접 수 n(n−1)/2 → 2(n−2)+1",
   "백본 영역 0·ABR·ASBR, LSA Type 1·2·3·4·5·7, 스텁·완전 스텁·NSSA, 비용 = 참조 대역폭 ÷ 대역폭과 함정",
   "OSPF(IP 89, ABR 경계, v2/v3 분리) vs IS-IS(CLNS, 링크 경계, TLV 확장, L1/L2) 비교표와 데이터센터·사업자 적용"
  ],
  "concl": "링크 상태 라우팅의 성능은 알고리즘보다 영역 설계·감지 속도(BFD)·백업 경로(TI-LFA)에 좌우되므로, 망 규모에 맞는 계층화와 빠른 장애 대응을 함께 설계해야 한다.",
  "kw": [
   "LSA",
   "LSDB",
   "SPF",
   "다익스트라",
   "DR/BDR",
   "인접 관계",
   "백본 영역",
   "ABR",
   "IS-IS"
  ]
 },
 "rel": [
  "ip-routing-basics",
  "ip-distance-vector",
  "ip-sr"
 ]
},
{
 "id": "ip-bgp",
 "s": "ip",
 "area": "라우팅",
 "title": "BGP",
 "kw": [
  "AS·ASN",
  "AS_PATH",
  "eBGP·iBGP",
  "라우트 리플렉터",
  "최적 경로 선택",
  "LOCAL_PREF·MED",
  "RPKI·ROV",
  "RFC 7938"
 ],
 "cues": [
  [
   "BGP가 경로 벡터 방식을 쓰는 이유와 루프 방지 원리는?",
   "AS 사이에서는 최단 경로보다 비즈니스 정책(고객·피어·트랜짓 관계)이 중요하고, 내부 토폴로지를 공개할 수 없으며, 100만 개 이상의 접두사를 다뤄야 한다. 그래서 링크 상태(전체 지도 공개)도 단순 거리 벡터(거리만)도 아닌, 목적지별로 거쳐 온 AS 목록(AS_PATH)과 속성을 싣는 경로 벡터를 쓴다. 받은 경로의 AS_PATH에 자기 ASN이 있으면 버려서 AS 수준 루프를 막는다."
  ],
  [
   "eBGP와 iBGP의 차이, iBGP 풀메시 문제와 해결책은?",
   "eBGP는 다른 AS와(보통 직결, TTL 1, 광고 시 NEXT_HOP을 자신으로·AS_PATH에 자기 ASN 추가), iBGP는 같은 AS 안에서(루프백 간 세션, AS_PATH 불변, NEXT_HOP 유지) 맺는다. iBGP로 배운 경로는 다른 iBGP 피어에게 재광고하지 않는 규칙(AS 내부 루프 방지) 때문에 n대가 n(n−1)/2개 세션의 풀메시를 맺어야 한다. 해결책은 라우트 리플렉터(RFC 4456: ORIGINATOR_ID·CLUSTER_LIST로 루프 방지)와 컨페더레이션(RFC 5065: 내부를 하위 AS로 분할)이다."
  ],
  [
   "BGP 메시지와 FSM 상태는?",
   "TCP 179 위에서 OPEN(버전·ASN·Hold Time·BGP ID·능력 협상), UPDATE(철회 경로·경로 속성·NLRI), KEEPALIVE(19바이트, 보통 Hold Time의 1/3 주기), NOTIFICATION(오류 시 세션 종료), ROUTE-REFRESH(RFC 2918)를 쓴다. FSM은 Idle → Connect → Active(TCP 연결 재시도) → OpenSent → OpenConfirm → Established이며, Active에 머물면 TCP 연결 실패(ACL·주소·포트)를 의심한다."
  ],
  [
   "BGP 최적 경로 선택 순서(시스코 기준)는?",
   "① Weight 높은 것(시스코 로컬) ② LOCAL_PREF 높은 것 ③ 로컬에서 생성한 경로 ④ AS_PATH 짧은 것 ⑤ ORIGIN 낮은 것(IGP < EGP < Incomplete) ⑥ MED 낮은 것(기본은 같은 이웃 AS끼리만 비교) ⑦ eBGP > iBGP ⑧ NEXT_HOP까지 IGP 메트릭 낮은 것(핫 포테이토) ⑨ 오래된 eBGP 경로 ⑩ BGP 라우터 ID 낮은 것 ⑪ CLUSTER_LIST 짧은 것 ⑫ 이웃 주소 낮은 것. 표준(RFC 4271)의 결정 과정에 벤더별 단계가 추가된 것이다."
  ],
  [
   "BGP로 트래픽 엔지니어링을 어떻게 하는가?",
   "나가는 트래픽(outbound)은 내가 고르므로 LOCAL_PREF(AS 전체)나 Weight(라우터 하나)로 선호 출구를 정한다. 들어오는 트래픽(inbound)은 상대가 고르므로 간접적으로 유도한다: ① AS_PATH 프리펜딩(경로를 길게 보여 비선호) ② MED(같은 이웃 AS의 여러 링크 중 선호 링크) ③ 커뮤니티(상대 AS에 LOCAL_PREF 조정·광고 범위 제어 요청) ④ 더 구체적인 접두사 광고(LPM이 AS_PATH보다 우선). 단, 남용하면 전역 테이블이 커진다."
  ],
  [
   "BGP 하이재킹·경로 유출과 RPKI ROV·ASPA는 어떤 관계인가?",
   "BGP는 기본적으로 받은 광고를 믿기 때문에, 남의 접두사를 자기 것처럼 광고(원점 하이재킹)하거나 더 구체적인 접두사로 가로채거나, 받은 경로를 정책에 어긋나게 다른 업스트림에 넘기는(경로 유출, RFC 7908) 사고가 생긴다. RPKI ROA로 \"이 접두사는 이 AS가 최대 길이 L까지 광고\"를 서명하고 ROV(RFC 6811)로 Valid·Invalid·NotFound를 판정해 원점 위조를 막는다. ROV는 경로 중간 위조와 유출은 못 막으므로 BGP Role·OTC(RFC 9234)와 ASPA(2026년 말 현재 IETF 초안, IESG 검토 중)가 이를 보완한다."
  ],
  [
   "데이터센터에서 BGP를 IGP 대신 쓰는 이유(RFC 7938)와 설계 요점은?",
   "RFC 7938(2016)은 대규모 Clos 패브릭에서 eBGP 하나만 쓰면 ① 프로토콜이 하나라 운영 단순 ② 플러딩이 없어 장애 영향이 국소적 ③ 정책·ECMP 제어가 쉽다고 본다. 요점: 스파인 계층은 같은 ASN, 리프(또는 랙)마다 다른 사설 ASN(16비트 64512~65534, 32비트 4200000000~4294967294), multipath로 ECMP, 짧은 타이머·BFD, IPv6 링크 로컬 next hop으로 IPv4 경로를 싣는 RFC 8950(BGP unnumbered)을 쓴다."
  ]
 ],
 "notes": "## 1. 개념 — AS와 경로 벡터\n- AS(Autonomous System)는 하나의 라우팅 정책을 따르는 네트워크 집합이고 ASN으로 식별한다. 4바이트 ASN(RFC 6793)을 지원하지 않는 옛 장비와는 AS_TRANS(23456)로 호환한다. 사설 ASN은 64512~65534, 4200000000~4294967294(RFC 6996), 문서용은 64496~64511(RFC 5398).\n- BGP-4(RFC 4271, 2006)는 경로 벡터 프로토콜이다. 목적지(NLRI)마다 경로 속성(AS_PATH 등)을 붙여 광고하고, 각 AS는 정책으로 받을 것·고를 것·내보낼 것을 정한다. 최단 경로가 아니라 \"정책상 허용되는 경로 중 선호하는 것\"을 찾는다.\n\n## 2. 메시지와 FSM\n| 유형 | 메시지 | 내용 |\n|---|---|---|\n| 1 | OPEN | 버전 4, My AS, Hold Time, BGP ID, 선택 파라미터(능력: 4바이트 AS·MP-BGP·Route Refresh 등) |\n| 2 | UPDATE | 철회 경로, 경로 속성, NLRI(MP-BGP는 속성 안 MP_REACH/UNREACH) |\n| 3 | NOTIFICATION | 오류 코드·하위 코드, 전송 후 세션 종료 |\n| 4 | KEEPALIVE | 헤더만 19바이트, Hold Time 1/3 주기(RFC 4271 제안 Hold 90초) |\n| 5 | ROUTE-REFRESH | 정책 변경 후 재광고 요청(RFC 2918) |\n\n- FSM: Idle → Connect → Active → OpenSent → OpenConfirm → Established. TCP 179를 쓰므로 신뢰성·순서·흐름 제어를 TCP에 맡기고, 전체 테이블은 처음에만, 이후는 증분 UPDATE만 보낸다.\n\n~~~python\nimport socket, struct\nMARKER = b'\\xff' * 16\n\ndef bgp_msg(t, body=b''):\n    return MARKER + struct.pack('!HB', 19 + len(body), t) + body\n\nmy_as, AS_TRANS = 4200000001, 23456\ncap = struct.pack('!BBI', 65, 4, my_as)              # 능력 65 = 4바이트 ASN\nopt = struct.pack('!BB', 2, len(cap)) + cap           # 파라미터 2 = Capabilities\nbody = struct.pack('!BHH4sB', 4, AS_TRANS if my_as > 0xFFFF else my_as, 90,\n                   socket.inet_aton('192.0.2.1'), len(opt)) + opt\nop, ka = bgp_msg(1, body), bgp_msg(4)\nprint(len(op), len(ka))                              # → 37 19\nprint(op[16:].hex(' '))                              # → 00 25 01 04 5b a0 00 5a c0 00 02 01 08 02 06 41 04 fa 56 ea 01\n\nln, typ = struct.unpack('!HB', op[16:19])\nver, asn, hold, bid, ol = struct.unpack('!BHH4sB', op[19:29])\ncode, clen, as4 = struct.unpack('!BBI', op[31:31 + 6])\nprint(typ, ver, asn, hold, socket.inet_ntoa(bid), code, as4)\n# → 1 4 23456 90 192.0.2.1 65 4200000001\nassert op[:16] == MARKER and ln == len(op)\n~~~\n\n## 3. eBGP와 iBGP\n| 항목 | eBGP | iBGP |\n|---|---|---|\n| 피어 | 다른 AS | 같은 AS |\n| 세션 | 보통 직결 인터페이스(TTL 1) | 루프백 간(IGP로 도달) |\n| AS_PATH | 광고 시 자기 ASN 추가 | 변경 없음 |\n| NEXT_HOP | 자기 주소로 변경 | 유지(필요 시 next-hop-self) |\n| 재광고 | 받은 경로를 다른 피어에 광고 | iBGP로 받은 것은 다른 iBGP에 재광고 금지 |\n| AD(시스코) | 20 | 200 |\n\n- iBGP 재광고 금지 → 풀메시 n(n−1)/2(100대면 4,950 세션). 라우트 리플렉터는 클라이언트 경로를 반사해 주고 ORIGINATOR_ID·CLUSTER_LIST로 루프를 막는다(대신 RR이 고른 경로 하나만 보여 최적이 아닐 수 있어 ADD-PATH로 보완). 컨페더레이션은 AS 안을 하위 AS로 나눈다.\n\n## 4. 경로 속성\n| 속성 | 분류 | 의미 | 선호 |\n|---|---|---|---|\n| ORIGIN | 잘 알려진 필수 | 경로 출처 | IGP < EGP < Incomplete |\n| AS_PATH | 잘 알려진 필수 | 거쳐 온 AS 목록 | 짧을수록 |\n| NEXT_HOP | 잘 알려진 필수 | 다음 홉 주소 | 도달 가능해야 함 |\n| LOCAL_PREF | 잘 알려진 임의(iBGP 안) | AS 출구 선호 | 높을수록 |\n| MED | 선택 비전이 | 이웃 AS에 진입 링크 선호 전달 | 낮을수록 |\n| COMMUNITY | 선택 전이 | 정책 태그(RFC 1997, Large RFC 8092) | 정책에 따름 |\n| Weight | 시스코 로컬(속성 아님) | 라우터 하나의 선호 | 높을수록 |\n\n## 5. 최적 경로 선택 시뮬레이션\n\n~~~python\npaths = [  # (이름, weight, local_pref, as_path, origin(0=IGP,1=EGP,2=?), med, ebgp, igp_metric, router_id)\n    ('P1-ISP-A', 0, 100, [64500, 64510], 0, 50, True, 0, '192.0.2.1'),\n    ('P2-ISP-B', 0, 100, [64501, 64510], 0, 10, True, 0, '198.51.100.1'),\n    ('P3-iBGP',  0, 100, [64502, 64510], 0, 0, False, 20, '10.0.0.2'),\n    ('P4-prep',  0, 100, [64503, 64503, 64503, 64510], 0, 0, True, 0, '203.0.113.1'),\n]\nrid = lambda s: tuple(map(int, s.split('.')))\nsteps = [('Weight 높음', lambda p: -p[1]), ('LOCAL_PREF 높음', lambda p: -p[2]),\n         ('AS_PATH 짧음', lambda p: len(p[3])), ('ORIGIN 낮음', lambda p: p[4]),\n         ('MED 낮음', lambda p: p[5]), ('eBGP 우선', lambda p: not p[6]),\n         ('IGP 메트릭 낮음', lambda p: p[7]), ('라우터 ID 낮음', lambda p: rid(p[8]))]\n\ndef best(cands):\n    for name, key in steps:\n        if name == 'MED 낮음' and len({p[3][0] for p in cands}) > 1:\n            continue                    # 기본: 같은 이웃 AS일 때만 MED 비교\n        m = min(key(p) for p in cands)\n        left = [p for p in cands if key(p) == m]\n        if len(left) < len(cands):\n            print(f'  {name}: {[p[0] for p in cands]} → {[p[0] for p in left]}')\n        cands = left\n        if len(cands) == 1:\n            return cands[0][0]\n    return cands[0][0]\n\nprint('최적:', best(paths))\n# →   AS_PATH 짧음: ['P1-ISP-A', 'P2-ISP-B', 'P3-iBGP', 'P4-prep'] → ['P1-ISP-A', 'P2-ISP-B', 'P3-iBGP']\n# →   eBGP 우선: ['P1-ISP-A', 'P2-ISP-B', 'P3-iBGP'] → ['P1-ISP-A', 'P2-ISP-B']\n# →   라우터 ID 낮음: ['P1-ISP-A', 'P2-ISP-B'] → ['P1-ISP-A']\n# → 최적: P1-ISP-A\n\nte = [p if p[0] != 'P3-iBGP' else p[:2] + (200,) + p[3:] for p in paths]   # 출구 TE\nprint('최적:', best(te))\n# →   LOCAL_PREF 높음: ['P1-ISP-A', 'P2-ISP-B', 'P3-iBGP', 'P4-prep'] → ['P3-iBGP']\n# → 최적: P3-iBGP\n~~~\n\n- P1·P2는 이웃 AS가 달라 MED를 비교하지 않았다(always-compare-med를 켜면 MED 0인 P3가 이긴다). 프리펜딩한 P4는 3단계에서 탈락했다 — 들어오는 트래픽을 다른 링크로 유도하는 기본 수단이다.\n\n## 6. 보안 — 하이재킹·경로 유출과 RPKI\n- 사고 유형: 원점 하이재킹(남의 접두사 광고), 하위 접두사 하이재킹(더 구체적인 접두사로 LPM 탈취), 경로 유출(RFC 7908, 피어·업스트림에서 받은 경로를 다른 업스트림에 전달). 2008년 파키스탄 텔레콤의 YouTube 접두사 광고가 대표 사례다. 암호·보안 정책 상세는 정보보안 사이트 범위.\n- RPKI(RFC 6480)의 ROA는 (접두사, maxLength, 원점 ASN)을 서명한다. ROV(RFC 6811)는 아래처럼 판정한다.\n\n~~~python\nimport ipaddress as ip\nroas = [('203.0.113.0/24', 24, 64500), ('198.51.100.0/22', 24, 64501)]\n\ndef rov(prefix, origin):\n    p = ip.ip_network(prefix)\n    covering = [r for r in roas if p.subnet_of(ip.ip_network(r[0]))]\n    if not covering:\n        return 'NotFound'\n    ok = any(origin == asn and p.prefixlen <= ml for _, ml, asn in covering)\n    return 'Valid' if ok else 'Invalid'\n\ncases = [('203.0.113.0/24', 64500, '정상'), ('203.0.113.0/24', 64511, '원점 하이재킹'),\n         ('203.0.113.0/25', 64500, '하위 접두사(maxLength 초과)'),\n         ('198.51.101.0/24', 64501, '허용 범위 안 /24'),\n         ('192.0.2.0/24', 64500, 'ROA 없음')]\nfor pfx, asn, note in cases:\n    print(f'{pfx:<16} AS{asn} {rov(pfx, asn):<8} {note}')\n# → 203.0.113.0/24   AS64500 Valid    정상\n# → 203.0.113.0/24   AS64511 Invalid  원점 하이재킹\n# → 203.0.113.0/25   AS64500 Invalid  하위 접두사(maxLength 초과)\n# → 198.51.101.0/24  AS64501 Valid    허용 범위 안 /24\n# → 192.0.2.0/24     AS64500 NotFound ROA 없음\n~~~\n\n- 한계: 공격자가 AS_PATH 끝에 정상 원점(64500)을 붙여 \"64511 64500\"으로 광고하면 원점은 맞으므로 Valid가 된다(위조 원점 경로). 이를 막으려고 ASPA(공급자 관계를 RPKI에 등록해 경로 모양 검증, 2026년 말 현재 IETF 초안으로 IESG 검토 단계)와 BGP Role·OTC 속성(RFC 9234, 2022)이 쓰인다. maxLength는 꼭 필요한 만큼만 크게 잡아야 하위 접두사 하이재킹 여지가 줄어든다.\n\n## 7. 데이터센터·쿠버네티스의 BGP\n- RFC 7938: 3단 Clos에서 eBGP만 사용. 스파인은 공통 ASN, 리프마다 다른 사설 ASN, multipath ECMP, allowas-in 대신 ASN 설계로 루프 방지, BFD와 짧은 타이머로 빠른 감지. RFC 8950으로 IPv6 링크 로컬 next hop에 IPv4 경로를 실어 인터페이스 주소 없이 피어링(BGP unnumbered)한다.\n- EVPN-VXLAN은 BGP의 MP-BGP(L2VPN/EVPN 주소군)를 제어 평면으로 쓴다(ad-dc-fabric).\n- 쿠버네티스: Calico(BIRD)·Cilium BGP Control Plane·MetalLB BGP 모드에서 노드가 별도 ASN의 BGP 스피커가 되어 ToR로 파드 CIDR·LoadBalancer VIP를 광고하고, ToR는 ECMP로 노드에 분산한다.\n\n\n> 기술사 포인트: 경로 벡터 선택 이유(정책·비공개·규모) → 메시지·FSM → eBGP/iBGP 표와 RR → 속성 표와 선택 순서 추적 → TE(outbound LOCAL_PREF, inbound 프리펜딩·MED·커뮤니티) → RPKI ROV 판정과 한계(ASPA·RFC 9234) 순으로 쓰고, 데이터센터 BGP(RFC 7938)로 실무 견해를 덧붙인다.",
 "sum": "BGP는 AS 사이에서 AS_PATH 등 속성을 실어 정책 기반으로 경로를 고르는 경로 벡터 프로토콜로, TCP 179 위에서 OPEN·UPDATE·KEEPALIVE·NOTIFICATION을 교환한다. iBGP 재광고 금지로 생기는 풀메시는 라우트 리플렉터·컨페더레이션으로 풀고, 최적 경로는 Weight → LOCAL_PREF → AS_PATH → ORIGIN → MED → eBGP → IGP 메트릭 → 라우터 ID 순으로 정한다. 하이재킹은 RPKI ROV로 원점을 검증하고 ASPA·RFC 9234가 유출을 보완하며, 데이터센터는 RFC 7938에 따라 eBGP로 Clos를 구성한다.",
 "essay": {
  "q": "BGP(Border Gateway Protocol)에 대하여 가. 경로 벡터 방식과 eBGP·iBGP 동작 나. 경로 속성과 최적 경로 선택 과정 다. BGP 하이재킹·경로 유출과 대응 기술 라. 데이터센터 BGP 설계(RFC 7938)",
  "intro": "BGP는 인터넷을 이루는 수만 개 AS를 정책 기반으로 연결하는 유일한 도메인 간 라우팅 프로토콜로, 신뢰 기반 설계 때문에 보안 보강이 진행 중이다.",
  "body": [
   "AS·ASN(4바이트, 사설 범위), 경로 벡터·AS_PATH 루프 방지, TCP 179·메시지·FSM, eBGP/iBGP 차이와 풀메시·라우트 리플렉터·컨페더레이션",
   "ORIGIN·AS_PATH·NEXT_HOP·LOCAL_PREF·MED·COMMUNITY 표, Weight → LOCAL_PREF → AS_PATH → ORIGIN → MED → eBGP → IGP 메트릭 → 라우터 ID 선택 추적, outbound/inbound TE",
   "원점·하위 접두사 하이재킹, 경로 유출(RFC 7908), RPKI ROA·ROV(Valid/Invalid/NotFound)와 maxLength, 위조 원점 한계와 ASPA·BGP Role/OTC(RFC 9234)",
   "RFC 7938 Clos eBGP 설계(리프별 사설 ASN·multipath ECMP·BFD), RFC 8950 unnumbered, EVPN 제어 평면, 쿠버네티스 Calico·MetalLB"
  ],
  "concl": "BGP의 강점인 정책 유연성은 곧 사고의 원인이므로, ROV·ASPA 같은 검증 계층과 자동화된 정책 관리(필터·최대 접두사)를 함께 운영해야 한다.",
  "kw": [
   "AS_PATH",
   "경로 벡터",
   "iBGP",
   "라우트 리플렉터",
   "LOCAL_PREF",
   "MED",
   "최적 경로 선택",
   "RPKI",
   "ROV"
  ]
 },
 "rel": [
  "ip-routing-basics",
  "ip-mpls",
  "ad-dc-fabric"
 ]
}
);
