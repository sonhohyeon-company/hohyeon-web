#!/usr/bin/env bash
# 올인원 커뮤니티 앱의 신고·제보 보기 (서버의 배포 폴더에서): ./reports.sh [최근 몇 건, 기본 50]
# 한 줄에 시각 | 손님 IP | 내용 | 글 주소. 원본은 컨테이너의 /var/log/reports/allinone.log (볼륨 hohyeon-dev_reports)
set -Eeuo pipefail

docker exec hohyeon-dev tail -n "${1:-50}" /var/log/reports/allinone.log | python3 -c '
import json, sys, urllib.parse
for line in sys.stdin:
    try:
        r = json.loads(line)
    except ValueError:
        continue
    # 누구나 보낼 수 있는 글이라 제어 문자(터미널 이스케이프 등)는 \x1b 꼴로 바꿔서 출력
    clean = lambda s: "".join(c if c.isprintable() else repr(c)[1:-1] for c in s)
    text = lambda s: clean(urllib.parse.unquote_plus(str(s)))
    print(clean(str(r.get("time", ""))), clean(str(r.get("ip") or "-")), text(r.get("msg", "")), text(r.get("url", "")), sep="  |  ")
'
