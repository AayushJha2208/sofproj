// MailEd - Dedicated Role-Based Login & Registration View

export function renderLoginView(activeTab = 'login', errorMsg = '') {
  return `
    <div class="min-h-[85vh] flex items-center justify-center py-10 px-4 animate-fade-in">
      <div class="bg-white w-full max-w-lg rounded-2xl shadow-xl border border-slate-200/90 overflow-hidden">
        <!-- Header with TIET & MailEd Branding -->
        <div class="bg-[#0b1c30] p-6 text-white text-center flex flex-col items-center">
          <div class="w-14 h-14 rounded-2xl bg-[#0054cd] flex items-center justify-center mb-3 shadow-md">
            <span class="material-symbols-outlined text-3xl text-white">school</span>
          </div>
          <h2 class="font-headline font-extrabold text-xl tracking-tight text-white">
            Thapar Institute of Engineering &amp; Technology
          </h2>
          <span class="text-xs text-blue-200 font-medium mt-1">MailEd • Operations &amp; Administration Gateway</span>
        </div>

        <!-- Mode Switcher Tabs -->
        <div class="flex border-b border-slate-200 bg-[#eff4ff]/60 p-1">
          <button id="login-tab-btn" class="flex-1 py-2 text-xs font-bold rounded-lg transition-all ${activeTab === 'login' ? 'bg-white text-[#0054cd] shadow-sm' : 'text-slate-600 hover:text-[#0b1c30]'}">
            Sign In to Portal
          </button>
          <button id="register-tab-btn" class="flex-1 py-2 text-xs font-bold rounded-lg transition-all ${activeTab === 'register' ? 'bg-white text-[#0054cd] shadow-sm' : 'text-slate-600 hover:text-[#0b1c30]'}">
            Register New Staff
          </button>
        </div>

        <div class="p-6 flex flex-col gap-4">
          <!-- Quick-Fill Demo Cards for Both Portals -->
          <div class="flex flex-col gap-2">
            <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">1-Click Demo Accounts</span>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <!-- Admin Demo Fill -->
              <div class="p-3 bg-purple-50/70 border border-purple-200 rounded-xl flex flex-col justify-between gap-2">
                <div>
                  <div class="flex items-center justify-between">
                    <span class="font-bold text-purple-900 flex items-center gap-1">
                      <span class="material-symbols-outlined text-[15px] text-purple-700">shield_person</span>
                      Admin Portal
                    </span>
                    <span class="text-[9px] bg-purple-200 text-purple-800 px-1.5 py-0.5 rounded font-bold">ADMIN</span>
                  </div>
                  <span class="text-[11px] text-slate-500 font-mono block mt-1">0000 / Admin_TIET</span>
                  <span class="text-[10px] text-purple-700 font-semibold">Gmail Sync, DB, Staff Mgmt</span>
                </div>
                <button id="btn-quick-fill-admin" class="w-full py-1.5 bg-purple-800 hover:bg-purple-900 text-white font-bold text-xs rounded-lg transition-all shadow-sm">
                  Fill Admin Demo
                </button>
              </div>

              <!-- Staff Demo Fill -->
              <div class="p-3 bg-blue-50/70 border border-blue-200 rounded-xl flex flex-col justify-between gap-2">
                <div>
                  <div class="flex items-center justify-between">
                    <span class="font-bold text-[#0b1c30] flex items-center gap-1">
                      <span class="material-symbols-outlined text-[15px] text-[#0054cd]">support_agent</span>
                      Staff Portal
                    </span>
                    <span class="text-[9px] bg-blue-200 text-blue-800 px-1.5 py-0.5 rounded font-bold">STAFF</span>
                  </div>
                  <span class="text-[11px] text-slate-500 font-mono block mt-1">0001 / Aayush_Jha</span>
                  <span class="text-[10px] text-[#0054cd] font-semibold">Lost &amp; Found Queue</span>
                </div>
                <button id="btn-quick-fill-staff" class="w-full py-1.5 bg-[#0054cd] hover:bg-[#0040a1] text-white font-bold text-xs rounded-lg transition-all shadow-sm">
                  Fill Staff Demo
                </button>
              </div>
            </div>
          </div>

          ${errorMsg ? `
            <div class="p-3 bg-[#ffdad6] border border-rose-200 rounded-xl text-xs text-[#ba1a1a] font-semibold flex items-center gap-2">
              <span class="material-symbols-outlined text-[18px]">error</span>
              <span>${errorMsg}</span>
            </div>
          ` : ''}

          <!-- Sign In Form -->
          ${activeTab === 'login' ? `
            <form id="page-login-form" class="flex flex-col gap-3 text-xs pt-1">
              <div class="flex flex-col gap-1">
                <label class="font-semibold text-slate-700">Institute ID</label>
                <input type="text" id="page-login-inst-id" required value="0000" placeholder="e.g. 0000 or 0001" class="bg-[#eff4ff] p-2.5 rounded-xl border border-slate-200 font-medium text-[#0b1c30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0054cd]">
              </div>
              <div class="flex flex-col gap-1">
                <label class="font-semibold text-slate-700">Username</label>
                <input type="text" id="page-login-username" required value="Admin_TIET" placeholder="e.g. Admin_TIET or Aayush_Jha" class="bg-[#eff4ff] p-2.5 rounded-xl border border-slate-200 font-medium text-[#0b1c30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0054cd]">
              </div>
              <div class="flex flex-col gap-1">
                <label class="font-semibold text-slate-700">Password</label>
                <input type="password" id="page-login-password" required value="123456" placeholder="Enter password" class="bg-[#eff4ff] p-2.5 rounded-xl border border-slate-200 font-medium text-[#0b1c30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0054cd]">
              </div>
              <button type="submit" id="btn-page-login-submit" class="w-full py-2.5 bg-[#0054cd] text-white font-bold text-xs rounded-xl hover:bg-[#0040a1] transition-all shadow-md mt-2 flex items-center justify-center gap-2">
                <span class="material-symbols-outlined text-[18px]">lock_open</span>
                <span>Sign In &amp; Launch Portal</span>
              </button>
            </form>
          ` : `
            <!-- Register Form -->
            <form id="page-register-form" class="flex flex-col gap-3 text-xs pt-1">
              <div class="grid grid-cols-2 gap-2">
                <div class="flex flex-col gap-1">
                  <label class="font-semibold text-slate-700">Institute ID</label>
                  <input type="text" id="page-reg-inst-id" required placeholder="0002" class="bg-[#eff4ff] p-2 rounded-xl border border-slate-200">
                </div>
                <div class="flex flex-col gap-1">
                  <label class="font-semibold text-slate-700">Institution</label>
                  <input type="text" id="page-reg-institution" required value="TIET" class="bg-[#eff4ff] p-2 rounded-xl border border-slate-200">
                </div>
              </div>
              <div class="flex flex-col gap-1">
                <label class="font-semibold text-slate-700">Full Name</label>
                <input type="text" id="page-reg-fullname" required placeholder="e.g. Dr. Rajesh Sharma" class="bg-[#eff4ff] p-2 rounded-xl border border-slate-200">
              </div>
              <div class="grid grid-cols-2 gap-2">
                <div class="flex flex-col gap-1">
                  <label class="font-semibold text-slate-700">Username</label>
                  <input type="text" id="page-reg-username" required placeholder="rsharma" class="bg-[#eff4ff] p-2 rounded-xl border border-slate-200">
                </div>
                <div class="flex flex-col gap-1">
                  <label class="font-semibold text-slate-700">Department</label>
                  <select id="page-reg-department" class="bg-[#eff4ff] p-2 rounded-xl border border-slate-200 font-medium">
                    <option value="Lost & Found">Lost &amp; Found</option>
                    <option value="Academic">Academic</option>
                    <option value="Hostel">Hostel</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Financial">Financial</option>
                    <option value="Portal">Portal</option>
                    <option value="Others">Others</option>
                  </select>
                </div>
              </div>
              <div class="flex flex-col gap-1">
                <label class="font-semibold text-slate-700">Staff Email</label>
                <input type="email" id="page-reg-email" required placeholder="rsharma@thapar.edu" class="bg-[#eff4ff] p-2 rounded-xl border border-slate-200">
              </div>
              <div class="flex flex-col gap-1">
                <label class="font-semibold text-slate-700">Password</label>
                <input type="password" id="page-reg-password" required placeholder="Choose a secure password" class="bg-[#eff4ff] p-2 rounded-xl border border-slate-200">
              </div>
              <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[10px] text-slate-500">
                New staff registrations automatically join as standard Staff operators for department queues. Administrator privileges are reserved for certified institutional officers.
              </div>
              <button type="submit" id="btn-page-reg-submit" class="w-full py-2.5 bg-[#0054cd] text-white font-bold text-xs rounded-xl hover:bg-[#0040a1] transition-all shadow-md mt-1 flex items-center justify-center gap-2">
                <span class="material-symbols-outlined text-[18px]">person_add</span>
                <span>Register Staff Account</span>
              </button>
            </form>
          `}
        </div>
      </div>
    </div>
  `;
}
