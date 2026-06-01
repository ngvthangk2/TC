/**
 * FamFinance - Core Business Logic & UI Controller
 * Built by Antigravity AI
 */

// --- DATE UTILITIES (TIMEZONE-SAFE) ---
const getLocalDateString = (date = new Date()) => {
    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - (offset * 60 * 1000));
    return localDate.toISOString().split('T')[0];
};

const getLocalMonthString = (date = new Date()) => {
    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - (offset * 60 * 1000));
    return localDate.toISOString().substring(0, 7);
};

// --- CONFIGURATION CONSTANTS ---
const CATEGORIES = {
    income: [
        { id: "inc_salary", name: "💵 Lương", color: "#10b981" },
        { id: "inc_business", name: "🏬 Kinh doanh", color: "#06b6d4" },
        { id: "inc_investment", name: "📈 Đầu tư", color: "#8b5cf6" },
        { id: "inc_other", name: "🎁 Khác (Thu)", color: "#ec4899" }
    ],
    expense: [
        { id: "exp_food", name: "🍔 Ăn uống", color: "#10b981" },
        { id: "exp_bills", name: "⚡ Hóa đơn & Điện nước", color: "#06b6d4" },
        { id: "exp_transport", name: "🚗 Di chuyển & Xăng xe", color: "#f59e0b" },
        { id: "exp_shopping", name: "🛍️ Mua sắm", color: "#ec4899" },
        { id: "exp_entertainment", name: "🍿 Giải trí & Du lịch", color: "#8b5cf6" },
        { id: "exp_health", name: "🏥 Sức khỏe & Y tế", color: "#ef4444" },
        { id: "exp_education", name: "🎓 Giáo dục", color: "#3b82f6" },
        { id: "exp_other", name: "📦 Khác (Chi)", color: "#64748b" }
    ]
};

const COLOR_MAPS = {
    violet: { name: "Tím Neon", value: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)", text: "#a78bfa" },
    emerald: { name: "Xanh Lục", value: "linear-gradient(135deg, #10b981 0%, #059669 100%)", text: "#34d399" },
    rose: { name: "Hồng Đỏ", value: "linear-gradient(135deg, #f43f5e 0%, #be123c 100%)", text: "#fb7185" },
    amber: { name: "Vàng Cam", value: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)", text: "#fbbf24" },
    cyan: { name: "Xanh Băng", value: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)", text: "#22d3ee" },
    fuchsia: { name: "Tím Hồng", value: "linear-gradient(135deg, #d946ef 0%, #a21caf 100%)", text: "#f472b6" }
};

// --- INITIAL DEMO DATA ---
const DEMO_MEMBERS = [
    { id: "mem_1", name: "Bố Thắng", role: "Chủ hộ", color: "violet" },
    { id: "mem_2", name: "Mẹ Quỳnh", role: "Vợ/Chồng", color: "emerald" },
    { id: "mem_3", name: "Bé Yến Nhi", role: "Con cái", color: "rose" }
];

const DEMO_BUDGETS = {
    "exp_food": 5000000,
    "exp_bills": 3000000,
    "exp_shopping": 2500000,
    "exp_entertainment": 2000000
};

// Generates dynamic dates for demo transactions relative to current date (May 2026 or current)
const getDemoTransactions = () => {
    const today = new Date();
    const makeDate = (offsetDays) => {
        const d = new Date(today);
        d.setDate(today.getDate() - offsetDays);
        return getLocalDateString(d);
    };

    return [
        { id: "tx_1", amount: 25000000, type: "income", category: "inc_salary", description: "Lương tháng Bố Thắng", date: makeDate(20), memberId: "mem_1", method: "Chuyển khoản" },
        { id: "tx_2", amount: 18000000, type: "income", category: "inc_salary", description: "Lương tháng Mẹ Lan", date: makeDate(18), memberId: "mem_2", method: "Chuyển khoản" },
        { id: "tx_3", amount: 1850000, type: "expense", category: "exp_bills", description: "Hóa đơn điện nước gia đình", date: makeDate(16), memberId: "mem_1", method: "Chuyển khoản" },
        { id: "tx_4", amount: 2150000, type: "expense", category: "exp_food", description: "Đi siêu thị mua đồ ăn tuần", date: makeDate(13), memberId: "mem_2", method: "Thẻ tín dụng/ATM" },
        { id: "tx_5", amount: 3500000, type: "expense", category: "exp_education", description: "Học phí học vẽ & Tiếng Anh Bé Vy", date: makeDate(11), memberId: "mem_1", method: "Chuyển khoản" },
        { id: "tx_6", amount: 1200000, type: "expense", category: "exp_shopping", description: "Mua quần áo hè gia đình", date: makeDate(9), memberId: "mem_2", method: "Thẻ tín dụng/ATM" },
        { id: "tx_7", amount: 850000, type: "expense", category: "exp_transport", description: "Bố đổ xăng ô tô + mẹ đổ xăng xe máy", date: makeDate(7), memberId: "mem_1", method: "Tiền mặt" },
        { id: "tx_8", amount: 1500000, type: "expense", category: "exp_food", description: "Liên hoan ăn đồ nướng cuối tuần", date: makeDate(4), memberId: "mem_2", method: "Thẻ tín dụng/ATM" },
        { id: "tx_9", amount: 1100000, type: "expense", category: "exp_food", description: "Mua rau quả, thực phẩm sạch", date: makeDate(2), memberId: "mem_2", method: "Tiền mặt" },
        { id: "tx_10", amount: 4500000, type: "income", category: "inc_investment", description: "Cổ tức đầu tư cổ phiếu", date: makeDate(1), memberId: "mem_1", method: "Chuyển khoản" },
        { id: "tx_11", amount: 450000, type: "expense", category: "exp_entertainment", description: "Bộ đồ chơi lắp ráp lego cho Bé Vy", date: getLocalDateString(today), memberId: "mem_3", method: "Thẻ tín dụng/ATM" }
    ];
};

