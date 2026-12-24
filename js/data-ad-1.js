/* 네트워크 코넬 노트 데이터 (ad1) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ad-wlan-80211",
 "s": "ad",
 "area": "무선·이동통신",
 "title": "무선 LAN(IEEE 802.11)의 구조와 MAC",
 "kw": [
  "BSS·ESS·IBSS",
  "DCF·CSMA/CA",
  "SIFS·DIFS·AIFS",
  "이진 지수 백오프",
  "EDCA 접근 범주",
  "숨은 노드·RTS/CTS",
  "802.11k/v/r",
  "주소 4개"
 ],
 "cues": [
  [
   "무선 LAN이 이더넷의 CSMA/CD 대신 CSMA/CA를 쓰는 이유는?",
   "① 무선 송수신기는 반이중이라 송신 중에 수신할 수 없고, 자기 송신 신호가 수신 신호보다 수십 dB 강해 충돌을 감지(CD)할 수 없다. ② 숨은 노드 때문에 송신자 위치에서는 충돌이 보이지 않는다. 그래서 충돌을 \"감지\"하는 대신 무작위 백오프로 \"회피\"하고, 성공 여부는 수신 측의 ACK(SIFS 후)로 확인한다."
  ],
  [
   "DCF의 전송 절차를 단계별로 설명하면?",
   "① 물리적 캐리어 감지(CCA)와 가상 캐리어 감지(NAV, Duration 필드)로 매체가 DIFS 동안 유휴인지 확인 ② 백오프 카운터를 [0, CW]에서 무작위로 뽑아 유휴 슬롯마다 1씩 감소, 매체가 바쁘면 동결 ③ 0이 되면 전송 ④ 수신 측이 SIFS 후 ACK ⑤ ACK가 없으면 CW를 두 배(OFDM 기준 15→31→…→1023)로 늘려 재시도, 재시도 한도 초과 시 폐기. 성공하면 CW를 CWmin으로 되돌린다."
  ],
  [
   "IFS(프레임 간 간격)의 종류와 우선순위 원리는?",
   "짧은 IFS를 쓰는 프레임이 먼저 매체를 잡는다. SIFS(5GHz OFDM 16μs: ACK·CTS·BlockAck·조각 연속) < PIFS(SIFS+1슬롯: PCF·채널 전환) < DIFS(SIFS+2슬롯=34μs: DCF 데이터) < AIFS[AC](SIFS+AIFSN×슬롯: EDCA) < EIFS(오류 프레임 수신 후). ACK가 SIFS를 쓰므로 다른 단말이 응답 중간에 끼어들 수 없다."
  ],
  [
   "EDCA는 DCF를 어떻게 확장해 QoS를 제공하는가?",
   "트래픽을 4개 접근 범주(AC_VO·AC_VI·AC_BE·AC_BK)로 나누고 범주마다 다른 AIFSN(2·2·3·7), CWmin(3·7·15·15), CWmax(7·15·1023·1023), TXOP 한도를 준다. 음성은 더 짧게 기다리고 더 작은 창에서 백오프해 확률적으로 먼저 전송한다. 단말 내부 큐끼리 동시에 0이 되면 높은 범주가 이기는 가상 충돌 처리를 한다(Wi-Fi Alliance WMM 인증)."
  ],
  [
   "숨은 노드와 노출 노드 문제, RTS/CTS의 효과와 한계는?",
   "숨은 노드: A와 C가 서로 못 듣지만 둘 다 B에 들려 동시 송신 시 B에서 충돌한다. RTS/CTS를 쓰면 B가 CTS를 방송해 C가 NAV를 설정하므로 충돌이 짧은 RTS로 한정된다. 노출 노드: B→A 송신을 듣는 C가 D로 보내도 되는데 보류해 공간 재사용을 잃는 문제로, RTS/CTS로는 해결되지 않는다. RTS/CTS는 교환 오버헤드가 있어 RTS 임계값보다 큰 프레임에만 쓴다."
  ],
  [
   "802.11 데이터 프레임의 주소 4개는 To DS/From DS에 따라 어떻게 해석되는가?",
   "00(IBSS·직접): A1=DA, A2=SA, A3=BSSID. 01(AP→단말): A1=DA, A2=BSSID, A3=SA. 10(단말→AP): A1=BSSID, A2=SA, A3=DA. 11(WDS·메시 중계): A1=RA, A2=TA, A3=DA, A4=SA. A1은 항상 무선 구간 수신자(RA), A2는 무선 송신자(TA)이고 나머지는 종단 출발지·목적지를 보존한다."
  ],
  [
   "Wi-Fi의 실제 처리량이 표시 속도(PHY 속도)보다 크게 낮은 이유는?",
   "① 프레임마다 DIFS·백오프·프리앰블·SIFS·ACK 같은 고정 오버헤드(54Mbps에서 1500B 굿풋 약 30Mbps) ② 반이중 공유 매체라 셀 안의 모든 단말이 공중시간(airtime)을 나눔 ③ 충돌·재전송, 느린 단말이 공중시간을 독점하는 성능 이상(anomaly) ④ 거리·간섭에 따른 MCS 하향 ⑤ 표시 속도는 최대 공간 스트림·최대 채널폭 가정. 대책은 A-MPDU 집성·BlockAck, OFDMA, 공중시간 공정성, 채널 설계다."
  ]
 ],
 "notes": "## 1. 구조\n- **BSS**(Basic Service Set): AP 하나와 연결 단말들, 식별자 BSSID(=AP 무선 MAC). **IBSS**(애드혹): AP 없이 단말끼리. **ESS**: 여러 BSS를 분배 시스템(DS, 보통 유선 LAN)으로 묶어 같은 SSID로 보이게 한 것 → 로밍의 전제.\n- 802.11은 PHY와 MAC만 정의하며, AP는 무선↔이더넷 **브리지**다.\n\n| 구성 | 방식 | 특징 |\n|---|---|---|\n| 자율형(Fat) AP | AP마다 개별 설정 | 소규모, 관리 부담 |\n| 컨트롤러 기반 | 경량 AP + WLC(CAPWAP 터널) | 중앙 RF·보안 정책, 빠른 로밍 |\n| 메시 | AP 간 무선 백홀(주소 4개) | 홉마다 처리량 감소 |\n\n## 2. MAC 프레임 구조\n| 필드 | 바이트 | 설명 |\n|---|---|---|\n| Frame Control | 2 | 버전·Type(관리/제어/데이터)·Subtype, To DS, From DS, More Frag, Retry, Pwr Mgt, More Data, Protected |\n| Duration/ID | 2 | NAV 설정용 예약 시간(μs) |\n| Address 1~3 | 6×3 | 역할은 To/From DS로 결정 |\n| Sequence Control | 2 | 조각 번호 4비트 + 순서 번호 12비트(중복 제거) |\n| Address 4 | 0/6 | WDS·메시에서만 |\n| QoS Control | 0/2 | TID(우선순위), Ack 정책 |\n| Body / FCS | 가변 / 4 | FCS는 CRC-32 |\n\n~~~python\n# 802.11 데이터 프레임 생성·파싱: To DS/From DS에 따른 주소 해석\nimport struct, zlib\n\ndef mac(s): return bytes.fromhex(s.replace(':', ''))\ndef txt(b): return ':'.join(f'{x:02x}' for x in b)\n\nROLE = {(0, 0): ('DA', 'SA', 'BSSID', None), (0, 1): ('DA', 'BSSID', 'SA', None),\n        (1, 0): ('BSSID', 'SA', 'DA', None), (1, 1): ('RA', 'TA', 'DA', 'SA')}\n\ndef build(to_ds, from_ds, a1, a2, a3, a4=None, body=b'hello', seq=100):\n    fc0 = (8 << 4) | (2 << 2)                  # Type 2(Data), Subtype 8(QoS Data)\n    fc1 = to_ds | (from_ds << 1)\n    hdr = struct.pack('<BBH6s6s6sH', fc0, fc1, 44, mac(a1), mac(a2), mac(a3), seq << 4)\n    if a4: hdr += mac(a4)\n    hdr += struct.pack('<H', 6)                # QoS Control: TID 6 (AC_VO)\n    frame = hdr + body\n    return frame + struct.pack('<I', zlib.crc32(frame))   # FCS = CRC-32\n\ndef parse(f):\n    fc1 = f[1]\n    to_ds, from_ds = fc1 & 1, (fc1 >> 1) & 1\n    roles = ROLE[(to_ds, from_ds)]\n    addrs = [f[4:10], f[10:16], f[16:22]] + ([f[24:30]] if roles[3] else [])\n    seq = struct.unpack_from('<H', f, 22)[0] >> 4\n    ok = struct.unpack('<I', f[-4:])[0] == zlib.crc32(f[:-4])\n    return to_ds, from_ds, [(r, txt(a)[-2:]) for r, a in zip(roles, addrs)], seq, ok\n\nSTA, AP, SRV = '02:00:00:00:00:0a', '02:00:00:00:00:bb', '02:00:00:00:00:cc'\nf_up = build(1, 0, AP, STA, SRV)                   # STA → AP → 유선 서버\nf_dn = build(0, 1, STA, AP, SRV)                   # 유선 서버 → AP → STA\nf_wds = build(1, 1, '02:00:00:00:00:dd', AP, SRV, STA)  # 메시/WDS 중계\nfor f in (f_up, f_dn, f_wds):\n    print(len(f), parse(f))\n# → 35 (1, 0, [('BSSID', 'bb'), ('SA', '0a'), ('DA', 'cc')], 100, True)\n# → 35 (0, 1, [('DA', '0a'), ('BSSID', 'bb'), ('SA', 'cc')], 100, True)\n# → 41 (1, 1, [('RA', 'dd'), ('TA', 'bb'), ('DA', 'cc'), ('SA', '0a')], 100, True)\nbad = bytearray(f_up); bad[30] ^= 1                # 본문 1비트 오류\nprint(parse(bytes(bad))[-1])                       # → False\n~~~\n\n## 3. DCF: CSMA/CA와 이진 지수 백오프\n~~~text\nSTA-A: |--DIFS--|bo=3: ▢▢▢|== DATA ==|                  (bo 0 → 전송)\nSTA-B: |--DIFS--|bo=5: ▢▢▢ (동결)··· 매체 유휴 DIFS 후 남은 bo=2 재개\n수신 :                          |SIFS| ACK |\n~~~\n- 동결 후 재개 덕분에 오래 기다린 단말이 다음 경쟁에서 유리하다(공정성).\n- IFS: SIFS 16μs, 슬롯 9μs, DIFS = SIFS + 2×슬롯 = 34μs(5GHz OFDM). 2.4GHz DSSS(802.11b)는 SIFS 10μs, 슬롯 20μs, DIFS 50μs.\n- 단말이 늘면 같은 슬롯을 고를 확률이 커져 효율이 떨어진다(비안키 모델).\n\n~~~python\n# 포화 DCF(이진 지수 백오프) 시뮬레이션: N↑ → 충돌↑, 효율↓\nimport random\nrandom.seed(7)\nCWMIN, CWMAX = 16, 1024          # 백오프 0..CW-1 (CW 15→1023에 해당)\nSUCC, COLL = 40, 40              # 성공·충돌 1회 점유 시간(슬롯)\n\ndef simulate(n, slots=200_000):\n    cw = [CWMIN] * n\n    bo = [random.randrange(CWMIN) for _ in range(n)]\n    t = succ = coll = busy = 0\n    while t < slots:\n        ready = [i for i in range(n) if bo[i] == 0]\n        if not ready:                       # 빈 슬롯: 백오프 1 감소\n            bo = [b - 1 for b in bo]; t += 1; continue\n        if len(ready) == 1:                 # 단독 전송 → 성공, CW 초기화\n            i = ready[0]; succ += 1; t += SUCC; busy += SUCC\n            cw[i] = CWMIN\n        else:                               # 동시 전송 → 충돌, CW 두 배\n            coll += 1; t += COLL\n            for i in ready: cw[i] = min(cw[i] * 2, CWMAX)\n        for i in ready: bo[i] = random.randrange(cw[i])\n    return coll / (succ + coll), busy / t\n\nfor n in (2, 5, 10, 20, 50):\n    p, eff = simulate(n)\n    print(f'N={n:2d} 충돌 비율 {p:.2f}  채널 효율 {eff:.2f}')\n# → N= 2 충돌 비율 0.05  채널 효율 0.85\n# → N= 5 충돌 비율 0.15  채널 효율 0.80\n# → N=10 충돌 비율 0.22  채널 효율 0.74\n# → N=20 충돌 비율 0.28  채널 효율 0.69\n# → N=50 충돌 비율 0.38  채널 효율 0.60\n~~~\n\n## 4. PCF·HCF와 EDCA\n- PCF(비경쟁 구간 폴링)는 구현이 드물었고, 802.11e HCF의 EDCA(경쟁)·HCCA(폴링)가 대체했다.\n\n| AC | 예 | AIFSN | CWmin | CWmax | TXOP(OFDM) |\n|---|---|---|---|---|---|\n| AC_VO | 음성 | 2 | 3 | 7 | 2.080 ms |\n| AC_VI | 영상 | 2 | 7 | 15 | 4.096 ms |\n| AC_BE | 일반 | 3 | 15 | 1023 | 0(1 프레임) |\n| AC_BK | 백업 | 7 | 15 | 1023 | 0 |\n\n## 5. 숨은·노출 노드와 RTS/CTS\n- 숨은 노드: A·C가 서로 안 들려 B에서 충돌 → RTS(A→B)·CTS(B→전체)의 Duration으로 주변 NAV 설정. 충돌 손실이 긴 데이터가 아니라 20B RTS로 줄어든다.\n- 노출 노드: 송신 측만 붙어 있고 수신 측은 떨어진 경우 불필요한 보류 → RTS/CTS로 해결 안 됨. Wi-Fi 6의 BSS 컬러링·OBSS PD가 공간 재사용 쪽 대책.\n- CTS-to-self: 레거시 단말 보호용으로 자기 앞으로 CTS를 보내 NAV를 잡는다(보호 오버헤드).\n\n## 6. 로밍과 보안 진화\n- 로밍 판단은 **단말**이 한다. 802.11k(이웃 AP 보고로 스캔 단축), 802.11v(AP의 BSS 전환 권고), 802.11r(FT: 키를 미리 배포해 재인증 생략)로 통화 중 끊김을 줄인다.\n- 보안: WEP(RC4, 24비트 IV·정적 키) → **동적 WEP 키**(802.1X/EAP 인증 후 세션별 키 배포·갱신, 키 관리는 개선했지만 WEP 암호 약점은 남음) → WPA(TKIP) → WPA2(CCMP-AES) → WPA3(SAE). 상세는 정보보안 사이트.\n\n## 7. 채널·간섭과 처리량\n- 2.4GHz: 비중첩 3채널(1·6·11), 블루투스·전자레인지 간섭. 5GHz: 채널 많지만 일부 DFS(레이더 감지 시 이동). 6GHz: 레거시 없는 대역(→ Wi-Fi 7 주제).\n- 동일 채널 간섭(CCI)은 공중시간을 나누고, 인접 채널 간섭(ACI)은 잡음을 올린다. 고밀도 설계는 채널폭을 좁히고 출력을 낮춰 셀을 작게 한다.\n\n~~~python\n# 802.11a 54 Mbps에서 1500B 한 개를 보내는 교환 시간 → 굿풋\nimport math\nSLOT, SIFS = 9, 16                  # μs (OFDM 5GHz)\nDIFS = SIFS + 2 * SLOT              # 34 μs\nPREAMBLE, SYM = 20, 4               # 프리앰블 20 μs, 심볼 4 μs\n\ndef airtime(nbytes, mbps):\n    bits = 16 + 8 * nbytes + 6      # SERVICE + PSDU + tail\n    return PREAMBLE + SYM * math.ceil(bits / (mbps * SYM))\n\ndef goodput(payload=1500, rate=54, rts=False, agg=1):\n    mpdu = payload + 8 + 24 + 2 + 4         # LLC/SNAP + MAC 헤더 + QoS + FCS\n    t = DIFS + 7.5 * SLOT                   # 평균 백오프 CWmin/2 = 7.5 슬롯\n    if rts:\n        t += airtime(20, 24) + airtime(14, 24) + 2 * SIFS    # RTS, CTS\n    data = airtime(agg * (mpdu + 4), rate) if agg > 1 else airtime(mpdu, rate)\n    ack = airtime(32 if agg > 1 else 14, 24)    # BlockAck / ACK\n    t += data + SIFS + ack\n    return agg * payload * 8 / t, t     # bit/μs = Mbps\n\nfor label, kw in [('기본', {}), ('RTS/CTS', {'rts': True}), ('A-MPDU 32개 가정', {'agg': 32})]:\n    g, t = goodput(**kw)\n    print(f'{label:12s} 교환 시간 {t:7.1f} μs  굿풋 {g:4.1f} Mbps ({g / 54:.0%})')\n# → 기본           교환 시간   397.5 μs  굿풋 30.2 Mbps (56%)\n# → RTS/CTS      교환 시간   485.5 μs  굿풋 24.7 Mbps (46%)\n# → A-MPDU 32개 가정 교환 시간  7481.5 μs  굿풋 51.3 Mbps (95%)\n~~~\n\n## 8. 실무 연결\n- \"와이파이 느림\"의 대부분은 PHY 속도가 아니라 공중시간 경쟁(CCI)·저속 단말·과도한 SSID 비컨이다. 채널 이용률·재전송률·SNR로 측정한다.\n- 유선 연결: 컨트롤러는 CAPWAP 터널, 802.1X는 RADIUS 인증, 로밍 품질은 단말 드라이버가 좌우.\n\n> 기술사 포인트: CSMA/CA는 \"왜 CD가 불가능한가 → DCF 절차 → IFS 우선순위 → EDCA\" 순으로 쓰고, 숨은 노드는 그림(A–B–C)과 RTS/CTS NAV 설정으로, 처리량 저하는 오버헤드 계산 한 줄로 근거를 대면 차별화된다.",
 "sum": "802.11은 무선이 충돌을 감지할 수 없어 CSMA/CA(DIFS 대기·무작위 백오프·ACK)로 충돌을 회피하고, IFS 길이 차이와 EDCA의 AC별 AIFSN·CW로 우선순위를 만든다. 숨은 노드는 RTS/CTS·NAV로 완화하지만 노출 노드는 남고, 고정 오버헤드와 공유 매체 때문에 실효 처리량은 PHY 속도의 절반 수준이라 집성·OFDMA·채널 설계가 핵심 대책이다.",
 "essay": {
  "q": "무선 LAN(IEEE 802.11)의 매체 접근 제어에 대하여 가. CSMA/CA(DCF)의 동작 절차와 IFS의 역할 나. 숨은 노드·노출 노드 문제와 RTS/CTS 다. EDCA를 이용한 QoS 제공 방안과 실효 처리량 향상 방안",
  "intro": "무선은 반이중·감쇠·숨은 노드 때문에 충돌 감지가 불가능하므로 802.11은 충돌 회피(CSMA/CA)와 ACK 기반 확인을 기본으로 한다.",
  "body": [
   "DCF 절차(CCA·NAV, DIFS, 백오프 동결·재개, ACK, 이진 지수 백오프 CW 15→1023)와 SIFS<PIFS<DIFS<AIFS 우선순위",
   "숨은 노드(A–B–C) 충돌과 RTS/CTS·NAV, 노출 노드의 공간 재사용 손실과 BSS 컬러링",
   "EDCA 4개 AC(AIFSN·CWmin·CWmax·TXOP 표), WMM, 내부 가상 충돌",
   "처리량 저하 원인(오버헤드 계산: 54Mbps→약 30Mbps)과 A-MPDU·BlockAck·OFDMA·공중시간 공정성·채널 설계"
  ],
  "concl": "CSMA/CA는 단순하지만 단말 밀도가 높을수록 비효율이 커지므로, 경쟁 기반 접근에 AP 스케줄링(OFDMA·트리거 기반 접근)을 결합하는 방향이 Wi-Fi 6 이후의 핵심이라고 본다.",
  "kw": [
   "CSMA/CA",
   "DCF",
   "DIFS",
   "SIFS",
   "백오프",
   "NAV",
   "RTS/CTS",
   "숨은 노드",
   "EDCA"
  ]
 },
 "rel": [
  "ad-wifi7",
  "dc-mac",
  "ad-iot-lpwan"
 ]
},
{
 "id": "ad-wifi7",
 "s": "ad",
 "area": "무선·이동통신",
 "title": "Wi-Fi 6·6E·7과 다음 세대",
 "kw": [
  "OFDMA·RU",
  "MU-MIMO",
  "TWT",
  "BSS 컬러링",
  "6GHz(6E)",
  "320MHz·4096-QAM",
  "MLO",
  "프리앰블 펑처링"
 ],
 "cues": [
  [
   "Wi-Fi 6(802.11ax)의 핵심 기술과 각각이 해결하는 문제는?",
   "① OFDMA: 채널을 RU(26~996톤)로 쪼개 여러 단말에 동시에 할당 → 작은 패킷이 많은 고밀도 환경의 경쟁·오버헤드 감소 ② UL/DL MU-MIMO(최대 8사용자) ③ TWT: AP와 웨이크 시각을 약속해 IoT 전력 절감 ④ BSS 컬러링(6비트 색)과 OBSS PD: 이웃 BSS 신호면 감지 임계값을 높여 동시 송신 → 공간 재사용 ⑤ 1024-QAM, 심볼 4배(12.8μs)로 실외 지연 확산에 강건."
  ],
  [
   "Wi-Fi 6E가 의미 있는 이유와 국내 6GHz 정책은?",
   "6E는 Wi-Fi 6를 6GHz(5925~7125MHz, 최대 1200MHz)로 확장한 것이다. 이 대역에는 레거시(11a/n/ac) 단말이 없어 보호 오버헤드가 없고, 160MHz 채널을 7개 쓸 수 있으며 WPA3(또는 OWE)가 필수다. 국내는 2020년 10월 과기정통부가 1.2GHz 폭 전체를 비면허로 공급했다(실내 전 대역, 실외는 하위 일부 조건부)."
  ],
  [
   "Wi-Fi 7(802.11be)의 핵심 기술 다섯 가지는?",
   "① 320MHz 채널(6GHz, Wi-Fi 6의 두 배) ② 4096-QAM(4K-QAM, 심볼당 12비트로 1024-QAM 대비 20%↑) ③ MLO(다중 링크 동시·전환 송수신) ④ 멀티 RU(한 단말에 여러 RU) ⑤ 프리앰블 펑처링(간섭 있는 20MHz 부채널만 비우고 나머지 사용). 그 밖에 표준상 최대 16 공간 스트림, 512 압축 BlockAck, 긴급 통신 우선(EPCS)이 있다."
  ],
  [
   "MLO의 구조와 동작 모드는?",
   "MLD(Multi-Link Device)는 상위에 하나의 MAC SAP(MLD MAC 주소)를 두고 아래에 대역별 링크(2.4·5·6GHz)를 여러 개 갖는다. 모드: ① STR(동시 송수신, 링크 간 간섭 격리 필요) ② NSTR(동시 송신만 정렬) ③ eMLSR(평소 여러 링크에서 수신 대기, 전송은 한 링크로 전환) ④ EMLMR. 효과는 처리량 합산, 빈 링크 즉시 사용으로 지연·지터 감소, 한 링크가 막혀도 계속 전송하는 신뢰성이다."
  ],
  [
   "Wi-Fi 7 최대 속도 46Gbps는 어떻게 계산되는가?",
   "속도 = 공간 스트림 × 데이터 부반송파 × 심볼당 비트 × 부호율 ÷ 심볼 시간. 16 × 3920(320MHz) × 12(4096-QAM) × 5/6 ÷ 13.6μs(12.8+GI 0.8) ≈ 46.1Gbps. Wi-Fi 6는 8 × 1960 × 10 × 5/6 ÷ 13.6 ≈ 9.6Gbps. 실제 단말은 2SS가 많아 320MHz에서도 약 5.8Gbps이고, 실효 처리량은 그보다 낮다."
  ],
  [
   "802.11be 표준·인증 일정과 Wi-Fi 8(802.11bn)의 방향은?",
   "Wi-Fi Alliance가 2024년 1월 8일 Wi-Fi CERTIFIED 7을 시작했고, IEEE 802.11be-2024는 2024년 9월 26일 승인, 2025년 7월 22일 발행됐다. 802.11bn(UHR)은 속도보다 신뢰성이 목표로, EHT 대비 처리량·95백분위 지연·MPDU 손실을 각각 25% 이상 개선하는 것이 PAR 목표다. 2026년 11월 기준 D2.x 단계이며 SASB 승인은 2028년 5월로 계획돼 있다."
  ]
 ],
 "notes": "## 1. 세대별 비교\n| 항목 | Wi-Fi 4 (11n) | Wi-Fi 5 (11ac) | Wi-Fi 6/6E (11ax) | Wi-Fi 7 (11be) |\n|---|---|---|---|---|\n| 대역 | 2.4/5 | 5 | 2.4/5(/6) | 2.4/5/6 |\n| 최대 채널폭 | 40MHz | 160MHz | 160MHz | 320MHz |\n| 최고 변조 | 64-QAM | 256-QAM | 1024-QAM | 4096-QAM |\n| 최대 SS | 4 | 8(DL MU 4) | 8(UL/DL MU) | 16 |\n| 다중 접속 | — | DL MU-MIMO | OFDMA + MU-MIMO | 멀티 RU, MLO |\n| 최대 PHY 속도 | 0.6Gbps | 6.9Gbps | 9.6Gbps | 46Gbps |\n\n~~~python\n# 세대별 최대 PHY 속도 = 공간 스트림 × 데이터 부반송파 × 심볼당 비트 × 부호율 ÷ 심볼 시간\nGEN = [  # 이름, 표준, 최대 SS, 최대 채널폭, 데이터 부반송파, 비트/부반송파, 부호율, 심볼 시간(μs, GI 포함)\n    ('Wi-Fi 4', '802.11n', 4, 40, 108, 6, 5 / 6, 3.6),     # 64-QAM, 3.2+0.4(SGI)\n    ('Wi-Fi 5', '802.11ac', 8, 160, 468, 8, 5 / 6, 3.6),   # 256-QAM\n    ('Wi-Fi 6', '802.11ax', 8, 160, 1960, 10, 5 / 6, 13.6),  # 1024-QAM, 12.8+0.8\n    ('Wi-Fi 7', '802.11be', 16, 320, 3920, 12, 5 / 6, 13.6), # 4096-QAM\n]\nfor name, std, ss, bw, nsd, bits, r, tsym in GEN:\n    rate = ss * nsd * bits * r / tsym            # bit/μs = Mbps\n    per_ss = rate / ss\n    print(f'{name} {std:9s} {bw:3d}MHz {ss:2d}SS  최대 {rate / 1000:6.2f} Gbps  (1SS {per_ss:7.1f} Mbps)')\n# → Wi-Fi 4 802.11n    40MHz  4SS  최대   0.60 Gbps  (1SS   150.0 Mbps)\n# → Wi-Fi 5 802.11ac  160MHz  8SS  최대   6.93 Gbps  (1SS   866.7 Mbps)\n# → Wi-Fi 6 802.11ax  160MHz  8SS  최대   9.61 Gbps  (1SS  1201.0 Mbps)\n# → Wi-Fi 7 802.11be  320MHz 16SS  최대  46.12 Gbps  (1SS  2882.4 Mbps)\n\n# 실제 단말(2×2)로 환산: Wi-Fi 7 2SS 320MHz, Wi-Fi 6 2SS 160MHz\nw7_2ss = 2 * 3920 * 12 * 5 / 6 / 13.6\nw6_2ss = 2 * 1960 * 10 * 5 / 6 / 13.6\nprint(round(w7_2ss), round(w6_2ss), f'{w7_2ss / w6_2ss:.1f}배')   # → 5765 2402 2.4배\nprint(f'4096-QAM 이득 {12 / 10 - 1:.0%}')                          # → 4096-QAM 이득 20%\n~~~\n\n## 2. Wi-Fi 6: 속도보다 \"효율\"\n- **OFDMA**: 부반송파 간격을 312.5kHz→78.125kHz로 줄이고(심볼 3.2→12.8μs) 채널을 RU로 분할. AP가 트리거 프레임으로 상향 전송까지 스케줄해 경쟁 자체를 줄인다.\n- **BSS 컬러링**: PHY 헤더의 색(1~63)이 내 BSS와 다르면 OBSS PD 임계값을 −82dBm보다 높여 무시하고 송신 → 노출 노드 문제의 공간 재사용 해법.\n- **TWT**: 단말이 정해진 시각에만 깨어나 송수신(센서·웨어러블 배터리 절감).\n- 표준 승인은 2021년(802.11ax-2021), 인증은 2019년 9월 시작, 6E 인증은 2021년부터.\n\n## 3. Wi-Fi 7의 다섯 가지 축\n| 기술 | 원리 | 얻는 것 |\n|---|---|---|\n| 320MHz | 6GHz에서 160MHz 두 개를 묶음 | 최대 속도 2배 |\n| 4096-QAM | 심볼당 12비트(부호율 5/6) | 20%↑, 대신 높은 SNR 필요 |\n| MLO | 링크 여러 개를 하나의 MLD로 | 처리량 합산, 지연·신뢰성 |\n| 멀티 RU | 한 단말에 비연속 RU 여러 개 | 펑처링과 결합해 스펙트럼 효율 |\n| 프리앰블 펑처링 | 바쁜 20MHz만 제외 | 간섭·DFS 상황에서도 넓은 폭 유지 |\n\n~~~python\n# MLO 효과 시뮬레이션: 링크마다 독립적으로 바쁨(점유 확률 p). 단일 링크 vs STR MLO(빈 링크 아무거나 사용)\nimport random, statistics\nrandom.seed(42)\n\ndef wait_slots(links, p, trials=20000):\n    waits = []\n    for _ in range(trials):\n        w = 0\n        while all(random.random() < p[l] for l in range(links)):   # 모든 링크가 바쁘면 대기\n            w += 1\n        waits.append(w)\n    waits.sort()\n    return statistics.mean(waits), waits[int(0.99 * len(waits))]\n\np = [0.6, 0.6, 0.6]                     # 혼잡한 환경: 링크마다 60% 점유\nfor k in (1, 2, 3):\n    mean, p99 = wait_slots(k, p)\n    theory = (0.6 ** k) / (1 - 0.6 ** k)            # 기하분포 평균 q/(1−q), q=p^k\n    print(f'링크 {k}개: 평균 대기 {mean:.2f} 슬롯 (이론 {theory:.2f}), p99 {p99} 슬롯')\n    assert abs(mean - theory) < 0.05\n# → 링크 1개: 평균 대기 1.49 슬롯 (이론 1.50), p99 8 슬롯\n# → 링크 2개: 평균 대기 0.55 슬롯 (이론 0.56), p99 4 슬롯\n# → 링크 3개: 평균 대기 0.28 슬롯 (이론 0.28), p99 2 슬롯\n~~~\n\n~~~python\n# OFDMA 자원 단위(RU) 분할과 프리앰블 펑처링, 변조 차수별 최소 SNR(섀넌 한계)\nimport math\nRU = {  # 채널폭(MHz): {RU 톤 수: 최대 개수}  (802.11ax/be, 80MHz 이하)\n    20: {26: 9, 52: 4, 106: 2, 242: 1},\n    40: {26: 18, 52: 8, 106: 4, 242: 2, 484: 1},\n    80: {26: 37, 52: 16, 106: 8, 242: 4, 484: 2, 996: 1},\n}\nfor bw, t in RU.items():\n    print(f'{bw}MHz 최대 동시 사용자(26톤 RU) {t[26]}명, 분할:', t)\n# → 20MHz 최대 동시 사용자(26톤 RU) 9명, 분할: {26: 9, 52: 4, 106: 2, 242: 1}\n# → 40MHz 최대 동시 사용자(26톤 RU) 18명, 분할: {26: 18, 52: 8, 106: 4, 242: 2, 484: 1}\n# → 80MHz 최대 동시 사용자(26톤 RU) 37명, 분할: {26: 37, 52: 16, 106: 8, 242: 4, 484: 2, 996: 1}\n\n# 프리앰블 펑처링: 320MHz 중 레이더(DFS)·간섭 있는 20MHz 하나를 비우고 나머지 사용\nsub = 320 // 20\nbusy = {5}                                      # 6번째 20MHz 부채널이 점유됨\nusable = [i for i in range(sub) if i not in busy]\ndef best_aligned(busy, sub):                    # 펑처링 미지원: 정렬된 연속 블록(20·40·80·160MHz)만 가능\n    for w in (16, 8, 4, 2, 1):\n        for s in range(0, sub, w):\n            if not busy & set(range(s, s + w)):\n                return w * 20\nprint('펑처링', len(usable) * 20, 'MHz / 미지원', best_aligned(busy, sub), 'MHz')   # → 펑처링 300 MHz / 미지원 160 MHz\n\n# 섀넌: 부호율 5/6일 때 스펙트럼 효율 η = 비트 × 5/6 → 필요한 SNR ≥ 2^η − 1\nfor name, bits in [('256-QAM', 8), ('1024-QAM', 10), ('4096-QAM', 12)]:\n    eta = bits * 5 / 6\n    print(f'{name}: η={eta:.2f} b/s/Hz → 이론 최소 SNR {10 * math.log10(2 ** eta - 1):.1f} dB')\n# → 256-QAM: η=6.67 b/s/Hz → 이론 최소 SNR 20.0 dB\n# → 1024-QAM: η=8.33 b/s/Hz → 이론 최소 SNR 25.1 dB\n# → 4096-QAM: η=10.00 b/s/Hz → 이론 최소 SNR 30.1 dB\n~~~\n\n- 4096-QAM은 이론 최소 SNR만 30dB이고 실제 구현 마진(EVM)을 더하면 훨씬 높아 **AP 근거리**에서만 쓰인다. 거리가 멀어지면 MCS가 내려가므로 \"최대 속도\"는 마케팅 수치다.\n- 320MHz 채널 수는 국가의 6GHz 개방 폭에 좌우된다: 1200MHz 개방(미국·한국)은 비중첩 3개, 500MHz만 연 유럽은 1개.\n\n## 4. 표준·인증 일정(확인한 것)\n| 시점 | 내용 |\n|---|---|\n| 2024.1.8 | Wi-Fi Alliance, Wi-Fi CERTIFIED 7 시작(320MHz, 4K-QAM, MLO, 멀티 RU, 512 압축 BA, EPCS) |\n| 2024.9.26 | IEEE SASB, 802.11be-2024 승인 |\n| 2025.7.22 | 802.11be-2024 발행 |\n| 2026.11 | TGbn(802.11bn, UHR) D2.x 의견 처리 중, D3.0 WG 투표 2027.1 예정 |\n| 2028.5(계획) | 802.11bn RevCom·SASB 승인 |\n\n- **Wi-Fi 8(802.11bn, UHR)**: 1~7.25GHz, PAR 목표는 EHT 대비 처리량·95백분위 지연·MPDU 손실(특히 BSS 간 이동 중) 각각 25% 이상 개선. 후보 기술로 다중 AP 협력(협력 빔포밍 Co-BF·협력 공간 재사용 Co-SR), 장거리 모드(ELR), 분산 RU(DRU), 비주 채널 접근(NPCA), 끊김 없는 이동 도메인(SMD)이 드래프트에 있다(드래프트 단계라 바뀔 수 있음). Wi-Fi Alliance 인증은 2027년 말 시작 전망이 업계 자료에 있다(확인 필요).\n- **국내 6GHz**: 2020년 10월 5925~7125MHz 1.2GHz 폭을 비면허로 공급(실내 전 대역). 2026년 2월 고시 개정으로 하위 5925~6425MHz 실내 출력 한도를 1W EIRP로 상향했다는 보도가 있다(확인 필요).\n\n## 5. 실무 연결·최신 동향\n- 설계 관점: 6GHz는 5GHz보다 감쇠가 커서 AP를 더 촘촘히(작은 셀) 놓아야 하고, 320MHz는 채널 수가 적어 고밀도 사무실에서는 오히려 80~160MHz가 총 용량이 크다.\n- AP 업링크: Wi-Fi 7 AP는 2.5/5/10GBASE-T 업링크와 PoE 전력 예산(→ PoE 주제)이 함께 커진다. 스위치 교체 계획과 묶어 검토.\n- MLO는 단말·AP 양쪽 지원과 WPA3가 필요하며, 실제 이득은 처리량보다 **지연 꼬리(p99)** 감소에서 크다 — 화상회의·클라우드 게임·XR.\n\n> 기술사 포인트: 세대 비교표(대역·폭·변조·SS·속도)를 먼저 깔고, Wi-Fi 6는 \"효율(OFDMA·컬러링·TWT)\", Wi-Fi 7은 \"폭·밀도·다중 링크\", Wi-Fi 8은 \"신뢰성(UHR)\"으로 진화 축을 한 문장으로 요약한 뒤 최대 속도 계산식으로 수치 근거를 대면 좋다.",
 "sum": "Wi-Fi 6는 OFDMA·MU-MIMO·BSS 컬러링·TWT로 고밀도 효율을, 6E는 레거시 없는 6GHz를 더했고, Wi-Fi 7은 320MHz·4096-QAM·MLO·멀티 RU·프리앰블 펑처링으로 폭과 다중 링크를 늘려 이론 최대 46Gbps에 이른다. 802.11be-2024는 2024년 9월 승인됐고, 다음 세대 802.11bn(Wi-Fi 8)은 속도보다 지연·손실을 줄이는 신뢰성을 목표로 한다.",
 "essay": {
  "q": "Wi-Fi 7(IEEE 802.11be)에 대하여 가. Wi-Fi 6/6E 대비 핵심 기술(320MHz, 4096-QAM, MLO, 멀티 RU, 프리앰블 펑처링) 나. 최대 전송 속도 산출 근거 다. 도입 시 고려사항과 Wi-Fi 8(802.11bn) 동향",
  "intro": "Wi-Fi 7은 6GHz 대역을 전제로 채널폭·변조 차수·다중 링크를 확장해 처리량과 지연을 동시에 개선하는 EHT(Extremely High Throughput) 표준이다.",
  "body": [
   "세대 비교표(11n/ac/ax/be: 대역·폭·변조·SS·최대 속도)와 Wi-Fi 6의 OFDMA·BSS 컬러링·TWT",
   "Wi-Fi 7 다섯 기술의 원리·효과(MLO 모드 STR·NSTR·eMLSR, 펑처링으로 300MHz 사용)",
   "속도 계산: 16SS×3920×12×5/6÷13.6μs≈46Gbps, 4096-QAM 최소 SNR 30dB와 거리 한계",
   "도입 고려: 6GHz 셀 설계·채널 수, 멀티기가 업링크·PoE, WPA3, 단말 지원 / 802.11be-2024 일정과 802.11bn UHR 목표"
  ],
  "concl": "Wi-Fi 7의 실질 가치는 최고 속도보다 MLO에 의한 지연 꼬리 감소에 있고, Wi-Fi 8이 신뢰성을 목표로 하는 것도 같은 흐름이므로 도입은 응용의 지연 요구와 6GHz 셀 설계를 기준으로 판단해야 한다고 본다.",
  "kw": [
   "802.11be",
   "320MHz",
   "4096-QAM",
   "MLO",
   "멀티 RU",
   "프리앰블 펑처링",
   "6GHz",
   "OFDMA",
   "802.11bn"
  ]
 },
 "rel": [
  "ad-wlan-80211",
  "dc-modulation-multiplexing",
  "dc-poe"
 ]
},
{
 "id": "ad-iot-lpwan",
 "s": "ad",
 "area": "무선·이동통신",
 "title": "IoT 네트워크: LPWAN·근거리 무선·IoT 프로토콜",
 "kw": [
  "LPWAN",
  "LoRaWAN·확산 인자",
  "NB-IoT·LTE-M",
  "PSM·eDRX",
  "BLE·Zigbee·Thread",
  "Matter",
  "6LoWPAN",
  "MQTT·CoAP"
 ],
 "cues": [
  [
   "IoT 네트워크의 요건과 LPWAN의 정의는?",
   "요건: ① 저전력(전지 하나로 수 년~10년) ② 광역 커버리지(수~수십 km, 지하·실내 침투) ③ 대량 연결(셀당 수만 대) ④ 저가 모듈 ⑤ 저속·간헐 소량 전송 허용. LPWAN(Low Power Wide Area Network)은 속도를 희생해 이 요건을 맞춘 광역 무선망으로, 비면허 대역(LoRaWAN·Sigfox)과 면허 대역 셀룰러(NB-IoT·LTE-M)로 나뉜다."
  ],
  [
   "LoRa와 LoRaWAN의 차이, 확산 인자(SF)의 트레이드오프는?",
   "LoRa는 처프 확산 스펙트럼(CSS) 물리 계층 변조이고, LoRaWAN은 그 위의 MAC·네트워크 구조(단말–게이트웨이–네트워크 서버, 스타-오브-스타)다. SF를 7→12로 올리면 심볼 시간이 SF당 2배가 되어 감도·도달 거리는 늘지만 전송 시간이 약 25배 늘어 속도·배터리·듀티 사이클 한도가 나빠진다. ADR(적응형 데이터 속도)이 링크 여유에 맞춰 SF와 출력을 조정한다. 단말 등급은 Class A(상향 후 수신창 2개, 최저 전력)·B(비컨 동기 수신창)·C(상시 수신)."
  ],
  [
   "NB-IoT와 LTE-M을 비교하면?",
   "NB-IoT: 180kHz 협대역, 수십 kbps, 이동성 제한, 최대 결합 손실(MCL) 164dB로 지하·계량기에 유리, LTE 대역 내·보호 대역·단독 배치. LTE-M(eMTC): 1.4MHz, 약 1Mbps, 핸드오버·VoLTE 지원으로 웨어러블·물류 추적에 적합. 둘 다 3GPP Release 13에서 표준화됐고 PSM(장시간 슬립, 망 등록 유지)과 eDRX(페이징 주기 확장)로 전력을 줄이며, 5G의 대규모 IoT(mMTC)로도 이어진다."
  ],
  [
   "BLE·Zigbee·Thread·UWB를 비교하고 Matter의 역할을 설명하면?",
   "BLE: 2.4GHz, 1/2Mbps·Coded PHY(장거리), 스마트폰 직결. Zigbee: IEEE 802.15.4(2.4GHz, 250kbps) 메시, 자체 응용 계층. Thread: 802.15.4 위에 6LoWPAN·IPv6 메시, 보더 라우터로 IP망과 직결. UWB(802.15.4z): 수 GHz 폭 펄스로 cm급 거리 측정(디지털 키). Matter는 IP 기반 응용 계층 표준(CSA)으로 Wi-Fi·Thread·이더넷 위에서 동작하고 BLE는 커미셔닝에 써서 제조사 간 상호운용을 해결한다."
  ],
  [
   "6LoWPAN이 필요한 이유와 핵심 기법은?",
   "IPv6는 최소 MTU 1280바이트, 헤더 40바이트를 요구하지만 802.15.4 프레임은 최대 127바이트라 그대로 실을 수 없다. 6LoWPAN 적응 계층은 ① 헤더 압축(IPHC, RFC 6282: 링크 계층 주소에서 유추 가능한 필드 생략, 40B→수 바이트) ② 단편화·재조립 ③ 메시 전달을 제공하고, RFC 6775 이웃 탐색 최적화와 RPL(RFC 6550) 라우팅이 함께 쓰인다."
  ],
  [
   "MQTT와 CoAP를 비교하고 MQTT QoS 0·1·2를 설명하면?",
   "MQTT: TCP 위 발행-구독, 브로커 중심, 고정 헤더 2바이트, 토픽 기반, 상시 연결(Keep Alive·LWT·Retained). CoAP(RFC 7252): UDP 위 REST(GET/PUT/POST/DELETE), 요청-응답, 4바이트 헤더, CON/NON 메시지로 신뢰성 선택, Observe로 구독 흉내. QoS 0은 최대 한 번(유실 가능), QoS 1은 최소 한 번(PUBACK, 중복 가능), QoS 2는 정확히 한 번(PUBREC·PUBREL·PUBCOMP 4단계 핸드셰이크, 오버헤드 최대)."
  ]
 ],
 "notes": "## 1. IoT 네트워크 지형\n| 범위 | 기술 | 대역·속도 | 토폴로지 | 대표 용도 |\n|---|---|---|---|---|\n| 개인(~10m) | BLE | 2.4GHz, 1~2Mbps | 스타·메시 | 웨어러블, 비컨 |\n| 근거리(~100m) | Zigbee / Thread | 802.15.4, 250kbps | 메시 | 스마트홈, 조명 |\n| 정밀 측위 | UWB | 6~9GHz대, 펄스 | 점대점 | 디지털 키, 실내 측위 |\n| 광역 비면허 | LoRaWAN / Sigfox | sub-GHz, 0.1~50kbps | 스타-오브-스타 | 계량, 농업, 자산 추적 |\n| 광역 면허 | NB-IoT / LTE-M | LTE 대역, ~수십k / ~1Mbps | 셀룰러 | 스마트 미터, 물류, 웨어러블 |\n\n- 공통 트레이드오프: **속도 × 거리 × 전력** 중 둘을 고르면 하나를 포기. LPWAN은 속도를, Wi-Fi는 전력을 포기한다.\n\n## 2. LPWAN 비교\n| 항목 | LoRaWAN | Sigfox | NB-IoT | LTE-M |\n|---|---|---|---|---|\n| 스펙트럼 | 비면허 sub-GHz | 비면허, 초협대역(UNB) | 면허 180kHz | 면허 1.4MHz |\n| 변조 | CSS(처프) | DBPSK 100bps | OFDMA/SC-FDMA | OFDMA/SC-FDMA |\n| 망 구축 | 사설·공용 모두 | 사업자 망 | 이통사 | 이통사 |\n| 이동성 | 제한 | 제한 | 제한(셀 재선택) | 핸드오버 |\n| 하향 | Class별 수신창 | 매우 제한 | 가능 | 가능, VoLTE |\n\n- Sigfox는 2022년 법정관리 후 UnaBiz에 인수됐다. 생태계·사업 지속성은 기술 선택 기준의 하나다.\n- 비면허 sub-GHz는 규제상 송신 시간 제한이 있다. 유럽 868MHz는 듀티 사이클 1%(시간당 36초). 국내 KR920 채널 계획은 듀티 사이클 대신 LBT를 적용한다(확인 필요).\n\n~~~python\n# LoRa 전송 시간(Time on Air, Semtech AN1200.13 식)과 EU868 듀티 사이클 1%에서의 시간당 최대 전송 수\nimport math\n\ndef toa_ms(pl, sf, bw=125_000, cr=1, preamble=8, crc=1, ih=0):\n    de = 1 if (sf >= 11 and bw == 125_000) else 0          # 저속 최적화(심볼 > 16 ms)\n    tsym = (2 ** sf) / bw * 1000                            # ms\n    n = 8 + max(math.ceil((8 * pl - 4 * sf + 28 + 16 * crc - 20 * ih) / (4 * (sf - 2 * de))) * (cr + 4), 0)\n    return (preamble + 4.25) * tsym + n * tsym\n\nPL = 20                                                     # 센서 페이로드 20바이트(+LoRaWAN 헤더 13B 가정)\nfor sf in range(7, 13):\n    t = toa_ms(PL + 13, sf)\n    per_hour = int(3600_000 * 0.01 // t)                    # 1% → 시간당 송신 가능 36초\n    assert per_hour * t <= 36_000\n    print(f'SF{sf:2d}: ToA {t:7.1f} ms, 1% 듀티면 시간당 최대 {per_hour:4d}회')\n# → SF 7: ToA    71.9 ms, 1% 듀티면 시간당 최대  500회\n# → SF 8: ToA   133.6 ms, 1% 듀티면 시간당 최대  269회\n# → SF 9: ToA   246.8 ms, 1% 듀티면 시간당 최대  145회\n# → SF10: ToA   452.6 ms, 1% 듀티면 시간당 최대   79회\n# → SF11: ToA   987.1 ms, 1% 듀티면 시간당 최대   36회\n# → SF12: ToA  1810.4 ms, 1% 듀티면 시간당 최대   19회\nprint(f'SF12/SF7 = {toa_ms(33, 12) / toa_ms(33, 7):.1f}배')   # → SF12/SF7 = 25.2배\n~~~\n\n## 3. 저전력의 원리: 잠자는 시간을 늘린다\n- 평균 전류 = Σ(상태별 전류 × 시간 비율). 송신 수십~수백 mA라도 1초 미만이면, 수 μA 슬립이 전체를 지배한다.\n- LoRaWAN Class A는 상향 송신 뒤 수신창 2개만 열고 잔다. NB-IoT/LTE-M은 **PSM**(망 등록은 유지한 채 무선부 꺼짐, TAU 타이머까지)과 **eDRX**(페이징 확인 주기를 수 초~수십 분으로)로 같은 효과를 낸다.\n\n~~~python\n# 배터리 수명 = 용량 ÷ 평균 전류. 평균 전류 = Σ(상태별 전류 × 시간 비율)\ndef life_years(cap_mah, states, period_s):\n    # states: [(이름, 전류 mA, 주기당 지속 시간 s)], 나머지 시간은 슬립\n    active = sum(t for _, _, t in states)\n    sleep_ma = 0.002                                       # 슬립 2 μA\n    charge = sum(i * t for _, i, t in states) + sleep_ma * (period_s - active)   # mA·s\n    leak_ma = cap_mah * 0.02 / 8760                        # 자가방전 연 2% 가정 ≈ 5.5 μA\n    avg_ma = charge / period_s + leak_ma\n    return cap_mah / avg_ma / 24 / 365, avg_ma * 1000      # 년, 평균 μA\n\n# LoRa SF7 / SF12 (송신 40 mA, 수신창 2회 12 mA) vs NB-IoT(PSM, 송신 220 mA·접속 절차 포함 가정)\ncases = {\n    'LoRa SF7, 15분 주기': ([('tx', 40, 0.072), ('rx', 12, 0.2)], 900),\n    'LoRa SF12, 15분 주기': ([('tx', 40, 1.81), ('rx', 12, 0.6)], 900),\n    'NB-IoT, 15분 주기': ([('tx', 220, 0.5), ('rx/연결', 50, 5.0)], 900),\n    'NB-IoT, 하루 1회': ([('tx', 220, 0.5), ('rx/연결', 50, 5.0)], 86400),\n}\nfor name, (st, per) in cases.items():\n    y, ua = life_years(2400, st, per)                      # AA 리튬 2,400 mAh\n    print(f'{name:16s} 평균 {ua:7.1f} μA → {y:5.1f}년')\n# → LoRa SF7, 15분 주기 평균    13.3 μA →  20.5년\n# → LoRa SF12, 15분 주기 평균    95.9 μA →   2.9년\n# → NB-IoT, 15분 주기   평균   407.5 μA →   0.7년\n# → NB-IoT, 하루 1회    평균    11.6 μA →  23.5년\n~~~\n\n- 15분 주기 NB-IoT가 짧은 이유는 매번 RRC 연결·해제에 수 초가 들기 때문(가정값). 보고 주기와 연결 절차 시간이 배터리 수명의 1차 변수다. 20년이 넘는 계산값은 전지 자체 수명이 상한이다. 실제 설계는 모듈 데이터시트 전류로 다시 계산한다.\n\n## 4. 근거리: 802.15.4 계열, BLE, Matter\n- **6LoWPAN**: 127B 프레임에 IPv6를 싣는 적응 계층(헤더 압축·단편화). Thread는 6LoWPAN + IPv6 메시 + 보더 라우터 구조라 클라우드까지 IP로 끝까지 간다.\n- **BLE**: 광고(37·38·39 채널)–연결 이벤트 구조, Coded PHY(125/500kbps)로 장거리. Bluetooth Core 6.0(2024.9)은 채널 사운딩(위상·왕복 시간 기반 정밀 거리 측정)을 추가했다.\n- **Matter**: CSA가 2022년 1.0을 내놓은 IP 기반 스마트홈 응용 표준. Wi-Fi·Thread·이더넷을 전송으로 쓰고, 1.5(2025.11)에서 카메라·도어벨, 1.5.1(2026.3)에서 다중 스트림 등을 더했다.\n\n## 5. IoT 응용 프로토콜: MQTT vs CoAP\n| 항목 | MQTT | CoAP |\n|---|---|---|\n| 전송 | TCP(+TLS), MQTT-SN은 UDP | UDP(+DTLS) |\n| 모델 | 발행-구독(브로커) | 요청-응답(REST), Observe |\n| 헤더 | 고정 2B~ | 고정 4B + 옵션 |\n| 신뢰성 | QoS 0/1/2 | CON(ACK·재전송)/NON |\n| 표준 | OASIS MQTT 3.1.1·5.0 | IETF RFC 7252 |\n| 적합 | 텔레메트리 수집, 클라우드 연동 | 제약 노드 직접 제어, 6LoWPAN |\n\n~~~python\n# MQTT QoS 0·1·2를 손실 링크(패킷 손실 30%)에서 1,000건 전달해 보기: 유실·중복·제어 패킷 수\nimport random\nrandom.seed(3)\nLOSS = 0.3\ndef send(): return random.random() >= LOSS              # True면 도착\n\ndef qos0():\n    return (1 if send() else 0), 1                      # (수신 앱이 받은 횟수, 보낸 패킷 수)\n\ndef qos1():                                             # PUBLISH → PUBACK, ACK 못 받으면 DUP 재전송\n    got = pkts = 0\n    while True:\n        pkts += 1\n        if send():\n            got += 1                                    # 수신 측은 받는 즉시 앱에 전달(중복 가능)\n            pkts += 1\n            if send(): return got, pkts                 # PUBACK 도착\n        # 타임아웃 → 재전송\n\ndef qos2():                                             # PUBLISH → PUBREC → PUBREL → PUBCOMP\n    got = pkts = 0\n    stored = False                                      # 수신 측이 패킷 ID를 기억(중복 제거)\n    while True:                                         # 1단계: PUBLISH/PUBREC\n        pkts += 1\n        if send():\n            if not stored: stored = True; got += 1      # 처음 받을 때만 앱 전달\n            pkts += 1\n            if send(): break\n    while True:                                         # 2단계: PUBREL/PUBCOMP\n        pkts += 1\n        if send():\n            pkts += 1\n            if send(): return got, pkts\n\nfor name, f in [('QoS 0', qos0), ('QoS 1', qos1), ('QoS 2', qos2)]:\n    res = [f() for _ in range(1000)]\n    lost = sum(g == 0 for g, _ in res); dup = sum(g > 1 for g, _ in res)\n    print(f'{name}: 유실 {lost:3d}, 중복 {dup:3d}, 메시지당 패킷 {sum(p for _, p in res) / 1000:.2f}')\n# → QoS 0: 유실 306, 중복   0, 메시지당 패킷 1.00\n# → QoS 1: 유실   0, 중복 274, 메시지당 패킷 3.42\n# → QoS 2: 유실   0, 중복   0, 메시지당 패킷 6.86\n~~~\n\n- MQTT는 TCP 위라 패킷 손실은 TCP가 복구한다. QoS가 의미를 갖는 건 **연결이 끊겼다 다시 붙을 때**의 재전송(세션 유지)이다. 위 시뮬레이션은 그 상황을 손실률로 추상화한 것으로, QoS 1의 중복은 수신 앱이 멱등 처리해야 한다.\n\n## 6. 실무 연결·최신 동향\n- 클라우드 IoT 백엔드(관리형 MQTT 브로커, 쿠버네티스 위 EMQX·Mosquitto 등)는 연결 수만~수백만, Keep Alive 타이머, 토픽 설계(와일드카드 남용 금지), 세션 저장소가 용량 계획의 핵심이다.\n- 면허 대역은 LTE-M·NB-IoT가 5G mMTC로 이어지고, 중간 속도 단말은 5G RedCap(Release 17)이 맡는 흐름이다(→ 5G 주제). 보안(기기 인증서, 펌웨어 서명, 키 저장)은 정보보안 사이트에서 다룬다.\n\n> 기술사 포인트: \"요건(저전력·광역·대량 연결) → 기술 비교표(LoRaWAN·Sigfox·NB-IoT·LTE-M) → 저전력 원리(PSM·eDRX·Class A, 배터리 계산) → 상위 프로토콜(6LoWPAN, MQTT·CoAP)\" 흐름으로 계층을 따라 내려가며 쓰고, 선택 기준(면허/비면허, 이동성, 하향 필요성, 사업 지속성)을 견해로 제시하라.",
 "sum": "IoT 네트워크는 저전력·광역·대량 연결을 위해 속도를 희생하며, 광역은 비면허 LoRaWAN·Sigfox와 면허 NB-IoT·LTE-M(PSM·eDRX), 근거리는 BLE·802.15.4 계열(Zigbee·Thread)과 IP 기반 응용 표준 Matter로 나뉜다. 6LoWPAN이 127바이트 프레임에 IPv6를 싣고, 응용 계층은 발행-구독 MQTT(QoS 0·1·2)와 UDP REST인 CoAP를 용도에 맞게 고른다.",
 "essay": {
  "q": "IoT 네트워크에 대하여 가. LPWAN의 요건과 LoRaWAN·NB-IoT·LTE-M 비교 나. 저전력 구현 기법(PSM·eDRX·Class A·듀티 사이클)과 배터리 수명 산정 다. IoT 응용 프로토콜 MQTT와 CoAP 비교 및 MQTT QoS 수준",
  "intro": "IoT는 대량의 저가 단말이 소량 데이터를 간헐 전송하므로, 망은 속도 대신 전력·커버리지·연결 밀도를 최적화해야 한다.",
  "body": [
   "LPWAN 요건과 비교표(스펙트럼·변조·속도·이동성·하향·망 구축), LoRa SF 트레이드오프와 ADR",
   "저전력 원리: 평균 전류 식, PSM·eDRX·Class A 수신창, EU868 1% 듀티 사이클과 전송 시간 계산",
   "근거리·IP 통합: BLE·Zigbee·Thread·Matter, 6LoWPAN 헤더 압축·단편화",
   "MQTT(TCP·브로커·QoS 0/1/2) vs CoAP(UDP·REST·CON/NON·Observe)와 선택 기준"
  ],
  "concl": "IoT 망 선택은 최고 성능이 아니라 보고 주기·이동성·하향 제어 필요성·사업 지속성으로 결정되며, IP 기반(Thread·Matter·CoAP)으로의 수렴이 운영·보안 일원화에 유리하다고 본다.",
  "kw": [
   "LPWAN",
   "LoRaWAN",
   "NB-IoT",
   "LTE-M",
   "PSM",
   "eDRX",
   "6LoWPAN",
   "MQTT",
   "CoAP"
  ]
 },
 "rel": [
  "ad-mobile-5g",
  "ip-ipv6",
  "ad-wlan-80211"
 ]
}
);
