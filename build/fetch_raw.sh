#!/bin/sh
set -e
cd "$(dirname "$0")"
mkdir -p gh gsod
for id in EGM00062318 EG000062414 EGM00062387 SA000041024 MOM00060155 JOM00040265 \
          TUM00017300 SFM00068816 TSM00060715 AG000060390 KU000405820 AEM00041217 \
          LYE00147744; do
  [ -s "gh/$id.csv" ] || curl -s -o "gh/$id.csv" "https://noaa-ghcn-pds.s3.amazonaws.com/csv/by_station/$id.csv"
done
[ -s st.txt ] || curl -s -o st.txt "https://noaa-ghcn-pds.s3.amazonaws.com/ghcnd-stations.txt"
seq 1929 2025 | xargs -P 8 -I{} sh -c '[ -s gsod/{}.csv ] || curl -s -o gsod/{}.csv https://noaa-gsod-pds.s3.amazonaws.com/{}/62366099999.csv'
[ -s co2.csv ] || curl -s -o co2.csv "https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_mm_mlo.csv"
[ -s gtemp.csv ] || curl -s -o gtemp.csv "https://www.ncei.noaa.gov/access/monitoring/climate-at-a-glance/global/time-series/globe/land_ocean/12/12/1880-2025/data.csv"
[ -s nodd.html ] || curl -s -o nodd.html "https://www.noaa.gov/nodd/datasets"
echo "raw files ready"
