import Link from "next/link";
import { routes, studioLink } from "../lib/routes";

// Supplemental Indonesian learning guides; not a clinical or diagnostic resource.
const guides = {
  brain: {
    heading: "Bagian otak dan fungsinya",
    intro: "Otak besar (serebrum) mengolah informasi dan mengatur tindakan sadar. Otak kecil membantu koordinasi gerak, sedangkan batang otak menghubungkan otak dengan sumsum tulang belakang dan berperan dalam fungsi otomatis tubuh.",
    parts: [
      ["Lobus frontal", "Merencanakan tindakan dan membantu mengendalikan gerakan sadar.", "frontal"],
      ["Lobus parietal", "Menggabungkan informasi sentuhan dan posisi tubuh.", "parietal"],
      ["Lobus temporal", "Berperan dalam pendengaran dan pembentukan ingatan.", "temporal"],
      ["Lobus oksipital", "Mengolah informasi visual.", "occipital"],
      ["Otak kecil (serebelum)", "Mengoordinasikan gerakan agar tepat dan membantu menjaga keseimbangan.", "cerebellum"],
      ["Batang otak", "Menopang fungsi otomatis, termasuk pengaturan pernapasan.", "brainstem"],
    ],
    processHeading: "Bagaimana otak mengolah informasi?",
    steps: [
      "Rangsangan dari indra diteruskan melalui jaringan saraf.",
      "Neuron saling mengirim sinyal listrik dan kimia sehingga beberapa bagian otak dapat bekerja bersama.",
      "Jaringan motorik membantu mengubah rencana gerak menjadi tindakan, sementara serebelum membantu koordinasinya.",
    ],
    note: "Pembagian lobus membantu mengenali lokasi, bukan berarti setiap aktivitas hanya menggunakan satu lobus. Coba temukan sulkus sentralis pada model: alur ini memisahkan lobus frontal dan parietal.",
    questions: [
      ["Apa perbedaan otak besar dan otak kecil?", "Otak besar terlibat dalam persepsi, pemikiran dan gerakan sadar; otak kecil terutama membantu koordinasi dan ketepatan gerak."],
      ["Bagian mana yang terutama mengolah informasi penglihatan?", "Lobus oksipital, dengan kontribusi jaringan lain untuk menafsirkan apa yang dilihat."],
    ],
    related: [["eyeball", "Lanjut belajar anatomi mata"], ["lungs", "Lanjut belajar anatomi paru-paru"]],
    sources: [
      ["https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-know-your-brain", "NINDS (NIH): Know Your Brain"],
      ["https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-life-and-death-neuron", "NINDS (NIH): The Life and Death of a Neuron"],
    ],
  },
  lungs: {
    heading: "Bagian paru-paru dan fungsinya",
    intro: "Paru-paru bekerja bersama saluran napas, otot pernapasan dan pembuluh darah. Udara sampai ke alveoli, tempat oksigen berpindah ke darah dan karbon dioksida bergerak dari darah ke udara.",
    parts: [
      ["Trakea", "Saluran udara yang bercabang menuju kedua paru.", "trachea"],
      ["Bronkus", "Cabang saluran napas yang meneruskan udara ke percabangan lebih kecil.", "bronchus"],
      ["Paru kanan", "Terdiri dari tiga lobus.", "right-lung"],
      ["Paru kiri", "Terdiri dari dua lobus; ruang di sebelahnya ditempati jantung.", "left-lung"],
      ["Bronkiolus", "Saluran kecil yang meneruskan udara menuju bagian pertukaran gas.", null],
      ["Alveoli", "Kantung udara kecil yang berdekatan dengan kapiler, memungkinkan pertukaran gas.", null],
      ["Diafragma", "Otot di bawah paru yang membantu mengubah volume rongga dada.", null],
    ],
    processHeading: "Urutan pernapasan dan pertukaran gas",
    steps: [
      "Saat menarik napas, diafragma berkontraksi dan rongga dada membesar sehingga udara masuk.",
      "Udara melewati hidung atau mulut, trakea, bronkus, lalu bronkiolus menuju alveoli.",
      "Di alveoli, oksigen melintasi dinding tipis menuju kapiler; karbon dioksida bergerak ke arah sebaliknya.",
      "Ketika mengembuskan napas normal, otot pernapasan relaks dan udara keluar, membawa karbon dioksida.",
    ],
    note: "Ventilasi adalah keluar-masuknya udara, sedangkan pertukaran gas terjadi antara udara di alveoli dan darah. Pada model 3D, pelajari saluran besar dan lobus; bronkiolus serta alveoli dijelaskan di sini, bukan ditampilkan sebagai label tersendiri.",
    questions: [
      ["Mengapa paru kanan dan kiri memiliki jumlah lobus berbeda?", "Paru kiri memiliki dua lobus dan memberi ruang bagi jantung, sementara paru kanan memiliki tiga lobus."],
      ["Di mana oksigen masuk ke darah?", "Pada kapiler yang berdekatan dengan alveoli, bukan di dalam trakea atau bronkus."],
    ],
    related: [["heart", "Lanjut belajar anatomi jantung"], ["brain", "Lanjut belajar anatomi otak"]],
    sources: [
      ["https://www.nhlbi.nih.gov/health/lungs/respiratory-system", "NHLBI (NIH): The Respiratory System"],
      ["https://www.nhlbi.nih.gov/health/lungs/breathing-benefits", "NHLBI (NIH): What Breathing Does for the Body"],
    ],
  },
} as const;

export function IndonesianOrganStudyGuide({ organ }: { organ: keyof typeof guides }) {
  const content = guides[organ];
  return (
    <section aria-labelledby={`${organ}-study-guide`}>
      <h2 id={`${organ}-study-guide`}>{content.heading}</h2>
      <p>{content.intro}</p>
      <dl className="fact-table">
        {content.parts.map(([name, description, hotspot]) => (
          <div key={name}><dt>{name}</dt><dd>{description}{hotspot && <> <Link href={studioLink("id", organ, hotspot)}>Lihat {name} pada model 3D</Link></>}</dd></div>
        ))}
      </dl>
      <h3>{content.processHeading}</h3>
      <ol>{content.steps.map(step => <li key={step}>{step}</li>)}</ol>
      <p>{content.note}</p>
      <h3>Uji pemahaman</h3>
      {content.questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      <p><Link href={studioLink("id", organ)}>Jelajahi model 3D</Link></p>
      {content.related.map(([id, label]) => <p key={id}><Link href={routes.organ("id", id)}>{label}</Link></p>)}
      <h3>Referensi pembelajaran</h3>
      <ul>{content.sources.map(([href, label]) => <li key={href}><a href={href} lang="en">{label}</a></li>)}</ul>
      <p className="disclaimer-block">Panduan tambahan disusun dengan bantuan AI berdasarkan referensi edukasi NIH di atas; belum ditinjau secara independen oleh tenaga medis. Untuk pembelajaran, bukan diagnosis atau saran pengobatan.</p>
    </section>
  );
}
