/* 네트워크 코넬 노트 데이터 (ip2) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ip-nat",
 "s": "ip",
 "area": "IP·주소",
 "title": "NAT와 NAT 통과",
 "kw": [
  "NAPT/PAT",
  "변환 테이블",
  "RFC 4787",
  "EIM·APDM",
  "CGNAT",
  "STUN·TURN·ICE",
  "홀 펀칭",
  "SNAT 포트 고갈"
 ],
 "cues": [
  [
   "정적 NAT·동적 NAT·NAPT(PAT)의 차이는?",
   "정적 NAT는 사설 IP 1개와 공인 IP 1개를 고정 1:1로 묶어 외부에서 먼저 들어오는 서버 공개에 쓴다. 동적 NAT는 공인 IP 풀에서 세션마다 1:1로 빌려 주므로 동시 사용자 수가 풀 크기로 제한된다. NAPT(PAT)는 (IP, 포트)를 함께 바꿔 공인 IP 1개를 수천 명이 공유하며, 공인 IP 1개당 이론상 약 64K 포트가 상한이다."
  ],
  [
   "RFC 4787은 NAT 동작을 어떤 두 축으로 분류하며 RFC 3489의 원뿔 분류와 어떻게 대응하는가?",
   "① 매핑(Mapping): 같은 내부 (IP, 포트)가 목적지가 달라도 같은 외부 포트를 쓰면 EIM(Endpoint-Independent), 목적지 (IP, 포트)마다 새 포트를 쓰면 APDM. ② 필터링(Filtering): 아무 외부 호스트나 허용(EIF), 보낸 적 있는 IP만(ADF), 보낸 적 있는 (IP, 포트)만(APDF). 대응: 전체 원뿔=EIM+EIF, 제한 원뿔=EIM+ADF, 포트 제한 원뿔=EIM+APDF, 대칭=APDM+APDF. RFC 4787은 UDP에 EIM을 필수(REQ-1)로 요구한다."
  ],
  [
   "UDP 홀 펀칭 절차와 대칭 NAT에서 실패하는 이유는?",
   "① 양쪽이 STUN 서버에 질의해 서버 반사(server-reflexive) 주소를 얻고 ② 시그널링으로 교환한 뒤 ③ 동시에 상대 반사 주소로 패킷을 보내 각자의 NAT에 매핑·필터 구멍을 연다. 대칭 NAT(APDM)는 상대에게 보낼 때 STUN 때와 다른 외부 포트를 새로 할당하므로 상대가 알고 있는 주소가 무효가 된다. 한쪽만 대칭이면 상대가 EIF·ADF일 때 역방향으로 성공할 수 있지만, 대칭×포트 제한·대칭×대칭은 TURN 중계가 필요하다."
  ],
  [
   "STUN·TURN·ICE의 역할 차이는?",
   "STUN(RFC 8489)은 \"외부에서 보이는 내 주소\"를 알려 주고 연결성 검사·keepalive에 쓰이는 경량 프로토콜이다. TURN(RFC 8656)은 공인 중계 서버가 relayed 주소를 할당해 미디어를 대신 전달하는 최후 수단으로 대역폭 비용이 든다. ICE(RFC 8445)는 host·server-reflexive·relayed 후보를 모아 우선순위를 매기고 후보 쌍마다 STUN 연결성 검사를 해 가장 좋은 경로를 고르는 프레임워크다."
  ],
  [
   "CGNAT(100.64.0.0/10)의 목적과 문제점은?",
   "통신사가 가입자 CPE와 CGN 사이에 RFC 6598 공유 주소 공간 100.64.0.0/10을 쓰고 공인 IP를 수십 가입자가 나눠 쓰게 하는 IPv4 고갈 대책이다(NAT444). 문제: ① 수사·법적 추적에 (공인 IP, 포트, 시각) 로그가 필요해 로그량 폭증 → 포트 블록 할당(PBA)으로 완화 ② IP 기반 차단·평판·지오로케이션 오작동 ③ 포트 수 제한으로 앱 장애 ④ 이중 NAT로 P2P·서버 운영 불가, ⑤ 헤어피닝·ALG 필요."
  ],
  [
   "클라우드 NAT 게이트웨이의 SNAT 포트 고갈은 왜 생기고 어떻게 대응하는가?",
   "SNAT는 (NAT IP, 포트)를 같은 목적지 (IP, 포트, 프로토콜)에 대해 중복 사용할 수 없으므로 한 외부 API로 짧은 연결을 폭증시키면 포트가 바닥난다(AWS: IP 1개당 목적지별 동시 55,000). 대응: ① NAT IP 추가(AWS 최대 8개) ② 커넥션 풀·keep-alive·HTTP/2로 재사용 ③ 목적지 분산 ④ GCP는 동적 포트 할당·VM당 최소 포트 조정 ⑤ 사설 엔드포인트(PrivateLink)로 NAT 우회 ⑥ IPv6 egress."
  ]
 ],
 "notes": "## 1. 정의와 등장 배경\n- NAT(Network Address Translation, RFC 3022)는 패킷이 경계를 지날 때 IP 주소(와 포트)를 바꿔 쓰고, 그 대응을 **변환 테이블(상태)** 에 기록해 응답을 되돌려 주는 기능이다. 사설 주소(RFC 1918)와 IPv4 고갈이 만든 현실적 타협이다.\n- 대가: 라우터가 L3·L4 헤더를 고치고 **상태를 보관**하므로 종단 간 원칙(end-to-end principle)이 깨진다. IP·TCP/UDP 체크섬 재계산, 페이로드에 주소를 싣는 프로토콜(FTP·SIP)은 ALG가 필요하다.\n\n## 2. NAT 유형\n| 유형 | 변환 | 방향 | 용도·한계 |\n|---|---|---|---|\n| 정적 NAT | 사설 IP ↔ 공인 IP 1:1 고정 | 양방향 | 서버 공개, 공인 IP 절약 없음 |\n| 동적 NAT | 풀에서 1:1 임대 | 내→외 시작 | 풀 크기 = 동시 사용자 상한 |\n| NAPT(PAT, 마스커레이드) | (IP, 포트) → (공인 IP, 포트) | 내→외 시작 | IP 1개당 약 64K 포트, 가정·기업·클라우드 기본 |\n| 포트 포워딩(DNAT) | 공인 포트 → 내부 (IP, 포트) | 외→내 | 서비스 공개, 쿠버네티스 NodePort |\n| NAT64(RFC 6146) | IPv6 ↔ IPv4 | v6→v4 시작 | IPv6 전용망의 v4 접근(전환 기술 주제 참고) |\n\n~~~python\nimport ipaddress\n\n# NAPT(PAT) 변환 테이블 시뮬레이션: 사설 (IP, 포트) → 공인 (IP, 포트)\nPUBLIC = '203.0.113.5'\ntable, reverse, next_port = {}, {}, 40000\n\ndef outbound(src, sport, dst, dport, proto='TCP'):\n    global next_port\n    key = (proto, src, sport)                  # EIM: 목적지와 무관하게 같은 매핑 재사용\n    if key not in table:\n        table[key] = next_port\n        reverse[(proto, next_port)] = (src, sport)\n        next_port += 1\n    return f'{src}:{sport} → {PUBLIC}:{table[key]} ⇒ {dst}:{dport}'\n\ndef inbound(pport, proto='TCP'):\n    return reverse.get((proto, pport), 'DROP (매핑 없음)')\n\nprint(outbound('192.168.0.10', 51000, '198.51.100.7', 443))\n# → 192.168.0.10:51000 → 203.0.113.5:40000 ⇒ 198.51.100.7:443\nprint(outbound('192.168.0.11', 51000, '198.51.100.7', 443))   # 같은 원 포트여도 구분\n# → 192.168.0.11:51000 → 203.0.113.5:40001 ⇒ 198.51.100.7:443\nprint(outbound('192.168.0.10', 51000, '192.0.2.9', 80))       # 같은 매핑 재사용(EIM)\n# → 192.168.0.10:51000 → 203.0.113.5:40000 ⇒ 192.0.2.9:80\nprint(inbound(40001))      # → ('192.168.0.11', 51000)\nprint(inbound(40999))      # → DROP (매핑 없음)\nfor net in ('192.168.0.0/16', '100.64.0.0/10', '8.8.8.0/24'):\n    n = ipaddress.ip_network(net)\n    print(net, n.is_private, n.is_global, n.num_addresses)\n# → 192.168.0.0/16 True False 65536\n# → 100.64.0.0/10 False False 4194304   (CGNAT 공유 주소: 사설도 전역도 아님)\n# → 8.8.8.0/24 False True 256\n~~~\n\n## 3. NAT 동작 분류 — 원뿔에서 RFC 4787로\n- RFC 3489(구 STUN)의 원뿔 분류는 매핑과 필터링을 한 이름에 섞어 실제 장비를 다 설명하지 못했다. RFC 4787(BCP 127, UDP)·RFC 5382(TCP)는 두 축으로 분리했다.\n\n| RFC 3489 이름 | 매핑 | 필터링 | 외부 호스트가 들어오려면 |\n|---|---|---|---|\n| 전체 원뿔(Full Cone) | EIM | EIF | 매핑만 있으면 누구나 |\n| 제한 원뿔(Restricted) | EIM | ADF | 내부가 그 IP로 보낸 적 있어야 |\n| 포트 제한 원뿔 | EIM | APDF | 그 (IP, 포트)로 보낸 적 있어야 |\n| 대칭(Symmetric) | APDM | APDF | 목적지마다 다른 외부 포트 |\n\n- 타이머 요구: UDP 매핑은 2분 미만으로 만료하면 안 되고 5분 이상 권고(RFC 4787 REQ-5), TCP established 유휴 타임아웃은 2시간 4분 이상(RFC 5382). 앱은 그보다 짧은 keepalive를 보낸다.\n- 아래는 매핑·필터 조합별 홀 펀칭 결과를 추적한 시뮬레이션이다(③은 ICE의 peer-reflexive 후보).\n\n~~~python\n# RFC 4787 매핑(EIM/APDM) × 필터링(EIF/APDF) 조합별 UDP 홀 펀칭 결과\nimport itertools\n\nclass NAT:\n    def __init__(self, ip, mapping, filtering):\n        self.ip, self.mapping, self.filtering = ip, mapping, filtering\n        self.maps, self.port, self.sent = {}, 50000, set()\n    def out(self, inner, remote):\n        key = inner if self.mapping == 'EIM' else (inner, remote)\n        if key not in self.maps:\n            self.maps[key] = self.port; self.port += 1\n        self.sent.add((key, remote))            # 매핑별 송신 기록 → 필터 판단\n        return (self.ip, self.maps[key])\n    def accept(self, ext, remote):              # ext: 패킷 목적지(공인 IP, 포트)\n        for key, p in self.maps.items():\n            if p == ext[1]:\n                return self.filtering == 'EIF' or (key, remote) in self.sent\n        return False\n\nSTUN = ('198.51.100.1', 3478)\ndef punch(ma, fa, mb, fb):\n    A, B = NAT('203.0.113.1', ma, fa), NAT('203.0.113.2', mb, fb)\n    a_seen, b_seen = A.out('a', STUN), B.out('b', STUN)   # ① STUN으로 서버 반사 주소 학습\n    a_src, b_src = A.out('a', b_seen), B.out('b', a_seen) # ② 서로 상대 반사 주소로 송신\n    ab = B.accept(b_seen, a_src)                         # A→B 통과?\n    ba = A.accept(a_seen, b_src)                         # B→A 통과?\n    if ba and not ab:                                    # ③ 받은 쪽이 관측한 출발지로 응답\n        ab = B.accept(b_src, A.out('a', b_src))          #    (ICE의 peer-reflexive 후보)\n    if ab and not ba:\n        ba = A.accept(a_src, B.out('b', a_src))\n    return ab and ba\n\nkinds = {('EIM', 'EIF'): '전체원뿔', ('EIM', 'APDF'): '포트제한', ('APDM', 'APDF'): '대칭'}\nfor x, y in itertools.combinations_with_replacement(kinds, 2):\n    print(f'{kinds[x]} × {kinds[y]} → {\"성공\" if punch(*x, *y) else \"실패 → TURN 중계\"}')\n# → 전체원뿔 × 전체원뿔 → 성공\n# → 전체원뿔 × 포트제한 → 성공\n# → 전체원뿔 × 대칭 → 성공\n# → 포트제한 × 포트제한 → 성공\n# → 포트제한 × 대칭 → 실패 → TURN 중계\n# → 대칭 × 대칭 → 실패 → TURN 중계\n~~~\n\n## 4. CGNAT와 NAT 통과\n- **CGNAT**: 통신사 NAT(NAT444). 가입자 측 주소로 RFC 6598의 100.64.0.0/10(약 419만 개)을 쓴다. 요구사항은 RFC 6888(RFC 4787·5382 행동 요구 준수, 가입자당 포트 상한, 헤어피닝 지원). 법적 추적용 로그 부담 때문에 가입자에게 포트 블록을 통째로 주는 PBA가 흔하다.\n- **NAT 통과**: STUN으로 반사 주소 학습 → 시그널링으로 후보 교환 → ICE가 후보 쌍 연결성 검사 → 직접 경로 실패 시 TURN 중계. WebRTC·게임·VoIP·Tailscale 같은 메시 VPN이 이 구조를 쓴다.\n- IPv6는 주소가 충분해 NAT가 필요 없지만 경계 방화벽(상태 기반 필터)은 그대로 필요하다. NAT의 \"보안\"은 사실 상태 필터의 부수 효과다. 접두사만 바꾸는 NPTv6(RFC 6296, 실험)가 있으나 권장되지 않는다.\n\n## 5. 실무 연결 — 클라우드 SNAT 포트 예산\n- AWS NAT 게이트웨이: IPv4 주소 1개당 고유 목적지(IP, 포트, 프로토콜)별 동시 55,000 연결, 주소 최대 8개(주 1 + 보조 7), 5 Gbps에서 100 Gbps까지 확장. GCP Cloud NAT: NAT IP당 TCP·UDP 각 64,512 포트, VM당 최소 포트 기본값 64(정적)·32(동적 할당).\n- 쿠버네티스: 파드 egress는 노드에서 iptables MASQUERADE(conntrack)로 SNAT된 뒤 다시 클라우드 NAT를 지나는 이중 NAT가 흔하다. conntrack 테이블 포화(nf_conntrack_max), 같은 5-튜플 경합으로 인한 SYN 유실이 대표 장애다.\n\n~~~python\n# SNAT 포트 예산 계산: 같은 목적지(IP, 포트, 프로토콜)로 가는 동시 연결 상한\nPORTS_PER_IP = 64512            # 1024~65535 (GCP Cloud NAT 문서 기준)\nAWS_PER_DEST = 55000            # AWS NAT GW: 공인 IP 1개당 목적지별 동시 연결\n\n# ① GCP 정적 할당: VM당 최소 포트 64 → NAT IP 1개가 받칠 수 있는 VM 수\nprint(PORTS_PER_IP // 64)                      # → 1008\n# ② AWS: IP 8개(기본 1 + 보조 7)면 한 목적지로 동시 연결 상한\nprint(AWS_PER_DEST * 8)                        # → 440000\n# ③ 종료된 포트가 60초 묶인다고 가정(예: TIME_WAIT)할 때 한 목적지로 지속 가능한 신규 연결/초\nfor ips in (1, 2, 8):\n    print(ips, round(AWS_PER_DEST * ips / 60))\n# → 1 917\n# → 2 1833\n# → 8 7333\n# ④ CGNAT 포트 블록 할당(PBA): 가입자당 2,000포트면 공인 IP 1개 공유 가입자 수\nprint(PORTS_PER_IP // 2000)                    # → 32\n~~~\n\n> 기술사 포인트: NAT 유형 표 → RFC 4787 매핑·필터링 2축 표(원뿔 이름 대응) → 홀 펀칭 단계와 대칭 NAT 실패 이유 → CGNAT 로그·PBA 문제 → 포트 예산 계산 순으로 쓰고, \"NAT는 주소 고갈의 임시방편이며 근본 해법은 IPv6 + 상태 방화벽\"이라는 견해로 맺는다.",
 "sum": "NAT는 경계에서 (IP, 포트)를 바꾸고 변환 테이블에 상태를 남겨 IPv4 고갈을 늦추지만 종단 간 원칙을 깨뜨린다. RFC 4787은 동작을 매핑(EIM/APDM)과 필터링(EIF/ADF/APDF)으로 나누며, 이 조합이 STUN 홀 펀칭 성공 여부를 결정하고 실패하면 ICE가 TURN 중계로 넘어간다. CGNAT와 클라우드 NAT에서는 목적지별 포트 수가 용량 한계이므로 IP 추가·연결 재사용·IPv6로 설계해야 한다.",
 "essay": {
  "q": "NAT(Network Address Translation)에 대하여 가. NAT 유형(정적·동적·NAPT)과 변환 테이블 동작 나. RFC 4787의 매핑·필터링 동작 분류와 UDP 홀 펀칭(STUN·TURN·ICE) 다. CGNAT와 클라우드 NAT 게이트웨이의 SNAT 포트 고갈 문제와 대응 방안을 설명하시오.",
  "intro": "NAT는 IPv4 고갈 시대의 필수 기술이지만 상태를 갖는 중간 장치로서 종단 간 연결성을 제한하므로, 동작 분류와 용량 한계를 알고 설계해야 한다.",
  "body": [
   "정적·동적·NAPT 비교표, 변환 테이블 (프로토콜, 내부 IP, 포트) ↔ (공인 IP, 포트) 생성·역변환·타임아웃, 체크섬 재계산·ALG",
   "RFC 4787 매핑(EIM·APDM)·필터링(EIF·ADF·APDF)과 원뿔 분류 대응, 타이머 요구(UDP 2분 이상, TCP 2시간 4분 이상)",
   "STUN 반사 주소 → 후보 교환 → 동시 송신 홀 펀칭, 대칭 NAT 실패와 TURN 중계, ICE 후보 우선순위·연결성 검사",
   "CGNAT(100.64.0.0/10, NAT444)의 로그·PBA·IP 평판 문제, 클라우드 NAT 목적지별 포트 상한 계산과 IP 추가·커넥션 재사용·PrivateLink·IPv6 대응"
  ],
  "concl": "NAT는 운영상 당분간 유지되겠지만, 포트 예산을 용량 지표로 관리하고 IPv6 이중 스택과 상태 방화벽으로 점진 전환하는 것이 근본적인 방향이다.",
  "kw": [
   "NAPT",
   "변환 테이블",
   "EIM",
   "APDM",
   "필터링",
   "홀 펀칭",
   "TURN",
   "CGNAT",
   "포트 고갈"
  ]
 },
 "rel": [
  "ip-transition",
  "ip-realtime",
  "ad-cloud-k8s-net"
 ]
},
{
 "id": "ip-arp-icmp-igmp",
 "s": "ip",
 "area": "IP·주소",
 "title": "ARP·ICMP·IGMP",
 "kw": [
  "ARP 캐시",
  "GARP",
  "프록시 ARP",
  "ARP 스푸핑·DAI",
  "ICMP 유형",
  "traceroute",
  "IGMPv3",
  "IGMP 스누핑"
 ],
 "cues": [
  [
   "ARP 동작 절차와 캐시의 역할은?",
   "① 송신 호스트는 목적지(또는 게이트웨이) IP의 MAC을 캐시에서 찾고 ② 없으면 브로드캐스트(ff:ff:ff:ff:ff:ff)로 ARP 요청(op=1) ③ 해당 IP를 가진 호스트가 유니캐스트 응답(op=2) ④ 송신자는 캐시에 (IP, MAC)을 저장하고 수신자도 요청자의 정보를 학습한다. 캐시는 브로드캐스트를 줄이지만 상태가 바뀌면 낡은 항목이 남으므로 리눅스는 REACHABLE→STALE→PROBE 상태로 재확인한다."
  ],
  [
   "GARP(Gratuitous ARP)와 프록시 ARP는 각각 무엇이고 어디에 쓰는가?",
   "GARP는 송신·대상 IP가 자기 자신인 ARP로 ① IP 중복 검출(RFC 5227) ② VRRP·keepalived 페일오버나 VM 이동 후 이웃 캐시와 스위치 MAC 테이블 갱신에 쓴다. 프록시 ARP(RFC 1027)는 라우터가 다른 서브넷 IP에 대해 자기 MAC으로 대신 응답해 게이트웨이 설정 없는 호스트를 지원하는 것으로, 클라우드·일부 CNI가 L3를 L2처럼 보이게 할 때 쓰지만 캐시 비대와 오진단 위험이 있다."
  ],
  [
   "ARP 스푸핑의 원리와 대응은?",
   "ARP는 인증이 없고 요청하지 않은 응답도 캐시에 반영하므로 공격자가 \"게이트웨이 IP의 MAC은 나\"라는 위조 응답을 반복해 피해자 캐시를 오염시키고 중간자(MITM)가 된다. 대응: ① DAI(Dynamic ARP Inspection) — DHCP 스누핑 바인딩 테이블과 ARP의 (IP, MAC)을 대조해 불일치 폐기 ② 중요 호스트 정적 ARP ③ 포트 보안·802.1X ④ 탐지(arpwatch) ⑤ 상위 계층 암호화(TLS)로 피해 최소화."
  ],
  [
   "ICMP 주요 메시지 유형과 ping·traceroute의 원리는?",
   "Echo Request(8)/Reply(0), Destination Unreachable(3, code 3 포트·4 단편화 필요·DF), Time Exceeded(11, TTL 0), Redirect(5) 등. ping은 Echo 왕복 시간을 잰다. traceroute는 TTL을 1부터 늘려 보내 각 라우터가 TTL을 0으로 만들며 돌려주는 Time Exceeded의 출발지로 경로를 그리고, 목적지에서는 Echo Reply(Windows tracert) 또는 UDP 높은 포트에 대한 Port Unreachable(3/3)로 끝을 안다."
  ],
  [
   "ICMP와 IGMP를 비교하면?",
   "둘 다 IP 위에서 동작하는 IP 제어 프로토콜(프로토콜 번호 ICMP 1, IGMP 2)이며 IP 패킷에 캡슐화된다. ICMP는 오류 보고·진단(도달 불가, TTL 초과, 에코)용으로 모든 IP 노드가 구현하는 유니캐스트 중심 프로토콜이다. IGMP는 호스트와 인접 멀티캐스트 라우터 사이에서 그룹 가입·탈퇴·질의를 주고받는 그룹 관리 프로토콜로 TTL 1, 링크 로컬 범위다. IPv6에서는 둘 다 ICMPv6로 통합(IGMP→MLD)됐다."
  ],
  [
   "IGMPv1·v2·v3의 차이와 IGMP 스누핑의 필요성은?",
   "v1(RFC 1112): Query·Report만, 탈퇴는 타임아웃. v2(RFC 2236): Leave Group, 그룹별 질의, 질의자 선출, 최대 응답 시간 필드로 탈퇴 지연 단축. v3(RFC 3376 → 2025년 RFC 9776, STD 100): 소스 필터링(INCLUDE/EXCLUDE)으로 SSM 지원, 224.0.0.22로 보고. 스위치는 기본적으로 멀티캐스트를 플러딩하므로 IGMP 메시지를 엿보아 그룹별 포트 목록을 만드는 스누핑(RFC 4541)으로 원하는 포트에만 전달한다."
  ]
 ],
 "notes": "## 1. 개요 — IP를 받쳐 주는 세 제어 프로토콜\n| 구분 | ARP | ICMP | IGMP |\n|---|---|---|---|\n| 역할 | IP → MAC 주소 해석 | 오류 보고·진단 | 멀티캐스트 그룹 관리 |\n| 계층·캡슐화 | L2(EtherType 0x0806), IP 아님 | IP 위(프로토콜 1) | IP 위(프로토콜 2, TTL 1) |\n| 범위 | 같은 브로드캐스트 도메인 | 종단 간·경로 전체 | 링크 로컬(호스트 ↔ 인접 라우터) |\n| 표준 | RFC 826 | RFC 792 | RFC 1112·2236·9776(v3, 2025) |\n| IPv6 대응 | NDP(ICMPv6 NS/NA) | ICMPv6(RFC 4443) | MLD(ICMPv6) |\n\n## 2. ARP — 구조와 동작\n~~~text\nEthernet: 목적 MAC(6) | 출발 MAC(6) | EtherType 0x0806(2)\nARP(28B): HTYPE=1(2) PTYPE=0x0800(2) HLEN=6(1) PLEN=4(1) OPER 1/2(2)\n          SHA(6) SPA(4) THA(6) TPA(4)\n~~~\n- 요청은 브로드캐스트, 응답은 유니캐스트. 다른 서브넷 목적지는 **게이트웨이의 MAC**을 묻는다.\n- 리눅스 이웃 테이블은 REACHABLE(기본 base_reachable_time 30초 근방 무작위) → STALE → DELAY → PROBE → FAILED로 관리된다. 대규모 L2(쿠버네티스 노드 수천 대)에서는 gc_thresh 상향이 필요하다.\n- RARP(RFC 903)는 MAC → IP를 묻던 디스크리스 부팅용 프로토콜로 BOOTP → DHCP에 대체됐다.\n\n~~~python\nimport struct, ipaddress\n\ndef mac(s): return bytes.fromhex(s.replace(':', ''))\ndef ip(s):  return ipaddress.IPv4Address(s).packed\n\n# ARP 요청(브로드캐스트): 10.0.0.1의 MAC은? — 10.0.0.20이 묻는다\ndef arp(op, sha, spa, tha, tpa):\n    eth = mac('ff:ff:ff:ff:ff:ff' if op == 1 else tha) + mac(sha) + struct.pack('!H', 0x0806)\n    body = struct.pack('!HHBBH6s4s6s4s', 1, 0x0800, 6, 4, op,\n                       mac(sha), ip(spa), mac(tha), ip(tpa))\n    return eth + body\n\nreq = arp(1, '02:00:00:00:00:14', '10.0.0.20', '00:00:00:00:00:00', '10.0.0.1')\nprint(len(req), req[12:14].hex(), req[14:22].hex(' '))\n# → 42 0806 00 01 08 00 06 04 00 01\n\ndef parse(f):\n    htype, ptype, hl, pl, op, sha, spa, tha, tpa = struct.unpack('!HHBBH6s4s6s4s', f[14:42])\n    return op, sha.hex(':'), str(ipaddress.IPv4Address(spa)), str(ipaddress.IPv4Address(tpa))\nprint(parse(req))\n# → (1, '02:00:00:00:00:14', '10.0.0.20', '10.0.0.1')\n\n# DAI 흉내: DHCP 스누핑 바인딩과 송신자 (IP, MAC) 대조\nbinding = {'10.0.0.1': '02:00:00:00:00:01', '10.0.0.20': '02:00:00:00:00:14'}\ncache = {}\nframes = [\n    arp(2, '02:00:00:00:00:01', '10.0.0.1', '02:00:00:00:00:14', '10.0.0.20'),  # 정상 응답\n    arp(2, '02:66:66:66:66:66', '10.0.0.1', '02:00:00:00:00:14', '10.0.0.20'),  # 스푸핑(게이트웨이 사칭)\n    arp(1, '02:00:00:00:00:14', '10.0.0.20', '00:00:00:00:00:00', '10.0.0.20'), # GARP(spa == tpa)\n]\nfor f in frames:\n    op, sha, spa, tpa = parse(f)\n    kind = 'GARP' if spa == tpa else ('응답' if op == 2 else '요청')\n    if binding.get(spa) == sha:\n        cache[spa] = sha\n        print(kind, spa, sha, '→ 허용')\n    else:\n        print(kind, spa, sha, '→ DAI 폐기')\nprint(cache['10.0.0.1'])                       # → 02:00:00:00:00:01 (캐시 오염 없음)\n~~~\n\n## 3. ICMP — 메시지와 진단 도구\n| Type/Code | 이름 | 발생 상황·활용 |\n|---|---|---|\n| 0 / 8 | Echo Reply / Request | ping, 왕복 시간 |\n| 3/0·1·3 | 네트워크·호스트·포트 도달 불가 | 경로 없음, UDP 포트 닫힘(traceroute 종료) |\n| 3/4 | 단편화 필요인데 DF 설정 | PMTUD의 핵심 — 차단하면 블랙홀 |\n| 5 | Redirect | 같은 링크의 더 나은 게이트웨이 안내(보안상 비활성 권장) |\n| 11/0 | TTL 초과(전송 중) | traceroute, 라우팅 루프 탐지 |\n\n- ICMP 오류 메시지는 원래 IP 헤더 + 데이터 앞 8바이트를 실어 보내 송신자가 어느 흐름인지 식별한다. ICMP 오류에 대한 ICMP 오류는 만들지 않는다(폭주 방지).\n- \"ICMP 전면 차단\"은 PMTUD를 깨뜨려 큰 패킷만 사라지는 장애를 만든다. 3/4(IPv6는 Packet Too Big)는 반드시 허용한다.\n\n~~~python\nimport struct\n\ndef csum(data):                         # 인터넷 체크섬(RFC 1071): 16비트 1의 보수 합의 보수\n    if len(data) % 2:\n        data += b'\\x00'\n    s = sum(struct.unpack(f'!{len(data)//2}H', data))\n    while s >> 16:\n        s = (s & 0xFFFF) + (s >> 16)\n    return ~s & 0xFFFF\n\n# ICMP Echo Request: type 8, code 0, checksum, identifier, sequence + 데이터\ndef echo(ident, seq, payload=b'abcdefgh'):\n    hdr = struct.pack('!BBHHH', 8, 0, 0, ident, seq)\n    c = csum(hdr + payload)\n    return struct.pack('!BBHHH', 8, 0, c, ident, seq) + payload\n\npkt = echo(0x1234, 1)\nprint(pkt.hex(' '))\n# → 08 00 54 35 12 34 00 01 61 62 63 64 65 66 67 68\nprint(csum(pkt))                         # → 0 (수신 측 검증: 체크섬 포함 합 = 0)\n\n# traceroute 원리: TTL을 1부터 늘려 각 홉의 Time Exceeded(type 11) 출발지를 수집\npath = ['10.0.0.1', '100.64.0.1', '203.0.113.9', '198.51.100.7']  # 마지막이 목적지\ndef send(ttl):\n    for hop, router in enumerate(path, 1):\n        if router == path[-1]:\n            return router, 'Echo Reply(0)'      # UDP 방식이면 Port Unreachable(3/3)\n        if ttl - hop == 0:                      # 라우터가 TTL을 1 줄여 0이 되면 폐기 후 통보\n            return router, 'Time Exceeded(11/0)'\nfor ttl in range(1, 6):\n    who, msg = send(ttl)\n    print(ttl, who, msg)\n    if msg.startswith('Echo'):\n        break\n# → 1 10.0.0.1 Time Exceeded(11/0)\n# → 2 100.64.0.1 Time Exceeded(11/0)\n# → 3 203.0.113.9 Time Exceeded(11/0)\n# → 4 198.51.100.7 Echo Reply(0)\n~~~\n\n## 4. IGMP — 그룹 가입과 스누핑\n- v2 흐름: 라우터(질의자)가 125초마다 일반 질의(224.0.0.1) → 호스트는 최대 응답 시간 안 무작위 지연 후 Report(같은 그룹 다른 호스트의 보고를 들으면 억제) → 탈퇴 시 Leave(224.0.0.2) → 라우터가 그룹별 질의로 남은 수신자 확인.\n- v3: 소스 목록을 담은 Report(224.0.0.22)로 \"이 그룹을 S에게서만\"(INCLUDE)을 표현해 SSM(232/8)과 PIM-SSM을 가능케 한다. 보고 억제가 없어 라우터가 호스트별 상태를 추적할 수 있다.\n- 멀티캐스트 MAC은 01:00:5e + IP 하위 23비트라서 32개 그룹이 한 MAC을 공유한다(아래 계산).\n\n~~~python\nimport struct, ipaddress\n\ndef csum(d):\n    s = sum(struct.unpack(f'!{len(d)//2}H', d))\n    while s >> 16:\n        s = (s & 0xFFFF) + (s >> 16)\n    return ~s & 0xFFFF\n\n# IGMPv2 메시지(8바이트): type, max resp time(0.1초 단위), checksum, group address\nTYPES = {0x11: 'Membership Query', 0x16: 'v2 Membership Report', 0x17: 'Leave Group'}\ndef igmp(t, group, mrt=0):\n    g = ipaddress.IPv4Address(group).packed\n    c = csum(struct.pack('!BBH4s', t, mrt, 0, g))\n    return struct.pack('!BBH4s', t, mrt, c, g)\n\nrep = igmp(0x16, '239.1.1.1')\nprint(rep.hex(' '), csum(rep))           # → 16 00 f9 fc ef 01 01 01 0\nt, mrt, c, g = struct.unpack('!BBH4s', rep)\nprint(TYPES[t], ipaddress.IPv4Address(g))  # → v2 Membership Report 239.1.1.1\n\n# 멀티캐스트 IP → MAC: 01:00:5e + 하위 23비트 (상위 5비트 손실 → 32개 그룹이 MAC 1개 공유)\ndef mcast_mac(a):\n    low23 = int(ipaddress.IPv4Address(a)) & 0x7FFFFF\n    return '01:00:5e:' + ':'.join(f'{b:02x}' for b in low23.to_bytes(3, 'big'))\nfor a in ('239.1.1.1', '224.129.1.1', '238.1.1.1'):\n    print(a, mcast_mac(a))\n# → 239.1.1.1 01:00:5e:01:01:01\n# → 224.129.1.1 01:00:5e:01:01:01\n# → 238.1.1.1 01:00:5e:01:01:01\n\n# IGMP 스누핑: 스위치가 Report/Leave를 엿보고 그룹별 포트 목록 유지\nsnoop = {}\nevents = [('p1', 0x16, '239.1.1.1'), ('p3', 0x16, '239.1.1.1'),\n          ('p3', 0x17, '239.1.1.1'), ('p5', 0x16, '239.2.2.2')]\nfor port, t, grp in events:\n    ports = snoop.setdefault(grp, set())\n    if t == 0x16:\n        ports.add(port)\n    else:                                # 실제로는 Leave 뒤 그룹별 질의로 남은 수신자 확인\n        ports.discard(port)\nprint({g: sorted(p) for g, p in snoop.items()})\n# → {'239.1.1.1': ['p1'], '239.2.2.2': ['p5']}\n~~~\n\n## 5. 실무 연결\n- 페일오버: keepalived/VRRP, MetalLB L2 모드, kube-vip는 VIP 이동 후 GARP를 뿌려 이웃 캐시를 갱신한다. AWS 등 다수 클라우드 VPC는 GARP로 경로가 바뀌지 않으므로 API로 IP를 재할당해야 한다.\n- 쿠버네티스 CNI(Calico 등)는 프록시 ARP와 /32 라우트로 파드에 L3 경로를 준다. 클라우드 VPC의 ARP는 하이퍼바이저가 대신 응답한다(분산 ARP 응답).\n- IPTV·증권 시세 멀티캐스트는 IGMP 스누핑 + 질의자 설정이 핵심이며, 질의자가 없으면 스누핑 테이블이 만료돼 끊긴다.\n\n> 기술사 포인트: 세 프로토콜 비교표로 시작해 ARP 프레임 구조·스푸핑과 DAI, ICMP 유형표와 traceroute 단계 추적, ICMP vs IGMP 비교(목적·범위·버전·IPv6 대응)를 보이고, \"ICMP는 막을 대상이 아니라 선별 허용할 대상\"이라는 견해를 덧붙인다.",
 "sum": "ARP는 브로드캐스트 요청·유니캐스트 응답으로 IP를 MAC으로 해석하지만 인증이 없어 스푸핑에 취약하므로 DHCP 스누핑 바인딩 기반 DAI로 막는다. ICMP는 IP의 오류 보고·진단 프로토콜로 TTL 초과를 이용한 traceroute와 PMTUD의 기반이며, IGMP는 호스트와 인접 라우터 간 멀티캐스트 그룹 관리 프로토콜로 v3에서 소스 필터링을 지원하고 스위치는 스누핑으로 플러딩을 막는다.",
 "essay": {
  "q": "IP 계층 보조 프로토콜에 대하여 가. ARP의 동작 절차와 ARP 스푸핑 공격 원리 및 대응(DAI) 나. ICMP 메시지 유형과 traceroute 동작 원리 다. ICMP와 IGMP를 비교하고 IGMP 버전별 특징과 IGMP 스누핑을 설명하시오.",
  "intro": "IP는 주소 해석·오류 보고·그룹 관리를 스스로 하지 않으므로 ARP·ICMP·IGMP가 이를 보완하며, 각각의 신뢰 가정이 보안과 운영 문제의 원천이 된다.",
  "body": [
   "ARP 프레임 구조(28바이트, OPER 1/2), 요청 브로드캐스트·응답 유니캐스트·캐시 상태, GARP·프록시 ARP 용도",
   "ARP 스푸핑(무인증 응답 수용 → 캐시 오염 → MITM)과 DAI(DHCP 스누핑 바인딩 대조)·정적 ARP·802.1X 대응",
   "ICMP 유형표(0/8, 3, 5, 11), 오류 메시지에 원 헤더 포함, traceroute TTL 증가 단계 추적, PMTUD와 3/4 허용 필요",
   "ICMP vs IGMP 비교(목적·프로토콜 번호·범위·IPv6 대응), IGMPv1·v2·v3(Leave·소스 필터링·SSM), 스누핑과 질의자"
  ],
  "concl": "세 프로토콜은 무인증·링크 신뢰를 전제로 설계됐으므로 차단보다 스위치 단 검증(DAI·스누핑)과 선별 허용 정책으로 안전성과 진단 가능성을 함께 확보해야 한다.",
  "kw": [
   "ARP 캐시",
   "GARP",
   "ARP 스푸핑",
   "DAI",
   "Time Exceeded",
   "traceroute",
   "PMTUD",
   "IGMPv3",
   "IGMP 스누핑"
  ]
 },
 "rel": [
  "ip-ipv4-header",
  "ip-multicast",
  "ad-network-attack"
 ]
},
{
 "id": "ip-dhcp-dns",
 "s": "ip",
 "area": "IP·주소",
 "title": "DHCP와 DNS",
 "kw": [
  "DORA",
  "T1·T2",
  "릴레이 에이전트",
  "DHCP 스누핑",
  "재귀·반복 질의",
  "레코드 유형",
  "DNSSEC",
  "ndots"
 ],
 "cues": [
  [
   "DHCP DORA 절차와 각 메시지의 전달 방식은?",
   "① DISCOVER: 주소 없는 클라이언트가 0.0.0.0 → 255.255.255.255 브로드캐스트(UDP 68→67) ② OFFER: 서버가 제안 주소(yiaddr)·옵션 ③ REQUEST: 클라이언트가 고른 서버(옵션 54)를 밝혀 브로드캐스트 — 다른 서버는 제안 철회 ④ ACK: 확정(임대 시간·T1·T2 포함). 클라이언트는 ARP로 중복을 확인하고 충돌 시 DECLINE, 반납은 RELEASE."
  ],
  [
   "DHCP 임대 갱신 T1·T2는 어떻게 동작하는가?",
   "T1(기본 임대의 50%)에 RENEWING 상태로 원래 서버에 유니캐스트 REQUEST를 보내고, 응답이 없으면 T2(87.5%)에 REBINDING 상태로 아무 서버에나 브로드캐스트 REQUEST를 보낸다. 임대가 만료되면 주소 사용을 멈추고 INIT으로 돌아가 DISCOVER부터 다시 한다. 예: 24시간 임대 → T1 12시간, T2 21시간."
  ],
  [
   "DHCP 릴레이 에이전트와 DHCP 스누핑의 역할은?",
   "릴레이(ip helper-address)는 브로드캐스트를 다른 서브넷의 서버로 유니캐스트 중계하며 giaddr에 수신 인터페이스 주소를 넣어 서버가 풀을 고르게 하고, 옵션 82(RFC 3046)로 스위치·포트 정보를 붙인다. 스누핑은 스위치가 신뢰 포트(서버·업링크)에서만 OFFER·ACK를 허용해 불법 DHCP 서버를 막고, (MAC, IP, VLAN, 포트) 바인딩 테이블을 만들어 DAI·IP 소스 가드의 기반이 된다."
  ],
  [
   "DNS 재귀 질의와 반복 질의의 차이와 캐시·TTL의 역할은?",
   "스텁 리졸버는 재귀 리졸버에 RD=1로 \"최종 답을 달라\"(재귀)고 묻고, 재귀 리졸버는 루트 → TLD → 권한 서버에 차례로 묻고 위임(NS·글루)을 따라간다(반복). 각 응답은 TTL 동안 캐시되어 다음 질의는 루트까지 가지 않는다. 부정 응답(NXDOMAIN)도 SOA의 minimum/TTL로 캐시된다. TTL을 낮추면 변경 전파가 빨라지지만 질의량이 늘어난다."
  ],
  [
   "주요 DNS 레코드 유형을 설명하면?",
   "A(IPv4)·AAAA(IPv6), CNAME(별칭 — 같은 이름에 다른 레코드 공존 불가, zone apex 불가), MX(메일 교환기와 우선순위), NS(위임 권한 서버), SOA(존 일련번호·refresh·retry·expire·minimum), TXT(SPF·DKIM·도메인 검증), SRV(_서비스._프로토콜 → 우선순위·가중치·포트·호스트), PTR(역방향 in-addr.arpa), HTTPS/SVCB(RFC 9460, 2023: ALPN h3·ECH 설정·별칭을 한 번에 전달, apex 별칭 가능)."
  ],
  [
   "쿠버네티스에서 ndots:5가 일으키는 문제와 대책은?",
   "파드의 resolv.conf는 기본 ClusterFirst 정책에서 search <ns>.svc.cluster.local svc.cluster.local cluster.local, options ndots:5다. 점이 5개 미만인 이름(api.github.com 등 대부분의 외부 이름)은 검색 목록을 먼저 다 붙여 보므로 A·AAAA 쌍으로 질의가 몇 배로 늘고 NXDOMAIN이 쌓여 지연·CoreDNS 부하·conntrack 경합이 생긴다. 대책: 외부 이름을 FQDN(끝에 점)으로, dnsConfig로 ndots 낮추기, NodeLocal DNSCache, CoreDNS autopath·캐시 튜닝."
  ]
 ],
 "notes": "## 1. DHCP — 주소 자동 할당\n- DHCP(RFC 2131, 옵션 RFC 2132)는 BOOTP를 확장해 IP·마스크·게이트웨이·DNS를 **임대(lease)** 로 준다. UDP 67(서버)/68(클라이언트). IPv6는 DHCPv6(RFC 8415) 또는 SLAAC.\n\n| 단계 | 메시지 | 출발 → 목적 | 핵심 필드 |\n|---|---|---|---|\n| D | DISCOVER | 0.0.0.0 → 255.255.255.255 | xid, chaddr, 옵션 55 요청 목록 |\n| O | OFFER | 서버 → 브로드캐스트/유니캐스트 | yiaddr, 옵션 51 임대·54 서버 ID |\n| R | REQUEST | 0.0.0.0 → 브로드캐스트 | 옵션 50 요청 IP·54 선택 서버 |\n| A | ACK / NAK | 서버 → 클라이언트 | 확정 또는 거부 |\n\n~~~python\nimport struct\n\n# DHCPDISCOVER 만들기: BOOTP 고정부(236바이트) + 매직 쿠키 + 옵션(TLV)\nchaddr = bytes.fromhex('020000000014')\nfixed = struct.pack('!BBBBIHH4s4s4s4s16s64s128s',\n                    1, 1, 6, 0,            # op=BOOTREQUEST, htype=Ethernet, hlen=6, hops\n                    0x3903F326, 0, 0x8000, # xid, secs, flags(브로드캐스트 비트)\n                    bytes(4), bytes(4), bytes(4), bytes(4),   # ciaddr yiaddr siaddr giaddr\n                    chaddr.ljust(16, b'\\0'), bytes(64), bytes(128))\nopts = bytes([53, 1, 1,                    # 53 메시지 유형 = 1 DISCOVER\n              55, 4, 1, 3, 6, 51,          # 55 요청 목록: 서브넷 마스크·라우터·DNS·임대 시간\n              255])                        # 끝\npkt = fixed + b'\\x63\\x82\\x53\\x63' + opts\nprint(len(fixed), len(pkt))                # → 236 250\n\nb, i, o = pkt[240:], 0, {}                 # 매직 쿠키 뒤 TLV 파싱\nwhile b[i] != 255:\n    o[b[i]] = list(b[i + 2:i + 2 + b[i + 1]]); i += 2 + b[i + 1]\nprint(o)                                   # → {53: [1], 55: [1, 3, 6, 51]}\n\n# 임대 24시간: T1(0.5) 원 서버에 유니캐스트 갱신, T2(0.875) 아무 서버에 브로드캐스트\nprint([86400 * f / 3600 for f in (0.5, 0.875, 1.0)])   # → [12.0, 21.0, 24.0]\n~~~\n\n- 릴레이 에이전트는 giaddr에 수신 인터페이스 주소를 넣어 서버가 그 서브넷 풀을 고르게 하고, 옵션 82로 스위치·포트를 알린다.\n- 보안: 불법 DHCP 서버(rogue)·고갈 공격(DHCP starvation)은 **DHCP 스누핑**(신뢰 포트 지정, 포트당 속도 제한)으로 막고, 그 바인딩 테이블이 DAI·IP Source Guard의 근거가 된다.\n\n## 2. DNS — 계층형 분산 데이터베이스\n- 구조: 루트(.) → TLD(com, kr) → 권한(example.com) 서버로 **위임**. 루트 서버는 13개 이름(a~m), 운영 기관 12곳이지만 애니캐스트로 약 2,060개 인스턴스가 운영된다(2026-12 root-servers.org 기준).\n- 질의: 스텁 → 재귀 리졸버(RD=1, 재귀) → 루트·TLD·권한(반복, 위임 따라가기). QNAME 최소화(RFC 9156)는 상위 서버에 전체 이름을 노출하지 않는다.\n- 전송: UDP 53 기본, 응답이 잘리면(TC=1) TCP로 재시도. EDNS(0)(RFC 6891)로 UDP 크기 확장, 2020년 DNS Flag Day 권고값 1232바이트(단편화 회피).\n\n~~~text\n헤더 12B: ID(16) | QR OPCODE AA TC RD RA Z RCODE(16) | QDCOUNT | ANCOUNT | NSCOUNT | ARCOUNT\n질문: QNAME(길이+레이블…0) QTYPE(16) QCLASS(16)\n자원 레코드: NAME(압축 포인터 0xC0xx 가능) TYPE CLASS TTL(32) RDLENGTH RDATA\n~~~\n\n~~~python\nimport socket, struct, threading\n\n# 127.0.0.1 UDP: 직접 만든 질의 → 미니 권한 서버(압축 포인터 응답) → 파싱\nZONE = {('www.example.com', 1): ['192.0.2.10', '192.0.2.11']}   # (이름, QTYPE=A)\n\ndef qname(name):\n    return b''.join(bytes([len(l)]) + l.encode() for l in name.split('.')) + b'\\0'\n\ndef read_name(msg, i):\n    labels, jumped, end = [], False, i\n    while True:\n        n = msg[i]\n        if n & 0xC0 == 0xC0:                    # 상위 2비트 11 → 14비트 오프셋 포인터\n            if not jumped:\n                end = i + 2\n            i, jumped = struct.unpack('!H', msg[i:i + 2])[0] & 0x3FFF, True\n        elif n == 0:\n            return '.'.join(labels), (end if jumped else i + 1)\n        else:\n            labels.append(msg[i + 1:i + 1 + n].decode()); i += 1 + n\n\ndef server(sock):\n    q, addr = sock.recvfrom(512)\n    tid, flags, qd = struct.unpack('!HHH', q[:6])\n    name, off = read_name(q, 12)\n    qtype, qclass = struct.unpack('!HH', q[off:off + 4])\n    answers = ZONE.get((name, qtype), [])\n    hdr = struct.pack('!HHHHHH', tid, 0x8400 | (flags & 0x0100), 1, len(answers), 0, 0)  # QR·AA\n    body = q[12:off + 4]\n    for a in answers:                            # 0xC00C: 질문 이름(오프셋 12)을 가리키는 포인터\n        body += struct.pack('!HHHIH', 0xC00C, 1, 1, 300, 4) + socket.inet_aton(a)\n    sock.sendto(hdr + body, addr)\n\nsrv = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); srv.bind(('127.0.0.1', 0))\nthreading.Thread(target=server, args=(srv,), daemon=True).start()\n\nquery = struct.pack('!HHHHHH', 0xBEEF, 0x0100, 1, 0, 0, 0) + qname('www.example.com') + struct.pack('!HH', 1, 1)\nprint(len(query), query[12:29].hex(' '))\n# → 33 03 77 77 77 07 65 78 61 6d 70 6c 65 03 63 6f 6d 00\ncli = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); cli.settimeout(3)\ncli.sendto(query, srv.getsockname())\nresp, _ = cli.recvfrom(512)\ntid, flags, qd, an, ns, ar = struct.unpack('!HHHHHH', resp[:12])\nprint(hex(tid), f'QR={flags >> 15} AA={(flags >> 10) & 1} RD={(flags >> 8) & 1} RCODE={flags & 0xF}', an)\n# → 0xbeef QR=1 AA=1 RD=1 RCODE=0 2\nname, i = read_name(resp, 12); i += 4\nfor _ in range(an):\n    rname, i = read_name(resp, i)\n    rtype, rclass, ttl, rdlen = struct.unpack('!HHIH', resp[i:i + 10]); i += 10\n    print(rname, rtype, ttl, socket.inet_ntoa(resp[i:i + rdlen])); i += rdlen\n# → www.example.com 1 300 192.0.2.10\n# → www.example.com 1 300 192.0.2.11\nprint(len(resp))          # → 65 (답 1개 = 압축 이름 2 + 고정 10 + 주소 4 = 16B)\n~~~\n\n## 3. 레코드 유형과 보안·프라이버시\n| 레코드 | 내용 | 실무 포인트 |\n|---|---|---|\n| A / AAAA | IPv4 / IPv6 주소 | 이중 스택은 Happy Eyeballs로 병렬 시도 |\n| CNAME | 별칭 | apex 불가 → ALIAS·HTTPS 레코드 |\n| MX / TXT | 메일 / 임의 텍스트 | SPF·DKIM·DMARC, 도메인 소유 검증 |\n| NS / SOA | 위임 / 존 메타 | 일련번호로 존 전송(AXFR·IXFR) |\n| SRV / PTR | 서비스 위치 / 역방향 | 쿠버네티스 헤드리스 서비스 SRV |\n| HTTPS·SVCB | 서비스 바인딩(RFC 9460) | alpn=h3로 QUIC 직행, ECH 키 배포 |\n\n- DNSSEC(RFC 4033~4035): RRSIG 서명·DNSKEY·DS로 루트부터 신뢰 사슬을 만들어 **위변조(캐시 포이즈닝)** 를 막는다. 기밀성은 없다.\n- 암호화 전송: DoT(RFC 7858, TCP 853), DoH(RFC 8484, HTTPS 443), DoQ(RFC 9250, QUIC 853). 상세 암호 동작은 정보보안 사이트 참고.\n\n## 4. 실무 연결 — 쿠버네티스 CoreDNS와 ndots\n- 파드 기본 dnsPolicy는 ClusterFirst: nameserver = kube-dns 서비스 IP, search 3개, options ndots:5.\n- 점 5개 미만 이름은 검색 목록부터 시도 → 외부 이름 질의가 4배(× A·AAAA)로 늘어난다(아래 추적).\n\n~~~python\n# 파드 resolv.conf(ndots:5) 검색 목록 확장과 질의 수\nSEARCH = ['shop.svc.cluster.local', 'svc.cluster.local', 'cluster.local']   # 네임스페이스 shop\nNDOTS = 5\n\ndef candidates(name, search=SEARCH, ndots=NDOTS):\n    if name.endswith('.'):                          # FQDN(끝 점) → 그대로 한 번\n        return [name]\n    tries = [f'{name}.{d}.' for d in search]\n    # 점 개수 ≥ ndots면 절대 이름을 먼저, 아니면 검색 목록을 다 돈 뒤 마지막에\n    return [name + '.'] + tries if name.count('.') >= ndots else tries + [name + '.']\n\nfor n in ('cart', 'cart.shop', 'api.github.com', 'api.github.com.'):\n    c = candidates(n)\n    hit = next(i for i, x in enumerate(c, 1)\n               if x in ('cart.shop.svc.cluster.local.', 'api.github.com.'))\n    print(f'{n:16} 시도 {hit}번째 성공, A+AAAA 질의 {hit * 2}개')\n# → cart             시도 1번째 성공, A+AAAA 질의 2개\n# → cart.shop        시도 2번째 성공, A+AAAA 질의 4개\n# → api.github.com   시도 4번째 성공, A+AAAA 질의 8개\n# → api.github.com.  시도 1번째 성공, A+AAAA 질의 2개\n~~~\n\n- 대책: FQDN 끝 점, dnsConfig ndots:2 등, NodeLocal DNSCache(노드 로컬 캐시, conntrack 우회), CoreDNS cache·autopath. 장애 단골: 리눅스 conntrack에서 A·AAAA 동시 UDP 질의 경합으로 5초 타임아웃(glibc single-request-reopen으로 완화).\n\n> 기술사 포인트: DORA 표와 T1·T2 타이머, 릴레이(giaddr·옵션 82)·스누핑을 먼저 쓰고, DNS는 계층·재귀/반복·메시지 구조(압축 포인터)·레코드 표·DNSSEC/DoH를 거쳐 ndots 질의 증폭 같은 운영 문제와 대책으로 맺으면 실무형 답안이 된다.",
 "sum": "DHCP는 DORA 4단계로 주소를 임대하고 T1(50%)·T2(87.5%)에 갱신·재바인딩하며, 릴레이는 giaddr로 서브넷을 알리고 스누핑은 불법 서버를 막아 DAI의 바인딩 근거를 만든다. DNS는 루트·TLD·권한 서버로 위임되는 계층형 분산 DB로 재귀 리졸버가 반복 질의와 TTL 캐시로 이름을 해석하며, DNSSEC은 무결성을, DoT·DoH·DoQ는 기밀성을 더한다. 쿠버네티스에서는 ndots:5 검색 확장이 질의를 증폭하므로 FQDN·ndots 조정·노드 로컬 캐시로 대응한다.",
 "essay": {
  "q": "DHCP와 DNS에 대하여 가. DHCP의 DORA 절차, 임대 갱신(T1·T2), 릴레이 에이전트와 DHCP 스누핑 나. DNS의 계층 구조와 재귀·반복 질의, 메시지 구조와 주요 레코드 유형 다. DNS 보안(DNSSEC, DoT·DoH·DoQ)과 쿠버네티스 환경의 DNS 성능 문제(ndots) 대응 방안을 설명하시오.",
  "intro": "DHCP와 DNS는 모든 통신의 출발점인 주소 설정과 이름 해석을 담당하며, 장애 시 영향 범위가 전체 서비스에 미치는 핵심 인프라 서비스다.",
  "body": [
   "DORA 메시지 흐름(브로드캐스트·xid·옵션 53/54/55), 임대 상태 기계(BOUND→RENEWING(T1)→REBINDING(T2)→INIT)",
   "릴레이 에이전트(giaddr, 옵션 82)와 DHCP 스누핑(신뢰 포트, 바인딩 테이블 → DAI·IP Source Guard)",
   "DNS 위임 계층, 재귀·반복 질의 흐름과 TTL·부정 캐시, 헤더 12바이트·압축 포인터, A·AAAA·CNAME·MX·NS·SOA·TXT·SRV·PTR·HTTPS 레코드",
   "DNSSEC 신뢰 사슬(RRSIG·DNSKEY·DS)과 DoT·DoH·DoQ 비교, 쿠버네티스 ndots:5 질의 증폭과 FQDN·dnsConfig·NodeLocal DNSCache 대응"
  ],
  "concl": "DHCP·DNS는 가용성(이중화·애니캐스트), 무결성(스누핑·DNSSEC), 기밀성(암호화 DNS), 성능(캐시·질의 최적화)을 함께 설계해야 하는 계층 0 서비스로 다뤄야 한다.",
  "kw": [
   "DORA",
   "T1",
   "T2",
   "giaddr",
   "DHCP 스누핑",
   "재귀 질의",
   "TTL",
   "DNSSEC",
   "ndots"
  ]
 },
 "rel": [
  "ip-cdn",
  "ip-udp-quic",
  "ad-cloud-k8s-net"
 ]
}
);
