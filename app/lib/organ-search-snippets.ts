// Search snippet pilot for Indonesian pages identified in Bing Search Performance.
// Keep the copy specific to the existing educational content and 3D viewer.
const indonesianOrganSnippets: Record<string, { title: string; description: string }> = {
  heart: {
    title: "Anatomi Jantung: Bagian & Fungsi 3D",
    description: "Pelajari anatomi jantung manusia, bagian-bagiannya dan fungsinya. Putar model 3D interaktif untuk memahami struktur jantung dengan label dan penjelasan.",
  },
  brain: {
    title: "Anatomi Otak: Bagian & Fungsi 3D",
    description: "Kenali bagian dan fungsi otak manusia melalui model 3D interaktif. Jelajahi struktur berlabel serta penjelasan tentang peran otak dalam tubuh.",
  },
  lungs: {
    title: "Anatomi Paru-paru: Struktur & Fungsi 3D",
    description: "Pelajari struktur paru-paru manusia dan fungsinya dalam pernapasan. Jelajahi model 3D interaktif dengan label bagian serta penjelasan fungsi organ.",
  },
  pancreas: {
    title: "Anatomi Pankreas: Struktur & Fungsi 3D",
    description: "Kenali struktur pankreas dan fungsinya dalam pencernaan serta pengaturan gula darah. Jelajahi bagian organ berlabel melalui model 3D interaktif.",
  },
  kidneys: {
    title: "Anatomi Ginjal: Bagian & Fungsi 3D",
    description: "Pelajari bagian ginjal manusia serta perannya dalam penyaringan darah dan keseimbangan cairan. Jelajahi struktur berlabel dalam model 3D interaktif.",
  },
  skin: {
    title: "Anatomi Kulit: Lapisan & Fungsi 3D",
    description: "Kenali lapisan kulit manusia dan perannya dalam perlindungan, sensasi, serta pengaturan suhu. Jelajahi model 3D interaktif dengan struktur berlabel.",
  },
};

export function getOrganSearchSnippet(locale: string, organId: string) {
  return locale === "id" && Object.hasOwn(indonesianOrganSnippets, organId)
    ? indonesianOrganSnippets[organId]
    : undefined;
}
