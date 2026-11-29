// MailEd - Role-Aware Left Sidebar Navigation

export function renderSidebar(currentUser, currentView) {
  const isAdmin = currentUser?.role === "admin";

  const adminLinks = [
    {
      id: "admin-overview",
      label: "Platform Overview",
      icon: "analytics",
      badge: ""
    },
    {
      id: "admin-sync",
      label: "Email Sync Gateway",
      icon: "sync",
      badge: "GMAIL"
    },
    {
      id: "admin-unclassified",
      label: "Unclassified & Spam",
      icon: "mark_email_unread",
      badge: ""
    },
    {
      id: "admin-database",
      label: "Database & Assignments",
      icon: "database",
      badge: "LIVE"
    },
    {
      id: "admin-staff",
      label: "Staff Management",
      icon: "badge",
      badge: ""
    }
  ];

  const staffLinks = [
    {
      id: "staff-dashboard",
      label: "My Dashboard",
      icon: "dashboard",
      badge: ""
    },
    {
      id: "staff-workspace",
      label: `${currentUser?.department || 'Department'} Queue`,
      icon: "inbox",
      badge: "DEPT"
    },
    {
      id: "staff-ticket-management",
      label: "Ticket Details & Actions",
      icon: "assignment",
      badge: ""
    }
  ];

  const links = isAdmin ? adminLinks : staffLinks;
  const sectionTitle = isAdmin ? "Administrator Console" : "Staff Operations";

  return `
    <aside class="fixed left-0 top-16 bottom-0 w-64 bg-white border-r border-slate-200/80 z-40 flex flex-col justify-between py-6">
      <div class="flex flex-col px-4 gap-4">
        <div class="px-2 pb-1 flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">${sectionTitle}</span>
          ${isAdmin ? '<span class="text-[9px] bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded font-bold">ADMIN</span>' : '<span class="text-[9px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-bold">STAFF</span>'}
        </div>

        <nav class="flex flex-col gap-1">
          ${links.map(link => {
            const isActive = currentView === link.id;
            return `
              <button 
                class="nav-link flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all text-left w-full ${
                  isActive 
                    ? 'bg-[#eff4ff] text-[#0054cd] font-bold shadow-sm' 
                    : 'text-slate-600 hover:bg-[#eff4ff] hover:text-[#0b1c30]'
                }" 
                data-view="${link.id}"
              >
                <span class="material-symbols-outlined text-[20px]">${link.icon}</span>
                <span class="truncate">${link.label}</span>
                ${link.badge ? `<span class="text-[9px] ${link.badge === 'LIVE' ? 'bg-[#10b981]' : 'bg-[#0054cd]'} text-white px-1.5 py-0.5 rounded font-bold ml-auto">${link.badge}</span>` : ''}
              </button>
            `;
          }).join('')}

          <div class="h-px bg-slate-200/80 my-2"></div>

          <button 
            class="nav-link flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-[#eff4ff] hover:text-[#0b1c30] transition-all text-left w-full" 
            data-view="login"
          >
            <span class="material-symbols-outlined text-[20px]">swap_horiz</span>
            <span>Switch Role / Sign Out</span>
          </button>
        </nav>
      </div>

      <!-- Sidebar Footnote -->
      <div class="px-6 py-2 flex flex-col gap-1 border-t border-slate-100 pt-3">
        <span class="text-[11px] font-bold text-[#0b1c30]">TIET MailEd</span>
        <span class="text-[10px] text-slate-400">Node #TIET-PUNJAB-01 • v2.0</span>
      </div>
    </aside>
  `;
}

