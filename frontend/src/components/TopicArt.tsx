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
};

const schemes: Record<string, string> = {
  "pm-kisan": "/covers/scheme-pm-kisan.jpg",
  "ayushman-bharat": "/covers/scheme-ayushman-bharat.jpg",
  "pmay-gramin": "/covers/scheme-pmay-gramin.jpg",
  "pmay-urban": "/covers/scheme-pmay-urban.jpg",
  ujjwala: "/covers/scheme-ujjwala.jpg",
  mgnrega: "/covers/scheme-mgnrega.jpg",
  "jan-dhan": "/covers/scheme-jan-dhan.jpg",
  "atal-pension": "/covers/scheme-atal-pension.jpg",
  "pm-surya-ghar": "/covers/scheme-pm-surya-ghar.jpg",
  "jal-jeevan": "/covers/scheme-jal-jeevan.jpg",
  "pm-vishwakarma": "/covers/scheme-pm-vishwakarma.jpg",
  "e-shram": "/covers/scheme-e-shram.jpg",
  "national-scholarship": "/covers/scheme-national-scholarship.jpg",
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
  "pm-viksit-bharat-rozgar": "/covers/cover-rozgar.jpg",
  "pm-setu": "/covers/cover-shiksha.jpg",
  tdip: "/covers/cover-vitt.jpg",
  "it-hardware-pli": "/covers/cover-urja.jpg",
  "delimitation-women-reservation-amendment-bill-2026": "/covers/scheme-delimitation-women-reservation-amendment-bill-2026.jpg",
};

const exams: Record<string, string> = {
  "upsc-cse": "/covers/exam-upsc-cse.jpg",
  "upsc-nda": "/covers/exam-upsc-nda.jpg",
  "ssc-cgl": "/covers/exam-ssc-cgl.jpg",
  "ssc-chsl": "/covers/exam-ssc-chsl.jpg",
  "ibps-po": "/covers/exam-ibps-po.jpg",
  "sbi-po": "/covers/exam-sbi-po.jpg",
  "rrb-ntpc": "/covers/exam-rrb-ntpc.jpg",
  ctet: "/covers/exam-ctet.jpg",
  "neet-ug": "/covers/exam-neet-ug.jpg",
  "jee-main": "/covers/exam-jee-main.jpg",
  "uppsc-pcs": "/covers/exam-uppsc-pcs.jpg",
  bpsc: "/covers/exam-bpsc.jpg",
};

export function coverPath(topic: string, slug?: string): string {
  return (slug && (schemes[slug] || exams[slug])) || topics[topic] || topics.shiksha;
}

type Props = { topic: string; scheme?: string; image?: string; wide?: boolean };

export default function TopicArt({ topic, scheme, image, wide = false }: Props) {
  const src = image || coverPath(topic, scheme);
  return (
    <span className={`yb-art${wide ? " yb-art-wide" : ""}`}>
      <img src={src} alt="" />
    </span>
  );
}
