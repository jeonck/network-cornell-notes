/* 네트워크 코넬 노트 데이터 (ip5) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ip-tcp-connection",
 "s": "ip",
 "area": "전송 계층",
 "title": "TCP 연결 관리와 헤더",
 "kw": [
  "3-way 핸드셰이크",
  "4-way 핸드셰이크",
  "ISN",
  "TIME_WAIT(2MSL)",
  "반이중 종료(half-close)",
  "SYN 쿠키",
  "RST",
  "TCP Fast Open"
 ],
 "cues": [
  [
   "TCP 헤더의 주요 필드와 최소·최대 길이는?",
   "출발지·목적지 포트(각 16비트), 순서 번호(32), 확인 번호(32), 데이터 오프셋(4, 32비트 워드 단위), 플래그(CWR·ECE·URG·ACK·PSH·RST·SYN·FIN), 수신 윈도(16), 체크섬(16, 의사 헤더 포함), 긴급 포인터(16), 옵션. 기본 20바이트, 오프셋 최대 15이므로 최대 60바이트(옵션 40바이트). 대표 옵션은 MSS·윈도 스케일·SACK 허용/SACK 블록·타임스탬프."
  ],
  [
   "3-way 핸드셰이크 절차와 왜 2-way로는 부족한가?",
   "① 클라이언트 SYN(seq=x) → SYN_SENT ② 서버 SYN+ACK(seq=y, ack=x+1) → SYN_RECEIVED ③ 클라이언트 ACK(ack=y+1) → 양쪽 ESTABLISHED. 양방향 각각의 ISN을 상대가 확인해야 하므로 SYN 2개와 ACK 2개가 필요하고 가운데 둘을 합쳐 3개가 된다. 2-way면 지연된 옛 SYN 중복으로 서버가 반쪽짜리 연결을 열고 클라이언트의 ISN 동기화를 확인할 수 없다."
  ],
  [
   "4-way 핸드셰이크 절차와 각 단계의 상태 천이는?",
   "능동 종료측 FIN → FIN_WAIT_1, 수동측 ACK → 수동측 CLOSE_WAIT·능동측 FIN_WAIT_2, 수동측 애플리케이션이 close하면 FIN → LAST_ACK, 능동측 ACK → TIME_WAIT(2MSL 후 CLOSED), 수동측은 ACK 수신 시 CLOSED. TCP가 전이중이라 방향마다 독립적으로 닫기 때문에 4단계이며, 그 사이 수동측은 데이터를 더 보낼 수 있다(반이중 종료). 양쪽이 동시에 FIN을 보내면 FIN_WAIT_1 → CLOSING → TIME_WAIT(동시 종료)."
  ],
  [
   "TIME_WAIT를 2MSL 동안 유지하는 두 가지 이유와 운영상 문제는?",
   "① 마지막 ACK가 유실되면 상대가 FIN을 재전송하므로 다시 ACK하기 위해 ② 같은 4-튜플의 새 연결(incarnation)에 옛 연결의 지연 세그먼트가 섞이지 않도록 네트워크에서 소멸할 시간을 주기 위해. 리눅스는 60초 고정. 짧은 연결을 많이 여는 클라이언트·프록시·NAT에서 임시 포트(기본 32768~60999, 28,232개)가 고갈되어 목적지당 약 470 연결/초가 한계가 된다. 대책: 연결 재사용(keep-alive·풀링), tcp_tw_reuse, 출발지 IP·포트 범위 확장, 서버가 먼저 닫지 않도록 설계."
  ],
  [
   "SYN 플러드 공격과 SYN 쿠키의 원리·한계는?",
   "SYN만 대량 보내 반개방(SYN_RECV) 연결로 백로그를 채워 정상 연결을 막는 공격. SYN 쿠키는 상태를 저장하지 않고 서버 ISN 자체에 시간 카운터·MSS 인덱스·4-튜플과 비밀키의 해시를 인코딩해 보내고, 돌아온 ACK의 (ack−1)을 검증해 그때 연결을 만든다. 한계: MSS를 몇 단계로만 표현, 윈도 스케일·SACK 등 옵션은 타임스탬프에 따로 실어야 하며(없으면 유실), 해시 계산 CPU 부담. 리눅스는 백로그가 넘칠 때만 사용(tcp_syncookies=1)."
  ],
  [
   "RST는 언제 보내며 FIN 종료와 무엇이 다른가?",
   "닫힌 포트로의 SYN, 존재하지 않는 연결에 대한 세그먼트, 애플리케이션의 중단(abort, SO_LINGER 0 close), 수신 버퍼에 읽지 않은 데이터가 남은 채 close한 경우 등에 보낸다. FIN은 송신 데이터가 모두 전달된 뒤의 정상 종료(우아한 종료)이고 TIME_WAIT를 거치지만, RST는 즉시 연결을 폐기하고 버퍼의 미전송 데이터를 버리며 ACK를 기대하지 않는다. 위조 RST 공격을 막기 위해 RFC 5961은 순서 번호가 정확히 일치할 때만 수락하고 윈도 안이면 challenge ACK를 보내게 했다."
  ]
 ],
 "notes": "## 1. 정의와 헤더 구조\n- TCP(Transmission Control Protocol, RFC 9293, 2022년 RFC 793 대체)는 **연결형·신뢰성·바이트 스트림·전이중** 전송 프로토콜. 연결은 4-튜플(출발지 IP·포트, 목적지 IP·포트)로 식별되고, 양 끝의 상태(순서 번호·윈도·타이머)로만 존재한다(망 안에는 상태가 없음 — 종단 간 원칙).\n\n| 필드 | 비트 | 설명 |\n|---|---|---|\n| Source/Destination Port | 16+16 | 프로세스 다중화(소켓) |\n| Sequence Number | 32 | 이 세그먼트 첫 바이트의 순서 번호(SYN·FIN도 1 소비) |\n| Acknowledgment Number | 32 | 다음에 받기를 기대하는 바이트(누적 ACK) |\n| Data Offset | 4 | 헤더 길이(×4바이트, 20~60) |\n| Flags | 8 | CWR·ECE(ECN), URG·ACK·PSH·RST·SYN·FIN |\n| Window | 16 | 수신 윈도(rwnd), 윈도 스케일 옵션으로 ×2ⁿ |\n| Checksum | 16 | 의사 헤더(IP 주소·프로토콜·길이) 포함 1의 보수 합 |\n| Options | 0~320 | MSS(2), WS(3), SACK-Permitted(4), SACK(5), Timestamps(8), TFO(34) |\n\n~~~python\n# 리눅스 SYN과 같은 옵션 배열(MSS·SACK-P·TS·NOP·WS, 20B)로 TCP 헤더를 만들고 체크섬 검증\nimport struct\n\ndef csum(b):\n    if len(b) % 2:\n        b += b'\\0'\n    s = sum(struct.unpack(f'!{len(b)//2}H', b))\n    while s >> 16:\n        s = (s & 0xFFFF) + (s >> 16)\n    return ~s & 0xFFFF\n\nsrc, dst = bytes([10, 0, 0, 1]), bytes([10, 0, 0, 2])\nopts = (struct.pack('!BBH', 2, 4, 1460)              # MSS 1460\n        + struct.pack('!BB', 4, 2)                   # SACK-Permitted\n        + struct.pack('!BBII', 8, 10, 123456, 0)     # Timestamps\n        + b'\\x01' + struct.pack('!BBB', 3, 3, 7))    # NOP, Window Scale 7\ndoff = (20 + len(opts)) // 4\nSYN = 0x02\nhdr = struct.pack('!HHIIBBHHH', 51000, 443, 0x1A2B3C4D, 0, doff << 4, SYN, 64240, 0, 0) + opts\npseudo = src + dst + struct.pack('!BBH', 0, 6, len(hdr))\nc = csum(pseudo + hdr)\nseg = hdr[:16] + struct.pack('!H', c) + hdr[18:]\nassert csum(pseudo + seg) == 0          # 수신측 검증: 합이 0이면 정상\nprint(len(seg), doff, hex(c))           # → 40 10 0x375f\n\nnames = 'FIN SYN RST PSH ACK URG ECE CWR'.split()\nprint([n for i, n in enumerate(names) if seg[13] >> i & 1])   # → ['SYN']\n~~~\n\n## 2. 연결 수립·종료와 상태 천이(11상태)\n- 상태: CLOSED, LISTEN, SYN_SENT, SYN_RECEIVED, ESTABLISHED, FIN_WAIT_1, FIN_WAIT_2, CLOSE_WAIT, CLOSING, LAST_ACK, TIME_WAIT.\n- **ISN 선택**(RFC 6528): ISN = M + F(4-튜플, 비밀키). M(약 4μs 타이머)은 옛 연결 세그먼트와의 겹침을, 해시 F는 예측(블라인드 스푸핑)을 막는다.\n\n~~~python\n# 상태 기계로 3-way, 4-way, 동시 종료를 추적\nT = {('CLOSED', 'connect'): ('SYN_SENT', 'SYN'), ('LISTEN', 'rcv SYN'): ('SYN_RCVD', 'SYN+ACK'),\n     ('SYN_SENT', 'rcv SYN+ACK'): ('ESTABLISHED', 'ACK'), ('SYN_RCVD', 'rcv ACK'): ('ESTABLISHED', '-'),\n     ('ESTABLISHED', 'close'): ('FIN_WAIT_1', 'FIN'), ('ESTABLISHED', 'rcv FIN'): ('CLOSE_WAIT', 'ACK'),\n     ('FIN_WAIT_1', 'rcv ACK'): ('FIN_WAIT_2', '-'), ('FIN_WAIT_1', 'rcv FIN'): ('CLOSING', 'ACK'),\n     ('FIN_WAIT_2', 'rcv FIN'): ('TIME_WAIT', 'ACK'), ('CLOSING', 'rcv ACK'): ('TIME_WAIT', '-'),\n     ('CLOSE_WAIT', 'close'): ('LAST_ACK', 'FIN'), ('LAST_ACK', 'rcv ACK'): ('CLOSED', '-')}\n\ndef run(start, events):\n    s, path = start, [start]\n    for e in events:\n        s, out = T[(s, e)]\n        path.append(f'{s}({out})')\n    return ' → '.join(path)\n\nprint(run('CLOSED', ['connect', 'rcv SYN+ACK', 'close', 'rcv ACK', 'rcv FIN']))\nprint(run('LISTEN', ['rcv SYN', 'rcv ACK', 'rcv FIN', 'close', 'rcv ACK']))\nprint(run('ESTABLISHED', ['close', 'rcv FIN', 'rcv ACK']))   # 동시 종료\n# → CLOSED → SYN_SENT(SYN) → ESTABLISHED(ACK) → FIN_WAIT_1(FIN) → FIN_WAIT_2(-) → TIME_WAIT(ACK)\n# → LISTEN → SYN_RCVD(SYN+ACK) → ESTABLISHED(-) → CLOSE_WAIT(ACK) → LAST_ACK(FIN) → CLOSED(-)\n# → ESTABLISHED → FIN_WAIT_1(FIN) → CLOSING(ACK) → TIME_WAIT(-)\n~~~\n\n- **반이중 종료**: shutdown(SHUT_WR)은 FIN만 보내고 수신은 계속한다. 아래는 루프백 소켓으로 상태를 관찰한 것(리눅스 TCP_INFO 첫 바이트, /proc/net/tcp의 st 열). 리눅스는 TIME_WAIT 진입 시 원래 소켓을 CLOSE로 만들고 경량 timewait 소켓이 4-튜플을 지킨다.\n\n~~~python\nimport socket, struct, time\nST = {1: 'ESTABLISHED', 4: 'FIN_WAIT1', 5: 'FIN_WAIT2', 6: 'TIME_WAIT', 7: 'CLOSE',\n      8: 'CLOSE_WAIT', 9: 'LAST_ACK', 10: 'LISTEN', 11: 'CLOSING'}\nst = lambda s: ST[s.getsockopt(socket.IPPROTO_TCP, socket.TCP_INFO, 8)[0]]\n\ndef proc(port):   # /proc/net/tcp 에서 서버 포트로 향하는 소켓 상태\n    rows = [l.split() for l in open('/proc/net/tcp').readlines()[1:]]\n    return [ST[int(r[3], 16)] for r in rows if int(r[2].split(':')[1], 16) == port]\n\nsrv = socket.socket(); srv.bind(('127.0.0.1', 0)); srv.listen()\nport = srv.getsockname()[1]\ncli = socket.create_connection(('127.0.0.1', port), timeout=2)\nconn, _ = srv.accept(); conn.settimeout(2)\nprint(st(srv), st(cli), st(conn))      # → LISTEN ESTABLISHED ESTABLISHED\ncli.shutdown(socket.SHUT_WR); time.sleep(0.1)       # 클라이언트가 먼저 FIN\nprint(st(cli), st(conn), conn.recv(10))             # → FIN_WAIT2 CLOSE_WAIT b''\nconn.sendall(b'bye')                                # 반이중: 서버는 아직 보낼 수 있음\nprint(cli.recv(10))                                 # → b'bye'\nconn.close(); time.sleep(0.1)                       # 서버 FIN → 클라이언트 TIME_WAIT\nprint(st(cli), proc(port))                          # → CLOSE ['TIME_WAIT']\n\n# SO_LINGER(on, 0)으로 close하면 FIN 대신 RST(중단)\nc2 = socket.create_connection(('127.0.0.1', port), timeout=2)\ns2, _ = srv.accept(); s2.settimeout(2)\nc2.setsockopt(socket.SOL_SOCKET, socket.SO_LINGER, struct.pack('ii', 1, 0))\nc2.close(); time.sleep(0.1)\ntry:\n    s2.recv(10)\nexcept ConnectionResetError as e:\n    print('RST 수신:', e.errno)                     # → RST 수신: 104\n~~~\n\n## 3. TIME_WAIT, SYN 플러드, TFO\n| 항목 | 내용 | 운영 포인트 |\n|---|---|---|\n| TIME_WAIT | 능동 종료측이 2MSL 대기(리눅스 60초 고정) | 짧은 연결 다발 시 임시 포트 고갈, tcp_tw_reuse(타임스탬프 기반, 출발 연결만) |\n| FIN_WAIT_2 | 상대 FIN 대기, 고아 소켓은 tcp_fin_timeout(기본 60초) | CLOSE_WAIT 누적은 애플리케이션이 close를 안 하는 버그 |\n| SYN 플러드 | SYN_RECV 백로그 고갈 | SYN 쿠키, tcp_max_syn_backlog, 앞단 L4 LB·스크러빙 |\n| TFO(RFC 7413) | 쿠키를 받은 뒤 재연결 시 SYN에 데이터 실어 1 RTT 절감 | 재전송 시 중복 실행 가능 → 멱등 요청만, 미들박스 차단 문제로 보급 제한 |\n\n~~~python\n# SYN 쿠키(교과서형: 상위 5비트 시간, 3비트 MSS 인덱스, 하위 24비트 해시)와 포트 고갈 계산\nimport hmac, hashlib\nKEY = b'server-secret'\nMSS_TAB = [536, 1024, 1220, 1300, 1360, 1440, 1452, 1460]   # 예시 표\n\ndef h24(tup, t):\n    d = hmac.new(KEY, f'{tup}|{t}'.encode(), hashlib.sha256).digest()\n    return int.from_bytes(d[:3], 'big')\n\ndef make_cookie(tup, t, mss):\n    idx = max(i for i, m in enumerate(MSS_TAB) if m <= mss)\n    return ((t % 32) << 27) | (idx << 24) | h24(tup, t)\n\ndef check(tup, now, ack):\n    c = (ack - 1) & 0xFFFFFFFF\n    for t in (now, now - 1):                 # 최근 2개 시간 칸만 허용\n        if c >> 27 == t % 32 and c & 0xFFFFFF == h24(tup, t):\n            return MSS_TAB[(c >> 24) & 7]\n    return None\n\ntup = ('198.51.100.7', 40000, '203.0.113.1', 443)\nisn = make_cookie(tup, t=1000, mss=1400)\nprint(check(tup, 1000, isn + 1), check(tup, 1001, isn + 1), check(tup, 1003, isn + 1))  # → 1360 1360 None\n\nports = 60999 - 32768 + 1\n# 같은 목적지(IP·포트)로 초당 열 수 있는 신규 연결 한계 ≈ 포트 수 ÷ TIME_WAIT 60초\nprint(ports, round(ports / 60))      # → 28232 471\n~~~\n\n## 4. 실무 연결·최신 동향\n- 쿠버네티스: Pod→Service 연결은 conntrack·SNAT를 거치므로 TIME_WAIT·포트 고갈이 노드·NAT 게이트웨이에서 드러난다. keep-alive·커넥션 풀·gRPC 장기 연결로 연결 수를 줄이는 것이 근본 대책. tcp_tw_recycle은 NAT 뒤 클라이언트를 끊는 문제로 리눅스 4.12에서 제거됐다.\n- 위조 RST 방어(RFC 5961)·TCP-AO(RFC 5925)는 정보보안 사이트 참고.\n\n> 기술사 포인트: 4-way는 \"전이중이므로 방향별 종료\"가 핵심 문장. 상태 천이도를 그리고 TIME_WAIT 두 이유(마지막 ACK 재전송, 옛 세그먼트 소멸) + 포트 고갈 계산(28,232 ÷ 60 ≈ 470/s) + 대책까지 쓰면 25점형이 완성된다.",
 "sum": "TCP는 4-튜플로 식별되는 전이중 연결을 3-way 핸드셰이크(양방향 ISN 동기화)로 열고, 방향별로 FIN·ACK를 주고받는 4-way 핸드셰이크로 닫는다. 능동 종료측은 마지막 ACK 재전송과 옛 세그먼트 소멸을 위해 TIME_WAIT(2MSL)를 지키며, 이것이 짧은 연결 다발 환경의 포트 고갈 원인이 된다. SYN 플러드에는 상태 없이 ISN에 정보를 담는 SYN 쿠키로, 재연결 지연에는 TFO로 대응한다.",
 "essay": {
  "q": "TCP 연결 관리에 대하여 가. 3-way 핸드셰이크와 4-way 핸드셰이크 절차를 상태 천이와 함께 설명 나. TIME_WAIT 상태의 목적과 대규모 서비스에서의 문제·대책 다. SYN 플러드 공격과 SYN 쿠키의 원리 및 한계",
  "intro": "TCP는 종단의 상태만으로 신뢰성 있는 전이중 연결을 만들므로, 연결 수립·종료 절차와 상태 관리가 성능·보안 문제의 출발점이다.",
  "body": [
   "3-way: SYN(x)→SYN+ACK(y, x+1)→ACK(y+1), 양방향 ISN 확인 필요성, ISN 무작위화(RFC 6528) / 4-way: FIN→ACK→FIN→ACK, FIN_WAIT_1·2, CLOSE_WAIT, LAST_ACK, 동시 종료 CLOSING, 반이중 종료",
   "TIME_WAIT 2MSL: 마지막 ACK 유실 대비, 지연 세그먼트 소멸 / 리눅스 60초, 임시 포트 28,232개 ÷ 60초 ≈ 470 연결/초 한계 / 연결 재사용·tcp_tw_reuse·포트 범위 확장·서버 측 close 설계",
   "SYN 플러드: SYN_RECV 백로그 고갈 / SYN 쿠키: ISN = 시간 카운터+MSS 인덱스+해시, ACK−1 검증 후 연결 생성 / 한계: MSS 양자화, 옵션 손실(타임스탬프에 인코딩), CPU 부담",
   "RST와 비정상 종료, 위조 RST 방어(RFC 5961), TFO로 재연결 1 RTT 절감과 멱등성 조건"
  ],
  "concl": "연결 수 자체를 줄이는 설계(keep-alive·풀링·HTTP/2·QUIC)가 TIME_WAIT·SYN 처리 비용을 함께 줄이는 가장 효과적인 방법이라고 본다.",
  "kw": [
   "3-way 핸드셰이크",
   "4-way 핸드셰이크",
   "ISN",
   "CLOSE_WAIT",
   "TIME_WAIT",
   "2MSL",
   "포트 고갈",
   "SYN 쿠키",
   "반이중 종료"
  ]
 },
 "rel": [
  "ip-tcp-flow",
  "ip-socket",
  "ad-network-attack"
 ]
},
{
 "id": "ip-tcp-flow",
 "s": "ip",
 "area": "전송 계층",
 "title": "TCP 흐름 제어와 오류 제어",
 "kw": [
  "슬라이딩 윈도",
  "rwnd",
  "윈도 스케일",
  "제로 윈도·윈도 탐색",
  "실리 윈도 증후군",
  "빠른 재전송",
  "SACK",
  "RTO(SRTT·RTTVAR)"
 ],
 "cues": [
  [
   "TCP 슬라이딩 윈도에서 송신 가능한 양은 어떻게 정해지는가?",
   "송신 가능량 = min(rwnd, cwnd) − (SND.NXT − SND.UNA), 즉 실효 윈도에서 아직 ACK되지 않은 비행 중(in-flight) 바이트를 뺀 값. rwnd는 수신 버퍼 여유(흐름 제어, 수신자 보호), cwnd는 망 혼잡 추정(혼잡 제어, 망 보호)이다. ACK가 오면 왼쪽 끝(SND.UNA)이 오른쪽으로 미끄러지고 새 rwnd가 오른쪽 끝을 정한다."
  ],
  [
   "윈도 스케일 옵션이 필요한 이유와 계산은?",
   "16비트 윈도는 최대 65,535바이트라 처리량 ≤ 윈도/RTT 상한이 생긴다(RTT 100ms면 약 5.2Mbps). RFC 7323의 WS 옵션은 SYN에서 시프트 값(최대 14)을 교환해 윈도를 ×2ⁿ으로 해석, 최대 약 1GiB. 10Gbps×100ms의 BDP 125MB를 채우려면 시프트 11(65,535×2048 ≈ 134MB)이 필요하다. SYN에서만 협상되므로 중간 장비가 옵션을 지우면 성능이 급락한다."
  ],
  [
   "제로 윈도와 윈도 탐색(persist timer)은 왜 필요한가?",
   "수신 버퍼가 차서 rwnd=0을 광고하면 송신자는 멈춘다. 이후 수신자가 보낸 윈도 갱신 ACK가 유실되면 양쪽이 서로 기다리는 교착이 생긴다(ACK는 재전송되지 않음). 그래서 송신자는 persist 타이머로 주기적으로 1바이트(또는 빈) 윈도 탐색 세그먼트를 보내 새 rwnd를 끌어내고, 응답이 없으면 지수 백오프한다."
  ],
  [
   "실리 윈도 증후군(SWS)과 Nagle·Clark 해법은?",
   "아주 작은 세그먼트가 반복 전송되어 헤더 오버헤드가 커지는 현상. 송신측 원인(애플리케이션이 1바이트씩 씀)은 Nagle 알고리즘(RFC 896): 미확인 데이터가 있으면 MSS가 찰 때까지 모았다 보냄. 수신측 원인(조금 읽고 작은 윈도 광고)은 Clark 해법: 여유가 min(MSS, 버퍼/2) 이상이 될 때까지 0을 광고. 지연 ACK도 수신측 대책이다."
  ],
  [
   "빠른 재전송과 SACK는 각각 무엇을 해결하는가?",
   "빠른 재전송: 중복 ACK 3개를 받으면 RTO 만료를 기다리지 않고 손실 세그먼트를 즉시 재전송(순서 뒤바뀜과 구분하려 3개 기준). 누적 ACK만으로는 \"다음 빈 곳 하나\"만 알 수 있어 한 윈도에 여러 손실이 있으면 RTT마다 하나씩 복구된다. SACK(RFC 2018)는 수신한 불연속 블록(최대 3~4개)을 알려 송신자가 빠진 부분만 한 RTT 안에 모두 재전송하게 한다."
  ],
  [
   "RTO는 어떻게 계산하며 Karn 알고리즘의 역할은?",
   "RFC 6298: 첫 표본 R에서 SRTT=R, RTTVAR=R/2. 이후 RTTVAR ← ¾·RTTVAR + ¼·|SRTT−R|, SRTT ← ⅞·SRTT + ⅛·R, RTO = SRTT + max(G, 4·RTTVAR), 최소 1초(리눅스는 200ms), 최대 60초 이상. Karn: 재전송된 세그먼트의 ACK는 원본·재전송 중 무엇에 대한 것인지 모호하므로 RTT 표본에서 제외하고, 타임아웃마다 RTO를 2배로 백오프한다. 타임스탬프 옵션이나 QUIC의 단조 증가 패킷 번호는 이 모호성을 없앤다."
  ]
 ],
 "notes": "## 1. 흐름 제어 vs 오류 제어 vs 혼잡 제어\n| 구분 | 목적 | 핵심 변수·메커니즘 |\n|---|---|---|\n| 흐름 제어 | 빠른 송신자가 느린 수신자 버퍼를 넘치게 하지 않음 | rwnd, 윈도 스케일, 제로 윈도·persist |\n| 오류 제어 | 손실·손상·중복·순서 뒤바뀜 복구 | 체크섬, 순서 번호, 누적 ACK, RTO, 빠른 재전송, SACK, RACK |\n| 혼잡 제어 | 망(공유 자원) 과부하 방지 | cwnd, ssthresh(혼잡 제어 주제) |\n\n- 송신 가능량 = min(rwnd, cwnd) − 비행 중 바이트. 처리량 상한 ≈ min(rwnd, cwnd) / RTT.\n- TCP의 오류 제어는 선택적 반복(SR)과 GBN의 혼합: 누적 ACK(GBN 성격) + 순서가 어긋난 세그먼트 버퍼링·SACK(SR 성격).\n\n~~~text\n송신 버퍼(바이트 순서 번호)\n ACK됨     | 보냈고 미확인 | 보낼 수 있음 | 윈도 밖\n-----------+---------------+--------------+--------\n         SND.UNA        SND.NXT     SND.UNA+min(rwnd,cwnd)\n~~~\n\n## 2. 수신측 동작: 지연 ACK, 실리 윈도, 제로 윈도\n- **지연 ACK**(RFC 1122): 0.5초 미만 대기, 최대 세그먼트 2개마다는 반드시 ACK. 리눅스는 최소 40ms에서 RTT에 맞춰 조정하고 연결 초기 등에는 quickack 모드로 즉시 ACK.\n- **Nagle + 지연 ACK 상호작용**: 요청을 \"헤더 쓰기 → 본문 쓰기\"처럼 두 번 나눠 쓰면, 둘째 조각은 첫 조각의 ACK를 기다리고(Nagle) 수신측은 ACK를 미룬다(지연 ACK) → 요청마다 지연 ACK 타이머만큼(예: 40~200ms) 멈춘다. 대책: 한 번에 쓰기(writev), TCP_NODELAY, TCP_CORK로 모아 보내기.\n- 아래 시뮬레이션은 수신 애플리케이션이 틱마다 300바이트만 읽을 때 Clark 해법 유무에 따른 세그먼트 크기를 비교한다(버퍼 4,000B, MSS 1,000B, RTT=1틱).\n\n~~~python\ndef simulate(clark, ticks=40, cap=4000, mss=1000, read=300):\n    buf, sizes, probes, delivered = 0, [], 0, 0\n    adv = cap\n    for t in range(ticks):\n        if adv == 0:\n            probes += 1                    # 제로 윈도: persist 타이머로 윈도 탐색\n        while adv > 0:                     # 광고된 윈도만큼 보냄(송신 데이터는 충분)\n            n = min(mss, adv)\n            buf += n; adv -= n; sizes.append(n)\n        r = min(read, buf)                 # 수신 앱이 300B 읽음\n        buf -= r; delivered += r\n        free = cap - buf\n        if clark and free < min(mss, cap // 2):\n            adv = 0                        # Clark: 작은 윈도는 광고하지 않음\n        else:\n            adv = free\n    return delivered, len(sizes), sum(sizes) / len(sizes), probes\n\nfor clark in (False, True):\n    d, segs, avg, probes = simulate(clark)\n    print(f'Clark={clark!s:5} 앱 전달 {d}B 세그먼트 {segs}개 평균 {avg:.0f}B 탐색 {probes}회 '\n          f'헤더 비율 {40 / (avg + 40):.1%}')\n# → Clark=False 앱 전달 12000B 세그먼트 43개 평균 365B 탐색 0회 헤더 비율 9.9%\n# → Clark=True  앱 전달 12000B 세그먼트 22개 평균 673B 탐색 30회 헤더 비율 5.6%\n~~~\n\n- 앱에 전달된 양(12,000B)은 수신 앱 속도가 정하므로 같지만, Clark 해법은 세그먼트 수를 절반으로 줄여 헤더(40B) 비율을 낮춘다. 대신 윈도가 0인 동안 송신자는 persist 타이머로 윈도 탐색을 보낸다. 앱이 더 조금씩 읽을수록 Clark 없는 쪽은 수십 바이트짜리 세그먼트로 전락한다.\n\n## 3. 손실 복구: 중복 ACK·빠른 재전송·SACK\n~~~python\n# 세그먼트 1~10 전송, 4번과 7번 유실. 누적 ACK·SACK 블록·중복 ACK 카운트 추적\nlost = {4, 7}\ngot, dup, last_ack = set(), 0, None\nfor seg in range(1, 11):\n    if seg in lost:\n        continue\n    got.add(seg)\n    ack = min(s for s in range(1, 12) if s not in got)      # 다음 기대 세그먼트\n    blocks, cur = [], []\n    for s in range(ack, 11):                               # SACK 블록(수신한 불연속 구간)\n        if s in got:\n            cur.append(s)\n        elif cur:\n            blocks.append((cur[0], cur[-1])); cur = []\n    if cur:\n        blocks.append((cur[0], cur[-1]))\n    dup = dup + 1 if ack == last_ack else 0\n    last_ack = ack\n    note = '  ← 빠른 재전송 4' if dup == 3 else ''\n    print(f'seg {seg:2} 도착 → ACK {ack} SACK {blocks} dup {dup}{note}')\nholes = [s for s in range(last_ack, 11) if s not in got]\nprint('SACK으로 아는 구멍:', holes)\n# → seg  1 도착 → ACK 2 SACK [] dup 0\n# → seg  2 도착 → ACK 3 SACK [] dup 0\n# → seg  3 도착 → ACK 4 SACK [] dup 0\n# → seg  5 도착 → ACK 4 SACK [(5, 5)] dup 1\n# → seg  6 도착 → ACK 4 SACK [(5, 6)] dup 2\n# → seg  8 도착 → ACK 4 SACK [(5, 6), (8, 8)] dup 3  ← 빠른 재전송 4\n# → seg  9 도착 → ACK 4 SACK [(5, 6), (8, 9)] dup 4\n# → seg 10 도착 → ACK 4 SACK [(5, 6), (8, 10)] dup 5\n# → SACK으로 아는 구멍: [4, 7]\n~~~\n\n- 출력 요약: seg 5·6에서 dup 1·2, seg 8에서 dup 3 → 빠른 재전송. 누적 ACK만 쓰면(NewReno) 4를 복구한 다음 \"부분 ACK 7\"을 받고서야 7이 빠진 걸 알아 RTT가 하나 더 든다. SACK은 [4, 7]을 한 번에 안다.\n- **RACK-TLP**(RFC 8985, 2021): 중복 ACK 개수 대신 \"나중에 보낸 패킷이 이미 ACK됐는데 먼저 보낸 패킷이 reo_wnd 이상 미확인이면 손실\"로 시간 기반 판정. 꼬리 손실은 TLP(약 2·SRTT 후 마지막 세그먼트 재전송)로 RTO 없이 복구. 리눅스의 기본 손실 탐지 방식.\n\n## 4. RTO 계산과 Karn 알고리즘\n~~~python\n# RFC 6298 RTO 계산(ms). 리눅스 최소 200ms, RFC 최소 1000ms\ndef rto_trace(samples, rto_min, G=1):\n    srtt = rttvar = None\n    out = []\n    for r in samples:\n        if srtt is None:\n            srtt, rttvar = float(r), r / 2\n        else:\n            rttvar = 0.75 * rttvar + 0.25 * abs(srtt - r)   # 이전 SRTT로 먼저 갱신\n            srtt = 0.875 * srtt + 0.125 * r\n        out.append((r, round(srtt, 1), round(rttvar, 1), round(max(rto_min, srtt + max(G, 4 * rttvar)))))\n    return out\n\nfor r, s, v, rto in rto_trace([100, 120, 80, 300, 110, 100], rto_min=200):\n    print(f'R={r:3} SRTT={s:6} RTTVAR={v:5} RTO={rto}')\n# → R=100 SRTT= 100.0 RTTVAR= 50.0 RTO=300\n# → R=120 SRTT= 102.5 RTTVAR= 42.5 RTO=272\n# → R= 80 SRTT=  99.7 RTTVAR= 37.5 RTO=250\n# → R=300 SRTT= 124.7 RTTVAR= 78.2 RTO=438\n# → R=110 SRTT= 122.9 RTTVAR= 62.3 RTO=372\n# → R=100 SRTT= 120.0 RTTVAR= 52.5 RTO=330\nprint([r[3] for r in rto_trace([100, 120, 80], rto_min=1000)])   # → [1000, 1000, 1000]\n\n# Karn: 재전송 후 ACK의 표본은 모호 — 원본 기준이면 과대, 재전송 기준이면 과소\nsend0, rto, retx, ack_at = 0, 300, 300, 420      # 원본 0ms, 300ms에 재전송, 420ms에 ACK\nprint('원본 기준', ack_at - send0, '재전송 기준', ack_at - retx)   # → 원본 기준 420 재전송 기준 120\nprint('백오프', [rto * 2 ** k for k in range(5)])                   # → 백오프 [300, 600, 1200, 2400, 4800]\n~~~\n\n## 5. 윈도 스케일과 BDP\n~~~python\nimport math\nfor gbps, rtt_ms in [(1, 10), (10, 100), (100, 1)]:\n    bdp = gbps * 1e9 / 8 * rtt_ms / 1000\n    shift = max(0, math.ceil(math.log2(bdp / 65535)))\n    print(f'{gbps:3}Gbps×{rtt_ms:3}ms BDP={bdp/1e6:7.2f}MB 시프트={shift:2} '\n          f'WS 없이 최대 {65535 * 8 / (rtt_ms / 1000) / 1e6:8.1f}Mbps')\n# →   1Gbps× 10ms BDP=   1.25MB 시프트= 5 WS 없이 최대     52.4Mbps\n# →  10Gbps×100ms BDP= 125.00MB 시프트=11 WS 없이 최대      5.2Mbps\n# → 100Gbps×  1ms BDP=  12.50MB 시프트= 8 WS 없이 최대    524.3Mbps\n~~~\n\n## 6. 실무 연결·최신 동향\n- 리눅스 수신 버퍼 자동 조정(tcp_rmem·tcp_moderate_rcvbuf)이 rwnd를 BDP에 맞춰 키운다. 장거리 대용량(백업·복제)에서 처리량이 안 나오면 rwnd 상한(tcp_rmem 최댓값)·WS 협상 여부부터 본다(ss -ti의 rcv_space, wscale).\n- 데이터센터에서는 RTO 최소 200ms가 마이크로초 RTT 대비 너무 커서 incast 시 꼬리 지연이 폭증한다 → RTO 최소값 경로별 조정, RACK-TLP, DCTCP.\n- QUIC은 패킷 번호가 재전송에도 증가해 Karn 모호성이 없고, ACK 범위가 SACK보다 넉넉하다(UDP와 QUIC 주제).\n\n> 기술사 포인트: \"흐름 제어=수신자 보호(rwnd), 혼잡 제어=망 보호(cwnd), 오류 제어=복구(ACK·RTO·SACK)\"를 비교표로 먼저 세우고, RTO 수식과 Karn, 중복 ACK 3개의 이유(순서 뒤바뀜 구분)를 계산 예시로 보여 준다.",
 "sum": "TCP 흐름 제어는 수신 버퍼 여유 rwnd로 송신량을 제한하며, 윈도 스케일로 BDP가 큰 경로를 채우고, 제로 윈도에는 윈도 탐색으로 교착을 막는다. 오류 제어는 누적 ACK·RTO(SRTT+4·RTTVAR, Karn 백오프)에 중복 ACK 3개 빠른 재전송, SACK, RACK-TLP를 더해 손실을 빠르게 복구한다. 작은 세그먼트 남발(실리 윈도)은 Nagle·Clark·지연 ACK로 막되, Nagle과 지연 ACK가 만나면 지연이 생기므로 TCP_NODELAY 등으로 조절한다.",
 "essay": {
  "q": "TCP 흐름 제어와 오류 제어에 대하여 가. 슬라이딩 윈도와 윈도 스케일, 제로 윈도 처리 나. 실리 윈도 증후군의 원인과 해결(Nagle·Clark), Nagle과 지연 ACK의 상호작용 다. 재전송 타임아웃 계산(Jacobson/Karels, Karn)과 빠른 재전송·SACK",
  "intro": "TCP는 같은 순서 번호·ACK 체계 위에서 수신자 보호(흐름 제어)와 손실 복구(오류 제어)를 동시에 수행하며, 그 효율이 장거리·데이터센터 성능을 좌우한다.",
  "body": [
   "슬라이딩 윈도: 송신 가능량=min(rwnd,cwnd)−in-flight, 처리량≤윈도/RTT, WS 시프트 최대 14(1GiB), 10Gbps×100ms→시프트 11 / 제로 윈도와 persist 타이머·윈도 탐색",
   "실리 윈도: 송신측(Nagle: 미확인 데이터 있으면 MSS까지 모음)·수신측(Clark: min(MSS, 버퍼/2)까지 0 광고), 지연 ACK(<500ms, 2세그먼트마다) / Nagle×지연 ACK 지연 → TCP_NODELAY·writev·TCP_CORK",
   "RTO: SRTT·RTTVAR 지수 평활, RTO=SRTT+4·RTTVAR, 최소 1초(리눅스 200ms), Karn: 재전송 표본 제외+지수 백오프, 타임스탬프로 모호성 제거",
   "빠른 재전송(중복 ACK 3개), NewReno 부분 ACK의 한계, SACK 블록으로 다중 손실 1 RTT 복구, RACK-TLP 시간 기반 손실 판정"
  ],
  "concl": "오류 제어는 \"개수 기반(중복 ACK)\"에서 \"시간 기반(RACK)\"으로 이동하고 있으며, 지연 민감 서비스는 Nagle·지연 ACK·최소 RTO를 워크로드에 맞게 조정해야 한다고 본다.",
  "kw": [
   "슬라이딩 윈도",
   "rwnd",
   "윈도 스케일",
   "persist 타이머",
   "실리 윈도",
   "Nagle",
   "지연 ACK",
   "Karn",
   "SACK"
  ]
 },
 "rel": [
  "ip-tcp-connection",
  "ip-tcp-congestion",
  "dc-flow-arq"
 ]
},
{
 "id": "ip-tcp-congestion",
 "s": "ip",
 "area": "전송 계층",
 "title": "TCP 혼잡 제어와 AQM",
 "kw": [
  "AIMD",
  "느린 시작",
  "빠른 회복",
  "CUBIC",
  "BBR",
  "ECN",
  "AQM(CoDel·FQ-CoDel·L4S)",
  "DCTCP"
 ],
 "cues": [
  [
   "혼잡 붕괴란 무엇이며 TCP 혼잡 제어는 어떻게 시작되었나?",
   "부하가 늘수록 재전송이 망을 채워 유효 처리량(goodput)이 오히려 0에 가깝게 떨어지는 현상. 1986년 LBL–UC 버클리 구간 처리량이 32kbps에서 40bps로 약 1/1000 떨어진 사건 뒤 Jacobson(1988)이 느린 시작·혼잡 회피·RTT 분산 기반 RTO를 제안했다. 핵심은 \"패킷 보존 원칙\"(ACK가 돌아올 때만 새 패킷을 보내는 ACK 클로킹)과 손실을 혼잡 신호로 해석하는 것이다."
  ],
  [
   "AIMD가 공정성과 효율로 수렴하는 이유는?",
   "Chiu-Jain 분석: 혼잡이 없으면 모든 흐름이 같은 양(+1 MSS/RTT)을 더해 효율선 쪽으로 평행 이동하고, 혼잡이 생기면 같은 비율(×½)로 줄여 원점 방향으로 이동하므로 흐름 간 차이가 매 감소마다 절반이 된다. 반복하면 공정선(x₁=x₂)과 효율선(x₁+x₂=C)의 교점 근처로 진동 수렴한다. AIAD·MIMD는 차이가 유지되어 공정성으로 수렴하지 않는다."
  ],
  [
   "Tahoe·Reno·NewReno의 차이는?",
   "Tahoe: 손실(타임아웃·중복 ACK 3개 모두) 시 ssthresh=cwnd/2, cwnd=1로 느린 시작 재개. Reno: 중복 ACK 3개면 빠른 재전송 후 빠른 회복(cwnd=ssthresh+3, 중복 ACK마다 팽창, 새 ACK에서 ssthresh로)으로 느린 시작을 생략, 타임아웃만 cwnd=1. NewReno(RFC 6582): 부분 ACK를 받으면 빠른 회복을 끝내지 않고 다음 구멍을 재전송해 한 윈도의 다중 손실에도 타임아웃을 피한다."
  ],
  [
   "CUBIC의 윈도 함수와 Reno 대비 장점은?",
   "W(t) = C·(t−K)³ + Wmax, K = ∛(Wmax·(1−β)/C), C=0.4, β=0.7(RFC 9438). 손실 직후 Wmax 근처까지 빠르게 회복하고 Wmax 부근에서 평탄하게 탐색한 뒤 다시 가속한다. 증가가 RTT가 아니라 경과 시간 t의 함수라 RTT 공정성이 좋고, BDP가 큰 고속 장거리망에서 Reno의 느린 선형 증가 문제를 해결한다. 리눅스 기본(2.6.19부터), Reno보다 느려지지 않도록 TCP-friendly 영역을 둔다."
  ],
  [
   "BBR은 손실 기반 혼잡 제어와 무엇이 다른가?",
   "손실을 신호로 쓰지 않고 병목 대역폭(최대 전달률)과 최소 RTT를 측정해 BDP 모델을 만들고, 그 지점(Kleinrock의 최적 동작점)에서 페이싱 속도와 비행량을 제어한다. 버퍼를 채우지 않아 지연이 낮고 무작위 손실에 강하다. v1은 손실을 무시해 얕은 버퍼에서 재전송이 많고 CUBIC과 불공정했으며, v2·v3는 손실률(2%)·ECN을 비행량 상한에 반영한다. IETF CCWG의 BBRv3 초안은 Experimental 단계다."
  ],
  [
   "ECN과 AQM(RED·CoDel·FQ-CoDel·L4S)의 역할은?",
   "AQM은 큐가 넘치기 전 라우터가 일찍 버리거나 표시해 송신자를 늦추는 능동 큐 관리. RED는 평균 큐 길이 기반 확률 폐기, CoDel은 패킷 체류 시간이 interval(100ms) 동안 target(5ms)을 넘으면 폐기 간격을 interval/√n으로 좁힌다. FQ-CoDel은 흐름별 큐+CoDel로 버퍼블로트와 흐름 간 간섭을 줄인다. ECN(RFC 3168)은 폐기 대신 IP 헤더 CE 표시 → TCP ECE/CWR로 알림. L4S(RFC 9330~9332)는 ECT(1)과 얕은 즉시 표시 큐로 DCTCP형 확장 가능 혼잡 제어(Prague)에 낮은 지연을 제공한다."
  ],
  [
   "DCTCP는 어떻게 동작하며 왜 데이터센터에 적합한가?",
   "스위치가 큐가 임계값 K를 넘으면 즉시 ECN 표시하고, 송신자는 RTT마다 표시된 비율 F로 α ← (1−g)·α + g·F (g=1/16)를 갱신해 cwnd ← cwnd·(1−α/2)로 혼잡 정도에 비례해 줄인다. Reno처럼 무조건 절반으로 줄이지 않아 큐를 얕게 유지하면서 처리량을 지키고, incast·꼬리 지연을 줄인다. 같은 큐에서 일반 TCP와 섞이면 불공정하므로 데이터센터 내부처럼 통제된 환경용이다(RFC 8257)."
  ]
 ],
 "notes": "## 1. 개념: 혼잡 붕괴와 ACK 클로킹\n- 혼잡 제어는 **망 보호**(흐름 제어는 수신자 보호). 송신량 = min(cwnd, rwnd). TCP는 망에서 명시적 신호를 받지 않으므로 손실·지연·ECN 표시로 혼잡을 **추정**한다.\n- 1986년 혼잡 붕괴 이후 Jacobson의 해법: 느린 시작, 혼잡 회피(AIMD), ACK 클로킹(패킷 보존), RTTVAR 기반 RTO. RFC 5681이 현재의 표준 동작(느린 시작·혼잡 회피·빠른 재전송·빠른 회복)을 규정한다. 초기 윈도는 RFC 6928로 10 MSS까지 허용.\n\n| 단계 | 조건 | cwnd 변화 |\n|---|---|---|\n| 느린 시작 | cwnd < ssthresh | ACK마다 +1 MSS → RTT마다 2배(지수) |\n| 혼잡 회피 | cwnd ≥ ssthresh | RTT마다 +1 MSS(선형, AI) |\n| 중복 ACK 3개 | Reno 이후 | ssthresh=cwnd/2, 빠른 재전송·빠른 회복(MD) |\n| 타임아웃 | 모든 변형 | ssthresh=cwnd/2, cwnd=1(또는 손실 윈도) |\n\n~~~python\n# Tahoe vs Reno: RTT 단위 cwnd 추적(MSS 단위). 8라운드에 중복 ACK 3개, 16라운드에 타임아웃\ndef run(kind, rounds=22, ssthresh=16):\n    cwnd, trace = 1, []\n    for r in range(rounds):\n        trace.append(cwnd)\n        if r == 8:                       # 중복 ACK 3개\n            ssthresh = max(cwnd // 2, 2)\n            cwnd = 1 if kind == 'Tahoe' else ssthresh\n        elif r == 16:                    # 타임아웃\n            ssthresh = max(cwnd // 2, 2)\n            cwnd = 1\n        elif cwnd < ssthresh:\n            cwnd = min(cwnd * 2, ssthresh)\n        else:\n            cwnd += 1\n    return trace\n\nt, n = run('Tahoe'), run('Reno')\nprint('round', ' '.join(f'{i:2}' for i in range(22)))\nprint('Tahoe', ' '.join(f'{c:2}' for c in t))\nprint('Reno ', ' '.join(f'{c:2}' for c in n))\nprint('누적 전송(MSS)', sum(t), sum(n))\n# → round  0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20 21\n# → Tahoe  1  2  4  8 16 17 18 19 20  1  2  4  8 10 11 12 13  1  2  4  6  7\n# → Reno   1  2  4  8 16 17 18 19 20 10 11 12 13 14 15 16 17  1  2  4  8  9\n# → 누적 전송(MSS) 186 237\n~~~\n\n## 2. AIMD의 공정성 수렴\n~~~python\n# 두 흐름이 용량 100의 병목 공유. 감소(혼잡) 때마다 두 흐름의 격차를 기록\ndef share(md, rounds=300, x1=10.0, x2=70.0, C=100):\n    gaps, hist = [], []\n    for _ in range(rounds):\n        if x1 + x2 > C:\n            x1, x2 = (x1 * 0.5, x2 * 0.5) if md else (x1 - 1, x2 - 1)\n            gaps.append(abs(x1 - x2))\n        else:\n            x1, x2 = x1 + 1, x2 + 1\n        hist.append((x1, x2))\n    a1 = sum(h[0] for h in hist[-100:]) / 100     # 마지막 100라운드 평균\n    a2 = sum(h[1] for h in hist[-100:]) / 100\n    return gaps[:5], round(a1, 1), round(a2, 1)\n\nprint('AIMD', share(True))    # → AIMD ([30.0, 15.0, 7.5, 3.75, 1.875], 37.8, 37.9)\nprint('AIAD', share(False))   # → AIAD ([60.0, 60.0, 60.0, 60.0, 60.0], 20.5, 80.5)\n~~~\n\n- 감소 때마다 격차 |x₁−x₂|가 절반(60→30→15…)이 되므로 AIMD만 공정선으로 수렴한다. AIAD는 격차 60이 영원히 유지된다. 평균이 용량 100보다 작은 것은 MD로 절반씩 줄였다 선형으로 회복하는 톱니 때문(평균 이용률 약 75%) — 그래서 큰 BDP에서는 CUBIC처럼 빨리 회복하거나 β를 0.7로 키운다.\n\n## 3. 손실 기반의 진화: CUBIC과 지연·모델 기반 BBR\n| 알고리즘 | 신호 | 증가 방식 | 특징 |\n|---|---|---|---|\n| Reno/NewReno | 손실 | RTT마다 +1 | 장거리 고속망에서 회복 느림, RTT 불공정 |\n| CUBIC(RFC 9438) | 손실 | 시간 t의 3차 함수, β=0.7 | 리눅스 기본, BDP 큰 망, RTT 공정성 개선 |\n| Vegas | 지연(기대−실제 처리량) | 차이 α~β 유지 | 큐를 작게 유지, 손실 기반과 섞이면 밀림 |\n| BBR | 대역폭·최소 RTT 모델 | 페이싱, 주기적 탐색 | 낮은 큐, 무작위 손실 강건, 공정성 논쟁 |\n| DCTCP(RFC 8257) | ECN 표시 비율 | Reno형 + 비례 감소 | 데이터센터 전용, 얕은 큐 |\n\n~~~python\n# CUBIC 윈도 함수와 Reno형 추정 비교 (Wmax=100 MSS, RTT=0.1s)\nC, beta, Wmax, rtt = 0.4, 0.7, 100, 0.1\nK = ((Wmax * (1 - beta)) / C) ** (1 / 3)\nprint(f'K = {K:.3f}s')              # → K = 4.217s\nfor t in [0, 1, 2, 3, 4, K, 5, 6, 7]:\n    w = C * (t - K) ** 3 + Wmax\n    reno = Wmax * beta + 3 * (1 - beta) / (1 + beta) * t / rtt   # RFC 9438 TCP-friendly 추정\n    print(f't={t:5.2f} cubic={w:6.1f} reno_est={reno:6.1f}')\n# → t= 0.00 cubic=  70.0 reno_est=  70.0\n# → t= 1.00 cubic=  86.7 reno_est=  75.3\n# → t= 2.00 cubic=  95.6 reno_est=  80.6\n# → t= 3.00 cubic=  99.3 reno_est=  85.9\n# → t= 4.00 cubic= 100.0 reno_est=  91.2\n# → t= 4.22 cubic= 100.0 reno_est=  92.3\n# → t= 5.00 cubic= 100.2 reno_est=  96.5\n# → t= 6.00 cubic= 102.3 reno_est= 101.8\n# → t= 7.00 cubic= 108.6 reno_est= 107.1\n~~~\n\n- **BBR**: 병목 대역폭(max_bw, 전달률 표본의 윈도 최댓값)과 min_rtt(10초 창 최솟값)로 BDP를 추정해 페이싱 속도 ≈ 이득×bw, 비행량 ≈ 이득×BDP로 운용. 상태 Startup(이득 약 2.77) → Drain → ProbeBW(DOWN·CRUISE·REFILL·UP) ↔ ProbeRTT(비행량을 BDP의 50%로 낮춰 min_rtt 갱신). BBRv3 초안(draft-ietf-ccwg-bbr-07, 2026.11, Experimental)은 라운드당 손실률 2% 임계, 손실 시 0.7배 감소, 장기 비행량 상한(inflight_longterm)을 둔다.\n- 리눅스 메인라인의 tcp_bbr은 BBRv1이고 v3는 구글 저장소에서 별도로 배포된다(확인 필요 — 2026년 말 메인라인 병합 여부).\n\n## 4. ECN과 AQM\n~~~python\n# DCTCP α 수렴과 감소폭, RED 폐기 확률, CoDel 폐기 간격\ng, alpha, cwnd = 1 / 16, 1.0, 100.0\nfor rtt in range(60):\n    alpha = (1 - g) * alpha + g * 0.1          # 매 RTT 패킷의 10%가 CE 표시\nprint(round(alpha, 3), round(cwnd * (1 - alpha / 2), 1), 'vs Reno', cwnd / 2)  # → 0.119 94.1 vs Reno 50.0\n\ndef red_p(avg, minth=5, maxth=15, maxp=0.1):\n    if avg < minth:\n        return 0.0\n    if avg >= maxth:\n        return 1.0\n    return maxp * (avg - minth) / (maxth - minth)\nprint([red_p(q) for q in (3, 5, 10, 14, 15)])   # → [0.0, 0.0, 0.05, 0.09, 1.0]\n# CoDel: n번째 폐기 후 다음 폐기까지 간격 = interval(100ms) ÷ √n\nprint([round(100 / n ** 0.5, 1) for n in range(1, 6)])   # → [100.0, 70.7, 57.7, 50.0, 44.7]\n~~~\n\n- **버퍼블로트**: 큰 버퍼 + 손실 기반 혼잡 제어 → 큐가 항상 가득 차 지연 수백 ms. 해법은 AQM(CoDel·FQ-CoDel·PIE)과 큐를 채우지 않는 혼잡 제어(BBR, L4S).\n- **ECN**: IP의 ECN 2비트(ECT(0)·ECT(1)·CE) + TCP의 ECE·CWR 플래그. 폐기 없이 혼잡을 알려 재전송 지연을 없앤다. **L4S**(RFC 9330·9331·9332, 2023): ECT(1)로 L4S 트래픽을 구분해 얕은 임계에서 즉시 표시하는 큐에 넣고, 기존 트래픽은 다른 큐(DualQ Coupled AQM)로 분리해 공존시킨다.\n\n## 5. 실무 연결·최신 동향\n- 리눅스: net.ipv4.tcp_congestion_control(기본 cubic), 소켓별 TCP_CONGESTION, 페이싱은 fq qdisc 또는 TCP 내부 페이싱. systemd 계열 배포판은 기본 qdisc를 fq_codel로 설정한다. HyStart++(RFC 9406)는 느린 시작 탈출을 지연 증가로 앞당겨 오버슈트를 줄인다.\n- 데이터센터: DCTCP·ECN 임계 튜닝, RDMA(RoCEv2)의 DCQCN, incast 대응은 AI 네트워크 주제와 연결. 클라우드 간 대용량 전송은 BBR을 많이 쓰지만 CUBIC 흐름과의 공정성을 함께 평가해야 한다.\n- QUIC은 혼잡 제어가 사용자 공간에 있어 알고리즘 교체·실험이 빠르다(RFC 9002 기본은 NewReno형).\n\n> 기술사 포인트: cwnd 변화 그래프(느린 시작→혼잡 회피→손실)를 표로 그리고, Tahoe/Reno/NewReno/CUBIC/BBR 비교표 + AQM·ECN을 \"단말 알고리즘 + 망 장치의 협력\"으로 묶어 견해(L4S·지연 기반으로의 이동)를 제시한다.",
 "sum": "TCP 혼잡 제어는 손실·지연·ECN으로 혼잡을 추정해 cwnd를 조절하며, 느린 시작(지수)·혼잡 회피(선형)·빠른 재전송·빠른 회복과 AIMD로 효율과 공정성에 수렴한다. CUBIC은 경과 시간의 3차 함수로 고속 장거리망을 채우는 리눅스 기본이고, BBR은 대역폭·최소 RTT 모델로 큐를 채우지 않는다. 망 쪽에서는 RED·CoDel·FQ-CoDel 같은 AQM과 ECN·L4S·DCTCP가 버퍼블로트와 꼬리 지연을 줄인다.",
 "essay": {
  "q": "TCP 혼잡 제어에 대하여 가. 느린 시작·혼잡 회피·빠른 재전송·빠른 회복 동작과 cwnd 변화 나. Reno·CUBIC·BBR의 원리 비교 다. 버퍼블로트 해결을 위한 AQM(CoDel·FQ-CoDel)과 ECN·L4S",
  "intro": "혼잡 제어는 공유 자원인 망을 지키는 종단 알고리즘으로, 손실 기반에서 모델·지연 기반과 망 협력형(ECN·AQM)으로 진화하고 있다.",
  "body": [
   "느린 시작(RTT마다 2배)→ssthresh→혼잡 회피(+1/RTT), 중복 ACK 3개: ssthresh=cwnd/2 빠른 재전송·회복, 타임아웃: cwnd=1, cwnd 변화표, AIMD 공정성 수렴(Chiu-Jain)",
   "Reno/NewReno(부분 ACK) / CUBIC: W=C(t−K)³+Wmax, β=0.7, RTT 독립 증가, 리눅스 기본 / BBR: max_bw·min_rtt로 BDP, 페이싱, v3 손실률 2%·ECN 반영, CUBIC과의 공정성",
   "버퍼블로트 원인(큰 버퍼+손실 기반) / RED 확률 폐기, CoDel(target 5ms, interval 100ms, interval/√n), FQ-CoDel 흐름별 격리 / ECN CE→ECE·CWR, L4S ECT(1)·DualQ, DCTCP α 비례 감소"
  ],
  "concl": "처리량 극대화에서 \"낮은 지연과 공정성\"으로 목표가 옮겨가고 있어, 단말(BBR·Prague)과 망(L4S AQM)이 함께 설계되어야 한다고 본다.",
  "kw": [
   "느린 시작",
   "혼잡 회피",
   "AIMD",
   "빠른 회복",
   "CUBIC",
   "BBR",
   "CoDel",
   "ECN",
   "L4S"
  ]
 },
 "rel": [
  "ip-tcp-flow",
  "ad-qos",
  "ad-ai-network"
 ]
},
{
 "id": "ip-udp-quic",
 "s": "ip",
 "area": "전송 계층",
 "title": "UDP와 QUIC",
 "kw": [
  "UDP 헤더",
  "의사 헤더 체크섬",
  "QUIC(RFC 9000)",
  "연결 ID·연결 이동",
  "0-RTT·1-RTT",
  "스트림 다중화",
  "HOL 블로킹",
  "MASQUE"
 ],
 "cues": [
  [
   "UDP의 헤더 구조와 특성, 주요 쓰임은?",
   "헤더 8바이트: 출발지 포트·목적지 포트·길이(헤더 포함)·체크섬 각 16비트(RFC 768). 비연결형·비신뢰·메시지 경계 보존·순서 보장 없음·혼잡 제어 없음. 핸드셰이크와 상태가 없어 지연이 작고 멀티캐스트·브로드캐스트가 가능하다. DNS, DHCP, NTP, SNMP, 실시간 음성·영상(RTP), 게임, VPN 터널(WireGuard·IPsec NAT-T), VXLAN·Geneve, QUIC의 기반으로 쓴다."
  ],
  [
   "UDP·TCP 체크섬의 의사 헤더는 무엇이며 왜 넣는가?",
   "출발지·목적지 IP 주소, 0, 프로토콜 번호(UDP 17, TCP 6), 전송 계층 길이로 만든 12바이트(IPv6는 40바이트) 가상 헤더를 체크섬 계산에 포함한다. IP 헤더 체크섬은 홉마다 바뀌고 IPv6에는 아예 없으므로, 잘못된 주소로 배달된 세그먼트를 종단에서 걸러내기 위해서다. UDP over IPv4는 체크섬 0(미사용)을 허용하며 계산값이 0이면 0xFFFF로 보낸다. IPv6에서는 필수(터널 예외 RFC 6935)."
  ],
  [
   "QUIC이 TCP+TLS 대신 UDP 위에 만들어진 이유는?",
   "① TCP는 커널·미들박스에 굳어져(ossification) 새 기능(예: TFO, 새 옵션)이 배포되기 어렵다 ② 사용자 공간 구현으로 빠른 개선·혼잡 제어 교체 ③ TLS 1.3을 전송 핸드셰이크에 통합해 1-RTT(재연결 0-RTT) ④ 스트림별 독립 전달로 HOL 블로킹 해소 ⑤ 헤더 대부분과 페이로드를 암호화해 미들박스 간섭 방지 ⑥ 연결 ID로 IP·포트가 바뀌어도 연결 유지. UDP는 NAT·방화벽을 통과하는 최소 공통 기반이다."
  ],
  [
   "QUIC의 연결 ID와 연결 이동(connection migration)은?",
   "TCP는 4-튜플로 연결을 식별해 Wi-Fi→LTE처럼 주소가 바뀌면 끊긴다. QUIC은 각 끝점이 발급한 연결 ID(v1에서 최대 20바이트)로 식별하므로, 새 경로에서 PATH_CHALLENGE/PATH_RESPONSE로 경로를 검증한 뒤 그대로 이어 간다. 추적 방지를 위해 경로마다 새 연결 ID를 쓰며(NEW_CONNECTION_ID), 로드밸런서는 연결 ID에 서버 정보를 인코딩해 같은 서버로 라우팅한다. NAT 재바인딩도 같은 방식으로 견딘다."
  ],
  [
   "QUIC 핸드셰이크(1-RTT·0-RTT)와 TCP+TLS 1.3 비교, 0-RTT의 위험은?",
   "TCP+TLS 1.3은 TCP 3-way(1 RTT) + TLS(1 RTT)로 첫 요청까지 2 RTT, QUIC은 Initial 패킷에 TLS ClientHello를 실어 1 RTT에 암호화 연결과 첫 요청이 가능하다. 재연결 시 이전 세션의 PSK로 0-RTT 데이터를 첫 비행에 보낸다. 0-RTT 데이터는 재전송(replay) 공격에 노출되므로 멱등 요청(GET 등)에만 써야 한다. 증폭 공격을 막으려 서버는 주소 검증 전 받은 바이트의 3배까지만 보내고, 클라이언트 Initial은 1,200바이트 이상으로 채운다."
  ],
  [
   "QUIC은 HOL 블로킹을 어떻게 해소하며 손실 복구는 TCP와 무엇이 다른가?",
   "HTTP/2는 여러 스트림을 TCP 한 바이트 스트림에 실어 패킷 하나가 손실되면 모든 스트림이 멈춘다(전송 계층 HOL). QUIC은 스트림별 오프셋으로 독립 재조립하므로 손실된 스트림만 기다린다. 손실 복구(RFC 9002): 패킷 번호가 재전송에도 계속 증가해 RTT 모호성(Karn 문제)이 없고, ACK 프레임에 범위 여러 개와 ACK 지연을 담으며, 패킷 임계값 3·시간 임계값 9/8 RTT로 손실을 판정하고 RTO 대신 PTO를 쓴다. 재전송은 패킷이 아니라 프레임 단위로 새 패킷에 담는다."
  ]
 ],
 "notes": "## 1. UDP: 최소한의 전송 계층\n| 필드 | 비트 | 설명 |\n|---|---|---|\n| Source Port | 16 | 선택(응답 불필요 시 0 가능) |\n| Destination Port | 16 | 다중화 |\n| Length | 16 | 헤더 8B + 데이터 |\n| Checksum | 16 | 의사 헤더 포함, IPv4는 0=미사용, IPv6는 필수 |\n\n- UDP가 제공하는 것은 **포트 다중화와 선택적 체크섬**뿐. 신뢰성·순서·혼잡 제어가 필요하면 애플리케이션(또는 QUIC)이 만든다. RFC 8085는 UDP 애플리케이션도 혼잡 제어·속도 제한을 하라고 권고한다.\n\n~~~python\n# DNS 질의(A, example.com)를 담은 UDP 데이터그램 체크섬 계산\nimport struct\n\ndef csum(b):\n    if len(b) % 2:\n        b += b'\\0'\n    s = sum(struct.unpack(f'!{len(b)//2}H', b))\n    while s >> 16:\n        s = (s & 0xFFFF) + (s >> 16)\n    return ~s & 0xFFFF\n\nqname = b''.join(bytes([len(p)]) + p for p in b'example.com'.split(b'.')) + b'\\0'\ndns = struct.pack('!HHHHHH', 0x1234, 0x0100, 1, 0, 0, 0) + qname + struct.pack('!HH', 1, 1)\nsrc, dst = bytes([192, 168, 0, 10]), bytes([8, 8, 8, 8])\nlength = 8 + len(dns)\npseudo = src + dst + struct.pack('!BBH', 0, 17, length)\nc = csum(pseudo + struct.pack('!HHHH', 53000, 53, length, 0) + dns)\nc = c or 0xFFFF                      # 계산값 0이면 0xFFFF로(0은 \"체크섬 없음\")\nudp = struct.pack('!HHHH', 53000, 53, length, c) + dns\nprint(len(dns), length, hex(c))      # → 29 37 0x7e02\nassert csum(pseudo + udp) == 0\nprint('헤더 오버헤드', f'{8 / length:.1%}', '(TCP 최소 20B였다면', f'{20 / (20 + len(dns)):.1%})')\n# → 헤더 오버헤드 21.6% (TCP 최소 20B였다면 40.8%)\n~~~\n\n~~~python\n# 루프백 UDP: 메시지 경계 보존, 작은 버퍼면 잘림, 닫힌 포트는 ICMP → ConnectionRefused\nimport socket\nsrv = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); srv.bind(('127.0.0.1', 0)); srv.settimeout(1)\nport = srv.getsockname()[1]\ncli = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); cli.settimeout(1)\nfor m in (b'a' * 10, b'b' * 1000, b'c' * 3):\n    cli.sendto(m, ('127.0.0.1', port))\n# TCP라면 1013바이트가 한 덩어리(또는 임의 분할)로 읽힐 수 있다\nprint([len(srv.recvfrom(4096)[0]) for _ in range(3)])   # → [10, 1000, 3]\ncli.sendto(b'x' * 100, ('127.0.0.1', port))\n# 버퍼(10B)보다 큰 데이터그램은 잘리고 나머지 90바이트는 버려진다\nprint(len(srv.recv(10)))                                 # → 10\ntmp = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); tmp.bind(('127.0.0.1', 0))\ndead = tmp.getsockname()[1]; tmp.close()\ncli.connect(('127.0.0.1', dead)); cli.send(b'hi')        # 연결형 UDP 소켓은 ICMP 오류를 받음\ntry:\n    cli.recv(10)\nexcept ConnectionRefusedError:\n    print('ICMP 포트 도달 불가 → ConnectionRefusedError')   # → ICMP 포트 도달 불가 → ConnectionRefusedError\n~~~\n\n## 2. QUIC 설계(RFC 8999·9000·9001·9002, 2021)\n| 항목 | TCP + TLS 1.3 + HTTP/2 | QUIC + HTTP/3(RFC 9114) |\n|---|---|---|\n| 위치 | 커널 TCP + 사용자 TLS | 사용자 공간, UDP 위 |\n| 연결 식별 | 4-튜플 | 연결 ID(경로 독립) |\n| 첫 요청까지 | 2 RTT(재연결 TLS 0-RTT여도 TCP 1 RTT) | 1 RTT, 재연결 0-RTT |\n| 암호화 범위 | 페이로드(TCP 헤더 평문) | 페이로드 + 헤더 대부분(패킷 번호 보호) |\n| 다중화 | TCP 한 스트림 → HOL 블로킹 | 독립 스트림, 손실 스트림만 대기 |\n| 재전송 | 같은 순서 번호(모호) | 새 패킷 번호, 프레임 재포장 |\n| 진화 | 미들박스 경직화 | 버전 협상, GREASE(RFC 9287), QUIC v2(RFC 9369) |\n\n- 패킷 번호 공간 3개(Initial·Handshake·Application), 롱 헤더(핸드셰이크)·숏 헤더(1-RTT). 가변 길이 정수(상위 2비트가 길이 1·2·4·8바이트)를 곳곳에 쓴다.\n\n~~~python\n# QUIC 가변 길이 정수(RFC 9000 16장)와 패킷 번호 복원(부록 A) — RFC 예시값으로 검증\ndef vi_encode(v):\n    for pre, n in ((0, 1), (1, 2), (2, 4), (3, 8)):\n        if v < 1 << (8 * n - 2):\n            return ((pre << (8 * n - 2)) | v).to_bytes(n, 'big')\n    raise ValueError\n\ndef vi_decode(b):\n    n = 1 << (b[0] >> 6)\n    return int.from_bytes(b[:n], 'big') & ((1 << (8 * n - 2)) - 1), n\n\nfor hx in ('c2197c5eff14e88c', '9d7f3e7d', '7bbd', '25'):\n    v, n = vi_decode(bytes.fromhex(hx))\n    assert vi_encode(v).hex() == hx\n    print(hx, '→', v, f'({n}B)')\n# → c2197c5eff14e88c → 151288809941952652 (8B)\n# → 9d7f3e7d → 494878333 (4B)\n# → 7bbd → 15293 (2B)\n# → 25 → 37 (1B)\n\ndef decode_pn(largest, truncated, nbits):\n    expected = largest + 1\n    win, half, mask = 1 << nbits, 1 << (nbits - 1), (1 << nbits) - 1\n    cand = (expected & ~mask) | truncated\n    if cand <= expected - half and cand < (1 << 62) - win:\n        return cand + win\n    if cand > expected + half and cand >= win:\n        return cand - win\n    return cand\nprint(hex(decode_pn(0xa82f30ea, 0x9b32, 16)))   # → 0xa82f9b32\n~~~\n\n## 3. HOL 블로킹과 핸드셰이크 지연 비교\n~~~python\n# 스트림 3개(A·B·C)가 패킷 6개를 번갈아 사용, 2번 패킷(A의 둘째 조각) 유실, 재전송은 1 RTT 뒤\npkts = [('A', 1), ('B', 1), ('A', 2), ('C', 1), ('B', 2), ('C', 2)]   # (스트림, 조각)\nlost_idx, rtt, gap = 2, 100, 1     # 패킷 간격 1ms\narrive = {i: i * gap for i in range(len(pkts))}\narrive[lost_idx] += rtt            # 유실 패킷은 RTT 뒤 재도착\n\ndef done(stream, tcp):\n    idx = [i for i, p in enumerate(pkts) if p[0] == stream]\n    if tcp:   # 바이트 스트림: 앞선 모든 패킷이 와야 전달\n        return max(arrive[i] for i in range(max(idx) + 1))\n    return max(arrive[i] for i in idx)   # QUIC: 자기 스트림 패킷만\nfor s in 'ABC':\n    print(s, 'TCP/HTTP2', done(s, True), 'ms  QUIC', done(s, False), 'ms')\n# → A TCP/HTTP2 102 ms  QUIC 102 ms\n# → B TCP/HTTP2 102 ms  QUIC 4 ms\n# → C TCP/HTTP2 102 ms  QUIC 5 ms\n\nfor name, rtts in (('TCP+TLS1.2', 3), ('TCP+TLS1.3', 2), ('QUIC 1-RTT', 1), ('QUIC 0-RTT', 0)):\n    print(f'{name:11} 첫 응답까지 {(rtts + 1) * 80}ms (RTT 80ms, 요청·응답 1 RTT 포함)')\n# → TCP+TLS1.2  첫 응답까지 320ms (RTT 80ms, 요청·응답 1 RTT 포함)\n# → TCP+TLS1.3  첫 응답까지 240ms (RTT 80ms, 요청·응답 1 RTT 포함)\n# → QUIC 1-RTT  첫 응답까지 160ms (RTT 80ms, 요청·응답 1 RTT 포함)\n# → QUIC 0-RTT  첫 응답까지 80ms (RTT 80ms, 요청·응답 1 RTT 포함)\n~~~\n\n## 4. 실무 연결·최신 동향\n- **혼잡 제어**: RFC 9002 기본은 NewReno형이지만 구현은 CUBIC·BBR을 쓴다. 사용자 공간이라 커널 업그레이드 없이 교체된다. 대신 UDP 처리 CPU 비용이 커서 리눅스 UDP GSO/GRO(UDP_SEGMENT)로 배치 송수신한다.\n- **경직화 대응**: QUIC 불변 요소(RFC 8999)만 고정하고 나머지는 암호화·GREASE로 미들박스가 의존하지 못하게 했다. 운영 측면에서는 방화벽이 UDP 443을 막으면 클라이언트가 TCP로 폴백하므로 관측(스핀 비트 외 RTT 측정 수단이 적음)과 DDoS 대응(UDP 반사)이 과제다.\n- **MASQUE**: HTTP 위에서 UDP·IP를 프록시 — HTTP 데이터그램(RFC 9297), CONNECT-UDP(RFC 9298, 2022), CONNECT-IP(RFC 9484, 2023). QUIC DATAGRAM 확장(RFC 9221)으로 비신뢰 데이터 전달. 프라이버시 릴레이·차세대 VPN의 기반.\n- **멀티패스 QUIC**: RFC 10069(2026.11)로 표준화 — 여러 경로를 동시에 쓰는 확장(TCP의 MPTCP에 대응).\n- 쿠버네티스: HTTP/3 인그레스는 L4 LB가 UDP와 연결 ID 기반 라우팅을 지원해야 하며, conntrack의 UDP 타임아웃이 연결 이동·NAT 재바인딩과 상호작용한다. TLS 1.3 세부는 정보보안 사이트 참고.\n\n> 기술사 포인트: \"TCP의 4가지 한계(핸드셰이크 지연, HOL, 4-튜플 고정, 경직화) → QUIC의 4가지 해법(TLS 통합 1/0-RTT, 독립 스트림, 연결 ID, 암호화·사용자 공간)\" 대응표가 답안의 뼈대. 0-RTT 재전송 공격과 증폭 제한(3배, 1,200B)까지 쓰면 깊이가 생긴다.",
 "sum": "UDP는 8바이트 헤더로 포트 다중화와 의사 헤더 체크섬만 제공하는 비연결형 전송으로, DNS·실시간 미디어·터널·QUIC의 기반이 된다. QUIC(RFC 9000)은 UDP 위 사용자 공간에서 TLS 1.3을 통합해 1-RTT·0-RTT 연결을 만들고, 연결 ID로 주소가 바뀌어도 연결을 유지하며, 독립 스트림으로 HOL 블로킹을 없앤다. 재전송에도 증가하는 패킷 번호와 PTO로 손실 복구를 개선했고, 암호화·GREASE로 미들박스 경직화에 대응하며 MASQUE·멀티패스로 확장되고 있다.",
 "essay": {
  "q": "QUIC 프로토콜에 대하여 가. TCP+TLS의 한계와 QUIC 등장 배경 나. QUIC의 핵심 기술(연결 ID와 연결 이동, 0-RTT·1-RTT 핸드셰이크, 스트림 다중화, 손실 복구) 다. QUIC 도입 시 운영상 고려 사항",
  "intro": "웹 트래픽의 지연과 모바일 이동성 요구가 커지면서, 커널·미들박스에 굳어진 TCP를 대신해 UDP 위 사용자 공간 전송인 QUIC이 표준(RFC 9000)이 되었다.",
  "body": [
   "TCP+TLS 한계: 2 RTT 핸드셰이크, HTTP/2의 전송 계층 HOL 블로킹, 4-튜플 고정으로 이동 시 단절, 미들박스 경직화로 확장 불가, 헤더 평문",
   "연결 ID·PATH_CHALLENGE로 연결 이동 / Initial에 TLS 1.3 통합 1-RTT, PSK 0-RTT(재전송 공격→멱등 요청만), 증폭 3배 제한·1,200B 패딩 / 스트림 오프셋 독립 재조립 / 단조 증가 패킷 번호·ACK 범위·PTO(RFC 9002)",
   "운영: UDP 443 차단 시 TCP 폴백, CPU 비용과 UDP GSO/GRO, L4 LB의 연결 ID 라우팅, 관측성(스핀 비트), UDP 반사 DDoS 대응, conntrack 타임아웃",
   "확장: QUIC v2·GREASE, DATAGRAM, MASQUE(CONNECT-UDP·IP), 멀티패스 QUIC(RFC 10069)"
  ],
  "concl": "QUIC은 전송 계층을 애플리케이션과 함께 진화시키는 구조로, 플랫폼 팀은 LB·방화벽·관측 체계를 UDP 기반 암호화 전송에 맞게 재설계해야 한다고 본다.",
  "kw": [
   "UDP",
   "의사 헤더",
   "연결 ID",
   "연결 이동",
   "0-RTT",
   "HOL 블로킹",
   "스트림 다중화",
   "PTO",
   "MASQUE"
  ]
 },
 "rel": [
  "ip-tcp-connection",
  "ip-http",
  "ip-realtime"
 ]
}
);
