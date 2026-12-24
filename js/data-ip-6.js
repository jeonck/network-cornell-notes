/* 네트워크 코넬 노트 데이터 (ip6) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ip-http",
 "s": "ip",
 "area": "응용 서비스",
 "title": "HTTP의 진화: 1.1·2·3",
 "kw": [
  "무상태성",
  "지속 연결",
  "HOL 블로킹",
  "이진 프레이밍",
  "HPACK·QPACK",
  "QUIC",
  "Cache-Control·ETag",
  "Gateway API"
 ],
 "cues": [
  [
   "HTTP의 무상태성(stateless)이란 무엇이고, 상태가 필요할 때는 어떻게 하는가?",
   "서버가 요청 사이에 클라이언트 문맥을 보관하지 않아 각 요청이 자기 완결적이라는 뜻이다. 덕분에 아무 서버나 요청을 처리할 수 있어 수평 확장·로드밸런싱·캐싱이 쉽다. 상태는 쿠키(Set-Cookie)·세션 ID·토큰(JWT)·URL 파라미터로 요청마다 실어 보내 재구성한다. 연결 단위의 지속 연결(keep-alive)은 성능 최적화일 뿐 의미상 무상태성과 별개다."
  ],
  [
   "HTTP/1.1의 지속 연결·파이프라이닝과 HOL(Head-of-Line) 블로킹의 관계는?",
   "지속 연결은 TCP 연결 하나를 여러 요청에 재사용해 3-way handshake·TLS·슬로 스타트 비용을 아낀다. 파이프라이닝은 응답을 기다리지 않고 요청을 연달아 보내지만 응답은 요청 순서대로 와야 하므로 앞 응답이 느리면 뒤가 모두 막힌다(응용 계층 HOL). 프록시 호환 문제까지 겹쳐 브라우저는 파이프라이닝을 끄고 출처당 6개 안팎의 병렬 연결로 우회했다."
  ],
  [
   "HTTP/2의 핵심 변화 네 가지는?",
   "① 이진 프레이밍: 9바이트 프레임 헤더(길이 24·타입 8·플래그 8·스트림 ID 31비트) ② 스트림 다중화: 한 TCP 연결 위 여러 스트림의 프레임을 섞어 보내 응용 계층 HOL 해소 ③ HPACK 헤더 압축: 정적 테이블 61개·동적 테이블·허프만 부호 ④ 흐름 제어·우선순위(RFC 9218 확장 우선순위로 대체 추세). 서버 푸시는 표준에 남았으나 Chrome 106에서 기본 비활성화되어 103 Early Hints로 대체되었다."
  ],
  [
   "HTTP/2가 있는데도 HTTP/3(QUIC)가 필요한 이유는?",
   "HTTP/2는 응용 계층 HOL은 풀었지만 TCP가 바이트 스트림을 순서대로만 올리므로 패킷 하나가 손실되면 모든 스트림이 멈춘다(전송 계층 HOL). HTTP/3는 UDP 위 QUIC이 스트림별로 독립 전달·재전송하므로 손실된 스트림만 기다린다. 또 QUIC은 TLS 1.3을 내장해 1-RTT(재접속 0-RTT) 연결 수립, 연결 ID 기반 연결 이전(Wi-Fi→LTE), 사용자 공간 구현으로 빠른 혼잡 제어 개선이 가능하다."
  ],
  [
   "HPACK과 QPACK은 무엇이 다르고 왜 QPACK이 필요했나?",
   "HPACK(RFC 7541)은 인코더·디코더의 동적 테이블이 프레임 순서대로 갱신된다고 가정한다. TCP는 순서를 보장하니 문제없지만 QUIC 스트림은 서로 순서가 바뀔 수 있어 HPACK을 그대로 쓰면 HOL이 다시 생긴다. QPACK(RFC 9204)은 테이블 갱신을 별도 단방향 인코더·디코더 스트림으로 보내고, 헤더 블록에 필요한 삽입 횟수(Required Insert Count)를 실어 블로킹 허용 범위를 조절한다."
  ],
  [
   "HTTP 캐싱에서 Cache-Control·ETag·조건부 요청은 어떻게 협력하나?",
   "Cache-Control(max-age, s-maxage, no-cache, no-store, private)이 신선도 수명과 저장 허용 범위를 정한다(RFC 9111). 수명이 지나면 캐시는 If-None-Match(ETag) 또는 If-Modified-Since(Last-Modified)로 조건부 GET을 보내고, 바뀌지 않았으면 서버가 본문 없는 304 Not Modified로 답해 대역폭을 아낀다. no-cache는 \"저장 금지\"가 아니라 \"매번 재검증\", 저장 금지는 no-store다."
  ]
 ],
 "notes": "## 1. 개념과 의미론\n- HTTP는 요청-응답형 **무상태** 응용 프로토콜. 2022년 RFC 9110(의미론)·9111(캐싱)·9112(HTTP/1.1)·9113(HTTP/2)·9114(HTTP/3)로 재정리되어, 메서드·상태 코드·헤더 같은 **의미론은 버전 공통**이고 버전은 \"선로 위 표현(wire format)\"만 다르다.\n- 메서드 속성: 안전(GET·HEAD·OPTIONS) / 멱등(안전 + PUT·DELETE) / 캐시 가능(GET·HEAD). 멱등이어야 재시도가 안전하다(POST는 Idempotency-Key 등 별도 장치).\n- 상태 코드: 1xx(103 Early Hints), 2xx, 3xx(301·302·304·307·308), 4xx(401·403·404·429), 5xx(502·503·504는 게이트웨이·LB 장애 진단 단서).\n\n## 2. 버전 비교\n| 항목 | HTTP/1.1 | HTTP/2 | HTTP/3 |\n|---|---|---|---|\n| 전송 | TCP(+TLS) | TCP+TLS(사실상) | UDP 위 QUIC(TLS 1.3 내장) |\n| 표현 | 텍스트, CRLF 구분 | 이진 프레임 | 이진 프레임(QUIC 스트림에 매핑) |\n| 다중화 | 없음(연결 여러 개) | 스트림 다중화 | 스트림 다중화 |\n| HOL | 응용+전송 | 전송(TCP)만 | 손실된 스트림만 |\n| 헤더 압축 | 없음 | HPACK | QPACK |\n| 연결 수립 | TCP 1 + TLS 1~2 RTT | 동일 + ALPN h2 | 1-RTT, 재접속 0-RTT |\n| 발견 | 기본 | ALPN | Alt-Svc 헤더·HTTPS DNS 레코드 |\n\n- 서버 푸시: Chrome 106부터 기본 비활성화, 대안은 103 Early Hints + preload. 실무에서는 사실상 폐기된 기능으로 본다.\n- HTTP/2 Rapid Reset(CVE-2023-44487): 스트림 생성 직후 RST_STREAM 취소를 반복해 서버 자원을 소모 — 다중화가 공격 증폭 수단이 된 사례.\n\n## 3. 실험: 지속 연결과 조건부 GET\n~~~python\nimport http.client, http.server, threading, hashlib\n\nBODY = b'{\"pods\": 3}'\nETAG = '\"' + hashlib.sha256(BODY).hexdigest()[:8] + '\"'\nconns = set()\n\nclass H(http.server.BaseHTTPRequestHandler):\n    protocol_version = 'HTTP/1.1'          # 지속 연결(keep-alive) 기본\n    def log_message(self, *a):\n        pass\n    def do_GET(self):\n        conns.add(self.client_address[1])   # 클라이언트 포트 = TCP 연결 식별\n        if self.headers.get('If-None-Match') == ETAG:\n            self.send_response(304); self.send_header('ETag', ETAG)\n            self.send_header('Content-Length', '0'); self.end_headers(); return\n        self.send_response(200)\n        self.send_header('Content-Type', 'application/json')\n        self.send_header('Cache-Control', 'max-age=60')\n        self.send_header('ETag', ETAG)\n        self.send_header('Content-Length', str(len(BODY)))\n        self.end_headers(); self.wfile.write(BODY)\n\nsrv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H)\nthreading.Thread(target=srv.serve_forever, daemon=True).start()\nc = http.client.HTTPConnection('127.0.0.1', srv.server_address[1], timeout=5)\nfor path in ('/a', '/b', '/c'):\n    c.request('GET', path); r = c.getresponse(); r.read()\n    print(path, r.status, r.getheader('Cache-Control'))\n# → /a 200 max-age=60 (/b·/c 동일)\nc.request('GET', '/a', headers={'If-None-Match': ETAG}); r = c.getresponse()\nb = r.read(); print(\"조건부 GET\", r.status, len(b))   # → 조건부 GET 304 0\nprint('TCP 연결 수', len(conns))                     # → TCP 연결 수 1\nc.close(); srv.shutdown()\n~~~\n\n## 4. HTTP/2 프레임과 HPACK 정수 부호\n~~~python\nimport struct\n\ndef hpack_int(value, prefix_bits, first=0):\n    # RFC 7541 5.1 정수 표현: N비트 접두사에 안 들어가면 7비트씩 이어 붙임\n    limit = (1 << prefix_bits) - 1\n    if value < limit:\n        return bytes([first | value])\n    out, value = [first | limit], value - limit\n    while value >= 128:\n        out.append((value & 0x7F) | 0x80); value >>= 7\n    out.append(value)\n    return bytes(out)\n\nprint(hpack_int(10, 5).hex(), hpack_int(1337, 5).hex())   # → 0a 1f9a0a (RFC 7541 C.1 예시)\n# 정적 테이블 인덱스: :method GET=2, :path /=4, :scheme https=7 → 각 1바이트(0x80|idx)\nblock = hpack_int(2, 7, 0x80) + hpack_int(7, 7, 0x80) + hpack_int(4, 7, 0x80)\nprint(block.hex(), len(block), '바이트 vs 텍스트', len(b'GET / HTTP/1.1\\r\\n'))   # → 828784 3 바이트 vs 텍스트 16\n\ndef frame(ftype, flags, sid, payload):\n    # 9바이트 프레임 헤더: Length(24) | Type(8) | Flags(8) | R(1)+Stream ID(31)\n    return struct.pack('!I', len(payload))[1:] + struct.pack('!BBI', ftype, flags, sid & 0x7FFFFFFF) + payload\n\nTYPES = {0: 'DATA', 1: 'HEADERS'}\nwire = frame(1, 0x4, 1, block) + frame(1, 0x4, 3, block) + frame(0, 0x1, 3, b'hi') + frame(0, 0x1, 1, b'hello')\ni = 0\nwhile i < len(wire):\n    length = int.from_bytes(wire[i:i+3], 'big')\n    ftype, flags, sid = struct.unpack('!BBI', wire[i+3:i+9])\n    print(TYPES[ftype], 'stream', sid & 0x7FFFFFFF, 'flags', hex(flags), 'len', length)\n    i += 9 + length\n# → HEADERS stream 1 flags 0x4 len 3\n# → HEADERS stream 3 flags 0x4 len 3\n# → DATA stream 3 flags 0x1 len 2\n# → DATA stream 1 flags 0x1 len 5\nassert i == len(wire)\n~~~\n- 클라이언트 스트림은 홀수 ID, 0x4=END_HEADERS, 0x1=END_STREAM. 스트림 3이 1보다 먼저 끝남 = 다중화.\n\n## 5. 전송 계층 HOL: TCP vs QUIC\n~~~python\n# 스트림 A·B·C의 패킷이 번갈아 전송되고, 인덱스 2(A의 두 번째 패킷)가 손실\nRTT, GAP = 40, 1            # ms\npkts = [('A', 0), ('B', 0), ('A', 1), ('C', 0), ('B', 1), ('C', 1), ('A', 2), ('B', 2), ('C', 2)]\nLOST = 2\narrive = [i * GAP + RTT / 2 for i in range(len(pkts))]\narrive[LOST] += RTT + 10     # 손실 감지 후 재전송 도착 — 약 1 RTT + α 뒤\n\ndef finish(per_stream_order):\n    done = {}\n    for s in 'ABC':\n        idx = [i for i, p in enumerate(pkts) if p[0] == s]\n        if per_stream_order:   # QUIC/HTTP/3: 스트림별 순서만 지키면 됨\n            done[s] = max(arrive[i] for i in idx)\n        else:                  # TCP/HTTP/2: 바이트 스트림 전체가 순서대로 올라가야 함\n            done[s] = max(max(arrive[: i + 1]) for i in idx)\n    return done\n\nh2, h3 = finish(False), finish(True)\nfor s in 'ABC':\n    print(s, 'HTTP/2(TCP)', h2[s], 'ms | HTTP/3(QUIC)', h3[s], 'ms')\n# → A HTTP/2(TCP) 72.0 ms | HTTP/3(QUIC) 72.0 ms\n# → B HTTP/2(TCP) 72.0 ms | HTTP/3(QUIC) 27.0 ms\n# → C HTTP/2(TCP) 72.0 ms | HTTP/3(QUIC) 28.0 ms\nassert h3['B'] < h2['B'] and h3['A'] == h2['A']\n~~~\n\n## 6. REST·gRPC와 실무 연결\n- REST는 자원(URI)+표준 메서드로 캐시 친화적이고, gRPC는 HTTP/2 위 Protobuf·양방향 스트리밍·트레일러(grpc-status)를 써서 L7 프록시가 HTTP/2를 끝까지 지원해야 한다.\n- 쿠버네티스: Ingress는 기능을 애노테이션에 의존했고, Gateway API(v1.0 GA 2023.10)는 Gateway·HTTPRoute·GRPCRoute로 운영자·개발자 역할을 나눈다. Ingress NGINX는 2026.3 유지보수 종료로 Gateway API 이전이 권고되었다.\n- 장기 연결 HTTP/2·gRPC는 L4 LB에서 한 파드에 고정되어 쏠린다 → L7 요청 단위 분산.\n\n> 기술사 포인트: \"HOL을 어느 계층에서 누가 해소했나\"(1.1 파이프라이닝 → 2 스트림 → 3 QUIC)를 축으로 비교표를 그리고, 헤더 압축이 전송 순서 가정에 묶여 HPACK→QPACK이 된 이유까지 쓰면 변별력이 생긴다.",
 "sum": "HTTP는 의미론(RFC 9110)은 그대로 두고 표현과 전송을 바꾸며 진화했다. 1.1은 지속 연결로 연결 비용을, 2는 이진 프레이밍·스트림 다중화·HPACK으로 응용 계층 HOL을, 3은 QUIC으로 전송 계층 HOL과 연결 수립 지연을 줄였다. 캐싱(Cache-Control·ETag·304)과 멱등성은 버전과 무관하게 성능·신뢰성의 기반이다.",
 "essay": {
  "q": "HTTP 프로토콜의 진화에 대하여 가. HTTP/1.1, HTTP/2, HTTP/3의 구조 비교 나. HOL 블로킹 문제와 각 버전의 해결 방식 다. 대규모 서비스에서 HTTP/3 도입 시 고려사항",
  "intro": "웹 트래픽이 수십 개 객체를 동시에 받는 형태로 바뀌면서, HTTP는 의미론을 유지한 채 연결 재사용→다중화→전송 계층 교체 순으로 지연을 줄여 왔다.",
  "body": [
   "버전별 구조 비교표: 전송(TCP/TLS/QUIC), 텍스트 vs 이진 프레임, 다중화, 헤더 압축(HPACK·QPACK), 연결 수립 RTT, 발견(ALPN·Alt-Svc·HTTPS RR)",
   "HOL 블로킹: 1.1 파이프라이닝의 응용 계층 HOL → 2의 스트림 다중화로 해소하나 TCP 손실 시 전송 계층 HOL 잔존 → 3의 스트림별 독립 전달, QPACK이 필요한 이유",
   "도입 고려사항: UDP 443 방화벽·미들박스 차단과 TCP 폴백, 사용자 공간 처리로 인한 CPU 증가(GSO·GRO로 완화), L4 LB의 연결 ID 기반 라우팅, 0-RTT 재전송 공격(멱등 요청만 허용), 관측성(암호화 헤더로 패킷 분석 어려움)",
   "운영 연결: 캐싱 헤더·103 Early Hints, Rapid Reset 같은 다중화 악용 대응(스트림 수·리셋 빈도 제한), 쿠버네티스 Gateway API로의 이전"
  ],
  "concl": "HTTP/3는 손실·이동이 많은 모바일 환경에서 이득이 크지만 만능이 아니므로, TCP 폴백과 관측성 확보를 전제로 엣지(CDN·LB)부터 단계적으로 도입하는 것이 바람직하다.",
  "kw": [
   "무상태",
   "지속 연결",
   "HOL 블로킹",
   "이진 프레이밍",
   "스트림 다중화",
   "HPACK",
   "QPACK",
   "QUIC",
   "0-RTT"
  ]
 },
 "rel": [
  "ip-udp-quic",
  "ip-tcp-connection",
  "ip-cdn"
 ]
},
{
 "id": "ip-cdn",
 "s": "ip",
 "area": "응용 서비스",
 "title": "CDN·애니캐스트·GSLB",
 "kw": [
  "오리진·엣지·POP",
  "계층 캐시(실드)",
  "캐시 키",
  "적중률·오프로드",
  "무효화(퍼지)",
  "애니캐스트",
  "GSLB",
  "헬스체크"
 ],
 "cues": [
  [
   "CDN의 구성 요소와 계층 캐시(tiered cache)의 목적은?",
   "오리진(원본 서버), 사용자 가까이 분산된 POP의 엣지 캐시, 엣지와 오리진 사이의 중간 계층(실드·부모 캐시), 요청 라우팅 시스템으로 구성된다. 계층 캐시는 여러 엣지의 미스를 실드 하나로 모아 오리진 요청을 줄인다(오프로드↑). 같은 객체를 각 엣지가 따로 가져가는 \"미스 폭풍\"과 오리진 과부하를 막는 것이 핵심이다."
  ],
  [
   "CDN 요청 라우팅 방식 세 가지와 장단점은?",
   "① DNS 기반: 권한 DNS가 리졸버 위치를 보고 가까운 POP의 IP를 응답. 세밀한 제어가 가능하나 리졸버 위치가 사용자와 다를 수 있고(EDNS Client Subnet으로 보완) TTL 때문에 전환이 느리다. ② 애니캐스트: 같은 IP를 여러 POP가 BGP로 광고해 라우팅이 가까운 POP로 보냄. 빠른 장애 우회·DDoS 분산이 장점, 부하 기준 세밀 제어는 어렵다. ③ HTTP 리다이렉트(302): 정확하지만 RTT가 추가되어 대용량 객체·동영상에 주로 쓴다."
  ],
  [
   "캐시 키란 무엇이며 적중률에 어떤 영향을 주나?",
   "캐시가 객체를 구분하는 식별자로 기본은 스킴+호스트+경로+쿼리 문자열이다. 추적용 쿼리(utm_*)나 쿠키·Vary 헤더를 키에 넣으면 같은 내용이 여러 사본으로 쪼개져 적중률이 떨어진다. 반대로 사용자별 응답을 키에서 빼면 다른 사용자에게 개인 정보가 노출되는 캐시 오염·기만(web cache deception) 사고가 난다. 키 정규화와 Cache-Control: private의 정확한 사용이 핵심이다."
  ],
  [
   "애니캐스트의 동작 원리와 한계는?",
   "여러 지점이 같은 프리픽스를 BGP로 광고하면 각 망은 BGP 최적 경로(AS 경로 길이 등) 기준으로 한 지점을 고른다(캐치먼트). 지점 장애 시 광고를 철회하면 DNS 변경 없이 수십 초 내 다른 지점으로 수렴한다. 한계: BGP는 지연·부하를 모르므로 가까운 POP가 아닐 수 있고, 경로 변화 중 TCP 연결이 다른 POP로 가면 끊긴다(상태 없는 DNS·UDP에 특히 적합). 루트 DNS·공개 리졸버가 대표 사례다."
  ],
  [
   "GSLB의 결정 요소와 L4/L7 로드밸런서와의 차이는?",
   "GSLB(Global Server Load Balancing)는 주로 DNS 응답으로 여러 데이터센터·리전 중 하나를 고른다. 결정 요소는 헬스체크(가용성), 지리 위치, 측정 지연(RTT), 가중치·용량, 장애 조치 우선순위다. L4/L7 LB가 한 사이트 안에서 연결·요청을 서버에 분배한다면 GSLB는 사이트 간 분배로 DR·지역 분산을 담당한다. DNS TTL과 리졸버 캐시 때문에 전환이 즉시 일어나지 않는 점이 한계다."
  ],
  [
   "캐시 무효화(invalidation) 방법과 고려사항은?",
   "① TTL 만료에 맡김(가장 단순, 일관성 지연) ② 퍼지(purge) API로 URL·와일드카드·태그(surrogate key) 단위 삭제 ③ 버전 붙인 URL(app.3f2a.js)로 사실상 무효화가 불필요하게 설계. 전 세계 POP 전파 시간, 퍼지 직후 오리진 쏠림(캐시 스탬피드), stale-while-revalidate로 만료 직후에도 옛 사본을 주며 백그라운드 갱신하는 기법을 고려한다."
  ]
 ],
 "notes": "## 1. 개념과 구조\n- CDN(Content Delivery Network): 콘텐츠를 사용자 가까운 POP(Point of Presence)에 캐시해 **지연↓·오리진 부하↓·가용성↑·DDoS 흡수**를 얻는다. 정적 객체뿐 아니라 동적 API 가속(엣지-오리진 간 최적 경로·연결 재사용), TLS 종료, WAF, 엣지 컴퓨팅까지 담당한다.\n\n~~~text\n사용자 ─(애니캐스트/DNS)→ 엣지 POP 캐시 ─미스→ 실드(부모) 캐시 ─미스→ 오리진\n                              │ 적중                 │ 적중\n                              └→ 즉시 응답            └→ 엣지 채움 후 응답\n~~~\n\n| 요청 라우팅 | 원리 | 전환 속도 | 정밀도 | 주 용도 |\n|---|---|---|---|---|\n| DNS 기반 | 리졸버 위치·부하로 IP 응답 | TTL에 좌우(수십 초~분) | 높음(ECS 보완) | 범용 CDN·GSLB |\n| 애니캐스트 | 같은 IP를 여러 POP가 BGP 광고 | BGP 수렴(수 초~수십 초) | 낮음(BGP 경로 기준) | DNS·DDoS 방어·엣지 진입 |\n| HTTP 리다이렉트 | 302로 최적 서버 지정 | 요청 단위 | 매우 높음 | 동영상·대용량 다운로드 |\n\n## 2. 적중률과 계층 캐시 시뮬레이션\n- 인기도가 지프(Zipf) 분포면 소수 객체가 요청 대부분을 차지해 작은 캐시로도 높은 적중률을 얻지만, 꼬리(롱테일)가 길수록 용량 대비 이득이 체감한다.\n\n~~~python\nimport random\nfrom collections import OrderedDict\nrandom.seed(7)\n\nN_OBJ, N_REQ = 10_000, 200_000\nw = [1 / (k ** 0.9) for k in range(1, N_OBJ + 1)]       # 지프(s=0.9) 인기도\nreqs = random.choices(range(N_OBJ), weights=w, k=N_REQ)\n\nclass LRU:\n    def __init__(self, cap):\n        self.cap, self.d, self.hit, self.miss = cap, OrderedDict(), 0, 0\n    def get(self, k):\n        if k in self.d:\n            self.d.move_to_end(k); self.hit += 1; return True\n        self.miss += 1; self.d[k] = 1\n        if len(self.d) > self.cap:\n            self.d.popitem(last=False)\n        return False\n\nfor cap in (100, 500, 2000):\n    c = LRU(cap)\n    for r in reqs:\n        c.get(r)\n    print(f'엣지 용량 {cap:5d}개 ({cap / N_OBJ:4.0%}) → 적중률 {c.hit / N_REQ:.1%}')\n# → 엣지 용량   100개 (  1%) → 적중률 26.3%\n# → 엣지 용량   500개 (  5%) → 적중률 45.4%\n# → 엣지 용량  2000개 ( 20%) → 적중률 66.9%\n\n# 계층 캐시: 엣지 POP 4곳(각 500) + 공유 실드 1곳(2000)\nrandom.seed(8)\nedges, shield, origin = [LRU(500) for _ in range(4)], LRU(2000), 0\nfor r in reqs:\n    if not random.choice(edges).get(r) and not shield.get(r):\n        origin += 1\nprint(f'실드 없이 오리진 요청 ≈ 엣지 미스 합 {sum(e.miss for e in edges)}, 실드 사용 시 {origin}')\nprint(f'오리진 오프로드 {1 - origin / N_REQ:.1%}')\n# → 실드 없이 오리진 요청 ≈ 엣지 미스 합 108987, 실드 사용 시 67634\n# → 오리진 오프로드 66.2%\n~~~\n\n## 3. 애니캐스트 캐치먼트와 GSLB 결정\n~~~python\n# 애니캐스트: 203.0.113.0/24를 여러 POP가 광고 → 각 사용자 망은 AS 경로가 짧은 POP로\npaths = {   # 사용자 망 → {POP: AS 경로 길이}\n    'Seoul-ISP':  {'ICN': 1, 'NRT': 2, 'LAX': 3},\n    'Tokyo-ISP':  {'ICN': 2, 'NRT': 1, 'LAX': 3},\n    'Austin-ISP': {'ICN': 4, 'NRT': 3, 'LAX': 2},\n}\ndef catchment(up):\n    return {isp: min((l, pop) for pop, l in m.items() if pop in up)[1] for isp, m in paths.items()}\n\nprint(catchment({'ICN', 'NRT', 'LAX'}))\n# → {'Seoul-ISP': 'ICN', 'Tokyo-ISP': 'NRT', 'Austin-ISP': 'LAX'}\nprint(catchment({'NRT', 'LAX'}))     # ICN 장애 → 광고 철회, DNS 변경 없이 우회\n# → {'Seoul-ISP': 'NRT', 'Tokyo-ISP': 'NRT', 'Austin-ISP': 'LAX'}\n\n# GSLB: 헬스체크 통과 + RTT 상한 내 사이트를 가중치 비율로 응답\nsites = {'us-east': (120, 3, True), 'us-west': (35, 1, True), 'ap-ne': (180, 2, False)}  # (RTT ms, 가중치, 정상)\ndef gslb(max_rtt):\n    ok = {s: v for s, v in sites.items() if v[2] and v[0] <= max_rtt}\n    tot = sum(v[1] for v in ok.values())\n    return {s: round(v[1] / tot, 2) for s, v in ok.items()}\nprint(gslb(200), gslb(50))   # → {'us-east': 0.75, 'us-west': 0.25} {'us-west': 1.0}\n~~~\n\n## 4. 신선도와 Age 계산(RFC 9111)\n- 공유 캐시는 s-maxage를 max-age보다 우선한다. CDN 전용 지시는 CDN-Cache-Control(RFC 9213)로 분리할 수 있다.\n\n~~~python\ndef freshness(cc, shared=True):\n    d = dict(p.strip().split('=') if '=' in p else (p.strip(), '') for p in cc.split(','))\n    if 'no-store' in d:\n        return None\n    if shared and 's-maxage' in d:\n        return int(d['s-maxage'])\n    return int(d.get('max-age', 0))\n\ndef current_age(date_value, age_value, request_time, response_time, now):   # RFC 9111 4.2.3\n    apparent_age = max(0, response_time - date_value)\n    corrected_age_value = age_value + (response_time - request_time)\n    corrected_initial_age = max(apparent_age, corrected_age_value)\n    return corrected_initial_age + (now - response_time)\n\ncc = 'public, max-age=60, s-maxage=300'\nlife = freshness(cc)\nage = current_age(date_value=1000, age_value=100, request_time=1001, response_time=1003, now=1153)\nprint(life, freshness(cc, shared=False), age, 'fresh' if age < life else 'stale')   # → 300 60 252 fresh\nage2 = current_age(1000, 100, 1001, 1003, 1203)\nprint(age2, 'fresh' if age2 < life else 'stale → 재검증')   # → 302 stale → 재검증\n~~~\n\n## 5. 장애 사례와 실무 연결\n- 2025.11.18 Cloudflare 장애: 데이터베이스(ClickHouse) 권한 변경으로 봇 관리 기능 파일의 행이 중복되어 크기가 약 2배가 되었고, 기능 수 상한(200)을 넘은 파일이 전 네트워크에 배포되어 프록시가 5xx를 반환했다(약 11:20~17:06 UTC). 교훈: **내부 생성 설정도 외부 입력처럼 검증**, 전역 동시 배포 대신 단계적 배포, 실패 시 마지막 정상본으로 동작(fail-safe).\n- 2021.10 Facebook 장애는 백본 작업 중 BGP 광고 철회로 권한 DNS(애니캐스트)까지 도달 불가가 된 사례 — 애니캐스트·BGP가 단일 장애 영역이 될 수 있다.\n- 쿠버네티스: 멀티 클러스터는 GSLB(Route 53·Cloud DNS 정책 등)로 리전 분산, 클러스터 안은 Gateway API·서비스 메시. 일관 해싱 기반 POP 내 캐시 분산은 알고리즘 사이트 참조.\n\n> 기술사 포인트: CDN 답안은 \"구조(엣지·실드·오리진) → 요청 라우팅 3방식 비교표 → 캐시 키·TTL·무효화 → 애니캐스트·GSLB의 장애 조치\"로 구성하고, 적중률·오프로드를 수치로 제시하면 설득력이 높다.",
 "sum": "CDN은 엣지 POP·실드·오리진의 계층 캐시와 요청 라우팅(DNS·애니캐스트·리다이렉트)으로 지연과 오리진 부하를 줄인다. 적중률은 캐시 키 정규화·TTL·무효화 전략이 좌우하고, 애니캐스트는 BGP 광고 철회로 빠른 장애 우회를, GSLB는 헬스체크·지연·가중치로 사이트 간 분산을 제공한다.",
 "essay": {
  "q": "글로벌 서비스의 콘텐츠 전송에 대하여 가. CDN의 구조와 요청 라우팅 방식 비교 나. 애니캐스트와 GSLB의 동작 원리 및 장애 조치 다. 캐시 적중률 향상과 무효화 전략",
  "intro": "사용자가 전 세계에 분산되고 트래픽이 급증하면서, 오리진 한 곳에서 응답하는 구조로는 지연·비용·가용성 요구를 만족할 수 없어 CDN과 전역 부하 분산이 필수가 되었다.",
  "body": [
   "CDN 구조(오리진·엣지 POP·실드 계층 캐시)와 요청 라우팅 3방식(DNS·애니캐스트·HTTP 리다이렉트) 비교표",
   "애니캐스트: 동일 프리픽스 BGP 광고, 캐치먼트, 광고 철회로 장애 우회, TCP 경로 변경 한계 / GSLB: 헬스체크·지리·RTT·가중치, DNS TTL 한계",
   "적중률: 지프 분포, 캐시 키 정규화(쿼리·쿠키·Vary), 계층 캐시 오프로드, s-maxage·stale-while-revalidate / 무효화: TTL·퍼지·태그·버전 URL",
   "장애 교훈: 설정 파일 검증·단계적 배포·fail-safe, BGP 철회로 DNS까지 불통된 사례"
  ],
  "concl": "CDN은 성능 장치이면서 동시에 거대한 단일 장애 영역이므로, 멀티 CDN·GSLB 장애 조치와 설정 변경의 단계적 배포를 함께 설계해야 한다.",
  "kw": [
   "POP",
   "실드",
   "캐시 키",
   "적중률",
   "애니캐스트",
   "BGP",
   "GSLB",
   "헬스체크",
   "퍼지"
  ]
 },
 "rel": [
  "ip-bgp",
  "ip-dhcp-dns",
  "ip-http"
 ]
},
{
 "id": "ip-realtime",
 "s": "ip",
 "area": "응용 서비스",
 "title": "실시간 멀티미디어 통신: RTP·SIP·WebRTC·스트리밍",
 "kw": [
  "RTP/RTCP",
  "지터·지터 버퍼",
  "SIP·SDP",
  "ICE·STUN·TURN",
  "DTLS-SRTP",
  "HLS·DASH·CMAF",
  "WHIP",
  "MoQ"
 ],
 "cues": [
  [
   "실시간 대화형 트래픽의 품질 요건과 대표 수치는?",
   "지연·지터·손실이 핵심이다. ITU-T G.114는 단방향 입-귀 지연 150 ms 이하를 대부분의 응용에서 만족스러운 범위로 권고하고, 400 ms를 넘으면 대화가 어렵다. 지터는 지터 버퍼로 흡수하되 버퍼만큼 지연이 늘고, 손실은 코덱의 손실 은닉(PLC)·FEC로 1~수 % 수준까지 견딘다. TCP 재전송은 지연을 키워 부적합하므로 UDP 위 RTP를 쓴다."
  ],
  [
   "RTP 헤더의 주요 필드와 각각의 용도는?",
   "고정 12바이트: V(2비트, 값 2)·P·X·CC·M(마커)·PT(페이로드 타입 7비트)·시퀀스 번호(16비트, 손실·순서 검출)·타임스탬프(32비트, 샘플링 클록 단위로 재생 시점·지터 계산)·SSRC(32비트, 송신원 식별) + CSRC 목록. 시퀀스는 패킷마다 1씩, 타임스탬프는 미디어 시간만큼 증가(48 kHz Opus 20 ms면 960)한다는 차이가 중요하다."
  ],
  [
   "RTCP의 역할과 RFC 3550 지터 계산식은?",
   "RTCP는 RTP와 짝을 이루는 제어 프로토콜로 SR(송신자 보고: NTP·RTP 타임스탬프 대응, 송신량), RR(수신자 보고: 손실률·누적 손실·지터·LSR/DLSR로 RTT 계산), SDES(CNAME), BYE를 보낸다. 대역폭은 세션의 5% 이내로 제한한다. 지터는 연속 두 패킷의 전송 시간 차 D = (Rj−Ri)−(Sj−Si)에 대해 J ← J + (|D|−J)/16 으로 지수 평활한다."
  ],
  [
   "SIP 세션 수립 절차와 SDP의 역할은?",
   "SIP(RFC 3261)는 텍스트 기반 신호 프로토콜이다. UA가 REGISTER로 등록기에 위치를 알리고, 호 수립은 INVITE → 100 Trying → 180 Ringing → 200 OK → ACK의 3-way, 종료는 BYE/200 OK다. 프록시는 신호만 중계하고 미디어(RTP)는 단말 간 직접 흐른다. SDP(RFC 8866)는 INVITE·200 OK 본문에 실려 IP·포트·코덱·방향을 제안·응답(offer/answer)한다."
  ],
  [
   "WebRTC의 구성 요소와 NAT 통과 방법은?",
   "브라우저 내장 실시간 통신으로 ① 신호(표준 없음, 보통 WebSocket으로 SDP 교환) ② ICE(RFC 8445): 호스트·서버 반사(STUN)·중계(TURN) 후보를 모아 연결성 검사 후 최적 쌍 선택 ③ DTLS-SRTP: DTLS 핸드셰이크로 키를 만들어 SRTP로 미디어 암호화(필수) ④ SCTP over DTLS 데이터 채널 ⑤ 혼잡 제어(GCC 등)·대역폭 추정. 대칭형 NAT 등으로 직접 연결이 안 되면 TURN 중계로 간다."
  ],
  [
   "HLS·DASH·CMAF의 원리와 저지연 변형은?",
   "HTTP 적응형 스트리밍은 영상을 여러 비트레이트로 인코딩해 수 초 단위 세그먼트로 자르고, 플레이리스트(HLS m3u8)·MPD(DASH)를 보고 플레이어가 대역폭에 맞춰 세그먼트를 고른다(ABR). CDN 캐시를 그대로 쓰는 대신 지연이 수십 초까지 생긴다. CMAF는 fMP4 공통 포맷으로 HLS·DASH 세그먼트를 공유하고, 청크 단위 전송(CMAF 청크, LL-HLS 부분 세그먼트, LL-DASH)으로 지연을 수 초로 줄인다."
  ]
 ],
 "notes": "## 1. 실시간 트래픽의 요건\n- 대화형(VoIP·화상회의): 단방향 150 ms 이하(ITU-T G.114 권고), 지터 흡수, 손실 1~3% 내외까지 코덱 PLC·FEC로 은닉. **재전송보다 적시성**이 중요해 UDP 위 RTP를 쓴다.\n- 지연 예산 = 인코딩·패킷화(20 ms 프레임) + 네트워크(전파·큐잉) + 지터 버퍼 + 디코딩. 버퍼를 키우면 늦게 와서 버리는 손실(late loss)은 줄고 지연은 늘어난다 = 핵심 트레이드오프.\n\n| 프로토콜 | 계층·역할 | 표준 |\n|---|---|---|\n| RTP / RTCP | 미디어 전달 / 품질 보고·동기 | RFC 3550 |\n| SRTP | RTP 암호화·무결성 | RFC 3711 |\n| SIP / SDP | 세션 신호 / 미디어 기술(offer/answer) | RFC 3261 / RFC 8866 |\n| ICE·STUN·TURN | NAT 통과 후보 수집·검사·중계 | RFC 8445·8489·8656 |\n| WebRTC | 브라우저 실시간 통신 묶음 | W3C 권고(2021), RFC 8825 계열 |\n| WHIP | WebRTC 송출(ingest)을 HTTP로 신호 | RFC 9725(2025) |\n| HLS / DASH / CMAF | HTTP 적응형 스트리밍 / 공통 포맷 | RFC 8216 / ISO/IEC 23009-1 / 23000-19 |\n\n## 2. RTP 헤더와 대역폭 계산\n~~~text\n 0               1               2               3\n|V=2|P|X| CC   |M|     PT      |       sequence number         |\n|                           timestamp                           |\n|            synchronization source (SSRC) identifier          |\n~~~\n\n~~~python\nimport struct\n\ndef rtp_pack(seq, ts, ssrc, pt=111, marker=0, payload=b''):\n    b0 = (2 << 6)                      # V=2, P=0, X=0, CC=0\n    b1 = (marker << 7) | pt\n    return struct.pack('!BBHII', b0, b1, seq & 0xFFFF, ts & 0xFFFFFFFF, ssrc) + payload\n\ndef rtp_parse(p):\n    b0, b1, seq, ts, ssrc = struct.unpack('!BBHII', p[:12])\n    return dict(V=b0 >> 6, CC=b0 & 0x0F, M=b1 >> 7, PT=b1 & 0x7F, seq=seq, ts=ts, ssrc=hex(ssrc))\n\n# Opus 48 kHz, 20 ms 프레임 → 타임스탬프 증가 = 48000 × 0.02 = 960\npkts = [rtp_pack(65534 + i, 3_000_000 + 960 * i, 0x1234ABCD, payload=b'x' * 80) for i in range(3)]\nprint(pkts[0][:12].hex())   # → 806ffffe002dc6c01234abcd\nfor p in pkts:\n    h = rtp_parse(p); print(h['seq'], h['ts'], h['PT'])\n# → 65534 3000000 111\n# → 65535 3000960 111\n# → 0 3001920 111\ndef newer(a, b):            # 16비트 시퀀스 랩어라운드 고려한 순서 판정\n    return 0 < ((a - b) & 0xFFFF) < 0x8000\nprint(newer(0, 65535), newer(65535, 0))   # → True False\n\n# G.711(64 kbit/s), 20 ms 패킷화: 페이로드 160 B + RTP 12 + UDP 8 + IPv4 20 = 200 B, 50 pps\nip_kbps = 200 * 8 * 50 / 1000\neth_kbps = (200 + 18 + 20) * 8 * 50 / 1000     # 이더넷 헤더·FCS 18 + 프리앰블·IFG 20\nprint(ip_kbps, eth_kbps)   # → 80.0 95.2\n~~~\n- 64 kbit/s 코덱이 IP에서 80, 이더넷 선로에서 95.2 kbit/s → 헤더 오버헤드가 크므로 회선 설계·QoS 대역 예약 시 반드시 반영(cRTP·ROHC로 헤더 압축 가능).\n\n## 3. 지터 추정과 지터 버퍼\n~~~python\nimport random\nrandom.seed(42)\n# 20 ms마다 송신, 지연 = 30 ms 기본 + 지수분포 큐잉(평균 8 ms) — RFC 3550 6.4.1\nCLOCK = 8000                         # 8 kHz 타임스탬프 단위\nsend = [i * 0.020 for i in range(500)]\ndelay = [0.030 + random.expovariate(1 / 0.008) for _ in send]\narr = [s + d for s, d in zip(send, delay)]\n\nJ, prev = 0.0, None\nfor s, a in zip(send, arr):\n    transit = a * CLOCK - s * CLOCK              # R − S (타임스탬프 단위)\n    if prev is not None:\n        J += (abs(transit - prev) - J) / 16      # J ← J + (|D| − J)/16\n    prev = transit\nprint(f'RTCP 지터 ≈ {J:.0f} 단위 = {J / CLOCK * 1000:.1f} ms')   # → RTCP 지터 ≈ 39 단위 = 4.9 ms\n\n# 고정 지터 버퍼: 재생 지연을 키우면 늦은 손실↓, 지연↑\nfor buf_ms in (10, 20, 40, 60):\n    base = arr[0] + buf_ms / 1000\n    late = sum(a > base + s for s, a in zip(send, arr))\n    print(f'버퍼 {buf_ms:2d} ms → 버림 {late / len(send):5.1%}, 네트워크+버퍼 ≈ {(arr[0] - send[0]) * 1000 + buf_ms:.0f} ms')\n# → 버퍼 10 ms → 버림 11.0%, 네트워크+버퍼 ≈ 48 ms\n# → 버퍼 20 ms → 버림  3.2%, 네트워크+버퍼 ≈ 58 ms\n# → 버퍼 40 ms → 버림  0.4%, 네트워크+버퍼 ≈ 78 ms\n# → 버퍼 60 ms → 버림  0.0%, 네트워크+버퍼 ≈ 98 ms\n~~~\n- 실제 단말은 RTCP 지터·손실을 보고 버퍼 크기를 동적으로 조절하는 적응형 지터 버퍼를 쓴다(WebRTC NetEQ 등).\n\n## 4. 신호: SIP와 WebRTC\n- SIP 호 수립: INVITE(SDP offer) → 100 Trying → 180 Ringing → 200 OK(SDP answer) → ACK → RTP 양방향 → BYE / 200 OK. IMS(VoLTE·VoNR)도 SIP 기반이다.\n- WebRTC: 신호는 응용이 자유롭게(WebSocket 등) 구현하고, 표준은 미디어·보안·NAT 통과를 정한다. 다자간은 메시(P2P, 인원 증가 시 업링크 폭증) → SFU(선택적 전달, 오늘날 주류, 사이멀캐스트·SVC) → MCU(서버 믹싱, CPU 부담) 순으로 서버 역할이 커진다.\n- NAT 통과·TURN 상세는 NAT 주제 참조. 보안(DTLS 키 교환 상세)은 정보보안 사이트 참조.\n\n## 5. 스트리밍과 최신 동향\n| 방식 | 전송 | 지연(대략) | 확장성 |\n|---|---|---|---|\n| WebRTC | UDP(SRTP) | 1초 미만 | SFU 서버 필요, 비용 높음 |\n| LL-HLS·LL-DASH(CMAF 청크) | HTTP(TCP/QUIC) | 수 초 | CDN 캐시 그대로 활용 |\n| 일반 HLS·DASH | HTTP | 수십 초까지 | 매우 높음 |\n\n- WHIP(RFC 9725, 2025.3): OBS 같은 인코더가 HTTP POST 한 번으로 SDP를 교환해 WebRTC로 송출. 재생 측 WHEP는 2026.10 기준 IESG 검토 중인 초안(draft-ietf-wish-whep-05)이다.\n- MoQ(Media over QUIC): IETF moq WG에서 QUIC·WebTransport 위 발행-구독 미디어 전송을 표준화 중. 2026.11 기준 draft-ietf-moq-transport-23으로 아직 RFC가 아니다. \"WebRTC의 저지연 + HLS의 CDN 확장성\"을 동시에 노린다.\n\n> 기술사 포인트: 실시간 통신은 \"지연·지터·손실 요건 → RTP/RTCP(헤더·지터식) → 신호(SIP·SDP / WebRTC ICE) → 버퍼 크기와 지연의 트레이드오프\" 순으로 쓰고, 대역폭 계산(80 kbit/s)과 스트리밍 방식 지연 비교표를 넣으면 좋다.",
 "sum": "실시간 통신은 적시성이 중요해 UDP 위 RTP로 미디어를, RTCP로 손실·지터·RTT를 보고하며, 지터 버퍼로 지연과 손실을 맞바꾼다. SIP·SDP나 WebRTC(ICE·DTLS-SRTP)가 세션과 NAT 통과를 맡고, 대규모 배포는 HTTP 적응형 스트리밍(HLS·DASH·CMAF)과 저지연 변형, WHIP·MoQ 같은 새 표준으로 진화하고 있다.",
 "essay": {
  "q": "실시간 멀티미디어 통신에 대하여 가. RTP/RTCP의 구조와 지터 처리 방식 나. SIP와 WebRTC의 세션 수립 및 NAT 통과 절차 다. 라이브 스트리밍의 저지연화 기술 비교",
  "intro": "화상회의·라이브 커머스·클라우드 게임처럼 지연에 민감한 서비스가 늘면서, 재전송 중심의 TCP와 다른 실시간 전달 체계와 지연-확장성 트레이드오프 설계가 중요해졌다.",
  "body": [
   "RTP 헤더(PT·시퀀스·타임스탬프·SSRC)와 RTCP SR/RR, RFC 3550 지터식 J ← J + (|D|−J)/16, 적응형 지터 버퍼와 지연-손실 트레이드오프",
   "SIP: REGISTER, INVITE/180/200/ACK, SDP offer/answer / WebRTC: 신호 + ICE 후보(호스트·STUN·TURN) 연결성 검사, DTLS-SRTP, SFU 구조",
   "스트리밍: HLS·DASH ABR, CMAF 공통 포맷과 청크 전송(LL-HLS·LL-DASH), WebRTC·WHIP, MoQ 동향, 지연·확장성 비교표",
   "QoS 연계: 음성 EF 마킹, 헤더 오버헤드를 반영한 대역 계산(G.711 80 kbit/s)"
  ],
  "concl": "서비스의 지연 목표(1초 미만·수 초·수십 초)에 따라 WebRTC·저지연 HTTP 스트리밍·일반 스트리밍을 혼합하고, 측정(RTCP·플레이어 지표)에 기반해 버퍼와 비트레이트를 동적으로 조절해야 한다.",
  "kw": [
   "RTP",
   "RTCP",
   "지터 버퍼",
   "SIP",
   "SDP",
   "ICE",
   "DTLS-SRTP",
   "CMAF",
   "MoQ"
  ]
 },
 "rel": [
  "ip-udp-quic",
  "ip-nat",
  "ad-qos"
 ]
},
{
 "id": "ip-socket",
 "s": "ip",
 "area": "응용 서비스",
 "title": "소켓 프로그래밍과 네트워크 I/O 모델",
 "kw": [
  "소켓 API",
  "블로킹·논블로킹",
  "I/O 다중화",
  "epoll",
  "io_uring",
  "C10K",
  "리액터·프로액터",
  "커널 우회"
 ],
 "cues": [
  [
   "TCP 서버·클라이언트의 소켓 API 호출 순서와 각 호출의 커널 동작은?",
   "서버: socket() → bind(주소·포트) → listen(backlog) → accept() 반복 → recv/send → close. 클라이언트: socket() → connect()(이때 3-way handshake) → send/recv → close. listen 후 커널이 핸드셰이크를 완료한 연결을 accept 큐에 쌓고, accept()는 그중 하나를 새 소켓으로 꺼낸다. 큐가 넘치면 SYN이 버려지거나 리셋되므로 backlog와 net.core.somaxconn을 함께 본다."
  ],
  [
   "TCP 소켓과 UDP 소켓의 프로그래밍 차이는?",
   "TCP는 연결형 바이트 스트림이라 메시지 경계가 없다. send 세 번이 recv 한 번에 합쳐지거나 쪼개질 수 있으므로 길이 접두사·구분자 같은 응용 프레이밍이 필요하다. UDP는 비연결형 데이터그램이라 sendto/recvfrom 단위로 경계가 보존되지만 손실·중복·순서 바뀜을 응용이 처리해야 한다. UDP는 accept가 없어 소켓 하나로 여러 상대를 상대한다."
  ],
  [
   "다섯 가지 I/O 모델(Stevens 분류)은?",
   "① 블로킹 I/O: 데이터가 올 때까지 스레드가 잠듦 ② 논블로킹 I/O: 즉시 EAGAIN을 돌려받고 반복 확인(바쁜 대기) ③ I/O 다중화: select·poll·epoll로 여러 fd 중 준비된 것을 기다린 뒤 읽음 ④ 신호 구동(SIGIO) ⑤ 비동기 I/O: 작업을 맡기고 완료를 통지받음(POSIX AIO, io_uring, Windows IOCP). ①~④는 준비 통지 후 복사 단계에서 여전히 블로킹되는 동기 I/O, ⑤만 복사까지 커널이 끝낸 뒤 알린다."
  ],
  [
   "select·poll·epoll의 차이와 epoll이 확장성이 좋은 이유는?",
   "select는 fd 비트맵(FD_SETSIZE 보통 1024 제한)을, poll은 배열을 호출마다 커널에 복사하고 전부 훑어 O(n)이다. epoll은 epoll_ctl로 관심 fd를 커널에 한 번 등록하고, 준비된 fd만 ready 리스트에 올려 epoll_wait가 그것만 돌려주므로 대기 비용이 준비된 fd 수에 비례한다. 레벨 트리거(기본)와 에지 트리거(EPOLLET, 버퍼를 EAGAIN까지 비워야 함)를 지원한다. BSD 계열의 같은 역할은 kqueue다."
  ],
  [
   "C10K 문제와 리액터·프로액터 패턴은?",
   "C10K는 서버 한 대로 동시 연결 1만 개를 처리하는 문제(1999년 Dan Kegel 제기)로, 연결당 스레드 모델의 스택 메모리·문맥 교환 비용이 한계였다. 해법은 이벤트 루프다. 리액터는 준비 통지(epoll)를 받아 핸들러가 직접 읽고 쓴다(nginx, Node.js, Python asyncio). 프로액터는 비동기 작업을 맡기고 완료 이벤트로 핸들러를 부른다(IOCP, io_uring). 오늘날은 C10M과 커널 우회 논의로 이어졌다."
  ],
  [
   "리눅스 수신 경로(NIC→소켓)와 제로카피·커널 우회 기술은?",
   "NIC가 DMA로 링 버퍼에 쓰고 인터럽트를 올리면, NAPI가 인터럽트를 끄고 softirq에서 폴링으로 묶음 처리한다. 이어 GRO 병합, IP·TCP 처리를 거쳐 소켓 수신 버퍼(sk_buff)에 넣고 recv() 때 사용자 공간으로 복사한다. 복사·문맥 교환을 줄이려고 sendfile·MSG_ZEROCOPY·io_uring 제로카피 수신(리눅스 6.15)을 쓰고, 극단적으로는 DPDK(사용자 공간 폴링 드라이버)·AF_XDP·XDP로 커널 스택을 우회한다."
  ]
 ],
 "notes": "## 1. 소켓 API와 커널 객체\n- 소켓은 (프로토콜, 로컬 IP:포트, 원격 IP:포트) 5-튜플로 식별되는 커널 통신 끝점이고, 사용자에게는 파일 디스크립터(fd)로 보인다.\n\n~~~text\n서버: socket → bind → listen ──(SYN 큐 → 핸드셰이크 완료 → accept 큐)── accept → recv/send → close\n클라: socket ───────────────── connect(3-way handshake) ─────────────── send/recv → close(FIN)\n수신 경로: NIC DMA → RX 링 → IRQ → NAPI 폴링(softirq) → GRO → IP → TCP → 소켓 수신 버퍼 → recv() 복사\n~~~\n\n- 주요 옵션: SO_REUSEADDR(TIME_WAIT 중 재바인드), SO_REUSEPORT(리눅스 3.9+, 여러 프로세스가 같은 포트를 나눠 accept → 코어별 분산), TCP_NODELAY(네이글 끔, 지연 민감 RPC), SO_RCVBUF/SO_SNDBUF(BDP에 맞춤), SO_KEEPALIVE.\n\n## 2. I/O 모델 비교\n| 모델 | 대기 방식 | 데이터 복사 | 예 | 확장성 |\n|---|---|---|---|---|\n| 블로킹 | 스레드가 잠듦 | 동기 | 연결당 스레드 | 낮음(스레드 비용) |\n| 논블로킹 | EAGAIN 반복 확인 | 동기 | 단독 사용 드묾 | CPU 낭비 |\n| 다중화(select·poll) | fd 집합 전체 O(n) 검사 | 동기 | 레거시 서버 | 중간 |\n| 다중화(epoll·kqueue) | 준비된 fd만 O(준비 수) | 동기 | nginx, Node.js, asyncio | 높음 |\n| 비동기(io_uring·IOCP) | 제출 큐/완료 큐 | 커널이 완료 | 고성능 스토리지·프록시 | 매우 높음, 시스템 콜↓ |\n\n- io_uring(리눅스 5.1, 2019): 사용자-커널 공유 링 두 개(SQ·CQ)로 여러 작업을 한 번의 시스템 콜(또는 SQPOLL로 0회)에 제출. 공격 표면이 넓어 일부 환경(예: 컨테이너 기본 seccomp 프로파일)에서는 막혀 있는지 확인이 필요하다.\n\n## 3. 실험 ①: selectors(epoll) 리액터\n~~~python\nimport selectors, socket, threading\n\nsel = selectors.DefaultSelector()          # 리눅스에서는 EpollSelector\nlsock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\nlsock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)\nlsock.bind(('127.0.0.1', 0)); lsock.listen(128); lsock.setblocking(False)\nsel.register(lsock, selectors.EVENT_READ, data=None)\nport = lsock.getsockname()[1]\nstats = {'accept': 0, 'read': 0}\n\ndef serve(expected):\n    closed = 0\n    while closed < expected:\n        for key, _ in sel.select(timeout=5):\n            if key.data is None:                       # 리스닝 소켓 readable = accept 가능\n                conn, _ = key.fileobj.accept(); conn.setblocking(False)\n                sel.register(conn, selectors.EVENT_READ, data=b'')\n                stats['accept'] += 1\n            else:\n                data = key.fileobj.recv(4096); stats['read'] += 1\n                if data:\n                    key.fileobj.sendall(data.upper())   # 데모: 작은 응답이라 sendall로 충분\n                else:                                   # recv()==b'' → 상대가 FIN\n                    sel.unregister(key.fileobj); key.fileobj.close(); closed += 1\n\nN = 20\nt = threading.Thread(target=serve, args=(N,)); t.start()\nreplies = []\ndef client(i):\n    with socket.create_connection(('127.0.0.1', port), timeout=5) as s:\n        s.sendall(f'hello-{i}'.encode()); replies.append(s.recv(1024))\ncs = [threading.Thread(target=client, args=(i,)) for i in range(N)]\nfor c in cs: c.start()\nfor c in cs: c.join()\nt.join(timeout=10)\nprint(type(sel).__name__, '서버 스레드 1개가 처리한 연결', stats['accept'])   # → EpollSelector 서버 스레드 1개가 처리한 연결 20\nprint(sorted(replies)[:2])   # → [b'HELLO-0', b'HELLO-1']\nassert len(replies) == N and stats['read'] >= 2 * N\n~~~\n\n## 4. 실험 ②: asyncio로 동시 연결 500개\n~~~python\nimport asyncio, time\n\nasync def handle(reader, writer):\n    while data := await reader.readline():     # await 지점에서 이벤트 루프가 다른 연결로 전환\n        writer.write(data.upper()); await writer.drain()\n    writer.close(); await writer.wait_closed()\n\nasync def client(port, i):\n    r, w = await asyncio.open_connection('127.0.0.1', port)\n    await asyncio.sleep(0.05)                   # 느린 클라이언트 흉내\n    w.write(f'req-{i}\\n'.encode()); await w.drain()\n    line = await asyncio.wait_for(r.readline(), 5)\n    w.close(); await w.wait_closed()\n    return line\n\nasync def main():\n    srv = await asyncio.start_server(handle, '127.0.0.1', 0, backlog=1024)\n    port = srv.sockets[0].getsockname()[1]\n    t0 = time.perf_counter()\n    res = await asyncio.gather(*(client(port, i) for i in range(500)))\n    el = time.perf_counter() - t0\n    srv.close(); await srv.wait_closed()\n    print(len(res), res[0], res[-1])            # → 500 b'REQ-0\\n' b'REQ-499\\n'\n    print('직렬이면 ≥ 25 s, 동시 처리 시간 < 5 s:', el < 5)   # → 직렬이면 ≥ 25 s, 동시 처리 시간 < 5 s: True\n\nasyncio.run(main())\n~~~\n- 스레드 하나가 500개 연결 처리: 대기 50 ms × 500 = 25 s가 겹쳐 실행된다(예: 0.5초 안팎).\n\n## 5. 실험 ③: 바이트 스트림 vs 데이터그램\n~~~python\nimport socket, struct, time\n\nu_rx = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); u_rx.bind(('127.0.0.1', 0)); u_rx.settimeout(2)\nu_tx = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)\nfor m in (b'abc', b'defgh', b'ij'):\n    u_tx.sendto(m, u_rx.getsockname())\nprint('UDP', [u_rx.recv(4096) for _ in range(3)])   # → UDP [b'abc', b'defgh', b'ij']\n\nls = socket.socket(); ls.bind(('127.0.0.1', 0)); ls.listen(1)\ntx = socket.create_connection(ls.getsockname(), timeout=2); rx, _ = ls.accept(); rx.settimeout(2)\nfor m in (b'abc', b'defgh', b'ij'):\n    tx.sendall(struct.pack('!H', len(m)) + m)        # 2바이트 길이 + 본문\ntime.sleep(0.1); tx.close()\nbuf = b''\nwhile chunk := rx.recv(4096):\n    buf += chunk\nmsgs, i = [], 0\nwhile i < len(buf):\n    (n,) = struct.unpack('!H', buf[i:i + 2]); msgs.append(buf[i + 2:i + 2 + n]); i += 2 + n\nprint('TCP 받은 바이트', len(buf), '→ 프레임 복원', msgs)   # → TCP 받은 바이트 16 → 프레임 복원 [b'abc', b'defgh', b'ij']\n~~~\n\n## 6. 실무 연결·최신 동향\n- 쿠버네티스: kube-proxy·서비스 메시(엔보이)는 이벤트 루프 + 워커 스레드(코어당 루프) 구조이고, 고성능 CNI(Cilium)는 eBPF/XDP로 커널 경로를 단축한다. 대량 연결 서버는 ulimit -n(fd 수), somaxconn, 에페메럴 포트 범위, conntrack 테이블 크기를 함께 점검한다.\n- 제로카피: sendfile(파일→소켓), MSG_ZEROCOPY(송신), io_uring 제로카피 수신(리눅스 6.15, NIC의 헤더/데이터 분리·흐름 조종 필요).\n- 커널 우회: DPDK(폴링 모드 드라이버, 코어 전용), AF_XDP, RDMA. 성능은 높지만 커널 방화벽·관측 도구를 잃는 트레이드오프가 있다.\n\n> 기술사 포인트: I/O 모델은 \"대기 단계 / 복사 단계\"를 나눠 동기·비동기를 구분하는 그림이 핵심이다. select→epoll→io_uring을 시스템 콜·복사 횟수와 확장성 관점에서 비교하고, C10K 해법(이벤트 루프)과 커널 경로를 함께 쓴다.",
 "sum": "소켓 API는 socket·bind·listen·accept·connect로 커널 통신 끝점을 다루며, TCP는 경계 없는 바이트 스트림이라 응용 프레이밍이, UDP는 데이터그램이라 신뢰성 처리가 필요하다. 동시 연결 확장성은 연결당 스레드에서 epoll·kqueue 기반 이벤트 루프(리액터), io_uring·IOCP 기반 비동기(프로액터), 제로카피·커널 우회로 진화했다.",
 "essay": {
  "q": "고성능 네트워크 서버 설계에 대하여 가. 소켓 API 동작 절차와 TCP/UDP 소켓 차이 나. I/O 모델(블로킹·논블로킹·다중화·비동기) 비교와 epoll의 원리 다. C10K 이후 고성능화 기법(io_uring·제로카피·커널 우회)",
  "intro": "마이크로서비스와 실시간 서비스의 확산으로 서버 한 대가 수만~수십만 연결을 처리해야 하며, 연결당 스레드 모델의 한계를 넘는 I/O 모델 선택이 성능을 좌우한다.",
  "body": [
   "소켓 API 흐름(socket·bind·listen·accept·connect)과 SYN·accept 큐, TCP 바이트 스트림(프레이밍) vs UDP 데이터그램",
   "I/O 모델 5가지 비교표(대기·복사 단계), select·poll O(n) vs epoll O(준비 수), LT·ET, kqueue",
   "C10K와 이벤트 루프(리액터: nginx·asyncio / 프로액터: IOCP·io_uring), SO_REUSEPORT 멀티 코어 확장",
   "커널 경로(NIC→NAPI→GRO→TCP→소켓 버퍼)와 제로카피(sendfile·MSG_ZEROCOPY·io_uring zcrx), 커널 우회(DPDK·AF_XDP)의 장단점"
  ],
  "concl": "대부분의 서비스는 epoll 기반 이벤트 루프로 충분하고, 극단적 처리량이 필요한 구간에만 io_uring·커널 우회를 선택적으로 적용하되 보안·관측성 손실을 함께 평가해야 한다.",
  "kw": [
   "socket",
   "accept 큐",
   "바이트 스트림",
   "논블로킹",
   "epoll",
   "C10K",
   "리액터",
   "io_uring",
   "제로카피"
  ]
 },
 "rel": [
  "ip-tcp-connection",
  "ip-udp-quic",
  "ad-cloud-k8s-net"
 ]
}
);
