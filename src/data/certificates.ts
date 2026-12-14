/** 完賽證書：檔案放在 public/certificates/<賽事 id>/，原檔供下載，-preview.jpg 供頁面顯示 */
export type Certificate = {
  /** 檔名（不含副檔名），同一場賽事內不重複 */
  id: string;
  /** 證書或照片上查得到號碼布才填 */
  bib?: string;
  name: string;
  /** 證書上的個人（晶片）成績 */
  netTime: string;
  /** 大會（鳴槍）成績，只有成績、還沒有證書圖時顯示 */
  gunTime?: string;
  /** 還沒拿到證書圖檔時為 undefined，頁面只顯示成績 */
  image?: { previewUrl: string; fileUrl: string; downloadName: string };
};

/** ext 留空表示證書還沒出，先放成績 */
type RawCertificate = { id?: string; bib?: string; name: string; netTime: string; gunTime?: string; ext?: "png" | "jpg" };

const raw: Record<string, { label: string; items: RawCertificate[] }> = {
  "banqiao-marathon-2026-half": {
    label: "板橋馬拉松",
    items: [
      { bib: "30804", name: "許仁杰", netTime: "2:54:29", ext: "png" },
      { bib: "40322", name: "陳惠欣", netTime: "2:34:49", ext: "png" }
    ]
  },
  "yongqing-2026-taipei-10_5k": {
    label: "永慶盃路跑",
    items: [
      { bib: "10577", name: "許仁杰", netTime: "1:18:43", ext: "jpg" },
      { id: "chen", name: "陳惠欣", netTime: "1:18:06", ext: "jpg" }
    ]
  },
  "taoyuan-bald-cypress-2026-11k": {
    label: "桃園落羽松",
    items: [
      { bib: "50115", name: "許仁杰", netTime: "1:15:43", ext: "jpg" },
      { bib: "60007", name: "陳惠欣", netTime: "1:09:28", ext: "jpg" }
    ]
  },
  "tigerrun-2026-10k": {
    label: "TigerRun 虎航路跑",
    items: [
      { bib: "11392", name: "許仁杰", netTime: "1:15:09", ext: "jpg" },
      { bib: "21123", name: "陳惠欣", netTime: "1:15:08", ext: "jpg" }
    ]
  },
  "sportaiwan-thanksgiving-2026-10k": {
    label: "SporTaiwan 感恩馬",
    items: [
      { bib: "10184", name: "許仁杰", netTime: "1:48:45.16", gunTime: "1:49:03.41", ext: "png" },
      { bib: "10182", name: "陳惠欣", netTime: "1:48:42.79", gunTime: "1:49:00.59", ext: "png" }
    ]
  },
  "garmin-run-2026-taipei-5k": {
    label: "Garmin Run",
    items: [
      { bib: "51596", name: "許仁杰", netTime: "31:54", gunTime: "33:45", ext: "jpg" },
      { bib: "51511", name: "陳惠欣", netTime: "30:26", gunTime: "32:16", ext: "jpg" }
    ]
  },
  "marie-claire-pink-run-2026-10k": {
    label: "裙襬澎澎Run",
    items: [
      { bib: "1279", name: "許仁杰", netTime: "1:09:19", ext: "jpg" },
      { bib: "1280", name: "陳惠欣", netTime: "1:08:37", ext: "jpg" }
    ]
  }
};

export function getCertificates(raceId: string): Certificate[] {
  const set = raw[raceId];
  if (!set) return [];
  const dir = `${import.meta.env.BASE_URL}certificates/${raceId}/`;
  return set.items.map((item) => {
    const id = item.id ?? item.bib ?? item.name;
    return {
      id,
      bib: item.bib,
      name: item.name,
      netTime: item.netTime,
      gunTime: item.gunTime,
      image: item.ext
        ? {
            previewUrl: `${dir}${id}-preview.jpg`,
            fileUrl: `${dir}${id}.${item.ext}`,
            downloadName: `${set.label}-完賽證書-${item.bib ?? item.name}.${item.ext}`
          }
        : undefined
    };
  });
}
