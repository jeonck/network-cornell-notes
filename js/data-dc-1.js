/* 네트워크 코넬 노트 데이터 (dc1) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "dc-osi-tcpip",
 "s": "dc",
 "area": "네트워크 기초",
 "title": "OSI 7계층과 TCP/IP 모델",
 "kw": [
  "계층화",
  "PDU",
  "캡슐화",
  "SAP",
  "서비스 프리미티브",
  "종단 간",
  "TCP/IP 4계층",
  "계층 위반"
 ],
 "cues": [
  [
   "네트워크를 계층으로 나누는 이유 세 가지와 그 대가는?",
   "① 모듈성: 한 계층의 구현을 바꿔도(구리→광섬유, IPv4→IPv6) 위아래 계층은 그대로 ② 추상화: 각 계층은 바로 아래 계층의 서비스만 알면 됨 ③ 표준화·상호운용성: 계층 경계(인터페이스)마다 다른 벤더가 경쟁 가능. 대가는 계층마다 붙는 헤더 오버헤드, 기능 중복(오류 검사가 L2·L4에 모두), 계층 간 정보 단절로 인한 최적화 손실이다."
  ],
  [
   "OSI 7계층의 PDU 이름과 대표 장비를 아래 계층부터 말하면?",
   "L1 물리=비트(리피터·허브), L2 데이터링크=프레임(브리지·L2 스위치), L3 네트워크=패킷(라우터·L3 스위치), L4 전송=세그먼트(TCP)/데이터그램(UDP)(L4 스위치·로드밸런서), L5~L7=메시지/데이터(L7 스위치·프록시·WAF·게이트웨이). 대표 프로토콜은 L2 Ethernet·PPP, L3 IP·ICMP, L4 TCP·UDP, L7 HTTP·DNS."
  ],
  [
   "OSI 모델과 TCP/IP 모델의 대응과 철학적 차이는?",
   "TCP/IP는 네트워크 접속(OSI L1~L2)·인터넷(L3)·전송(L4)·응용(L5~L7)의 4계층이다. OSI는 표준을 먼저 만들고 구현한 \"모델 우선\"이고 서비스·인터페이스·프로토콜을 엄격히 구분했다. TCP/IP는 구현이 먼저 있었고 \"rough consensus and running code\"로 표준화했으며 세션·표현 계층을 응용에 흡수했다."
  ],
  [
   "캡슐화에서 HTTP 데이터 1,460 B를 이더넷으로 보낼 때 선로 위 총 바이트와 효율은?",
   "1460 + TCP 20 + IPv4 20 = 1500 B(MTU), + 이더넷 헤더 14 + FCS 4 = 1518 B 프레임, + 프리앰블·SFD 8 + IFG 12 = 1538 B가 선로 시간을 차지한다. 효율 = 1460/1538 ≈ 94.9%. 64 B 최소 프레임이면 선로 84 B 중 실데이터 6 B라 약 7%에 불과하며 10GbE에서 14.88 Mpps가 된다."
  ],
  [
   "서비스 접근점(SAP)과 서비스 프리미티브 4종은?",
   "SAP은 N 계층이 N+1 계층에 서비스를 제공하는 지점의 주소다(L2의 EtherType/LLC SAP, L3의 프로토콜 번호, L4의 포트 번호). 프리미티브는 ① 요청(request: 송신 측 상위→하위) ② 지시(indication: 수신 측 하위→상위) ③ 응답(response: 수신 측 상위→하위) ④ 확인(confirm: 송신 측 하위→상위). 확인형 서비스(연결 설정)는 4개, 비확인형(데이터 전송)은 요청·지시 2개만 쓴다."
  ],
  [
   "NAT·L4 스위치·QUIC은 각각 어떤 의미에서 계층 위반인가?",
   "NAT는 L3 장비인데 L4 포트를 바꾸고, TCP 체크섬이 IP 주소를 포함한 의사 헤더를 덮으므로 L4 체크섬까지 고쳐야 한다. L4 스위치는 L4 포트·플래그를 보고 전달 결정을 한다. QUIC은 전송 기능(신뢰성·혼잡 제어)을 UDP 위 사용자 공간에 두고 헤더를 암호화해 중간 장비가 전송 계층을 들여다보지 못하게 한 의도적 재배치다."
  ]
 ],
 "notes": "## 1. 계층화의 개념과 이유\n- 계층화(layering): 통신 기능을 위아래로 쌓은 계층으로 나누고, 각 계층은 **바로 아래 계층의 서비스**를 써서 **바로 위 계층에 서비스**를 제공한다. 같은 계층끼리(peer)는 프로토콜로 대화한다.\n- 이유: 모듈성(구현 교체), 추상화(복잡도 은닉), 표준화(경계마다 상호운용). 대가: 헤더 오버헤드, 기능 중복, 계층 간 정보 단절.\n- 세 가지 개념을 구분하는 것이 OSI 참조 모델의 핵심: **서비스**(무엇을 제공), **인터페이스**(어떻게 요청), **프로토콜**(peer 간 규칙).\n\n## 2. OSI 7계층 — 기능·PDU·프로토콜·장비\n| 계층 | 핵심 기능 | PDU | 대표 프로토콜 | 장비 |\n|---|---|---|---|---|\n| L7 응용 | 사용자 서비스 | 메시지 | HTTP, DNS, SMTP, SNMP | L7 스위치, 프록시, WAF |\n| L6 표현 | 부호화·압축·암호화 | 메시지 | TLS(관행상), ASN.1, MIME | 게이트웨이 |\n| L5 세션 | 대화 제어·동기점 | 메시지 | RPC, NetBIOS | 게이트웨이 |\n| L4 전송 | 종단 간 신뢰성·흐름·다중화 | 세그먼트/데이터그램 | TCP, UDP, SCTP, QUIC | L4 스위치, 로드밸런서 |\n| L3 네트워크 | 논리 주소·라우팅 | 패킷 | IP, ICMP, OSPF, BGP | 라우터, L3 스위치 |\n| L2 데이터링크 | 프레이밍·MAC 주소·오류 검출 | 프레임 | Ethernet, PPP, HDLC, 802.11 | 브리지, L2 스위치, AP |\n| L1 물리 | 비트 전송·라인 코딩 | 비트 | 1000BASE-T, SONET/SDH 물리층 | 리피터, 허브, 모뎀 |\n\n- TCP/IP 4계층 대응: 네트워크 접속(L1~L2) / 인터넷(L3) / 전송(L4) / 응용(L5~L7). 교과서에 따라 물리·데이터링크를 나눈 5계층 모델도 쓴다.\n\n## 3. 캡슐화와 역캡슐화 — 바이트로 직접 보기\n- 송신: L7 데이터 → TCP 헤더 → IP 헤더 → 이더넷 헤더·FCS. 수신: 아래 계층부터 헤더를 해석하고, 헤더 안의 **다음 계층 식별자**(EtherType 0x0800, IP 프로토콜 6, 포트 80)로 위 계층에 넘긴다. 이 식별자가 바로 SAP이다.\n\n~~~python\nimport struct\n\ndef csum(data: bytes) -> int:\n    # 인터넷 체크섬(RFC 1071): 16비트 1의 보수 합의 1의 보수\n    if len(data) % 2:\n        data += b'\\x00'\n    s = sum(struct.unpack(f'!{len(data)//2}H', data))\n    while s >> 16:\n        s = (s & 0xFFFF) + (s >> 16)\n    return ~s & 0xFFFF\n\napp = b'GET / HTTP/1.1\\r\\nHost: a\\r\\n\\r\\n'                 # L7 데이터\ntcp = struct.pack('!HHIIBBHHH', 40000, 80, 1, 0, 5 << 4, 0x18, 65535, 0, 0)\nip = bytearray(struct.pack('!BBHHHBBH4s4s', 0x45, 0, 20 + len(tcp) + len(app),\n               1, 0x4000, 64, 6, 0, bytes([10, 0, 0, 1]), bytes([10, 0, 0, 2])))\nip[10:12] = struct.pack('!H', csum(bytes(ip)))\neth = bytes.fromhex('02aabbccddee' '021122334455') + struct.pack('!H', 0x0800)\nframe = eth + bytes(ip) + tcp + app                         # FCS 4바이트는 NIC가 붙임\nprint(len(app), len(tcp), len(ip), len(eth), len(frame))    # → 27 20 20 14 81\n\n# 역캡슐화: 수신 측은 아래 계층부터 헤더를 벗긴다\netype = struct.unpack('!H', frame[12:14])[0]\nihl = (frame[14] & 0x0F) * 4\nproto = frame[14 + 9]\ndoff = (frame[14 + ihl + 12] >> 4) * 4\npayload = frame[14 + ihl + doff:]\nprint(hex(etype), ihl, proto, doff, payload.split(b'\\r\\n')[0])\n# → 0x800 20 6 20 b'GET / HTTP/1.1'\nassert csum(frame[14:14 + ihl]) == 0      # 올바른 헤더는 다시 합하면 0\n~~~\n\n~~~python\n# 계층별 오버헤드와 선로 효율 — 10GbE에서 프레임 크기별 처리량\nPRE_IFG = 8 + 12          # 프리앰블+SFD 8B, 프레임 간 간격 12B (선로 위 '보이지 않는' 오버헤드)\nETH, FCS, IP, TCP = 14, 4, 20, 20\nRATE = 10e9\nfor payload in (6, 64, 512, 1460):\n    frame = max(ETH + IP + TCP + payload + FCS, 64)     # 최소 프레임 64B (패딩)\n    wire = frame + PRE_IFG\n    pps = RATE / (wire * 8)\n    goodput = pps * payload * 8\n    print(f'payload {payload:>4}B  frame {frame:>4}B  {pps/1e6:6.2f} Mpps  효율 {goodput/RATE:6.1%}')\n# → payload    6B  frame   64B   14.88 Mpps  효율   7.1%\n# → payload   64B  frame  122B    8.80 Mpps  효율  45.1%\n# → payload  512B  frame  570B    2.12 Mpps  효율  86.8%\n# → payload 1460B  frame 1518B    0.81 Mpps  효율  94.9%\n~~~\n\n## 4. SAP와 서비스 프리미티브\n~~~text\n 송신 측 N+1        N 계층 서비스 제공자         수신 측 N+1\n CONNECT.request  ───────────────────────▶  CONNECT.indication\n CONNECT.confirm  ◀───────────────────────  CONNECT.response\n DATA.request     ───────────────────────▶  DATA.indication     (비확인형)\n~~~\n- 소켓 API로 보면 connect() 호출 = request, 서버 커널이 SYN을 받아 accept 큐에 올림 = indication, (커널이 대신) SYN-ACK = response, connect() 반환 = confirm에 해당한다.\n\n## 5. 계층 위반 사례 — NAT가 L4 체크섬을 고쳐야 하는 이유\n- NAT/NAPT: L3 장비가 L4 포트를 바꾸고 L4 체크섬을 재계산. L4 스위치·로드밸런서: L4 헤더로 전달 결정. VXLAN: L2 프레임을 UDP(L4) 안에 넣는 오버레이. MPLS: L2와 L3 사이 \"2.5계층\". QUIC(RFC 9000, 2021): 전송 기능을 UDP 위 사용자 공간으로 옮기고 헤더를 암호화.\n\n~~~python\nimport struct\n\ndef csum16(data):\n    if len(data) % 2:\n        data += b'\\x00'\n    s = sum(struct.unpack(f'!{len(data)//2}H', data))\n    while s >> 16:\n        s = (s & 0xFFFF) + (s >> 16)\n    return ~s & 0xFFFF\n\ndef tcp_csum(src, dst, seg):\n    # TCP 체크섬은 IP 주소가 든 의사 헤더(pseudo-header)까지 덮는다 → L3·L4가 얽힘\n    pseudo = bytes(src) + bytes(dst) + struct.pack('!BBH', 0, 6, len(seg))\n    return csum16(pseudo + seg)\n\nseg = struct.pack('!HHIIBBHHH', 40000, 443, 7, 0, 5 << 4, 0x02, 65535, 0, 0)\ninside, public, server = [192, 168, 0, 10], [203, 0, 113, 5], [198, 51, 100, 7]\nc1 = tcp_csum(inside, server, seg)\nc2 = tcp_csum(public, server, seg)       # NAT가 출발지 IP만 바꿔도 L4 체크섬이 깨짐\nprint(hex(c1), hex(c2))                  # → 0x26f3 0xab9f\n\n# RFC 1624 증분 갱신: HC' = ~(~HC + ~m + m')  (16비트 단위) — 장비 ASIC이 쓰는 방식\ndef add1c(a, b):\n    s = a + b\n    return (s & 0xFFFF) + (s >> 16)\nhc = c1\nfor old, new in zip(struct.unpack('!2H', bytes(inside)), struct.unpack('!2H', bytes(public))):\n    hc = ~add1c(add1c(~hc & 0xFFFF, ~old & 0xFFFF), new) & 0xFFFF\nprint(hex(hc), hc == c2)                 # → 0xab9f True\n~~~\n\n## 6. 실무 연결·최신 동향\n- 현대에서 OSI는 \"구현 명세\"가 아니라 **문제를 어느 층에서 볼지 정하는 공통 언어**다. 장애 분석은 L1(광 레벨·CRC 오류) → L2(MAC 테이블·VLAN) → L3(라우팅·MTU) → L4(재전송·RST) → L7(HTTP 5xx) 순으로 좁힌다.\n- 쿠버네티스: Service(L4, kube-proxy iptables/IPVS 또는 eBPF)와 Ingress·Gateway API(L7)가 계층으로 나뉘고, CNI 오버레이(VXLAN·Geneve)는 L2/L3를 L4 안에 넣는다. 캡슐화 50 B 오버헤드 때문에 파드 MTU를 줄이는 것이 전형적 설정이다.\n- 경향: 암호화 확산(TLS·QUIC)으로 중간 장비가 볼 수 있는 계층이 줄고, 기능은 종단(호스트·사이드카·eBPF)으로 이동한다.\n\n> 기술사 포인트: 표(계층·기능·PDU·프로토콜·장비)를 반드시 넣고, \"계층화의 이점 vs 오버헤드·계층 위반\" 트레이드오프와 QUIC·오버레이 같은 현대 사례로 견해를 맺는다.",
 "sum": "OSI 7계층은 서비스·인터페이스·프로토콜을 구분한 참조 모델이고, TCP/IP 4계층은 구현이 먼저인 실용 모델이다. 캡슐화는 계층마다 헤더를 붙이며 헤더의 다음 계층 식별자(SAP)로 역다중화한다. NAT·L4 스위치·QUIC·오버레이처럼 계층 경계를 넘는 설계가 늘어 OSI는 오늘날 문제 위치를 정하는 공통 언어로 쓰인다.",
 "essay": {
  "q": "OSI 7계층 참조 모델에 대하여 가. 계층화의 목적과 계층별 기능·PDU·대표 프로토콜·장비 나. 캡슐화·역캡슐화 과정과 오버헤드 계산(1,460 B 데이터 기준) 다. 계층 위반 사례(NAT·QUIC·오버레이)와 현대 네트워크에서 OSI 모델의 의미",
  "intro": "계층화는 복잡한 통신 기능을 모듈로 나눠 독립 진화와 다중 벤더 상호운용을 가능하게 한 네트워크 설계의 기본 원리이다.",
  "body": [
   "계층화 목적(모듈성·추상화·표준화)과 서비스·인터페이스·프로토콜 구분, SAP·서비스 프리미티브(요청·지시·응답·확인)",
   "OSI 7계층 표(기능·PDU·프로토콜·장비)와 TCP/IP 4계층 대응",
   "캡슐화 단계별 헤더(20+20+14+4)와 프리앰블·IFG 포함 선로 효율 94.9%, 최소 프레임 효율 7%",
   "계층 위반: NAT의 L4 체크섬 재계산(의사 헤더), L4 스위치, VXLAN 오버레이, QUIC의 헤더 암호화와 경직화 방지"
  ],
  "concl": "OSI는 구현 명세로는 TCP/IP에 졌지만 장애 분석·설계 책임 분리의 공통 언어로 살아 있으며, 암호화와 종단 중심 설계로 계층 경계는 더 유연해질 것이다.",
  "kw": [
   "계층화",
   "PDU",
   "캡슐화",
   "SAP",
   "서비스 프리미티브",
   "TCP/IP 4계층",
   "의사 헤더",
   "QUIC",
   "오버레이"
  ]
 },
 "rel": [
  "dc-protocol-basics",
  "dc-network-devices",
  "ip-udp-quic"
 ]
},
{
 "id": "dc-protocol-basics",
 "s": "dc",
 "area": "네트워크 기초",
 "title": "네트워크 프로토콜의 요소와 기능, 표준화",
 "kw": [
  "구문",
  "의미",
  "타이밍",
  "FSM",
  "빅엔디언",
  "TLV",
  "종단 간 원칙",
  "견고성 원칙"
 ],
 "cues": [
  [
   "프로토콜의 3요소와 각각의 예는?",
   "① 구문(syntax): 데이터의 형식·부호화·필드 배치와 크기(예: IPv4 헤더 첫 4비트는 버전) ② 의미(semantics): 각 필드·제어 정보가 뜻하는 동작과 오류 처리(예: TCP RST=연결 즉시 중단) ③ 타이밍(timing): 속도 맞춤과 순서·시점(예: 재전송 타이머, TIME_WAIT 2MSL, 송수신 속도 정합)."
  ],
  [
   "프로토콜의 주요 기능을 나열하면?",
   "단편화·재조립, 캡슐화, 연결 제어(설정·유지·해제), 흐름 제어, 오류 제어(검출·재전송), 순서 제어, 동기화, 주소 지정, 다중화(한 연결에 여러 흐름 또는 여러 연결을 한 링크에), 전송 서비스(우선순위·QoS·보안). 각 기능이 어느 계층에 있는지(예: 흐름 제어는 L2와 L4 모두)도 함께 답한다."
  ],
  [
   "연결형과 비연결형 서비스의 차이와 선택 기준은?",
   "연결형은 설정→전송→해제 단계를 거치며 상태를 유지해 순서·신뢰성 보장이 쉽다(TCP, X.25). 비연결형은 각 단위를 독립적으로 보내 상태가 없고 설정 지연이 없다(IP, UDP). 짧은 질의·실시간·멀티캐스트는 비연결형, 대용량 신뢰 전송은 연결형이 유리하며, 신뢰성은 연결 유무와 별개 축이다(비연결 신뢰 전송도 가능)."
  ],
  [
   "프로토콜을 유한 상태 기계(FSM)로 기술하면 좋은 점은?",
   "(상태, 이벤트) → (다음 상태, 동작) 표로 모든 경우를 열거하므로 ① 정의되지 않은 이벤트(예상 밖 패킷)를 빠짐없이 찾고 ② 교착·도달 불가 상태를 모델 검사로 검증하고 ③ 구현 간 상호운용성을 높인다. TCP의 11개 상태, BGP의 6개 상태(Idle~Established)가 대표 예다."
  ],
  [
   "네트워크 바이트 순서란 무엇이고 왜 필요한가?",
   "다바이트 정수를 상위 바이트부터 보내는 빅엔디언을 인터넷 프로토콜 공통 규칙으로 정한 것이다. 호스트 CPU(x86·대부분의 ARM)는 리틀엔디언이므로 htons/htonl·struct \"!\" 형식으로 변환한다. 포트 443은 선로에서 01 bb이고 변환을 빠뜨리면 bb 01=47873으로 읽힌다."
  ],
  [
   "종단 간 원칙과 견고성 원칙의 내용과 오늘날의 재해석은?",
   "종단 간 원칙(Saltzer·Reed·Clark, 1984): 기능은 종단에서만 완전히 구현될 수 있으면 종단에 두고, 망 안의 구현은 성능 최적화일 뿐이다 → 단순한 IP 코어. 견고성 원칙(Postel, RFC 1122): 보낼 땐 엄격히, 받을 땐 관대하게. IAB의 RFC 9413(2023)은 관대한 수용이 비표준 구현을 굳히는 문제를 지적하고 사양과 구현을 함께 유지하는 능동적 유지보수를 권한다."
  ]
 ],
 "notes": "## 1. 프로토콜의 정의와 3요소\n- 프로토콜: 통신 개체 간에 **무엇을, 어떻게, 언제** 주고받을지 정한 규칙의 집합.\n| 요소 | 정하는 것 | 예 |\n|---|---|---|\n| 구문(Syntax) | 형식·부호화·필드 순서와 크기 | IPv4 헤더 필드 배치, TLV 형식, 빅엔디언 |\n| 의미(Semantics) | 필드·제어 정보의 뜻과 동작, 오류 처리 | TCP 플래그 SYN/FIN/RST, ICMP 타입 |\n| 타이밍(Timing) | 속도 정합, 순서·시점 | 재전송 타이머, 2MSL, 흐름 제어 윈도 |\n\n## 2. 프로토콜의 기능\n| 기능 | 내용 | 대표 위치 |\n|---|---|---|\n| 단편화·재조립 | MTU보다 큰 단위를 나누고 합침 | IPv4, IPv6(종단만), TCP 세그먼트화 |\n| 캡슐화 | 제어 정보(헤더·트레일러) 부가 | 모든 계층 |\n| 연결 제어 | 설정·유지·해제 | TCP, PPP LCP |\n| 흐름 제어 | 수신자 속도에 맞춤 | TCP 윈도, 이더넷 PAUSE |\n| 오류 제어 | 검출(CRC·체크섬)·재전송(ARQ)·정정(FEC) | L2, L4 |\n| 순서 제어 | 순서 번호로 재정렬·중복 제거 | TCP, QUIC |\n| 동기화 | 상태·타이머·동기점 일치 | 세션, 핸드셰이크 |\n| 주소 지정 | 식별자 체계 | MAC, IP, 포트 |\n| 다중화 | 여러 흐름을 한 자원에 | 포트, HTTP/2 스트림, VLAN |\n| 전송 서비스 | 우선순위·QoS·보안 | DSCP, TLS |\n\n## 3. 구문 — 바이트 순서와 직렬화\n~~~python\nimport struct, sys\n# 구문(syntax): 같은 값도 바이트 순서가 다르면 다른 비트열이 된다\nport = 443\nprint(struct.pack('!H', port).hex(), struct.pack('<H', port).hex())  # → 01bb bb01\nprint(sys.byteorder)                     # → little (x86-64·ARM64 호스트 예)\nprint(int.from_bytes(bytes.fromhex('01bb'), 'big'))                   # → 443\n\n# 의미(semantics)·확장성: TLV(Type-Length-Value)는 모르는 Type을 건너뛸 수 있다\ndef tlv_encode(items):\n    return b''.join(struct.pack('!BB', t, len(v)) + v for t, v in items)\n\nKNOWN = {1: 'hostname', 2: 'mtu'}\ndef tlv_decode(buf):\n    i, out, skipped = 0, {}, []\n    while i < len(buf):\n        t, l = struct.unpack_from('!BB', buf, i)\n        v = buf[i + 2:i + 2 + l]\n        if len(v) != l:\n            raise ValueError('잘린 TLV')          # 경계 검사: 길이 필드를 믿기 전에 확인\n        if t in KNOWN:\n            out[KNOWN[t]] = v.decode() if t == 1 else int.from_bytes(v, 'big')\n        else:\n            skipped.append(t)                    # 미래 버전이 추가한 옵션 → 무시하고 진행\n        i += 2 + l\n    return out, skipped\n\nmsg = tlv_encode([(1, b'leaf01'), (99, b'\\x01\\x02\\x03'), (2, (9000).to_bytes(2, 'big'))])\nprint(msg.hex())                 # → 01066c6561663031630301020302022328\nprint(tlv_decode(msg))           # → ({'hostname': 'leaf01', 'mtu': 9000}, [99])\ntry:\n    tlv_decode(msg[:-1])\nexcept ValueError as e:\n    print('거부:', e)            # → 거부: 잘린 TLV\n~~~\n- TLV는 BGP 경로 속성, IS-IS, LLDP, DHCP 옵션이 쓰는 확장 방식이다. 직렬화 형식은 고정 필드(IP 헤더: 하드웨어 파싱이 빠름) ↔ TLV(확장성) ↔ 스키마 기반(Protobuf·ASN.1 BER: gRPC, SNMP) 중에서 고른다.\n\n## 4. 의미·타이밍 — FSM으로 프로토콜 기술\n~~~python\n# 프로토콜을 유한 상태 기계(FSM)로 기술: (상태, 이벤트) → (다음 상태, 동작)\n# TCP 능동 개방·능동 종료 경로만 단순화한 표\nFSM = {\n    ('CLOSED', 'app_open'):    ('SYN_SENT', 'send SYN'),\n    ('SYN_SENT', 'rcv_synack'): ('ESTABLISHED', 'send ACK'),\n    ('SYN_SENT', 'timeout'):   ('SYN_SENT', 'resend SYN'),\n    ('ESTABLISHED', 'app_close'): ('FIN_WAIT_1', 'send FIN'),\n    ('FIN_WAIT_1', 'rcv_ack'):  ('FIN_WAIT_2', '-'),\n    ('FIN_WAIT_2', 'rcv_fin'):  ('TIME_WAIT', 'send ACK'),\n    ('TIME_WAIT', '2msl'):     ('CLOSED', '-'),\n}\n\ndef run(events, state='CLOSED'):\n    for ev in events:\n        if (state, ev) not in FSM:\n            print(f'{state:<12}{ev:<11}→ 표에 없음: 오류 처리(실제 TCP는 RST)')\n            continue\n        nxt, act = FSM[(state, ev)]\n        print(f'{state:<12}{ev:<11}→ {nxt:<12}{act}')\n        state = nxt\n    return state\n\nfinal = run(['rcv_data', 'app_open', 'timeout', 'rcv_synack', 'app_close', 'rcv_ack', 'rcv_fin', '2msl'])\nassert final == 'CLOSED'\n# → CLOSED      rcv_data   → 표에 없음: 오류 처리(실제 TCP는 RST)\n# → CLOSED      app_open   → SYN_SENT    send SYN\n# → SYN_SENT    timeout    → SYN_SENT    resend SYN\n# → SYN_SENT    rcv_synack → ESTABLISHED send ACK\n# → ESTABLISHED app_close  → FIN_WAIT_1  send FIN\n# → FIN_WAIT_1  rcv_ack    → FIN_WAIT_2  -\n# → FIN_WAIT_2  rcv_fin    → TIME_WAIT   send ACK\n# → TIME_WAIT   2msl       → CLOSED      -\n~~~\n- timeout·2msl 이벤트가 **타이밍 요소**다. 표에 없는 (상태, 이벤트) 조합을 어떻게 처리할지 정하는 것이 의미 요소이며, 보안 취약점(상태 혼동 공격)의 단골 원인이다.\n\n## 5. 단편화·재조립과 순서 제어\n~~~python\nimport random\nrandom.seed(7)\n# 오프셋으로 순서를 복원하고, 빠진 조각이 있으면 (타이머 만료 시) 전체 폐기\nMTU_PAYLOAD = 8\ndata = b'NETWORK-PROTOCOL-DESIGN'\nfrags = [(off, data[off:off + MTU_PAYLOAD], off + MTU_PAYLOAD < len(data))   # (오프셋, 데이터, MF)\n         for off in range(0, len(data), MTU_PAYLOAD)]\nprint([(o, mf) for o, _, mf in frags])      # → [(0, True), (8, True), (16, False)]\n\ndef reassemble(arrived):\n    buf, total = {}, None\n    for off, chunk, mf in arrived:\n        buf[off] = chunk\n        if not mf:\n            total = off + len(chunk)            # 마지막 조각(MF=0)이 전체 길이를 알려 줌\n    if total is None:\n        return None\n    out, pos = b'', 0\n    while pos < total:\n        if pos not in buf:\n            return None                          # 구멍(hole) → 재조립 불가\n        out += buf[pos]; pos += len(buf[pos])\n    return out\n\nshuffled = frags[:]; random.shuffle(shuffled)\nprint([o for o, _, _ in shuffled])          # → [16, 0, 8]\nprint(reassemble(shuffled))                 # → b'NETWORK-PROTOCOL-DESIGN'\nprint(reassemble(shuffled[1:]))             # → None (한 조각 손실 → 데이터그램 전체 손실)\n~~~\n\n## 6. 표준화 기구와 설계 원칙\n| 기구 | 대상 | 산출물·절차 |\n|---|---|---|\n| IETF | 인터넷 프로토콜(IP·TCP·BGP·QUIC) | Internet-Draft → IESG 승인 → RFC. 표준 트랙은 RFC 6410(2011)으로 Proposed Standard·Internet Standard 2단계 |\n| IEEE 802 | LAN/MAN: 802.1(브리징·TSN), 802.3(이더넷), 802.11(무선 LAN) | 워킹 그룹·Task Group 투표 |\n| ITU-T | 통신사망: G 시리즈(SDH·OTN), Y 시리즈 | 권고(Recommendation) |\n| 3GPP | 이동통신(LTE·5G) | Release 단위 사양 |\n| ETSI | 유럽 표준, NFV·MEC 산업 규격 그룹 | EN·GS |\n| TTA | 국내 정보통신 단체표준 | TTAS·TTAK 표준 |\n- 종단 간 원칙: 신뢰성·보안처럼 종단만 완전히 할 수 있는 기능은 종단에 → 망은 단순 전달(IP의 최선형 서비스). 망 안의 재전송은 성능 최적화로만 정당화된다(무선 링크 ARQ).\n- 견고성 원칙(RFC 1122): 송신은 보수적으로, 수신은 관대하게. 단, 관대한 수용은 버그를 사실상 표준으로 굳힌다 → IAB RFC 9413(2023, Informational)은 사양·구현을 함께 고쳐 가는 **능동적 유지보수**를 권고. 경직화(ossification) 방지를 위해 TLS·QUIC은 GREASE(무작위 예약값)로 확장 지점을 계속 써서 \"모르는 값 무시\" 동작을 강제한다.\n\n> 기술사 포인트: 3요소는 표와 실제 필드 예로, 기능은 \"어느 계층에서\" 수행되는지까지 쓰고, 결론에 종단 간 원칙·견고성 원칙의 현대적 재해석(RFC 9413, GREASE)을 견해로 제시한다.",
 "sum": "프로토콜은 구문(형식)·의미(동작)·타이밍(시점)으로 이루어지며 단편화, 캡슐화, 연결·흐름·오류·순서 제어, 주소 지정, 다중화 기능을 계층별로 나눠 수행한다. FSM으로 기술하면 예상 밖 이벤트를 빠짐없이 다룰 수 있고, 빅엔디언·TLV 같은 구문 규칙이 상호운용과 확장성을 정한다. IETF·IEEE·ITU-T·3GPP가 표준을 만들며, 종단 간 원칙과 견고성 원칙은 RFC 9413처럼 능동적 유지보수 관점으로 재해석되고 있다.",
 "essay": {
  "q": "네트워크 프로토콜에 대하여 가. 프로토콜의 3요소와 주요 기능 나. 프로토콜 명세를 위한 유한 상태 기계(FSM) 기술과 TLV 기반 확장성 설계 다. 종단 간 원칙과 견고성 원칙의 의미와 한계",
  "intro": "프로토콜은 이기종 시스템이 같은 해석으로 통신하게 하는 약속이며, 그 명확성과 확장성이 인터넷의 상호운용성과 진화 속도를 결정한다.",
  "body": [
   "3요소: 구문(필드·부호화·바이트 순서)·의미(제어 정보와 오류 처리)·타이밍(속도 정합·타이머)",
   "기능: 단편화·재조립, 캡슐화, 연결·흐름·오류·순서 제어, 동기화, 주소 지정, 다중화와 계층별 위치",
   "FSM 표로 상태·이벤트를 열거해 미정의 이벤트 처리와 모델 검사, TLV로 모르는 옵션 건너뛰기(BGP 속성·LLDP)",
   "종단 간 원칙(단순한 코어)과 견고성 원칙, RFC 9413의 능동적 유지보수·GREASE를 통한 경직화 방지"
  ],
  "concl": "프로토콜 설계는 \"엄격한 명세 + 확장 지점의 지속적 사용\"으로 상호운용과 진화를 함께 확보해야 하며, 표준화 참여와 적합성 시험이 그 기반이다.",
  "kw": [
   "구문",
   "의미",
   "타이밍",
   "단편화",
   "흐름 제어",
   "FSM",
   "TLV",
   "종단 간 원칙",
   "견고성 원칙"
  ]
 },
 "rel": [
  "dc-osi-tcpip",
  "ip-tcp-connection",
  "ip-ipv4-header"
 ]
},
{
 "id": "dc-topology-switching",
 "s": "dc",
 "area": "네트워크 기초",
 "title": "토폴로지와 교환 방식",
 "kw": [
  "성형·링·메시",
  "회선 교환",
  "패킷 교환",
  "가상 회선",
  "데이터그램",
  "저장 후 전달",
  "통계적 다중화",
  "ATM 셀"
 ],
 "cues": [
  [
   "성형·링·메시·버스·트리 토폴로지를 링크 수·장애 내성 관점에서 비교하면?",
   "n개 노드 기준 성형은 n−1 링크로 싸고 관리가 쉽지만 중앙 노드가 단일 장애점이다. 링은 n 링크로 링크 하나가 끊겨도 반대 방향으로 우회(이중 링·SONET 자기 치유)하나 지름이 n/2로 길다. 풀 메시는 n(n−1)/2 링크(8노드에 28개)로 지름 1·최고 내성이지만 비용이 n²로 늘어 코어·데이터센터 패브릭에서만 부분 메시로 쓴다. 버스·트리는 링크 하나 장애로 분할된다."
  ],
  [
   "회선 교환·메시지 교환·패킷 교환의 차이는?",
   "회선 교환은 설정 단계에서 경로와 대역(타임슬롯)을 예약해 지연이 일정하지만 유휴 시간에도 자원을 점유한다(PSTN). 메시지 교환은 메시지 전체를 노드마다 저장 후 전달해 큰 저장 공간·긴 지연이 든다(전보, 초기 이메일 중계). 패킷 교환은 메시지를 패킷으로 잘라 파이프라이닝하고 링크를 통계적으로 공유해 효율이 높지만 큐잉 지연·손실이 변동한다."
  ],
  [
   "가상 회선 방식과 데이터그램 방식의 차이는?",
   "가상 회선(X.25·프레임 릴레이·ATM·MPLS LSP)은 설정 단계에서 경로를 정하고 노드에 연결 상태를 두어 짧은 VC 식별자로 전달하며 순서가 보장되고 QoS 예약이 쉽지만 노드 장애 시 연결이 끊긴다. 데이터그램(IP)은 패킷마다 목적지 주소로 독립 라우팅해 상태가 없고 장애에 강하지만 순서 뒤바뀜·지연 변동이 있다."
  ],
  [
   "k개 링크를 지나는 L 비트 메시지의 회선·메시지·패킷 교환 지연식은?",
   "회선: 설정 시간 + L/R + k·전파 지연. 메시지: k·(L/R + 전파 지연), 노드마다 전체를 받아야 함. 패킷(데이터 p비트, 헤더 h비트, n=L/p개): (k + n − 1)·(p+h)/R + k·전파 지연. 패킷이 작을수록 파이프라이닝 이득이 크지만 헤더 비율이 커지므로 최적 p ≈ √(hL/(k−1))이 존재한다."
  ],
  [
   "통계적 다중화 이득이란? 계산 예는?",
   "사용자가 항상 최대 속도로 보내지 않는다는 점을 이용해 피크 합보다 적은 용량으로 더 많은 사용자를 수용하는 이득이다. 1 Mb/s 링크, 활성 시 100 kb/s·활성 확률 10%면 회선 교환은 10명이지만 패킷 교환은 35명일 때 동시 활성 11명 이상 확률이 이항분포로 약 0.04%에 불과하다. 대가는 혼잡 시 큐잉 지연과 손실이다."
  ],
  [
   "ATM이 53바이트 고정 셀을 쓴 이유와 쇠퇴 원인은?",
   "고정 짧은 셀(헤더 5 + 페이로드 48 B)은 하드웨어 교환을 단순화하고 음성의 패킷화 지연과 지터를 줄인다. 48 B는 음성 지연을 중시한 진영의 32 B와 효율을 중시한 진영의 64 B 사이 절충이다. 셀 세금(헤더 약 9.4%와 AAL5 패딩), 복잡한 시그널링, 이더넷·IP/MPLS의 값싼 고속화에 밀려 쇠퇴했고 레이블(VC 식별자) 교환 개념은 MPLS로 이어졌다."
  ]
 ],
 "notes": "## 1. 토폴로지 비교\n| 토폴로지 | 링크 수(n노드) | 장점 | 단점 | 현재 쓰임 |\n|---|---|---|---|---|\n| 성형(Star) | n−1 | 저렴, 장애 격리, 관리 용이 | 중앙 노드 단일 장애점 | 스위치 기반 LAN(물리 성형) |\n| 버스(Bus) | 공유 매체 1 | 설치 간단 | 충돌, 케이블 하나 장애로 전체 영향 | 10BASE2/5(역사), CAN |\n| 링(Ring) | n | 결정적 접근(토큰), 이중 링 우회 | 지름 n/2, 노드 추가 시 중단 | SONET/SDH 링, 일부 메트로 |\n| 메시(Mesh) | n(n−1)/2(풀) | 최고 내성, 다중 경로 | 비용·포트 n² | WAN 코어(부분 메시), Clos |\n| 트리(Tree) | n−1 | 계층적 확장 | 상위 링크 장애 시 하위 분리 | 3계층 캠퍼스(코어·분배·접근) |\n| 하이브리드 | 혼합 | 요구별 최적화 | 설계 복잡 | 캠퍼스+WAN 실제 망 |\n\n~~~python\nfrom collections import deque\nfrom itertools import combinations\nN = 8\ndef star():  return [(0, i) for i in range(1, N)]                       # 0번이 중앙 스위치\ndef ring():  return [(i, (i + 1) % N) for i in range(N)]\ndef mesh():  return list(combinations(range(N), 2))\ndef tree():  return [((i - 1) // 2, i) for i in range(1, N)]            # 이진 트리\ndef bus():   return [(i, i + 1) for i in range(N - 1)]                  # 버스를 선형 체인으로 근사\n\ndef dist(edges, s, dead=None):\n    adj = {v: set() for v in range(N)}\n    for a, b in edges:\n        if (a, b) != dead:\n            adj[a].add(b); adj[b].add(a)\n    d, q = {s: 0}, deque([s])\n    while q:\n        u = q.popleft()\n        for w in adj[u]:\n            if w not in d:\n                d[w] = d[u] + 1; q.append(w)\n    return d\n\ndef diameter(edges):\n    return max(max(dist(edges, s).values()) for s in range(N))\n\ndef survives_any_link_cut(edges):\n    return all(len(dist(edges, 0, dead=e)) == N for e in edges)\n\nfor name, f in [('star', star), ('ring', ring), ('mesh', mesh), ('tree', tree), ('bus', bus)]:\n    e = f()\n    print(name, len(e), diameter(e), survives_any_link_cut(e))\n# → star 7 2 False\n# → ring 8 4 True\n# → mesh 28 1 True\n# → tree 7 5 False\n# → bus 7 7 False\n~~~\n- 출력 열: 링크 수, 지름(최대 홉), 임의의 링크 1개 장애 후에도 연결 유지 여부. 링은 링크 1개만 더 써서 단일 장애 내성을 얻는다. 단, 성형은 중앙 노드가 장비 한 대라 링크 장애보다 노드 장애가 더 위험하다.\n\n## 2. 교환 방식 비교\n| 구분 | 회선 교환 | 메시지 교환 | 패킷 교환(가상 회선) | 패킷 교환(데이터그램) |\n|---|---|---|---|---|\n| 경로 설정 | 호 설정 시 고정 | 없음(노드별) | 설정 시 고정 | 패킷마다 |\n| 자원 예약 | 전용(TDM 슬롯) | 없음 | 선택적(QoS) | 없음 |\n| 노드 상태 | 회선 상태 | 없음 | VC 테이블 | 없음(라우팅 테이블만) |\n| 지연 | 설정 후 일정 | 매우 큼 | 작음, 변동 | 작음, 변동 큼 |\n| 순서 보장 | 예 | 예 | 예 | 아니요 |\n| 장애 영향 | 호 끊김 | 우회 | VC 재설정 | 자동 우회 |\n| 예 | PSTN, ISDN | 전보 | X.25, 프레임 릴레이, ATM, MPLS | IP |\n\n## 3. 지연 계산 — 저장 후 전달과 파이프라이닝\n~~~python\n# 회선·메시지·패킷 교환의 종단 간 지연 비교 (k개 링크, 저장 후 전달)\nL = 8_000_000      # 메시지 1 MB = 8 Mbit\nR = 100e6          # 링크 100 Mb/s\nk = 4              # 링크 수(중간 노드 3개)\nprop = 0.002       # 링크당 전파 지연 2 ms\nsetup = 0.030      # 회선 설정(시그널링) 30 ms\nh = 320            # 패킷 헤더 40 B = 320 bit\n\ncircuit = setup + L / R + k * prop\nmessage = k * (L / R + prop)                     # 노드마다 메시지 전체를 받아야 다음으로\ndef packet(p):                                   # p = 패킷당 데이터 비트\n    n = -(-L // p)\n    return (k + n - 1) * (p + h) / R + k * prop  # 첫 패킷 k번 + 나머지 n−1번\nprint(f'회선 {circuit*1e3:.1f} ms, 메시지 {message*1e3:.1f} ms')   # → 회선 118.0 ms, 메시지 328.0 ms\nfor p in (1_000, 12_000, 100_000, 1_000_000):\n    print(f'패킷 p={p} bit → {packet(p)*1e3:.2f} ms')\n# → 패킷 p=1000 bit → 113.64 ms\n# → 패킷 p=12000 bit → 90.54 ms\n# → 패킷 p=100000 bit → 91.27 ms\n# → 패킷 p=1000000 bit → 118.04 ms\nbest = min(range(500, 200_001, 500), key=packet)\nprint('최적 p ≈', best, '/ 해석해 √(hL/(k-1)) =', round((h * L / (k - 1)) ** 0.5))\n# → 최적 p ≈ 32000 / 해석해 √(hL/(k-1)) = 29212\n~~~\n- 패킷이 너무 작으면 헤더 비율, 너무 크면 메시지 교환처럼 파이프라이닝 이득이 사라진다(정수 패킷 수 효과로 수치 최적은 해석해 근방). 회선 교환은 설정 30 ms를 한 번 내지만 큰 전송이면 상쇄된다.\n\n## 4. 통계적 다중화 이득\n~~~python\nimport random\nfrom math import comb\nrandom.seed(42)\n# 1 Mb/s 링크, 사용자당 활성 시 100 kb/s, 활성 확률 10%\nLINK, RATE, P = 1_000_000, 100_000, 0.1\ncap = LINK // RATE                         # 회선 교환: 동시에 10명\ndef p_overflow(n):                         # 동시 활성자가 cap을 넘을 확률(이항분포)\n    return sum(comb(n, i) * P**i * (1 - P)**(n - i) for i in range(cap + 1, n + 1))\nfor n in (20, 35, 50):\n    print(n, f'{p_overflow(n):.6f}')\n# → 20 0.000001\n# → 35 0.000424\n# → 50 0.009355\ntrials = 200_000\nmc = sum(sum(random.random() < P for _ in range(35)) > cap for _ in range(trials)) / trials\nprint(f'몬테카를로(35명) ≈ {mc:.5f}')     # → 몬테카를로(35명) ≈ 0.00040\nn_ok = max(n for n in range(10, 100) if p_overflow(n) < 1e-3)\nprint(n_ok, n_ok / cap)                    # → 38 3.8  (넘칠 확률 0.1% 미만에서 3.8배 수용)\n~~~\n\n## 5. ATM 셀 교환과 오늘날의 교환 방식\n- ATM: 53 B 셀(헤더 5 B: VPI/VCI·PTI·CLP·HEC), 가상 경로/가상 채널 2단 식별자, AAL1~5 적응 계층. B-ISDN의 기반이었으나 IP/이더넷에 밀렸다.\n- 인터넷: 데이터그램(IP) 위에 가상 회선 성격의 기술을 다시 얹는다 — MPLS LSP(레이블 = VC 식별자), SR 정책, 5G 코어의 PDU 세션별 GTP-U 터널.\n- 이동망: 2G/3G 음성은 회선 교환, LTE 이후 All-IP(VoLTE)로 패킷 교환 일원화.\n- 데이터센터: 구글은 SIGCOMM 2022 논문(Jupiter Evolving)에서 전기 스파인 대신 광 회선 스위치(OCS)로 집선 블록을 직접 연결하고 트래픽에 맞춰 토폴로지를 재구성한다고 밝혔다 → 대용량·장기 흐름에는 회선 교환이 다시 경제적일 수 있다.\n\n> 기술사 포인트: 교환 방식은 비교표 + 지연식(설정·저장 후 전달·파이프라이닝) + 통계적 다중화 계산 세 가지를 함께 쓰고, \"데이터그램 위의 가상 회선(MPLS·GTP)\"과 OCS 같은 회귀 사례로 견해를 맺는다.",
 "sum": "토폴로지는 링크 수(비용)와 지름·장애 내성을 맞바꾸며 성형은 단일 장애점, 링은 우회 경로, 풀 메시는 n² 비용이 특징이다. 회선 교환은 자원 예약으로 지연이 일정하고, 패킷 교환은 저장 후 전달과 파이프라이닝·통계적 다중화로 효율이 높지만 지연이 변동한다. 오늘날 인터넷은 데이터그램 위에 MPLS·GTP 같은 가상 회선 성격의 기술을 얹고, 데이터센터에서는 광 회선 교환이 다시 쓰인다.",
 "essay": {
  "q": "네트워크 교환 방식에 대하여 가. 회선 교환·메시지 교환·패킷 교환(가상 회선·데이터그램) 비교 나. 패킷 교환의 지연 계산과 최적 패킷 크기, 통계적 다중화 이득 계산 다. 현대 네트워크(인터넷·이동망·데이터센터)에서 교환 방식의 융합 동향",
  "intro": "교환 방식은 공유 자원을 예약할지(회선) 통계적으로 나눌지(패킷)를 정하는 선택으로, 지연 보장과 자원 효율의 트레이드오프를 결정한다.",
  "body": [
   "회선·메시지·패킷(VC·데이터그램) 비교표: 경로 설정, 자원 예약, 노드 상태, 지연·순서·장애 영향",
   "지연식: 회선 = 설정 + L/R + k·전파, 메시지 = k(L/R + 전파), 패킷 = (k+n−1)(p+h)/R + k·전파와 최적 p ≈ √(hL/(k−1))",
   "통계적 다중화: 10명 vs 35명(초과 확률 0.04%), 이득과 혼잡 시 큐잉·손실의 대가",
   "융합: MPLS LSP·GTP-U 터널(데이터그램 위 VC), VoLTE All-IP, 데이터센터 OCS의 회선 교환 회귀"
  ],
  "concl": "교환 방식은 대체가 아니라 계층별 결합으로 진화하며, 트래픽 특성(버스트·장기 흐름·지연 민감도)에 맞춰 패킷·가상 회선·광 회선을 섞는 것이 설계 원칙이다.",
  "kw": [
   "회선 교환",
   "패킷 교환",
   "가상 회선",
   "데이터그램",
   "저장 후 전달",
   "파이프라이닝",
   "통계적 다중화",
   "MPLS",
   "OCS"
  ]
 },
 "rel": [
  "dc-performance",
  "ip-mpls",
  "ad-dc-fabric"
 ]
},
{
 "id": "dc-performance",
 "s": "dc",
 "area": "네트워크 기초",
 "title": "네트워크 성능 지표와 지연 분석",
 "kw": [
  "처리량·굿풋",
  "지연 4요소",
  "BDP",
  "리틀의 법칙",
  "M/M/1",
  "꼬리 지연",
  "지터",
  "버퍼블로트"
 ],
 "cues": [
  [
   "대역폭·처리량·굿풋의 차이는?",
   "대역폭(용량)은 링크가 낼 수 있는 최대 비트율(예: 10 Gb/s), 처리량은 실제로 단위 시간에 전달된 비트(헤더·재전송 포함), 굿풋은 응용이 받은 유효 데이터만 센 것이다. 1500 B MTU의 TCP 굿풋은 이더넷 선로 오버헤드 때문에 회선 속도의 약 95%가 상한이며 손실·재전송·윈도 제한으로 더 낮아진다."
  ],
  [
   "노드 지연의 4요소와 각각을 좌우하는 변수는?",
   "① 처리 지연: 헤더 검사·조회(μs 이하, 장비 성능) ② 큐잉 지연: 출력 큐 대기(트래픽 강도 ρ=La/R에 따라 0~무한대) ③ 전송 지연: L/R(패킷 길이 ÷ 링크 속도) ④ 전파 지연: d/v(거리 ÷ 매체 속도 약 2×10⁸ m/s). 1500 B를 1 Gb/s로 보내면 전송 12 μs인데 11,000 km 전파는 55 ms로, 장거리에서는 전파가, 혼잡 시에는 큐잉이 지배한다."
  ],
  [
   "대역폭-지연 곱(BDP)이 왜 중요한가?",
   "BDP = 대역폭 × RTT는 파이프를 가득 채우려면 날아가고 있어야 하는 데이터 양이다. 1 Gb/s × 110 ms = 13.75 MB이므로 TCP 윈도(수신 버퍼)가 64 KiB면 처리량은 64 KiB/110 ms ≈ 4.8 Mb/s로 제한된다. 그래서 윈도 스케일링 옵션과 큰 소켓 버퍼가 필요하고, 스위치·라우터 버퍼 크기 산정의 기준(BDP 또는 BDP/√N)이 된다."
  ],
  [
   "리틀의 법칙과 M/M/1 큐의 평균 체류 시간은?",
   "리틀의 법칙 L = λW는 안정된 어떤 대기 시스템에도 성립한다(평균 개수 = 도착률 × 평균 체류 시간). M/M/1은 W = 1/(μ−λ), L = ρ/(1−ρ). μ=1000 pkt/s일 때 ρ=0.5면 2 ms, 0.9면 10 ms, 0.95면 20 ms로 이용률이 1에 가까워질수록 지연이 비선형으로 폭증한다. 체류 시간은 지수분포라 p99 = ln100/(μ−λ) ≈ 평균의 4.6배다."
  ],
  [
   "꼬리 지연(p99)이 평균보다 중요한 이유는?",
   "요청 하나가 여러 서버(팬아웃)의 응답을 모두 기다리면 가장 느린 응답이 전체 지연이 된다. 서버 하나가 1% 확률로 느릴 때 100대 팬아웃이면 1−0.99¹⁰⁰ ≈ 63%의 요청이 꼬리 지연을 겪는다. 그래서 SLO는 p99·p99.9로 정하고, 헤지 요청·타임아웃·부하 분산으로 꼬리를 줄인다."
  ],
  [
   "버퍼블로트란 무엇이고 대책은?",
   "과도하게 큰 버퍼가 손실 대신 큐잉으로 혼잡을 흡수해, 손실 기반 TCP가 버퍼를 가득 채우고 지연이 수백 ms로 늘어나는 현상이다. 2 MiB 버퍼가 10 Mb/s 업링크에서 가득 차면 약 1.7초 지연이 생긴다. 대책은 AQM(CoDel RFC 8289, FQ-CoDel RFC 8290, PIE RFC 8033), ECN·L4S(RFC 9330, 2023), 지연 기반 혼잡 제어(BBR), 적정 버퍼 크기다."
  ]
 ],
 "notes": "## 1. 성능 지표 정의\n| 지표 | 정의 | 단위·예 | 주의 |\n|---|---|---|---|\n| 대역폭(용량) | 링크 최대 비트율 | 10 Gb/s | 물리층 기준, 오버헤드 포함 |\n| 처리량 | 실제 전달 비트율 | 9.4 Gb/s | 병목 링크·윈도가 상한 |\n| 굿풋 | 응용 유효 데이터율 | 9.3 Gb/s | 헤더·재전송 제외 |\n| 지연 | 단방향(OWD)·왕복(RTT) | ms | 단방향은 시계 동기 필요 |\n| 지터 | 지연 변동(IPDV) | ms | 실시간 음성·영상 품질 |\n| 손실률 | 미도착 비율 | % | TCP 처리량 ∝ 1/(RTT·√p) |\n| 가용성 | 정상 시간 비율 | 99.99% = 연 52.6분 | SLA 핵심 |\n\n## 2. 지연 4요소 — 노드 지연 = 처리 + 큐잉 + 전송 + 전파\n~~~python\n# 지연 4요소와 BDP — 장거리 해저 경로(약 11,000 km) 예\nL = 1500 * 8                    # 패킷 1500 B\nR = 1e9                         # 1 Gb/s\nd, v = 11_000e3, 2e8            # 거리, 광섬유 전파 속도 ≈ 2×10⁸ m/s (c의 약 2/3)\nd_trans = L / R\nd_prop = d / v\nprint(f'전송 지연 {d_trans*1e6:.0f} μs, 전파 지연 {d_prop*1e3:.0f} ms')   # → 전송 지연 12 μs, 전파 지연 55 ms\nrtt = 2 * d_prop\nbdp = R * rtt / 8\nprint(f'RTT {rtt*1e3:.0f} ms, BDP {bdp/1e6:.2f} MB')                    # → RTT 110 ms, BDP 13.75 MB\nfor win in (65_535, 4 * 2**20, bdp):\n    print(f'윈도 {win/1024:.0f} KiB → 최대 처리량 {min(win * 8 / rtt, R)/1e6:.1f} Mb/s')\n# → 윈도 64 KiB → 최대 처리량 4.8 Mb/s\n# → 윈도 4096 KiB → 최대 처리량 305.0 Mb/s\n# → 윈도 13428 KiB → 최대 처리량 1000.0 Mb/s\n# 버퍼블로트: 업링크 큐에 쌓인 바이트 ÷ 링크 속도 = 추가 지연\nfor buf, up in ((256 * 1024, 10e6), (2 * 2**20, 10e6)):\n    print(f'버퍼 {buf/1024:.0f} KiB @ {up/1e6:.0f} Mb/s → 큐 지연 {buf*8/up*1e3:.0f} ms')\n# → 버퍼 256 KiB @ 10 Mb/s → 큐 지연 210 ms\n# → 버퍼 2048 KiB @ 10 Mb/s → 큐 지연 1678 ms\n~~~\n- 처리량 상한 = min(병목 링크 용량, 윈도/RTT). 같은 윈도라도 RTT가 길면 처리량이 줄어드는 것이 \"긴 굵은 파이프(LFN)\" 문제다.\n\n## 3. 큐잉 이론 — 리틀의 법칙과 M/M/1\n- 트래픽 강도 ρ = λ/μ(= La/R). ρ > 1이면 큐가 무한히 커지고, ρ → 1이면 W = 1/(μ−λ)가 폭증한다. 리틀의 법칙 L = λW는 분포 가정 없이 성립.\n\n~~~python\nimport random, math\nrandom.seed(3)\n# M/M/1 큐 이벤트 시뮬레이션 → 이론식·리틀의 법칙 검증\nMU = 1000.0                         # 서비스율 1000 pkt/s (평균 서비스 1 ms)\ndef simulate(lam, n=200_000):\n    t_arr, t_free, waits = 0.0, 0.0, []\n    for _ in range(n):\n        t_arr += random.expovariate(lam)\n        start = max(t_arr, t_free)            # FIFO: 앞 패킷이 끝나야 시작\n        t_free = start + random.expovariate(MU)\n        waits.append(t_free - t_arr)          # 체류 시간 = 큐잉 + 서비스\n    return waits\nprint('rho 이론W 시뮬W L=λW 이론p99 시뮬p99 (ms)')\nfor rho in (0.5, 0.8, 0.9, 0.95):\n    lam = rho * MU\n    w = simulate(lam)\n    W = sum(w) / len(w)\n    p99 = sorted(w)[int(0.99 * len(w))]\n    th = 1 / (MU - lam)\n    print(f'{rho:.2f} {th*1e3:.2f} {W*1e3:.2f} {lam*W:.2f} {math.log(100)*th*1e3:.2f} {p99*1e3:.2f}')\n# → 0.50 2.00 2.00 1.00 9.21 9.34\n# → 0.80 5.00 4.86 3.89 23.03 22.25\n# → 0.90 10.00 9.77 8.79 46.05 44.73\n# → 0.95 20.00 19.95 18.95 92.10 73.27\n~~~\n- ρ=0.95에서 p99가 이론과 크게 어긋나는 것은 이용률이 높을수록 큐 길이의 자기상관이 커져 같은 표본 수로는 꼬리 추정이 수렴하지 않기 때문이다 — 고이용률 시스템의 지연은 예측 자체가 불안정하다는 실무 교훈. 링크 설계는 보통 피크 이용률 50~70%를 목표로 잡는다.\n\n## 4. 지터와 꼬리 지연\n~~~python\nimport random\nrandom.seed(11)\n# RFC 3550 도착 간 지터: D = (수신 간격 − 송신 간격), J ← J + (|D| − J)/16\nsend = [i * 20.0 for i in range(10)]                          # 20 ms 간격 음성 패킷\nnet = [30 + random.choice([0, 0, 1, 2, 8]) for _ in send]     # 네트워크 지연(ms), 가끔 8 ms 튐\nrecv = [s + d for s, d in zip(send, net)]\nJ = 0.0\nfor i in range(1, len(send)):\n    D = (recv[i] - recv[i - 1]) - (send[i] - send[i - 1])\n    J += (abs(D) - J) / 16\nprint('지연:', net)        # → 지연: [32, 38, 32, 32, 38, 38, 30, 30, 38, 32]\nprint(f'지터 추정 J = {J:.3f} ms')   # → 지터 추정 J = 1.990 ms\n\n# 꼬리 지연의 팬아웃 증폭: 요청 1건이 서버 N대 응답을 모두 기다리면\nfor n in (1, 10, 100):\n    print(n, f'{1 - 0.99**n:.1%}')\n# → 1 1.0%\n# → 10 9.6%\n# → 100 63.4%\n~~~\n- 지터 버퍼(재생 버퍼)는 지터를 흡수하는 대신 지연을 더한다. 1/16 이동 평균은 순간 튐에 둔감한 추정치를 준다.\n\n## 5. 측정 도구의 원리\n| 도구 | 원리 | 측정 |\n|---|---|---|\n| ping | ICMP Echo Request/Reply | RTT·손실(ICMP 우선순위가 낮게 처리될 수 있음) |\n| traceroute | TTL을 1씩 늘려 ICMP Time Exceeded 수집(리눅스 기본 UDP 33434~, 윈도 tracert는 ICMP) | 경로·홉별 RTT(ECMP로 경로가 섞일 수 있음) |\n| mtr | traceroute + ping 반복 | 홉별 손실·지연 추세 |\n| iperf3 | TCP/UDP 부하 생성 | 처리량·UDP 지터·손실 |\n| TWAMP·STAMP | 양방향 능동 측정(RFC 5357, RFC 8762) | 통신사 SLA 단방향 지연 |\n\n## 6. 실무 연결·최신 동향\n- SLA/SLO: 가용성, 지연(p50/p99), 지터, 손실을 함께 정의한다. IETF IPPM은 단방향 지연(RFC 7679)·손실(RFC 7680)·IPDV(RFC 3393) 측정법을 표준화했다.\n- 버퍼블로트 대책: AQM(CoDel·FQ-CoDel·PIE), ECN, L4S(RFC 9330~9332, 2023년 1월)로 저지연 큐 분리, 지연 기반 혼잡 제어.\n- 쿠버네티스·마이크로서비스: 팬아웃 호출 체인에서 꼬리 지연이 증폭되므로 타임아웃 예산, 재시도 제한, 헤지 요청이 필요하고, 노드의 conntrack·softirq 처리 지연도 측정 대상이다.\n\n> 기술사 포인트: 지연 4요소는 수치 예(전송 12 μs vs 전파 55 ms)로, BDP는 윈도 제한 계산으로, 큐잉은 ρ에 따른 비선형 증가와 p99로 제시하고, 버퍼블로트·L4S로 최신 동향을 맺는다.",
 "sum": "성능은 대역폭·처리량·굿풋, 지연(처리·큐잉·전송·전파), 지터, 손실, 가용성으로 측정한다. BDP는 파이프를 채우는 데 필요한 윈도·버퍼 크기를 정하고, 리틀의 법칙과 M/M/1(W=1/(μ−λ))은 이용률이 1에 가까울수록 지연이 폭증함을 보여 준다. 팬아웃 구조에서는 p99 꼬리 지연이 사용자 경험을 지배하며, 버퍼블로트는 AQM·ECN·L4S로 대응한다.",
 "essay": {
  "q": "네트워크 성능 분석에 대하여 가. 지연의 4요소와 대역폭-지연 곱(BDP) 계산(1 Gb/s, RTT 110 ms) 나. 리틀의 법칙과 M/M/1 모형을 이용한 이용률-지연 관계 및 꼬리 지연 다. 버퍼블로트의 원인과 대응 방안",
  "intro": "네트워크 성능은 대역폭만이 아니라 지연·지터·손실과 그 분포(꼬리)로 결정되며, 이를 정량화해야 용량 계획과 SLA 설계가 가능하다.",
  "body": [
   "지연 4요소: 처리·큐잉·전송(L/R)·전파(d/v) 정의와 수치 예, 처리량·굿풋 구분",
   "BDP = 1 Gb/s × 110 ms = 13.75 MB, 64 KiB 윈도의 처리량 한계 4.8 Mb/s와 윈도 스케일링·버퍼 산정",
   "리틀의 법칙 L = λW, M/M/1 W = 1/(μ−λ)와 p99 = ln100/(μ−λ), 팬아웃 꼬리 증폭 1−0.99ᴺ",
   "버퍼블로트: 큰 버퍼 + 손실 기반 TCP → 큐 지연 폭증, AQM(CoDel·PIE)·ECN·L4S·BBR·적정 버퍼"
  ],
  "concl": "성능 설계는 평균이 아니라 꼬리 지연과 이용률 여유를 기준으로 해야 하며, 저지연을 망의 기본 특성으로 만드는 L4S·AQM 도입이 확대될 것이다.",
  "kw": [
   "전파 지연",
   "전송 지연",
   "큐잉 지연",
   "BDP",
   "리틀의 법칙",
   "M/M/1",
   "p99",
   "버퍼블로트",
   "AQM"
  ]
 },
 "rel": [
  "ip-tcp-congestion",
  "ad-qos",
  "dc-topology-switching"
 ]
},
{
 "id": "dc-network-devices",
 "s": "dc",
 "area": "네트워크 기초",
 "title": "네트워크 장비와 계층별 역할",
 "kw": [
  "충돌 도메인",
  "브로드캐스트 도메인",
  "L3 스위치",
  "로드밸런서",
  "DSR",
  "제어 평면·데이터 평면",
  "TCAM",
  "화이트박스"
 ],
 "cues": [
  [
   "리피터·허브·브리지·스위치·라우터의 동작 계층과 판단 기준은?",
   "리피터·허브(L1)는 신호를 재생해 모든 포트로 내보낼 뿐 주소를 보지 않는다. 브리지·L2 스위치(L2)는 MAC 주소를 학습해 프레임을 해당 포트로만 전달하고 모르는 목적지·브로드캐스트는 플러딩한다. 라우터(L3)는 IP 목적지로 최장 접두사 일치 조회를 해 다음 홉을 정하고 TTL 감소·체크섬 갱신을 한다. L3 스위치는 라우팅을 ASIC으로 하는 스위치다."
  ],
  [
   "충돌 도메인과 브로드캐스트 도메인은 어떤 장비가 나누는가?",
   "충돌 도메인은 L2 이상 장비(브리지·스위치·라우터)의 각 포트가 나누고, 허브·리피터는 하나로 합친다. 브로드캐스트 도메인은 라우터(L3)와 VLAN이 나누고 스위치는 합친다. 라우터에 스위치 2대, 한 스위치에 허브(호스트 3대)가 달린 망은 링크별로 세면 충돌 도메인 7개, 브로드캐스트 도메인 2개다(전이중 스위치 포트는 사실상 충돌이 없음)."
  ],
  [
   "L4 스위치와 L7 스위치(로드밸런서)의 차이는?",
   "L4는 IP·포트(5-튜플)로 서버를 고르고 연결 단위로 분산한다(빠름, 내용 모름, TLS 해독 불필요). L7은 프록시로 연결을 종단하고 HTTP 헤더·URL·쿠키로 라우팅하며 TLS 종료·압축·WAF 기능을 할 수 있지만 연결이 두 개가 되어 자원 소모가 크다. 클라우드의 NLB(L4)와 ALB(L7), 쿠버네티스 Service와 Ingress·Gateway API가 이 구분에 해당한다."
  ],
  [
   "로드밸런싱 알고리즘과 DSR은?",
   "알고리즘: 라운드 로빈, 가중 라운드 로빈(성능비), 최소 연결·가중 최소 연결(진행 중 연결 수), 최소 응답 시간, 출발지 IP 해시(세션 고정), 일관 해싱(서버 증감 시 재매핑 최소). DSR(Direct Server Return)은 요청만 LB를 거치고 응답은 서버가 클라이언트로 바로 보내는 방식으로, 응답 트래픽이 큰 서비스에서 LB 병목을 없애지만 서버 루프백에 VIP를 설정해야 하고 L7 기능은 못 쓴다."
  ],
  [
   "라우터의 내부 구조(제어 평면·데이터 평면)는?",
   "제어 평면은 라우팅 프로토콜(OSPF·BGP)을 실행해 RIB를 만들고 최적 경로를 FIB로 내려 보내는 CPU 소프트웨어다. 데이터 평면은 입력 포트에서 FIB 조회(LPM, TCAM 또는 알고리즘 기반) → 스위칭 패브릭(크로스바, VOQ로 HOL 블로킹 회피) → 출력 큐잉·스케줄링을 ASIC으로 회선 속도로 처리한다. 관리 평면은 SSH·SNMP·gNMI 같은 운영 인터페이스다."
  ],
  [
   "TCAM의 동작과 한계, 화이트박스 스위치란?",
   "TCAM은 0·1·X(무관) 3값으로 모든 엔트리를 한 클록에 병렬 비교하고 가장 높은 우선순위 일치를 돌려준다. 접두사 길이 순으로 배치하면 LPM과 ACL을 한 번에 조회하지만 전력·면적·가격이 커서 엔트리 수가 제한된다. 화이트박스 스위치는 상용 스위치 ASIC 하드웨어에 ONIE로 SONiC 같은 NOS를 골라 올리는 분리형 장비로, SAI가 ASIC 차이를 추상화한다."
  ]
 ],
 "notes": "## 1. 장비별 동작 계층\n| 장비 | 계층 | 판단 기준 | 충돌 도메인 | 브로드캐스트 도메인 |\n|---|---|---|---|---|\n| 리피터·허브 | L1 | 없음(신호 재생·전 포트 전파) | 합침 | 합침 |\n| 브리지·L2 스위치 | L2 | MAC 주소 테이블(학습·플러딩·필터링) | 포트별 분리 | 합침(VLAN으로 분리) |\n| 라우터 | L3 | IP 목적지 LPM, TTL·체크섬 처리 | 분리 | 인터페이스별 분리 |\n| L3 스위치 | L2+L3 | 하드웨어 라우팅(SVI), 주로 LAN 내부 | 분리 | VLAN별 분리 |\n| L4 스위치·LB | L4 | 5-튜플, 연결 상태 | — | — |\n| L7 스위치·프록시 | L7 | URL·헤더·쿠키, TLS 종료 | — | — |\n| 게이트웨이 | L4~L7 | 프로토콜 변환(예: SIP-PSTN, IoT 게이트웨이) | — | — |\n- 방화벽은 위치(경계·내부·호스트)와 검사 깊이(패킷 필터·상태 기반·L7 차세대)로 구분하고, 프록시는 클라이언트 쪽(포워드)과 서버 쪽(리버스)으로 나뉜다. 운영 상세는 정보보안 사이트 참고.\n\n## 2. 충돌·브로드캐스트 도메인 계산\n~~~python\n# 충돌 도메인·브로드캐스트 도메인 세기: 링크를 원소로 하는 유니온-파인드\nTYPE = {'R1': 'router', 'SW1': 'switch', 'SW2': 'switch', 'HUB1': 'hub'}\nlinks = [('R1', 'SW1'), ('R1', 'SW2'),\n         ('SW1', 'h1'), ('SW1', 'h2'), ('SW1', 'HUB1'),\n         ('HUB1', 'h3'), ('HUB1', 'h4'), ('HUB1', 'h5'),\n         ('SW2', 'h6'), ('SW2', 'h7')]\n\ndef count(joining):\n    # joining 종류 장비에 붙은 링크들은 같은 도메인(그 장비가 그대로 퍼뜨리므로)\n    parent = list(range(len(links)))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]; x = parent[x]\n        return x\n    for dev, t in TYPE.items():\n        if t in joining:\n            idx = [i for i, l in enumerate(links) if dev in l]\n            for i in idx[1:]:\n                parent[find(i)] = find(idx[0])\n    return len({find(i) for i in range(len(links))})\n\nprint('충돌 도메인:', count({'hub'}))                    # → 충돌 도메인: 7\nprint('브로드캐스트 도메인:', count({'hub', 'switch'}))  # → 브로드캐스트 도메인: 2\n~~~\n- 허브만 충돌을 전파하므로 허브 쪽 링크 4개가 하나, 나머지 6개 링크가 각자 하나 → 7. 라우터가 SW1 쪽과 SW2 쪽을 끊으므로 브로드캐스트 도메인 2.\n\n## 3. L4~L7 로드밸런서\n- 구성: VIP(가상 IP) → 서버 풀, 헬스 체크(L3 ping, L4 TCP 연결, L7 HTTP 200 응답 확인, 간격·임계 횟수), 세션 지속성(출발지 해시·쿠키).\n- 전달 모드: 프록시(SNAT, 연결 2개), NAT 모드(목적지만 변환, 응답이 LB 경유 필요), DSR(L2 MAC 변경 또는 IP-in-IP 터널, 응답은 직접).\n\n~~~python\nimport random, heapq\nrandom.seed(5)\n# 서버 3대(처리 능력 3:1:1), 요청 지속 시간이 들쭉날쭉할 때 알고리즘 비교\nCAP = {'A': 3, 'B': 1, 'C': 1}\n\ndef smooth_wrr():\n    # nginx 방식 Smooth Weighted Round Robin: 가중치대로 고르되 한 서버에 몰리지 않게 섞음\n    cur = {s: 0 for s in CAP}\n    while True:\n        for s in CAP:\n            cur[s] += CAP[s]\n        best = max(cur, key=cur.get)\n        cur[best] -= sum(CAP.values())\n        yield best\n\ng = smooth_wrr()\nprint('SWRR 순서:', ''.join(next(g) for _ in range(10)))   # → SWRR 순서: ABACAABACA\n\ndef simulate(policy, n=3000):\n    active = {s: [] for s in CAP}          # 서버별 진행 중 요청의 종료 시각(heap)\n    t, rr, peak = 0.0, smooth_wrr(), {s: 0 for s in CAP}\n    for _ in range(n):\n        t += random.expovariate(40)        # 초당 40건 도착\n        for s in CAP:\n            while active[s] and active[s][0] <= t:\n                heapq.heappop(active[s])\n        if policy == 'wrr':\n            s = next(rr)\n        else:                              # 가중 최소 연결: 진행 중 연결 ÷ 가중치 최소\n            s = min(CAP, key=lambda x: len(active[x]) / CAP[x])\n        dur = random.choice([0.05, 0.05, 0.05, 2.0]) / CAP[s]   # 가끔 무거운 요청\n        heapq.heappush(active[s], t + dur)\n        peak[s] = max(peak[s], len(active[s]))\n    return peak\n\nfor pol in ('wrr', 'wlc'):\n    print(pol, simulate(pol))\n# → wrr {'A': 12, 'B': 10, 'C': 9}\n# → wlc {'A': 13, 'B': 5, 'C': 4}\n~~~\n- 요청 비용이 균일하지 않으면 WRR은 느린 서버(B·C)에 연결이 쌓인다. 최소 연결은 현재 상태를 반영해 작은 서버의 피크 동시 연결을 절반 이하로 줄인다.\n\n## 4. 라우터 내부 구조와 TCAM\n~~~text\n [제어 평면] OSPF/BGP 프로세스 → RIB → 최적 경로 선택 → FIB 다운로드\n ─────────────────────────────────────────────────────────────────\n [데이터 평면] 입력 포트(파싱·FIB/ACL 조회: TCAM·SRAM) → 스위칭 패브릭(크로스바, VOQ)\n              → 출력 포트(큐잉·스케줄링·셰이핑·재작성)            ※ ASIC, 회선 속도\n~~~\n~~~python\nimport ipaddress\n# 라우터 FIB 조회: 최장 접두사 일치(LPM)와 TCAM(값/마스크, 우선순위) 동작 비교\nfib = {'0.0.0.0/0': 'ISP', '10.0.0.0/8': 'core', '10.1.0.0/16': 'dc1',\n       '10.1.2.0/24': 'rack12', '10.1.2.128/25': 'k8s-pods'}\nnets = [(ipaddress.ip_network(p), nh) for p, nh in fib.items()]\n\ndef lpm(addr):\n    a = ipaddress.ip_address(addr)\n    return max(((n, nh) for n, nh in nets if a in n), key=lambda x: x[0].prefixlen)[1]\n\n# TCAM: 엔트리를 접두사 길이 내림차순으로 배치 → 병렬 비교 후 '첫 일치(최고 우선순위)' 선택\ntcam = sorted(((int(n.network_address), int(n.netmask), nh) for n, nh in nets),\n              key=lambda e: -bin(e[1]).count('1'))\ndef tcam_lookup(addr):\n    a = int(ipaddress.ip_address(addr))\n    hits = [nh for val, mask, nh in tcam if a & mask == val]   # 하드웨어는 모든 행을 한 클록에 동시 비교\n    return hits[0]\n\nfor ip in ('10.1.2.200', '10.1.2.5', '10.1.9.9', '10.200.0.1', '8.8.8.8'):\n    assert lpm(ip) == tcam_lookup(ip)\n    print(ip, '→', lpm(ip))\n# → 10.1.2.200 → k8s-pods\n# → 10.1.2.5 → rack12\n# → 10.1.9.9 → dc1\n# → 10.200.0.1 → core\n# → 8.8.8.8 → ISP\n~~~\n- TCAM은 빠르지만 전력·면적이 커서 대규모 FIB(인터넷 풀 라우트)는 알고리즘 LPM(트라이 압축·해시)과 외부 메모리를 섞는다. 스위칭 패브릭은 입력 큐잉의 HOL 블로킹을 VOQ(출력별 가상 큐)와 스케줄러로 피한다.\n\n## 5. 실무 연결·최신 동향\n- 화이트박스·분리형 네트워킹: 상용 ASIC 하드웨어 + ONIE 설치 환경 + NOS(SONiC 등). SONiC은 2022년 4월 리눅스 재단 프로젝트로 이관됐고, SAI가 ASIC별 차이를 추상화한다. P4로 데이터 평면 자체를 프로그래밍하는 장비도 있다.\n- 쿠버네티스: kube-proxy(iptables/IPVS)는 노드마다 L4 LB를 분산 구현하고, eBPF 기반 CNI(Cilium 등)는 소켓·XDP 단계에서 DSR·Maglev 해싱을 쓴다. 베어메탈에서는 MetalLB가 ARP/BGP로 VIP를 광고한다.\n- 데이터센터 스위치는 L2 대형 브로드캐스트 도메인 대신 L3 Clos 패브릭 + VXLAN-EVPN 오버레이로 브로드캐스트 도메인을 테넌트별로 나눈다.\n\n> 기술사 포인트: 장비 비교는 계층·판단 기준·도메인 분리 표로, 도메인 수 계산 문제는 그림과 근거로 답하고, 라우터 구조는 제어/데이터 평면 분리와 TCAM 트레이드오프, 화이트박스·SDN 흐름으로 견해를 맺는다.",
 "sum": "허브(L1)는 충돌 도메인을 합치고, 스위치(L2)는 충돌 도메인을 포트별로 나누되 브로드캐스트 도메인은 합치며, 라우터(L3)와 VLAN이 브로드캐스트 도메인을 나눈다. L4·L7 로드밸런서는 헬스 체크와 RR·최소 연결·해시 알고리즘으로 서버를 고르고, DSR로 응답 경로를 우회할 수 있다. 라우터는 제어 평면(RIB)과 ASIC 데이터 평면(FIB·TCAM·스위칭 패브릭)으로 나뉘며, 화이트박스·SONiC이 하드웨어와 NOS를 분리하고 있다.",
 "essay": {
  "q": "네트워크 장비에 대하여 가. 계층별 장비(허브·스위치·라우터·L4/L7 스위치)의 동작과 충돌·브로드캐스트 도메인 분리 나. 로드밸런서의 알고리즘, 헬스 체크, DSR 구성 다. 라우터의 제어 평면·데이터 평면 구조와 TCAM, 화이트박스 스위치 동향",
  "intro": "네트워크 장비는 어떤 계층의 정보를 보고 판단하느냐에 따라 기능·성능·도메인 분리 방식이 달라지며, 이를 이해해야 망 설계와 장애 분석이 가능하다.",
  "body": [
   "계층별 장비 비교표와 충돌 도메인(허브 합침, 스위치·라우터 포트별 분리)·브로드캐스트 도메인(라우터·VLAN 분리) 계산 예",
   "L4 vs L7 로드밸런서, RR·가중 RR·최소 연결·해시·일관 해싱, L3/L4/L7 헬스 체크, 프록시·NAT·DSR 모드",
   "라우터 구조: 제어 평면(RIB)·데이터 평면(FIB·스위칭 패브릭·VOQ)·관리 평면, TCAM 3값 병렬 비교와 전력·용량 한계",
   "화이트박스(ONIE·SONiC·SAI), P4 프로그래머블 데이터 평면, eBPF 기반 쿠버네티스 LB"
  ],
  "concl": "장비의 가치는 하드웨어에서 소프트웨어·자동화로 이동하고 있으며, 제어/데이터 평면 분리와 개방형 NOS를 전제로 장비를 선택·운영하는 역량이 중요하다.",
  "kw": [
   "충돌 도메인",
   "브로드캐스트 도메인",
   "L4 스위치",
   "로드밸런서",
   "DSR",
   "헬스 체크",
   "제어 평면",
   "TCAM",
   "화이트박스"
  ]
 },
 "rel": [
  "dc-switching-vlan",
  "ip-routing-basics",
  "ad-sdn-nfv"
 ]
}
);