// --- APP CLASS MANAGER ---
class FinanceApp {
    constructor() {
        this.transactions = [];
        this.members = [];
        this.budgets = {}; // categoryId -> limitAmount
        this.currentMember = null;

        // Chart handles
        this.charts = {
            miniCashflow: null,
            cashflowTrend: null,
            categoryShare: null,
            memberComparison: null
        };

        this.init();
    }

    init() {
        this.loadState();
        this.setupHeaderDate();
        this.populateDropdowns();
        this.bindEvents();
        this.switchTab("dashboard");
        this.renderAll();
    }

    // --- STATE STORAGE ---
    loadState() {
        try {
            const initialized = localStorage.getItem("fam_initialized");
            if (initialized === "true") {
                const storedTxs = localStorage.getItem("fam_txs");
                const storedMembers = localStorage.getItem("fam_members");
                const storedBudgets = localStorage.getItem("fam_budgets");

                this.transactions = storedTxs ? JSON.parse(storedTxs) : [];
                this.members = storedMembers ? JSON.parse(storedMembers) : [...DEMO_MEMBERS];
                this.budgets = storedBudgets ? JSON.parse(storedBudgets) : {};

                const activeId = localStorage.getItem("fam_active_member_id");
                this.currentMember = this.members.find(m => m.id === activeId) || this.members[0];
            } else {
                // Load Demo Data if first time
                this.loadDemoData(false);
            }
        } catch (error) {
            console.error("Error loading state from localStorage:", error);
            this.loadDemoData(false);
        }
    }

    saveState() {
        try {
            localStorage.setItem("fam_initialized", "true");
            localStorage.setItem("fam_txs", JSON.stringify(this.transactions));
            localStorage.setItem("fam_members", JSON.stringify(this.members));
            localStorage.setItem("fam_budgets", JSON.stringify(this.budgets));
            if (this.currentMember) {
                localStorage.setItem("fam_active_member_id", this.currentMember.id);
            }
        } catch (error) {
            console.error("Error saving state to localStorage:", error);
        }
    }

    loadDemoData(shouldRender = true) {
        this.members = [...DEMO_MEMBERS];
        this.budgets = { ...DEMO_BUDGETS };
        this.transactions = getDemoTransactions();
        this.currentMember = this.members[0];
        this.saveState();

        if (shouldRender) {
            this.populateDropdowns();
            this.renderAll();
            alert("Đã nạp dữ liệu mô phỏng thành công! Hãy kiểm tra các tab chức năng.");
        }
    }

    resetState() {
        if (confirm("Cảnh báo: Bạn có chắc chắn muốn XÓA TOÀN BỘ dữ liệu? Hành động này không thể khôi phục.")) {
            this.transactions = [];
            this.budgets = {};
            this.members = [{ id: "mem_default", name: "Thành viên 1", role: "Chủ hộ", color: "violet" }];
            this.currentMember = this.members[0];
            this.saveState();

            this.populateDropdowns();
            this.renderAll();
            alert("Đã đặt lại ứng dụng về trạng thái ban đầu.");
        }
    }

    // --- UI HELPERS ---
    setupHeaderDate() {
        const today = new Date();
        const days = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
        const dayName = days[today.getDay()];
        const formattedDate = `${dayName}, Ngày ${today.getDate()} Tháng ${today.getMonth() + 1}, Năm ${today.getFullYear()}`;
        document.getElementById("today-date").innerText = formattedDate;

        // Custom hours greeting
        const hrs = today.getHours();
        let greeting = "Chào buổi tối, Gia đình!";
        if (hrs < 12) greeting = "Chào buổi sáng, Gia đình!";
        else if (hrs < 18) greeting = "Chào buổi chiều, Gia đình!";
        document.getElementById("greeting").innerText = greeting;
    }

