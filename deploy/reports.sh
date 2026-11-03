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
    text = lambda s: urllib.parse.unquote_plus(s)
    print(r["time"], r["ip"] or "-", text(r["msg"]), text(r["url"]), sep="  |  ")
'
