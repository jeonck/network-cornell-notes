/* 네트워크 코넬 노트 데이터 (ad2) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ad-mobile-5g",
 "s": "ad",
 "area": "무선·이동통신",
 "title": "이동통신의 진화와 5G 구조",
 "kw": [
  "eMBB·URLLC·mMTC",
  "뉴머롤로지",
  "NSA·SA",
  "SBA",
  "CUPS",
  "네트워크 슬라이싱",
  "S-NSSAI",
  "5G-Advanced"
 ],
 "cues": [
  [
   "1G~5G를 다중 접속·교환 방식·핵심 서비스로 비교하면?",
   "1G 아날로그 FDMA 음성 → 2G 디지털 TDMA/CDMA 음성·SMS(회선 교환) → 3G WCDMA/CDMA2000 패킷 데이터 → 4G LTE OFDMA/SC-FDMA, 음성까지 IP로 처리하는 All-IP EPC(VoLTE) → 5G NR CP-OFDM, 서비스 기반 코어(5GC SBA)와 슬라이싱. 흐름은 회선→패킷, 하드웨어 장비→클라우드 네이티브 소프트웨어, 단일 서비스→서비스별 맞춤(eMBB·URLLC·mMTC)이다."
  ],
  [
   "5G 3대 서비스와 IMT-2020 대표 목표치는?",
   "① eMBB: 최대 20 Gbps(DL), 체감 100 Mbps ② URLLC: 사용자 평면 지연 1 ms, 신뢰도 1−10⁻⁵ ③ mMTC: 10⁶ 기기/km². 이동성 500 km/h. 세 목표를 한 망에서 동시에 최적화할 수 없어 뉴머롤로지 선택·슬라이싱으로 자원을 나눠 쓴다."
  ],
  [
   "NR 뉴머롤로지(numerology)란 무엇이고 왜 필요한가?",
   "부반송파 간격 SCS = 15×2^μ kHz(μ=0~6)를 고르면 심볼·슬롯 길이가 1/2^μ로 짧아진다(슬롯 = 14심볼, μ=1이면 0.5 ms). 저대역 넓은 셀은 15/30 kHz로 지연 확산에 강하게, mmWave는 60·120 kHz(FR2-2는 480·960 kHz까지)로 위상 잡음·짧은 지연에 맞춘다. 짧은 슬롯·미니 슬롯이 URLLC 지연 단축의 무선 측 수단이다."
  ],
  [
   "NSA(옵션 3x)와 SA(옵션 2)의 차이와 장단점은?",
   "NSA는 LTE eNB를 앵커로 제어 평면을 두고 NR은 데이터만 더하는 EN-DC 구조로 EPC를 그대로 쓴다: 빠른 상용화, 대신 슬라이싱·URLLC·SBA 기능을 못 쓴다. SA는 NR gNB가 5GC에 직접 붙어 제어·사용자 평면 모두 NR: 초저지연·슬라이싱·네트워크 API가 가능하지만 코어 신규 구축이 필요하다."
  ],
  [
   "5G 코어 SBA의 핵심 NF와 인터페이스는?",
   "AMF(접속·이동성), SMF(세션, UPF 제어), UPF(사용자 평면 전달), NRF(NF 등록·발견), AUSF/UDM(인증·가입자), PCF(정책), NSSF(슬라이스 선택), NEF(외부 노출). NF끼리는 HTTP/2 기반 SBI(REST/JSON)로 통신하고, gNB-AMF는 N2(NGAP/SCTP), gNB-UPF는 N3(GTP-U/UDP 2152), SMF-UPF는 N4(PFCP)로 제어·사용자 평면을 분리(CUPS)한다."
  ],
  [
   "네트워크 슬라이싱과 S-NSSAI 구조는?",
   "하나의 물리망에서 RAN·전송·코어 자원을 논리적으로 분리해 서비스별 SLA를 보장하는 기술. 슬라이스 식별자 S-NSSAI = SST(8비트, 1 eMBB·2 URLLC·3 MIoT·4 V2X 등) + 선택적 SD(24비트, 같은 유형 안 구분). UE가 Requested NSSAI를 보내면 AMF/NSSF가 가입 정보·TA 지원 여부와 대조해 Allowed NSSAI를 정한다."
  ]
 ],
 "notes": "## 1. 세대별 진화\n\n| 세대 | 대표 기술 | 다중 접속 | 교환·코어 | 핵심 서비스 |\n|---|---|---|---|---|\n| 1G | AMPS | FDMA | 회선 | 아날로그 음성 |\n| 2G | GSM·IS-95 | TDMA·CDMA | 회선(+GPRS 패킷) | 디지털 음성·SMS |\n| 3G | WCDMA·CDMA2000 | CDMA | 회선+패킷 | 영상통화·모바일 데이터 |\n| 4G | LTE(-A) | OFDMA/SC-FDMA | All-IP EPC | 모바일 광대역·VoLTE |\n| 5G | NR | CP-OFDM(UL은 DFT-s-OFDM도) | 5GC SBA | eMBB·URLLC·mMTC |\n\n- LTE EPC: eNB – MME(제어) – S-GW/P-GW(사용자 평면, GTP-U 터널) – HSS·PCRF. Rel-14 CUPS로 S/P-GW를 C·U로 나눈 것이 5GC SMF·UPF 분리의 전신이다.\n- IMT-2020 목표(ITU-R): 최대 20 Gbps, 체감 100 Mbps, URLLC 지연 1 ms, 10⁶/km², 500 km/h.\n\n## 2. NR 무선 기술\n- 대역: FR1(410 MHz~7.125 GHz), FR2-1(24.25~52.6 GHz), FR2-2(52.6~71 GHz).\n- 대규모 MIMO·빔포밍: 수십~수백 소자 배열로 빔을 만들고, SSB 빔 스위핑으로 초기 접속 빔을 고른다. mmWave는 경로 손실·차폐가 커서 빔포밍이 필수.\n- TDD 중심: 상·하향 비율을 슬롯 단위로 설정. 인접 사업자 간 동기화가 필요하다.\n\n~~~python\n# NR 뉴머롤로지: SCS = 15 × 2^μ kHz, 슬롯당 14심볼(일반 CP)\nfor mu in range(0, 7):\n    scs = 15 * 2 ** mu                 # kHz\n    slots = 2 ** mu                    # 1 ms 서브프레임당 슬롯 수\n    slot_us = 1000 / slots             # 슬롯 길이(μs)\n    sym_us = 1000 / scs                # CP 제외 OFDM 심볼 길이(μs) = 1/Δf\n    print(f'μ={mu} SCS={scs:>3}kHz 슬롯/ms={slots:>2} 슬롯={slot_us:7.2f}μs 심볼={sym_us:6.2f}μs')\n# → μ=0 SCS= 15kHz 슬롯/ms= 1 슬롯=1000.00μs 심볼= 66.67μs\n# → μ=1 SCS= 30kHz 슬롯/ms= 2 슬롯= 500.00μs 심볼= 33.33μs\n# → μ=2 SCS= 60kHz 슬롯/ms= 4 슬롯= 250.00μs 심볼= 16.67μs\n# → μ=3 SCS=120kHz 슬롯/ms= 8 슬롯= 125.00μs 심볼=  8.33μs\n# → μ=4 SCS=240kHz 슬롯/ms=16 슬롯=  62.50μs 심볼=  4.17μs\n# → μ=5 SCS=480kHz 슬롯/ms=32 슬롯=  31.25μs 심볼=  2.08μs\n# → μ=6 SCS=960kHz 슬롯/ms=64 슬롯=  15.62μs 심볼=  1.04μs\n~~~\n\n~~~python\n# TS 38.306 근사 최대 전송률(반송파 1개)\n# rate[Mbps] = 1e-6 × v × Qm × f × Rmax × (N_PRB×12 / Ts) × (1 − OH),  Ts = 1e-3 / (14 × 2^μ)\ndef nr_peak(layers, qm, n_prb, mu, oh, f=1.0, rmax=948 / 1024):\n    ts = 1e-3 / (14 * 2 ** mu)\n    return 1e-6 * layers * qm * f * rmax * (n_prb * 12) / ts * (1 - oh)\n\nfr1 = nr_peak(layers=4, qm=8, n_prb=273, mu=1, oh=0.14)   # 100MHz, 30kHz, 256QAM, 4계층, DL\nfr2 = nr_peak(layers=2, qm=6, n_prb=264, mu=3, oh=0.18)   # 400MHz, 120kHz, 64QAM, 2계층, DL\nprint(f'FR1 100MHz 4x4 256QAM: {fr1:,.0f} Mbps')   # → FR1 100MHz 4x4 256QAM: 2,337 Mbps\nprint(f'FR2 400MHz 2x2 64QAM : {fr2:,.0f} Mbps')   # → FR2 400MHz 2x2 64QAM : 3,232 Mbps\nprint(f'TDD DL 74% 가정: {fr1 * 0.74:,.0f} Mbps')  # → TDD DL 74% 가정: 1,729 Mbps\n~~~\n\n## 3. NSA·SA와 5G 코어(SBA)\n- NSA(옵션 3x, EN-DC): LTE 앵커 + NR 데이터, EPC 재사용. SA(옵션 2): gNB ↔ 5GC 직접.\n\n| NF | 역할 | 주요 인터페이스 |\n|---|---|---|\n| AMF | 등록·접속·이동성, NAS 종단 | N1(UE), N2(gNB, NGAP/SCTP) |\n| SMF | PDU 세션, IP 할당, UPF 선택·제어 | N4(PFCP) |\n| UPF | 패킷 전달·QoS·과금 측정, PDU 세션 앵커 | N3(GTP-U), N6(DN), N9(UPF 간) |\n| NRF / NSSF | NF 등록·발견 / 슬라이스 선택 | SBI(HTTP/2) |\n| AUSF·UDM / PCF / NEF | 인증·가입자 / 정책 / 외부 API 노출 | SBI |\n\n## 4. 네트워크 슬라이싱\n- S-NSSAI = SST(8비트) + SD(24비트, 선택). 표준 SST: 1 eMBB, 2 URLLC, 3 MIoT, 4 V2X, 5 HMTC, 6 HDLLC, 7 GBRSS(TS 23.501).\n- 슬라이스는 코어만이 아니라 RAN 스케줄링(PRB 비율)·전송망(VPN·SR 정책)까지 엮여야 SLA가 지켜진다.\n\n~~~python\nimport struct\n\nSST_NAME = {1: 'eMBB', 2: 'URLLC', 3: 'MIoT', 4: 'V2X', 5: 'HMTC', 6: 'HDLLC', 7: 'GBRSS'}\n\ndef encode(sst, sd=None):\n    # S-NSSAI = SST(8비트) [+ SD(24비트)]  → 1바이트 또는 4바이트\n    if sd is None:\n        return struct.pack('!B', sst)\n    return struct.pack('!B', sst) + sd.to_bytes(3, 'big')\n\ndef decode(b):\n    sst = b[0]\n    sd = int.from_bytes(b[1:4], 'big') if len(b) == 4 else None\n    return sst, sd\n\nrequested = [(1, 0x000001), (2, 0x0000AA), (3, None)]          # UE가 요청한 NSSAI\nsubscribed = {(1, 0x000001), (2, 0x0000AA), (1, 0x000002)}     # UDM 가입 정보\nserved_by_ta = {(1, 0x000001), (2, 0x0000AA), (2, 0x0000BB)}    # 현재 TA 지원(NSSF/AMF 설정)\n\nfor s in requested:\n    raw = encode(*s)\n    assert decode(raw) == s\n    sd_txt = 'SD 없음' if s[1] is None else f'SD={s[1]:06X}'\n    print(raw.hex().upper(), SST_NAME[s[0]], sd_txt)\n\nallowed = [s for s in requested if s in subscribed and s in served_by_ta]\nprint('Allowed NSSAI :', [f'{SST_NAME[a]}/{b:06X}' for a, b in allowed])\nprint('Rejected      :', [SST_NAME[a] for a, _ in requested if (a, _) not in allowed])\n# → 01000001 eMBB SD=000001\n# → 020000AA URLLC SD=0000AA\n# → 03 MIoT SD 없음\n# → Allowed NSSAI : ['eMBB/000001', 'URLLC/0000AA']\n# → Rejected      : ['MIoT']\n~~~\n\n## 5. 5G-Advanced와 국내 이음 5G\n- Rel-18이 첫 5G-Advanced(ASN.1 동결 2024.6). Rel-19는 AI/ML 무선 인터페이스, 네트워크 에너지 절감, Ambient IoT, NTN 진화, XR 등(기능 동결 2025.6~9, 코드 동결 2025.12 TSGs#110 예정으로 발표). Rel-20은 5G-Advanced 진화와 6G 연구를 함께 담고 stage 3 목표가 2027.3.\n- 이음 5G(특화망): 4.72~4.82 GHz(100 MHz, 10 MHz 단위)·28.9~29.5 GHz(600 MHz, 50 MHz 단위)를 통신사가 아닌 기업에 2~5년 할당. 첫 할당은 네이버클라우드(사옥 로봇 운용).\n\n## 6. 실무 연결: 클라우드 네이티브 코어\n- 5GC NF는 쿠버네티스 위 CNF로 배포된다. 제어 평면 NF는 일반 마이크로서비스지만, UPF는 SR-IOV·DPDK·hugepage·CPU 고정(CPU Manager static)·Multus 다중 인터페이스가 필요한 데이터 평면 워크로드다.\n- SBI가 HTTP/2·서비스 디스커버리(NRF)라 서비스 메시·관측성 도구 경험이 그대로 쓰이지만, 수 ms 사용자 평면 지연 예산은 일반 IT 워크로드보다 엄격하다.\n\n> 기술사 포인트: 5G 구조 문제는 \"무선(뉴머롤로지·MIMO) — 코어(SBA·CUPS) — 서비스(슬라이싱)\" 3층으로 나누고, NSA→SA 전환이 왜 슬라이싱·URLLC의 전제인지 한 줄로 연결하면 논리가 선다.",
 "sum": "5G는 NR 무선(가변 뉴머롤로지·대규모 MIMO·mmWave)과 서비스 기반 코어(SBA, CUPS로 SMF·UPF 분리)로 eMBB·URLLC·mMTC를 한 망에서 제공한다. NSA는 빠른 상용화, SA는 슬라이싱·초저지연의 전제다. 슬라이스는 S-NSSAI(SST 8비트+SD 24비트)로 식별하며, Rel-18부터 5G-Advanced, Rel-20에서 6G 연구가 시작됐다.",
 "essay": {
  "q": "5G 이동통신에 대하여 가. 5G 코어 SBA의 주요 NF와 CUPS 구조 나. NSA와 SA 비교 및 SA 전환이 필요한 이유 다. 네트워크 슬라이싱 구현 방안과 S-NSSAI 구조를 설명하시오.",
  "intro": "5G는 eMBB·URLLC·mMTC 요구를 한 망에서 충족하기 위해 무선은 가변 뉴머롤로지, 코어는 클라우드 네이티브 SBA로 재설계한 이동통신이다.",
  "body": [
   "5GC SBA: AMF·SMF·UPF·NRF·UDM·PCF·NSSF·NEF, SBI(HTTP/2), N2·N3·N4 인터페이스, CUPS로 UPF 분산 배치",
   "NSA(옵션 3x, EN-DC, EPC 재사용) vs SA(옵션 2, 5GC) 비교표 — 지연·슬라이싱·구축 비용",
   "슬라이싱: S-NSSAI(SST·SD), Requested→Allowed NSSAI 선택 절차, RAN PRB 분할·전송망 VPN/SR 정책·코어 NF 전용화의 종단 간 구성",
   "실무: 쿠버네티스 CNF(UPF의 SR-IOV/DPDK), 이음 5G 특화망, 5G-Advanced(Rel-18/19) 동향"
  ],
  "concl": "SA 전환과 종단 간 슬라이스 오케스트레이션이 갖춰져야 5G의 차별 가치(URLLC·산업망)가 실현되므로, 코어 클라우드화와 운영 자동화를 함께 추진해야 한다.",
  "kw": [
   "AMF",
   "SMF",
   "UPF",
   "SBA",
   "CUPS",
   "NSA",
   "SA",
   "S-NSSAI",
   "뉴머롤로지"
  ]
 },
 "rel": [
  "ad-open-ran",
  "ad-mec",
  "ad-6g-ntn"
 ]
},
{
 "id": "ad-open-ran",
 "s": "ad",
 "area": "무선·이동통신",
 "title": "Open RAN과 vRAN",
 "kw": [
  "CU·DU·RU",
  "스플릿 7.2x",
  "Near-RT RIC",
  "Non-RT RIC",
  "xApp·rApp",
  "A1·E2·O1",
  "vRAN",
  "AI-RAN"
 ],
 "cues": [
  [
   "기존 RAN(BBU·RRH)의 한계와 Open RAN의 목표는?",
   "기존 RAN은 BBU와 RRH가 한 벤더의 독자 인터페이스(CPRI 구현 차이)로 묶여 벤더 종속, 높은 장비 비용, 느린 기능 도입이 문제였다. Open RAN은 ① 인터페이스 개방(멀티벤더) ② 범용 서버 위 소프트웨어화(vRAN) ③ RIC를 통한 지능화·프로그래머블 제어를 목표로 한다."
  ],
  [
   "3GPP 기능 분리에서 CU·DU·RU는 각각 무엇을 맡는가?",
   "CU는 PDCP·RRC·SDAP(지연 완화, 중앙 집중 가능, CU-CP/CU-UP로 다시 분리), DU는 RLC·MAC·High-PHY(실시간 스케줄링), RU는 Low-PHY·RF(FFT, 빔포밍 일부). CU-DU 사이는 3GPP F1(옵션 2), DU-RU 사이는 O-RAN 개방형 프런트홀(옵션 7.2x)이다."
  ],
  [
   "스플릿 7.2x를 택하는 이유는?",
   "옵션 8(CPRI)은 시간영역 IQ를 보내 대역이 안테나 수에 비례해 폭증한다(100 MHz 64T64R이면 수백 Gbps). 7.2x는 FFT·CP 제거·(선택적) 프리코딩을 RU로 내려 주파수영역 IQ를 계층 수 단위로 압축 전송하므로 대역이 수~수십 Gbps로 준다. 반면 RU가 복잡해지고 프런트홀 지연(수백 μs 이내)·동기(PTP) 요건은 여전히 엄격하다."
  ],
  [
   "Near-RT RIC와 Non-RT RIC의 차이는?",
   "Non-RT RIC는 SMO 안에서 1초 이상 주기의 정책·AI 모델 학습을 맡고 rApp을 실행하며, A1으로 Near-RT RIC에 정책·학습 결과를 내려준다. Near-RT RIC는 10 ms~1 s 루프로 E2를 통해 CU/DU의 KPM을 받고 xApp(부하 분산·간섭 관리·슬라이스 보장)이 제어 메시지를 보낸다. 10 ms 미만 실시간 스케줄링은 DU 내부 몫이다."
  ],
  [
   "O-RAN의 주요 인터페이스 A1·E2·O1·O2·Open Fronthaul을 설명하면?",
   "A1: Non-RT RIC→Near-RT RIC 정책·ML 관리. E2: Near-RT RIC↔E2 노드(CU·DU) 측정·제어(E2SM-KPM·RC 서비스 모델). O1: SMO↔네트워크 기능 FCAPS 관리. O2: SMO↔O-Cloud 인프라 관리. Open Fronthaul: DU↔RU 7.2x CUS-평면(제어·사용자·동기)과 M-평면(관리)."
  ],
  [
   "Open RAN의 기대 효과와 과제는?",
   "효과: 벤더 다변화·공급망 회복력, 범용 하드웨어로 TCO 절감 기대, DU 풀링, xApp 생태계로 혁신 가속. 과제: ① 멀티벤더 통합·검증 책임 ② 범용 서버의 L1 성능·전력 효율(가속기 필요) ③ 개방 인터페이스로 공격 면 확대(보안) ④ 운영 복잡성. 결국 시스템 통합 역량이 성패를 가른다."
  ]
 ],
 "notes": "## 1. 개념: 왜 RAN을 여는가\n- 기존 D-RAN/C-RAN: BBU + RRH가 단일 벤더 독자 구현으로 묶여 장비 선택권이 없고, 새 기능이 벤더 로드맵에 종속.\n- Open RAN = ① 개방 인터페이스 ② 분리(disaggregation)·가상화 ③ 지능화(RIC). O-RAN Alliance는 2018년 통신사 주도로 결성돼 C-RAN Alliance와 xRAN Forum의 작업을 이었다.\n- vRAN은 \"범용 서버 위 소프트웨어 RAN\"이고, Open RAN은 \"개방 인터페이스로 멀티벤더 구성\"이다. vRAN이지만 폐쇄형일 수 있고, Open RAN이지만 전용 하드웨어일 수도 있다.\n\n## 2. 기능 분리와 프런트홀\n| 구분 | 기능 | 지연 요건 | 인터페이스 |\n|---|---|---|---|\n| CU-CP / CU-UP | RRC·PDCP(C) / SDAP·PDCP(U) | 수 ms~수십 ms | F1-C/F1-U(옵션 2), E1 |\n| DU | RLC·MAC·High-PHY, 스케줄러 | 슬롯 단위(≤ 1 ms) | F1 ↔ CU, FH ↔ RU |\n| RU | Low-PHY(FFT·CP·빔포밍 일부)·RF | 수백 μs 이내 FH | Open Fronthaul 7.2x(eCPRI) |\n\n- 옵션 8(CPRI)은 시간영역 샘플을 안테나마다 보내 대역 = 샘플률 × 2 × 비트폭 × 안테나 수.\n- 7.2x는 주파수영역 RE를 계층(layer)마다 보내고 블록 부동소수점(BFP) 압축을 쓴다.\n\n~~~python\n# 프런트홀 대역 비교: 옵션 8(CPRI, 시간영역 IQ) vs 7.2x(eCPRI, 주파수영역 IQ + BFP 압축)\ndef cpri_opt8(fs_msps, bits, n_ant):\n    # IQ 2성분 × 비트폭 × 안테나 수 × 제어워드(16/15) × 라인코딩(8b/10b → 10/8)\n    return fs_msps * 1e6 * 2 * bits * n_ant * 16 / 15 * 10 / 8 / 1e9\n\ndef split72(n_prb, mu, layers, iq_bits=9, exp_bits=4):\n    re_per_s = n_prb * 12 * 14 * 1000 * 2 ** mu         # 초당 RE 수(계층당)\n    bits_per_re = 2 * iq_bits + exp_bits / 12            # PRB(12 RE)당 지수 4비트 공유\n    return re_per_s * bits_per_re * layers / 1e9\n\n# 100MHz, SCS 30kHz(273 PRB), 샘플링 122.88Msps, 15비트 IQ\nfor ant, layers in ((4, 4), (64, 16)):\n    o8 = cpri_opt8(122.88, 15, ant)\n    o72 = split72(273, 1, layers)\n    print(f'{ant:>2}T{ant}R / {layers:>2}계층: 옵션8 {o8:6.1f} Gbps, 7.2x {o72:5.1f} Gbps, 비 {o8 / o72:4.1f}배')\n# →  4T4R /  4계층: 옵션8   19.7 Gbps, 7.2x   6.7 Gbps, 비  2.9배\n# → 64T64R / 16계층: 옵션8  314.6 Gbps, 7.2x  26.9 Gbps, 비 11.7배\n~~~\n\n## 3. O-RAN 아키텍처\n~~~text\n SMO ─────────────────────────────── O2 ──→ O-Cloud(쿠버네티스·가속기)\n  └ Non-RT RIC (rApp, >1 s, 정책·모델 학습)\n        │ A1(정책·ML)                │ O1(FCAPS)\n Near-RT RIC (xApp, 10 ms~1 s) ── E2 ──→ O-CU-CP / O-CU-UP / O-DU\n                                          │ Open Fronthaul 7.2x (CUS·M 평면)\n                                        O-RU\n~~~\n- E2 서비스 모델: KPM(성능 측정 보고), RC(RAN 제어: 핸드오버·CIO·슬라이스 PRB 비율 등).\n- 루프 분리: 실시간(<10 ms, DU 스케줄러) / 근실시간(xApp) / 비실시간(rApp). 아래는 xApp 부하 분산 루프. 단순 규칙은 진동(ping-pong)하고, 조치 효과를 예측하면 수렴한다. 여러 xApp이 같은 파라미터를 건드리는 **충돌 관리**가 실무 난제다.\n\n~~~python\nimport random\nrandom.seed(3)\n# Near-RT RIC xApp 모의: E2 KPM 보고(PRB 사용률) → A1 정책(목표 ≤ 0.75) → E2 제어(CIO 조정)\nusers = [random.uniform(0, 1) for _ in range(60)]      # 0=셀A 중심, 1=셀B 중심\nusers += [random.uniform(0, 0.35) for _ in range(40)]  # 셀A 쪽 이벤트(공연장) 밀집\nCAP, target, step = 70, 0.75, 0.05                     # 셀 수용 인원, A1 목표, CIO 조정 폭\n\ndef kpm(cio):                                          # CIO가 양수면 경계가 A 쪽으로 이동\n    a = sum(1 for u in users if u < 0.5 - cio)\n    return round(a / CAP, 2), round((len(users) - a) / CAP, 2)\n\ndef run(predictive):\n    cio, trace = 0.0, []\n    for _ in range(8):                                 # 1회 = 보고 주기(예: 100 ms)\n        ua, ub = kpm(cio)\n        trace.append(f'{cio:+.3f}:{ua}/{ub}')\n        if ua <= target and ub <= target:\n            break                                      # 정책 만족 → 루프 종료\n        d = step if ua > ub else -step\n        if predictive and max(kpm(cio + d)) > max(ua, ub):\n            d /= 2                                     # 조치 결과를 예측해 과조정이면 폭을 줄임\n        cio = round(cio + d, 3)\n    return trace\n\nprint('단순 규칙 :', ' → '.join(run(False)))\nprint('예측 규칙 :', ' → '.join(run(True)))\n# → 단순 규칙 : +0.000:0.9/0.53 → +0.050:0.86/0.57 → +0.100:0.83/0.6 → +0.150:0.77/0.66 → +0.200:0.63/0.8 → +0.150:0.77/0.66 → +0.200:0.63/0.8 → +0.150:0.77/0.66\n# → 예측 규칙 : +0.000:0.9/0.53 → +0.050:0.86/0.57 → +0.100:0.83/0.6 → +0.150:0.77/0.66 → +0.175:0.71/0.71\n~~~\n\n## 4. vRAN·클라우드 RAN의 경제성: 풀링\n- 셀마다 피크 시간대가 다르면(업무지구 낮, 주거지 저녁) DU를 서버 풀로 모아 \"합의 피크\"로 설계할 수 있다. 통계적 다중화와 같은 원리다.\n\n~~~python\nimport random\nrandom.seed(7)\n# vRAN 풀링 이득: 셀별 전용 DU(셀 피크의 합) vs 풀링 DU 서버(합의 피크)\ncells, hours = 12, 24 * 7\npeak_hour = [random.randint(8, 22) for _ in range(cells)]\nloads = []\nfor c in range(cells):\n    row = []\n    for h in range(hours):\n        d = min(abs(h % 24 - peak_hour[c]), 24 - abs(h % 24 - peak_hour[c]))\n        base = max(0.15, 1.0 - 0.09 * d)                        # 피크에서 1.0, 멀어질수록 감소\n        row.append(base * random.uniform(0.85, 1.0))\n    loads.append(row)\n\ndedicated = sum(max(r) for r in loads)\npooled = max(sum(loads[c][h] for c in range(cells)) for h in range(hours))\nprint(f'전용 설계 용량 {dedicated:.2f}, 풀링 설계 용량 {pooled:.2f}')\nprint(f'풀링 이득 {dedicated / pooled:.2f}배 (용량 {100 * (1 - pooled / dedicated):.0f}% 절감)')\nassert pooled <= dedicated\n# → 전용 설계 용량 11.78, 풀링 설계 용량 7.77\n# → 풀링 이득 1.52배 (용량 34% 절감)\n~~~\n\n## 5. 도입 동향과 과제\n- 해외: AT&T는 2023.12 Ericsson과 5년간 약 140억 달러 규모 Open RAN 계약을 발표하고 2026년 말까지 트래픽 70%를 개방형 플랫폼에 올린다는 목표를 밝혔다. AI-RAN Alliance는 2024.2 MWC에서 SoftBank·NVIDIA·Ericsson·Nokia·Samsung·T-Mobile 등이 출범시켰다(기지국 서버에서 RAN과 AI를 함께 실행).\n- 국내: LG유플러스가 과기정통부·NIA 테스트베드 사업으로 2024.12 금오공대에 상용 코어 연동 Open RAN을 구축했고, 과기정통부는 2025년 서울역 특화망(국내 O-DU + 3개사 O-RU), 김포공항 AI-RAN 실증을 발표했다.\n- 과제: 멀티벤더 통합 책임, L1 가속(인라인/룩어사이드 가속기)과 전력 효율, 개방 인터페이스 보안(상세는 정보보안 사이트), PTP 동기 운영.\n- 플랫폼 엔지니어 관점: O-Cloud는 실시간 커널·CPU 격리·SR-IOV·PTP 데몬이 들어간 쿠버네티스이고, xApp·rApp 배포는 헬름·오퍼레이터 기반 GitOps와 같다.\n\n> 기술사 포인트: \"개방(인터페이스)·분리(CU/DU/RU, 7.2x)·지능(RIC 3중 루프)\" 세 축으로 구조를 그리고, 프런트홀 대역 계산과 통합 책임·보안 과제를 함께 쓰면 균형 잡힌 답안이 된다.",
 "sum": "Open RAN은 RAN을 CU·DU·RU로 분리하고 A1·E2·O1·Open Fronthaul 같은 개방 인터페이스로 멀티벤더 구성을 가능하게 하며, Non-RT/Near-RT RIC의 rApp·xApp으로 RAN을 프로그래머블하게 제어한다. 스플릿 7.2x는 프런트홀 대역과 RU 복잡도의 절충점이다. vRAN 풀링·공급망 다변화가 효과이고 통합 책임·L1 성능·보안이 과제다.",
 "essay": {
  "q": "Open RAN에 대하여 가. 기존 RAN의 한계와 기능 분리(CU·DU·RU, 스플릿 7.2x) 나. O-RAN 아키텍처(Near-RT RIC·Non-RT RIC·인터페이스) 다. 기대 효과와 도입 과제를 설명하시오.",
  "intro": "Open RAN은 벤더 종속적인 일체형 기지국을 개방 인터페이스·소프트웨어·지능형 제어로 재구성해 멀티벤더 RAN을 구현하는 접근이다.",
  "body": [
   "한계: BBU·RRH 독자 인터페이스, 벤더 종속, 비용. 분리: CU(PDCP·RRC)·DU(RLC·MAC·High-PHY)·RU(Low-PHY·RF), F1·7.2x",
   "프런트홀 대역 비교(옵션 8 vs 7.2x 계산), 지연·PTP 동기 요건",
   "O-RAN: SMO·Non-RT RIC(rApp, >1 s)·Near-RT RIC(xApp, 10 ms~1 s), A1·E2·O1·O2·Open FH, xApp 충돌 관리",
   "효과(벤더 다변화·풀링·혁신)와 과제(통합·L1 가속·전력·보안), AT&T·국내 실증·AI-RAN 동향"
  ],
  "concl": "Open RAN의 성패는 개방 그 자체보다 통합 검증 체계와 클라우드 운영 역량에 달려 있으므로, 단계적(브라운필드 공존) 도입과 RIC 기반 자동화를 병행해야 한다.",
  "kw": [
   "CU",
   "DU",
   "RU",
   "7.2x",
   "Near-RT RIC",
   "Non-RT RIC",
   "xApp",
   "E2",
   "A1"
  ]
 },
 "rel": [
  "ad-mobile-5g",
  "ad-sdn-nfv",
  "ad-mec"
 ]
},
{
 "id": "ad-mec",
 "s": "ad",
 "area": "무선·이동통신",
 "title": "모바일 엣지 컴퓨팅(MEC)",
 "kw": [
  "ETSI MEC",
  "멀티액세스",
  "UPF 배치",
  "로컬 브레이크아웃",
  "UL CL",
  "오프로딩",
  "서비스 연속성",
  "AWS Wavelength"
 ],
 "cues": [
  [
   "MEC의 정의와 목적은?",
   "이동통신망 가장자리(기지국·집선국·지역 국사의 UPF 근처)에 컴퓨팅·스토리지를 두고 애플리케이션을 실행하는 구조. 목적은 ① 전송 거리·홉 단축으로 초저지연 ② 백홀·코어·인터넷 트래픽 부하 분산 ③ 무선 정보(RNIS·위치 API) 활용 ④ 데이터 현지 처리(주권·보안). ETSI ISG는 2014년 Mobile Edge Computing으로 시작해 2017.3 Multi-access Edge Computing으로 이름을 바꿨다(Wi-Fi·유선 포함)."
  ],
  [
   "5G에서 MEC로 트래픽을 보내는 방법(로컬 브레이크아웃)은?",
   "SMF가 엣지 근처 UPF를 PDU 세션 앵커(PSA)로 선택하거나, UL CL(Uplink Classifier)·IPv6 BP(Branching Point) UPF를 세션 중간에 삽입해 목적지 프리픽스가 엣지 DN이면 로컬 PSA로, 나머지는 중앙 PSA로 분기한다. AF는 NEF를 통해 트래픽 조종 정보(DNAI)를 요청하고 PCF가 정책으로 반영한다(TS 23.548 등)."
  ],
  [
   "MEC가 있다고 지연이 바로 몇 ms로 줄지 않는 이유는?",
   "종단 지연 = 무선 구간 + 전송(전파·교환) + 서버 처리. MEC는 전송 구간(광섬유 5 μs/km, 홉)만 줄인다. eMBB 무선 왕복이 수~십 ms면 그것이 지배 항이므로 미니 슬롯·그랜트 프리 등 URLLC 무선 기능과 서버 처리 최적화가 함께 필요하다."
  ],
  [
   "엣지·포그·클라우드를 비교하면?",
   "클라우드: 집중·대규모·탄력, 지연 수십 ms. 엣지(MEC): 통신사 국사·기지국 근처, 수 ms 전송, 자원 제한·분산 운영. 포그: 단말~클라우드 사이 계층적 분산 컴퓨팅 개념(게이트웨이·로컬 서버 포함, OpenFog/IEEE 1934). 선택 기준은 지연 예산, 데이터 양·주권, 연산량, 운영 비용."
  ],
  [
   "오프로딩 결정은 어떻게 하는가?",
   "로컬 시간 C/f_local과 엣지 시간 D/R_up + RTT + C/f_edge + 결과/R_down을 비교(에너지도 같은 방식). 입력 데이터 대비 연산량이 큰 작업(객체 인식·렌더링)은 오프로드가 유리하고, 데이터 대비 연산이 가벼운 작업(압축)은 업로드 비용 때문에 로컬이 낫다."
  ],
  [
   "이동성과 서비스 연속성 문제는 어떻게 해결하나?",
   "단말이 이동하면 가까운 엣지가 바뀐다. ① SSC 모드: 1(앵커 유지), 2(끊고 재설정), 3(새 앵커를 먼저 연결 후 이전 해제, make-before-break) ② 애플리케이션 재배치(상태 이전·DNS/EAS 재발견, TS 23.558 EDGEAPP) ③ 상태를 외부 저장소로 빼는 무상태 설계. 재배치 빈도와 상태 이전 비용의 절충이 핵심이다."
  ]
 ],
 "notes": "## 1. 개념과 표준\n- MEC = 이동망 가장자리에서 애플리케이션을 실행하는 IT 서비스 환경. ETSI ISG MEC(2014 시작, 2017.3 Multi-access로 개칭)가 프레임워크(MEC 003)와 API(무선 정보 RNIS, 위치, 앱 활성화 등)를, 3GPP가 5GC 연동(TS 23.548 엣지 지원 강화, TS 23.558 EDGEAPP: EAS·EES·ECS)을 정한다.\n- 목적: 초저지연, 백홀·코어 부하 분산(트래픽 현지 종단), 무선 상황 인지형 서비스, 데이터 현지 처리.\n\n## 2. 5G에서의 배치: UPF가 핵심\n~~~text\n UE ─ gNB ─ N3 ─ [UL CL/BP UPF] ─ N9 ─ PSA-중앙 UPF ─ N6 ─ 인터넷/중앙 DC\n                        └─ PSA-로컬 UPF ─ N6 ─ MEC 호스트(EAS, 쿠버네티스)\n 제어: AF ─ NEF ─ PCF ─ SMF(UPF 선택·UL CL 삽입, DNAI 기반)\n~~~\n- 로컬 브레이크아웃: 엣지 근처 UPF를 앵커로 선택(세션 전체 로컬) 또는 UL CL로 특정 목적지만 분기.\n- 아래는 UL CL 분류 규칙을 최장 접두사 일치로 흉내 낸 것.\n\n~~~python\nimport ipaddress\n# UL CL(Uplink Classifier) 모의: SMF가 내려준 규칙대로 상향 패킷을 로컬 PSA(MEC) 또는 중앙 PSA로 분기\nrules = [  # (목적지 프리픽스, 앵커) — 최장 접두사 일치로 고른다\n    (ipaddress.ip_network('10.50.0.0/16'), 'PSA-로컬(MEC, DNAI=판교)'),\n    (ipaddress.ip_network('10.50.7.0/24'), 'PSA-중앙(관리망)'),       # 더 구체적인 예외\n    (ipaddress.ip_network('0.0.0.0/0'), 'PSA-중앙(인터넷)'),\n]\n\ndef steer(dst):\n    ip = ipaddress.ip_address(dst)\n    cands = [(n.prefixlen, a) for n, a in rules if ip in n]\n    return max(cands)[1]\n\nfor f in ['10.50.1.20', '10.50.7.9', '8.8.8.8', '10.51.0.1']:\n    print(f'{f:<11} → {steer(f)}')\nassert steer('10.50.1.20').startswith('PSA-로컬')\n# → 10.50.1.20  → PSA-로컬(MEC, DNAI=판교)\n# → 10.50.7.9   → PSA-중앙(관리망)\n# → 8.8.8.8     → PSA-중앙(인터넷)\n# → 10.51.0.1   → PSA-중앙(인터넷)\n~~~\n\n## 3. 지연 예산: MEC가 줄이는 것과 못 줄이는 것\n~~~python\n# 왕복 지연 예산: 중앙 클라우드 vs 통신사 엣지(MEC) — 값은 설명용 가정\nFIBER_US_PER_KM = 5.0          # 광섬유 굴절률 ≈1.47 → 약 5 μs/km(편도)\n\ndef rtt_ms(radio_ms, km, hops, per_hop_ms, server_ms):\n    transport = 2 * km * FIBER_US_PER_KM / 1000\n    switching = 2 * hops * per_hop_ms\n    return radio_ms + transport + switching + server_ms, transport, switching\n\ncases = {\n    '중앙 리전(1200km,15홉)':   (8.0, 1200, 15, 0.10, 3.0),\n    '지역 DC(300km, 6홉)':      (8.0, 300, 6, 0.10, 3.0),\n    'MEC@UPF(10km, 2홉)':       (8.0, 10, 2, 0.10, 3.0),\n    'MEC+URLLC 무선(10km)':     (1.0, 10, 2, 0.10, 3.0),\n}\nbudget = 10.0                  # 예: 원격 제어·클라우드 게임 입력 지연 목표\nfor name, args in cases.items():\n    total, tr, sw = rtt_ms(*args)\n    ok = 'OK' if total <= budget else '초과'\n    print(f'{name:<18} 전파 {tr:4.1f} 교환 {sw:3.1f} 총 {total:5.1f} ms {ok}')\n# → 중앙 리전(1200km,15홉)  전파 12.0 교환 3.0 총  26.0 ms 초과\n# → 지역 DC(300km, 6홉)   전파  3.0 교환 1.2 총  15.2 ms 초과\n# → MEC@UPF(10km, 2홉)  전파  0.1 교환 0.4 총  11.5 ms 초과\n# → MEC+URLLC 무선(10km) 전파  0.1 교환 0.4 총   4.5 ms OK\n~~~\n- 결론: MEC는 전송 구간을 거의 0으로 만들지만, 무선 구간이 지배 항이면 목표를 못 맞춘다. MEC + URLLC 무선 + 서버 최적화가 한 묶음이다.\n\n## 4. 오프로딩 결정\n~~~python\n# 오프로딩 결정: 로컬 실행 vs 엣지 실행(업로드 + 왕복 + 엣지 연산 + 결과 다운로드)\ndef local_ms(cycles, f_ghz=1.5):                       # 단말 유효 성능 1.5 GHz\n    return cycles / (f_ghz * 1e9) * 1e3\n\ndef edge_ms(data_mb, cycles, up_mbps=100, rtt=10, f_edge_ghz=20, result_kb=10, down_mbps=300):\n    up = data_mb * 8 / up_mbps * 1e3                     # 업로드(전송 지연)\n    down = result_kb * 8 / 1000 / down_mbps * 1e3\n    return up + rtt + cycles / (f_edge_ghz * 1e9) * 1e3 + down\n\ntasks = {'연산 집약(객체 인식)': 2.0e9, '데이터 집약(압축)': 0.1e9}   # 입력 1MB당 사이클\nfor name, cpm in tasks.items():\n    for mb in (0.1, 1.0, 5.0):\n        l, e = local_ms(cpm * mb), edge_ms(mb, cpm * mb)\n        print(f'{name} {mb:3.1f}MB 로컬 {l:7.1f} 엣지 {e:6.1f} → {\"오프로드\" if e < l else \"로컬\"}')\n# → 연산 집약(객체 인식) 0.1MB 로컬   133.3 엣지   28.3 → 오프로드\n# → 연산 집약(객체 인식) 1.0MB 로컬  1333.3 엣지  190.3 → 오프로드\n# → 연산 집약(객체 인식) 5.0MB 로컬  6666.7 엣지  910.3 → 오프로드\n# → 데이터 집약(압축) 0.1MB 로컬     6.7 엣지   18.8 → 로컬\n# → 데이터 집약(압축) 1.0MB 로컬    66.7 엣지   95.3 → 로컬\n# → 데이터 집약(압축) 5.0MB 로컬   333.3 엣지  435.3 → 로컬\n~~~\n\n## 5. 비교와 적용\n| 구분 | 클라우드 | MEC(엣지) | 단말 |\n|---|---|---|---|\n| 위치 | 리전 DC | 통신사 국사·기지국·고객 구내 | 기기 자체 |\n| 전송 지연 | 수십 ms | 수 ms 이하 | 0 |\n| 자원 | 사실상 무한·탄력 | 랙 단위 제한 | 배터리·발열 제한 |\n| 운영 | 중앙 집중 | 수백 사이트 분산 | 기기별 |\n- 적용: 자율주행·V2X(협력 인지), 스마트팩토리(이음 5G + 현장 MEC로 데이터 현지 처리), AR/VR 원격 렌더링, 클라우드 게임, 영상 분석(CCTV).\n- 이동성: SSC 모드 3(make-before-break), EAS 재배치·상태 이전, 무상태 설계.\n\n## 6. 실무 연결·최신 동향\n- AWS Wavelength는 2019.12 Verizon·Vodafone·SK텔레콤·KDDI를 파트너로 발표됐다. 현재 공식 위치 페이지에는 KDDI(도쿄·오사카), BT(맨체스터), Orange(카사블랑카·다카르) 존이 표시된다. 통신사 협력형 엣지는 사업 구조에 따라 지역이 자주 바뀐다.\n- 운영 관점: 수백 개 엣지 사이트의 쿠버네티스 플릿(GitOps, 원격 업그레이드, 경량 배포판), 엣지별 용량 계획, 장애 시 중앙 폴백이 실제 난제다. 5GC 네트워크 API(위치·QoS 온디맨드)를 개발자에게 노출하는 흐름과 결합되고 있다.\n\n> 기술사 포인트: MEC 답안은 \"UPF 분산 배치(UL CL·DNAI) + 지연 예산 분해 + 이동성(SSC 3·EAS 재배치)\" 세 가지를 반드시 넣고, MEC만으로는 무선 지연을 못 줄인다는 한계를 견해로 쓰면 차별화된다.",
 "sum": "MEC는 이동망 가장자리(UPF 근처)에 컴퓨팅을 두어 전송 지연과 코어 부하를 줄이는 구조로, 5G에서는 SMF가 로컬 PSA를 선택하거나 UL CL로 트래픽을 분기한다. 종단 지연은 무선 구간이 지배하는 경우가 많아 URLLC 무선과 함께 설계해야 한다. 오프로딩은 데이터 대비 연산량으로 판단하고, 이동성은 SSC 모드 3·EAS 재배치로 해결한다.",
 "essay": {
  "q": "모바일 엣지 컴퓨팅(MEC)에 대하여 가. 개념과 등장 배경 나. 5G 망에서 MEC 연동 구조(UPF 배치·트래픽 조종) 다. 서비스 연속성 확보 방안과 적용 사례를 설명하시오.",
  "intro": "MEC는 초저지연·대용량 서비스 요구에 맞춰 컴퓨팅을 이동망 가장자리로 옮겨 전송 지연과 코어 부하를 줄이는 분산 컴퓨팅 구조다.",
  "body": [
   "개념·배경: ETSI MEC(Multi-access), 클라우드 집중의 지연·백홀 한계, 엣지·포그·클라우드 비교표",
   "5G 연동: 로컬 PSA UPF, UL CL/BP 삽입, AF→NEF→PCF→SMF 트래픽 조종(DNAI), 지연 예산 분해 계산",
   "서비스 연속성: SSC 모드 1·2·3, EAS 재배치·상태 이전(EDGEAPP), 무상태 설계",
   "적용: 자율주행·스마트팩토리·AR/VR·클라우드 게임, 통신사-클라우드 협력(Wavelength), 엣지 플릿 운영"
  ],
  "concl": "MEC의 가치는 무선 URLLC·네트워크 API·분산 운영 자동화와 결합될 때 실현되므로, 지연 예산 기반으로 엣지 배치 지점을 정하고 플릿 운영 체계를 먼저 갖춰야 한다.",
  "kw": [
   "MEC",
   "ETSI",
   "UPF",
   "UL CL",
   "로컬 브레이크아웃",
   "DNAI",
   "SSC 모드",
   "오프로딩",
   "지연 예산"
  ]
 },
 "rel": [
  "ad-mobile-5g",
  "ad-open-ran",
  "ip-cdn"
 ]
},
{
 "id": "ad-6g-ntn",
 "s": "ad",
 "area": "최신 동향",
 "title": "6G, 위성통신(NTN)과 촉각 인터넷",
 "kw": [
  "IMT-2030",
  "테라헤르츠",
  "RIS",
  "ISAC",
  "AI 네이티브",
  "NTN",
  "LEO",
  "촉각 인터넷"
 ],
 "cues": [
  [
   "ITU-R IMT-2030(6G)의 6대 사용 시나리오는?",
   "IMT-2020의 3대 시나리오를 확장한 ① 몰입형 통신(eMBB 확장) ② 초고신뢰·저지연 통신 HRLLC(URLLC 확장) ③ 대규모 통신(mMTC 확장)과 새로 추가된 ④ 유비쿼터스 연결 ⑤ AI와 통신 ⑥ 통신-센싱 통합(ISAC). 이를 관통하는 원칙은 지속가능성, 연결되지 않은 곳 연결, 유비쿼터스 지능, 보안·회복력이다(ITU-R M.2160, 2023.11)."
  ],
  [
   "6G 후보 기술(테라헤르츠·RIS·ISAC·AI 네이티브)의 핵심은?",
   "테라헤르츠(100 GHz~)는 수십 GHz급 대역폭으로 용량을 키우지만 경로 손실·분자 흡수가 커서 초근거리·고지향 빔이 필요하다. RIS(재구성 가능 지능형 표면)는 저전력 반사 소자로 전파 환경을 제어해 음영을 메운다. ISAC은 같은 파형·자원으로 통신과 레이더식 센싱을 함께 한다. AI 네이티브는 무선 인터페이스·운영에 AI/ML을 설계 단계부터 넣는 것이다."
  ],
  [
   "6G 표준화 일정은 어떻게 되는가?",
   "3GPP는 Rel-20에서 5G-Advanced 진화와 함께 6G 연구를 시작했고(Rel-20 stage 3 목표 2027.3), 규범 6G 규격은 Rel-21에서 만든다. ITU-R은 IMT-2030 후보 기술 제안을 2027.2~2029.2에 접수하며, 3GPP는 ITU 일정에 맞춰 2030년 이전 완전한 규격을 목표로 한다. 상용화 시점 주장(2030년 전후)은 사업자 계획이라 확정이 아니다."
  ],
  [
   "NTN이란 무엇이고 3GPP는 언제부터 지원했나?",
   "위성(LEO·MEO·GEO)·고고도 플랫폼(HAPS)으로 이동통신을 제공하는 비지상 네트워크. Rel-17(2022)에서 NR-NTN과 IoT-NTN(NB-IoT·eMTC)을 투명(bent-pipe) 페이로드, GNSS 탑재 단말 가정으로 처음 규격화했고, Rel-18은 10 GHz 이상 대역 등을, Rel-19는 재생(regenerative, 위성에 gNB 기능 탑재) 페이로드 등을 다룬다."
  ],
  [
   "위성 링크가 지상망과 다른 기술적 난제는?",
   "① 긴 전파 지연: GEO 투명 페이로드 최대 RTT 약 541 ms, LEO 600 km 약 26 ms → HARQ 프로세스 확대·타이밍 오프셋(K_offset)·HARQ 비활성 옵션 ② 큰 도플러: LEO 2 GHz에서 ±수십 kHz → 단말이 GNSS 위치·위성 궤도(ephemeris)로 사전 보상 ③ 빠른 빔·위성 전환(조건부 핸드오버) ④ 링크 버짓(단말 안테나 이득 작음)."
  ],
  [
   "촉각 인터넷의 개념과 요구 사항은?",
   "촉각·운동감각(햅틱) 정보를 실시간 주고받아 원격 조작·원격 수술 같은 \"행위의 전송\"을 가능하게 하는 인터넷. 사람의 촉각 반응 한계에 맞춰 왕복 약 1 ms 지연, 매우 높은 신뢰도, 1 kHz급 햅틱 샘플링이 요구된다. 1 ms면 광섬유 편도 100 km가 물리 한계라 엣지 배치가 필수이고, 표준은 IEEE 1918.1(아키텍처, 2024 승인)과 1918.1.1(햅틱 코덱, 2024)이 있다."
  ]
 ],
 "notes": "## 1. 6G 비전: ITU-R IMT-2030\n- ITU-R M.2160(2023.11)이 6대 사용 시나리오와 4대 원칙을 정했다.\n\n| IMT-2020 | IMT-2030 시나리오 | 대표 요구(ITU 범위 값) |\n|---|---|---|\n| eMBB | 몰입형 통신(IC) | 최대 50~200 Gbps, 체감 300~500 Mbps |\n| URLLC | 초고신뢰·저지연(HRLLC) | 지연 0.1~1 ms, 신뢰도 1−10⁻⁵~1−10⁻⁷ |\n| mMTC | 대규모 통신(MC) | 10⁶~10⁸ 기기/km² |\n| (신규) | 유비쿼터스 연결(UC) | 미연결 지역 커버(NTN 연계) |\n| (신규) | AI와 통신(AIAC) | 분산 학습·추론 지원 |\n| (신규) | 통신-센싱 통합(ISAC) | 측위 1~10 cm, 센싱 |\n- 4대 원칙: 지속가능성, 연결되지 않은 곳 연결, 유비쿼터스 지능, 보안·회복력.\n- 일정: 3GPP Rel-20 6G 연구 → Rel-21 규범 규격(늦어도 2030년 중반 완성 목표). ITU-R 후보 기술 접수 2027.2~2029.2.\n\n## 2. 6G 후보 기술\n- 테라헤르츠: 섀넌 용량 B·log₂(1+SNR)의 B가 커지지만 자유공간 손실이 f²에 비례하고 분자 흡수가 더해진다. 같은 개구 면적에 소자를 더 넣어 안테나 이득으로 상쇄한다.\n\n~~~python\nimport math\n# 대역별 자유공간 경로 손실(FSPL)과 섀넌 용량: 대역폭↑ 이득 vs 경로 손실↑ 비용\nC = 299_792_458\ndef fspl_db(d_m, f_hz):\n    return 20 * math.log10(4 * math.pi * d_m * f_hz / C)\n\n# 같은 송신 전력·안테나 이득 가정, 잡음 = -174 dBm/Hz + 10log10(B) + NF 7dB (대기 흡수 무시)\nfor name, f, bw in (('3.5GHz', 3.5e9, 100e6), ('28GHz', 28e9, 400e6), ('140GHz', 140e9, 10e9)):\n    loss = fspl_db(100, f)\n    noise = -174 + 10 * math.log10(bw) + 7\n    snr = 23 + 30 - loss - noise                 # 송신 23 dBm + 송수신 안테나 이득 합 30 dBi\n    cap = bw * math.log2(1 + 10 ** (snr / 10)) / 1e9\n    print(f'{name:>6} 100m FSPL {loss:5.1f}dB SNR {snr:5.1f}dB 용량 {cap:6.2f} Gbps')\n# → 3.5GHz 100m FSPL  83.3dB SNR  56.7dB 용량   1.88 Gbps\n# →  28GHz 100m FSPL 101.4dB SNR  32.6dB 용량   4.33 Gbps\n# → 140GHz 100m FSPL 115.4dB SNR   4.6dB 용량  19.65 Gbps\n~~~\n- RIS: 반사 소자 위상을 제어해 빔을 꺾는다(중계기보다 저전력, 대신 채널 추정 오버헤드).\n- ISAC: 기지국을 레이더처럼 써서 드론·차량 탐지(Rel-19 연구). AI 네이티브: CSI 압축·빔 관리·측위용 AI/ML(Rel-18/19), AI-RAN.\n\n## 3. 비지상 네트워크(NTN)와 저궤도 위성 인터넷\n| 궤도 | 고도 | 천정 RTT(투명) | 특징 |\n|---|---|---|---|\n| LEO | 500~2,000 km | 수~십수 ms | 저지연, 위성 수천 기 필요, 잦은 전환 |\n| MEO | 8,000~20,000 km | 약 100 ms 이상 | 중간(예: O3b mPOWER) |\n| GEO | 35,786 km | 약 477 ms | 위성 3기로 전 지구, 고정 지향 |\n\n- 3GPP: Rel-17에서 NR-NTN·IoT-NTN(투명 페이로드, FDD, GNSS 단말 가정), Rel-18에서 10 GHz 이상 대역·항공기/선박 단말 등, Rel-19 NR-NTN 3단계에서 재생 페이로드 등.\n- 상용 LEO: Starlink, Eutelsat OneWeb, Amazon Leo(2025.11 Project Kuiper에서 개명). 단말 직접 연결(D2D)도 확산 중이다. 지상 고속열차(500 km/h, 2 GHz) 도플러가 약 0.93 kHz인 것과 비교해 보라.\n\n~~~python\nimport math\nR, C = 6371.0, 299_792.458          # 지구 반지름(km), 광속(km/s)\n\ndef slant_km(h, elev_deg):\n    # 지상(앙각 e)에서 고도 h 위성까지 경사 거리: 코사인 법칙\n    e = math.radians(elev_deg)\n    return math.sqrt((R + h) ** 2 - (R * math.cos(e)) ** 2) - R * math.sin(e)\n\ndef rtt_ms(h, elev_ue, elev_gw):\n    # 투명(bent-pipe) 페이로드: UE→위성→게이트웨이, 왕복은 4구간\n    return 2 * (slant_km(h, elev_ue) + slant_km(h, elev_gw)) / C * 1000\n\nprint(f'{\"궤도\":<11}{\"천정 RTT\":>10}{\"앙각10° RTT\":>13}')\nfor name, h in (('LEO 600', 600), ('LEO 1200', 1200), ('MEO 8062', 8062), ('GEO 35786', 35786)):\n    print(f'{name:<11}{rtt_ms(h, 90, 90):9.2f}ms{rtt_ms(h, 10, 10):11.2f}ms')\nassert round(rtt_ms(600, 10, 10), 2) == 25.77 and round(rtt_ms(35786, 10, 10), 2) == 541.46\n# → 궤도             천정 RTT    앙각10° RTT\n# → LEO 600         8.01ms      25.77ms\n# → LEO 1200       16.01ms      41.77ms\n# → MEO 8062      107.57ms     158.66ms\n# → GEO 35786     477.48ms     541.46ms\n~~~\n- 앙각 10° 값은 3GPP TR 38.821의 투명 페이로드 최대 RTT(LEO 600 km 25.77 ms, GEO 541.46 ms)와 같다. 그래서 HARQ 프로세스 확대·K_offset·단말 타이밍 사전 보상이 필요하다.\n\n~~~python\nimport math\nGM, R, C = 398_600.4418, 6371.0, 299_792.458     # km³/s², km, km/s\nh, f_c = 600, 2.0e9                               # LEO 600 km, S밴드 2 GHz\nv = math.sqrt(GM / (R + h))                       # 원궤도 속도\nT = 2 * math.pi * (R + h) / v / 60                # 공전 주기(분)\nprint(f'궤도 속도 {v:.2f} km/s, 주기 {T:.1f} 분')\nfor elev in (90, 60, 30, 10):\n    e = math.radians(elev)\n    # 위성이 UE 바로 위를 지나는 궤도에서 시선 방향 속도 성분 ≈ v·(R/(R+h))·cos(e)\n    v_r = v * R / (R + h) * math.cos(e)\n    print(f'앙각 {elev:>2}° 도플러 ±{f_c * v_r / C / 1e3:5.1f} kHz')\n# → 궤도 속도 7.56 km/s, 주기 96.5 분\n# → 앙각 90° 도플러 ±  0.0 kHz\n# → 앙각 60° 도플러 ± 23.1 kHz\n# → 앙각 30° 도플러 ± 39.9 kHz\n# → 앙각 10° 도플러 ± 45.4 kHz\n~~~\n\n## 4. 촉각 인터넷(Tactile Internet)\n- 개념: 햅틱(촉각·운동감각) 신호를 실시간 교환해 원격 조작·원격 수술·원격 교육을 가능하게 하는 인터넷. ITU-T Technology Watch(2014)가 약 1 ms 왕복 지연을 제시했다.\n- 구조(IEEE 1918.1): 마스터 도메인(사람·햅틱 장치) – 네트워크 도메인 – 제어 대상(로봇) 도메인. 표준: IEEE 1918.1-2024(아키텍처, 2024.9 승인), IEEE 1918.1.1-2024(햅틱 코덱, 2024.2 승인·2024.6 발행).\n- 핵심 기술: 엣지 배치, URLLC/TSN, 지연 보상(예측 모델), 햅틱 데이터 감축.\n\n~~~python\nimport random\nrandom.seed(5)\n# ① 1 ms 왕복 예산에서 광섬유로 갈 수 있는 최대 거리(처리 지연 몫을 빼고)\nfor proc_us in (0, 300, 600):\n    km = (1000 - proc_us) / 2 / 5.0            # 편도 5 μs/km\n    print(f'처리·무선에 {proc_us:>3} μs 쓰면 서버까지 최대 {km:5.1f} km')\n# ② 지각 데드밴드(perceptual deadband): 1 kHz 햅틱 샘플 중 직전 전송값 대비 변화가 k(베버 비율)를 넘을 때만 전송\nforce, x = [], 1.0\nfor t in range(1000):                          # 1초 = 1000샘플\n    x += random.gauss(0, 0.01) + (0.5 if t == 500 else 0)   # 500 ms에 접촉(힘 급증)\n    force.append(max(x, 0.01))\nfor k in (0.05, 0.10, 0.20):\n    last, sent, err = force[0], 1, 0.0\n    for f in force[1:]:\n        if abs(f - last) > k * last:\n            last, sent = f, sent + 1\n        err = max(err, abs(f - last) / last)\n    print(f'k={k:.2f} 전송 {sent:>3}/1000 패킷 ({100 * (1 - sent / 1000):.1f}% 감축), 최대 상대오차 {err:.3f}')\n# → 처리·무선에   0 μs 쓰면 서버까지 최대 100.0 km\n# → 처리·무선에 300 μs 쓰면 서버까지 최대  70.0 km\n# → 처리·무선에 600 μs 쓰면 서버까지 최대  40.0 km\n# → k=0.05 전송  29/1000 패킷 (97.1% 감축), 최대 상대오차 0.050\n# → k=0.10 전송   7/1000 패킷 (99.3% 감축), 최대 상대오차 0.100\n# → k=0.20 전송   3/1000 패킷 (99.7% 감축), 최대 상대오차 0.198\n~~~\n- 양자 통신(QKD 등)은 6G 보안 후보로 거론되지만 상세는 정보보안 사이트를 본다.\n\n## 5. 실무 연결\n- 6G의 AI 네이티브·ISAC·NTN 통합도 RAN·코어 소프트웨어화(RIC·클라우드 네이티브) 위에서 구현된다. 지금의 5G SA·Open RAN·MEC 운영 역량이 곧 6G 준비다.\n- 위성 백홀·D2D를 쓸 때는 RTT·지터가 TCP BDP와 앱 타임아웃에 주는 영향을 먼저 계산한다.\n\n> 기술사 포인트: 6G 답안은 ITU-R 6대 시나리오(3개 확장 + 3개 신규)를 표로 제시하고, NTN은 지연·도플러를 계산으로 보여 주며, 촉각 인터넷은 \"1 ms ⇒ 100 km 한계 ⇒ 엣지 필수\"로 논리를 연결한다. 일정은 3GPP Rel-20(연구)·Rel-21(규격)과 ITU 2027~2029 제안 접수로만 쓴다.",
 "sum": "6G(IMT-2030)는 몰입형·HRLLC·대규모 통신에 유비쿼터스 연결·AI와 통신·ISAC을 더한 6대 시나리오를 목표로 테라헤르츠·RIS·ISAC·AI 네이티브를 후보 기술로 삼으며, 3GPP는 Rel-20 연구, Rel-21 규격으로 간다. NTN은 Rel-17부터 표준화됐고 긴 지연·큰 도플러를 GNSS 기반 사전 보상·HARQ 확장으로 다룬다. 촉각 인터넷은 1 ms 왕복이 요구돼 100 km 이내 엣지와 햅틱 데이터 감축이 필수다.",
 "essay": {
  "q": "차세대 이동통신에 대하여 가. ITU-R IMT-2030 사용 시나리오와 6G 핵심 기술 나. 비지상 네트워크(NTN)의 구조와 기술적 과제 다. 촉각 인터넷의 개념과 실현을 위한 네트워크 요구 사항을 설명하시오.",
  "intro": "6G는 5G의 3대 서비스를 확장하고 AI·센싱·위성 통합을 더해 \"연결을 넘어선\" 인프라를 지향하며, NTN과 촉각 인터넷은 그 대표 응용·구성 요소다.",
  "body": [
   "IMT-2030 6대 시나리오(IC·HRLLC·MC·UC·AIAC·ISAC)와 4대 원칙, 요구 범위 값, 3GPP Rel-20/21·ITU 일정",
   "6G 기술: 테라헤르츠(경로 손실 vs 대역폭 계산), RIS, ISAC, AI 네이티브 무선 인터페이스",
   "NTN: LEO·MEO·GEO 비교, 투명·재생 페이로드, 지연(RTT 계산)·도플러·핸드오버 과제와 Rel-17~19 해결책",
   "촉각 인터넷: 1 ms 왕복·고신뢰, 거리 한계 계산, IEEE 1918.1/1918.1.1, 엣지·TSN·햅틱 코덱"
  ],
  "concl": "6G 준비의 실체는 5G SA·Open RAN·MEC 기반의 소프트웨어화·자동화 역량이므로, 표준 일정에 맞춰 NTN·엣지 연계 실증부터 단계적으로 추진해야 한다.",
  "kw": [
   "IMT-2030",
   "ISAC",
   "테라헤르츠",
   "RIS",
   "NTN",
   "LEO",
   "도플러",
   "촉각 인터넷",
   "1 ms"
  ]
 },
 "rel": [
  "ad-mobile-5g",
  "ad-mec",
  "ad-tsn-detnet"
 ]
}
);