    populateDropdowns() {
        // Quick Category select
        const quickCatSelect = document.getElementById("quick-category");
        const txCatSelect = document.getElementById("tx-category");
        const budgetCatSelect = document.getElementById("budget-category");
        const filterCatSelect = document.getElementById("filter-category");

        // Clear existing
        quickCatSelect.innerHTML = "";
        txCatSelect.innerHTML = "";
        budgetCatSelect.innerHTML = "";
        filterCatSelect.innerHTML = '<option value="all">Tất cả danh mục</option>';

        // Populate Expense options first in quick selects
        const allCats = [...CATEGORIES.income, ...CATEGORIES.expense];

        // Grouped options for form selects
        const buildOptionsHtml = (type) => {
            const label = type === "income" ? "KHOẢN THU" : "KHOẢN CHI";
            let html = `<optgroup label="${label}">`;
            CATEGORIES[type].forEach(cat => {
                html += `<option value="${cat.id}">${cat.name}</option>`;
            });
            html += `</optgroup>`;
            return html;
        };

        quickCatSelect.innerHTML = buildOptionsHtml("expense") + buildOptionsHtml("income");
        txCatSelect.innerHTML = buildOptionsHtml("expense") + buildOptionsHtml("income");

        // Budget only takes expense categories
        CATEGORIES.expense.forEach(cat => {
            budgetCatSelect.innerHTML += `<option value="${cat.id}">${cat.name}</option>`;
        });

        // Filter category dropdown
        allCats.forEach(cat => {
            filterCatSelect.innerHTML += `<option value="${cat.id}">${cat.name}</option>`;
        });

        // Members dropdowns
        const activeMemberSelect = document.getElementById("active-member-select");
        const txMemberSelect = document.getElementById("tx-member");
        const filterMemberSelect = document.getElementById("filter-member");

        activeMemberSelect.innerHTML = "";
        txMemberSelect.innerHTML = "";
        filterMemberSelect.innerHTML = '<option value="all">Cả gia đình</option>';

        this.members.forEach(member => {
            const activeAttr = this.currentMember && this.currentMember.id === member.id ? "selected" : "";
            activeMemberSelect.innerHTML += `<option value="${member.id}" ${activeAttr}>${member.name} (${member.role})</option>`;
            txMemberSelect.innerHTML += `<option value="${member.id}">${member.name}</option>`;
            filterMemberSelect.innerHTML += `<option value="${member.id}">${member.name}</option>`;
        });
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount).replace(/\s?₫/, 'đ');
    }

    getCategoryObj(catId) {
        return CATEGORIES.income.find(c => c.id === catId) || CATEGORIES.expense.find(c => c.id === catId);
    }

    getMemberObj(memId) {
        return this.members.find(m => m.id === memId) || { name: "Vô danh", color: "violet", role: "Khác" };
    }

    // --- TAB INTERFACES ---
    switchTab(tabId) {
        // Toggle Nav Items
        document.querySelectorAll(".nav-item").forEach(item => {
            if (item.dataset.tab === tabId) {
                item.classList.add("active");
            } else {
                item.classList.remove("active");
            }
        });

        // Toggle Sections
        document.querySelectorAll(".tab-pane").forEach(pane => {
            if (pane.id === `tab-${tabId}`) {
                pane.classList.add("active");
            } else {
                pane.classList.remove("active");
            }
        });

        // Specific actions on tab loaded
        if (tabId === "reports") {
            setTimeout(() => this.renderReports(), 50);
        } else if (tabId === "dashboard") {
            setTimeout(() => this.renderDashboardCharts(), 50);
        }
    }

    // --- EVENT BINDINGS ---
    bindEvents() {
        const self = this;

        // Nav clicks
        document.querySelectorAll(".nav-item").forEach(item => {
            item.addEventListener("click", (e) => {
                e.preventDefault();
                self.switchTab(item.dataset.tab);
            });
        });

        // Header active member change
        document.getElementById("active-member-select").addEventListener("change", (e) => {
            const memId = e.target.value;
            self.currentMember = self.members.find(m => m.id === memId);
            self.saveState();
            self.renderSidebarProfile();
        });

        // Quick add form submission
        document.getElementById("quick-add-form").addEventListener("submit", (e) => {
            e.preventDefault();
            const amount = parseFloat(document.getElementById("quick-amount").value);
            const category = document.getElementById("quick-category").value;
            const description = document.getElementById("quick-description").value.trim() || self.getCategoryObj(category).name.substring(3);
            const type = document.querySelector('input[name="quick-type"]:checked').value;
            const date = getLocalDateString();

            const newTx = {
                id: "tx_" + Date.now(),
                amount,
                type,
                category,
                description,
                date,
                memberId: self.currentMember ? self.currentMember.id : self.members[0].id,
                method: "Tiền mặt"
            };

            self.transactions.unshift(newTx);
            self.saveState();
            self.renderAll();

            // Reset inputs
            document.getElementById("quick-amount").value = "";
            document.getElementById("quick-description").value = "";

            // Visual feedback
            alert("Đã ghi chép giao dịch thành công!");
        });

        // Modals management
        const setupModal = (triggerId, modalId, closeClass, cancelId) => {
            const trigger = document.getElementById(triggerId);
            const modal = document.getElementById(modalId);
            const closeBtn = modal.querySelector("." + closeClass);
            const cancelBtn = document.getElementById(cancelId);

            if (trigger) {
                trigger.addEventListener("click", () => modal.classList.add("show"));
            }
            if (closeBtn) {
                closeBtn.addEventListener("click", () => modal.classList.remove("show"));
            }
            if (cancelBtn) {
                cancelBtn.addEventListener("click", () => modal.classList.remove("show"));
            }

            // Close on backdrop click
            modal.addEventListener("click", (e) => {
                if (e.target === modal) modal.classList.remove("show");
            });
        };

        setupModal("btn-quick-add-trigger", "tx-modal", "btn-close", "btn-tx-modal-cancel");
        setupModal("btn-add-tx-trigger", "tx-modal", "btn-close", "btn-tx-modal-cancel");
        setupModal("btn-add-member-trigger", "member-modal", "btn-close", "btn-member-modal-cancel");
        setupModal("btn-budget-setup-trigger", "budget-modal", "btn-close", "btn-budget-modal-cancel");

        // When "Thêm Giao Dịch Mới" triggered, make sure modal is empty
        document.getElementById("btn-add-tx-trigger").addEventListener("click", () => {
            document.getElementById("tx-form").reset();
            document.getElementById("tx-edit-id").value = "";
            document.getElementById("tx-modal-title").innerText = "Ghi Nhận Giao Dịch";
            document.getElementById("tx-date").value = getLocalDateString();
        });

        // Save Transaction Modal Form
        document.getElementById("tx-form").addEventListener("submit", (e) => {
            e.preventDefault();
            const editId = document.getElementById("tx-edit-id").value;
            const amount = parseFloat(document.getElementById("tx-amount").value);
            const date = document.getElementById("tx-date").value;
            const category = document.getElementById("tx-category").value;
            const memberId = document.getElementById("tx-member").value;
            const method = document.getElementById("tx-method").value;
            const description = document.getElementById("tx-description").value.trim() || self.getCategoryObj(category).name.substring(3);
            const type = document.querySelector('input[name="tx-type"]:checked').value;

            if (editId) {
                // Edit mode
                const idx = self.transactions.findIndex(t => t.id === editId);
                if (idx !== -1) {
                    self.transactions[idx] = {
                        ...self.transactions[idx],
                        amount, date, category, memberId, method, description, type
                    };
                }
            } else {
                // Add mode
                const newTx = {
                    id: "tx_" + Date.now(),
                    amount, type, category, description, date, memberId, method
                };
                self.transactions.unshift(newTx);
            }

            self.saveState();
            self.renderAll();
            document.getElementById("tx-modal").classList.remove("show");
        });

        // Add / Edit Member Form Submission
        document.getElementById("member-form").addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("member-name").value.trim();
            const role = document.getElementById("member-role").value;
            const color = document.querySelector('input[name="member-color"]:checked').value;

            const newMember = {
                id: "mem_" + Date.now(),
                name,
                role,
                color
            };

            self.members.push(newMember);
            self.saveState();
            self.populateDropdowns();
            self.renderAll();

            document.getElementById("member-modal").classList.remove("show");
            document.getElementById("member-form").reset();
        });

        // Budget Form Submission
        document.getElementById("budget-form").addEventListener("submit", (e) => {
            e.preventDefault();
            const category = document.getElementById("budget-category").value;
            const amount = parseFloat(document.getElementById("budget-amount").value);

            self.budgets[category] = amount;
            self.saveState();
            self.renderAll();

            document.getElementById("budget-modal").classList.remove("show");
            document.getElementById("budget-form").reset();
        });

        // Filters in Transactions tab
        ["filter-search", "filter-type", "filter-category", "filter-member", "filter-time"].forEach(id => {
            document.getElementById(id).addEventListener("input", () => self.renderTransactionsList());
        });

        // Settings actions
        document.getElementById("btn-load-demo").addEventListener("click", () => self.loadDemoData(true));
        document.getElementById("btn-reset-app").addEventListener("click", () => self.resetState());

        // Navigation jumps from Dashboard clicks
        document.getElementById("view-all-txs-btn").addEventListener("click", () => self.switchTab("transactions"));
        document.getElementById("view-all-budgets-btn").addEventListener("click", () => self.switchTab("budgets"));

        // Backup Export JSON
        document.getElementById("btn-export-json").addEventListener("click", () => {
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
                transactions: self.transactions,
                members: self.members,
                budgets: self.budgets
            }));
            const downloadAnchor = document.createElement('a');
            downloadAnchor.setAttribute("href", dataStr);
            downloadAnchor.setAttribute("download", `FamFinance_Backup_${getLocalDateString()}.json`);
            document.body.appendChild(downloadAnchor);
            downloadAnchor.click();
            downloadAnchor.remove();
        });

        // Export CSV
        document.getElementById("btn-export-csv").addEventListener("click", () => {
            let csvContent = "data:text/csv;charset=utf-8,\uFEFF"; // Include BOM for Vietnamese Excel support
            csvContent += "Ngày,Người thực hiện,Loại,Danh mục,Mô tả,Phương thức,Số tiền\n";

            self.transactions.forEach(t => {
                const mem = self.getMemberObj(t.memberId).name;
                const typeText = t.type === "income" ? "Thu nhập" : "Chi tiêu";
                const cat = self.getCategoryObj(t.category).name.substring(3);
                csvContent += `"${t.date}","${mem}","${typeText}","${cat}","${t.description}","${t.method}",${t.amount}\n`;
            });

            const encodedUri = encodeURI(csvContent);
            const downloadAnchor = document.createElement('a');
            downloadAnchor.setAttribute("href", encodedUri);
            downloadAnchor.setAttribute("download", `BaoCaoTaiChinh_GiaDinh_${getLocalDateString()}.csv`);
            document.body.appendChild(downloadAnchor);
            downloadAnchor.click();
            downloadAnchor.remove();
        });

        // Import file select
        const fileInput = document.getElementById("import-json-file");
        const fileNameSpan = document.getElementById("import-file-name");
        const confirmImportBtn = document.getElementById("btn-import-confirm");

        fileInput.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (file) {
                fileNameSpan.innerText = file.name;
                confirmImportBtn.classList.remove("hidden");
            } else {
                fileNameSpan.innerText = "Chưa chọn file";
                confirmImportBtn.classList.add("hidden");
            }
        });

        confirmImportBtn.addEventListener("click", () => {
            const file = fileInput.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function (e) {
                try {
                    const parsed = JSON.parse(e.target.result);
                    if (parsed.transactions && parsed.members && parsed.budgets) {
                        self.transactions = parsed.transactions;
                        self.members = parsed.members;
                        self.budgets = parsed.budgets;
                        self.currentMember = self.members[0];
                        self.saveState();

                        self.populateDropdowns();
                        self.renderAll();

                        alert("Nhập dữ liệu thành công!");
                        fileNameSpan.innerText = "Chưa chọn file";
                        fileInput.value = "";
                        confirmImportBtn.classList.add("hidden");
                    } else {
                        alert("Cấu trúc file sao lưu JSON không hợp lệ.");
                    }
                } catch (err) {
                    alert("Lỗi khi đọc file: " + err.message);
                }
            };
            reader.readAsText(file);
        });
    }

    // --- MAIN RENDERERS ---
    renderAll() {
        this.renderSidebarProfile();
        this.renderStats();
        this.renderRecentTransactions();
        this.renderBudgetSummaries();
        this.renderTransactionsList();
        this.renderBudgetsTab();
        this.renderSettingsMembers();
        this.renderDashboardCharts();
        this.renderReports();
    }

    renderSidebarProfile() {
        if (!this.currentMember) return;

        const avatar = document.getElementById("current-user-avatar");
        const name = document.getElementById("current-user-name");

        avatar.innerText = this.currentMember.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

        const colScheme = COLOR_MAPS[this.currentMember.color] || COLOR_MAPS.violet;
        avatar.style.background = colScheme.value;
        avatar.style.boxShadow = `0 0 15px ${colScheme.text}66`;

        name.innerText = this.currentMember.name;
    }

    renderStats() {
        const today = new Date();
        const thisMonthStr = getLocalMonthString(today); // YYYY-MM
        const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        const lastMonthStr = getLocalMonthString(lastMonth);

        let totalIncome = 0;
        let totalExpense = 0;
        let lastMonthIncome = 0;
        let lastMonthExpense = 0;

        this.transactions.forEach(t => {
            const txMonth = t.date.substring(0, 7);
            if (t.type === "income") {
                if (txMonth === thisMonthStr) totalIncome += t.amount;
                else if (txMonth === lastMonthStr) lastMonthIncome += t.amount;
            } else {
                if (txMonth === thisMonthStr) totalExpense += t.amount;
                else if (txMonth === lastMonthStr) lastMonthExpense += t.amount;
            }
        });

        // Compute total accumulated balance across all time
        let accumulatedBalance = 0;
        this.transactions.forEach(t => {
            if (t.type === "income") accumulatedBalance += t.amount;
            else accumulatedBalance -= t.amount;
        });

        // Calculate budget limits total vs actual expenses
        let totalBudgetLimit = 0;
        Object.keys(this.budgets).forEach(catId => {
            totalBudgetLimit += this.budgets[catId];
        });

        let remainingBudget = totalBudgetLimit - totalExpense;
        if (remainingBudget < 0) remainingBudget = 0;

        // Render Values
        document.getElementById("dashboard-balance").innerText = this.formatCurrency(accumulatedBalance);
        document.getElementById("dashboard-income").innerText = this.formatCurrency(totalIncome);
        document.getElementById("dashboard-expense").innerText = this.formatCurrency(totalExpense);
        document.getElementById("dashboard-budget").innerText = this.formatCurrency(remainingBudget);

        // Subtext percentages relative to last month
        const computeSubtext = (current, last, elId, isExpense = false) => {
            const el = document.getElementById(elId);
            if (last === 0) {
                el.innerText = "Chưa có dữ liệu tháng trước";
                el.className = "stat-change info";
                return;
            }

            const pct = Math.round(((current - last) / last) * 100);
            if (pct > 0) {
                el.innerText = `+${pct}% so với tháng trước`;
                el.className = isExpense ? "stat-change negative" : "stat-change positive";
            } else if (pct < 0) {
                el.innerText = `${pct}% so với tháng trước`;
                el.className = isExpense ? "stat-change positive" : "stat-change negative";
            } else {
                el.innerText = "0% thay đổi so với tháng trước";
                el.className = "stat-change info";
            }
        };

        computeSubtext(totalIncome, lastMonthIncome, "dashboard-income-sub", false);
        computeSubtext(totalExpense, lastMonthExpense, "dashboard-expense-sub", true);

        // Budget subtext
        const budgetSub = document.getElementById("dashboard-budget-sub");
        if (totalBudgetLimit === 0) {
            budgetSub.innerText = "Chưa thiết lập ngân sách";
            budgetSub.className = "stat-change info";
        } else {
            const burnPct = Math.round((totalExpense / totalBudgetLimit) * 100);
            budgetSub.innerText = `Đã chi tiêu ${burnPct}% tổng ngân sách`;
            if (burnPct >= 100) budgetSub.className = "stat-change negative";
            else if (burnPct >= 80) budgetSub.className = "stat-change warning";
            else budgetSub.className = "stat-change positive";
        }
    }

    renderRecentTransactions() {
        const listContainer = document.getElementById("dashboard-recent-list");
        listContainer.innerHTML = "";

        const recents = this.transactions.slice(0, 5);

        if (recents.length === 0) {
            listContainer.innerHTML = `<p class="text-center" style="color:var(--text-muted); padding:2rem 0;">Chưa có giao dịch nào.</p>`;
            return;
        }

        recents.forEach(t => {
            const cat = this.getCategoryObj(t.category);
            const mem = this.getMemberObj(t.memberId);
            const prefix = t.type === "income" ? "+" : "-";
            const valClass = t.type === "income" ? "text-emerald" : "text-rose";
            const bgGradient = COLOR_MAPS[mem.color] ? COLOR_MAPS[mem.color].value : COLOR_MAPS.violet.value;
            const initials = mem.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

            listContainer.innerHTML += `
                <div class="tx-item-compact">
                    <div class="tx-item-avatar" style="background:${bgGradient};">${initials}</div>
                    <div class="tx-item-info">
                        <p class="tx-item-desc">${t.description}</p>
                        <div class="tx-item-meta">
                            <span class="tx-category-tag" style="background:${cat.color}18; color:${cat.color}">${cat.name.substring(3)}</span>
                            <span>•</span>
                            <span>${t.date}</span>
                        </div>
                    </div>
                    <div class="tx-item-value ${valClass}">${prefix}${this.formatCurrency(t.amount)}</div>
                </div>
            `;
        });
    }

    renderBudgetSummaries() {
        const listContainer = document.getElementById("dashboard-budget-list");
        listContainer.innerHTML = "";

        const activeBudgetsKeys = Object.keys(this.budgets);

        if (activeBudgetsKeys.length === 0) {
            listContainer.innerHTML = `<p class="text-center" style="color:var(--text-muted); padding:2rem 0;">Chưa có hạn mức nào được thiết lập.</p>`;
            return;
        }

        const today = new Date();
        const thisMonthStr = getLocalMonthString(today);

        // Limit to first 3 budgets for the dashboard widget
        activeBudgetsKeys.slice(0, 3).forEach(catId => {
            const limit = this.budgets[catId];
            const cat = this.getCategoryObj(catId);

            // Calculate spent for this category this month
            let spent = 0;
            this.transactions.forEach(t => {
                if (t.category === catId && t.date.substring(0, 7) === thisMonthStr && t.type === "expense") {
                    spent += t.amount;
                }
            });

            const pct = Math.min(Math.round((spent / limit) * 100), 100);
            let glowClass = "bg-emerald-glow";
            if (pct >= 100) glowClass = "bg-rose-glow";
            else if (pct >= 80) glowClass = "bg-amber-glow";

            listContainer.innerHTML += `
                <div class="budget-progress-item">
                    <div class="budget-progress-header">
                        <span class="budget-progress-name">${cat.name}</span>
                        <span class="budget-progress-limits">${this.formatCurrency(spent)} / ${this.formatCurrency(limit)} (${pct}%)</span>
                    </div>
                    <div class="progress-track">
                        <div class="progress-fill ${glowClass}" style="width: ${pct}%"></div>
                    </div>
                </div>
            `;
        });
    }

    renderTransactionsList() {
        const tbody = document.getElementById("transactions-tbody");
        const emptyState = document.getElementById("tx-empty-state");
        tbody.innerHTML = "";

        // Get filter values
        const search = document.getElementById("filter-search").value.toLowerCase();
        const type = document.getElementById("filter-type").value;
        const category = document.getElementById("filter-category").value;
        const member = document.getElementById("filter-member").value;
        const timeRange = document.getElementById("filter-time").value;

        // Date bounds
        const today = new Date();
        let startDate = null;

        if (timeRange === "this-month") {
            startDate = new Date(today.getFullYear(), today.getMonth(), 1);
        } else if (timeRange === "last-month") {
            startDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
            var endDate = new Date(today.getFullYear(), today.getMonth(), 0);
        } else if (timeRange === "last-30-days") {
            startDate = new Date(today);
            startDate.setDate(today.getDate() - 30);
        }

        const filteredTxs = this.transactions.filter(t => {
            // Search filter
            if (search && !t.description.toLowerCase().includes(search)) return false;
            // Type filter
            if (type !== "all" && t.type !== type) return false;
            // Category filter
            if (category !== "all" && t.category !== category) return false;
            // Member filter
            if (member !== "all" && t.memberId !== member) return false;
            // Time range filter
            if (startDate) {
                const txDate = new Date(t.date);
                if (txDate < startDate) return false;
                if (timeRange === "last-month" && txDate > endDate) return false;
            }
            return true;
        });

        if (filteredTxs.length === 0) {
            emptyState.classList.remove("hidden");
            return;
        }

        emptyState.classList.add("hidden");

        filteredTxs.forEach(t => {
            const cat = this.getCategoryObj(t.category);
            const mem = this.getMemberObj(t.memberId);
            const valClass = t.type === "income" ? "text-emerald" : "text-rose";
            const prefix = t.type === "income" ? "+" : "-";
            const initials = mem.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
            const bgGradient = COLOR_MAPS[mem.color] ? COLOR_MAPS[mem.color].value : COLOR_MAPS.violet.value;

            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${t.date}</td>
                <td>
                    <div class="table-member-cell">
                        <div class="table-avatar" style="background:${bgGradient};">${initials}</div>
                        <span>${mem.name}</span>
                    </div>
                </td>
                <td>
                    <span class="tx-category-tag" style="background:${cat.color}15; color:${cat.color}">${cat.name}</span>
                </td>
                <td>${t.description}</td>
                <td><small>${t.method || "Tiền mặt"}</small></td>
                <td class="text-right bold ${valClass}">${prefix}${this.formatCurrency(t.amount)}</td>
                <td>
                    <div class="table-action-btns">
                        <button class="btn-icon-only edit" title="Sửa giao dịch" data-id="${t.id}">
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                        </button>
                        <button class="btn-icon-only delete" title="Xóa giao dịch" data-id="${t.id}">
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                        </button>
                    </div>
                </td>
            `;

            // Bind click to Edit button
            tr.querySelector(".edit").addEventListener("click", () => {
                const txId = tr.querySelector(".edit").dataset.id;
                this.openEditTxModal(txId);
            });

            // Bind click to Delete button
            tr.querySelector(".delete").addEventListener("click", () => {
                const txId = tr.querySelector(".delete").dataset.id;
                this.deleteTransaction(txId);
            });

            tbody.appendChild(tr);
        });
    }

    openEditTxModal(txId) {
        const tx = this.transactions.find(t => t.id === txId);
        if (!tx) return;

        document.getElementById("tx-edit-id").value = tx.id;
        document.getElementById("tx-amount").value = tx.amount;
        document.getElementById("tx-date").value = tx.date;
        document.getElementById("tx-category").value = tx.category;
        document.getElementById("tx-member").value = tx.memberId;
        document.getElementById("tx-method").value = tx.method || "Tiền mặt";
        document.getElementById("tx-description").value = tx.description;

        if (tx.type === "income") {
            document.getElementById("tx-type-income").checked = true;
        } else {
            document.getElementById("tx-type-expense").checked = true;
        }

        document.getElementById("tx-modal-title").innerText = "Chỉnh Sửa Giao Dịch";
        document.getElementById("tx-modal").classList.add("show");
    }

    deleteTransaction(txId) {
        if (confirm("Bạn có chắc chắn muốn xóa giao dịch này?")) {
            this.transactions = this.transactions.filter(t => t.id !== txId);
            this.saveState();
            this.renderAll();
        }
    }

    renderBudgetsTab() {
        const grid = document.getElementById("budgets-full-grid");
        grid.innerHTML = "";

        const today = new Date();
        const thisMonthStr = getLocalMonthString(today);

        CATEGORIES.expense.forEach(cat => {
            const limit = this.budgets[cat.id] || 0;

            // Calculate spent
            let spent = 0;
            this.transactions.forEach(t => {
                if (t.category === cat.id && t.date.substring(0, 7) === thisMonthStr && t.type === "expense") {
                    spent += t.amount;
                }
            });

            const hasLimit = limit > 0;
            const pct = hasLimit ? Math.min(Math.round((spent / limit) * 100), 100) : 0;

            let statusText = "Chưa cài đặt";
            let statusColor = "rgba(255, 255, 255, 0.4)";
            let bgGlow = "rgba(255, 255, 255, 0.05)";
            let progressColor = "rgba(255, 255, 255, 0.05)";

            if (hasLimit) {
                if (spent > limit) {
                    statusText = "⚠️ Vượt hạn mức";
                    statusColor = "var(--rose)";
                    bgGlow = "var(--rose-glow)";
                    progressColor = "var(--rose-grad)";
                } else if (pct >= 80) {
                    statusText = "⚡ Cận hạn mức";
                    statusColor = "var(--amber)";
                    bgGlow = "var(--amber-glow)";
                    progressColor = "var(--amber-grad)";
                } else {
                    statusText = "✓ An toàn";
                    statusColor = "var(--emerald)";
                    bgGlow = "var(--emerald-glow)";
                    progressColor = "var(--emerald-grad)";
                }
            }

            const card = document.createElement("div");
            card.className = "budget-master-card";
            card.innerHTML = `
                <div class="budget-card-info">
                    <div class="budget-cat-icon" style="color:${cat.color};">${cat.name.substring(0, 2)}</div>
                    <div class="budget-cat-title">
                        <h3>${cat.name}</h3>
                        <p>${hasLimit ? `Hạn mức: ${this.formatCurrency(limit)}` : "Chưa đặt ngân sách"}</p>
                    </div>
                </div>
                
                <div class="budget-card-stats">
                    <span class="spent-label" style="color:${spent > limit ? 'var(--rose)' : 'white'}">Đã chi: ${this.formatCurrency(spent)}</span>
                    <span class="limit-label">${hasLimit ? `${pct}%` : "0%"}</span>
                </div>
                
                <div class="progress-track">
                    <div class="progress-fill" style="width: ${hasLimit ? pct : 0}%; background: ${progressColor}"></div>
                </div>
                
                ${hasLimit ? `<span class="budget-card-alert-badge" style="background:${statusColor}18; color:${statusColor}">${statusText}</span>` : ""}
            `;
            grid.appendChild(card);
        });
    }

    renderSettingsMembers() {
        const container = document.getElementById("settings-members-list");
        container.innerHTML = "";

        this.members.forEach(mem => {
            const bgGradient = COLOR_MAPS[mem.color] ? COLOR_MAPS[mem.color].value : COLOR_MAPS.violet.value;
            const textCol = COLOR_MAPS[mem.color] ? COLOR_MAPS[mem.color].text : COLOR_MAPS.violet.text;
            const initials = mem.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

            // Calculate total expenses and income for this member
            let totalContribution = 0;
            let totalSpend = 0;

            this.transactions.forEach(t => {
                if (t.memberId === mem.id) {
                    if (t.type === "income") totalContribution += t.amount;
                    else totalSpend += t.amount;
                }
            });

            const card = document.createElement("div");
            card.className = "member-card";
            card.innerHTML = `
                <div class="member-card-avatar" style="background:${bgGradient}">${initials}</div>
                <div class="member-card-details">
                    <h4>${mem.name}</h4>
                    <p style="color:${textCol}">${mem.role}</p>
                </div>
                <div class="member-card-stats">
                    <div class="member-stat-row">Đóng góp: <strong>${this.formatCurrency(totalContribution)}</strong></div>
                    <div class="member-stat-row">Đã tiêu: <strong>${this.formatCurrency(totalSpend)}</strong></div>
                </div>
                ${this.members.length > 1 ? `
                <div class="member-card-actions">
                    <button class="btn-icon-only delete btn-delete-member" data-id="${mem.id}" title="Xóa thành viên">
                        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>` : ""}
            `;

            // Delete member logic
            const delBtn = card.querySelector(".btn-delete-member");
            if (delBtn) {
                delBtn.addEventListener("click", () => {
                    const memId = delBtn.dataset.id;
                    if (confirm("Nếu xóa thành viên, các giao dịch liên quan sẽ bị ẩn hoặc chuyển sang Vô Danh. Bạn chắc chắn muốn xóa?")) {
                        // Check if delete target is currently active selector
                        if (self.currentMember && self.currentMember.id === memId) {
                            self.currentMember = self.members.find(m => m.id !== memId);
                        }
                        self.members = self.members.filter(m => m.id !== memId);
                        self.saveState();
                        self.populateDropdowns();
                        self.renderAll();
                    }
                });
            }

            container.appendChild(card);
        });
    }

    // --- CHART.JS GRAPHICS ---
    renderDashboardCharts() {
        const ctx = document.getElementById("miniCashflowChart").getContext("2d");

        // Destruct previous instance
        if (this.charts.miniCashflow) {
            this.charts.miniCashflow.destroy();
        }

        // Get cashflow trend coordinates (last 7 days for the dashboard)
        const days = [];
        const incomes = [];
        const expenses = [];

        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = getLocalDateString(d);
            days.push(d.getDate() + "/" + (d.getMonth() + 1));

            let dailyInc = 0;
            let dailyExp = 0;

            this.transactions.forEach(t => {
                if (t.date === dateStr) {
                    if (t.type === "income") dailyInc += t.amount;
                    else dailyExp += t.amount;
                }
            });

            incomes.push(dailyInc);
            expenses.push(dailyExp);
        }

        // Configure smooth Chart.js instance matching Midnight style
        this.charts.miniCashflow = new Chart(ctx, {
            type: 'line',
            data: {
                labels: days,
                datasets: [
                    {
                        label: 'Thu nhập',
                        data: incomes,
                        borderColor: '#10b981',
                        borderWidth: 3,
                        backgroundColor: 'rgba(16, 185, 129, 0.05)',
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#10b981',
                        pointBorderColor: 'rgba(255,255,255,0.8)'
                    },
                    {
                        label: 'Chi tiêu',
                        data: expenses,
                        borderColor: '#f43f5e',
                        borderWidth: 3,
                        backgroundColor: 'rgba(244, 63, 94, 0.05)',
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#f43f5e',
                        pointBorderColor: 'rgba(255,255,255,0.8)'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#94a3b8',
                            font: { family: 'Plus Jakarta Sans', weight: '600' }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(15, 21, 36, 0.85)',
                        titleColor: '#fff',
                        bodyColor: '#cbd5e1',
                        borderColor: 'rgba(255,255,255,0.1)',
                        borderWidth: 1,
                        padding: 10,
                        bodyFont: { family: 'Plus Jakarta Sans' },
                        titleFont: { family: 'Outfit', weight: 'bold' }
                    }
                },
                scales: {
                    x: {
                        grid: { color: 'rgba(255,255,255,0.03)' },
                        ticks: { color: '#64748b', font: { family: 'Plus Jakarta Sans' } }
                    },
                    y: {
                        grid: { color: 'rgba(255,255,255,0.03)' },
                        ticks: {
                            color: '#64748b',
                            font: { family: 'Plus Jakarta Sans' },
                            callback: function (value) {
                                return value >= 1000000 ? (value / 1000000) + 'M' : value >= 1000 ? (value / 1000) + 'k' : value;
                            }
                        }
                    }
                }
            }
        });
    }

    renderReports() {
        const period = document.getElementById("report-period-select").value;
        const today = new Date();
        let startDate = null;

        if (period === "this-month") {
            startDate = new Date(today.getFullYear(), today.getMonth(), 1);
        } else if (period === "last-month") {
            startDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
            var endDate = new Date(today.getFullYear(), today.getMonth(), 0);
        } else if (period === "last-3-months") {
            startDate = new Date(today);
            startDate.setMonth(today.getMonth() - 3);
        }

        const reportTxs = this.transactions.filter(t => {
            if (startDate) {
                const txDate = new Date(t.date);
                if (txDate < startDate) return false;
                if (period === "last-month" && txDate > endDate) return false;
            }
            return true;
        });

        // Report 1: LINE CHART Cashflow trend
        this.renderReportsCashflowChart(reportTxs, period);

        // Report 2: DOUGHNUT CHART Category share
        this.renderReportsCategoryChart(reportTxs);

        // Report 3: BAR CHART Member comparison
        this.renderReportsMemberChart(reportTxs);
    }

    renderReportsCashflowChart(txs, period) {
        const ctx = document.getElementById("chartCashflowTrend").getContext("2d");
        if (this.charts.cashflowTrend) this.charts.cashflowTrend.destroy();

        // Let's plot dates or groupings depending on period
        let labels = [];
        let incomeData = [];
        let expenseData = [];

        // Build data arrays based on distinct dates in the dataset, sorted chronologically
        const datesMap = {};
        txs.forEach(t => {
            if (!datesMap[t.date]) datesMap[t.date] = { income: 0, expense: 0 };
            datesMap[t.date][t.type] += t.amount;
        });

        const sortedDates = Object.keys(datesMap).sort();

        if (sortedDates.length === 0) {
            labels = ["Không có dữ liệu"];
            incomeData = [0];
            expenseData = [0];
        } else {
            labels = sortedDates.map(d => {
                const parts = d.split('-');
                return parts[2] + "/" + parts[1];
            });
            incomeData = sortedDates.map(d => datesMap[d].income);
            expenseData = sortedDates.map(d => datesMap[d].expense);
        }

        this.charts.cashflowTrend = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Tổng Thu',
                        data: incomeData,
                        borderColor: '#10b981',
                        borderWidth: 3,
                        backgroundColor: 'rgba(16, 185, 129, 0.05)',
                        fill: true,
                        tension: 0.35,
                        pointRadius: labels.length > 20 ? 0 : 3
                    },
                    {
                        label: 'Tổng Chi',
                        data: expenseData,
                        borderColor: '#f43f5e',
                        borderWidth: 3,
                        backgroundColor: 'rgba(244, 63, 94, 0.05)',
                        fill: true,
                        tension: 0.35,
                        pointRadius: labels.length > 20 ? 0 : 3
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { labels: { color: '#94a3b8', font: { family: 'Plus Jakarta Sans', weight: '600' } } }
                },
                scales: {
                    x: { grid: { color: 'rgba(255,255,255,0.02)' }, ticks: { color: '#64748b' } },
                    y: { grid: { color: 'rgba(255,255,255,0.02)' }, ticks: { color: '#64748b' } }
                }
            }
        });
    }

    renderReportsCategoryChart(txs) {
        const ctx = document.getElementById("chartCategoryShare").getContext("2d");
        if (this.charts.categoryShare) this.charts.categoryShare.destroy();

        // Calculate expenses only grouped by Category
        const catTotals = {};
        CATEGORIES.expense.forEach(c => catTotals[c.id] = 0);

        txs.forEach(t => {
            if (t.type === "expense") {
                if (catTotals[t.category] !== undefined) {
                    catTotals[t.category] += t.amount;
                } else {
                    catTotals["exp_other"] = (catTotals["exp_other"] || 0) + t.amount;
                }
            }
        });

        // Filter categories with total spending > 0
        const activeLabels = [];
        const activeData = [];
        const activeColors = [];

        CATEGORIES.expense.forEach(cat => {
            const val = catTotals[cat.id];
            if (val > 0) {
                activeLabels.push(cat.name.substring(3));
                activeData.push(val);
                activeColors.push(cat.color);
            }
        });

        if (activeData.length === 0) {
            activeLabels.push("Chưa phát sinh chi tiêu");
            activeData.push(1);
            activeColors.push("rgba(255, 255, 255, 0.05)");
        }

        this.charts.categoryShare = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: activeLabels,
                datasets: [{
                    data: activeData,
                    backgroundColor: activeColors,
                    borderWidth: 1,
                    borderColor: 'rgba(13, 17, 31, 0.8)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '65%',
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            color: '#94a3b8',
                            font: { family: 'Plus Jakarta Sans', size: 11 },
                            padding: 15
                        }
                    }
                }
            }
        });
    }

    renderReportsMemberChart(txs) {
        const ctx = document.getElementById("chartMemberComparison").getContext("2d");
        if (this.charts.memberComparison) this.charts.memberComparison.destroy();

        const memberLabels = [];
        const memberExpenses = [];
        const memberIncomes = [];
        const memberColors = [];

        this.members.forEach(mem => {
            memberLabels.push(mem.name);

            let spent = 0;
            let earned = 0;
            txs.forEach(t => {
                if (t.memberId === mem.id) {
                    if (t.type === "expense") spent += t.amount;
                    else earned += t.amount;
                }
            });

            memberExpenses.push(spent);
            memberIncomes.push(earned);

            const colObj = COLOR_MAPS[mem.color] || COLOR_MAPS.violet;
            memberColors.push(colObj.text);
        });

        this.charts.memberComparison = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: memberLabels,
                datasets: [
                    {
                        label: 'Khoản Thu',
                        data: memberIncomes,
                        backgroundColor: 'rgba(16, 185, 129, 0.7)',
                        borderColor: '#10b981',
                        borderWidth: 1,
                        borderRadius: 4
                    },
                    {
                        label: 'Khoản Chi',
                        data: memberExpenses,
                        backgroundColor: 'rgba(244, 63, 94, 0.7)',
                        borderColor: '#f43f5e',
                        borderWidth: 1,
                        borderRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { labels: { color: '#94a3b8', font: { family: 'Plus Jakarta Sans' } } }
                },
                scales: {
                    x: { grid: { color: 'rgba(255,255,255,0.01)' }, ticks: { color: '#64748b' } },
                    y: { grid: { color: 'rgba(255,255,255,0.02)' }, ticks: { color: '#64748b' } }
                }
            }
        });
    }
}

// --- INITIALIZE APPLICATION ON WINDOW LOAD ---
window.addEventListener("load", () => {
    window.App = new FinanceApp();
});
