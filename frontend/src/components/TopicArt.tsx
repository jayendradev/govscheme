const topics: Record<string, string> = {
  krishi: "/covers/cover-krishi.jpg",
  swasthya: "/covers/cover-swasthya.jpg",
  aawas: "/covers/cover-aawas.jpg",
  mahila: "/covers/cover-mahila.jpg",
  "mahila-sashaktikaran": "/covers/cover-mahila.jpg",
  shiksha: "/covers/cover-shiksha.jpg",
  rozgar: "/covers/cover-rozgar.jpg",
  suraksha: "/covers/cover-suraksha.jpg",
  urja: "/covers/cover-urja.jpg",
  vitt: "/covers/cover-vitt.jpg",
  upsc: "/covers/cover-upsc.jpg",
  ssc: "/covers/cover-ssc.jpg",
  bank: "/covers/cover-bank.jpg",
  rail: "/covers/cover-rail.jpg",
  shikshak: "/covers/cover-shikshak.jpg",
  rajya: "/covers/cover-rajya.jpg",
  pravesh: "/covers/cover-pravesh.jpg",
  naukri: "/covers/cover-upsc.jpg",
};

const schemes: Record<string, string> = {
  "pm-kisan": "/covers/scheme-pm-kisan.jpg",
  pmksy: "/covers/scheme-pmksy.jpg",
  "pm-kusum": "/covers/scheme-pm-kusum.jpg",
  rkvy: "/covers/scheme-rkvy.jpg",
  "pm-aasha": "/covers/scheme-pm-aasha.jpg",
  "pm-matsya": "/covers/scheme-pm-matsya.jpg",
  "pashu-bima": "/covers/scheme-pashu-bima.jpg",
  "gramin-bhandaran": "/covers/scheme-gramin-bhandaran.jpg",
  "matsyapalak-kalyan": "/covers/scheme-matsyapalak-kalyan.jpg",
  "pmgsy": "/covers/scheme-pmgsy.jpg",
  "svamitva": "/covers/scheme-svamitva.jpg",
  "rashtriya-gram-swaraj": "/covers/scheme-rashtriya-gram-swaraj.jpg",
  "sansad-adarsh-gram": "/covers/scheme-sansad-adarsh-gram.jpg",
  "deendayal-antyodaya": "/covers/scheme-deendayal-antyodaya.jpg",
  "antyodaya-anna": "/covers/scheme-antyodaya-anna.jpg",
  "ddu-gky": "/covers/scheme-ddu-gky.jpg",
  "pm-adarsh-gram": "/covers/scheme-pm-adarsh-gram.jpg",
  "ayushman-bharat": "/covers/scheme-ayushman-bharat.jpg",
  "reservation-percentage": "/covers/scheme-reservation-percentage.jpg",
  "ews-certificate": "/covers/scheme-ews-certificate.jpg",
  "pm-samajik-sahayata": "/covers/scheme-pm-samajik-sahayata.jpg",
  "pm-svanidhi-yojana": "/covers/scheme-pm-svanidhi-yojana.jpg",
  "digital-india-2047-digital-governance": "/covers/scheme-digital-india-2047-digital-governance.jpg",
  "pm-gati-shakti-infrastructure-india": "/covers/scheme-pm-gati-shakti-infrastructure-india.jpg",
  "energy-storage-scheme-india": "/covers/scheme-energy-storage-scheme-india.jpg",
  "india-semiconductor-mission-2": "/covers/scheme-india-semiconductor-mission-2.jpg",
  "digital-life-certificate-jeevan-pramaan": "/covers/scheme-digital-life-certificate-jeevan-pramaan.jpg",
  "digilocker-kaise-use-kare": "/covers/scheme-digilocker-kaise-use-kare.jpg",
  "umang-app-kaise-use-kare": "/covers/scheme-umang-app-kaise-use-kare.jpg",
  "supreme-court-ews-reservation-10-percent-general-category": "/covers/scheme-supreme-court-ews-reservation-10-percent-general-category.jpg",
  "cm-kamal-yojana-yogi-up-women-10000": "/covers/scheme-cm-kamal-yojana-yogi-up-women-10000.jpg",
  "cm-kamal-yojana-pehli-kist-status": "/covers/scheme-cm-kamal-yojana-pehli-kist-status.jpg",
  "up-mukhyamantri-yuva-swarojgar-yojana": "/covers/scheme-up-mukhyamantri-yuva-swarojgar-yojana.jpg",
  "up-mukhyamantri-abhyudaya-yojana": "/covers/scheme-up-mukhyamantri-abhyudaya-yojana.jpg",
  "up-school-dbt-1200": "/covers/scheme-up-school-dbt-1200.jpg",
  "up-mukhyamantri-jan-arogya-abhiyan": "/covers/scheme-up-mukhyamantri-jan-arogya-abhiyan.jpg",
  "up-tablet-scooty-yojana-2026": "/covers/scheme-up-tablet-scooty-yojana-2026.jpg",
  "up-free-tablet-yojana-2026": "/covers/scheme-up-free-tablet-yojana-2026.jpg",
  "pmay-gramin": "/covers/scheme-pmay-gramin.jpg",
  "pmay-urban": "/covers/scheme-pmay-urban.jpg",
  ujjwala: "/covers/scheme-ujjwala.jpg",
  mgnrega: "/covers/scheme-mgnrega.jpg",
  "jan-dhan": "/covers/scheme-jan-dhan.jpg",
  "jan-aushadhi": "/covers/scheme-jan-aushadhi.jpg",
  "startup-india": "/covers/scheme-startup-india.jpg",
  "eklavya-school": "/covers/scheme-eklavya-school.jpg",
  "kgbv": "/covers/scheme-kgbv.jpg",
  "sukanya-samriddhi": "/covers/scheme-sukanya-samriddhi.jpg",
  "pm-matru-vandana": "/covers/scheme-pm-matru-vandana.jpg",
  "pm-vidyalaxmi": "/covers/scheme-pm-vidyalaxmi.jpg",
  "mera-ration": "/covers/scheme-mera-ration.jpg",
  "sahara-refund": "/covers/scheme-sahara-refund.jpg",
  "dbt": "/covers/scheme-dbt.jpg",
  "stand-up-india": "/covers/scheme-stand-up-india.jpg",
  "digital-payments": "/covers/scheme-digital-payments.jpg",
  "digital-india": "/covers/scheme-digital-india.jpg",
  "urea-subsidy": "/covers/scheme-urea-subsidy.jpg",
  "swachh-bharat": "/covers/scheme-swachh-bharat.jpg",
  "nps": "/covers/scheme-nps.jpg",
  "amrit-bharat-station": "/covers/scheme-amrit-bharat-station.jpg",
  "icds": "/covers/scheme-icds.jpg",
  "tb-elimination": "/covers/scheme-tb-elimination.jpg",
  "up-bc-sakhi": "/covers/scheme-up-bc-sakhi.jpg",
  "up-cm-yuva": "/covers/scheme-up-cm-yuva.jpg",
  "pm-ebus": "/covers/scheme-pm-ebus.jpg",
  "ddugjy": "/covers/scheme-ddugjy.jpg",
  "namami-gange": "/covers/scheme-namami-gange.jpg",
  "pmkvy": "/covers/scheme-pmkvy.jpg",
  "pm-internship": "/covers/scheme-pm-internship.jpg",
  "up-free-scooty": "/covers/scheme-up-free-scooty.jpg",
  "pmjjby": "/covers/scheme-pmjjby.jpg",
  "pmsby": "/covers/scheme-pmsby.jpg",
  "atal-pension": "/covers/scheme-atal-pension.jpg",
  "pm-surya-ghar": "/covers/scheme-pm-surya-ghar.jpg",
  "jal-jeevan": "/covers/scheme-jal-jeevan.jpg",
  "pm-vishwakarma": "/covers/scheme-pm-vishwakarma.jpg",
  "e-shram": "/covers/scheme-e-shram.jpg",
  "national-scholarship": "/covers/scheme-national-scholarship.jpg",
  mplads: "/covers/scheme-mplads.jpg",
  mudra: "/covers/scheme-mudra.jpg",
  "fasal-bima": "/covers/scheme-fasal-bima.jpg",
  "pm-poshan": "/covers/scheme-pm-poshan.jpg",
  "ladki-bahin": "/covers/scheme-ladki-bahin.jpg",
  "ladli-behna": "/covers/scheme-ladli-behna.jpg",
  "gruha-lakshmi": "/covers/scheme-gruha-lakshmi.jpg",
  subhadra: "/covers/scheme-subhadra.jpg",
  "kanya-sumangala": "/covers/scheme-kanya-sumangala.jpg",
  "mukhyamantri-samuhik-vivah-yojana-2026": "/covers/scheme-mukhyamantri-samuhik-vivah-yojana-2026.jpg",
  "up-nirashrit-mahila-pension-yojana-2026": "/covers/scheme-up-nirashrit-mahila-pension-yojana-2026.jpg",
  chiranjeevi: "/covers/scheme-chiranjeevi.jpg",
  "magalir-urimai": "/covers/scheme-magalir-urimai.jpg",
  "lakshmir-bhandar": "/covers/scheme-lakshmir-bhandar.jpg",
  "rythu-bharosa": "/covers/scheme-rythu-bharosa.jpg",
  orunodoi: "/covers/scheme-orunodoi.jpg",
  karunya: "/covers/scheme-karunya.jpg",
  "baba-saheb-ambedkar-rojgar-protsahan": "/covers/scheme-baba-saheb-ambedkar-rojgar-protsahan.jpg",
  "vishesh-gahan-punarikshan": "/covers/scheme-vishesh-gahan-punarikshan.jpg",
  "janganna-2027": "/covers/scheme-janganna-2027.jpg",
  "pm-viksit-bharat-rozgar": "/covers/scheme-pm-viksit-bharat-rozgar.jpg",
  "pm-setu": "/covers/scheme-pm-setu.jpg",
  tdip: "/covers/scheme-tdip.jpg",
  "it-hardware-pli": "/covers/scheme-it-hardware-pli.jpg",
  "delimitation-women-reservation-amendment-bill-2026": "/covers/scheme-delimitation-women-reservation-amendment-bill-2026.jpg",
  "entrance-exam-calendar-2027": "/covers/scheme-entrance-exam-calendar-2027.jpg",
  "engineering-entrance-exams-after-12th-preparation":
    "/covers/scheme-engineering-entrance-exams-after-12th-preparation.jpg",
  "chatgpt-for-jee-neet-preparation-after-12th": "/covers/scheme-chatgpt-for-jee-neet-preparation-after-12th.jpg",
  "openai-chatgpt-history-2015-2026": "/covers/scheme-openai-chatgpt-history-2015-2026.jpg",
};

