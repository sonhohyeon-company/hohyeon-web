#!/usr/bin/env bash
# 올인원 커뮤니티 앱의 신고·제보 보기 (서버의 배포 폴더에서). 시각은 한국 시간(KST)
#   ./reports.sh               최근 50건
#   ./reports.sh 200           최근 200건
#   ./reports.sh 2026-11-03    그날 하루치 (한국 시간 0시~24시)
#   ./reports.sh today         오늘 (yesterday: 어제)
#   ./reports.sh all           전부
# 한 줄에 시각 | 손님 IP | 내용 | 글 주소. 원본은 컨테이너의 /var/log/reports/allinone.log (볼륨 hohyeon-dev_reports, 시각은 UTC로 저장)
set -Eeuo pipefail

arg="${1:-50}"
day=""
case "$arg" in
  today) day="$(TZ=Asia/Seoul date +%F)" ;;
  yesterday) day="$(TZ=Asia/Seoul date -d yesterday +%F)" ;;
  [0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]) day="$arg" ;;
  all) ;;
  *[!0-9]*)
    echo "사용법: ./reports.sh [건수 | YYYY-MM-DD | today | yesterday | all]" >&2
    exit 2
    ;;
esac

# 건수만 주면 끝에서 그만큼, 날짜·all이면 전부 읽어서 거름
if [[ "$arg" =~ ^[0-9]+$ ]]; then read_log=(tail -n "$arg"); else read_log=(cat); fi

docker exec hohyeon-dev "${read_log[@]}" /var/log/reports/allinone.log | DAY="$day" python3 -c '
import json, os, re, sys, urllib.parse
from datetime import datetime, timedelta, timezone

KST = timezone(timedelta(hours=9))
day = os.environ.get("DAY", "")
# 누구나 보낼 수 있는 글이라 제어 문자(터미널 이스케이프 등)는 \x1b 꼴로 바꿔서 출력
clean = lambda s: "".join(c if c.isprintable() else repr(c)[1:-1] for c in s)
text = lambda s: clean(urllib.parse.unquote_plus(str(s)))
parse_time = lambda s: datetime.strptime(re.sub(r"([+-]\d\d):?(\d\d)$", r"\1\2", s.replace("Z", "+0000")), "%Y-%m-%dT%H:%M:%S%z")
count = 0
for line in sys.stdin:
    try:
        r = json.loads(line)
        at = parse_time(r["time"]).astimezone(KST)
    except (ValueError, KeyError, TypeError):
        continue
    if day and at.date().isoformat() != day:
        continue
    count += 1
    print(at.strftime("%Y-%m-%d %H:%M:%S"), clean(str(r.get("ip") or "-")), text(r.get("msg", "")), text(r.get("url", "")), sep="  |  ")
sys.stdout.flush()
print(f"-- {count}건" + (f" ({day}, 한국 시간)" if day else ""), file=sys.stderr)
'
