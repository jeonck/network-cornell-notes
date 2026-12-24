/* 네트워크 코넬 노트 데이터 (ip4) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ip-multicast",
 "s": "ip",
 "area": "라우팅",
 "title": "멀티캐스트 라우팅",
 "kw": [
  "RPF",
  "소스 트리(S,G)",
  "공유 트리(*,G)",
  "PIM-SM",
  "PIM-DM",
  "SSM",
  "IGMP/MLD",
  "MSDP"
 ],
 "cues": [
  [
   "유니캐스트·브로드캐스트·멀티캐스트·애니캐스트의 차이와 멀티캐스트가 필요한 이유는?",
   "유니캐스트는 1:1, 브로드캐스트는 1:서브넷 전체(라우터를 넘지 못함), 멀티캐스트는 1:가입한 그룹(N:M), 애니캐스트는 같은 주소를 여러 곳에 두고 라우팅상 가장 가까운 하나로 전달한다. 같은 데이터를 N명에게 보낼 때 유니캐스트는 소스 링크에 N배 부하가 걸리지만 멀티캐스트는 분기점에서만 복제하므로 링크마다 사본 1개다(8 Mbps 채널 1,000명 → 8 Gbps 대 8 Mbps)."
  ],
  [
   "IPv4 멀티캐스트 주소 대역과 MAC 매핑에서 32:1 겹침이 생기는 이유는?",
   "224.0.0.0/4(클래스 D)이며 224.0.0.0/24는 링크 로컬(OSPF 224.0.0.5 등, TTL 1), 232.0.0.0/8은 SSM, 239.0.0.0/8은 관리 범위(사설) 대역이다. MAC은 01:00:5E + 0비트 + IP 하위 23비트로 만든다. 그룹 식별 비트는 28비트인데 23비트만 복사하므로 5비트가 사라져 2⁵=32개 그룹이 같은 MAC을 공유하고, NIC가 받은 뒤 IP 계층에서 다시 걸러야 한다. IPv6는 33:33 + 하위 32비트."
  ],
  [
   "RPF(역경로 전달) 검사란 무엇이고 왜 필요한가?",
   "멀티캐스트 패킷이 \"유니캐스트 라우팅 테이블상 소스로 돌아가는 인터페이스(RPF 인터페이스)\"로 들어왔을 때만 받아 다른 인터페이스로 복제하고, 아니면 폐기한다. 목적지가 그룹이라 목적지 기반 루프 방지가 불가능하므로 소스 주소 기준으로 트리를 만들고 루프·중복을 막는다. 유니캐스트 경로가 비대칭이거나 바뀌면 RPF 실패로 트래픽이 끊길 수 있다."
  ],
  [
   "소스 트리(S,G)와 공유 트리(*,G)를 비교하면?",
   "소스 트리(SPT)는 소스마다 최단 경로 트리라 지연이 최소지만 라우터가 (S,G) 상태를 소스 수만큼 가진다. 공유 트리(RPT)는 랑데부 포인트(RP)를 뿌리로 모든 소스가 공유해 상태가 그룹당 하나((*,G))지만 S→RP→수신자로 돌아가 지연이 늘고 RP에 부하·단일 장애점이 생긴다. PIM-SM은 RPT로 시작해 트래픽을 받으면 SPT로 전환한다."
  ],
  [
   "PIM-SM의 동작 절차(RP·Register·SPT 전환)를 단계별로 설명하면?",
   "① 수신자가 IGMP Report로 가입 → 마지막 홉 라우터(DR)가 RP 방향으로 (*,G) Join을 보내 RPT 형성 ② 소스의 첫 홉 DR이 데이터를 PIM Register(유니캐스트 캡슐화)로 RP에 전달 ③ RP가 소스 방향으로 (S,G) Join → 네이티브 전달이 오면 Register-Stop ④ 마지막 홉 라우터가 소스 방향 (S,G) Join으로 SPT 전환, RPT 쪽은 (S,G,rpt) Prune. RP는 정적 설정·BSR·Auto-RP·애니캐스트 RP로 정한다."
  ],
  [
   "SSM이 ASM보다 단순한 이유와 MSDP의 역할, 클라우드에서 멀티캐스트가 드문 이유는?",
   "SSM(232/8, RFC 4607)은 수신자가 IGMPv3/MLDv2로 (S,G)를 직접 지정하므로 RP·Register·MSDP 없이 곧바로 SPT를 만든다. ASM에서 도메인마다 RP가 따로 있으면 MSDP가 RP끼리 활성 소스(SA)를 알려 도메인 간 전달을 가능하게 한다. 클라우드는 테넌트 격리·오버레이 복제 비용·상태 관리 때문에 멀티캐스트를 거의 제공하지 않고, AWS Transit Gateway처럼 IGMPv2·정적 그룹만 제한적으로 지원하는 예가 있다."
  ]
 ],
 "notes": "## 1. 개념\n- 멀티캐스트는 그룹 주소 하나로 가입한 수신자 모두에게 전달하고, **트리의 분기점에서만 복제**한다. 소스는 수신자 수를 모른다.\n- 역할 분담: 호스트↔라우터는 IGMP(IPv4)·MLD(IPv6)로 \"이 링크에 수신자가 있다\"를 알리고, 라우터↔라우터는 PIM이 배포 트리를 만든다. L2 스위치는 IGMP 스누핑으로 포트별 플러딩을 막는다.\n\n| 방식 | 대상 | 복제 위치 | 대표 용도 |\n|---|---|---|---|\n| 유니캐스트 | 1개 | 소스(N배) | 웹, API |\n| 브로드캐스트 | 서브넷 전체 | L2 전체 | ARP, DHCP Discover |\n| 멀티캐스트 | 가입 그룹 | 트리 분기점 | IPTV, 시세, OSPF Hello |\n| 애니캐스트 | 가장 가까운 1개 | 없음 | DNS 루트, CDN |\n\n## 2. 주소와 MAC 매핑\n- IPv4 224.0.0.0/4: 224.0.0.0/24 링크 로컬(라우팅 안 됨), 232.0.0.0/8 SSM(RFC 4607), 239.0.0.0/8 관리 범위(RFC 2365). IPv6 ff00::/8(4비트 범위 필드, ff02 링크·ff05 사이트).\n\n~~~python\nimport ipaddress\n\ndef mcast_mac(ip):\n    low23 = int(ipaddress.IPv4Address(ip)) & 0x7FFFFF   # 하위 23비트만 복사\n    mac = (0x01005E << 24) | low23                      # 01:00:5E + 0비트 + 23비트\n    return ':'.join(f'{(mac >> s) & 0xFF:02x}' for s in range(40, -1, -8))\n\ndef kind(g):\n    a = ipaddress.IPv4Address(g)\n    for net, name in (('224.0.0.0/24', '링크 로컬'), ('232.0.0.0/8', 'SSM'),\n                      ('239.0.0.0/8', '관리 범위')):\n        if a in ipaddress.ip_network(net):\n            return name\n    return '전역'\n\nfor g in ('224.0.0.5', '239.1.1.1', '224.129.1.1', '232.1.1.1'):\n    print(g, mcast_mac(g), kind(g))\n# → 224.0.0.5 01:00:5e:00:00:05 링크 로컬\n# → 239.1.1.1 01:00:5e:01:01:01 관리 범위\n# → 224.129.1.1 01:00:5e:01:01:01 전역\n# → 232.1.1.1 01:00:5e:01:01:01 SSM\n\n# 잃어버린 5비트(첫 옥텟 하위 4비트 + 둘째 옥텟 최상위 1비트) → 32개 그룹이 MAC 하나 공유\nsame = [f'{x}.{y}.1.1' for x in range(224, 240) for y in (1, 129)]\nassert len({mcast_mac(g) for g in same}) == 1\nprint(len(same), 2 ** (28 - 23))   # → 32 32\n\n# IPv6: 33:33 + 하위 32비트 (요청 노드 멀티캐스트 ff02::1:ffXX:XXXX)\nv6 = int(ipaddress.IPv6Address('2001:db8::abcd:1234'))\nsnm = ipaddress.IPv6Address(int(ipaddress.IPv6Address('ff02::1:ff00:0')) | (v6 & 0xFFFFFF))\nlow32 = int(snm) & 0xFFFFFFFF\nprint(snm, '33:33:' + ':'.join(f'{(low32 >> s) & 0xFF:02x}' for s in (24, 16, 8, 0)))\n# → ff02::1:ffcd:1234 33:33:ff:cd:12:34\n~~~\n\n## 3. RPF와 플러드 앤 프룬\n- 목적지가 그룹이라 \"목적지 쪽으로\"가 정의되지 않는다. 그래서 **소스 기준**으로 트리를 만들고, 유니캐스트 RIB에서 소스로 가는 인터페이스로 들어온 패킷만 받는다(RPF). PIM이 \"프로토콜 독립\"인 이유: 경로 계산은 OSPF·IS-IS·BGP가 만든 RIB를 빌려 쓴다.\n- PIM-DM(RFC 3973)은 일단 전부 플러드하고 RPF 실패·수신자 없는 가지를 Prune한다. PIM-SM·SSM은 수신자 쪽에서 RPF 방향으로 명시적 Join을 보낸다. 아래 추적에서 두 방식은 **같은 SPT**에 도달하지만 비용이 다르다.\n\n~~~python\nimport heapq\nfrom collections import deque\n\nG = {'R1': {'R2': 1, 'R3': 1}, 'R2': {'R1': 1, 'R3': 1, 'R4': 1},\n     'R3': {'R1': 1, 'R2': 1, 'R5': 1, 'R7': 1}, 'R4': {'R2': 1, 'R5': 1, 'R6': 2},\n     'R5': {'R3': 1, 'R4': 1, 'R6': 1}, 'R6': {'R4': 2, 'R5': 1}, 'R7': {'R3': 1}}\nSRC, RCV = 'R1', {'R4', 'R6'}          # 소스는 R1 뒤, 수신자는 R4·R6 뒤(R7은 수신자 없음)\n\ndist, rpf, pq = {SRC: 0}, {}, [(0, SRC, None)]\nwhile pq:                               # 소스까지의 유니캐스트 최단 경로 = RPF 기준\n    d, u, p = heapq.heappop(pq)\n    if u in rpf:\n        continue\n    rpf[u] = p\n    for v, w in G[u].items():\n        if d + w < dist.get(v, 99):\n            dist[v] = d + w\n            heapq.heappush(pq, (d + w, v, u))\nprint({r: rpf[r] for r in sorted(rpf) if r != SRC})\n# → {'R2': 'R1', 'R3': 'R1', 'R4': 'R2', 'R5': 'R3', 'R6': 'R5', 'R7': 'R3'}\n\nsent, drops, q = len(G[SRC]), [], deque((v, SRC) for v in G[SRC])\nwhile q:                                # PIM-DM 플러드\n    r, frm = q.popleft()\n    if frm != rpf[r]:                   # RPF 실패 → 폐기, 그 링크는 Prune\n        drops.append(f'{frm}->{r}')\n        continue\n    for v in G[r]:\n        if v != frm:\n            q.append((v, r)); sent += 1\nprint('전송', sent, 'RPF 실패', len(drops))   # → 전송 12 RPF 실패 6\n\ntree = {(rpf[v], v) for v in G if v != SRC}\nwhile True:                             # 수신자 없는 잎 라우터는 상류로 Prune\n    leaf = {v for _, v in tree if v not in RCV and all(u != v for u, _ in tree)}\n    if not leaf:\n        break\n    tree = {(u, v) for u, v in tree if v not in leaf}\nprint(sorted(tree))\n# → [('R1', 'R2'), ('R1', 'R3'), ('R2', 'R4'), ('R3', 'R5'), ('R5', 'R6')]\n\njoin = set()                            # PIM-SM/SSM: 수신자에서 RPF 방향 Join\nfor r in RCV:\n    while r != SRC:\n        join.add((rpf[r], r)); r = rpf[r]\nassert join == tree\nprint('Join 링크', len(join))           # → Join 링크 5\n~~~\n\n## 4. PIM 모드와 트리\n| 구분 | PIM-DM | PIM-SM(ASM) | SSM | BIDIR-PIM |\n|---|---|---|---|---|\n| 가정 | 수신자 밀집 | 수신자 희소 | 소스를 앎 | 다대다 |\n| 트리 | 소스 트리 | RPT → SPT | 소스 트리만 | 공유 트리만 |\n| RP | 없음 | 필요 | 없음 | 필요(데이터 경로) |\n| 상태 | (S,G) 전 라우터 | (*,G)+(S,G) | (S,G) 경로상 | (*,G) |\n| 표준 | RFC 3973 | RFC 7761(STD 83) | RFC 4607 | RFC 5015 |\n\n- PIM-SM 절차: ① DR이 RP로 (*,G) Join ② 소스 DR이 Register로 RP에 터널 ③ RP가 (S,G) Join 후 Register-Stop ④ 마지막 홉이 SPT로 전환하고 RPT에서 (S,G,rpt) Prune.\n\n~~~python\nimport heapq\nE = [('S', 'A', 1), ('A', 'B', 1), ('B', 'R1', 1), ('A', 'C', 1), ('C', 'R2', 1),\n     ('A', 'RP', 3), ('RP', 'B', 1), ('RP', 'C', 1)]\nG = {}\nfor u, v, w in E:\n    G.setdefault(u, {})[v] = w; G.setdefault(v, {})[u] = w\n\ndef path(s, t):\n    pq, seen = [(0, s, [s])], set()\n    while pq:\n        d, u, p = heapq.heappop(pq)\n        if u == t:\n            return d, p\n        if u not in seen:\n            seen.add(u)\n            for v, w in G[u].items():\n                heapq.heappush(pq, (d + w, v, p + [v]))\n\nlinks = lambda ps: {frozenset(e) for p in ps for e in zip(p, p[1:])}\nd0, p0 = path('S', 'RP')\nrpt, spt = [p0], []\nfor r in ('R1', 'R2'):\n    d1, p1 = path('RP', r); d2, p2 = path('S', r)\n    rpt.append(p1); spt.append(p2)\n    print(r, 'RPT 지연', d0 + d1, 'SPT 지연', d2)\nprint('트리 링크: RPT', len(links(rpt)), 'SPT', len(links(spt)))\n# → R1 RPT 지연 5 SPT 지연 3\n# → R2 RPT 지연 5 SPT 지연 3\n# → 트리 링크: RPT 6 SPT 5\n~~~\n\n- RPT에서는 A→B→RP→B처럼 같은 링크를 되돌아오는 경로도 생긴다. SPT 전환은 지연을 줄이는 대신 (S,G) 상태를 늘리는 맞바꿈이다.\n\n## 5. 도메인 간과 실무\n- 도메인 간 ASM: MSDP(RFC 3618)로 RP끼리 소스 활성(SA)을 교환하고, MP-BGP 멀티캐스트 주소 패밀리로 RPF용 경로를 따로 둔다. 통신사 VPN 안의 멀티캐스트는 MVPN(RFC 6513/6514).\n- IPTV: 가입자 셋톱의 IGMP Join → OLT·스위치의 IGMP 스누핑/프록시 → 코어 PIM(주로 SSM). 채널 전환 지연은 IGMP Leave·Join 처리 시간이 좌우한다.\n- 금융 시세: 거래소 피드는 UDP 멀티캐스트 A/B 이중 피드로 보내고 수신 측이 시퀀스 번호로 중복 제거·갭 복구를 한다.\n- 클라우드·쿠버네티스: VPC는 대개 멀티캐스트를 제공하지 않는다. AWS Transit Gateway 멀티캐스트는 IGMPv2와 정적 그룹만 지원하고 Direct Connect·VPN·피어링으로는 전달하지 않으며 단편화된 패킷은 버린다. VXLAN 오버레이의 BUM 트래픽은 헤드엔드 복제나 언더레이 멀티캐스트로 처리한다.\n- 동향: 중간 라우터에 그룹별 상태를 두지 않는 BIER(RFC 8279)가 상태 확장성 문제의 대안으로 연구된다.\n\n> 기술사 포인트: \"RPF가 왜 필요한가(목적지 기반 루프 방지 불가)\" → 트리 비교표 → PIM-SM 4단계 → SSM으로 단순화라는 흐름으로 쓰고, 32:1 MAC 겹침과 상태 수(S×G)를 숫자로 보이면 깊이가 드러난다.",
 "sum": "멀티캐스트는 분기점에서만 복제해 소스·링크 부하를 수신자 수와 무관하게 만들며, 호스트는 IGMP/MLD로 가입하고 라우터는 PIM으로 트리를 만든다. 루프 방지는 소스 방향 RPF 검사로 하고, PIM-SM은 RP 중심 공유 트리로 시작해 소스 트리로 전환하며, 소스를 아는 경우 SSM이 가장 단순하다. 클라우드에서는 테넌트 격리와 복제 비용 때문에 제한적으로만 지원된다.",
 "essay": {
  "q": "IP 멀티캐스트에 대하여 가. 멀티캐스트 주소 체계와 MAC 매핑(32:1 겹침) 나. RPF 검사와 소스 트리·공유 트리 비교 다. PIM-SM의 동작 절차와 SSM의 장점 라. IPTV 서비스망 설계 시 고려 사항",
  "intro": "동일 콘텐츠를 다수에게 보내는 IPTV·시세·소프트웨어 배포에서 유니캐스트는 소스와 링크에 N배 부하를 주므로 분기점 복제 방식인 멀티캐스트가 필요하다.",
  "body": [
   "224.0.0.0/4 대역 구분(링크 로컬·SSM 232/8·관리 범위 239/8), 01:00:5E+하위 23비트 매핑으로 5비트 손실 → 32개 그룹이 MAC 공유, IPv6 33:33 매핑",
   "RPF 검사로 루프·중복 방지(유니캐스트 RIB 의존), 소스 트리(지연 최소·상태 S×G)와 공유 트리(상태 G·RP 경유 지연) 비교표, PIM-DM 플러드 앤 프룬",
   "PIM-SM 절차: (*,G) Join → Register → (S,G) Join·Register-Stop → SPT 전환·(S,G,rpt) Prune, RP 선정(BSR·애니캐스트 RP), SSM은 IGMPv3로 (S,G) 지정해 RP·MSDP 불필요",
   "IPTV 설계: 코어 SSM, 액세스 IGMP 스누핑·프록시, 채널 전환 지연, RP 이중화, 멀티캐스트 QoS·대역 예약, 장애 시 RPF 수렴"
  ],
  "concl": "상태 확장성과 운영 복잡도가 멀티캐스트의 숙제이므로 신규 망은 SSM을 기본으로 하고, 장기적으로 BIER 같은 무상태 방식과 CDN 유니캐스트의 결합을 검토해야 한다고 본다.",
  "kw": [
   "RPF",
   "01:00:5E",
   "소스 트리",
   "공유 트리",
   "RP",
   "Register",
   "SPT 전환",
   "SSM",
   "IGMP 스누핑"
  ]
 },
 "rel": [
  "ip-arp-icmp-igmp",
  "ip-routing-basics",
  "ip-realtime"
 ]
},
{
 "id": "ip-mpls",
 "s": "ip",
 "area": "라우팅",
 "title": "MPLS와 MPLS VPN",
 "kw": [
  "FEC",
  "LSR·LER·LSP",
  "push·swap·pop",
  "PHP",
  "LDP",
  "RSVP-TE·FRR",
  "VRF·RD·RT",
  "EVPN"
 ],
 "cues": [
  [
   "MPLS 레이블 스위칭의 원리와 FEC·LSR·LER·LSP의 의미는?",
   "입구 LER이 패킷을 FEC(같은 방식으로 전달될 패킷 집합, 보통 목적지 프리픽스)로 분류해 짧은 고정 길이 레이블을 붙이면(push), 중간 LSR은 IP 헤더를 보지 않고 LFIB에서 입력 레이블로 출력 레이블·인터페이스를 찾아 교체(swap)하고, 출구 쪽에서 떼어낸다(pop). 레이블 경로를 LSP라 한다. 분류는 가장자리에서 한 번, 코어는 정확 일치 조회만 한다는 것이 핵심이다."
  ],
  [
   "MPLS 레이블 헤더 32비트 구조와 각 필드의 역할은?",
   "Label 20비트(약 104만 개, 0~15 예약) | TC 3비트(QoS, 옛 EXP, RFC 5462) | S 1비트(스택 바닥 표시) | TTL 8비트. 이더넷 헤더와 IP 헤더 사이에 끼는 \"shim\" 헤더로 여러 개 쌓을 수 있다(전송+VPN 등). 이더타입은 0x8847. 입구에서 IP TTL을 레이블 TTL로 복사하면 traceroute에 코어가 보이고, 복사하지 않으면 코어를 숨길 수 있다."
  ],
  [
   "PHP(끝에서 두 번째 홉 팝)는 무엇이고 왜 쓰며 단점은?",
   "출구 LER이 암묵적 널(레이블 3)을 광고하면 바로 앞 LSR이 최상위 레이블을 미리 떼어 보낸다. 출구가 레이블 조회와 IP/VPN 조회를 두 번 하지 않아도 되어 부담이 준다. 대신 마지막 링크에서 TC 비트로 표시한 QoS 정보가 사라지므로, 이를 유지하려면 명시적 널(IPv4 0, IPv6 2)을 광고한다."
  ],
  [
   "LDP와 RSVP-TE를 비교하면?",
   "LDP(RFC 5036)는 IGP 최단 경로를 그대로 따르는 레이블을 홉별로 자동 분배하므로 설정이 간단하지만 경로 제어가 불가능하다. RSVP-TE(RFC 3209)는 입구가 CSPF로 대역폭·제약을 만족하는 경로를 계산해 ERO로 명시하고 경로상 대역을 예약하며, FRR(RFC 4090)로 약 50 ms 내 보호 전환을 한다. 대신 LSP마다 중간 노드에 상태가 생겨 N² 확장성 문제가 있다."
  ],
  [
   "MPLS L3VPN에서 VRF·RD·RT의 역할을 구분하면?",
   "VRF는 PE 안의 고객별 라우팅·포워딩 테이블로 주소 중복을 허용한다. RD(8바이트)는 프리픽스 앞에 붙여 MP-BGP 안에서 VPNv4 경로를 유일하게 만드는 \"구분자\"일 뿐 정책 의미가 없다. RT(확장 커뮤니티)는 어떤 VRF가 경로를 export·import할지 정하는 \"정책\"으로 허브 앤 스포크·익스트라넷을 만든다. 데이터 평면은 전송 레이블(LDP/SR)+VPN 레이블 2단 스택이다."
  ],
  [
   "L2VPN의 VPLS와 EVPN을 비교하면?",
   "VPLS(RFC 4761/4762)는 PE 간 의사회선 풀메시로 이더넷 LAN을 흉내 내고 MAC은 데이터 평면에서 학습(플러딩)하므로 멀티호밍은 액티브-스탠바이 위주다. EVPN(RFC 7432)은 MAC·IP를 MP-BGP로 광고하는 제어 평면 학습이라 ARP 억제, ESI 기반 올액티브 멀티호밍, 빠른 MAC 이동 처리가 되며 MPLS·VXLAN·SRv6 등 여러 데이터 평면을 쓴다."
  ],
  [
   "IP 라우팅 대비 MPLS의 장점은 지금도 유효한가? SR·SD-WAN과의 관계는?",
   "초기 장점이던 \"빠른 조회\"는 하드웨어 LPM 발전으로 의미가 줄었다. 남은 가치는 ① 트래픽 엔지니어링·FRR ② VPN 서비스 다중화(L3VPN·EVPN) ③ BGP-free 코어(코어가 고객·인터넷 경로를 몰라도 됨) ④ 다중 프로토콜 전송이다. 제어 평면은 LDP·RSVP-TE에서 세그먼트 라우팅으로 단순화되는 중이고, 기업 WAN의 MPLS VPN 회선은 인터넷 기반 SD-WAN과 혼합·대체되는 추세다."
  ]
 ],
 "notes": "## 1. 개념\n- MPLS(RFC 3031)는 L2와 L3 사이(2.5계층)의 레이블 기반 전달 방식이다. 가장자리(LER)가 FEC 분류를 한 번 하고, 코어(LSR)는 20비트 레이블 **정확 일치**로만 전달한다. IP 최장 접두사 일치와 경로 결정을 코어에서 분리한 것이 본질이다.\n\n| 용어 | 의미 | 비유 |\n|---|---|---|\n| FEC | 같은 경로·처리를 받는 패킷 집합 | 같은 행선지 화물 |\n| LER(PE) | 입구 push, 출구 pop | 화물 터미널 |\n| LSR(P) | 레이블 swap | 중간 환적장 |\n| LSP | 단방향 레이블 경로 | 노선 |\n| LFIB | 입력 레이블 → 출력 레이블·인터페이스 | 환적표 |\n\n## 2. 레이블 헤더(RFC 3032)\n~~~text\n 0                   1                   2                   3\n|  Label (20)                           | TC(3)|S|   TTL (8)     |\n이더넷(0x8847) | 레이블 1 (S=0) | 레이블 2 (S=1) | IP 패킷\n~~~\n- 예약 레이블: 0 IPv4 명시적 널, 2 IPv6 명시적 널, 3 암묵적 널(광고 전용, 패킷에는 실리지 않음), 7 엔트로피 레이블 지시자(RFC 6790), 13 GAL. S비트가 없으면 바닥 레이블 뒤의 프로토콜을 알 수 없어 첫 니블(4/6)로 추정한다.\n\n~~~python\nimport struct\n\ndef lse(label, tc, s, ttl):          # Label 20 | TC 3 | S 1 | TTL 8\n    assert 0 <= label < 2**20\n    return struct.pack('!I', (label << 12) | (tc << 9) | (s << 8) | ttl)\n\ndef parse(buf):\n    out, off = [], 0\n    while True:\n        (w,) = struct.unpack_from('!I', buf, off); off += 4\n        e = dict(label=w >> 12, tc=(w >> 9) & 7, s=(w >> 8) & 1, ttl=w & 0xFF)\n        out.append(e)\n        if e['s']:\n            return out, buf[off:]\n\n# 전송 레이블 24005(LDP) + VPN 레이블 30017(MP-BGP), 바닥(S=1)은 VPN 레이블\nstack = lse(24005, 5, 0, 64) + lse(30017, 5, 1, 64)\nprint(stack.hex(' '))              # → 05 dc 5a 40 07 54 1b 40\nentries, payload = parse(stack + b'\\x45')\nfor e in entries:\n    print(e)\n# → {'label': 24005, 'tc': 5, 's': 0, 'ttl': 64}\n# → {'label': 30017, 'tc': 5, 's': 1, 'ttl': 64}\nprint('첫 니블', payload[0] >> 4, '/ 오버헤드', len(stack), '바이트')   # → 첫 니블 4 / 오버헤드 8 바이트\n~~~\n\n## 3. 레이블 분배와 포워딩 추적\n- LDP: 각 LSR이 FEC마다 로컬 레이블을 할당해 상류에 광고(하류 비요청 DU), 받은 레이블은 모두 보관(liberal retention)해 IGP 변화 시 빨리 전환한다. 출구는 암묵적 널을 광고해 PHP를 요청한다.\n- L3VPN 패킷은 **전송 레이블(어느 PE로) + VPN 레이블(그 PE의 어느 VRF로)** 2단 스택이다.\n\n~~~python\nimport ipaddress\nIMPLICIT_NULL = 3\npath = ['PE1', 'P1', 'P2', 'PE2']          # IGP 최단 경로(FEC = PE2 루프백)\nbase = {'P1': 16000, 'P2': 17000}\n\nlocal, lfib = {'PE2': IMPLICIT_NULL}, {}   # ① LDP: 하류가 할당해 상류로 광고\nfor up, down in zip(reversed(path[:-1]), reversed(path[1:])):\n    if up != 'PE1':\n        local[up] = base[up] + 1\n        lfib[up] = {local[up]: (local[down], down)}\nprint(local)                    # → {'PE2': 3, 'P2': 17001, 'P1': 16001}\n\n# ② MP-BGP VPNv4: PE2가 VRF-A 경로에 VPN 레이블 30017 할당\nvrf_a_pe1 = {ipaddress.ip_network('192.168.2.0/24'): ('PE2', 30017)}\nvrf_a_pe2 = {30017: 'VRF-A → CE-B'}\n\ndst = ipaddress.ip_address('192.168.2.10')  # ③ 포워딩 추적\negress, vpn = next(v for n, v in vrf_a_pe1.items() if dst in n)\nstack, node = [local['P1'], vpn], 'P1'\nprint('PE1 push', stack, '출구', egress)\nwhile node != 'PE2':\n    out, nh = lfib[node][stack[0]]\n    if out == IMPLICIT_NULL:\n        stack, act = stack[1:], 'pop(PHP)'\n    else:\n        stack, act = [out] + stack[1:], 'swap'\n    print(node, act, '→', nh, stack)\n    node = nh\nprint('PE2', vrf_a_pe2[stack[0]])\n# → PE1 push [16001, 30017] 출구 PE2\n# → P1 swap → P2 [17001, 30017]\n# → P2 pop(PHP) → PE2 [30017]\n# → PE2 VRF-A → CE-B\n~~~\n\n## 4. 레이블 분배 방식 비교\n| 구분 | LDP | RSVP-TE | SR-MPLS |\n|---|---|---|---|\n| 경로 | IGP 최단 | 명시(ERO)·CSPF | 세그먼트 목록 |\n| 대역 예약 | 없음 | 있음 | 없음(PCE·정책으로) |\n| 코어 상태 | FEC당 | LSP당(N²) | 없음(헤더에) |\n| 빠른 보호 | LFA 계열 | FRR 바이패스 | TI-LFA |\n| 별도 프로토콜 | 필요 | 필요 | IGP 확장으로 대체 |\n\n- MPLS-TE FRR: 링크·노드마다 미리 바이패스 터널을 세워 두고(facility backup), 장애를 감지한 지점(PLR)이 레이블을 하나 더 얹어 우회시켜 약 50 ms 안에 전환한다.\n\n## 5. MPLS VPN\n~~~python\nimport ipaddress\nN = ipaddress.ip_network\nvpnv4 = [                                                  # (RD, 프리픽스, VPN 레이블, RT)\n    ('65000:1', N('10.1.0.0/16'), 30017, {'65000:100'}),   # 고객 A\n    ('65000:2', N('10.1.0.0/16'), 30018, {'65000:200'}),   # 고객 B(같은 프리픽스)\n    ('65000:9', N('10.99.0.0/24'), 30019, {'65000:999'}),  # 공용 서비스\n]\nprint(len({v[1] for v in vpnv4}), '프리픽스 →', len({v[:2] for v in vpnv4}), 'VPNv4 경로')   # → 2 프리픽스 → 3 VPNv4 경로\n\nvrfs = {'A': {'65000:100', '65000:999'}, 'B': {'65000:200', '65000:999'}}   # RT import\nfib = {v: [(p, l) for rd, p, l, rts in vpnv4 if rts & imp] for v, imp in vrfs.items()}\n\ndef lookup(vrf, ip):                       # VRF별 최장 접두사 일치\n    hits = [(p, l) for p, l in fib[vrf] if ipaddress.ip_address(ip) in p]\n    return max(hits, key=lambda x: x[0].prefixlen)\n\nfor vrf, ip in (('A', '10.1.2.3'), ('B', '10.1.2.3'), ('B', '10.99.0.7')):\n    print(f'VRF-{vrf} {ip} →', *lookup(vrf, ip))\n# → VRF-A 10.1.2.3 → 10.1.0.0/16 30017\n# → VRF-B 10.1.2.3 → 10.1.0.0/16 30018\n# → VRF-B 10.99.0.7 → 10.99.0.0/24 30019\n~~~\n- RD는 중복 프리픽스를 구분할 뿐이고, 어느 VRF에 들어갈지는 RT가 정한다(위의 공용 서비스 = 익스트라넷). L3VPN 표준은 RFC 4364, L2VPN은 VPLS(RFC 4761/4762)와 EVPN(RFC 7432).\n\n## 6. 실무 연결·최신 동향\n- 통신사 백본: BGP-free 코어(P 라우터는 PE 루프백만 앎), 기업 전용 VPN, 이동통신 백홀 L2/L3VPN.\n- 데이터센터: 같은 EVPN 제어 평면을 VXLAN 데이터 평면과 결합(ad-dc-fabric). ECMP 해시를 위해 엔트로피 레이블을 쓴다.\n- 리눅스 커널도 mpls_router 모듈로 레이블 포워딩을 지원한다.\n- 동향: LDP·RSVP-TE를 IGP 확장만으로 대체하는 세그먼트 라우팅, 기업 WAN은 MPLS VPN과 인터넷 SD-WAN의 하이브리드로 이동.\n\n> 기술사 포인트: 레이블 헤더 그림 → push·swap·pop 추적표 → LDP/RSVP-TE/SR 비교표 → VRF·RD·RT 역할 구분 순으로 쓰고, \"RD는 구분, RT는 정책\"과 2단 레이블 스택을 반드시 짚는다.",
 "sum": "MPLS는 가장자리에서 FEC를 분류해 레이블을 붙이고 코어는 레이블 정확 일치로 swap만 하는 방식으로, 경로 결정과 전달을 분리해 트래픽 엔지니어링·FRR·VPN 서비스를 제공한다. L3VPN은 VRF로 주소 중복을 허용하고 RD로 경로를 구분하며 RT로 import/export 정책을 정하고, 전송+VPN 2단 레이블로 전달한다. 제어 평면은 LDP·RSVP-TE에서 세그먼트 라우팅으로, 기업 WAN은 SD-WAN 혼합으로 진화 중이다.",
 "essay": {
  "q": "MPLS에 대하여 가. 레이블 스위칭 원리와 레이블 헤더 구조 나. LDP와 RSVP-TE 비교, PHP 다. MPLS L3VPN의 구성 요소(VRF·RD·RT·MP-BGP)와 패킷 전달 절차 라. SR·SD-WAN 확산에 따른 MPLS의 향후 역할",
  "intro": "IP 라우팅은 홉마다 최장 접두사 일치로 최단 경로만 따르므로 경로 제어와 서비스 분리가 어렵고, MPLS는 레이블로 전달과 경로 결정을 분리해 이를 해결한다.",
  "body": [
   "FEC·LER·LSR·LSP, push·swap·pop, 32비트 헤더(Label 20·TC 3·S 1·TTL 8), 레이블 스택과 예약 레이블",
   "LDP(IGP 추종·자동·홉별)와 RSVP-TE(CSPF·ERO·대역 예약·FRR·LSP 상태 N²) 비교표, PHP와 명시적 널 선택",
   "L3VPN: VRF(테이블 분리)·RD(경로 유일화)·RT(정책)·MP-BGP VPNv4, 전송+VPN 2단 레이블 전달 추적, L2VPN VPLS·EVPN",
   "향후: 제어 평면은 SR로 단순화, 데이터 평면 MPLS는 유지, 기업 WAN은 SD-WAN 하이브리드, DC는 EVPN 공통 제어 평면"
  ],
  "concl": "MPLS의 가치는 빠른 조회가 아니라 서비스 다중화와 TE에 있으므로, 레이블 데이터 평면은 유지하되 제어 평면을 SR·EVPN으로 통합하는 방향이 운영 단순화에 유리하다고 본다.",
  "kw": [
   "FEC",
   "LSR",
   "push·swap·pop",
   "PHP",
   "LDP",
   "RSVP-TE",
   "VRF",
   "RD",
   "RT"
  ]
 },
 "rel": [
  "ip-sr",
  "ip-bgp",
  "ad-wan-sdwan"
 ]
},
{
 "id": "ip-sr",
 "s": "ip",
 "area": "라우팅",
 "title": "세그먼트 라우팅: SR-MPLS와 SRv6",
 "kw": [
  "소스 라우팅",
  "노드·인접·프리픽스 SID",
  "SRGB",
  "SRH",
  "SRv6 SID(로케이터·기능·인수)",
  "TI-LFA",
  "SR 정책",
  "uSID"
 ],
 "cues": [
  [
   "세그먼트 라우팅의 원리와 LDP·RSVP-TE 대비 장점은?",
   "입구 노드가 경로를 \"세그먼트(명령) 목록\"으로 패킷 헤더에 실어 보내는 소스 라우팅 방식이다(RFC 8402). 세그먼트는 IGP(IS-IS·OSPF) 확장으로 광고하므로 LDP·RSVP 같은 별도 레이블 분배 프로토콜이 필요 없고, 경로 상태가 헤더에 있어 중간 노드에 LSP별 상태가 없다. 그래서 TE를 하면서도 N² 상태 문제가 없고, 컨트롤러(PCE)가 경로를 계산해 입구에만 내려 주면 된다."
  ],
  [
   "노드·프리픽스·인접 SID를 구분하면?",
   "프리픽스 SID는 IGP 프리픽스에 붙는 전역 세그먼트로 \"그 프리픽스까지 ECMP 최단 경로로 가라\"는 뜻이고, 노드의 루프백에 붙은 것을 노드 SID라 한다. 인접 SID는 특정 노드의 특정 링크를 뜻하는 로컬 세그먼트로 \"이 링크로 내보내라\"이므로 IGP 최단 경로가 아닌 링크를 강제할 때 쓴다. 그 밖에 애니캐스트 SID(노드 묶음), BGP 피어 SID가 있다."
  ],
  [
   "SR-MPLS에서 레이블은 어떻게 정해지고 어떻게 전달되나?",
   "노드 SID는 인덱스로 광고하고 각 노드가 자기 SRGB(예: 시스코 기본 16000~23999) 시작값 + 인덱스를 레이블로 쓴다. SRGB를 망 전체에 같게 두면 레이블 값이 전역으로 같아진다. 중간 노드는 최상위 노드 SID가 자기가 아니면 같은 레이블로 다음 홉에 보내고(continue), 끝에서 두 번째 홉이 pop(PHP)하며, 인접 SID는 그 노드가 pop하고 해당 링크로 내보낸다. 데이터 평면은 기존 MPLS 그대로다."
  ],
  [
   "SRv6의 SRH 구조와 End 동작 처리 절차는?",
   "SRH(RFC 8754)는 IPv6 라우팅 헤더 유형 4로 Next Header·Hdr Ext Len·Routing Type(4)·Segments Left(SL)·Last Entry·Flags·Tag 뒤에 128비트 SID 목록을 역순으로 담는다(Segment List[0]이 마지막 세그먼트). 목적지 주소(DA)가 자기 로컬 SID와 일치하면 End 동작으로 SL을 1 줄이고 DA를 Segment List[SL]로 바꿔 다시 IPv6 전달한다. 중간 일반 라우터는 DA만 보고 전달하므로 SRv6를 몰라도 된다."
  ],
  [
   "SRv6 SID 구조와 대표 엔드 동작은?",
   "SID는 로케이터(블록+노드, 라우팅 가능한 프리픽스)·기능·인수로 나뉜다(RFC 8986). End(일반 세그먼트 끝점), End.X(지정 인접 링크로 전달, 인접 SID에 해당), End.DT4/DT6/DT46(캡슐 해제 후 지정 VRF에서 조회, L3VPN), End.DX2(L2 전달), End.B6.Encaps(SR 정책에 바인딩) 등이 있고, 입구는 H.Encaps로 바깥 IPv6+SRH를 씌운다. SID 전용 대역으로 5f00::/16이 할당됐다(RFC 9602)."
  ],
  [
   "TI-LFA의 원리와 LFA·원격 LFA 대비 장점은?",
   "PLR이 보호할 링크·노드가 끊긴 뒤의 수렴 후 최단 경로를 미리 계산하고, 그 경로를 P 공간(PLR에서 보호 대상 없이 도달)과 Q 공간(보호 대상 없이 목적지 도달)을 잇는 세그먼트 목록(노드 SID+인접 SID)으로 표현해 FIB에 미리 설치한다. LFA·원격 LFA는 조건을 만족하는 이웃·PQ 노드가 없으면 보호하지 못하지만, TI-LFA는 인접 SID로 P와 Q를 이어 2-연결 망에서 단일 링크·노드·SRLG 장애를 위상과 무관하게 보호하고, 수렴 후 경로를 따르므로 수렴 뒤 경로가 다시 바뀌지 않는다(RFC 9855)."
  ],
  [
   "uSID(압축 SID)가 필요한 이유와 SR 정책의 구성은?",
   "SRv6는 SID 하나가 16바이트라 세그먼트가 늘면 SRH가 커져 MTU·하드웨어 헤더 처리 깊이를 압박한다. RFC 9800은 NEXT-CSID(16비트 CSID, 128비트 컨테이너 하나에 여러 개)와 REPLACE-CSID(32비트 등) 방식으로 SID 목록을 압축한다. SR 정책(RFC 9256)은 (헤드엔드, 색상, 엔드포인트)로 식별되고 후보 경로들 중 선호도가 높은 것을 쓰며, 색상(예: 저지연)으로 BGP 서비스 경로를 정책에 자동 연결한다(BGP 광고는 RFC 9830)."
  ]
 ],
 "notes": "## 1. 개념\n- 세그먼트 라우팅(SR, RFC 8402)은 **소스 라우팅**: 입구가 경로를 세그먼트(SID) 목록으로 헤더에 싣고, 각 노드는 맨 위 세그먼트만 실행한다. 경로 상태가 헤더에 있으므로 코어에는 흐름·LSP 상태가 없다.\n- 두 데이터 평면: SR-MPLS(RFC 8660, SID = MPLS 레이블)와 SRv6(SID = IPv6 주소, SRH RFC 8754, 네트워크 프로그래밍 RFC 8986).\n\n| 세그먼트 | 범위 | 의미 | SR-MPLS | SRv6 |\n|---|---|---|---|---|\n| 프리픽스/노드 SID | 전역 | 그 노드까지 ECMP 최단 | SRGB + 인덱스 | End |\n| 인접 SID | 로컬 | 이 링크로 내보내기 | 로컬 레이블 | End.X |\n| 바인딩 SID | 로컬 | SR 정책 하나를 대표 | 레이블 | End.B6.Encaps |\n| 서비스 SID | 로컬 | VRF·L2 서비스 | VPN 레이블 | End.DT4/DT6/DX2 |\n\n## 2. SR-MPLS 전달 추적\n- 노드 SID 레이블 = SRGB 시작값 + 인덱스. 아래 망에서 C→E 링크는 지표 50이라 IGP 최단(C→Z→E)이 아니므로, 그 링크를 쓰려면 **인접 SID**가 필요하다.\n\n~~~python\nimport heapq\nE = [('A', 'B', 10), ('B', 'Z', 10), ('A', 'C', 10), ('C', 'Z', 10), ('C', 'E', 50), ('E', 'Z', 10)]\nG = {}\nfor u, v, w in E:\n    G.setdefault(u, {})[v] = w; G.setdefault(v, {})[u] = w\nSRGB, IDX = 16000, {'A': 1, 'B': 2, 'C': 3, 'E': 5, 'Z': 9}\nNODE = {SRGB + i: n for n, i in IDX.items()}       # 전 노드 SRGB 동일 가정\nADJ = {('C', 24035): 'E'}                           # C의 로컬 인접 SID C→E\n\ndef nexthops(src, dst):                             # ECMP 최단 경로 다음 홉\n    d, pq = {dst: 0}, [(0, dst)]\n    while pq:\n        c, u = heapq.heappop(pq)\n        for v, w in G[u].items():\n            if c + w < d.get(v, 1e9):\n                d[v] = c + w; heapq.heappush(pq, (c + w, v))\n    return sorted(v for v, w in G[src].items() if w + d[v] == d[src])\n\nprint('A→Z', nexthops('A', 'Z'), '/ C→E', nexthops('C', 'E'))   # → A→Z ['B', 'C'] / C→E ['Z']\n\ndef trace(stack, node='A'):\n    print(node, stack)\n    while stack:\n        top = stack[0]\n        if (node, top) in ADJ:                      # 인접 SID: pop 후 그 링크로\n            nh = ADJ[(node, top)]; stack = stack[1:]; act = 'pop(adj)'\n        else:\n            tgt = NODE[top]; nh = nexthops(node, tgt)[0]\n            if nh == tgt:\n                stack = stack[1:]; act = 'pop(PHP)'\n            else:\n                act = 'continue'                    # 노드 SID는 값 그대로 유지\n        print(f'  {node} {act} → {nh} {stack}')\n        node = nh\n\ntrace([16009])                  # IGP 최단(ECMP 중 B)\ntrace([16003, 24035, 16009])    # SR 정책: C 경유 + C-E 링크 강제\n# → A [16009]\n# →   A continue → B [16009]\n# →   B pop(PHP) → Z []\n# → A [16003, 24035, 16009]\n# →   A pop(PHP) → C [24035, 16009]\n# →   C pop(adj) → E [16009]\n# →   E pop(PHP) → Z []\n~~~\n\n## 3. SRv6: SID 구조와 SRH 처리\n- SID 128비트 = 로케이터(블록+노드) | 기능 | 인수. 로케이터만 IGP로 광고하면 되고, 기능은 노드가 로컬로 해석한다.\n~~~text\nSRH: | Next Header | Hdr Ext Len(=2n) | Routing Type=4 | Segments Left |\n     | Last Entry  | Flags | Tag(16) | Segment List[0] … [n-1] (각 128비트) |\n~~~\n\n~~~python\nimport ipaddress, struct\nA = ipaddress.IPv6Address\n\ndef sid(node, func):            # 블록 32비트(5f00:0) | 노드 16 | 기능 16 | 인수 0\n    return A((0x5F000000 << 96) | (node << 80) | (func << 64))\n\nR2_END, R3_ENDX, R4_DT4 = sid(2, 0xE000), sid(3, 0xE001), sid(4, 0xD004)\nLOCAL = {R2_END: ('R2', 'End'), R3_ENDX: ('R3', 'End.X'), R4_DT4: ('R4', 'End.DT4')}\npath = [R2_END, R3_ENDX, R4_DT4]\nseglist = list(reversed(path))  # Segment List[0] = 마지막 세그먼트\n\ndef build(inner):               # H.Encaps: 바깥 IPv6 + SRH + 안쪽 IPv4\n    n = len(seglist)\n    srh = struct.pack('!BBBBBBH', 4, 2 * n, 4, n - 1, n - 1, 0, 0)  # NH=4(IPv4)·길이·유형4·SL·LastEntry\n    srh += b''.join(s.packed for s in seglist)\n    v6 = struct.pack('!IHBB', 6 << 28, len(srh) + len(inner), 43, 64)\n    return bytearray(v6 + A('2001:db8::1').packed + path[0].packed + srh + inner)\n\npkt = build(bytes([0x45]) + bytes(19))\nprint('SRH', 8 + 16 * len(seglist), '바이트, 바깥 헤더 합', len(pkt) - 20)   # → SRH 56 바이트, 바깥 헤더 합 96\nwhile True:\n    da = A(bytes(pkt[24:40])); sl = pkt[43]\n    node, beh = LOCAL[da]\n    if beh == 'End.DT4':\n        assert sl == 0 and pkt[40] == 4\n        print(f'{node} {beh}: SL={sl} → 캡슐 해제, VRF IPv4 조회')\n        break\n    sl -= 1; pkt[43] = sl                       # Segments Left 감소\n    pkt[24:40] = seglist[sl].packed             # DA ← Segment List[SL]\n    print(f'{node} {beh}: SL={sl} DA={seglist[sl]}')\n# → R2 End: SL=1 DA=5f00:0:3:e001::\n# → R3 End.X: SL=0 DA=5f00:0:4:d004::\n# → R4 End.DT4: SL=0 → 캡슐 해제, VRF IPv4 조회\n~~~\n- 세그먼트 3개에 바깥 헤더 96바이트다. SR-MPLS면 12바이트이므로, SRv6는 RFC 9800 압축(NEXT-CSID: 32비트 블록 뒤 16비트 CSID를 128비트 컨테이너 하나에 최대 6개)으로 오버헤드를 줄인다.\n\n## 4. TI-LFA(RFC 9855)\n~~~python\nimport heapq\nW = {('S', 'D'): 1, ('S', 'A'): 1, ('A', 'B'): 10, ('B', 'D'): 1}\nLINK = ('S', 'D')                               # 보호 링크, 목적지 D, PLR = S\n\ndef dij(skip=None, s='S'):\n    g = {}\n    for (u, v), w in W.items():\n        if {u, v} != set(skip or ()):\n            g.setdefault(u, {})[v] = w; g.setdefault(v, {})[u] = w\n    d, prev, pq = {s: 0}, {}, [(0, s)]\n    while pq:\n        c, u = heapq.heappop(pq)\n        for v, w in g[u].items():\n            if c + w < d.get(v, 1e9):\n                d[v], prev[v] = c + w, u; heapq.heappush(pq, (c + w, v))\n    return d, prev\n\nw = W[LINK]\n(dS, _), (dD, _) = dij(), dij(s='D')\n(dxS, prev), (dxD, _) = dij(LINK), dij(LINK, 'D')\nP = {n for n in dS if n != 'S' and dxS[n] == dS[n] and dS[n] < w + dD[n]}\nQ = {n for n in dD if n != 'D' and dxD[n] == dD[n] and dD[n] < w + dS[n]}\npost = ['D']\nwhile post[-1] != 'S':\n    post.append(prev[post[-1]])\npost.reverse()\np = [n for n in post if n in P][-1]             # 수렴 후 경로 위 마지막 P 노드\nq = [n for n in post if n in Q][0]              # 첫 Q 노드\nrepair = [f'Node({p})'] if p in Q else [f'Node({p})', f'Adj({p}->{q})']\nprint('P', sorted(P), 'Q', sorted(Q), '수렴 후', post)\nprint('P∩Q', sorted(P & Q), '→ 복구', repair + ['Node(D)'])\n# → P ['A'] Q ['B'] 수렴 후 ['S', 'A', 'B', 'D']\n# → P∩Q [] → 복구 ['Node(A)', 'Adj(A->B)', 'Node(D)']\n~~~\n- 이웃 A는 D까지 S를 거치는 경로와 비용이 같아(2=2) 고전 LFA 조건을 엄격히 만족하지 못하고, P∩Q가 비어 원격 LFA도 실패한다. TI-LFA는 인접 SID로 P와 Q를 이어 보호한다.\n\n## 5. 비교와 실무\n| 구분 | LDP+RSVP-TE | SR-MPLS | SRv6 |\n|---|---|---|---|\n| 제어 평면 | IGP+LDP+RSVP | IGP 확장 | IGP 확장 |\n| 코어 상태 | LSP당 | 없음 | 없음 |\n| 헤더 | 4바이트×n | 4바이트×n | 40+8+16n(압축 가능) |\n| 장비 요구 | MPLS | MPLS | IPv6(경유 노드는 일반 IPv6) |\n\n- SR 정책(RFC 9256): (헤드엔드, 색상, 엔드포인트)로 식별, 후보 경로 중 선호도 최고 사용, BGP 서비스 경로를 색상으로 자동 연결(BGP 광고 RFC 9830, SRv6 위 BGP 서비스 RFC 9252).\n- 5G 전달망: 슬라이스별 색상 정책(저지연·대역)과 Flex-Algo, SRv6로 MEC·UPF 서비스 체이닝. SID 전용 대역 5f00::/16(RFC 9602).\n- 리눅스 커널은 seg6 기능으로 SRv6 캡슐화와 End 계열 동작을 지원해 호스트·컨테이너에서도 실험할 수 있다.\n\n> 기술사 포인트: \"상태를 망에서 헤더로 옮긴 소스 라우팅\"이 한 줄 정의다. 세그먼트 유형 표 → 레이블 스택·SRH 처리 추적 → TI-LFA의 P/Q 공간 → LDP/RSVP 대비 비교표 순으로 쓰고, SRv6 헤더 오버헤드와 uSID 압축을 한계·동향으로 짚는다.",
 "sum": "세그먼트 라우팅은 입구가 경로를 SID 목록으로 헤더에 싣는 소스 라우팅으로, IGP 확장만으로 세그먼트를 광고해 LDP·RSVP와 코어의 LSP 상태를 없앤다. SR-MPLS는 SRGB+인덱스 레이블 스택으로, SRv6는 SRH의 SID 목록과 Segments Left 감소로 동작하며, TI-LFA는 수렴 후 경로를 노드·인접 SID로 표현해 위상과 무관한 50 ms급 보호를 제공한다. SRv6의 헤더 오버헤드는 RFC 9800 압축 SID로 줄인다.",
 "essay": {
  "q": "세그먼트 라우팅에 대하여 가. 원리와 세그먼트 유형 나. SR-MPLS와 SRv6의 데이터 평면(레이블 스택·SRH) 비교 다. TI-LFA의 동작 원리 라. 5G 전달망에 SR 적용 시 기대 효과와 고려 사항",
  "intro": "LDP·RSVP-TE 기반 MPLS는 별도 분배 프로토콜과 LSP별 코어 상태로 운영이 복잡해, 경로를 헤더에 싣는 소스 라우팅인 세그먼트 라우팅이 대안으로 표준화되었다.",
  "body": [
   "소스 라우팅 원리, 프리픽스/노드 SID(전역·ECMP)·인접 SID(로컬·링크 강제)·바인딩 SID, IGP 확장 광고, 코어 무상태",
   "SR-MPLS: SRGB+인덱스, continue·PHP·인접 pop 추적 / SRv6: SID(로케이터·기능·인수), SRH(SL·Segment List), End·End.X·End.DT4, 오버헤드와 uSID(RFC 9800)",
   "TI-LFA: P 공간·Q 공간·수렴 후 경로, 노드 SID+인접 SID 복구 목록, LFA·원격 LFA 대비 2-연결 망의 단일 장애 완전 보호, 수렴 후 경로와 일치해 재수렴 시 경로 변화 최소화",
   "5G 전달망: 슬라이스별 SR 정책(색상)·Flex-Algo, 백홀 단순화, SRv6 서비스 체이닝, 장비 하드웨어 SID 깊이·MTU·운영 가시성 고려"
  ],
  "concl": "기존 MPLS 장비가 많으면 SR-MPLS로, 대규모 IPv6·서비스 프로그래밍이 필요하면 압축 SRv6로 단계적 전환하는 것이 위험과 이점의 균형이 맞는다고 본다.",
  "kw": [
   "소스 라우팅",
   "노드 SID",
   "인접 SID",
   "SRGB",
   "SRH",
   "Segments Left",
   "TI-LFA",
   "SR 정책",
   "uSID"
  ]
 },
 "rel": [
  "ip-mpls",
  "ip-link-state",
  "ad-mobile-5g"
 ]
}
);
