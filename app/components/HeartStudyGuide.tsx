import Link from "next/link";
import { routes, studioLink } from "../lib/routes";

const content = {
  id: {
    heading: "Bagian jantung dan fungsinya",
    intro: "Jantung memiliki empat ruang yang bekerja sebagai dua pompa. Sisi kanan mengirim darah ke paru-paru, sedangkan sisi kiri mengirim darah kaya oksigen ke seluruh tubuh.",
    chambers: [
      ["Atrium kanan (serambi kanan)", "Menerima darah dari tubuh melalui vena kava."],
      ["Ventrikel kanan (bilik kanan)", "Memompa darah menuju paru-paru melalui arteri pulmonalis."],
      ["Atrium kiri (serambi kiri)", "Menerima darah kaya oksigen dari paru-paru melalui vena pulmonalis."],
      ["Ventrikel kiri (bilik kiri)", "Memompa darah menuju seluruh tubuh melalui aorta."],
    ],
    flowHeading: "Urutan aliran darah pada jantung",
    flow: ["Tubuh → atrium kanan", "Katup trikuspid → ventrikel kanan", "Katup pulmonal → arteri pulmonalis → paru-paru", "Vena pulmonalis → atrium kiri", "Katup mitral → ventrikel kiri", "Katup aorta → aorta → tubuh"],
    note: "Katup menjaga agar darah bergerak satu arah. Dinding pemisah (septum) memisahkan sisi kanan dan kiri. Arteri pulmonalis membawa darah yang relatif miskin oksigen, sedangkan vena pulmonalis membawa darah kaya oksigen.",
    quizHeading: "Uji pemahaman",
    question: "Ruang manakah yang memompa darah menuju seluruh tubuh?",
    answer: "Ventrikel kiri, melalui katup aorta dan aorta.",
    open: "Jelajahi model jantung 3D",
    lungs: "Pelajari anatomi paru-paru",
    sources: "Referensi pembelajaran",
  },
  en: {
    heading: "The four heart chambers and their functions",
    intro: "The heart has four chambers working as two pumps. The right side sends blood to the lungs; the left side supplies oxygen-rich blood to the body.",
    chambers: [
      ["Right atrium", "Receives blood returning from the body through the venae cavae."],
      ["Right ventricle", "Pumps blood toward the lungs through the pulmonary arteries."],
      ["Left atrium", "Receives oxygen-rich blood from the lungs through the pulmonary veins."],
      ["Left ventricle", "Pumps blood to the rest of the body through the aorta."],
    ],
    flowHeading: "Blood flow through the heart",
    flow: ["Body → right atrium", "Tricuspid valve → right ventricle", "Pulmonary valve → pulmonary arteries → lungs", "Pulmonary veins → left atrium", "Mitral valve → left ventricle", "Aortic valve → aorta → body"],
    note: "Valves maintain one-way flow. The septum separates the right and left sides. Pulmonary arteries carry relatively oxygen-poor blood, while pulmonary veins carry oxygen-rich blood.",
    quizHeading: "Check your understanding",
    question: "Which chamber pumps blood to the rest of the body?",
    answer: "The left ventricle, through the aortic valve and aorta.",
    open: "Explore the 3D heart model",
    lungs: "Explore lung anatomy",
    sources: "Learning references",
  },
} as const;

export function HeartStudyGuide({ locale }: { locale: "id" | "en" }) {
  const t = content[locale];
  return (
    <section aria-labelledby="heart-chambers">
      <h2 id="heart-chambers">{t.heading}</h2>
      <p>{t.intro}</p>
      <dl className="fact-table">
        {t.chambers.map(([name, explanation]) => (
          <div key={name}><dt>{name}</dt><dd>{explanation}</dd></div>
        ))}
      </dl>
      <h3 id="heart-flow">{t.flowHeading}</h3>
      <ol>{t.flow.map(step => <li key={step}>{step}</li>)}</ol>
      <p>{t.note}</p>
      <h3>{t.quizHeading}</h3>
      <details><summary>{t.question}</summary><p>{t.answer}</p></details>
      <p><Link href={studioLink(locale, "heart")}>{t.open}</Link></p>
      <p><Link href={routes.organ(locale, "lungs")}>{t.lungs}</Link></p>
      <h3>{t.sources}</h3>
      <ul>
        <li><a href="https://www.nhlbi.nih.gov/health/heart/anatomy" lang="en">NHLBI (NIH): What the heart looks like</a></li>
        <li><a href="https://www.nhlbi.nih.gov/health/heart/blood-flow" lang="en">NHLBI (NIH): How blood flows through the heart</a></li>
      </ul>
    </section>
  );
}
