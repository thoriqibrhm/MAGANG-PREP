// Data Inisialisasi Halaman & Blog
const initialPages = [
  {
    id: "persiapan-magang",
    title: "PERSIAPAN MAGANG",
    type: "blog",
    date: "2026-11-20",
    content: `
      <h2 class="text-base font-semibold text-gray-800 mb-2">Checklist Persiapan Magang 2026</h2>
      <p class="mb-4">Berikut adalah langkah-langkah persiapan yang perlu diselesaikan sebelum apply ke perusahaan mitra:</p>
      <ul class="list-disc pl-5 space-y-1 mb-4">
        <li>Perbarui Resume / CV ke versi ATS Friendly.</li>
        <li>Bereskan Portofolio GitHub & Proyek Lab (Networking/Cybersec/Dev).</li>
        <li>Latihan Interview Teknis & Behavioral.</li>
      </ul>
    `
  },
  {
    id: "cv-resume",
    title: "CV - RESUME",
    type: "blog",
    date: "2026-11-25",
    content: `
      <div class="space-y-4">
        <p class="font-semibold text-gray-800">SITE BUAT BIKIN CV / RESUME</p>
        <p>
          <a href="https://www.wozber.com/en-gb" target="_blank" rel="noopener noreferrer" class="text-blue-600 underline font-medium hover:text-blue-800">
            https://www.wozber.com/en-gb
          </a>
        </p>
        <div class="p-3 bg-gray-50 border border-gray-200 rounded">
          <p class="font-mono text-xs text-gray-600">TEMPLATE: Standard Tech ATS Resume</p>
        </div>
      </div>
    `
  },
  {
    id: "recomended-ui-pr",
    title: "RECOMENDATION UI PR...",
    type: "table",
    date: "2026-11-27",
    tableData: {
      headers: ["No", "Nama Resource / Tools", "Kategori", "Link Access", "Status Review"],
      rows: [
        ["1", "Figma Design System", "UI/UX", "https://figma.com", "Selesai"],
        ["2", "Tailwind CSS Docs", "Frontend Framework", "https://tailwindcss.com", "Direkomendasikan"],
        ["3", "Wozber Resume Builder", "Career Tool", "https://wozber.com", "Wajib Gunakan"]
      ]
    }
  },
  {
    id: "magang-guide",
    title: "MAGANG GUIDE",
    type: "blog",
    date: "2026-11-27",
    content: `
      <h2 class="text-base font-semibold mb-2">Panduan Pengajuan Magang</h2>
      <p>Panduan pengajuan magang bagi mahasiswa CCIT FTUI meliputi berkas administrasi dan surat pengantar resmi dari departemen.</p>
    `
  },
  {
    id: "bootcamp-class",
    title: "BOOTCAMP / CLASS",
    type: "table",
    date: "2026-11-27",
    tableData: {
      headers: ["Materi", "Platform", "Instruktur", "Jadwal"],
      rows: [
        ["Docker & WAF Security Lab", "Internal CCIT", "Pak Ivan", "Sabtu, 10:00 WIB"],
        ["Git & GitHub Masterclass", "Komandro Workshop", "Tim Internal", "Jumat, 16:00 WIB"]
      ]
    }
  }
];
