/* 네트워크 코넬 노트 데이터 (ad3) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ad-sdn-nfv",
 "s": "ad",
 "area": "데이터센터·클라우드",
 "title": "SDN과 NFV",
 "kw": [
  "제어·데이터 평면 분리",
  "노스바운드·사우스바운드 API",
  "OpenFlow 흐름 테이블",
  "P4·PISA",
  "ETSI NFV MANO",
  "VNF·CNF",
  "SFC·NSH",
  "반응형·선제형"
 ],
 "cues": [
  [
   "SDN의 정의와 3계층 구조, 전통 네트워크와의 차이는?",
   "SDN(Software-Defined Networking)은 제어 평면을 장비에서 분리해 논리적으로 중앙화된 컨트롤러가 전역 뷰로 데이터 평면을 프로그래밍하는 구조다. ① 응용 계층(라우팅·부하 분산·보안 앱) ② 제어 계층(컨트롤러: ONOS·OpenDaylight 등, 토폴로지·상태 관리) ③ 인프라 계층(흐름 테이블을 가진 스위치). 응용-제어 사이는 노스바운드 API(REST·인텐트), 제어-인프라 사이는 사우스바운드 API(OpenFlow·P4Runtime·NETCONF/gNMI). 전통 망은 장비마다 분산 프로토콜로 제어 평면을 각자 계산하고 CLI로 개별 설정한다."
  ],
  [
   "OpenFlow 흐름 엔트리의 구성과 다중 테이블 파이프라인 처리 절차는?",
   "흐름 엔트리 = 매치 필드(입력 포트·MAC·VLAN·IP·L4 포트 등) + 우선순위 + 카운터 + 명령어(instructions) + 타임아웃(idle·hard) + 쿠키. 패킷은 테이블 0부터 가장 높은 우선순위로 일치하는 엔트리 1개를 찾고, Apply-Actions(즉시 실행)·Write-Actions(액션 집합 누적)·Goto-Table(번호가 더 큰 테이블로만 이동)을 수행한다. 파이프라인이 끝나면 누적 액션 집합을 실행하며, 일치 항목이 없으면 table-miss 엔트리(우선순위 0)에 따라 컨트롤러 전송(PACKET_IN)이나 폐기한다. 그룹 테이블(멀티캐스트·ECMP·고속 페일오버)과 미터 테이블(속도 제한)이 보조한다."
  ],
  [
   "반응형(reactive)과 선제형(proactive) 흐름 설치를 비교하면?",
   "반응형은 첫 패킷이 table-miss로 컨트롤러에 PACKET_IN되고 컨트롤러가 FLOW_MOD로 엔트리를 설치한다. 세밀한 정책·적은 테이블 사용이 장점이지만 첫 패킷 지연(스위치-컨트롤러 RTT+처리), 컨트롤러 부하·DoS 표적, 컨트롤러 단절 시 신규 흐름 불가가 단점이다. 선제형은 토폴로지·정책으로 미리 계산해 설치하므로 지연이 없고 장애에 강하지만 TCAM 용량을 많이 쓰고 변화 반영이 늦다. 실무 데이터센터·WAN SDN은 선제형(+집계 와일드카드)을 기본으로 하고 예외만 반응형으로 처리한다."
  ],
  [
   "P4는 OpenFlow와 무엇이 다른가?",
   "OpenFlow는 스위치가 아는 고정된 헤더 필드 집합 위에서 흐름 테이블만 채운다(새 프로토콜마다 사양 개정 필요). P4는 프로토콜 독립적 언어로 파서(어떤 헤더를 어떻게 읽을지)·매치-액션 테이블 구조·디파서를 프로그램이 정의하고, PISA(프로그래머블 파서 + 매치-액션 단계 파이프라인) 칩이나 소프트웨어 타깃(BMv2, eBPF)에 컴파일된다. 테이블 내용은 P4Runtime(gRPC)으로 채운다. 즉 OpenFlow가 \"테이블 내용 프로그래밍\"이면 P4는 \"데이터 평면 동작 자체 프로그래밍\"이다."
  ],
  [
   "ETSI NFV 참조 구조의 구성 요소와 CNF로의 이동은?",
   "NFV는 방화벽·라우터·EPC 같은 망 기능을 전용 하드웨어에서 범용 서버의 소프트웨어(VNF)로 옮긴다. ① VNF(가상 망 기능)와 EMS ② NFVI(컴퓨트·스토리지·네트워크 가상화 자원) ③ MANO: NFVO(서비스·자원 오케스트레이션), VNFM(VNF 생명주기: 인스턴스화·확장·치유), VIM(NFVI 자원 관리, 예: OpenStack). 이후 컨테이너 기반 CNF로 이동해 쿠버네티스가 VIM·VNFM 일부를 대신하고, 5G 코어(SBA)가 대표 사례다. 다중 인터페이스(Multus)·SR-IOV·DPDK로 데이터 평면 성능을 확보한다."
  ],
  [
   "SDN과 NFV의 차이·관계, 그리고 서비스 기능 체이닝(SFC)은?",
   "SDN은 \"제어와 전달의 분리\"로 망 제어를 프로그래밍하는 기술이고, NFV는 \"기능과 하드웨어의 분리\"로 망 기능을 가상화하는 기술이다. 서로 독립이지만 상호 보완적으로, NFV가 만든 VNF들을 SDN이 트래픽 경로로 엮는다. SFC는 트래픽을 분류기가 정책에 따라 FW→IPS→LB 같은 순서의 서비스 기능 경로로 보내는 것(RFC 7665 구조)이며, NSH(RFC 8300)는 서비스 경로 식별자 SPI(24비트)와 서비스 인덱스 SI(8비트)를 실어 SF가 SI를 하나씩 줄이며 경로를 따른다."
  ]
 ],
 "notes": "## 1. 개념과 등장 배경\n- 전통 라우터·스위치는 제어 평면(경로 계산)·데이터 평면(전달)·관리 평면이 한 장비에 묶여 있고, 벤더 OS와 장비별 CLI로 운영된다. 새 기능은 벤더 출시 주기에 묶이고 망 전체 정책을 일관되게 적용하기 어렵다.\n- **SDN**: 제어 평면을 분리·중앙화(논리적)하고 개방형 API로 데이터 평면을 프로그래밍. 전역 뷰 기반 트래픽 엔지니어링·정책 일관성·자동화가 목적.\n- **NFV**: 전용 어플라이언스의 망 기능을 범용 x86/ARM 서버 위 소프트웨어로. 2012년 통신사 백서로 시작한 ETSI NFV ISG가 참조 구조를 정했다. 목적은 CAPEX·OPEX 절감, 신속한 서비스 출시, 탄력적 확장.\n\n## 2. SDN 3계층과 API\n| 계층 | 구성 | 인터페이스 | 예 |\n|---|---|---|---|\n| 응용 | TE·부하 분산·방화벽·모니터링 앱 | 노스바운드(REST, 인텐트) | 경로 최적화 앱 |\n| 제어 | 컨트롤러: 토폴로지 발견(LLDP), 상태·경로 계산 | 이스트·웨스트바운드(컨트롤러 클러스터 간) | ONOS, OpenDaylight |\n| 인프라 | 흐름 테이블 스위치(하드웨어·OVS) | 사우스바운드 | OpenFlow, P4Runtime, NETCONF·gNMI |\n\n- 컨트롤러는 \"논리적 중앙화·물리적 분산\"이어야 한다. 단일 컨트롤러는 단일 장애점이자 확장 병목이므로 클러스터링(상태 복제·합의)과 스위치별 마스터·슬레이브 역할을 둔다.\n\n## 3. OpenFlow 흐름 테이블과 파이프라인\n| 필드 | 설명 |\n|---|---|\n| 매치 필드 | in_port, eth_src/dst, eth_type, vlan_vid, ipv4_src/dst(마스크), ip_proto, tcp/udp 포트 등(OXM TLV) |\n| 우선순위 | 여러 엔트리가 일치하면 가장 높은 것 1개 |\n| 카운터 | 엔트리별 패킷·바이트 수, 지속 시간 |\n| 명령어 | Apply-Actions, Write-Actions, Clear-Actions, Goto-Table, Meter |\n| 타임아웃 | idle(무트래픽 시간), hard(절대 수명) → 만료 시 FLOW_REMOVED |\n| 쿠키 | 컨트롤러가 붙이는 불투명 식별자 |\n\n- 1.1부터 다중 테이블·그룹 테이블(ALL=멀티캐스트, SELECT=ECMP, FAST_FAILOVER), 1.3에서 미터 테이블이 들어왔다. 아래는 ACL 테이블 → L3 테이블 파이프라인과 table-miss를 흉내 낸 것이다.\n\n~~~python\n# OpenFlow식 다중 테이블 파이프라인: 우선순위 매칭 → 명령(actions/goto) → 카운터, table-miss\nimport ipaddress\n\ndef match(m, pkt):\n    for field, want in m.items():\n        v = pkt.get(field)\n        if field == 'ipv4_dst':\n            if v is None or ipaddress.ip_address(v) not in ipaddress.ip_network(want):\n                return False\n        elif v != want:\n            return False\n    return True\n\nTABLES = {\n    0: [  # 테이블 0: ACL\n        dict(prio=200, match={'eth_type': 0x0800, 'ip_proto': 6, 'tcp_dst': 23}, ins=['drop']),\n        dict(prio=100, match={'eth_type': 0x0800}, ins=['goto:1']),\n        dict(prio=0, match={}, ins=['controller']),                 # table-miss 엔트리\n    ],\n    1: [  # 테이블 1: L3 포워딩 (LPM을 우선순위=프리픽스 길이로 표현)\n        dict(prio=24, match={'ipv4_dst': '10.1.2.0/24'}, ins=['set_vlan:20', 'output:3']),\n        dict(prio=16, match={'ipv4_dst': '10.1.0.0/16'}, ins=['output:2']),\n        dict(prio=0, match={}, ins=['output:1']),                   # 기본 경로\n    ],\n}\nfor t in TABLES.values():\n    t.sort(key=lambda e: -e['prio'])\n    for e in t:\n        e['pkts'] = 0\n\ndef pipeline(pkt):\n    table, actions = 0, []\n    while True:\n        e = next(e for e in TABLES[table] if match(e['match'], pkt))   # 가장 높은 우선순위 1개\n        e['pkts'] += 1\n        nxt = None\n        for i in e['ins']:\n            if i.startswith('goto:'):\n                nxt = int(i[5:])          # 다음 테이블로 (번호는 증가만 허용)\n            else:\n                actions.append(i)         # 액션 집합에 누적\n        if nxt is None:\n            return actions\n        table = nxt\n\npkts = [\n    dict(eth_type=0x0800, ip_proto=6, tcp_dst=23, ipv4_dst='10.1.2.5'),\n    dict(eth_type=0x0800, ip_proto=6, tcp_dst=443, ipv4_dst='10.1.2.5'),\n    dict(eth_type=0x0800, ip_proto=17, ipv4_dst='10.1.9.9'),\n    dict(eth_type=0x0800, ip_proto=6, tcp_dst=80, ipv4_dst='8.8.8.8'),\n    dict(eth_type=0x0806),                                          # ARP\n]\nfor p in pkts:\n    print(f\"{p.get('ipv4_dst', 'ARP'):>9} →\", pipeline(p))\nprint('T0 카운터', [e['pkts'] for e in TABLES[0]])\nprint('T1 카운터', [e['pkts'] for e in TABLES[1]])\n# → 10.1.2.5 → ['drop']\n# → 10.1.2.5 → ['set_vlan:20', 'output:3']\n# → 10.1.9.9 → ['output:2']\n# → 8.8.8.8 → ['output:1']\n# → ARP → ['controller']\n# → T0 카운터 [1, 3, 1]\n# → T1 카운터 [1, 1, 1]\n~~~\n\n- 반응형(PACKET_IN → FLOW_MOD)은 첫 패킷이 컨트롤러 RTT만큼 늦고 컨트롤러가 DoS 표적이 된다. 그래서 대규모 망은 선제형 설치 + 와일드카드 집계를 기본으로 하고, 하드웨어 TCAM 용량(수천~수만 엔트리)이 설계 제약이 된다.\n\n## 4. P4: 데이터 평면 자체를 프로그래밍\n~~~p4\nheader vxlan_t { bit<8> flags; bit<24> rsvd; bit<24> vni; bit<8> rsvd2; }\ntable l3_fwd {\n    key = { hdr.ipv4.dstAddr : lpm; }\n    actions = { set_nhop; drop; }\n    size = 16384;\n}\n~~~\n- 파서·테이블 키·액션을 프로그래머가 정의(프로토콜 독립성). PISA 칩, SmartNIC/DPU, BMv2·eBPF 타깃에 컴파일하고 P4Runtime으로 테이블을 채운다. 인밴드 텔레메트리(INT)처럼 패킷에 홉별 큐 깊이를 기록하는 기능을 직접 만들 수 있다.\n\n## 5. NFV 참조 구조(ETSI)\n| 블록 | 역할 | 실무 대응 |\n|---|---|---|\n| VNF / EMS | 가상화된 망 기능과 그 요소 관리 | vRouter, vFW, vEPC |\n| NFVI | 가상화 계층 + 컴퓨트·스토리지·네트워크 자원 | KVM, OVS-DPDK, SR-IOV |\n| VIM | NFVI 자원 할당·관리 | OpenStack, 쿠버네티스 |\n| VNFM | VNF 생명주기(배포·확장·치유·종료) | 벤더 VNFM, 오퍼레이터 |\n| NFVO | 네트워크 서비스 오케스트레이션, 다중 VIM | ONAP, OSM |\n\n- 가상화 오버헤드(인터럽트·vSwitch 복사)를 줄이려고 DPDK(폴링 모드 사용자 공간 드라이버), SR-IOV(NIC 가상 기능 직접 할당), CPU 고정·NUMA 정렬을 쓴다. CNF(컨테이너 망 기능)는 쿠버네티스 오퍼레이터·Helm으로 생명주기를 관리하며 5G 코어 SBA가 대표적이다.\n\n## 6. SDN vs NFV, 그리고 SFC\n| 구분 | SDN | NFV |\n|---|---|---|\n| 분리 대상 | 제어 평면 ↔ 데이터 평면 | 망 기능 ↔ 전용 하드웨어 |\n| 핵심 산물 | 프로그래머블 망(전역 제어) | VNF·CNF(소프트웨어 기능) |\n| 표준 주도 | ONF, IETF | ETSI NFV ISG |\n| 주 무대 | 데이터센터·WAN·캠퍼스 | 통신사 코어·엣지 |\n| 결합 | SFC: SDN이 VNF들 사이 트래픽 경로를 엮음 | |\n\n~~~python\n# 서비스 기능 체이닝(SFC): NSH 서비스 경로 헤더(SPI 24비트 + SI 8비트)로 경로 추적\nimport struct\n\ndef nsh_sph(spi, si):\n    return struct.pack('!I', (spi << 8) | si)        # Service Path Header 4바이트\n\ndef parse_sph(b):\n    v, = struct.unpack('!I', b)\n    return v >> 8, v & 0xFF\n\n# SFF(전달기)의 경로 테이블: (SPI, SI) → 다음 서비스 기능(SF)\nPATHS = {10: ['FW', 'IPS', 'LB'], 20: ['FW', 'NAT']}\nFIB = {}\nfor spi, sfs in PATHS.items():\n    for i, sf in enumerate(sfs):\n        FIB[(spi, 255 - i)] = sf\nSF_ACTION = {'FW': '허용', 'IPS': '시그니처 통과', 'LB': '백엔드 10.0.0.7 선택', 'NAT': 'SNAT 203.0.113.5'}\n\ndef classify(pkt):                                    # 분류기: 정책 → 경로 선택\n    return 10 if pkt['dport'] == 443 else 20\n\nfor pkt in ({'dport': 443}, {'dport': 53}):\n    hdr = nsh_sph(classify(pkt), 255)\n    trace = []\n    while True:\n        spi, si = parse_sph(hdr)\n        sf = FIB.get((spi, si))\n        if sf is None:                                # 체인 끝 → NSH 제거 후 일반 전달\n            trace.append(f'끝(SI={si})')\n            break\n        trace.append(f'{sf}[{SF_ACTION[sf]}]')\n        hdr = nsh_sph(spi, si - 1)                    # SF가 SI를 1 감소\n    print(f\"dport {pkt['dport']:>3} SPI={classify(pkt)} hdr0={nsh_sph(classify(pkt), 255).hex()}:\", ' → '.join(trace))\n# → dport 443 SPI=10 hdr0=00000aff: FW[허용] → IPS[시그니처 통과] → LB[백엔드 10.0.0.7 선택] → 끝(SI=252)\n# → dport  53 SPI=20 hdr0=000014ff: FW[허용] → NAT[SNAT 203.0.113.5] → 끝(SI=253)\n~~~\n\n## 7. 실무 연결·최신 동향\n- 하이퍼스케일러: Google B4(SIGCOMM 2013)처럼 사설 WAN을 중앙 TE로 운용. 클라우드 VPC 자체가 호스트 vSwitch를 컨트롤러가 프로그래밍하는 SDN이다.\n- OVS·OVN은 OpenFlow로 오버레이를 구현해 OpenStack·일부 쿠버네티스 CNI의 데이터 평면이 됐고, 최근 호스트 데이터 평면은 eBPF/XDP(Cilium)로 넘어가는 추세다.\n- 프로그래머블 스위치 칩 Tofino는 Intel이 2023년 초 네트워크 스위치 사업 중단과 함께 개발을 멈췄고, P4는 SmartNIC/DPU·소프트웨어 타깃 쪽으로 무게가 옮겨 갔다.\n- SD-WAN·인텐트 기반 네트워킹·네트워크 자동화(GitOps)는 SDN 사상의 실용적 후손이다.\n\n> 기술사 포인트: \"SDN=제어/전달 분리, NFV=기능/하드웨어 분리, 둘은 독립·보완\"을 비교표로 먼저 못 박고, OpenFlow 파이프라인 처리 절차와 반응형 vs 선제형의 맞바꿈(지연·TCAM·컨트롤러 의존)을 쓰면 깊이가 드러난다. 견해에는 컨트롤러 가용성·확장성 설계와 CNF 전환 시 데이터 평면 가속(DPDK·SR-IOV) 방안을 넣는다.",
 "sum": "SDN은 제어 평면을 분리·논리적으로 중앙화해 노스바운드·사우스바운드 API로 망을 프로그래밍하며, OpenFlow는 우선순위 매칭·명령어·카운터를 가진 다중 테이블 파이프라인, P4는 파서와 테이블 구조까지 정의한다. NFV는 망 기능을 범용 서버의 VNF·CNF로 옮기고 ETSI MANO(NFVO·VNFM·VIM)가 관리하며, SDN이 이들을 SFC(NSH)로 엮어 서비스를 구성한다.",
 "essay": {
  "q": "SDN과 NFV에 대하여 가. SDN 구조(3계층·API)와 OpenFlow 흐름 테이블 처리 절차 나. ETSI NFV 참조 구조와 CNF로의 진화 다. SDN과 NFV의 비교 및 서비스 기능 체이닝(SFC) 적용 방안을 설명하시오.",
  "intro": "벤더 종속·장비별 설정의 한계를 넘기 위해 SDN은 제어/전달을, NFV는 기능/하드웨어를 분리해 망을 소프트웨어처럼 다루게 한다.",
  "body": [
   "SDN 3계층(응용·제어·인프라)과 노스바운드·사우스바운드·이스트웨스트 API, 컨트롤러 클러스터링",
   "OpenFlow 엔트리 구성(매치·우선순위·카운터·명령어·타임아웃), 다중 테이블·table-miss·그룹/미터, 반응형 vs 선제형, P4와의 차이",
   "ETSI NFV: VNF·NFVI·MANO(NFVO·VNFM·VIM), DPDK·SR-IOV, CNF·쿠버네티스 전환",
   "SDN vs NFV 비교표와 SFC(분류기·SFF·NSH의 SPI/SI) 구성 사례"
  ],
  "concl": "SDN·NFV는 클라우드 네이티브 망(eBPF·CNF·인텐트 자동화)으로 흡수되고 있으며, 성공 조건은 컨트롤러 가용성과 데이터 평면 성능 보장이라고 본다.",
  "kw": [
   "제어 평면 분리",
   "노스바운드",
   "사우스바운드",
   "OpenFlow",
   "table-miss",
   "P4",
   "MANO",
   "CNF",
   "NSH"
  ]
 },
 "rel": [
  "ad-dc-fabric",
  "ad-cloud-k8s-net",
  "ad-mobile-5g"
 ]
},
{
 "id": "ad-dc-fabric",
 "s": "ad",
 "area": "데이터센터·클라우드",
 "title": "데이터센터 네트워크: Clos 패브릭과 VXLAN-EVPN",
 "kw": [
  "스파인-리프",
  "Clos",
  "과구독비",
  "ECMP",
  "BGP 언더레이",
  "VXLAN·VNI",
  "EVPN 경로 유형 2·5",
  "애니캐스트 게이트웨이"
 ],
 "cues": [
  [
   "전통 3계층(코어·집선·액세스) 구조의 한계와 스파인-리프가 해결하는 점은?",
   "3계층은 남북(클라이언트-서버) 트래픽 중심으로 설계돼 ① 동서(서버 간) 트래픽이 집선·코어를 거쳐 홉 수와 지연이 들쭉날쭉 ② STP가 이중 링크 절반을 차단해 대역 낭비 ③ 상위 계층 과구독 누적 ④ 스케일업(더 큰 섀시) 의존. 스파인-리프(2단 Clos)는 모든 리프가 모든 스파인에 연결돼 어느 서버 쌍이든 리프-스파인-리프 3홉으로 같고, L3 ECMP로 모든 링크를 활성화하며 스파인 추가로 수평 확장한다."
  ],
  [
   "과구독비(oversubscription)는 어떻게 계산하고 어떤 값을 고르는가?",
   "리프의 다운링크 총대역 ÷ 업링크 총대역. 예: 48×25G 다운(1200G) + 8×100G 업(800G) → 1.5:1. 일반 웹·업무 서버는 3:1 안팎도 허용되지만 스토리지·빅데이터는 2:1 이하, AI 학습 백엔드는 1:1(비차단)으로 설계한다. 스파인 수는 리프 업링크 수, 최대 리프 수는 스파인 포트 수로 결정되며, 더 크게는 3단 Clos(슈퍼 스파인/팟)로 확장한다."
  ],
  [
   "ECMP 해시 분산의 원리와 문제점, 대응은?",
   "스위치가 5-튜플(출발지·목적지 IP, 프로토콜, 포트)을 해시해 같은 흐름은 같은 경로로 보내(순서 보장) 여러 등비용 경로에 나눈다. 흐름 수가 많으면 균등하지만 ① 소수 코끼리 흐름 충돌로 특정 링크 혼잡 ② 링크 장애 시 mod N 재해시가 살아 있는 링크의 흐름까지 대거 이동(약 2/3) ③ 해시 편광. 대응: 탄력적(resilient) 해시(버킷 테이블에서 죽은 버킷만 재배정), 플로렛(flowlet) 스위칭, 적응형 라우팅, 패킷 스프레잉."
  ],
  [
   "VXLAN 헤더 구조와 MTU 오버헤드 50바이트의 구성은?",
   "VXLAN(RFC 7348)은 L2 프레임을 UDP(목적지 포트 4789)로 감싸는 MAC-in-UDP 오버레이. VXLAN 헤더 8바이트 = 플래그 8비트(I비트=VNI 유효) + 예약 24 + VNI 24비트(약 1,677만 세그먼트) + 예약 8. 오버헤드는 외부 IPv4 20 + UDP 8 + VXLAN 8 + 내부 이더넷 14 = 50바이트(외부 IPv6면 70)라서 언더레이 IP MTU가 1500이면 내부 IP MTU는 1450. 그래서 언더레이를 9000급 점보로 키운다. 출발지 UDP 포트는 내부 헤더 해시로 정해 언더레이 ECMP 엔트로피를 준다."
  ],
  [
   "EVPN 제어 평면은 무엇을 하며 경로 유형 2와 5의 차이는?",
   "EVPN(RFC 7432, VXLAN 적용 RFC 8365)은 MP-BGP(AFI 25/SAFI 70)로 MAC·IP 도달성을 광고해 데이터 평면 플러딩 학습을 대체한다. 유형 2(MAC/IP Advertisement)는 호스트 MAC과 IP(/32)를 VNI·VTEP과 함께 광고해 ARP 억제·이동성(시퀀스 번호)·대칭 IRB를 지원한다. 유형 3(IMET)은 BUM 복제 목록, 유형 5(IP Prefix, RFC 9136)는 서브넷 프리픽스를 L3 VNI로 광고해 외부 경로·서브넷 간 라우팅에 쓴다."
  ],
  [
   "분산 애니캐스트 게이트웨이와 대칭 IRB란?",
   "모든 리프(VTEP)가 같은 게이트웨이 IP·MAC을 갖고 각자 첫 홉 라우팅을 하므로 VM·파드가 어느 리프로 옮겨도 ARP 재학습 없이 가장 가까운 리프에서 라우팅된다(헤어피닝 제거, VRRP 불필요). 대칭 IRB(RFC 9135)는 입구·출구 VTEP 모두에서 라우팅하고 VRF별 L3 VNI로 전달해, 모든 리프에 모든 서브넷을 둘 필요가 없어 확장성이 좋다(비대칭 IRB는 입구에서만 라우팅하므로 모든 VNI를 모든 리프에 설정해야 함)."
  ]
 ],
 "notes": "## 1. 개념: 왜 Clos인가\n- 가상화·마이크로서비스·분산 스토리지로 데이터센터 트래픽의 대부분이 서버 간 **동서 트래픽**이 됐다. 3계층(코어·집선·액세스) + STP 구조는 홉 수 불균일, 차단 링크, 과구독 누적, 섀시 스케일업 한계가 있다.\n- **Clos(스파인-리프)**: 리프(ToR)마다 모든 스파인에 연결. 어떤 두 서버도 리프→스파인→리프로 홉 수가 같고(예측 가능한 지연), 모든 링크를 L3 ECMP로 활성화. 확장은 스파인(대역)·리프(포트) 추가로 수평적이다.\n- 언더레이는 L3(eBGP가 사실상 표준: 리프마다 ASN, 단순한 정책·빠른 수렴, RFC 7938) 또는 OSPF/IS-IS, 오버레이는 VXLAN + EVPN.\n\n## 2. 규모와 과구독비\n~~~python\n# 스파인-리프(2단 Clos) 규모와 과구독비 계산\ndef leaf_spine(leaf_down, down_gbps, leaf_up, up_gbps, spine_ports):\n    oversub = (leaf_down * down_gbps) / (leaf_up * up_gbps)\n    spines = leaf_up                 # 리프 업링크 1개당 스파인 1대(풀 메시)\n    leaves = spine_ports             # 스파인 포트 수 = 최대 리프 수\n    servers = leaves * leaf_down\n    return oversub, spines, leaves, servers\n\ncases = [\n    ('25G 서버, 48×25G + 8×100G', 48, 25, 8, 100, 64),\n    ('100G 서버, 32×100G + 8×400G', 32, 100, 8, 400, 64),\n    ('AI 백엔드, 32×400G + 32×400G', 32, 400, 32, 400, 64),\n]\nfor name, *args in cases:\n    o, s, l, n = leaf_spine(*args)\n    print(f'{name}: 과구독 {o:.2f}:1, 스파인 {s}, 리프 {l}, 서버 포트 {n}')\n\n# 3단(k-ary fat-tree, 모든 스위치 k포트): 호스트 k³/4, 스위치 5k²/4, 과구독 1:1\nfor k in (16, 32, 64):\n    print(f'fat-tree k={k}: 호스트 {k**3 // 4}, 스위치 {5 * k * k // 4}')\n# → 25G 서버, 48×25G + 8×100G: 과구독 1.50:1, 스파인 8, 리프 64, 서버 포트 3072\n# → 100G 서버, 32×100G + 8×400G: 과구독 1.00:1, 스파인 8, 리프 64, 서버 포트 2048\n# → AI 백엔드, 32×400G + 32×400G: 과구독 1.00:1, 스파인 32, 리프 64, 서버 포트 2048\n# → fat-tree k=16: 호스트 1024, 스위치 320\n# → fat-tree k=32: 호스트 8192, 스위치 1280\n# → fat-tree k=64: 호스트 65536, 스위치 5120\n~~~\n\n| 워크로드 | 권장 과구독 | 이유 |\n|---|---|---|\n| 일반 웹·업무 | 3:1 안팎 | 평균 이용률 낮음 |\n| 스토리지·분석 | ≤ 2:1 | 셔플·복제 트래픽 |\n| AI 학습 백엔드 | 1:1 | 집합 통신 동기화, 가장 느린 링크가 전체 속도 |\n\n## 3. ECMP와 해시 분산\n- 같은 흐름은 같은 경로(순서 보장), 흐름 간에는 해시로 분산. 흐름이 많고 작으면 균등하지만 코끼리 흐름 몇 개가 한 링크에 몰리면 혼잡이 생긴다. 링크 장애 때 mod N 재해시는 살아 있는 경로의 흐름까지 옮겨 TCP 재정렬·상태ful 장비(LB·방화벽) 세션 단절을 부른다.\n\n~~~python\n# ECMP: 5-튜플 해시 분산, 코끼리 흐름 충돌, 링크 장애 시 모듈러 vs 탄력적(resilient) 해시\nimport random, zlib\nfrom collections import Counter\nrandom.seed(7)\n\ndef h(flow):\n    return zlib.crc32(repr(flow).encode())\n\nflows = [(f'10.0.{random.randrange(256)}.{random.randrange(1, 255)}', '10.9.0.10',\n          6, random.randrange(32768, 61000), 443) for _ in range(4000)]\nN = 4\nload = Counter(h(f) % N for f in flows)\nprint('쥐 흐름 4000개 분산', [load[i] for i in range(N)])\n\neleph = flows[:8]                        # 8개 코끼리 흐름(각 100G) → 4링크\nel = Counter(h(f) % N for f in eleph)\nprint('코끼리 8개 분산', [el[i] for i in range(N)], '→ 최대 링크 부하', max(el.values()) * 100, 'G (이상적 200G)')\n\n# 링크 3번 장애: 모듈러 재해시(mod 3) vs 버킷 64개 탄력적 해시(죽은 버킷만 재배정)\nbefore = {f: h(f) % N for f in flows}\nmod3 = {f: [0, 1, 2][h(f) % 3] for f in flows}\nmoved_mod = sum(before[f] != mod3[f] for f in flows if before[f] != 3)\nB = 64\nbucket = [i % N for i in range(B)]\nalive = [0, 1, 2]\nnew_bucket = [b if b != 3 else alive[i % 3] for i, b in enumerate(bucket)]\nres = {f: new_bucket[h(f) % B] for f in flows}\nold_res = {f: bucket[h(f) % B] for f in flows}\nmoved_res = sum(old_res[f] != res[f] for f in flows if old_res[f] != 3)\nsurvivors = sum(1 for f in flows if before[f] != 3)\nprint(f'살아 있는 링크의 흐름 중 경로 변경: 모듈러 {moved_mod / survivors:.0%}, 탄력적 {moved_res}건')\n# → 쥐 흐름 4000개 분산 [981, 980, 1022, 1017]\n# → 코끼리 8개 분산 [0, 2, 2, 4] → 최대 링크 부하 400 G (이상적 200G)\n# → 살아 있는 링크의 흐름 중 경로 변경: 모듈러 66%, 탄력적 0건\n~~~\n\n## 4. VXLAN 캡슐화\n~~~text\n[외부 Eth 14][외부 IPv4 20][UDP 8: sport=해시, dport=4789][VXLAN 8][내부 Eth 14][내부 IP ...]\nVXLAN 헤더: |Flags 8 (I=1)|Reserved 24|VNI 24|Reserved 8|\n~~~\n- VTEP(VXLAN Tunnel End Point)이 캡슐화·역캡슐화. VNI 24비트로 VLAN 4094개 한계를 넘는 멀티 테넌트 L2 세그먼트를 제공한다.\n\n~~~python\n# VXLAN 캡슐화: 헤더 생성·파싱, 오버헤드와 내부 MTU, 엔트로피용 UDP 출발지 포트\nimport struct, zlib\n\ndef vxlan_hdr(vni):\n    # Flags(8: I비트=0x08) | Reserved(24) | VNI(24) | Reserved(8)\n    return struct.pack('!II', 0x08 << 24, vni << 8)\n\ndef parse_vxlan(b):\n    w1, w2 = struct.unpack('!II', b[:8])\n    return {'I': bool(w1 >> 24 & 0x08), 'VNI': w2 >> 8}\n\ndef ipv4_checksum(h):\n    s = sum(struct.unpack('!10H', h))\n    s = (s & 0xFFFF) + (s >> 16)\n    s = (s & 0xFFFF) + (s >> 16)\n    return ~s & 0xFFFF\n\ninner = bytes.fromhex('02000000000a 02000000000b 0800') + bytes(46)   # 내부 이더넷 프레임 60B\n# 출발지 포트 = 내부 헤더 해시 → 49152~65535 (언더레이 ECMP 엔트로피)\nsport = 49152 + zlib.crc32(inner[:14]) % 16384\nvx = vxlan_hdr(10010)\nudp = struct.pack('!HHHH', sport, 4789, 8 + len(vx) + len(inner), 0)  # UDP 체크섬 0 허용(IPv4)\ntotal = 20 + len(udp) + len(vx) + len(inner)\nip = bytearray(struct.pack('!BBHHHBBH4s4s', 0x45, 0, total, 1, 0x4000, 64, 17, 0,\n                           bytes([10, 0, 0, 11]), bytes([10, 0, 0, 12])))     # VTEP 루프백 간\nip[10:12] = struct.pack('!H', ipv4_checksum(bytes(ip)))\npkt = bytes(ip) + udp + vx + inner\n\nprint('VXLAN 헤더', vx.hex(), parse_vxlan(vx))\nprint('UDP sport', sport, 'dport', struct.unpack('!H', pkt[22:24])[0])\nassert ipv4_checksum(pkt[:20]) == 0                  # 수신 측 검증: 합이 0\nassert parse_vxlan(pkt[28:36])['VNI'] == 10010 and pkt[36:] == inner\n\noverhead = 20 + 8 + 8 + 14     # 외부 IP + UDP + VXLAN + 내부 이더넷 (외부 IP MTU 기준)\nprint('오버헤드', overhead, 'B (외부 IPv6이면', 40 + 8 + 8 + 14, 'B)')\nfor under in (1500, 9000):\n    print(f'언더레이 IP MTU {under} → 오버레이(내부) IP MTU {under - overhead}')\nprint('VNI 공간', 2**24, 'vs VLAN', 4094)\n# → VXLAN 헤더 0800000000271a00 {'I': True, 'VNI': 10010}\n# → UDP sport 54624 dport 4789\n# → 오버헤드 50 B (외부 IPv6이면 70 B)\n# → 언더레이 IP MTU 1500 → 오버레이(내부) IP MTU 1450\n# → 언더레이 IP MTU 9000 → 오버레이(내부) IP MTU 8950\n# → VNI 공간 16777216 vs VLAN 4094\n~~~\n\n## 5. EVPN 제어 평면\n| 경로 유형 | 이름 | 용도 |\n|---|---|---|\n| 1 | Ethernet A-D | 멀티호밍(ESI) 대량 철회·별칭 |\n| 2 | MAC/IP Advertisement | 호스트 MAC·IP + VNI 광고, ARP 억제, 이동성 |\n| 3 | Inclusive Multicast Ethernet Tag | BUM 트래픽 수신 VTEP 목록(헤드엔드 복제) |\n| 4 | Ethernet Segment | 멀티호밍 DF(지정 전달자) 선출 |\n| 5 | IP Prefix (RFC 9136) | 서브넷·외부 프리픽스를 L3 VNI로 광고 |\n\n- 플러드·학습 방식(멀티캐스트 언더레이) 대신 BGP로 도달성을 배포하므로 BUM이 줄고, ESI 멀티호밍으로 MLAG 없이 서버 이중화(액티브-액티브)가 된다.\n- **분산 애니캐스트 게이트웨이**: 모든 리프가 같은 GW IP/MAC → 워크로드 이동 시에도 로컬 리프에서 라우팅. **대칭 IRB**(RFC 9135): 입구·출구 VTEP 모두 라우팅, VRF당 L3 VNI 하나로 테넌트 분리.\n\n## 6. 실무 연결·최신 동향\n- 멀티 테넌트: 테넌트=VRF(L3 VNI), 세그먼트=L2 VNI, 경로 대상(RT)으로 가져오기·내보내기 정책. 쿠버네티스 노드는 리프와 BGP 피어링(Calico·Cilium BGP)해 파드 CIDR·서비스 VIP를 광고하기도 한다.\n- 장비 독립 운영: SONiC 같은 개방형 NOS, FRR로 EVPN을 구성하고 intent(YAML)→설정 생성→검증(Batfish류) 파이프라인으로 자동화한다.\n- AI 백엔드는 같은 Clos라도 1:1, 레일 최적화, 무손실·적응형 라우팅이 필요해 별도 설계한다(ad-ai-network 참고).\n\n> 기술사 포인트: 3계층 한계 → Clos 구조 그림 → 과구독비 계산 → ECMP·해시 문제 → VXLAN 헤더 표와 50바이트 MTU 계산 → EVPN 경로 유형 표 → 애니캐스트 GW·대칭 IRB 순서로 쓰고, 견해에 MTU 일관성·언더레이 BGP 설계·자동화 검증을 넣는다.",
 "sum": "스파인-리프 Clos는 모든 리프를 모든 스파인에 연결해 동서 트래픽에 균일한 홉과 L3 ECMP 다중 경로를 주며, 과구독비(다운/업 대역)와 스파인·리프 포트 수가 규모를 정한다. 오버레이는 VXLAN(UDP 4789, VNI 24비트, 오버헤드 50바이트)이 L2를 확장하고, EVPN(MP-BGP)이 유형 2·5 경로로 MAC·IP·프리픽스를 배포해 ARP 억제·멀티호밍·애니캐스트 게이트웨이·대칭 IRB를 제공한다.",
 "essay": {
  "q": "데이터센터 네트워크에 대하여 가. 3계층 구조의 한계와 스파인-리프(Clos) 구조 및 과구독비 산정 나. VXLAN 캡슐화 구조와 MTU 설계 다. EVPN 제어 평면(경로 유형)과 분산 애니캐스트 게이트웨이를 설명하시오.",
  "intro": "동서 트래픽 중심·멀티 테넌트·워크로드 이동성이라는 요구가 L3 Clos 언더레이와 VXLAN-EVPN 오버레이 조합을 데이터센터 표준으로 만들었다.",
  "body": [
   "3계층+STP 한계(홉 불균일·차단 링크·과구독 누적)와 Clos 구조, 과구독비 계산(예: 48×25G/8×100G=1.5:1), 스파인·리프 수 산정",
   "ECMP 5-튜플 해시와 코끼리 흐름 충돌, 탄력적 해시·플로렛, eBGP 언더레이",
   "VXLAN 헤더(I 플래그·VNI 24비트·UDP 4789·sport 엔트로피)와 50/70바이트 오버헤드, 점보 MTU",
   "EVPN 경로 유형 1~5, ARP 억제·ESI 멀티호밍, 분산 애니캐스트 게이트웨이와 대칭 IRB(L3 VNI)"
  ],
  "concl": "Clos+VXLAN-EVPN은 개방형 NOS와 인텐트 기반 자동화로 운영 복잡도를 줄여야 효과가 나며, AI 백엔드는 무손실·1:1 별도 패브릭으로 분리 설계해야 한다고 본다.",
  "kw": [
   "스파인-리프",
   "Clos",
   "과구독비",
   "ECMP",
   "VXLAN",
   "VNI",
   "4789",
   "EVPN",
   "애니캐스트 게이트웨이"
  ]
 },
 "rel": [
  "ad-sdn-nfv",
  "ad-ai-network",
  "ip-bgp"
 ]
},
{
 "id": "ad-ai-network",
 "s": "ad",
 "area": "최신 동향",
 "title": "AI 클러스터 네트워크: RDMA·RoCE·InfiniBand·Ultra Ethernet",
 "kw": [
  "all-reduce",
  "RDMA·QP",
  "RoCEv2",
  "InfiniBand",
  "PFC·ECN·DCQCN",
  "레일 최적화",
  "패킷 스프레잉",
  "Ultra Ethernet"
 ],
 "cues": [
  [
   "AI 학습 트래픽은 일반 데이터센터 트래픽과 무엇이 다른가?",
   "① 집합 통신(all-reduce·all-gather·reduce-scatter·all-to-all)이 반복 단계마다 모든 GPU를 동기화 ② 소수의 거대한 코끼리 흐름이라 흐름 엔트로피가 낮아 ECMP 해시 충돌에 취약 ③ 버스트가 동시 발생(incast) ④ 가장 느린 링크·GPU가 전체 단계 시간을 결정(꼬리 지연이 곧 처리량) ⑤ 손실·재전송에 매우 민감. 그래서 1:1 비차단, 무손실 또는 손실에 강한 전송, 다중 경로 분산이 핵심 요구다."
  ],
  [
   "RDMA의 원리(커널 우회·제로카피·QP)는?",
   "RDMA는 NIC가 원격 호스트 메모리에 직접 읽기·쓰기한다. ① 커널 우회: 응용이 등록된 메모리와 큐에 직접 작업 요청(WQE)을 넣고 NIC가 처리 ② 제로카피: 소켓 버퍼 복사 없이 NIC DMA ③ CPU 오프로드: 전송 계층(순서·재전송·ACK)을 NIC 하드웨어가 수행. 통신 단위는 송신·수신 큐 쌍인 QP(Queue Pair)와 완료 큐(CQ)이며, RC(신뢰 연결)·UD 등 전송 유형과 SEND/RECV, RDMA WRITE/READ 연산이 있다. GPUDirect RDMA는 GPU 메모리를 NIC가 직접 읽는다."
  ],
  [
   "InfiniBand와 RoCEv2를 비교하면?",
   "InfiniBand는 RDMA를 위해 설계된 별도 망(크레딧 기반 링크 무손실, 서브넷 관리자 중앙 라우팅, 적응형 라우팅, SHARP 망내 연산)으로 성능·운영 일관성이 높지만 단일 벤더 생태계와 별도 운영 역량이 필요하다. RoCEv2는 IB 전송 계층을 UDP(목적지 포트 4791)/IP 위에 올려 표준 이더넷·L3 Clos에서 라우팅되며 비용·인력·멀티 벤더 장점이 있으나, 원래 RC 전송이 손실에 약해(go-back-N) PFC·ECN 등 무손실 튜닝이 필요하다."
  ],
  [
   "무손실 이더넷의 PFC·ECN·DCQCN은 어떻게 동작하고 어떤 문제가 있는가?",
   "PFC(802.1Qbb)는 우선순위별로 수신 버퍼가 임계에 이르면 상류에 PAUSE를 보내 손실을 막고, 헤드룸은 왕복 전파 중 도착하는 바이트를 흡수해야 한다. ECN은 큐가 Kmin을 넘으면 확률적으로 CE 표시를 하고, 수신 NIC가 CNP를 보내 송신 NIC가 DCQCN으로 속도를 곱셈 감소·빠른 회복한다. 문제: PFC는 혼잡을 상류로 퍼뜨려 헤드오브라인 차단·혼잡 확산, 순환 버퍼 의존 시 PFC 교착(deadlock), PAUSE 폭풍이 생기며, 그래서 ECN을 먼저 작동시키고 PFC는 최후 안전망으로 둔다."
  ],
  [
   "레일 최적화(rail-optimized) 토폴로지와 스케일업·스케일아웃의 구분은?",
   "서버 내 GPU k번(예: 8개 중 k번)의 NIC들을 모두 같은 레일 리프 스위치에 연결해, 같은 순번 GPU 간 통신이 1홉으로 끝나게 하는 구조다. 서버 내부는 NVLink로 GPU를 묶어 서버 내·레일 간 전달을 처리한다. 스케일업은 NVLink·NVSwitch처럼 메모리 의미론의 초고대역 도메인(GB200 NVL72: 72 GPU, GPU당 1.8 TB/s)이고, 스케일아웃은 RoCE·InfiniBand로 수천~수만 GPU를 잇는 망이다."
  ],
  [
   "Ultra Ethernet(UEC 1.0)의 핵심 내용은?",
   "Ultra Ethernet Consortium이 2025년 6월 11일 사양 1.0을 공개했다. ① UET(Ultra Ethernet Transport): 연결 설정 지연 없는 일시적 PDC, libfabric API ② 패킷 단위 ECMP 스프레잉(패킷마다 다른 엔트로피 값)과 순서 무관 전달 ③ 혼잡 제어 NSCC(ECN·RTT 기반 송신 측)와 RCCC(수신 측 크레딧) ④ 선택적 패킷 트리밍(손실 대신 헤더만 전달해 빠른 손실 감지) ⑤ 링크 계층 LLR(링크 단위 재전송)·CBFC(크레딧 기반 흐름 제어) ⑥ 프로파일 AI Base·AI Full·HPC. PFC 의존을 줄이고 손실을 빠르게 복구하는 방향이다."
  ]
 ],
 "notes": "## 1. AI 학습 트래픽의 특성\n- 데이터 병렬 학습은 매 단계 기울기를 **all-reduce**로 합치고, 텐서·파이프라인·전문가(MoE) 병렬은 all-gather·reduce-scatter·all-to-all을 쓴다. 단계는 가장 늦은 참여자를 기다리므로 **꼬리 지연 = 학습 속도**다.\n- 흐름 수는 적고 각 흐름은 거대(코끼리)해 **엔트로피가 낮다** → ECMP 해시 충돌이 그대로 성능 저하. 동시 버스트(incast)와 손실 민감성 때문에 일반 DC와 분리된 **백엔드(스케일아웃) 망**을 1:1로 따로 둔다.\n\n## 2. 집합 통신량: 링 all-reduce\n- 링 all-reduce = reduce-scatter(N−1 단계) + all-gather(N−1 단계). GPU당 송신량 2(N−1)/N × S로 N이 커져도 2S에 수렴(대역 최적), 대신 단계 수가 2(N−1)로 늘어 지연항이 선형 증가.\n\n~~~python\n# 링 all-reduce를 직접 시뮬레이션해 GPU당 송신량 = 2(N−1)/N × S 임을 확인\nN, CH = 4, 3                                   # GPU 4개, 청크당 원소 3개\ndata = [[float(r * 100 + i) for i in range(N * CH)] for r in range(N)]\nexpect = [sum(col) for col in zip(*data)]\nchunk = lambda c: slice(c * CH, (c + 1) * CH)\nsent = [0] * N\n\n# ① reduce-scatter: N−1 단계, 단계 s에 GPU r은 청크 (r−s) mod N을 오른쪽에 보내고 누적\nfor s in range(N - 1):\n    msgs = [(r, (r - s) % N, data[r][chunk((r - s) % N)]) for r in range(N)]\n    for r, c, buf in msgs:\n        dst = (r + 1) % N\n        sent[r] += len(buf)\n        data[dst][chunk(c)] = [a + b for a, b in zip(data[dst][chunk(c)], buf)]\n# 이제 GPU r은 청크 (r+1) mod N의 최종 합을 가짐\n# ② all-gather: N−1 단계, 완성된 청크를 돌려 복사\nfor s in range(N - 1):\n    msgs = [(r, (r + 1 - s) % N, data[r][chunk((r + 1 - s) % N)]) for r in range(N)]\n    for r, c, buf in msgs:\n        sent[r] += len(buf)\n        data[(r + 1) % N][chunk(c)] = list(buf)\n\nassert all(row == expect for row in data)\nS = N * CH\nprint('GPU당 송신 원소', sent, '공식 2(N−1)/N×S =', 2 * (N - 1) / N * S)\n# → GPU당 송신 원소 [18, 18, 18, 18] 공식 2(N−1)/N×S = 18.0\n~~~\n\n~~~python\n# all-reduce 시간 모델(α-β): 링 vs 트리, 그리고 GPU 수 증가의 영향\nalpha = 5e-6                     # 단계당 지연 5 μs (예시값)\nB = 400e9 / 8                    # 400 Gb/s NIC → 50 GB/s\nS = 2 * 7e9                      # 70억 파라미터 bf16 기울기 = 14 GB\n\ndef ring(N):\n    return 2 * (N - 1) * alpha + 2 * (N - 1) / N * S / B\n\ndef tree(N):                      # 파이프라인 이중 이진 트리 근사: 지연 2log₂N, 대역 2S/B\n    return 2 * (N.bit_length() - 1) * alpha + 2 * S / B\n\nfor N in (8, 64, 1024, 16384):\n    print(f'N={N:>5}: 링 {ring(N) * 1e3:7.2f} ms, 트리 {tree(N) * 1e3:7.2f} ms, 링 지연항 {2 * (N - 1) * alpha * 1e3:6.2f} ms')\n# 작은 메시지(1 MB)는 지연항이 지배 → 트리가 유리\nS = 1e6\nprint(f'1MB, N=1024: 링 {ring(1024) * 1e3:.3f} ms, 트리 {tree(1024) * 1e3:.3f} ms')\n# → N=    8: 링  490.07 ms, 트리  560.03 ms, 링 지연항   0.07 ms\n# → N=   64: 링  551.88 ms, 트리  560.06 ms, 링 지연항   0.63 ms\n# → N= 1024: 링  569.68 ms, 트리  560.10 ms, 링 지연항  10.23 ms\n# → N=16384: 링  723.80 ms, 트리  560.14 ms, 링 지연항 163.83 ms\n# → 1MB, N=1024: 링 10.270 ms, 트리 0.140 ms\n~~~\n\n## 3. RDMA, InfiniBand vs RoCEv2\n| 구분 | InfiniBand | RoCEv2 | TCP/IP |\n|---|---|---|---|\n| 캡슐화 | IB 링크·네트워크 계층 | Eth/IP/UDP(4791)/IB BTH | Eth/IP/TCP |\n| 손실 처리 | 크레딧 기반 링크 무손실 | PFC+ECN(DCQCN) 튜닝 필요 | 손실 전제, 재전송 |\n| 라우팅 | 서브넷 관리자, 적응형 라우팅 | L3 ECMP(Clos) | L3 ECMP |\n| CPU 부담 | 하드웨어 전송 | 하드웨어 전송 | 커널 스택 |\n| 강점 | 성능·일관성, 망내 연산(SHARP) | 표준 이더넷·멀티 벤더·운영 인력 | 범용 |\n\n- RDMA는 커널 우회·제로카피·전송 오프로드로 μs급 지연과 낮은 CPU 사용을 얻는다. NIC 하드웨어의 RC 전송은 전통적으로 go-back-N이라 손실 1개가 큰 재전송을 부르므로, RoCE는 무손실 망을 가정해 왔다.\n- InfiniBand 스위치는 포트당 800 Gb/s(NVIDIA Quantum-X800, 144포트, SHARP v4)까지 나와 있다.\n\n## 4. 무손실 이더넷과 그 부작용\n~~~python\n# PFC 헤드룸(무손실 보장 버퍼) 근사 계산과 ECN 마킹 확률(DCQCN의 입력)\nrate = 400e9                 # 400 Gb/s\nv = 2e8                      # 케이블 전파 속도 ≈ 2×10⁸ m/s\nmtu = 4096 + 100             # RoCE MTU 4096 + 헤더 여유(B)\nt_resp = 1e-6                # PAUSE 생성·처리 응답 시간 1 μs 가정\n\ndef headroom(dist_m):\n    rtt_bytes = 2 * dist_m / v * rate / 8       # 왕복 전파 동안 날아오는 바이트\n    return rtt_bytes + 2 * mtu + rate / 8 * t_resp\n\nfor d in (3, 100, 2000):\n    print(f'케이블 {d:>4} m: 포트·우선순위당 헤드룸 ≈ {headroom(d) / 1024:7.1f} KiB')\n\n# RED식 ECN 마킹: Kmin 이하 0, Kmax 이상 1, 사이에서 선형으로 Pmax까지\nKmin, Kmax, Pmax = 100e3, 400e3, 0.2\ndef p_mark(q):\n    if q <= Kmin: return 0.0\n    if q >= Kmax: return 1.0\n    return (q - Kmin) / (Kmax - Kmin) * Pmax\nprint([round(p_mark(q * 1e3), 3) for q in (50, 150, 250, 399, 500)])\n\n# DCQCN 송신 측(근사): CNP 수신 → Rt←Rc, Rc←Rc(1−α/2), α←(1−g)α+g / CNP 없는 주기 → α←(1−g)α, Rc←(Rt+Rc)/2\nRt = Rc = 400.0; a, g = 1.0, 1 / 16\nfor ev in ['CNP', 'CNP', '-', '-', '-']:\n    if ev == 'CNP':\n        Rt, Rc, a = Rc, Rc * (1 - a / 2), (1 - g) * a + g\n    else:\n        a, Rc = (1 - g) * a, (Rt + Rc) / 2          # 빠른 회복(fast recovery)\n    print(f'{ev:>3}: Rc={Rc:6.1f} Gb/s (목표 Rt={Rt:5.1f}), α={a:.3f}')\n# → 케이블    3 m: 포트·우선순위당 헤드룸 ≈    58.5 KiB\n# → 케이블  100 m: 포트·우선순위당 헤드룸 ≈   105.9 KiB\n# → 케이블 2000 m: 포트·우선순위당 헤드룸 ≈  1033.6 KiB\n# → [0.0, 0.033, 0.1, 0.199, 1.0]\n# → CNP: Rc= 200.0 Gb/s (목표 Rt=400.0), α=1.000\n# → CNP: Rc= 100.0 Gb/s (목표 Rt=200.0), α=1.000\n# → -: Rc= 150.0 Gb/s (목표 Rt=200.0), α=0.938\n# → -: Rc= 175.0 Gb/s (목표 Rt=200.0), α=0.879\n# → -: Rc= 187.5 Gb/s (목표 Rt=200.0), α=0.824\n~~~\n\n- **PFC**는 혼잡을 상류로 전파해 무관한 흐름까지 멈추는 헤드오브라인 차단, 순환 버퍼 의존에 의한 **PFC 교착**, PAUSE 폭풍을 만든다. 대응: ECN 임계를 PFC보다 낮게, PFC 워치독, 업-다운 라우팅으로 순환 제거, 무손실 우선순위 최소화.\n- Meta는 SIGCOMM 2024 논문·블로그에서 2단 Clos RoCEv2 백엔드(AI Zone)를 쓰며 400G에서 DCQCN을 끄고 PFC + 집합 통신 라이브러리의 수신 측 허가(CTS) 방식으로 혼잡을 다뤘고, 낮은 엔트로피 때문에 QP 기반 해시(E-ECMP)와 QP 수 확대를 썼다고 밝혔다.\n\n## 5. 다중 경로: 해시의 한계와 패킷 스프레잉\n~~~python\n# 낮은 엔트로피: 코끼리 흐름 16개를 업링크 16개에 ECMP 해시 vs 패킷 스프레잉\nimport random, math\nrandom.seed(3)\nL = F = 16\ntrials, worst, perfect = 20000, 0.0, 0\nfor _ in range(trials):\n    loads = [0] * L\n    for _ in range(F):\n        loads[random.randrange(L)] += 1          # 흐름 단위 해시 = 무작위 링크\n    m = max(loads)\n    worst += m\n    perfect += (m == 1)\navg_max = worst / trials\nprint(f'평균 최대 링크 부하 {avg_max:.2f}개 흐름 → 집합 통신 속도 약 {1 / avg_max:.0%}')\nprint(f'충돌 0일 확률 시뮬 {perfect / trials:.6f}, 이론 16!/16^16 = {math.factorial(16) / 16**16:.2e}')\nprint('패킷 스프레잉(흐름을 모든 경로에 균등 분할) → 최대 부하 1.00 → 100%')\n# → 평균 최대 링크 부하 3.08개 흐름 → 집합 통신 속도 약 32%\n# → 충돌 0일 확률 시뮬 0.000000, 이론 16!/16^16 = 1.13e-06\n# → 패킷 스프레잉(흐름을 모든 경로에 균등 분할) → 최대 부하 1.00 → 100%\n~~~\n\n- 대응은 ① QP를 여러 개로 쪼개 엔트로피 증가 ② 적응형 라우팅(스위치가 큐 상태로 경로 선택) ③ **패킷 스프레잉**(패킷마다 경로 분산, 수신 측이 순서 무관 처리) ④ 레일 최적화로 대부분 통신을 1홉 레일 리프 안에 가두기.\n\n## 6. 스케일업 vs 스케일아웃, Ultra Ethernet\n| 구분 | 스케일업 | 스케일아웃 |\n|---|---|---|\n| 기술 | NVLink·NVSwitch, UALink | InfiniBand, RoCEv2, Ultra Ethernet |\n| 규모 | 랙 단위(GB200 NVL72: 72 GPU) | 수천~수만 GPU |\n| 대역 | GPU당 1.8 TB/s(NVLink 5세대) | GPU당 400~800 Gb/s NIC |\n| 의미론 | 메모리 load/store | 메시지·RDMA |\n\n- **UEC 1.0**(2025.6.11 공개, 562쪽): UET 전송(일시적 PDC, libfabric), 패킷 단위 ECMP 스프레잉, NSCC·RCCC 혼잡 제어, 선택적 패킷 트리밍, 링크 계층 LLR·CBFC, 프로파일 AI Base·AI Full·HPC. PFC에 기대지 않고 손실을 빠르게 감지·복구하는 쪽으로 설계 축을 옮겼다.\n- **UALink 200G 1.0**(2025.4): 개방형 스케일업 인터커넥트, 레인당 200G, 포드당 최대 1,024 가속기.\n\n> 기술사 포인트: \"AI 트래픽 특성(동기화·저엔트로피·꼬리 지연) → 요구(1:1·무손실·다중 경로) → 해법(RDMA, IB vs RoCE, PFC/ECN/DCQCN과 부작용, 레일 최적화) → 최신(UEC 1.0 패킷 스프레잉·LLR)\" 인과 사슬로 쓰고, all-reduce 2(N−1)/N·S 계산을 반드시 넣는다. 견해에는 운영 인력·벤더 종속·규모를 기준으로 IB와 이더넷을 고르는 기준을 제시한다.",
 "sum": "AI 학습은 집합 통신으로 모든 GPU를 동기화해 꼬리 지연이 곧 속도이고, 흐름 엔트로피가 낮아 ECMP 충돌에 취약하므로 1:1 백엔드 망이 필요하다. RDMA(커널 우회·제로카피·QP)를 InfiniBand나 RoCEv2(UDP 4791)로 쓰며, RoCE는 PFC·ECN·DCQCN으로 무손실을 만들지만 PFC 교착·HOL 차단이 생긴다. 링 all-reduce는 GPU당 2(N−1)/N×S를 보내며, UEC 1.0은 패킷 스프레잉·NSCC/RCCC·트리밍·LLR로 PFC 의존을 줄인다.",
 "essay": {
  "q": "AI 클러스터 네트워크에 대하여 가. AI 학습 트래픽 특성과 링 all-reduce 통신량 나. RDMA 원리와 InfiniBand·RoCEv2 비교, 무손실 이더넷(PFC·ECN·DCQCN)의 문제점 다. Ultra Ethernet 등 최신 동향과 설계 방안을 설명하시오.",
  "intro": "수만 GPU를 하나의 컴퓨터처럼 동기화해야 하는 AI 학습에서 네트워크는 GPU 활용률을 좌우하는 병목이 됐다.",
  "body": [
   "트래픽 특성(집합 통신·코끼리 흐름·저엔트로피·incast·꼬리 지연)과 링 all-reduce 2(N−1)/N×S, α-β 모델(링 vs 트리)",
   "RDMA(커널 우회·제로카피·QP·GPUDirect)와 InfiniBand vs RoCEv2 비교표",
   "PFC·ECN·DCQCN 동작, 헤드룸 계산, PFC 교착·HOL 차단과 대책(ECN 우선, 워치독)",
   "레일 최적화·패킷 스프레잉·적응형 라우팅, 스케일업(NVLink·UALink) vs 스케일아웃, UEC 1.0(UET·NSCC/RCCC·트리밍·LLR·CBFC)"
  ],
  "concl": "AI 망은 무손실 강제에서 손실 허용·빠른 복구·패킷 단위 다중 경로로 이동 중이며, 규모와 운영 역량을 기준으로 IB와 이더넷(UEC)을 선택해야 한다고 본다.",
  "kw": [
   "all-reduce",
   "RDMA",
   "Queue Pair",
   "RoCEv2",
   "InfiniBand",
   "PFC",
   "DCQCN",
   "패킷 스프레잉",
   "Ultra Ethernet"
  ]
 },
 "rel": [
  "ad-dc-fabric",
  "ip-tcp-congestion",
  "ad-qos"
 ]
},
{
 "id": "ad-cloud-k8s-net",
 "s": "ad",
 "area": "데이터센터·클라우드",
 "title": "클라우드·쿠버네티스 네트워킹",
 "kw": [
  "VPC·서브넷",
  "보안 그룹 vs NACL",
  "쿠버네티스 네트워크 모델",
  "CNI",
  "kube-proxy",
  "eBPF",
  "NetworkPolicy",
  "서비스 메시·게이트웨이 API"
 ],
 "cues": [
  [
   "클라우드 VPC의 구성 요소와 보안 그룹 vs NACL의 차이는?",
   "VPC는 리전 단위 가상 사설망으로 CIDR을 AZ별 서브넷으로 나누고, 라우트 테이블(서브넷별), 인터넷 게이트웨이(퍼블릭), NAT 게이트웨이(프라이빗 아웃바운드), VPC 피어링(1:1, 비전이적)·트랜짓 게이트웨이(허브-스포크, 전이 라우팅)로 연결한다. 보안 그룹은 인스턴스(ENI) 단위·상태 기반(응답 자동 허용)·허용 규칙만·전체 규칙 평가이고, NACL은 서브넷 단위·무상태(응답 방향 규칙 필요, 임시 포트 고려)·허용과 거부·번호 순서대로 첫 일치 적용이다."
  ],
  [
   "쿠버네티스 네트워크 모델의 기본 요구 사항은?",
   "① 모든 파드는 고유 IP를 갖고 ② 모든 파드는 NAT 없이 다른 모든 파드와 통신 ③ 노드의 에이전트는 그 노드의 파드와 통신 가능 ④ 파드 안 컨테이너는 네트워크 네임스페이스(localhost)를 공유. 이를 구현하는 것이 CNI 플러그인이며, 파드 IP는 일시적이라 안정적 접근점으로 서비스(가상 IP+DNS)를 둔다."
  ],
  [
   "CNI의 오버레이 방식과 라우팅(네이티브) 방식을 비교하면?",
   "오버레이(VXLAN·Geneve·IP-in-IP)는 노드 간 파드 트래픽을 캡슐화해 하부 망 변경 없이 어디서나 동작하지만 MTU 감소(VXLAN 50바이트)와 캡슐화 비용이 있다. 라우팅 방식은 BGP로 파드 CIDR을 하부 망에 광고하거나(Calico BGP) 클라우드 VPC 라우팅·ENI 보조 IP(AWS VPC CNI)로 파드에 VPC IP를 직접 주어 성능·가시성이 좋지만 하부 망 협조나 IP 소비가 크다. Flannel은 단순 VXLAN, Calico는 BGP/VXLAN과 정책, Cilium은 eBPF 데이터 평면·정책·관측성이 특징이다."
  ],
  [
   "서비스 유형과 kube-proxy 모드(iptables·IPVS·nftables)의 차이는?",
   "ClusterIP(클러스터 내부 가상 IP), NodePort(모든 노드의 30000~32767 포트), LoadBalancer(클라우드 LB가 NodePort/파드로 전달), ExternalName(DNS CNAME). kube-proxy는 서비스 VIP를 엔드포인트로 DNAT한다. iptables 모드는 서비스마다 체인과 확률 규칙(1/n, 1/(n−1)…)을 순차 평가해 대규모에서 규칙 갱신·평가가 느리다. IPVS는 커널 L4 LB의 해시 테이블로 빠르지만 1.35에서 폐지 예고(deprecated)됐고, nftables 모드(1.33 GA)는 verdict map으로 O(1) 조회와 증분 갱신을 제공해 후계로 권장된다."
  ],
  [
   "NetworkPolicy의 의미론에서 자주 틀리는 점은?",
   "① 어떤 정책도 선택하지 않은 파드는 모두 허용(기본 허용), 정책이 파드를 선택하는 순간 해당 방향(Ingress/Egress)이 격리되어 명시적 허용만 통과 ② 여러 정책의 허용 규칙은 합집합(OR), 거부 규칙은 없음 ③ from 항목 하나 안의 namespaceSelector와 podSelector는 AND, 별도 항목이면 OR ④ podSelector만 쓰면 정책과 같은 네임스페이스로 한정 ⑤ CNI가 구현해야 효과가 있다(Flannel 단독은 미지원). L7 정책은 Cilium 등 확장 CRD가 필요하다."
  ],
  [
   "eBPF 데이터 평면과 서비스 메시(사이드카 vs 앰비언트), 게이트웨이 API의 의미는?",
   "eBPF는 커널 훅(TC·XDP·소켓)에 검증된 프로그램을 올려 kube-proxy를 대체하고(소켓 단계 서비스 변환, 해시 맵 조회), 정책·관측성(흐름 로그)을 iptables 없이 제공한다. 서비스 메시는 mTLS·재시도·트래픽 분할·L7 관측을 제공하는데, 사이드카는 파드마다 프록시(Envoy)를 넣어 자원·지연·업그레이드 부담이 있고, Istio 앰비언트(1.24 GA)는 노드 단위 ztunnel(L4 mTLS)과 선택적 waypoint 프록시(L7)로 나눠 부담을 줄였다. 게이트웨이 API(v1.0 GA, 2023.10)는 Ingress의 후계로 GatewayClass·Gateway·HTTPRoute 등 역할 분리형 API를 제공한다."
  ]
 ],
 "notes": "## 1. 클라우드 VPC\n- VPC = 리전 범위 사설 주소 공간(CIDR), 서브넷 = AZ 하나에 속한 하위 대역. 퍼블릭 서브넷은 라우트 테이블 기본 경로가 인터넷 게이트웨이, 프라이빗은 NAT 게이트웨이를 향한다.\n- 연결: VPC 피어링(1:1, 비전이적, CIDR 중복 불가) → 수가 늘면 N(N−1)/2 메시가 되므로 트랜짓 게이트웨이(허브, 라우트 테이블로 분리)로 전환. 온프레미스는 VPN·전용선.\n\n| 구분 | 보안 그룹 | NACL |\n|---|---|---|\n| 적용 단위 | 인스턴스·ENI | 서브넷 |\n| 상태 | 상태 기반(응답 자동 허용) | 무상태(응답·임시 포트 규칙 필요) |\n| 규칙 | 허용만, 전체 평가 | 허용·거부, 번호 순 첫 일치 |\n| 참조 | 다른 보안 그룹을 출처로 지정 가능 | CIDR만 |\n\n~~~python\n# VPC 서브넷 설계와 파드 IP 예산 (ipaddress)\nimport ipaddress\nvpc = ipaddress.ip_network('10.20.0.0/16')\nazs = ['a', 'b', 'c']\nblocks = list(vpc.subnets(new_prefix=18))          # /18 4개: AZ 3개 + 예비 1개\nfor az, blk in zip(azs, blocks):\n    pub, priv = list(blk.subnets(new_prefix=20))[0], list(blk.subnets(new_prefix=19))[1]\n    # AWS는 서브넷마다 5개(네트워크·VPC 라우터·DNS·예약·브로드캐스트) 예약\n    print(f'AZ-{az}: 퍼블릭 {pub} ({pub.num_addresses - 5}), 프라이빗 {priv} ({priv.num_addresses - 5})')\nprint('예비', blocks[3])\n\n# 쿠버네티스 노드별 파드 CIDR: 클러스터 10.244.0.0/16, 노드 /24 → 최대 노드 수\ncluster = ipaddress.ip_network('10.244.0.0/16')\nfor mask in (24, 25, 26):\n    nodes = 2 ** (mask - cluster.prefixlen)\n    per_node = 2 ** (32 - mask) - 2\n    print(f'노드 마스크 /{mask}: 노드 {nodes}대, 노드당 파드 IP {per_node}')\n# 서비스 CIDR은 파드·노드·VPC와 겹치면 안 됨\nsvc = ipaddress.ip_network('10.96.0.0/12')\nprint('서비스 CIDR 겹침?', svc.overlaps(cluster), svc.overlaps(vpc))\n# → AZ-a: 퍼블릭 10.20.0.0/20 (4091), 프라이빗 10.20.32.0/19 (8187)\n# → AZ-b: 퍼블릭 10.20.64.0/20 (4091), 프라이빗 10.20.96.0/19 (8187)\n# → AZ-c: 퍼블릭 10.20.128.0/20 (4091), 프라이빗 10.20.160.0/19 (8187)\n# → 예비 10.20.192.0/18\n# → 노드 마스크 /24: 노드 256대, 노드당 파드 IP 254\n# → 노드 마스크 /25: 노드 512대, 노드당 파드 IP 126\n# → 노드 마스크 /26: 노드 1024대, 노드당 파드 IP 62\n# → 서비스 CIDR 겹침? False False\n~~~\n\n## 2. 쿠버네티스 네트워크 모델과 CNI\n- 요구: 파드마다 고유 IP, 파드 간 NAT 없음, 노드-파드 통신, 파드 내 컨테이너는 네트워크 네임스페이스 공유. kubelet이 컨테이너 런타임을 통해 CNI 플러그인(ADD/DEL)을 호출해 veth·IP·라우트를 설정한다.\n\n| CNI | 데이터 평면 | 노드 간 | 정책 |\n|---|---|---|---|\n| Flannel | 리눅스 브리지 | VXLAN(기본), host-gw | 없음(별도 필요) |\n| Calico | 라우팅(iptables/nftables, eBPF 선택) | BGP 또는 VXLAN·IP-in-IP | NetworkPolicy + 확장 |\n| Cilium | eBPF | VXLAN·Geneve 또는 네이티브 라우팅·BGP | L3~L7 정책, Hubble 관측 |\n| AWS VPC CNI | ENI 보조 IP | VPC 라우팅(파드=VPC IP) | 보안 그룹·NetworkPolicy |\n\n## 3. 서비스와 kube-proxy\n- ClusterIP 패킷은 노드의 kube-proxy 규칙에서 엔드포인트 중 하나로 DNAT되고, conntrack이 같은 연결을 같은 백엔드로 유지한다. externalTrafficPolicy=Local은 출발지 IP를 보존하는 대신 엔드포인트 없는 노드로 온 트래픽을 받지 않는다.\n\n~~~python\n# kube-proxy iptables 모드 흉내: KUBE-SVC 체인의 확률 규칙 1/n, 1/(n−1), …, 1 → 균등 분배\nimport random\nfrom collections import Counter\nrandom.seed(42)\nendpoints = ['10.244.1.5:8080', '10.244.2.7:8080', '10.244.3.9:8080', '10.244.4.2:8080']\n\ndef svc_chain(eps):\n    n = len(eps)\n    return [(1 / (n - i), ep) for i, ep in enumerate(eps)]     # statistic --probability\n\nrules = svc_chain(endpoints)\nprint('규칙 확률', [round(p, 3) for p, _ in rules])\n\nconntrack = {}                                   # 5-튜플 → 선택된 백엔드(DNAT 결과 유지)\ndef connect(five_tuple):\n    if five_tuple in conntrack:\n        return conntrack[five_tuple]\n    for p, ep in rules:                          # 위에서부터 순서대로 평가(O(n))\n        if random.random() < p:\n            conntrack[five_tuple] = ep\n            return ep\n\ncnt = Counter(connect(('10.244.9.1', 40000 + i, '10.96.0.10', 80, 'TCP')) for i in range(40000))\nprint('새 연결 4만 개 분배', [cnt[e] for e in endpoints])\nsame = {connect(('10.244.9.1', 40000, '10.96.0.10', 80, 'TCP')) for _ in range(5)}\nprint('같은 5-튜플 재전송 → 백엔드 수', len(same))\n# → 규칙 확률 [0.25, 0.333, 0.5, 1.0]\n# → 새 연결 4만 개 분배 [10014, 9924, 10099, 9963]\n# → 같은 5-튜플 재전송 → 백엔드 수 1\n~~~\n\n- iptables는 서비스 수에 비례해 규칙을 순차 평가하고, IPVS·nftables는 해시·맵으로 조회한다. 모드 변화: nftables 모드는 1.29 알파 → 1.33 GA, IPVS 모드는 1.35에서 폐지 예고(deprecated)됐다. nftables를 기본값으로 바꾸는 KEP-5343은 아직 초기(알파 목표) 단계다(2026.12 기준). Cilium 등 eBPF CNI는 kube-proxy 자체를 대체할 수 있다.\n\n## 4. NetworkPolicy 의미론\n~~~python\n# NetworkPolicy 의미론 시뮬레이션: 선택된 파드만 격리, 정책들의 허용 규칙은 합집합(OR)\nNS = {'prod': {'env': 'prod'}, 'mon': {'team': 'sre'}}\nPODS = {\n    'web':   ('prod', {'app': 'web'}),\n    'api':   ('prod', {'app': 'api'}),\n    'db':    ('prod', {'app': 'db'}),\n    'prom':  ('mon',  {'app': 'prometheus'}),\n}\nPOLICIES = [\n    # prod 네임스페이스 기본 거부(ingress): 모든 파드 선택, 규칙 없음\n    dict(ns='prod', select={}, ingress=[]),\n    # api는 web에서 8080만\n    dict(ns='prod', select={'app': 'api'},\n         ingress=[dict(peers=[dict(pod={'app': 'web'})], ports=[8080])]),\n    # db는 api에서 5432, 그리고 team=sre 네임스페이스의 prometheus에서 9187\n    dict(ns='prod', select={'app': 'db'},\n         ingress=[dict(peers=[dict(pod={'app': 'api'})], ports=[5432]),\n                  dict(peers=[dict(ns={'team': 'sre'}, pod={'app': 'prometheus'})], ports=[9187])]),\n]\n\ndef sel(want, labels):\n    return all(labels.get(k) == v for k, v in want.items())   # 빈 셀렉터 = 전부\n\ndef peer_ok(peer, pol_ns, src):\n    s_ns, s_labels = PODS[src]\n    if 'ns' in peer:                       # namespaceSelector(+podSelector는 같은 항목 안에서 AND)\n        return sel(peer['ns'], NS[s_ns]) and sel(peer.get('pod', {}), s_labels)\n    return s_ns == pol_ns and sel(peer['pod'], s_labels)   # podSelector만: 정책과 같은 NS\n\ndef allowed(src, dst, port):\n    d_ns, d_labels = PODS[dst]\n    pols = [p for p in POLICIES if p['ns'] == d_ns and sel(p['select'], d_labels)]\n    if not pols:\n        return True                        # 어떤 정책도 선택 안 함 → 비격리(전부 허용)\n    return any(port in r['ports'] and any(peer_ok(pe, p['ns'], src) for pe in r['peers'])\n               for p in pols for r in p['ingress'])\n\ntests = [('web', 'api', 8080), ('web', 'db', 5432), ('api', 'db', 5432),\n         ('prom', 'db', 9187), ('prom', 'db', 5432), ('api', 'web', 80), ('web', 'prom', 9090)]\nfor s, d, port in tests:\n    print(f'{s:>4} → {d}:{port:<5}', '허용' if allowed(s, d, port) else '거부')\n# → web → api:8080  허용\n# → web → db:5432  거부\n# → api → db:5432  허용\n# → prom → db:9187  허용\n# → prom → db:5432  거부\n# → api → web:80    거부\n# → web → prom:9090  허용\n~~~\n\n- 이 시뮬레이션은 Ingress만 다룬다. 실무에서는 기본 거부 + DNS(53) Egress 허용을 함께 둬야 이름 해석이 깨지지 않는다.\n\n## 5. 서비스 메시와 게이트웨이 API\n~~~yaml\napiVersion: gateway.networking.k8s.io/v1\nkind: HTTPRoute\nmetadata: {name: shop, namespace: prod}\nspec:\n  parentRefs: [{name: public-gw, namespace: infra}]\n  rules:\n  - matches: [{path: {type: PathPrefix, value: /api}}]\n    backendRefs: [{name: api-v1, port: 8080, weight: 90}, {name: api-v2, port: 8080, weight: 10}]\n~~~\n- 게이트웨이 API(v1.0 GA, 2023.10)는 인프라 담당(GatewayClass·Gateway)과 앱 담당(HTTPRoute)을 분리하고 가중치 분할·헤더 매칭을 표준화했다. Ingress NGINX 컨트롤러는 2026년 3월로 유지보수가 끝났고 공식 블로그는 게이트웨이 API로의 이전을 권한다.\n- 서비스 메시: 사이드카(파드마다 Envoy)는 L7 기능이 풍부하지만 자원·지연·업그레이드 비용이 있고, Istio 앰비언트(1.24 GA)는 노드별 ztunnel(L4 mTLS)과 필요할 때만 waypoint(L7)를 둔다.\n\n## 6. 실무 연결\n- 장애 패턴: VPC·파드·서비스 CIDR 중복, 오버레이 MTU 불일치(큰 패킷만 실패), conntrack 테이블 고갈, DNS(ndots·CoreDNS 부하), SNAT 포트 고갈(NAT 게이트웨이).\n- 보안 세부(제로 트러스트·mTLS 인증서 체계)는 정보보안 사이트에서 다룬다.\n\n> 기술사 포인트: VPC 구성 요소와 보안 그룹 vs NACL 비교표, 쿠버네티스 4대 네트워크 요구와 CNI 유형(오버레이 vs 라우팅), 서비스→kube-proxy(iptables·IPVS·nftables)→eBPF로 이어지는 데이터 평면 진화, NetworkPolicy의 기본 허용·합집합 의미론을 핵심으로 쓴다. 견해에는 IP 계획(CIDR 비중복)·MTU·관측성 확보를 넣는다.",
 "sum": "클라우드 VPC는 CIDR을 AZ별 서브넷·라우트 테이블·게이트웨이로 구성하고, 보안 그룹(인스턴스·상태 기반·허용만)과 NACL(서브넷·무상태·순서 평가)로 통제한다. 쿠버네티스는 파드마다 IP·NAT 없는 통신을 요구하며 CNI가 오버레이나 라우팅으로 구현하고, 서비스 VIP는 kube-proxy(iptables 확률 규칙→nftables 맵, IPVS는 폐지 예고)나 eBPF가 DNAT한다. NetworkPolicy는 선택된 파드만 격리하고 허용 규칙을 합집합으로 적용하며, 메시는 사이드카에서 앰비언트로, Ingress는 게이트웨이 API로 옮겨 가고 있다.",
 "essay": {
  "q": "클라우드·쿠버네티스 네트워킹에 대하여 가. VPC 구성 요소와 보안 그룹·NACL 비교 나. 쿠버네티스 네트워크 모델과 CNI 방식(오버레이·라우팅·eBPF) 다. 서비스 트래픽 처리(kube-proxy 모드)와 NetworkPolicy·서비스 메시를 설명하시오.",
  "intro": "클라우드와 쿠버네티스는 물리 망 위에 소프트웨어로 정의된 여러 겹의 가상 망을 쌓으므로, 계층별 주소·라우팅·정책의 책임 경계를 이해해야 설계·장애 대응이 가능하다.",
  "body": [
   "VPC: CIDR·AZ 서브넷·라우트 테이블·IGW·NAT GW·피어링 vs 트랜짓 게이트웨이, 보안 그룹 vs NACL 비교표",
   "쿠버네티스 네트워크 4대 요구와 CNI(Flannel·Calico·Cilium·VPC CNI), 오버레이(MTU) vs 라우팅(BGP·VPC IP)",
   "서비스 유형과 kube-proxy(iptables 확률 체인·IPVS 폐지 예고·nftables GA), conntrack, eBPF 대체",
   "NetworkPolicy 의미론(기본 허용·격리·합집합·AND/OR), 서비스 메시(사이드카 vs 앰비언트), 게이트웨이 API"
  ],
  "concl": "클러스터 망은 iptables에서 nftables·eBPF로, 사이드카에서 앰비언트로 가벼워지고 있으며, CIDR 계획과 MTU·관측성을 초기에 설계하는 것이 운영 안정성의 핵심이라고 본다.",
  "kw": [
   "VPC",
   "보안 그룹",
   "NACL",
   "CNI",
   "오버레이",
   "kube-proxy",
   "nftables",
   "eBPF",
   "NetworkPolicy"
  ]
 },
 "rel": [
  "ad-dc-fabric",
  "ad-sdn-nfv",
  "ip-nat"
 ]
}
);
