document.addEventListener("DOMContentLoaded", () => {
  let pages = [...initialPages];
  let activePageId = pages[0].id;

  const sidebarList = document.getElementById("sidebar-list");
  const searchInput = document.getElementById("search-input");
  const pageTitle = document.getElementById("page-title");
  const pageBadge = document.getElementById("page-badge");
  const pageDate = document.getElementById("page-date");
  const pageBody = document.getElementById("page-body");
  const btnAddPage = document.getElementById("btn-add-page");

  // Render Sidebar Tabs
  function renderSidebar(filterQuery = "") {
    sidebarList.innerHTML = "";
    
    const filtered = pages.filter(p => p.title.toLowerCase().includes(filterQuery.toLowerCase()));

    filtered.forEach(page => {
      const isActive = page.id === activePageId;
      const btn = document.createElement("button");
      
      btn.className = `w-full text-left px-3 py-2 rounded flex items-center gap-2 text-xs transition font-medium ${
        isActive 
          ? "bg-blue-100/70 text-blue-700 font-semibold border-l-4 border-blue-600" 
          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
      }`;

      const iconClass = page.type === "table" ? "fa-table" : "fa-file-lines";
      
      btn.innerHTML = `
        <i class="fa-solid ${iconClass} ${isActive ? "text-blue-600" : "text-gray-400"} text-xs"></i>
        <span class="truncate">${page.title}</span>
      `;

      btn.onclick = () => {
        activePageId = page.id;
        renderSidebar(searchInput.value);
        renderContent();
      };

      sidebarList.appendChild(btn);
    });
  }

  // Render Page Content Canvas
  function renderContent() {
    const page = pages.find(p => p.id === activePageId);
    if (!page) return;

    pageTitle.textContent = page.title;
    pageDate.textContent = page.date ? `Diperbarui: ${page.date}` : "";
    
    if (page.type === "table") {
      pageBadge.textContent = "TABEL INFO";
      pageBadge.className = "inline-block text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded mb-1 bg-emerald-50 text-emerald-600";
      
      let tableHTML = `
        <div class="overflow-x-auto border border-gray-200 rounded-lg">
          <table class="w-full text-left text-xs text-gray-600">
            <thead class="bg-gray-50 border-b border-gray-200 text-gray-700 uppercase font-bold tracking-wider">
              <tr>
                ${page.tableData.headers.map(h => `<th class="px-4 py-2.5">${h}</th>`).join('')}
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              ${page.tableData.rows.map(row => `
                <tr class="hover:bg-gray-50/80 transition">
                  ${row.map(cell => `<td class="px-4 py-2.5">${cell}</td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      pageBody.innerHTML = tableHTML;

    } else {
      pageBadge.textContent = "BLOG ARTICLE";
      pageBadge.className = "inline-block text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded mb-1 bg-blue-50 text-blue-600";
      pageBody.innerHTML = page.content || "<p class='text-gray-400 italic'>Belum ada isi artikel.</p>";
    }
  }

  // Fitur Tambah Halaman Baru
  btnAddPage.onclick = () => {
    const title = prompt("Masukkan judul halaman baru:");
    if (!title) return;
    
    const type = confirm("Klik OK untuk tipe BLOG, atau CANCEL untuk tipe TABEL INFO.") ? "blog" : "table";
    const id = title.toLowerCase().replace(/[^a-z0-9]/g, "-") + "-" + Date.now();
    
    const newPage = {
      id,
      title: title.toUpperCase(),
      type,
      date: new Date().toISOString().split("T")[0],
      content: type === "blog" ? "<p>Tuliskan konten blog kamu di sini...</p>" : "",
      tableData: type === "table" ? {
        headers: ["Kolom 1", "Kolom 2", "Kolom 3"],
        rows: [["Data 1", "Data 2", "Data 3"]]
      } : null
    };

    pages.push(newPage);
    activePageId = id;
    renderSidebar();
    renderContent();
  };

  // Search Filter Handler
  searchInput.oninput = (e) => {
    renderSidebar(e.target.value);
  };

  // Initial Load
  renderSidebar();
  renderContent();
});
