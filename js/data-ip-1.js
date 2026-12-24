/* 네트워크 코넬 노트 데이터 (ip1) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ip-ipv4-subnet",
 "s": "ip",
 "area": "IP·주소",
 "title": "IPv4 주소 체계와 서브네팅·CIDR",
 "kw": [
  "클래스풀 주소",
  "사설 주소(RFC 1918)",
  "서브넷 마스크",
  "VLSM",
  "CIDR",
  "경로 집약",
  "최장 접두사 일치",
  "IPv4 고갈"
 ],
 "cues": [
  [
   "클래스풀(classful) 주소 체계의 구분과 한계는?",
   "첫 비트 패턴으로 A(0, /8, 1.0.0.0~126.x), B(10, /16), C(110, /24), D(1110, 멀티캐스트), E(1111, 예약)로 나눴다. 한계: ① 크기가 3단계뿐이라 /16은 너무 크고 /24는 너무 작아 B 클래스 낭비가 컸다 ② 클래스마다 경로가 따로 생겨 라우팅 테이블이 커졌다. 그래서 1993년 CIDR(RFC 1519, 현재 RFC 4632)로 접두사 길이를 자유롭게 쓰게 됐다."
  ],
  [
   "/26 서브넷의 마스크·주소 수·호스트 수와 192.168.10.77/26의 네트워크·브로드캐스트 주소는?",
   "마스크 255.255.255.192, 주소 2⁶=64개, 호스트 64−2=62개(네트워크·브로드캐스트 제외). 77 AND 192 = 64이므로 네트워크 192.168.10.64, 브로드캐스트는 호스트 비트를 모두 1로 한 192.168.10.127, 사용 범위 .65~.126. 예외로 점대점 링크의 /31은 두 주소를 모두 호스트로 쓴다(RFC 3021)."
  ],
  [
   "VLSM 설계 절차는?",
   "① 요구 호스트 수를 큰 순서로 정렬 ② 각 요구에 대해 2ʰ−2 ≥ 요구인 최소 h로 접두사 /(32−h) 결정 ③ 블록 크기 경계에 맞춰 앞에서부터 배정(정렬하지 않으면 경계가 어긋나 구멍이 생김) ④ 겹침·여유 확인, 성장 여유와 경로 집약이 가능한 연속 배치를 고려. 점대점 WAN은 /30 또는 /31."
  ],
  [
   "CIDR 경로 집약(슈퍼네팅)의 조건과 효과는?",
   "조건: 묶을 블록들이 연속이고, 개수가 2의 거듭제곱이며, 시작 주소가 묶은 블록 크기의 배수여야 한다(예: 203.0.112.0~203.0.115.0의 /24 네 개 → 203.0.112.0/22). 효과: 라우팅 테이블 축소, 하위 경로 변동(플래핑)이 상위로 전파되지 않는 안정성. 주의: 집약 범위 안에 실제 없는 주소가 있으면 블랙홀이 생기므로 Null0 경로·정확한 요약 범위를 쓴다."
  ],
  [
   "최장 접두사 일치(LPM)란? 왜 필요한가?",
   "목적지 주소와 일치하는 경로가 여러 개일 때 접두사가 가장 긴(가장 구체적인) 경로를 고르는 규칙이다. CIDR로 경로가 중첩(예: 10.0.0.0/8과 10.1.2.0/24)되므로 구체적 경로가 예외를 표현하게 한다. 기본 경로 0.0.0.0/0은 길이 0이라 항상 마지막. 하드웨어는 TCAM이나 트라이 기반 알고리즘으로 한 사이클에 찾는다."
  ],
  [
   "IPv4 고갈에 대응한 기술들과 그 한계는?",
   "① CIDR·VLSM(낭비 축소) ② 사설 주소(RFC 1918: 10/8, 172.16/12, 192.168/16)와 NAT·NAPT ③ 사업자용 공유 주소 100.64.0.0/10(RFC 6598)과 CGNAT ④ 주소 이전 시장 ⑤ 근본 해결인 IPv6. IANA 자유 풀은 2011년 2월 소진. NAT 계열은 종단 간 원칙 훼손·포트 고갈·추적 어려움을 남기고, 클라우드는 공인 IPv4에 과금(AWS는 2024년 2월부터 시간당 0.005달러)하는 등 비용이 오른다."
  ]
 ],
 "notes": "## 1. 개념\n- IPv4 주소는 32비트, 점 10진 표기(192.0.2.10). **네트워크 부분(접두사)** 과 **호스트 부분**으로 나뉘고, 경계는 서브넷 마스크 또는 접두사 길이(/n)로 표시한다.\n- 라우터는 호스트가 아니라 **접두사 단위로 경로를 저장**한다. 주소 체계 설계는 결국 \"경로 수를 줄이고 주소 낭비를 줄이는\" 두 목표의 맞바꿈이다.\n\n| 구분 | 첫 비트 | 범위 | 기본 접두사 | 비고 |\n|---|---|---|---|---|\n| A | 0 | 0~127 | /8 | 0/8·127/8 예약 |\n| B | 10 | 128~191 | /16 | 기관당 65,534 호스트 |\n| C | 110 | 192~223 | /24 | 254 호스트 |\n| D | 1110 | 224~239 | — | 멀티캐스트 |\n| E | 1111 | 240~255 | — | 예약 |\n\n### 특수 용도 주소(RFC 6890 레지스트리)\n- 사설 RFC 1918: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 — 인터넷에 광고 금지.\n- 100.64.0.0/10(RFC 6598, CGNAT 공유 주소), 169.254.0.0/16(링크 로컬, DHCP 실패 시·클라우드 메타데이터 169.254.169.254), 127.0.0.0/8(루프백), 0.0.0.0/8, 255.255.255.255(제한 브로드캐스트).\n- 문서용 192.0.2.0/24·198.51.100.0/24·203.0.113.0/24(RFC 5737), 벤치마크 198.18.0.0/15.\n\n## 2. 서브네팅 계산\n- 호스트 수 = 2^(32−n) − 2, 네트워크 = IP AND 마스크, 브로드캐스트 = 네트워크 OR (NOT 마스크).\n- 아래는 /24를 /26 네 개로 나누고, 비트 연산 결과를 ipaddress와 대조한다.\n\n~~~python\nimport ipaddress\nnet = ipaddress.ip_network('192.168.10.0/24')\nprint(net.netmask, net.num_addresses)           # → 255.255.255.0 256\nfor sub in net.subnets(new_prefix=26):\n    hosts = list(sub.hosts())\n    print(sub, sub.broadcast_address, hosts[0], hosts[-1], len(hosts))\n# → 192.168.10.0/26 192.168.10.63 192.168.10.1 192.168.10.62 62\n# → 192.168.10.64/26 192.168.10.127 192.168.10.65 192.168.10.126 62\n# → 192.168.10.128/26 192.168.10.191 192.168.10.129 192.168.10.190 62\n# → 192.168.10.192/26 192.168.10.255 192.168.10.193 192.168.10.254 62\nip = int(ipaddress.ip_address('192.168.10.77'))\nmask = (0xFFFFFFFF << (32 - 26)) & 0xFFFFFFFF\nnetaddr = ip & mask\nbcast = netaddr | (~mask & 0xFFFFFFFF)\nprint(ipaddress.ip_address(netaddr), ipaddress.ip_address(bcast))   # → 192.168.10.64 192.168.10.127\nassert ipaddress.ip_interface('192.168.10.77/26').network == ipaddress.ip_network('192.168.10.64/26')\np2p = ipaddress.ip_network('10.0.0.0/31')       # RFC 3021: /31은 두 주소 모두 호스트\nprint(p2p.num_addresses, len(list(p2p.hosts())))   # → 2 2\n~~~\n\n## 3. VLSM 설계 예제\n- 10.10.0.0/23(512개)에 LAN 4개와 WAN 2개를 배정한다. **큰 요구부터** 블록 경계에 맞춰 배치해야 구멍이 생기지 않는다.\n\n~~~python\nimport ipaddress, math\nblock = ipaddress.ip_network('10.10.0.0/23')\nneeds = {'LAN-A': 200, 'LAN-B': 100, 'LAN-C': 50, 'LAN-D': 20, 'WAN-1': 2, 'WAN-2': 2}\ncursor = int(block.network_address)\nplan = []\nfor name, h in sorted(needs.items(), key=lambda kv: -kv[1]):\n    prefix = 32 - math.ceil(math.log2(h + 2))      # 네트워크·브로드캐스트 2개 몫\n    size = 2 ** (32 - prefix)\n    cursor = (cursor + size - 1) // size * size     # 블록 경계 정렬\n    sub = ipaddress.ip_network((cursor, prefix))\n    assert sub.subnet_of(block)\n    plan.append((name, h, sub, sub.num_addresses - 2))\n    cursor += size\nfor name, h, sub, usable in plan:\n    print(f'{name:6} 요구 {h:3} → {str(sub):16} 사용 가능 {usable}')\n# → LAN-A  요구 200 → 10.10.0.0/24     사용 가능 254\n# → LAN-B  요구 100 → 10.10.1.0/25     사용 가능 126\n# → LAN-C  요구  50 → 10.10.1.128/26   사용 가능 62\n# → LAN-D  요구  20 → 10.10.1.192/27   사용 가능 30\n# → WAN-1  요구   2 → 10.10.1.224/30   사용 가능 2\n# → WAN-2  요구   2 → 10.10.1.228/30   사용 가능 2\nused = sum(s.num_addresses for _, _, s, _ in plan)\nprint('사용', used, '/ 512, 남음', 512 - used)      # → 사용 488 / 512, 남음 24\nnets = [s for _, _, s, _ in plan]\nassert all(not a.overlaps(b) for i, a in enumerate(nets) for b in nets[i+1:])\n~~~\n\n## 4. CIDR 집약과 최장 접두사 일치\n- 집약 조건: 연속 + 2의 거듭제곱 개수 + 시작 주소가 묶음 크기의 배수. 경계가 어긋나면 하나로 묶이지 않는다.\n\n~~~python\nimport ipaddress\nnets = [ipaddress.ip_network(f'203.0.{i}.0/24') for i in range(112, 116)]\nprint(list(ipaddress.collapse_addresses(nets)))   # → [IPv4Network('203.0.112.0/22')]\nodd = [ipaddress.ip_network(f'203.0.{i}.0/24') for i in range(113, 117)]\nprint([str(n) for n in ipaddress.collapse_addresses(odd)])\n# → ['203.0.113.0/24', '203.0.114.0/23', '203.0.116.0/24']\ntable = {'0.0.0.0/0': 'ISP', '10.0.0.0/8': 'core', '10.1.0.0/16': 'dc-east',\n         '10.1.2.0/24': 'rack-12', '10.1.2.128/25': 'k8s-pods'}\nroutes = [(ipaddress.ip_network(p), nh) for p, nh in table.items()]\ndef lookup(addr):\n    a = ipaddress.ip_address(addr)\n    return max((n.prefixlen, str(n), nh) for n, nh in routes if a in n)\nfor d in ['10.1.2.200', '10.1.2.5', '10.1.9.9', '10.200.0.1', '8.8.8.8']:\n    plen, n, nh = lookup(d)\n    print(f'{d:12} → {n:15} {nh}')\n# → 10.1.2.200   → 10.1.2.128/25   k8s-pods\n# → 10.1.2.5     → 10.1.2.0/24     rack-12\n# → 10.1.9.9     → 10.1.0.0/16     dc-east\n# → 10.200.0.1   → 10.0.0.0/8      core\n# → 8.8.8.8      → 0.0.0.0/0       ISP\n~~~\n\n## 5. 실무 연결·최신 동향\n- IANA 자유 풀 소진 2011년 2월, APNIC 2011년 4월, RIPE NCC 2019년 11월. 이후 주소는 이전 시장에서 거래된다.\n- 클라우드: AWS·Azure 서브넷은 첫 4개와 마지막 1개, 총 5개 주소를 예약한다. AWS는 2024년 2월부터 공인 IPv4에 시간당 0.005달러를 과금한다.\n- 쿠버네티스: 노드별 파드 CIDR 기본 /24(약 110 파드 상한 대비 여유), 서비스 CIDR, VPC CNI는 VPC 주소를 직접 소모하므로 /16 VPC도 금방 바닥난다 → 접두사 위임(/28)·보조 CIDR(100.64/10)·IPv6 클러스터로 푼다.\n- 주소 계획 원칙: 사이트·용도별 연속 블록(요약 가능), 겹치지 않는 사설 대역(합병·VPC 피어링 대비), 문서화(IPAM).\n\n> 기술사 포인트: 계산 문제는 \"마스크 → 블록 크기 → 네트워크/브로드캐스트 → 호스트 수\"를 표로 보여 주고, VLSM은 큰 순서 배정과 경계 정렬, 집약 가능성까지 언급하면 고득점.\n> 기술사 포인트: 고갈 대응은 단기(NAT·CGNAT)와 근본(IPv6)으로 나누고 각 한계를 맞바꿈으로 서술.",
 "sum": "IPv4는 32비트 주소를 접두사와 호스트로 나누며, 클래스풀의 낭비와 경로 폭증을 CIDR·VLSM이 해결했다. 서브넷은 2^(32−n)−2 호스트, 네트워크는 AND, 브로드캐스트는 호스트 비트 전부 1로 계산하고, 중첩 경로는 최장 접두사 일치로 고른다. 고갈은 사설 주소·NAT·CGNAT로 늦췄을 뿐이고 근본 해결은 IPv6다.",
 "essay": {
  "q": "IPv4 주소 체계에 대하여 가. 클래스풀 주소의 한계와 CIDR의 원리 나. 172.20.0.0/22를 이용한 VLSM 설계 예(요구 호스트 300·120·60·25, WAN 2개) 다. 최장 접두사 일치와 경로 집약 라. IPv4 고갈 대응 방안과 한계를 설명하시오.",
  "intro": "IPv4 32비트 주소는 접두사 단위 라우팅을 전제로 하며, 클래스풀 → CIDR·VLSM → NAT → IPv6로 주소 낭비와 경로 수의 맞바꿈을 풀어 왔다.",
  "body": [
   "클래스풀 A/B/C의 고정 경계와 낭비·경로 폭증, CIDR(RFC 4632)의 가변 접두사와 슈퍼네팅",
   "VLSM: 큰 요구부터 /23·/25·/26·/27·/30 배정, 블록 경계 정렬, 잔여 주소와 성장 여유 표",
   "LPM 규칙(구체 경로 우선, 0/0은 최후)과 TCAM·트라이 구현, 집약 조건과 Null0로 블랙홀 방지",
   "고갈 대응: RFC 1918 사설 주소·NAPT, 100.64/10 CGNAT, 주소 이전 시장, IPv6, 클라우드 공인 IPv4 과금"
  ],
  "concl": "주소 계획은 집약 가능한 연속 블록과 겹치지 않는 사설 대역을 IPAM으로 관리하고, 신규 망은 IPv6 우선(듀얼 스택 또는 IPv6 전용)으로 설계하는 것이 바람직하다.",
  "kw": [
   "클래스풀",
   "CIDR",
   "VLSM",
   "서브넷 마스크",
   "브로드캐스트",
   "최장 접두사 일치",
   "경로 집약",
   "RFC 1918",
   "CGNAT"
  ]
 },
 "rel": [
  "ip-ipv4-header",
  "ip-routing-basics",
  "ip-nat"
 ]
},
{
 "id": "ip-ipv4-header",
 "s": "ip",
 "area": "IP·주소",
 "title": "IPv4 헤더와 단편화, MTU",
 "kw": [
  "IHL",
  "DSCP/ECN",
  "식별자·플래그·단편 오프셋",
  "TTL",
  "헤더 체크섬",
  "PMTUD",
  "MSS 클램핑",
  "VXLAN MTU"
 ],
 "cues": [
  [
   "IPv4 헤더의 주요 필드와 크기는?",
   "버전(4b)·IHL(4b, 4바이트 단위, 5~15 → 20~60B)·DSCP(6b)/ECN(2b)·전체 길이(16b, 최대 65,535B)·식별자(16b)·플래그(3b: 예약·DF·MF)·단편 오프셋(13b, 8바이트 단위)·TTL(8b)·프로토콜(8b: 1 ICMP, 6 TCP, 17 UDP)·헤더 체크섬(16b)·출발지·목적지 주소(각 32b)·옵션(가변). 옵션이 없으면 20바이트."
  ],
  [
   "IPv4 헤더 체크섬의 계산 방식과 홉마다 다시 계산하는 이유는?",
   "헤더를 16비트 단어로 나눠 1의 보수 합을 구하고 그 보수를 넣는다(RFC 1071). 수신 측이 체크섬 포함 전체를 합해 보수가 0이면 정상. 라우터가 TTL을 1 줄이므로 홉마다 갱신해야 하며, 전체 재계산 대신 RFC 1624 증분 갱신(HC′ = ~(~HC + ~m + m′))을 쓴다. 헤더만 보호하고 데이터는 상위 계층이 검사한다."
  ],
  [
   "4,000바이트(헤더 20) IPv4 데이터그램을 MTU 1,500 링크로 보낼 때 단편은?",
   "단편당 데이터는 (1500−20)을 8의 배수로 내린 1,480B. 단편 ① 길이 1500, 오프셋 0, MF=1 ② 길이 1500, 오프셋 185(=1480/8), MF=1 ③ 길이 1040(데이터 1020), 오프셋 370, MF=0. 세 단편은 같은 식별자를 갖고, 재조립은 목적지 호스트에서만 한다."
  ],
  [
   "경로 MTU 탐색(PMTUD)의 동작과 블랙홀 문제, 대책은?",
   "송신자가 DF=1로 보내고, 작은 MTU 링크의 라우터가 ICMP 목적지 도달 불가(유형 3, 코드 4, 다음 홉 MTU 포함)를 돌려주면 크기를 줄인다(RFC 1191). 방화벽이 ICMP를 막으면 큰 패킷만 조용히 버려지는 PMTUD 블랙홀(연결은 되는데 큰 응답에서 멈춤)이 생긴다. 대책: 필요한 ICMP 허용, TCP MSS 클램핑, 패킷화 계층 PMTUD(RFC 4821, 데이터그램용 RFC 8899), 오버레이 MTU를 미리 낮춤."
  ],
  [
   "단편화가 바람직하지 않은 이유는?",
   "① 단편 하나만 잃어도 전체 데이터그램을 다시 보내야 해 손실률이 증폭된다 ② 재조립 버퍼·타이머로 수신 자원 소모, 재조립 큐를 노린 DoS ③ 두 번째 이후 단편에는 L4 포트가 없어 방화벽·ECMP 해시·NAT가 제대로 처리하지 못한다 ④ 식별자 16비트가 고속 링크에서 빨리 순환해 잘못 재조립될 수 있다. 그래서 TCP는 MSS를 맞추고 IPv6는 라우터 단편화를 없앴다."
  ],
  [
   "VXLAN 오버레이에서 MTU 문제가 생기는 이유와 설계 방법은?",
   "VXLAN은 안쪽 이더넷 프레임을 바깥 이더넷(14)+IPv4(20)+UDP(8)+VXLAN(8) = 50B로 감싼다(외부 IPv6면 70B). 물리 MTU 1,500이면 안쪽 IP MTU는 1,450, TCP MSS는 1,410이어야 한다. 방법: ① 언더레이를 점보(9,000 이상)로 올려 안쪽 1,500 유지(데이터센터 표준) ② 못 올리면 파드·VM MTU를 1,450으로 낮추고 MSS 클램핑. CNI(Calico·Flannel·Cilium)가 이 값을 자동 계산한다."
  ]
 ],
 "notes": "## 1. 헤더 구조(RFC 791)\n~~~text\n 0               1               2               3\n|Ver(4)|IHL(4)| DSCP(6) |ECN| Total Length (16)            |\n| Identification (16)          |Flg(3)| Fragment Offset(13)|\n| TTL (8)      | Protocol (8)  | Header Checksum (16)       |\n| Source Address (32)                                        |\n| Destination Address (32)                                   |\n| Options (0~40B, IHL로 길이 표시) + Padding                 |\n~~~\n\n| 필드 | 비트 | 역할·실무 포인트 |\n|---|---|---|\n| IHL | 4 | 헤더 길이(4B 단위), 옵션 때문에 가변. 옵션 있는 패킷은 장비에서 느린 경로로 빠지기 쉬움 |\n| DSCP/ECN | 6/2 | 구 ToS. DSCP는 QoS 클래스(EF=46), ECN은 혼잡 표시(RFC 3168) |\n| 전체 길이 | 16 | 헤더+데이터, 최대 65,535 |\n| 식별자·플래그·오프셋 | 16·3·13 | 단편 재조립 키. DF=금지, MF=뒤에 더 있음, 오프셋은 8B 단위 |\n| TTL | 8 | 홉마다 −1, 0이면 폐기 후 ICMP 시간 초과 → traceroute 원리 |\n| 프로토콜 | 8 | 1 ICMP, 6 TCP, 17 UDP, 41 IPv6-in-IPv4, 47 GRE, 50 ESP |\n| 체크섬 | 16 | 헤더만 보호, 홉마다 갱신 |\n\n~~~python\nimport struct, socket\n\ndef csum(data: bytes) -> int:\n    # RFC 1071 인터넷 체크섬: 16비트 1의 보수 합의 1의 보수\n    if len(data) % 2:\n        data += b'\\x00'\n    s = sum(struct.unpack(f'!{len(data)//2}H', data))\n    while s >> 16:\n        s = (s & 0xFFFF) + (s >> 16)\n    return ~s & 0xFFFF\n\ndef build(src, dst, payload_len, ident, ttl=64, proto=6, df=True, dscp=46, ecn=0):\n    ver_ihl = (4 << 4) | 5\n    tos = (dscp << 2) | ecn\n    flags_frag = 0x4000 if df else 0            # DF 비트 = 0b010 << 13\n    hdr = struct.pack('!BBHHHBBH4s4s', ver_ihl, tos, 20 + payload_len, ident,\n                      flags_frag, ttl, proto, 0,\n                      socket.inet_aton(src), socket.inet_aton(dst))\n    return hdr[:10] + struct.pack('!H', csum(hdr)) + hdr[12:]\n\nh = build('192.0.2.10', '198.51.100.7', 1460, ident=0x1c46)\nprint(h.hex(' ', 2))   # → 45b8 05c8 1c46 4000 4006 2bed c000 020a c633 6407\nprint('검증 합 =', csum(h))                     # → 검증 합 = 0\nv, tos, tot, ident, ff, ttl, proto, ck, s, d = struct.unpack('!BBHHHBBH4s4s', h)\nprint(f'ver={v>>4} ihl={v&15}({(v&15)*4}B) dscp={tos>>2} len={tot}')   # → ver=4 ihl=5(20B) dscp=46 len=1480\nprint(f'DF={(ff>>14)&1} MF={(ff>>13)&1} off={ff&0x1FFF} ttl={ttl} proto={proto}')   # → DF=1 MF=0 off=0 ttl=64 proto=6\n~~~\n\n## 2. 단편화와 재조립\n- 라우터는 다음 링크 MTU보다 큰 패킷을 DF=0이면 쪼개고, DF=1이면 버리고 ICMP(유형 3, 코드 4)를 보낸다. **재조립은 최종 목적지에서만** 한다.\n- 단편 데이터는 마지막을 빼고 8바이트 배수. 다시 쪼개도 오프셋은 원본 기준이며, 원래 MF=1이던 단편의 조각은 모두 MF=1.\n\n~~~python\ndef fragment(total_len, mtu, ihl=20, base=0, parent_mf=0):\n    data = total_len - ihl\n    per = (mtu - ihl) // 8 * 8\n    frags, off = [], 0\n    while data > 0:\n        size = min(per, data)\n        data -= size\n        mf = 1 if data > 0 else parent_mf\n        frags.append(dict(len=size + ihl, data=size, offset=base + off // 8, MF=mf))\n        off += size\n    return frags\n\nfr = fragment(4000, 1500)\nfor i, f in enumerate(fr, 1):\n    print(i, f['len'], f['data'], f['offset'], f['offset'] * 8, f['MF'])\n# → 1 1500 1480 0 0 1\n# → 2 1500 1480 185 1480 1\n# → 3 1040 1020 370 2960 0\nassert sum(f['data'] for f in fr) == 3980\nprint('재조립 길이 =', fr[-1]['offset'] * 8 + fr[-1]['data'])   # → 재조립 길이 = 3980\nf2 = fr[1]   # 2번 단편이 MTU 576 링크를 다시 지나가면\nprint([(f['len'], f['offset'], f['MF']) for f in fragment(f2['len'], 576, base=f2['offset'], parent_mf=f2['MF'])])\n# → [(572, 185, 1), (572, 254, 1), (396, 323, 1)]\n~~~\n\n## 3. PMTUD·MSS·오버레이 MTU\n| 방법 | 원리 | 약점 |\n|---|---|---|\n| PMTUD(RFC 1191) | DF=1 + ICMP \"단편화 필요\" 수신 시 축소 | ICMP 차단 시 블랙홀 |\n| PLPMTUD(RFC 4821)·DPLPMTUD(RFC 8899) | 상위 계층이 탐색 패킷 손실로 판단 | 수렴이 느림, QUIC이 사용 |\n| MSS 클램핑 | 경계 장비가 SYN의 MSS 옵션을 고쳐 씀 | TCP만 해결, UDP는 못 막음 |\n| 점보 언더레이 | 언더레이 MTU 9,000+로 캡슐화 여유 | 경로 전체 장비 설정 필요 |\n\n~~~python\nimport struct\ndef csum(b):\n    s = sum(struct.unpack(f'!{len(b)//2}H', b))\n    while s >> 16:\n        s = (s & 0xFFFF) + (s >> 16)\n    return ~s & 0xFFFF\ndef fold(x):\n    while x >> 16:\n        x = (x & 0xFFFF) + (x >> 16)\n    return x\n# ① TTL 감소 시 체크섬 증분 갱신(RFC 1624) == 전체 재계산\nhdr = bytearray(bytes.fromhex('45b805c81c4640004006') + b'\\x00\\x00' + bytes.fromhex('c000020ac6336407'))\nhdr[10:12] = struct.pack('!H', csum(bytes(hdr)))\nold = struct.unpack('!H', hdr[8:10])[0]; hc = struct.unpack('!H', hdr[10:12])[0]\nhdr[8] -= 1                                          # TTL 64 → 63\nnew = struct.unpack('!H', hdr[8:10])[0]\ninc = ~fold((~hc & 0xFFFF) + (~old & 0xFFFF) + new) & 0xFFFF\nhdr[10:12] = b'\\x00\\x00'\nprint(f'증분 0x{inc:04x} 전체 0x{csum(bytes(hdr)):04x}')   # → 증분 0x2ced 전체 0x2ced\n# ② 물리 MTU 1500에서 캡슐화별 안쪽 IP MTU와 TCP MSS(IPv4 20 + TCP 20 차감)\noverhead = {'VXLAN-v4': 14 + 20 + 8 + 8, 'VXLAN-v6': 14 + 40 + 8 + 8,\n            'IPIP': 20, 'GRE': 24, 'WireGuard-v4': 20 + 8 + 32}\nfor name, oh in overhead.items():\n    print(f'{name:13} 오버헤드 {oh:2} 안쪽 MTU {1500 - oh} MSS {1500 - oh - 40}')\n# → VXLAN-v4      오버헤드 50 안쪽 MTU 1450 MSS 1410\n# → VXLAN-v6      오버헤드 70 안쪽 MTU 1430 MSS 1390\n# → IPIP          오버헤드 20 안쪽 MTU 1480 MSS 1440\n# → GRE           오버헤드 24 안쪽 MTU 1476 MSS 1436\n# → WireGuard-v4  오버헤드 60 안쪽 MTU 1440 MSS 1400\n~~~\n\n## 4. 실무 연결·최신 동향\n- 증상 \"SSH는 되는데 큰 파일·TLS 핸드셰이크에서 멈춤\"은 MTU/PMTUD 블랙홀의 전형. ping -M do -s 1472(리눅스)로 경로 MTU를 확인한다.\n- AWS VPC 내부는 MTU 9001, 인터넷·VPN 경로는 1500 이하라 경계에서 MSS 클램핑이 흔하다. 쿠버네티스 CNI는 VXLAN이면 50B, WireGuard 암호화면 추가로 뺀 MTU를 자동 설정한다.\n- RFC 6864는 단편화되지 않는(DF=1) 데이터그램의 식별자를 고유하게 유지할 의무를 완화했다. 단편 공격(겹침 단편·Teardrop)은 정보보안 사이트 참조.\n\n> 기술사 포인트: 헤더는 \"필드 | 비트 | 역할\" 표, 단편화는 오프셋 계산표(8B 단위, MF)로 보여 주고, PMTUD 블랙홀 → MSS 클램핑·PLPMTUD·점보 언더레이로 이어지는 대책을 오버레이 사례와 함께 쓴다.",
 "sum": "IPv4 헤더는 20~60바이트이며 식별자·플래그·단편 오프셋으로 단편화를, TTL로 루프 방지를, 헤더만 보호하는 1의 보수 체크섬을 둔다. 단편은 8바이트 단위 오프셋과 MF로 목적지에서 재조립하지만 손실 증폭·보안·미들박스 문제로 피하며, PMTUD·MSS 클램핑·PLPMTUD로 경로 MTU에 맞춘다. 오버레이(VXLAN 50B)는 MTU 예산을 설계에 반영해야 한다.",
 "essay": {
  "q": "IPv4 단편화와 MTU에 대하여 가. IPv4 헤더 구조와 단편화 관련 필드 나. 4,000바이트 데이터그램의 MTU 1,500 링크 단편화 계산 다. 경로 MTU 탐색(PMTUD)과 블랙홀 문제 라. 데이터센터 VXLAN 오버레이의 MTU 설계 방안을 설명하시오.",
  "intro": "MTU가 다른 링크를 잇는 IP는 단편화와 경로 MTU 탐색 두 방식으로 크기 차이를 흡수하며, 오버레이 시대에는 캡슐화 오버헤드가 MTU 설계의 핵심 변수다.",
  "body": [
   "헤더 필드 표(IHL·DSCP/ECN·전체 길이·식별자·DF/MF·오프셋·TTL·프로토콜·체크섬), 체크섬 증분 갱신",
   "단편 계산: 데이터 1,480B 단위, 오프셋 0/185/370, MF 1/1/0, 재조립은 목적지에서만, 단편화의 문제점",
   "PMTUD(DF + ICMP 유형3 코드4)와 ICMP 차단 블랙홀, MSS 클램핑·PLPMTUD(RFC 4821/8899)",
   "VXLAN 50B(외부 IPv6 70B) 오버헤드, 점보 언더레이 vs 안쪽 MTU 1,450 축소, CNI 자동 설정"
  ],
  "concl": "단편화는 피해야 할 예외 경로로 보고, 언더레이 점보 프레임과 종단의 PLPMTUD, 경계 MSS 클램핑을 조합해 MTU를 일관되게 설계·문서화해야 한다.",
  "kw": [
   "IHL",
   "식별자",
   "DF",
   "MF",
   "단편 오프셋",
   "TTL",
   "헤더 체크섬",
   "PMTUD",
   "MSS 클램핑"
  ]
 },
 "rel": [
  "ip-ipv4-subnet",
  "ip-ipv6",
  "ip-arp-icmp-igmp"
 ]
},
{
 "id": "ip-ipv6",
 "s": "ip",
 "area": "IP·주소",
 "title": "IPv6",
 "kw": [
  "128비트 주소",
  "40바이트 고정 헤더",
  "확장 헤더",
  "GUA·ULA·링크 로컬",
  "EUI-64",
  "SLAAC",
  "NDP",
  "ICMPv6"
 ],
 "cues": [
  [
   "IPv6 기본 헤더가 IPv4보다 단순해진 점은?",
   "40바이트 고정(RFC 8200): 버전·트래픽 클래스·흐름 레이블(20b)·페이로드 길이·다음 헤더·홉 제한·출발지·목적지만 남겼다. ① IHL 제거(고정 길이) ② 헤더 체크섬 제거(L2 FCS·L4 체크섬에 맡김, 홉마다 재계산 불필요) ③ 단편 필드 제거(출발지만 Fragment 확장 헤더로 단편화, 라우터는 단편화 안 함) ④ 옵션은 확장 헤더 체인으로 분리. 결과적으로 하드웨어 포워딩이 단순해졌다."
  ],
  [
   "확장 헤더 체인의 구조와 권장 순서, 실무 문제는?",
   "각 헤더의 \"다음 헤더\" 필드가 다음 헤더 종류를 가리키는 연결 리스트다. 권장 순서: Hop-by-Hop(0) → 목적지 옵션 → Routing(43, SRH 포함) → Fragment(44) → AH(51) → ESP(50) → 목적지 옵션(60) → 상위 계층. 문제: 체인이 길면 장비가 L4 헤더를 찾지 못해 ACL·ECMP 해시가 실패하고, 인터넷에서는 확장 헤더 붙은 패킷이 상당수 버려진다는 측정이 있다(RFC 7872)."
  ],
  [
   "IPv6 주소 표기 규칙(RFC 5952)과 주요 주소 유형은?",
   "16비트 8필드를 16진수로, 선행 0 생략, 가장 긴 0 연속 하나만 ::로 축약(길이가 같으면 앞쪽, 한 필드짜리 0은 축약 안 함), 소문자. 유형: GUA 2000::/3, ULA fc00::/7(실사용 fd00::/8), 링크 로컬 fe80::/10, 멀티캐스트 ff00::/8, 루프백 ::1, 미지정 ::, 문서용 2001:db8::/32·3fff::/20(RFC 9637). 브로드캐스트는 없고 멀티캐스트(ff02::1 등)로 대체, 애니캐스트는 유니캐스트 주소를 여러 노드가 공유."
  ],
  [
   "MAC 00:1a:2b:3c:4d:5e의 수정 EUI-64 인터페이스 ID와 프라이버시 문제는?",
   "MAC을 반으로 나눠 가운데 ff:fe를 넣고 첫 바이트의 U/L 비트(0x02)를 반전: 021a:2bff:fe3c:4d5e, 링크 로컬은 fe80::21a:2bff:fe3c:4d5e. MAC이 주소에 드러나 네트워크를 옮겨도 같은 IID로 추적된다. 그래서 RFC 8064는 안정적 불투명 IID(RFC 7217, 접두사·비밀키 해시)를 권고하고, 나가는 연결에는 임시 주소(RFC 8981)를 쓴다."
  ],
  [
   "SLAAC와 DHCPv6의 차이와 RA 플래그의 역할은?",
   "SLAAC(RFC 4862): 라우터 광고(RA)의 /64 접두사 + 스스로 만든 IID로 주소 생성, 서버 불필요. DHCPv6(RFC 8415): 상태 저장(IA_NA 주소 할당)·무상태(주소는 SLAAC, DNS 등만)·접두사 위임(IA_PD). RA의 M 플래그=주소는 DHCPv6로, O 플래그=기타 정보는 DHCPv6로, 접두사 정보의 A 플래그=SLAAC 허용. 안드로이드는 IA_NA를 지원하지 않아 SLAAC(2025년부터 DHCPv6-PD 추가)가 필요하다."
  ],
  [
   "NDP 메시지 5종과 DAD 절차는?",
   "ICMPv6 기반(RFC 4861): RS(133, 라우터 요청)·RA(134, 라우터 광고: 접두사·기본 게이트웨이·MTU)·NS(135, 이웃 요청: ARP 요청 대체)·NA(136, 이웃 광고)·Redirect(137). DAD: 새 주소를 임시(tentative)로 두고 출발지 ::에서 대상 주소의 요청 노드 멀티캐스트(ff02::1:ff+하위 24비트)로 NS를 보내 응답 NA가 없으면 사용. 요청 노드 멀티캐스트 덕분에 브로드캐스트 없이 소수 노드만 깨운다."
  ],
  [
   "IPv6에서 ICMPv6를 막으면 안 되는 이유는?",
   "ICMPv6는 선택이 아니라 필수 구성 요소다. ① NDP(주소 해석·RA·DAD)가 ICMPv6라 막으면 통신 자체가 안 된다 ② 라우터는 단편화하지 않고 Packet Too Big(유형 2)만 보내므로 막으면 PMTUD 블랙홀 ③ MLD(멀티캐스트 그룹 관리)도 ICMPv6. RFC 4890의 필터링 권고에 따라 필요한 유형은 허용해야 한다."
  ]
 ],
 "notes": "## 1. 도입 배경과 헤더(RFC 8200, 2017년 인터넷 표준)\n- 동기: 주소 고갈(128비트 ≈ 3.4×10³⁸), NAT 없는 종단 간 연결, 단순한 헤더로 빠른 포워딩, 자동 구성, 멀티캐스트 기본 내장.\n\n~~~text\n| Ver(4) | Traffic Class(8) | Flow Label(20)               |\n| Payload Length(16)         | Next Header(8) | Hop Limit(8)|\n| Source Address (128)                                      |\n| Destination Address (128)                                 |\n~~~\n\n| 항목 | IPv4 | IPv6 |\n|---|---|---|\n| 헤더 | 20~60B 가변 | 40B 고정 + 확장 헤더 |\n| 체크섬 | 있음(홉마다 갱신) | 없음 |\n| 단편화 | 라우터·출발지 | 출발지만(Fragment 헤더), 라우터는 Packet Too Big |\n| 최소 MTU | 68(재조립 576) | 1280 |\n| 주소 해석 | ARP(브로드캐스트) | NDP(멀티캐스트 ICMPv6) |\n| 자동 구성 | DHCP | SLAAC·DHCPv6 |\n| 브로드캐스트 | 있음 | 없음(멀티캐스트) |\n\n## 2. 확장 헤더 체인\n- 각 헤더의 다음 헤더 값으로 이어지는 연결 리스트. Hop-by-Hop만 경로상 노드가 처리하고 나머지는 목적지(또는 Routing 헤더가 지정한 노드)가 처리한다.\n\n~~~python\nimport struct, ipaddress\nNAMES = {0: 'Hop-by-Hop', 43: 'Routing', 44: 'Fragment', 60: 'Dest Opts', 6: 'TCP', 17: 'UDP', 58: 'ICMPv6'}\nsrc = ipaddress.IPv6Address('2001:db8:1::10').packed\ndst = ipaddress.IPv6Address('2001:db8:2::20').packed\nhbh = bytes([43, 0]) + bytes([1, 4, 0, 0, 0, 0])               # PadN 옵션 → 8B\nrt = bytes([44, 2, 4, 1]) + b'\\x00' * 4 + ipaddress.IPv6Address('2001:db8:9::1').packed  # SRH(유형 4) 24B\nfrag = struct.pack('!BBHI', 6, 0, (0 << 3) | 1, 0x12345678)  # offset 0, M=1, ID\npayload = hbh + rt + frag + b'\\x00' * 20                       # + TCP 20B\nvtf = (6 << 28) | (0xB8 << 20) | 0xABCDE                       # TC=0xB8(DSCP 46), 흐름 레이블\npkt = struct.pack('!IHBB', vtf, len(payload), 0, 64) + src + dst + payload\nprint('전체', len(pkt), 'B')                                    # → 전체 100 B\nw, plen, nh, hlim = struct.unpack('!IHBB', pkt[:8])\nprint(f'ver={w>>28} tc=0x{(w>>20)&0xFF:02x} flow=0x{w&0xFFFFF:05x} plen={plen} hlim={hlim}')\n# → ver=6 tc=0xb8 flow=0xabcde plen=60 hlim=64\noff, chain = 40, []\nwhile nh in (0, 43, 60, 44):\n    nxt = pkt[off]\n    hlen = 8 if nh == 44 else (pkt[off + 1] + 1) * 8        # 길이는 8옥텟 단위(첫 8옥텟 제외)\n    chain.append(f'{NAMES[nh]}({hlen}B)')\n    nh, off = nxt, off + hlen\nchain.append(f'{NAMES[nh]} @ {off}')\nprint(' → '.join(chain))   # → Hop-by-Hop(8B) → Routing(24B) → Fragment(8B) → TCP @ 80\n~~~\n\n## 3. 주소 표기와 유형(RFC 4291·5952)\n~~~python\nimport ipaddress\nfor s in ['2001:0db8:0000:0000:0001:0000:0000:0001', 'FE80::0202:B3FF:FE1E:8329']:\n    print(ipaddress.IPv6Address(s))\n# → 2001:db8::1:0:0:1\n# → fe80::202:b3ff:fe1e:8329\nassert str(ipaddress.IPv6Address('2001:db8:0:1:1:1:1:1')) == '2001:db8:0:1:1:1:1:1'  # 0 한 필드는 :: 금지\ndef kind(s):\n    a = ipaddress.IPv6Address(s)\n    if a.is_loopback: return '루프백'\n    if a.is_link_local: return '링크 로컬 fe80::/10'\n    if a.is_multicast: return f'멀티캐스트(범위 {a.packed[1] & 0xF:x})'\n    if a in ipaddress.ip_network('fc00::/7'): return 'ULA fc00::/7'\n    if a in ipaddress.ip_network('2000::/3'): return 'GUA 2000::/3'\n    return '기타'\nfor s in ['2001:4860:4860::8888', 'fd12:3456:789a::1', 'fe80::1', 'ff02::1', 'ff05::1:3', '::1']:\n    print(f'{s:22} {kind(s)}')\n# → 2001:4860:4860::8888   GUA 2000::/3\n# → fd12:3456:789a::1      ULA fc00::/7\n# → fe80::1                링크 로컬 fe80::/10\n# → ff02::1                멀티캐스트(범위 2)\n# → ff05::1:3              멀티캐스트(범위 5)\n# → ::1                    루프백\nprint('/48 안의 /64 수 =', 2 ** (64 - 48))      # → /48 안의 /64 수 = 65536\n~~~\n- 할당 관행: 사이트에 /48 또는 /56, 서브넷은 /64 고정(SLAAC 전제). 점대점 링크는 /127(RFC 6164).\n\n## 4. 인터페이스 ID·SLAAC·NDP\n~~~python\nimport ipaddress\ndef eui64(mac):\n    b = bytearray(int(x, 16) for x in mac.split(':'))\n    b[0] ^= 0x02                                  # U/L 비트 반전\n    return bytes(b[:3]) + b'\\xff\\xfe' + bytes(b[3:])\niid = eui64('00:1a:2b:3c:4d:5e')\nll = ipaddress.IPv6Address(b'\\xfe\\x80' + b'\\x00' * 6 + iid)\nprint(iid.hex(':', 2), ll)          # → 021a:2bff:fe3c:4d5e fe80::21a:2bff:fe3c:4d5e\nsn = ipaddress.IPv6Address(b'\\xff\\x02' + b'\\x00' * 9 + b'\\x01\\xff' + ll.packed[-3:])\nprint('요청 노드 =', sn)            # → 요청 노드 = ff02::1:ff3c:4d5e\nprint('대상 MAC  = 33:33:' + ':'.join(f'{x:02x}' for x in sn.packed[-4:]))   # → 대상 MAC  = 33:33:ff:3c:4d:5e\n~~~\n\n| 단계 | 메시지 | 내용 |\n|---|---|---|\n| ① 링크 로컬 생성 | — | fe80::/64 + IID |\n| ② DAD | NS(135) 출발지 :: → 요청 노드 멀티캐스트 | NA 응답 없으면 사용 |\n| ③ 라우터 탐색 | RS(133) → ff02::2, RA(134) | 접두사·기본 게이트웨이·MTU·M/O 플래그 |\n| ④ 전역 주소 | SLAAC(A 플래그) 또는 DHCPv6(M 플래그) | 안정 IID(RFC 7217) + 임시 주소(RFC 8981) |\n| ⑤ 이웃 해석 | NS/NA | ARP 대체, 이웃 도달 가능성 검사(NUD) |\n\n- 보안: 가짜 RA·NDP 스푸핑은 RA Guard·SEND로 대응(상세는 정보보안 사이트).\n\n## 5. 실무 연결·최신 동향\n- 보급: Google 측정 IPv6 접속 비율이 2026년 4월 처음 약 50%에 도달했고, 같은 시점 APNIC Labs의 전 세계 IPv6 가능 비율은 42%로 집계됐다(APNIC 블로그, 2026-04-28).\n- 안드로이드는 SLAAC만 지원해 왔고, 2025년 9월부터 안드로이드 11 이상에 DHCPv6 접두사 위임(PD)을 추가했다(IA_NA는 미지원). 그래서 기업망에서 \"DHCPv6만\" 켜면 안드로이드가 주소를 못 받는다.\n- 쿠버네티스는 1.23부터 IPv4/IPv6 듀얼 스택이 GA. EKS 등은 IPv6 전용 파드 클러스터를 제공해 IPv4 고갈(VPC 주소 부족)을 피한다.\n\n> 기술사 포인트: IPv4 대비 비교표(헤더·체크섬·단편화·ARP→NDP·DHCP→SLAAC·브로드캐스트 없음)를 중심에 두고, 확장 헤더·EUI-64 계산·DAD 절차를 그림/표로 보이며, ICMPv6 필수성과 프라이버시 주소를 운영 관점으로 덧붙인다.",
 "sum": "IPv6는 128비트 주소와 40바이트 고정 헤더로 체크섬·라우터 단편화·옵션을 없애고 확장 헤더 체인으로 기능을 확장한다. 주소는 GUA·ULA·링크 로컬·멀티캐스트·애니캐스트로 나뉘고 브로드캐스트가 없으며, SLAAC·DHCPv6로 자동 구성하고 NDP(ICMPv6)가 ARP와 라우터 탐색을 대신한다. ICMPv6는 필수라 막으면 안 되고, 프라이버시를 위해 EUI-64 대신 RFC 7217·8981 IID를 쓴다.",
 "essay": {
  "q": "IPv6에 대하여 가. IPv4 대비 헤더 구조의 변화와 확장 헤더 나. 주소 유형과 표기 규칙 다. SLAAC·DHCPv6와 NDP(DAD 포함) 동작 절차 라. 기업망 IPv6 도입 시 운영 고려 사항을 설명하시오.",
  "intro": "IPv6는 주소 고갈 해소를 넘어 헤더 단순화·자동 구성·종단 간 연결 복원을 목표로 설계됐으며, 2026년 Google 측정 기준 접속의 절반 가까이가 IPv6로 이뤄진다.",
  "body": [
   "40B 고정 헤더(흐름 레이블·다음 헤더·홉 제한), 체크섬·단편 필드 제거, 확장 헤더 체인과 순서, 최소 MTU 1280",
   "주소: GUA 2000::/3, ULA fc00::/7, 링크 로컬 fe80::/10, 멀티캐스트 ff00::/8, 애니캐스트, RFC 5952 축약 규칙",
   "SLAAC(RA의 /64 + IID)·DHCPv6(M/O 플래그, IA_PD), NDP 5종(RS·RA·NS·NA·Redirect), DAD와 요청 노드 멀티캐스트",
   "운영: ICMPv6 필수(RFC 4890), RA Guard, 임시·안정 IID(RFC 8981/7217), 안드로이드 DHCPv6 한계, /48·/56 할당 계획"
  ],
  "concl": "IPv6는 IPv4의 확장이 아니라 다른 운영 모델이므로, 주소 계획·ICMPv6 정책·자동 구성 방식을 처음부터 IPv6 중심으로 설계해야 듀얼 스택 비용을 줄이고 IPv6 전용으로 나아갈 수 있다.",
  "kw": [
   "40바이트",
   "확장 헤더",
   "흐름 레이블",
   "GUA",
   "ULA",
   "링크 로컬",
   "SLAAC",
   "NDP",
   "DAD"
  ]
 },
 "rel": [
  "ip-ipv4-header",
  "ip-transition",
  "ip-arp-icmp-igmp"
 ]
},
{
 "id": "ip-transition",
 "s": "ip",
 "area": "IP·주소",
 "title": "IPv4/IPv6 전환 기술",
 "kw": [
  "듀얼 스택",
  "터널링",
  "6to4·6rd",
  "NAT64/DNS64",
  "464XLAT",
  "DS-Lite",
  "MAP-E/T",
  "해피 아이볼스"
 ],
 "cues": [
  [
   "IPv4/IPv6 전환 기술의 3대 분류와 각각의 장단점은?",
   "① 듀얼 스택: 두 프로토콜을 동시 운용, 가장 단순하고 호환성 좋음, 하지만 IPv4 주소가 여전히 필요하고 운영·보안 정책이 두 벌 ② 터널링: 한 프로토콜을 다른 프로토콜에 캡슐화(6in4·6rd·DS-Lite), 섬처럼 떨어진 망을 연결, MTU 감소·관리 복잡 ③ 변환: 헤더를 바꿔 IPv6 전용과 IPv4 전용이 통신(SIIT·NAT64), IPv4 주소 절약 효과가 크지만 주소를 리터럴로 쓰는 앱·종단 간 성질이 깨진다."
  ],
  [
   "NAT64/DNS64의 동작 절차는?",
   "IPv6 전용 클라이언트가 v4only.example의 AAAA를 질의하면 ① DNS64가 AAAA가 없음을 확인하고 A(192.0.2.33)를 받아 ② 접두사 64:ff9b::/96(RFC 6052)에 넣은 64:ff9b::c000:221을 합성해 돌려준다 ③ 클라이언트가 그 주소로 보내면 NAT64(RFC 6146)가 IPv6→IPv4로 헤더를 변환하고 상태 테이블(포트 매핑)을 유지해 응답을 되돌린다. 한계: IPv4 리터럴 주소·DNSSEC 검증 클라이언트는 실패 → 464XLAT로 보완."
  ],
  [
   "464XLAT의 구성과 해결하는 문제는?",
   "RFC 6877: 단말의 CLAT(무상태 변환, SIIT)이 앱의 IPv4 패킷을 IPv6로 바꾸고, 사업자의 PLAT(상태 저장 NAT64)이 다시 IPv4로 바꾼다. IPv6 전용 망에서도 IPv4 소켓·IPv4 리터럴을 쓰는 앱이 동작한다. 이동통신망 IPv6 전용 운영의 사실상 표준이며, 접두사는 RFC 7050(ipv4only.arpa)이나 RA의 PREF64 옵션(RFC 8781)으로 찾는다."
  ],
  [
   "DS-Lite와 MAP-E/MAP-T의 차이는?",
   "DS-Lite(RFC 6333): 가입자 장비(B4)가 IPv4를 IPv6에 터널링해 사업자 AFTR로 보내고 AFTR이 상태 저장 NAT44를 수행(중앙 CGNAT). MAP-E(RFC 7597, 캡슐화)·MAP-T(RFC 7599, 변환): 공인 IPv4 하나를 여러 가입자가 포트 범위(포트 세트)로 나눠 쓰며 가입자 장비가 NAT를 하고 사업자 경계는 무상태. 맞바꿈: DS-Lite는 포트 효율이 높지만 AFTR에 상태가 몰리고, MAP은 확장성이 좋지만 포트 세트 고정 할당이 비효율."
  ],
  [
   "해피 아이볼스(Happy Eyeballs)의 목적과 RFC 8305 알고리즘은?",
   "IPv6 경로가 고장 났을 때 사용자가 긴 타임아웃을 겪으면 IPv6를 끄게 되므로, 두 주소군을 경쟁시켜 지연을 숨긴다. RFC 8305: ① AAAA와 A를 동시에 질의, AAAA가 먼저면 바로 시작하고 A가 먼저면 해석 지연(50ms) 대기 ② 주소 목록을 IPv6 우선 + 주소군 교차로 정렬 ③ 연결 시도 지연(권장 250ms, 최소 100ms·최대 2s)마다 다음 주소를 시도하고 먼저 성공한 연결을 쓴다. v3는 SVCB/HTTPS 레코드·QUIC을 반영하는 IETF 초안이다."
  ],
  [
   "6to4·Teredo·ISATAP 같은 자동 터널이 퇴조한 이유는?",
   "① 6to4: 공개 릴레이(애니캐스트 192.88.99.0/24) 품질을 아무도 책임지지 않아 비대칭·고장 경로가 많았고, RFC 7526(2015)로 애니캐스트 릴레이가 폐기 ② Teredo: NAT 뒤 UDP 캡슐화(2001::/32)로 지연·보안 문제 ③ ISATAP: 사이트 내부용으로 운영 복잡. 사업자가 관리하는 6rd(RFC 5969)와 네이티브 IPv6가 이를 대체했다."
  ]
 ],
 "notes": "## 1. 분류와 비교\n| 방식 | 대표 기술 | IPv4 주소 필요 | 상태 | 주 사용처 |\n|---|---|---|---|---|\n| 듀얼 스택 | RFC 4213 | 필요 | — | 기업망·클라우드·쿠버네티스 |\n| 수동/사업자 터널 | 6in4(프로토콜 41)·6rd | 필요 | 무상태 | IPv4 전용 접속망 위 IPv6 제공 |\n| 자동 터널(퇴조) | 6to4·Teredo·ISATAP | 필요 | 무상태 | 초기 실험, 현재 비권장 |\n| IPv4 over IPv6 터널 | DS-Lite·MAP-E·lw4o6 | 공유 | AFTR 상태/무상태 | IPv6 전용 접속망 위 IPv4 제공 |\n| 변환 | SIIT(RFC 7915)·NAT64/DNS64·464XLAT·MAP-T | 공유 | 무상태/상태 | 이동통신 IPv6 전용 |\n- 선택 기준: 접속망이 무엇인지(IPv4 전용이면 6rd, IPv6 전용이면 464XLAT·DS-Lite·MAP), 공인 IPv4 보유량, 앱의 IPv4 리터럴 의존도, 상태 장비(CGNAT·AFTR)를 감당할 수 있는지, 로깅(누가 어느 포트를 썼나) 요구.\n\n## 2. 주소 매핑 원리 — 무상태 기술의 핵심은 \"주소에 주소를 끼워 넣기\"\n- NAT64·SIIT는 RFC 6052 형식으로 IPv4를 IPv6 접두사에 넣는다. /64 이상 길이에서 비트 64~71(u 옥텟)은 0으로 비운다. 아래 코드는 RFC 6052의 예시 표 전체와 일치함을 assert로 검증한다.\n\n~~~python\nimport ipaddress\ndef embed(prefix, v4):\n    net = ipaddress.IPv6Network(prefix)\n    assert net.prefixlen in (32, 40, 48, 56, 64, 96)\n    b = bytearray(net.network_address.packed)\n    pos = net.prefixlen // 8\n    for byte in ipaddress.IPv4Address(v4).packed:\n        if pos == 8:            # u 옥텟 건너뜀\n            pos += 1\n        b[pos] = byte\n        pos += 1\n    return ipaddress.IPv6Address(bytes(b))\ndef extract(addr, plen):\n    b = ipaddress.IPv6Address(addr).packed\n    return ipaddress.IPv4Address(bytes(b[i] for i in [i for i in range(plen // 8, 16) if i != 8][:4]))\nexpected = {   # RFC 6052 2.4절 예시\n    '2001:db8::/32': '2001:db8:c000:221::',\n    '2001:db8:100::/40': '2001:db8:1c0:2:21::',\n    '2001:db8:122::/48': '2001:db8:122:c000:2:2100::',\n    '2001:db8:122:300::/56': '2001:db8:122:3c0:0:221::',\n    '2001:db8:122:344::/64': '2001:db8:122:344:c0:2:2100:0',\n    '2001:db8:122:344::/96': '2001:db8:122:344::c000:221',\n}\nfor pfx, exp in expected.items():\n    a = embed(pfx, '192.0.2.33')\n    assert a == ipaddress.IPv6Address(exp)\n    assert str(extract(a, ipaddress.IPv6Network(pfx).prefixlen)) == '192.0.2.33'\nprint('RFC 6052 예시 6개 모두 일치')                              # → RFC 6052 예시 6개 모두 일치\nprint('잘 알려진 접두사:', embed('64:ff9b::/96', '198.51.100.7'))   # → 잘 알려진 접두사: 64:ff9b::c633:6407\n~~~\n\n~~~python\nimport ipaddress\n# 6to4: 2002:IPv4::/48\nprint(ipaddress.IPv6Address('2002:c000:201::1').sixtofour)     # → 192.0.2.1\nv4 = ipaddress.IPv4Address('203.0.113.9')\nprint(ipaddress.IPv6Network((int.from_bytes(b'\\x20\\x02' + v4.packed + b'\\x00' * 10, 'big'), 48)))   # → 2002:cb00:7109::/48\n# Teredo(RFC 4380 예): 2001:0::/32 + 서버 IPv4 + 플래그 + 포트·클라이언트(비트 반전)\nt = ipaddress.IPv6Address('2001:0:4136:e378:8000:63bf:3fff:fdd2')\nserver, client = t.teredo\nport = ~int.from_bytes(t.packed[10:12], 'big') & 0xFFFF\nprint(server, client, port)          # → 65.54.227.120 192.0.2.45 40000\n# 6rd(RFC 5969): ISP 접두사 + IPv4의 공통 상위 비트를 뺀 나머지 → 가입자 위임 접두사\ndef sixrd(isp_prefix, v4, common_bits):\n    isp = ipaddress.IPv6Network(isp_prefix)\n    bits = 32 - common_bits\n    low = int(ipaddress.IPv4Address(v4)) & ((1 << bits) - 1)\n    plen = isp.prefixlen + bits\n    return ipaddress.IPv6Network((int(isp.network_address) | (low << (128 - plen)), plen))\nprint(sixrd('2001:db8::/32', '10.100.20.30', 8))   # → 2001:db8:6414:1e00::/56\nprint(sixrd('2001:db8::/32', '10.100.20.30', 0))   # → 2001:db8:a64:141e::/64\n~~~\n\n## 3. 해피 아이볼스(RFC 8305) 추적\n- 순차 시도라면 IPv6 블랙홀에서 리눅스 기본 SYN 재시도(tcp_syn_retries=6)로 약 127초(1+2+…+64)를 기다린다. HE는 250ms마다 다음 후보를 띄워 이를 숨긴다.\n\n~~~python\nCAD = 250   # Connection Attempt Delay 권장값(ms)\ndef interleave(v6, v4):\n    out = []\n    for i in range(max(len(v6), len(v4))):     # IPv6 우선, 주소군 교차\n        out += v6[i:i + 1] + v4[i:i + 1]\n    return out\ndef race(order, rtt):\n    best = None\n    for i, addr in enumerate(order):\n        start = i * CAD\n        if best and start >= best[0]:\n            break                       # 이미 성공했으면 더 시도하지 않음\n        if rtt[addr] is not None:\n            done = start + rtt[addr]\n            if best is None or done < best[0]:\n                best = (done, addr, i + 1)\n    return best\nv6, v4 = ['2001:db8::a', '2001:db8::b'], ['192.0.2.1', '192.0.2.2']\norder = interleave(v6, v4)\nprint(order)   # → ['2001:db8::a', '192.0.2.1', '2001:db8::b', '192.0.2.2']\ncases = {\n    'normal':    {'2001:db8::a': 30, '2001:db8::b': 30, '192.0.2.1': 25, '192.0.2.2': 25},\n    'v6-hole':   {'2001:db8::a': None, '2001:db8::b': None, '192.0.2.1': 25, '192.0.2.2': 25},\n    'v6-slow':   {'2001:db8::a': 400, '2001:db8::b': 400, '192.0.2.1': 25, '192.0.2.2': 25},\n    'mixed':     {'2001:db8::a': None, '2001:db8::b': 30, '192.0.2.1': None, '192.0.2.2': 25},\n}\nfor name, r in cases.items():\n    done, addr, n = race(order, r)\n    print(f'{name:8} {addr:12} {done:4}ms 시도{n}')\n# → normal   2001:db8::a    30ms 시도1\n# → v6-hole  192.0.2.1     275ms 시도2\n# → v6-slow  192.0.2.1     275ms 시도2\n# → mixed    2001:db8::b   530ms 시도3\nprint('순차 SYN 타임아웃 =', sum(2 ** i for i in range(7)), 's')   # → 순차 SYN 타임아웃 = 127 s\n~~~\n\n## 4. 실무 연결·최신 동향\n- IPv6 전용으로 가는 흐름: 이동통신사는 IPv6 전용 + 464XLAT, 대형 서비스 기업은 내부망 IPv6 전용을 운영한다. RFC 8925(DHCPv4 옵션 108 \"IPv6-Only Preferred\")로 IPv6 전용 가능 단말이 IPv4 주소를 반납하는 \"IPv6-mostly\" 망이 퍼지고 있다. 기술 간 비교는 RFC 9313 참고.\n- 클라우드·쿠버네티스: 쿠버네티스 1.23 듀얼 스택 GA, 서비스의 ipFamilyPolicy(SingleStack·PreferDualStack·RequireDualStack). 공인 IPv4 과금(AWS 2024년 2월~) 이후 IPv6 전용 서브넷 + NAT64/DNS64 조합이 비용 대안이 됐다.\n- 해피 아이볼스 v3는 IETF HAPPY WG 초안(draft-ietf-happy-happyeyeballs-v3-04, 2026년 7월) 단계로, SVCB/HTTPS 레코드와 QUIC 우선을 다룬다. RFC 발행 여부는 (확인 필요).\n- 터널 MTU: 6in4 −20B(1480), DS-Lite −40B(1460). 변환은 IPv6 헤더가 20B 더 커서 IPv4 측 1480 이하를 맞춰야 한다.\n\n> 기술사 포인트: \"듀얼 스택 → 터널 → 변환\" 분류표와 선택 기준을 먼저 제시하고, NAT64/DNS64 합성 주소 계산·464XLAT 구성도·해피 아이볼스 시간 추적을 그림으로 보인 뒤, 최종 목표는 IPv6 전용(IPv4는 서비스로 제공)이라는 견해로 마무리.",
 "sum": "전환 기술은 듀얼 스택(동시 운용)·터널링(6in4·6rd·DS-Lite·MAP-E)·변환(SIIT·NAT64/DNS64·464XLAT·MAP-T)으로 나뉘며, 접속망 종류·IPv4 보유량·앱 의존도·상태 장비 부담으로 고른다. 무상태 기술은 RFC 6052처럼 IPv4 주소를 IPv6 주소에 끼워 넣어 매핑하고, 해피 아이볼스(RFC 8305)는 주소군 경쟁으로 IPv6 고장을 사용자에게 숨긴다. 흐름은 IPv6 전용 + IPv4 as a Service로 가고 있다.",
 "essay": {
  "q": "IPv4/IPv6 전환 기술에 대하여 가. 듀얼 스택·터널링·변환 방식의 분류와 비교 나. NAT64/DNS64와 464XLAT의 동작 절차 다. DS-Lite와 MAP-E/T 비교 라. 해피 아이볼스의 필요성과 동작 마. 기업·클라우드 환경의 IPv6 전용 전환 전략을 설명하시오.",
  "intro": "IPv4 고갈 이후 두 프로토콜이 오래 공존하면서, 공존 비용을 줄이고 최종적으로 IPv6 전용으로 가기 위한 전환 기술이 단계별로 발전했다.",
  "body": [
   "분류표: 듀얼 스택(RFC 4213), 터널(6in4·6rd·DS-Lite·MAP-E), 변환(SIIT·NAT64·MAP-T), 상태/무상태와 IPv4 필요량 비교",
   "NAT64/DNS64: AAAA 합성(64:ff9b::/96, RFC 6052), 상태 저장 변환, IPv4 리터럴 한계와 464XLAT(CLAT+PLAT), PREF64 탐색",
   "DS-Lite(B4·AFTR 중앙 NAT44) vs MAP-E/T(포트 세트, 무상태 경계), 로깅·확장성 맞바꿈",
   "해피 아이볼스 RFC 8305: 해석 지연 50ms, 연결 시도 지연 250ms, 주소군 교차, v3 초안의 SVCB/QUIC",
   "전략: 듀얼 스택 → IPv6-mostly(RFC 8925) → IPv6 전용 + NAT64, 쿠버네티스 듀얼 스택·IPv6 클러스터, 공인 IPv4 비용 절감"
  ],
  "concl": "전환 기술은 목적지가 아니라 다리이므로, 듀얼 스택에 머무르지 말고 IPv6 전용 + IPv4 as a Service로 가는 로드맵과 측정 지표(IPv6 트래픽 비율, NAT64 사용량)를 세워 단계적으로 IPv4 의존을 줄여야 한다.",
  "kw": [
   "듀얼 스택",
   "터널링",
   "6rd",
   "NAT64",
   "DNS64",
   "464XLAT",
   "DS-Lite",
   "MAP-E",
   "해피 아이볼스"
  ]
 },
 "rel": [
  "ip-ipv6",
  "ip-nat",
  "ad-cloud-k8s-net"
 ]
}
);
