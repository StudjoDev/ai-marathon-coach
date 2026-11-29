import { Download } from "lucide-react";
import { getCertificates, type Certificate } from "../data/certificates";

/** 完賽紀錄頁的證書區：每人一張預覽＋下載按鈕；證書還沒出時先顯示成績 */
export function CertificateSection({ raceId }: { raceId: string }) {
  const certificates = getCertificates(raceId);
  if (certificates.length === 0) return null;
  const hasImages = certificates.some((certificate) => certificate.image);

  return (
    <section aria-labelledby="certificates-title" className="mt-9 flex flex-col">
      <h2 id="certificates-title" className="flex items-baseline justify-between">
        <span className="text-xl font-black">{hasImages ? "完賽證書" : "完賽成績"}</span>
        <span className="font-display text-base font-bold tracking-[1px] text-muted">
          {hasImages ? "CERTIFICATES" : "RESULTS"} · {certificates.length}
        </span>
      </h2>
      <p className="mb-3.5 mt-1.5 text-[13px] text-muted">
        {hasImages ? "點圖片看大圖，按下載存原檔。" : "晶片成績，證書公布後再補上。"}
      </p>

      <ul className="grid grid-cols-2 gap-3">
        {certificates.map((certificate) =>
          certificate.image ? (
            <CertificateCard key={certificate.id} certificate={certificate} image={certificate.image} />
          ) : (
            <ResultCard key={certificate.id} certificate={certificate} />
          )
        )}
      </ul>
    </section>
  );
}

function ResultCard({ certificate }: { certificate: Certificate }) {
  return (
    <li className="flex min-w-0 flex-col rounded-[14px] bg-soft px-4 py-4">
      <p className="truncate text-[15px] font-bold">{certificate.name}</p>
      {certificate.bib && <p className="text-[13px] tabular-nums text-muted">#{certificate.bib}</p>}
      <p className="mt-3 font-display text-[32px] font-black leading-none tabular-nums">{certificate.netTime}</p>
      <p className="mt-1 text-[13px] text-muted">晶片時間</p>
      {certificate.gunTime && (
        <p className="mt-2 text-[13px] tabular-nums text-muted">大會時間 {certificate.gunTime}</p>
      )}
    </li>
  );
}

function CertificateCard({
  certificate,
  image
}: {
  certificate: Certificate;
  image: NonNullable<Certificate["image"]>;
}) {
  return (
    <li className="flex min-w-0 flex-col">
      <a
        href={image.fileUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`看 ${certificate.name} 的完賽證書大圖`}
        className="focus-ring block overflow-hidden rounded-[14px] bg-soft"
      >
        <img
          src={image.previewUrl}
          alt={`${certificate.name} 的完賽證書，${certificate.bib ? `號碼 ${certificate.bib}，` : ""}成績 ${certificate.netTime}`}
          width={720}
          height={1018}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </a>
      <p className="mt-2.5 truncate text-[15px] font-bold">{certificate.name}</p>
      <p className="text-[13px] tabular-nums text-muted">
        {certificate.bib ? `#${certificate.bib} · ` : ""}
        {certificate.netTime}
      </p>
      <a
        href={image.fileUrl}
        download={image.downloadName}
        aria-label={`下載 ${certificate.name} 的完賽證書`}
        className="focus-ring mt-2.5 flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-ink px-4 text-[15px] font-bold text-white"
      >
        <Download className="h-[18px] w-[18px]" strokeWidth={2.4} aria-hidden="true" />
        下載
      </a>
    </li>
  );
}