export function coverPath(topic: string, slug?: string): string {
  // Prefer the known map, then the standard /covers/scheme-{slug}.jpg path so
  // every yojana page (and its og:image) gets a scheme-specific share image
  // without editing this file for each new article.
  if (slug) {
    if (schemes[slug]) return schemes[slug];
    return `/covers/scheme-${slug}.jpg`;
  }
  return topics[topic] || topics.shiksha;
}

/** Prefer WebP when the path is a local JPEG/PNG cover. */
export function webpPath(src: string): string {
  if (!src.startsWith("/covers/")) return src;
  return src.replace(/\.(jpe?g|png)$/i, ".webp");
}

type Props = { topic: string; scheme?: string; image?: string; wide?: boolean };

export default function TopicArt({ topic, scheme, image, wide = false }: Props) {
  const src = image || coverPath(topic, scheme);
  const webp = webpPath(src);
  const usePicture = webp !== src;
  return (
    <span className={`yb-art${wide ? " yb-art-wide" : ""}`}>
      {usePicture ? (
        <picture>
          <source srcSet={webp} type="image/webp" />
          <img
            src={src}
            alt=""
            loading={wide ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={wide ? "high" : "low"}
          />
        </picture>
      ) : (
        <img
          src={src}
          alt=""
          loading={wide ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={wide ? "high" : "low"}
        />
      )}
    </span>
  );
}
