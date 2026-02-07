// ====================================================
// HostelX - Smart Hostel Management System
// Complete Functional JavaScript
// ====================================================

// ========================
// CREDENTIALS DATABASE
// ========================
const credentials = {
    admin: { username: 'admin', password: 'admin123', name: 'Dr. Rajesh Kumar', email: 'admin@hostelx.com', phone: '+91 98765 43210' },
    warden: { username: 'warden', password: 'warden123', name: 'Mr. Suresh Patel', email: 'warden@hostelx.com', phone: '+91 98765 43211' },
    student: { username: 'student', password: 'student123', name: 'Arjun Sharma', email: 'arjun@hostelx.com', phone: '+91 98765 43212', regNo: 'STU2024001', room: 'A-101', block: 'A Block' }
};

// ========================
// APPLICATION STATE
// ========================
const state = {
    role: null,
    currentUser: null,
    currentSection: 'dashboard',
    sidebarOpen: false,

    students: [
        { id: 1, name: 'Arjun Sharma', regNo: 'STU2024001', room: 'A-101', block: 'A Block', phone: '+91 9876543212', email: 'arjun@hostelx.com', status: 'Present', fees: 'Paid', feeAmount: 75000, feePaid: 75000, joinDate: '2024-07-15' },
        { id: 2, name: 'Priya Verma', regNo: 'STU2024002', room: 'A-102', block: 'A Block', phone: '+91 9876543213', email: 'priya@hostelx.com', status: 'Present', fees: 'Pending', feeAmount: 75000, feePaid: 50000, joinDate: '2024-07-15' },
        { id: 3, name: 'Rahul Singh', regNo: 'STU2024003', room: 'B-201', block: 'B Block', phone: '+91 9876543214', email: 'rahul@hostelx.com', status: 'Leave', fees: 'Paid', feeAmount: 75000, feePaid: 75000, joinDate: '2024-07-20' },
        { id: 4, name: 'Sneha Gupta', regNo: 'STU2024004', room: 'B-202', block: 'B Block', phone: '+91 9876543215', email: 'sneha@hostelx.com', status: 'Present', fees: 'Pending', feeAmount: 75000, feePaid: 25000, joinDate: '2024-08-01' },
        { id: 5, name: 'Vikram Yadav', regNo: 'STU2024005', room: 'C-301', block: 'C Block', phone: '+91 9876543216', email: 'vikram@hostelx.com', status: 'Absent', fees: 'Paid', feeAmount: 75000, feePaid: 75000, joinDate: '2024-08-01' },
        { id: 6, name: 'Ananya Reddy', regNo: 'STU2024006', room: 'C-302', block: 'C Block', phone: '+91 9876543217', email: 'ananya@hostelx.com', status: 'Present', fees: 'Paid', feeAmount: 75000, feePaid: 75000, joinDate: '2024-07-15' },
        { id: 7, name: 'Karan Mehta', regNo: 'STU2024007', room: 'A-103', block: 'A Block', phone: '+91 9876543218', email: 'karan@hostelx.com', status: 'Present', fees: 'Pending', feeAmount: 75000, feePaid: 0, joinDate: '2024-08-10' },
        { id: 8, name: 'Divya Joshi', regNo: 'STU2024008', room: 'B-203', block: 'B Block', phone: '+91 9876543219', email: 'divya@hostelx.com', status: 'Present', fees: 'Paid', feeAmount: 75000, feePaid: 75000, joinDate: '2024-07-20' }
    ],

    rooms: [
        { id: 'A-101', block: 'A Block', type: 'Single', capacity: 1, occupants: ['Arjun Sharma'], status: 'occupied', floor: 1 },
        { id: 'A-102', block: 'A Block', type: 'Single', capacity: 1, occupants: ['Priya Verma'], status: 'occupied', floor: 1 },
        { id: 'A-103', block: 'A Block', type: 'Double', capacity: 2, occupants: ['Karan Mehta'], status: 'occupied', floor: 1 },
        { id: 'A-104', block: 'A Block', type: 'Double', capacity: 2, occupants: [], status: 'available', floor: 1 },
        { id: 'B-201', block: 'B Block', type: 'Single', capacity: 1, occupants: ['Rahul Singh'], status: 'occupied', floor: 2 },
        { id: 'B-202', block: 'B Block', type: 'Double', capacity: 2, occupants: ['Sneha Gupta'], status: 'occupied', floor: 2 },
        { id: 'B-203', block: 'B Block', type: 'Single', capacity: 1, occupants: ['Divya Joshi'], status: 'occupied', floor: 2 },
        { id: 'B-204', block: 'B Block', type: 'Triple', capacity: 3, occupants: [], status: 'available', floor: 2 },
        { id: 'C-301', block: 'C Block', type: 'Single', capacity: 1, occupants: ['Vikram Yadav'], status: 'occupied', floor: 3 },
        { id: 'C-302', block: 'C Block', type: 'Double', capacity: 2, occupants: ['Ananya Reddy'], status: 'occupied', floor: 3 },
        { id: 'C-303', block: 'C Block', type: 'Triple', capacity: 3, occupants: [], status: 'maintenance', floor: 3 },
        { id: 'C-304', block: 'C Block', type: 'Double', capacity: 2, occupants: [], status: 'available', floor: 3 }
    ],

    leaves: [
        { id: 101, studentId: 1, student: 'Arjun Sharma', fromDate: '2026-02-10', toDate: '2026-02-14', reason: 'Family Function - Sister\'s Wedding', status: 'Pending', appliedOn: '2026-02-05' },
        { id: 102, studentId: 3, student: 'Rahul Singh', fromDate: '2026-02-01', toDate: '2026-02-07', reason: 'Medical Emergency - Hospital Visit', status: 'Approved', appliedOn: '2026-01-28' },
        { id: 103, studentId: 4, student: 'Sneha Gupta', fromDate: '2026-02-15', toDate: '2026-02-16', reason: 'Personal Work - Document Verification', status: 'Pending', appliedOn: '2026-02-06' },
        { id: 104, studentId: 6, student: 'Ananya Reddy', fromDate: '2026-01-20', toDate: '2026-01-22', reason: 'Festival Holiday - Pongal', status: 'Approved', appliedOn: '2026-01-15' },
        { id: 105, studentId: 7, student: 'Karan Mehta', fromDate: '2026-02-08', toDate: '2026-02-09', reason: 'Job Interview at Bangalore', status: 'Rejected', appliedOn: '2026-02-04' }
    ],

    complaints: [
        { id: 1, studentId: 2, student: 'Priya Verma', room: 'A-102', category: 'Plumbing', issue: 'Leaking tap in bathroom causing water wastage', status: 'Open', priority: 'High', date: '2026-02-03', assignedTo: 'Maintenance Team A' },
        { id: 2, studentId: 5, student: 'Vikram Yadav', room: 'C-301', category: 'Electrical', issue: 'Ceiling fan not working properly, makes noise', status: 'In-Progress', priority: 'Medium', date: '2026-02-01', assignedTo: 'Electrician - Ramesh' },
        { id: 3, studentId: 1, student: 'Arjun Sharma', room: 'A-101', category: 'Furniture', issue: 'Broken study table drawer needs replacement', status: 'Open', priority: 'Low', date: '2026-02-06', assignedTo: 'Unassigned' },
        { id: 4, studentId: 8, student: 'Divya Joshi', room: 'B-203', category: 'Cleaning', issue: 'Common bathroom on 2nd floor needs deep cleaning', status: 'Resolved', priority: 'Medium', date: '2026-01-28', assignedTo: 'Housekeeping' },
        { id: 5, studentId: 4, student: 'Sneha Gupta', room: 'B-202', category: 'Internet', issue: 'WiFi connectivity issues in B Block 2nd floor', status: 'Open', priority: 'High', date: '2026-02-07', assignedTo: 'IT Support' }
    ],

    messMenu: {
        Monday: { breakfast: 'Poha, Chai, Banana', lunch: 'Dal Tadka, Rice, Roti, Salad', snacks: 'Samosa, Tea', dinner: 'Paneer Butter Masala, Naan, Rice' },
        Tuesday: { breakfast: 'Idli Sambar, Coffee', lunch: 'Rajma Chawal, Raita, Papad', snacks: 'Bread Pakora, Juice', dinner: 'Chole Bhature, Rice, Pickle' },
        Wednesday: { breakfast: 'Aloo Paratha, Curd, Tea', lunch: 'Mix Veg, Dal Fry, Rice, Roti', snacks: 'Maggi, Tea', dinner: 'Kadhai Paneer, Jeera Rice, Naan' },
        Thursday: { breakfast: 'Dosa, Coconut Chutney, Coffee', lunch: 'Aloo Gobi, Dal, Rice, Roti', snacks: 'Vada Pav, Lassi', dinner: 'Biryani, Raita, Gulab Jamun' },
        Friday: { breakfast: 'Upma, Tea, Fruits', lunch: 'Palak Paneer, Rice, Roti, Salad', snacks: 'Sandwich, Coffee', dinner: 'Malai Kofta, Naan, Pulao' },
        Saturday: { breakfast: 'Chole Bhature, Lassi', lunch: 'Dal Makhani, Rice, Butter Naan', snacks: 'Pav Bhaji, Juice', dinner: 'Mix Veg, Roti, Kheer' },
        Sunday: { breakfast: 'Puri Sabzi, Tea, Fruits', lunch: 'Special Thali - Paneer, Dal, Rice, Roti, Sweet', snacks: 'Spring Rolls, Shake', dinner: 'Veg Pulao, Raita, Ice Cream' }
    },

    notifications: [
        { id: 1, type: 'info', icon: 'fa-clipboard-check', message: 'New leave request from Arjun Sharma', time: '5 min ago' },
        { id: 2, type: 'warning', icon: 'fa-exclamation-triangle', message: 'Fee payment pending for 3 students', time: '1 hour ago' },
        { id: 3, type: 'success', icon: 'fa-check-circle', message: 'Room C-303 maintenance completed', time: '3 hours ago' }
    ],

    attendance: {},
    feeTransactions: [
        { id: 1, studentId: 1, student: 'Arjun Sharma', amount: 75000, date: '2024-07-20', method: 'UPI', status: 'Success', receipt: 'RCP001' },
        { id: 2, studentId: 2, student: 'Priya Verma', amount: 50000, date: '2024-08-01', method: 'Bank Transfer', status: 'Success', receipt: 'RCP002' },
        { id: 3, studentId: 3, student: 'Rahul Singh', amount: 75000, date: '2024-07-25', method: 'Cash', status: 'Success', receipt: 'RCP003' },
        { id: 4, studentId: 6, student: 'Ananya Reddy', amount: 75000, date: '2024-07-22', method: 'UPI', status: 'Success', receipt: 'RCP004' },
        { id: 5, studentId: 8, student: 'Divya Joshi', amount: 75000, date: '2024-08-05', method: 'Debit Card', status: 'Success', receipt: 'RCP005' },
        { id: 6, studentId: 5, student: 'Vikram Yadav', amount: 75000, date: '2024-08-10', method: 'UPI', status: 'Success', receipt: 'RCP006' },
        { id: 7, studentId: 4, student: 'Sneha Gupta', amount: 25000, date: '2024-08-15', method: 'Bank Transfer', status: 'Success', receipt: 'RCP007' }
    ]
};

// Initialize today's attendance
function initAttendance() {
    const today = new Date().toISOString().split('T')[0];
    if (!state.attendance[today]) {
        state.attendance[today] = {};
        state.students.forEach(s => {
            state.attendance[today][s.id] = s.status === 'Leave' ? 'leave' : (s.status === 'Absent' ? 'absent' : 'present');
        });
    }
}
initAttendance();

// ========================
// LOGIN SYSTEM
// ========================
let selectedRole = 'admin';

function selectRole(role) {
    selectedRole = role;
    document.getElementById('selected-role').value = role;
    document.querySelectorAll('.role-tab').forEach(tab => tab.classList.remove('active'));
    event.currentTarget.classList.add('active');

    // Clear inputs
    document.getElementById('login-username').value = '';
    document.getElementById('login-password').value = '';
    document.getElementById('login-error').classList.add('hidden');
}

function fillCredentials(role, password) {
    // First select the role
    selectedRole = role;
    document.getElementById('selected-role').value = role;
    document.querySelectorAll('.role-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.role-tab').forEach(tab => {
        if (tab.querySelector('span').textContent.toLowerCase() === role) {
            tab.classList.add('active');
        }
    });

    document.getElementById('login-username').value = credentials[role].username;
    document.getElementById('login-password').value = password;
    document.getElementById('login-error').classList.add('hidden');
}

function togglePassword() {
    const pwdInput = document.getElementById('login-password');
    const icon = document.querySelector('.toggle-password i');
    if (pwdInput.type === 'password') {
        pwdInput.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        pwdInput.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    const role = selectedRole;
    const errorEl = document.getElementById('login-error');
    const btn = document.getElementById('login-btn');

    // Show loading
    btn.classList.add('loading');
    errorEl.classList.add('hidden');

    // Simulate auth delay
    setTimeout(() => {
        const cred = credentials[role];
        if (username === cred.username && password === cred.password) {
            state.role = role;
            state.currentUser = { ...cred, role };
            document.getElementById('login-overlay').classList.add('hidden');
            document.getElementById('dashboard').classList.remove('hidden');
            initDashboard();
            showToast(`Welcome back, ${cred.name}!`, 'success');
        } else {
            errorEl.classList.remove('hidden');
            errorEl.querySelector('span').textContent = 'Invalid username or password. Please try again.';
            btn.classList.remove('loading');
        }
    }, 800);
}

function initDashboard() {
    const user = state.currentUser;
    document.getElementById('user-role-name').textContent = user.name;
    document.getElementById('top-avatar').textContent = user.name.charAt(0);
    document.getElementById('profile-avatar-large').textContent = user.name.charAt(0);
    document.getElementById('profile-name').textContent = user.name;
    document.getElementById('profile-email').textContent = user.email;
    renderSidebar();
    renderNotifications();
    showSection('dashboard');
}

function logout() {
    showConfirm('Logout', 'Are you sure you want to logout?', () => {
        location.reload();
    });
}

// ========================
// SIDEBAR NAVIGATION
// ========================
function renderSidebar() {
    const nav = document.getElementById('nav-links');
    const role = state.role;

    const menuItems = {
        admin: [
            { id: 'dashboard', icon: 'fa-chart-line', label: 'Dashboard' },
            { id: 'users', icon: 'fa-users', label: 'Student Management' },
            { id: 'rooms', icon: 'fa-door-open', label: 'Room Management' },
            { id: 'finance', icon: 'fa-file-invoice-dollar', label: 'Fee & Finance' },
            { id: 'complaints', icon: 'fa-tools', label: 'Complaints' },
            { id: 'reports', icon: 'fa-chart-bar', label: 'Reports' },
            { id: 'profile', icon: 'fa-user-circle', label: 'My Profile' }
        ],
        warden: [
            { id: 'dashboard', icon: 'fa-clipboard-check', label: 'Dashboard' },
            { id: 'attendance', icon: 'fa-user-check', label: 'Attendance' },
            { id: 'leaves', icon: 'fa-envelope-open-text', label: 'Leave Requests' },
            { id: 'complaints', icon: 'fa-tools', label: 'Complaints' },
            { id: 'students-list', icon: 'fa-list', label: 'Students Directory' },
            { id: 'announcements', icon: 'fa-bullhorn', label: 'Announcements' },
            { id: 'profile', icon: 'fa-user-circle', label: 'My Profile' }
        ],
        student: [
            { id: 'dashboard', icon: 'fa-user-graduate', label: 'My Dashboard' },
            { id: 'apply-room', icon: 'fa-bed', label: 'Room Details' },
            { id: 'fees', icon: 'fa-credit-card', label: 'Fee Payment' },
            { id: 'student-leaves', icon: 'fa-plane-departure', label: 'Leave Application' },
            { id: 'student-complaints', icon: 'fa-headset', label: 'Complaints' },
            { id: 'mess', icon: 'fa-utensils', label: 'Mess Menu' },
            { id: 'profile', icon: 'fa-user-circle', label: 'My Profile' }
        ]
    };

    nav.innerHTML = menuItems[role].map(item =>
        `<li onclick="showSection('${item.id}')" data-section="${item.id}">
            <i class="fas ${item.icon}"></i> ${item.label}
        </li>`
    ).join('');
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
    state.sidebarOpen = !state.sidebarOpen;
}

// ========================
// NOTIFICATIONS
// ========================
function renderNotifications() {
    const list = document.getElementById('notif-list');
    const count = document.getElementById('notif-count');

    if (state.notifications.length === 0) {
        list.innerHTML = '<div class="empty-state" style="padding:1rem"><p>No new notifications</p></div>';
        count.style.display = 'none';
        return;
    }

    count.textContent = state.notifications.length;
    count.style.display = 'flex';

    list.innerHTML = state.notifications.map(n => `
        <div class="notif-item">
            <div class="notif-icon ${n.type}"><i class="fas ${n.icon}"></i></div>
            <div class="notif-text">
                <p>${n.message}</p>
                <small>${n.time}</small>
            </div>
        </div>
    `).join('');
}

function toggleNotifications() {
    const dd = document.getElementById('notifications-dropdown');
    const pd = document.getElementById('profile-dropdown');
    pd.classList.add('hidden');
    dd.classList.toggle('hidden');
}

function toggleProfileMenu() {
    const dd = document.getElementById('notifications-dropdown');
    const pd = document.getElementById('profile-dropdown');
    dd.classList.add('hidden');
    pd.classList.toggle('hidden');
}

function clearNotifications() {
    state.notifications = [];
    renderNotifications();
    showToast('All notifications cleared', 'info');
}

// Close dropdowns on click outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.notification-bell') && !e.target.closest('.notifications-dropdown')) {
        document.getElementById('notifications-dropdown').classList.add('hidden');
    }
    if (!e.target.closest('.top-bar-avatar') && !e.target.closest('.profile-dropdown')) {
        document.getElementById('profile-dropdown').classList.add('hidden');
    }
});

// ========================
// TOAST NOTIFICATION
// ========================
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const icons = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas ${icons[type]}"></i><span class="toast-message">${message}</span>`;
    toast.onclick = () => removeToast(toast);
    container.appendChild(toast);

    setTimeout(() => removeToast(toast), 4000);
}

function removeToast(toast) {
    toast.classList.add('fade-out');
    setTimeout(() => toast.remove(), 300);
}

// ========================
// CONFIRM DIALOG
// ========================
function showConfirm(title, message, onConfirm) {
    const dialog = document.getElementById('confirm-dialog');
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = message;
    dialog.classList.remove('hidden');

    const btn = document.getElementById('confirm-action-btn');
    btn.onclick = () => {
        dialog.classList.add('hidden');
        onConfirm();
    };
}

function closeConfirm() {
    document.getElementById('confirm-dialog').classList.add('hidden');
}

// ========================
// MODAL SYSTEM
// ========================
function openModal(title, contentHTML) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = contentHTML;
    document.getElementById('modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('modal').classList.add('hidden');
}

// ========================
// VIEW ROUTER
// ========================
function showSection(sectionId) {
    state.currentSection = sectionId;
    const content = document.getElementById('dynamic-content');
    const title = document.getElementById('section-title');
    const breadcrumb = document.getElementById('breadcrumb');

    // Close sidebar on mobile
    document.getElementById('sidebar').classList.remove('open');

    // Close dropdowns
    document.getElementById('notifications-dropdown').classList.add('hidden');
    document.getElementById('profile-dropdown').classList.add('hidden');

    // Update active nav
    document.querySelectorAll('#nav-links li').forEach(li => {
        li.classList.toggle('active', li.dataset.section === sectionId);
    });

    const sectionNames = {
        'dashboard': 'Dashboard',
        'users': 'Student Management',
        'rooms': 'Room Management',
        'finance': 'Fee & Finance',
        'reports': 'Reports',
        'attendance': 'Attendance',
        'leaves': 'Leave Requests',
        'complaints': 'Complaints',
        'students-list': 'Students Directory',
        'announcements': 'Announcements',
        'apply-room': 'Room Details',
        'fees': 'Fee Payment',
        'student-leaves': 'Leave Application',
        'student-complaints': 'My Complaints',
        'mess': 'Mess Menu',
        'profile': 'My Profile'
    };

    const name = sectionNames[sectionId] || sectionId;
    title.textContent = name;
    breadcrumb.textContent = `Home / ${name}`;

    // Route to appropriate renderer
    const routes = {
        'dashboard': () => renderDashboard(content),
        'users': () => renderUserManagement(content),
        'rooms': () => renderRoomManagement(content),
        'finance': () => renderFinance(content),
        'reports': () => renderReports(content),
        'attendance': () => renderAttendance(content),
        'leaves': () => renderLeaveRequests(content),
        'complaints': () => renderComplaints(content),
        'students-list': () => renderStudentsDirectory(content),
        'announcements': () => renderAnnouncements(content),
        'apply-room': () => renderStudentRoom(content),
        'fees': () => renderStudentFees(content),
        'student-leaves': () => renderStudentLeaveForm(content),
        'student-complaints': () => renderStudentComplaints(content),
        'mess': () => renderMessMenu(content),
        'profile': () => renderProfile(content)
    };

    if (routes[sectionId]) {
        routes[sectionId]();
    } else {
        content.innerHTML = `<div class="glass-card empty-state"><i class="fas fa-cog"></i><h4>Coming Soon</h4><p>This section is under development.</p></div>`;
    }
}

// ========================
// SEARCH
// ========================
function handleSearch(query) {
    if (!query.trim()) return;
    // Simple search across current data
    const q = query.toLowerCase();
    const results = state.students.filter(s =>
        s.name.toLowerCase().includes(q) || s.room.toLowerCase().includes(q) || s.regNo.toLowerCase().includes(q)
    );
    if (results.length > 0 && state.role === 'admin') {
        showSection('users');
    }
}

// ========================
// DASHBOARD RENDERERS
// ========================
function renderDashboard(container) {
    if (state.role === 'admin') renderAdminDashboard(container);
    else if (state.role === 'warden') renderWardenDashboard(container);
    else renderStudentDashboard(container);
}

function renderAdminDashboard(container) {
    const totalStudents = state.students.length;
    const totalRooms = state.rooms.length;
    const occupiedRooms = state.rooms.filter(r => r.status === 'occupied').length;
    const occupancy = Math.round((occupiedRooms / totalRooms) * 100);
    const pendingComplaints = state.complaints.filter(c => c.status === 'Open' || c.status === 'In-Progress').length;
    const pendingFees = state.students.filter(s => s.fees === 'Pending').length;
    const totalRevenue = state.feeTransactions.reduce((sum, t) => sum + t.amount, 0);
    const pendingLeaves = state.leaves.filter(l => l.status === 'Pending').length;

    container.innerHTML = `
        <div class="stats-grid">
            <div class="glass-card stat-card purple">
                <div class="stat-icon purple"><i class="fas fa-users"></i></div>
                <div class="stat-info">
                    <h3>${totalStudents}</h3>
                    <p>Total Students</p>
                    <span class="stat-change up"><i class="fas fa-arrow-up"></i> +2 this month</span>
                </div>
            </div>
            <div class="glass-card stat-card green">
                <div class="stat-icon green"><i class="fas fa-door-open"></i></div>
                <div class="stat-info">
                    <h3>${occupancy}%</h3>
                    <p>Room Occupancy</p>
                    <span class="stat-change up"><i class="fas fa-arrow-up"></i> ${occupiedRooms}/${totalRooms} rooms</span>
                </div>
            </div>
            <div class="glass-card stat-card orange">
                <div class="stat-icon orange"><i class="fas fa-exclamation-circle"></i></div>
                <div class="stat-info">
                    <h3>${pendingComplaints}</h3>
                    <p>Active Complaints</p>
                    <span class="stat-change down"><i class="fas fa-arrow-down"></i> Needs attention</span>
                </div>
            </div>
            <div class="glass-card stat-card blue">
                <div class="stat-icon blue"><i class="fas fa-rupee-sign"></i></div>
                <div class="stat-info">
                    <h3>₹${(totalRevenue / 1000).toFixed(0)}K</h3>
                    <p>Total Revenue</p>
                    <span class="stat-change up"><i class="fas fa-arrow-up"></i> ${pendingFees} pending</span>
                </div>
            </div>
        </div>

        <div class="grid-2">
            <div class="glass-card">
                <div class="card-header">
                    <h3><i class="fas fa-chart-bar"></i> Monthly Fee Collection</h3>
                </div>
                <div class="chart-container">
                    <div class="bar" style="height:45%; background: linear-gradient(to top, var(--primary), var(--primary-light))" data-label="Sep" data-value="₹150K"></div>
                    <div class="bar" style="height:65%; background: linear-gradient(to top, var(--primary), var(--primary-light))" data-label="Oct" data-value="₹225K"></div>
                    <div class="bar" style="height:55%; background: linear-gradient(to top, var(--primary), var(--primary-light))" data-label="Nov" data-value="₹175K"></div>
                    <div class="bar" style="height:80%; background: linear-gradient(to top, var(--success), var(--success-light))" data-label="Dec" data-value="₹300K"></div>
                    <div class="bar" style="height:70%; background: linear-gradient(to top, var(--primary), var(--primary-light))" data-label="Jan" data-value="₹250K"></div>
                    <div class="bar" style="height:90%; background: linear-gradient(to top, var(--success), var(--success-light))" data-label="Feb" data-value="₹375K"></div>
                </div>
            </div>

            <div class="glass-card">
                <div class="card-header">
                    <h3><i class="fas fa-clock"></i> Recent Activity</h3>
                </div>
                <div class="activity-item">
                    <div class="activity-dot orange"></div>
                    <div class="activity-text">
                        <p>New leave request from <strong>Arjun Sharma</strong></p>
                        <small>5 minutes ago</small>
                    </div>
                </div>
                <div class="activity-item">
                    <div class="activity-dot green"></div>
                    <div class="activity-text">
                        <p>Fee payment received from <strong>Ananya Reddy</strong> - ₹75,000</p>
                        <small>2 hours ago</small>
                    </div>
                </div>
                <div class="activity-item">
                    <div class="activity-dot red"></div>
                    <div class="activity-text">
                        <p>New complaint filed: <strong>WiFi Issues in B Block</strong></p>
                        <small>3 hours ago</small>
                    </div>
                </div>
                <div class="activity-item">
                    <div class="activity-dot blue"></div>
                    <div class="activity-text">
                        <p>Room <strong>C-303</strong> sent for maintenance</p>
                        <small>Yesterday</small>
                    </div>
                </div>
                <div class="activity-item">
                    <div class="activity-dot purple"></div>
                    <div class="activity-text">
                        <p>New student <strong>Karan Mehta</strong> registered</p>
                        <small>2 days ago</small>
                    </div>
                </div>
            </div>
        </div>

        <div class="grid-2">
            <div class="glass-card">
                <div class="card-header">
                    <h3><i class="fas fa-envelope-open-text"></i> Pending Leave Requests</h3>
                    <button class="btn btn-sm btn-secondary" onclick="showSection('leaves')">View All</button>
                </div>
                <div class="table-container">
                    <table>
                        <thead><tr><th>Student</th><th>Duration</th><th>Status</th></tr></thead>
                        <tbody>
                            ${state.leaves.filter(l => l.status === 'Pending').map(l => `
                                <tr>
                                    <td>${l.student}</td>
                                    <td>${formatDate(l.fromDate)} - ${formatDate(l.toDate)}</td>
                                    <td><span class="badge pending">${l.status}</span></td>
                                </tr>
                            `).join('') || '<tr><td colspan="3" style="text-align:center;color:var(--text-dim)">No pending requests</td></tr>'}
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="glass-card">
                <div class="card-header">
                    <h3><i class="fas fa-door-open"></i> Room Overview</h3>
                    <button class="btn btn-sm btn-secondary" onclick="showSection('rooms')">Manage</button>
                </div>
                <div style="display:flex; gap:1rem; flex-wrap:wrap;">
                    <div style="flex:1; min-width:120px; padding:1rem; background:rgba(16,185,129,0.1); border-radius:10px; text-align:center;">
                        <div style="font-size:1.6rem; font-weight:700; color:var(--success)">${occupiedRooms}</div>
                        <div style="font-size:0.75rem; color:var(--text-dim)">Occupied</div>
                    </div>
                    <div style="flex:1; min-width:120px; padding:1rem; background:rgba(59,130,246,0.1); border-radius:10px; text-align:center;">
                        <div style="font-size:1.6rem; font-weight:700; color:var(--info)">${state.rooms.filter(r => r.status === 'available').length}</div>
                        <div style="font-size:0.75rem; color:var(--text-dim)">Available</div>
                    </div>
                    <div style="flex:1; min-width:120px; padding:1rem; background:rgba(245,158,11,0.1); border-radius:10px; text-align:center;">
                        <div style="font-size:1.6rem; font-weight:700; color:var(--warning)">${state.rooms.filter(r => r.status === 'maintenance').length}</div>
                        <div style="font-size:0.75rem; color:var(--text-dim)">Maintenance</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderWardenDashboard(container) {
    const today = new Date().toISOString().split('T')[0];
    const att = state.attendance[today] || {};
    const presentCount = Object.values(att).filter(v => v === 'present').length;
    const absentCount = Object.values(att).filter(v => v === 'absent').length;
    const leaveCount = Object.values(att).filter(v => v === 'leave').length;
    const pendingLeaves = state.leaves.filter(l => l.status === 'Pending').length;
    const openComplaints = state.complaints.filter(c => c.status === 'Open' || c.status === 'In-Progress').length;

    container.innerHTML = `
        <div class="stats-grid">
            <div class="glass-card stat-card green">
                <div class="stat-icon green"><i class="fas fa-user-check"></i></div>
                <div class="stat-info">
                    <h3>${presentCount}</h3>
                    <p>Present Today</p>
                    <div class="progress-bar"><div class="progress-fill green" style="width:${(presentCount/state.students.length)*100}%"></div></div>
                </div>
            </div>
            <div class="glass-card stat-card red">
                <div class="stat-icon red"><i class="fas fa-user-times"></i></div>
                <div class="stat-info">
                    <h3>${absentCount}</h3>
                    <p>Absent Today</p>
                    <div class="progress-bar"><div class="progress-fill red" style="width:${(absentCount/state.students.length)*100}%"></div></div>
                </div>
            </div>
            <div class="glass-card stat-card orange">
                <div class="stat-icon orange"><i class="fas fa-envelope-open-text"></i></div>
                <div class="stat-info">
                    <h3>${pendingLeaves}</h3>
                    <p>Pending Leaves</p>
                    <span class="stat-change ${pendingLeaves > 0 ? 'down' : 'up'}"><i class="fas fa-arrow-${pendingLeaves > 0 ? 'up' : 'down'}"></i> ${pendingLeaves > 0 ? 'Action needed' : 'All clear'}</span>
                </div>
            </div>
            <div class="glass-card stat-card blue">
                <div class="stat-icon blue"><i class="fas fa-tools"></i></div>
                <div class="stat-info">
                    <h3>${openComplaints}</h3>
                    <p>Open Complaints</p>
                    <span class="stat-change down"><i class="fas fa-exclamation"></i> Active issues</span>
                </div>
            </div>
        </div>

        <div class="grid-2">
            <div class="glass-card">
                <div class="card-header">
                    <h3><i class="fas fa-clipboard-list"></i> Today's Attendance by Block</h3>
                </div>
                <div class="table-container">
                    <table>
                        <thead><tr><th>Block</th><th>Present</th><th>Absent</th><th>On Leave</th><th>Rate</th></tr></thead>
                        <tbody>
                            ${['A Block', 'B Block', 'C Block'].map(block => {
                                const blockStudents = state.students.filter(s => s.block === block);
                                const p = blockStudents.filter(s => att[s.id] === 'present').length;
                                const a = blockStudents.filter(s => att[s.id] === 'absent').length;
                                const l = blockStudents.filter(s => att[s.id] === 'leave').length;
                                const rate = blockStudents.length > 0 ? Math.round((p / blockStudents.length) * 100) : 0;
                                return `<tr>
                                    <td><strong>${block}</strong></td>
                                    <td><span class="badge present">${p}</span></td>
                                    <td><span class="badge absent">${a}</span></td>
                                    <td><span class="badge leave">${l}</span></td>
                                    <td>
                                        <div style="display:flex;align-items:center;gap:8px">
                                            <div class="progress-bar" style="width:80px"><div class="progress-fill ${rate >= 70 ? 'green' : 'orange'}" style="width:${rate}%"></div></div>
                                            <span style="font-size:0.8rem;font-weight:600">${rate}%</span>
                                        </div>
                                    </td>
                                </tr>`;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="glass-card">
                <div class="card-header">
                    <h3><i class="fas fa-envelope-open-text"></i> Recent Leave Requests</h3>
                    <button class="btn btn-sm btn-secondary" onclick="showSection('leaves')">View All</button>
                </div>
                ${state.leaves.slice(0, 4).map(l => `
                    <div class="activity-item">
                        <div class="activity-dot ${l.status === 'Pending' ? 'orange' : l.status === 'Approved' ? 'green' : 'red'}"></div>
                        <div class="activity-text">
                            <p><strong>${l.student}</strong> — ${l.reason}</p>
                            <small>${formatDate(l.fromDate)} to ${formatDate(l.toDate)} • <span class="badge ${l.status.toLowerCase()}">${l.status}</span></small>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="glass-card">
            <div class="card-header">
                <h3><i class="fas fa-exclamation-triangle"></i> Recent Complaints</h3>
                <button class="btn btn-sm btn-secondary" onclick="showSection('complaints')">Manage All</button>
            </div>
            <div class="table-container">
                <table>
                    <thead><tr><th>Student</th><th>Room</th><th>Category</th><th>Issue</th><th>Priority</th><th>Status</th></tr></thead>
                    <tbody>
                        ${state.complaints.filter(c => c.status !== 'Resolved').slice(0, 4).map(c => `
                            <tr>
                                <td>${c.student}</td>
                                <td>${c.room}</td>
                                <td>${c.category}</td>
                                <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${c.issue}</td>
                                <td><span class="badge ${c.priority === 'High' ? 'rejected' : c.priority === 'Medium' ? 'pending' : 'open'}">${c.priority}</span></td>
                                <td><span class="badge ${c.status.toLowerCase().replace(' ', '-')}">${c.status}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderStudentDashboard(container) {
    const student = state.students.find(s => s.name === state.currentUser.name) || state.students[0];
    const myLeaves = state.leaves.filter(l => l.studentId === student.id);
    const myComplaints = state.complaints.filter(c => c.studentId === student.id);
    const pendingFee = student.feeAmount - student.feePaid;
    const today = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const todayMenu = state.messMenu[days[today.getDay()]];

    container.innerHTML = `
        <div class="stats-grid">
            <div class="glass-card stat-card purple">
                <div class="stat-icon purple"><i class="fas fa-bed"></i></div>
                <div class="stat-info">
                    <h3>${student.room}</h3>
                    <p>Room Number</p>
                    <span class="stat-change up">${student.block}</span>
                </div>
            </div>
            <div class="glass-card stat-card ${pendingFee === 0 ? 'green' : 'orange'}">
                <div class="stat-icon ${pendingFee === 0 ? 'green' : 'orange'}"><i class="fas fa-rupee-sign"></i></div>
                <div class="stat-info">
                    <h3>₹${pendingFee > 0 ? (pendingFee/1000).toFixed(0)+'K' : '0'}</h3>
                    <p>Fee ${pendingFee > 0 ? 'Pending' : 'Paid'}</p>
                    <span class="badge ${pendingFee === 0 ? 'paid' : 'pending'}">${pendingFee === 0 ? 'All Clear' : 'Due'}</span>
                </div>
            </div>
            <div class="glass-card stat-card blue">
                <div class="stat-icon blue"><i class="fas fa-envelope-open-text"></i></div>
                <div class="stat-info">
                    <h3>${myLeaves.length}</h3>
                    <p>Leave Applications</p>
                    <span class="stat-change up">${myLeaves.filter(l => l.status === 'Approved').length} approved</span>
                </div>
            </div>
            <div class="glass-card stat-card red">
                <div class="stat-icon red"><i class="fas fa-headset"></i></div>
                <div class="stat-info">
                    <h3>${myComplaints.length}</h3>
                    <p>Complaints Filed</p>
                    <span class="stat-change ${myComplaints.filter(c => c.status === 'Resolved').length === myComplaints.length ? 'up' : 'down'}">${myComplaints.filter(c => c.status === 'Resolved').length} resolved</span>
                </div>
            </div>
        </div>

        <div class="grid-2">
            <div class="glass-card">
                <div class="card-header">
                    <h3><i class="fas fa-utensils"></i> Today's Menu — ${days[today.getDay()]}</h3>
                </div>
                ${todayMenu ? `
                    <div class="meal-item"><span class="meal-type">🌅 Breakfast</span><span class="meal-desc">${todayMenu.breakfast}</span></div>
                    <div class="meal-item"><span class="meal-type">☀️ Lunch</span><span class="meal-desc">${todayMenu.lunch}</span></div>
                    <div class="meal-item"><span class="meal-type">🍵 Snacks</span><span class="meal-desc">${todayMenu.snacks}</span></div>
                    <div class="meal-item"><span class="meal-type">🌙 Dinner</span><span class="meal-desc">${todayMenu.dinner}</span></div>
                ` : '<p style="color:var(--text-dim)">Menu not available</p>'}
            </div>

            <div class="glass-card">
                <div class="card-header">
                    <h3><i class="fas fa-history"></i> Recent Activity</h3>
                </div>
                ${myLeaves.length > 0 ? myLeaves.slice(-3).reverse().map(l => `
                    <div class="activity-item">
                        <div class="activity-dot ${l.status === 'Pending' ? 'orange' : l.status === 'Approved' ? 'green' : 'red'}"></div>
                        <div class="activity-text">
                            <p>Leave: ${l.reason}</p>
                            <small>${formatDate(l.fromDate)} to ${formatDate(l.toDate)} • <span class="badge ${l.status.toLowerCase()}">${l.status}</span></small>
                        </div>
                    </div>
                `).join('') : ''}
                ${myComplaints.length > 0 ? myComplaints.slice(-2).reverse().map(c => `
                    <div class="activity-item">
                        <div class="activity-dot ${c.status === 'Resolved' ? 'green' : 'blue'}"></div>
                        <div class="activity-text">
                            <p>Complaint: ${c.issue}</p>
                            <small>${formatDate(c.date)} • <span class="badge ${c.status.toLowerCase().replace(' ', '-')}">${c.status}</span></small>
                        </div>
                    </div>
                `).join('') : ''}
                ${myLeaves.length === 0 && myComplaints.length === 0 ? '<div class="empty-state"><p>No recent activity</p></div>' : ''}
            </div>
        </div>

        <div class="glass-card">
            <div class="card-header">
                <h3><i class="fas fa-bullhorn"></i> Hostel Announcements</h3>
            </div>
            <div class="activity-item">
                <div class="activity-dot purple"></div>
                <div class="activity-text">
                    <p><strong>Annual Sports Day</strong> — All students are invited to participate in the hostel sports day on Feb 15, 2026.</p>
                    <small>Posted on Feb 5, 2026</small>
                </div>
            </div>
            <div class="activity-item">
                <div class="activity-dot blue"></div>
                <div class="activity-text">
                    <p><strong>Water Supply Notice</strong> — Water supply will be interrupted on Feb 10 from 10 AM to 2 PM for tank cleaning.</p>
                    <small>Posted on Feb 3, 2026</small>
                </div>
            </div>
            <div class="activity-item">
                <div class="activity-dot green"></div>
                <div class="activity-text">
                    <p><strong>WiFi Upgrade</strong> — High-speed WiFi has been installed in all blocks. New password: HostelX@2026</p>
                    <small>Posted on Jan 28, 2026</small>
                </div>
            </div>
        </div>
    `;
}

// ========================
// ADMIN: USER MANAGEMENT
// ========================
function renderUserManagement(container) {
    container.innerHTML = `
        <div class="glass-card">
            <div class="card-header">
                <h3><i class="fas fa-users"></i> All Students (${state.students.length})</h3>
                <div class="btn-group">
                    <button class="btn btn-sm btn-primary" onclick="openAddStudentModal()"><i class="fas fa-plus"></i> Add Student</button>
                </div>
            </div>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Reg No</th>
                            <th>Name</th>
                            <th>Room</th>
                            <th>Block</th>
                            <th>Phone</th>
                            <th>Fees</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${state.students.map(s => `
                            <tr>
                                <td><strong>${s.regNo}</strong></td>
                                <td>${s.name}</td>
                                <td>${s.room}</td>
                                <td>${s.block}</td>
                                <td>${s.phone}</td>
                                <td><span class="badge ${s.fees === 'Paid' ? 'paid' : 'unpaid'}">${s.fees}</span></td>
                                <td><span class="badge ${s.status.toLowerCase()}">${s.status}</span></td>
                                <td>
                                    <div class="btn-group">
                                        <button class="btn btn-sm btn-secondary" onclick="openEditStudentModal(${s.id})" title="Edit"><i class="fas fa-edit"></i></button>
                                        <button class="btn btn-sm btn-danger" onclick="deleteStudent(${s.id})" title="Remove"><i class="fas fa-trash"></i></button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function openAddStudentModal() {
    const availableRooms = state.rooms.filter(r => r.status === 'available' || r.occupants.length < r.capacity);
    openModal('Add New Student', `
        <form onsubmit="saveNewStudent(event)">
            <div class="form-row">
                <div class="form-group">
                    <label>Full Name <span class="required">*</span></label>
                    <input type="text" id="new-name" placeholder="Enter full name" required>
                </div>
                <div class="form-group">
                    <label>Registration No <span class="required">*</span></label>
                    <input type="text" id="new-reg" placeholder="e.g. STU2024009" required>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="new-email" placeholder="student@hostelx.com">
                </div>
                <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" id="new-phone" placeholder="+91 XXXXX XXXXX">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Room <span class="required">*</span></label>
                    <select id="new-room" required>
                        <option value="">Select Room</option>
                        ${availableRooms.map(r => `<option value="${r.id}">${r.id} (${r.block} - ${r.type})</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Fee Status</label>
                    <select id="new-fee">
                        <option value="Pending">Pending</option>
                        <option value="Paid">Paid</option>
                    </select>
                </div>
            </div>
            <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:1rem">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary"><i class="fas fa-save"></i> Save Student</button>
            </div>
        </form>
    `);
}

function saveNewStudent(e) {
    e.preventDefault();
    const name = document.getElementById('new-name').value.trim();
    const regNo = document.getElementById('new-reg').value.trim();
    const email = document.getElementById('new-email').value.trim();
    const phone = document.getElementById('new-phone').value.trim();
    const roomId = document.getElementById('new-room').value;
    const fees = document.getElementById('new-fee').value;

    if (!name || !regNo || !roomId) {
        showToast('Please fill all required fields', 'warning');
        return;
    }

    const room = state.rooms.find(r => r.id === roomId);
    const newStudent = {
        id: Date.now(),
        name, regNo, room: roomId,
        block: room.block,
        phone: phone || 'N/A',
        email: email || 'N/A',
        status: 'Present',
        fees,
        feeAmount: 75000,
        feePaid: fees === 'Paid' ? 75000 : 0,
        joinDate: new Date().toISOString().split('T')[0]
    };

    state.students.push(newStudent);
    room.occupants.push(name);
    if (room.occupants.length >= room.capacity) room.status = 'occupied';
    else room.status = 'occupied';

    // Init attendance
    const today = new Date().toISOString().split('T')[0];
    if (state.attendance[today]) state.attendance[today][newStudent.id] = 'present';

    closeModal();
    showSection('users');
    showToast(`${name} added successfully!`, 'success');
}

function openEditStudentModal(id) {
    const s = state.students.find(st => st.id === id);
    if (!s) return;

    openModal('Edit Student', `
        <form onsubmit="updateStudent(event, ${id})">
            <div class="form-row">
                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" id="edit-name" value="${s.name}" required>
                </div>
                <div class="form-group">
                    <label>Registration No</label>
                    <input type="text" id="edit-reg" value="${s.regNo}" required>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="edit-email" value="${s.email}">
                </div>
                <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" id="edit-phone" value="${s.phone}">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Room</label>
                    <input type="text" id="edit-room" value="${s.room}" readonly style="opacity:0.6">
                </div>
                <div class="form-group">
                    <label>Fee Status</label>
                    <select id="edit-fee">
                        <option value="Pending" ${s.fees === 'Pending' ? 'selected' : ''}>Pending</option>
                        <option value="Paid" ${s.fees === 'Paid' ? 'selected' : ''}>Paid</option>
                    </select>
                </div>
            </div>
            <div class="form-group">
                <label>Attendance Status</label>
                <select id="edit-status">
                    <option value="Present" ${s.status === 'Present' ? 'selected' : ''}>Present</option>
                    <option value="Absent" ${s.status === 'Absent' ? 'selected' : ''}>Absent</option>
                    <option value="Leave" ${s.status === 'Leave' ? 'selected' : ''}>Leave</option>
                </select>
            </div>
            <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:1rem">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary"><i class="fas fa-save"></i> Update</button>
            </div>
        </form>
    `);
}

function updateStudent(e, id) {
    e.preventDefault();
    const s = state.students.find(st => st.id === id);
    if (!s) return;

    s.name = document.getElementById('edit-name').value.trim();
    s.regNo = document.getElementById('edit-reg').value.trim();
    s.email = document.getElementById('edit-email').value.trim();
    s.phone = document.getElementById('edit-phone').value.trim();
    s.fees = document.getElementById('edit-fee').value;
    s.status = document.getElementById('edit-status').value;
    s.feePaid = s.fees === 'Paid' ? s.feeAmount : s.feePaid;

    closeModal();
    showSection('users');
    showToast(`${s.name} updated successfully!`, 'success');
}

function deleteStudent(id) {
    const s = state.students.find(st => st.id === id);
    if (!s) return;

    showConfirm('Remove Student', `Are you sure you want to remove ${s.name}? This action cannot be undone.`, () => {
        // Remove from room
        const room = state.rooms.find(r => r.id === s.room);
        if (room) {
            room.occupants = room.occupants.filter(o => o !== s.name);
            if (room.occupants.length === 0) room.status = 'available';
        }
        state.students = state.students.filter(st => st.id !== id);
        showSection('users');
        showToast(`${s.name} removed successfully`, 'success');
    });
}

// ========================
// ADMIN: ROOM MANAGEMENT
// ========================
function renderRoomManagement(container) {
    const occupied = state.rooms.filter(r => r.status === 'occupied').length;
    const available = state.rooms.filter(r => r.status === 'available').length;
    const maintenance = state.rooms.filter(r => r.status === 'maintenance').length;

    container.innerHTML = `
        <div class="stats-grid">
            <div class="glass-card stat-card green">
                <div class="stat-icon green"><i class="fas fa-check-circle"></i></div>
                <div class="stat-info"><h3>${occupied}</h3><p>Occupied Rooms</p></div>
            </div>
            <div class="glass-card stat-card blue">
                <div class="stat-icon blue"><i class="fas fa-door-open"></i></div>
                <div class="stat-info"><h3>${available}</h3><p>Available Rooms</p></div>
            </div>
            <div class="glass-card stat-card orange">
                <div class="stat-icon orange"><i class="fas fa-wrench"></i></div>
                <div class="stat-info"><h3>${maintenance}</h3><p>Under Maintenance</p></div>
            </div>
            <div class="glass-card stat-card purple">
                <div class="stat-icon purple"><i class="fas fa-building"></i></div>
                <div class="stat-info"><h3>${state.rooms.length}</h3><p>Total Rooms</p></div>
            </div>
        </div>

        <div class="glass-card">
            <div class="card-header">
                <h3><i class="fas fa-th-large"></i> Room Directory</h3>
                <div class="btn-group">
                    <button class="btn btn-sm btn-secondary tab-filter active" onclick="filterRooms('all', this)">All</button>
                    <button class="btn btn-sm btn-secondary tab-filter" onclick="filterRooms('available', this)">Available</button>
                    <button class="btn btn-sm btn-secondary tab-filter" onclick="filterRooms('occupied', this)">Occupied</button>
                    <button class="btn btn-sm btn-secondary tab-filter" onclick="filterRooms('maintenance', this)">Maintenance</button>
                </div>
            </div>
            <div class="room-grid" id="room-grid">
                ${state.rooms.map(r => renderRoomCard(r)).join('')}
            </div>
        </div>
    `;
}

function renderRoomCard(r) {
    const statusColors = { occupied: 'success', available: 'info', maintenance: 'warning' };
    return `
        <div class="room-card ${r.status}" data-status="${r.status}" onclick="openRoomDetail('${r.id}')">
            <div class="room-number">${r.id}</div>
            <div class="room-type">${r.type} • ${r.block} • Floor ${r.floor}</div>
            <span class="badge ${r.status}">${r.status.charAt(0).toUpperCase() + r.status.slice(1)}</span>
            <div class="room-occupant" style="margin-top:8px">
                ${r.occupants.length > 0 ? r.occupants.map(o => `<small>👤 ${o}</small>`).join('<br>') : '<small style="color:var(--text-dim)">No occupants</small>'}
            </div>
            <div style="margin-top:6px;font-size:0.72rem;color:var(--text-dim)">${r.occupants.length}/${r.capacity} beds</div>
        </div>
    `;
}

function filterRooms(status, btn) {
    document.querySelectorAll('.tab-filter').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const cards = document.querySelectorAll('.room-card');
    cards.forEach(card => {
        if (status === 'all' || card.dataset.status === status) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

function openRoomDetail(roomId) {
    const room = state.rooms.find(r => r.id === roomId);
    if (!room) return;

    openModal(`Room ${room.id}`, `
        <div style="text-align:center; margin-bottom:1.5rem">
            <div style="font-size:2rem;font-weight:700;margin-bottom:4px">${room.id}</div>
            <span class="badge ${room.status}">${room.status}</span>
        </div>
        <div class="profile-details">
            <div class="profile-detail-item"><span class="label">Block</span><span class="value">${room.block}</span></div>
            <div class="profile-detail-item"><span class="label">Floor</span><span class="value">${room.floor}</span></div>
            <div class="profile-detail-item"><span class="label">Type</span><span class="value">${room.type}</span></div>
            <div class="profile-detail-item"><span class="label">Capacity</span><span class="value">${room.capacity} beds</span></div>
            <div class="profile-detail-item"><span class="label">Occupants</span><span class="value">${room.occupants.length > 0 ? room.occupants.join(', ') : 'None'}</span></div>
        </div>
        <div style="margin-top:1.5rem">
            <label style="font-size:0.82rem;font-weight:600;color:var(--text-muted);display:block;margin-bottom:6px">Change Status</label>
            <select id="room-status-select" style="margin-bottom:1rem">
                <option value="available" ${room.status === 'available' ? 'selected' : ''}>Available</option>
                <option value="occupied" ${room.status === 'occupied' ? 'selected' : ''}>Occupied</option>
                <option value="maintenance" ${room.status === 'maintenance' ? 'selected' : ''}>Maintenance</option>
            </select>
            <div style="display:flex;gap:10px;justify-content:flex-end">
                <button class="btn btn-secondary" onclick="closeModal()">Close</button>
                <button class="btn btn-primary" onclick="updateRoomStatus('${room.id}')"><i class="fas fa-save"></i> Update</button>
            </div>
        </div>
    `);
}

function updateRoomStatus(roomId) {
    const room = state.rooms.find(r => r.id === roomId);
    if (!room) return;
    const newStatus = document.getElementById('room-status-select').value;
    room.status = newStatus;
    closeModal();
    showSection('rooms');
    showToast(`Room ${roomId} status updated to ${newStatus}`, 'success');
}

// ========================
// ADMIN: FINANCE
// ========================
function renderFinance(container) {
    const totalCollected = state.feeTransactions.reduce((sum, t) => sum + t.amount, 0);
    const totalExpected = state.students.length * 75000;
    const totalPending = totalExpected - totalCollected;
    const paidStudents = state.students.filter(s => s.fees === 'Paid').length;
    const pendingStudents = state.students.filter(s => s.fees === 'Pending').length;

    container.innerHTML = `
        <div class="stats-grid">
            <div class="glass-card stat-card green">
                <div class="stat-icon green"><i class="fas fa-rupee-sign"></i></div>
                <div class="stat-info"><h3>₹${(totalCollected/1000).toFixed(0)}K</h3><p>Total Collected</p></div>
            </div>
            <div class="glass-card stat-card orange">
                <div class="stat-icon orange"><i class="fas fa-clock"></i></div>
                <div class="stat-info"><h3>₹${(totalPending/1000).toFixed(0)}K</h3><p>Pending Amount</p></div>
            </div>
            <div class="glass-card stat-card blue">
                <div class="stat-icon blue"><i class="fas fa-user-check"></i></div>
                <div class="stat-info"><h3>${paidStudents}</h3><p>Fees Paid</p></div>
            </div>
            <div class="glass-card stat-card red">
                <div class="stat-icon red"><i class="fas fa-user-clock"></i></div>
                <div class="stat-info"><h3>${pendingStudents}</h3><p>Fees Pending</p></div>
            </div>
        </div>

        <div class="grid-2">
            <div class="glass-card">
                <div class="card-header">
                    <h3><i class="fas fa-receipt"></i> Transaction History</h3>
                </div>
                <div class="table-container">
                    <table>
                        <thead><tr><th>Receipt</th><th>Student</th><th>Amount</th><th>Method</th><th>Date</th><th>Status</th></tr></thead>
                        <tbody>
                            ${state.feeTransactions.map(t => `
                                <tr>
                                    <td><strong>${t.receipt}</strong></td>
                                    <td>${t.student}</td>
                                    <td>₹${t.amount.toLocaleString()}</td>
                                    <td>${t.method}</td>
                                    <td>${formatDate(t.date)}</td>
                                    <td><span class="badge approved">${t.status}</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="glass-card">
                <div class="card-header">
                    <h3><i class="fas fa-user-clock"></i> Students with Pending Fees</h3>
                </div>
                ${state.students.filter(s => s.fees === 'Pending').map(s => `
                    <div class="activity-item">
                        <div class="activity-dot orange"></div>
                        <div class="activity-text">
                            <p><strong>${s.name}</strong> — ${s.room}</p>
                            <small>Paid: ₹${s.feePaid.toLocaleString()} / ₹${s.feeAmount.toLocaleString()} • Pending: <strong style="color:var(--warning)">₹${(s.feeAmount - s.feePaid).toLocaleString()}</strong></small>
                            <div class="progress-bar" style="margin-top:6px"><div class="progress-fill orange" style="width:${(s.feePaid/s.feeAmount)*100}%"></div></div>
                        </div>
                    </div>
                `).join('') || '<div class="empty-state"><i class="fas fa-check-circle"></i><p>All fees collected!</p></div>'}
            </div>
        </div>
    `;
}

// ========================
// ADMIN: REPORTS
// ========================
function renderReports(container) {
    const occupied = state.rooms.filter(r => r.status === 'occupied').length;
    const total = state.rooms.length;
    const occupancyRate = Math.round((occupied / total) * 100);
    const today = new Date().toISOString().split('T')[0];
    const att = state.attendance[today] || {};
    const presentRate = Math.round((Object.values(att).filter(v => v === 'present').length / state.students.length) * 100);

    container.innerHTML = `
        <div class="grid-2">
            <div class="glass-card">
                <div class="card-header"><h3><i class="fas fa-chart-pie"></i> Occupancy Report</h3></div>
                <div style="display:flex;flex-direction:column;gap:16px;">
                    <div>
                        <div style="display:flex;justify-content:space-between;margin-bottom:6px"><span style="font-size:0.85rem">Room Occupancy</span><span style="font-weight:600">${occupancyRate}%</span></div>
                        <div class="progress-bar"><div class="progress-fill purple" style="width:${occupancyRate}%"></div></div>
                    </div>
                    <div>
                        <div style="display:flex;justify-content:space-between;margin-bottom:6px"><span style="font-size:0.85rem">Today's Attendance</span><span style="font-weight:600">${presentRate}%</span></div>
                        <div class="progress-bar"><div class="progress-fill green" style="width:${presentRate}%"></div></div>
                    </div>
                    <div>
                        <div style="display:flex;justify-content:space-between;margin-bottom:6px"><span style="font-size:0.85rem">Fee Collection</span><span style="font-weight:600">${Math.round((state.students.filter(s => s.fees === 'Paid').length / state.students.length) * 100)}%</span></div>
                        <div class="progress-bar"><div class="progress-fill blue" style="width:${(state.students.filter(s => s.fees === 'Paid').length / state.students.length) * 100}%"></div></div>
                    </div>
                    <div>
                        <div style="display:flex;justify-content:space-between;margin-bottom:6px"><span style="font-size:0.85rem">Complaint Resolution</span><span style="font-weight:600">${Math.round((state.complaints.filter(c => c.status === 'Resolved').length / state.complaints.length) * 100)}%</span></div>
                        <div class="progress-bar"><div class="progress-fill orange" style="width:${(state.complaints.filter(c => c.status === 'Resolved').length / state.complaints.length) * 100}%"></div></div>
                    </div>
                </div>
            </div>

            <div class="glass-card">
                <div class="card-header"><h3><i class="fas fa-building"></i> Block-wise Summary</h3></div>
                <div class="table-container">
                    <table>
                        <thead><tr><th>Block</th><th>Students</th><th>Rooms</th><th>Occupancy</th></tr></thead>
                        <tbody>
                            ${['A Block', 'B Block', 'C Block'].map(block => {
                                const blockStudents = state.students.filter(s => s.block === block).length;
                                const blockRooms = state.rooms.filter(r => r.block === block).length;
                                const blockOccupied = state.rooms.filter(r => r.block === block && r.status === 'occupied').length;
                                return `<tr>
                                    <td><strong>${block}</strong></td>
                                    <td>${blockStudents}</td>
                                    <td>${blockOccupied}/${blockRooms}</td>
                                    <td>
                                        <div style="display:flex;align-items:center;gap:8px">
                                            <div class="progress-bar" style="width:80px"><div class="progress-fill purple" style="width:${blockRooms > 0 ? (blockOccupied/blockRooms)*100 : 0}%"></div></div>
                                            <span style="font-size:0.8rem">${blockRooms > 0 ? Math.round((blockOccupied/blockRooms)*100) : 0}%</span>
                                        </div>
                                    </td>
                                </tr>`;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div class="glass-card">
            <div class="card-header"><h3><i class="fas fa-chart-bar"></i> Monthly Collection Trend</h3></div>
            <div class="chart-container">
                <div class="bar" style="height:35%; background: linear-gradient(to top, var(--primary), var(--primary-light))" data-label="Jul" data-value="₹150K"></div>
                <div class="bar" style="height:50%; background: linear-gradient(to top, var(--primary), var(--primary-light))" data-label="Aug" data-value="₹200K"></div>
                <div class="bar" style="height:40%; background: linear-gradient(to top, var(--primary), var(--primary-light))" data-label="Sep" data-value="₹175K"></div>
                <div class="bar" style="height:55%; background: linear-gradient(to top, var(--success), var(--success-light))" data-label="Oct" data-value="₹225K"></div>
                <div class="bar" style="height:60%; background: linear-gradient(to top, var(--primary), var(--primary-light))" data-label="Nov" data-value="₹250K"></div>
                <div class="bar" style="height:75%; background: linear-gradient(to top, var(--success), var(--success-light))" data-label="Dec" data-value="₹300K"></div>
                <div class="bar" style="height:65%; background: linear-gradient(to top, var(--primary), var(--primary-light))" data-label="Jan" data-value="₹275K"></div>
                <div class="bar" style="height:85%; background: linear-gradient(to top, var(--success), var(--success-light))" data-label="Feb" data-value="₹375K"></div>
            </div>
        </div>
    `;
}

// ========================
// WARDEN: ATTENDANCE
// ========================
function renderAttendance(container) {
    const today = new Date().toISOString().split('T')[0];
    if (!state.attendance[today]) initAttendance();
    const att = state.attendance[today];

    container.innerHTML = `
        <div class="glass-card" style="margin-bottom:1rem">
            <div class="card-header">
                <h3><i class="fas fa-calendar-check"></i> Attendance — ${formatDate(today)}</h3>
                <button class="btn btn-sm btn-primary" onclick="saveAttendance()"><i class="fas fa-save"></i> Save Attendance</button>
            </div>
            <div style="display:flex;gap:1rem;flex-wrap:wrap;margin-bottom:1rem">
                <span class="badge present">Present: <strong id="att-present-count">${Object.values(att).filter(v => v === 'present').length}</strong></span>
                <span class="badge absent">Absent: <strong id="att-absent-count">${Object.values(att).filter(v => v === 'absent').length}</strong></span>
                <span class="badge leave">Leave: <strong id="att-leave-count">${Object.values(att).filter(v => v === 'leave').length}</strong></span>
            </div>
        </div>

        ${['A Block', 'B Block', 'C Block'].map(block => {
            const blockStudents = state.students.filter(s => s.block === block);
            if (blockStudents.length === 0) return '';
            return `
                <div class="glass-card" style="margin-bottom:1rem">
                    <h4 style="margin-bottom:1rem;font-size:0.95rem"><i class="fas fa-building" style="color:var(--primary-light)"></i> ${block}</h4>
                    <div class="attendance-grid">
                        ${blockStudents.map(s => `
                            <div class="attendance-item" onclick="cycleAttendance(${s.id}, this)">
                                <div style="width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,var(--primary),var(--secondary));display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:600;flex-shrink:0">${s.name.charAt(0)}</div>
                                <span class="att-name">${s.name}<br><small style="color:var(--text-dim);font-size:0.7rem">${s.room}</small></span>
                                <span class="att-status ${att[s.id] || 'present'}" id="att-${s.id}">${(att[s.id] || 'present').toUpperCase()}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }).join('')}
    `;
}

function cycleAttendance(studentId, element) {
    const today = new Date().toISOString().split('T')[0];
    const att = state.attendance[today];
    const statuses = ['present', 'absent', 'leave'];
    const current = att[studentId] || 'present';
    const next = statuses[(statuses.indexOf(current) + 1) % statuses.length];
    att[studentId] = next;

    const statusEl = document.getElementById(`att-${studentId}`);
    if (statusEl) {
        statusEl.textContent = next.toUpperCase();
        statusEl.className = `att-status ${next}`;
    }

    // Update counts
    document.getElementById('att-present-count').textContent = Object.values(att).filter(v => v === 'present').length;
    document.getElementById('att-absent-count').textContent = Object.values(att).filter(v => v === 'absent').length;
    document.getElementById('att-leave-count').textContent = Object.values(att).filter(v => v === 'leave').length;
}

function saveAttendance() {
    const today = new Date().toISOString().split('T')[0];
    const att = state.attendance[today];
    // Update student statuses
    state.students.forEach(s => {
        const status = att[s.id];
        if (status === 'present') s.status = 'Present';
        else if (status === 'absent') s.status = 'Absent';
        else if (status === 'leave') s.status = 'Leave';
    });
    showToast('Attendance saved successfully for ' + formatDate(today), 'success');
}

// ========================
// WARDEN: LEAVE REQUESTS
// ========================
function renderLeaveRequests(container) {
    const pending = state.leaves.filter(l => l.status === 'Pending');
    const processed = state.leaves.filter(l => l.status !== 'Pending');

    container.innerHTML = `
        <div class="tab-bar">
            <button class="tab-btn active" onclick="switchLeaveTab('pending', this)">Pending (${pending.length})</button>
            <button class="tab-btn" onclick="switchLeaveTab('all', this)">All Requests (${state.leaves.length})</button>
        </div>

        <div id="leave-tab-content">
            <div class="glass-card">
                <div class="card-header">
                    <h3><i class="fas fa-envelope-open-text"></i> Pending Leave Requests</h3>
                </div>
                ${pending.length > 0 ? `
                    <div class="table-container">
                        <table>
                            <thead><tr><th>Student</th><th>From</th><th>To</th><th>Reason</th><th>Applied</th><th>Actions</th></tr></thead>
                            <tbody>
                                ${pending.map(l => `
                                    <tr>
                                        <td><strong>${l.student}</strong></td>
                                        <td>${formatDate(l.fromDate)}</td>
                                        <td>${formatDate(l.toDate)}</td>
                                        <td style="max-width:200px">${l.reason}</td>
                                        <td>${formatDate(l.appliedOn)}</td>
                                        <td>
                                            <div class="btn-group">
                                                <button class="btn btn-sm btn-success" onclick="updateLeave(${l.id}, 'Approved')"><i class="fas fa-check"></i> Approve</button>
                                                <button class="btn btn-sm btn-danger" onclick="updateLeave(${l.id}, 'Rejected')"><i class="fas fa-times"></i> Reject</button>
                                            </div>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                ` : '<div class="empty-state"><i class="fas fa-check-circle"></i><h4>All Clear!</h4><p>No pending leave requests</p></div>'}
            </div>
        </div>
    `;
}

function switchLeaveTab(tab, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const contentEl = document.getElementById('leave-tab-content');
    const leaves = tab === 'pending' ? state.leaves.filter(l => l.status === 'Pending') : state.leaves;

    contentEl.innerHTML = `
        <div class="glass-card">
            <div class="card-header">
                <h3><i class="fas fa-envelope-open-text"></i> ${tab === 'pending' ? 'Pending' : 'All'} Leave Requests</h3>
            </div>
            ${leaves.length > 0 ? `
                <div class="table-container">
                    <table>
                        <thead><tr><th>Student</th><th>From</th><th>To</th><th>Reason</th><th>Applied</th><th>Status</th>${tab === 'pending' ? '<th>Actions</th>' : ''}</tr></thead>
                        <tbody>
                            ${leaves.map(l => `
                                <tr>
                                    <td><strong>${l.student}</strong></td>
                                    <td>${formatDate(l.fromDate)}</td>
                                    <td>${formatDate(l.toDate)}</td>
                                    <td style="max-width:200px">${l.reason}</td>
                                    <td>${formatDate(l.appliedOn)}</td>
                                    <td><span class="badge ${l.status.toLowerCase()}">${l.status}</span></td>
                                    ${tab === 'pending' ? `<td>
                                        <div class="btn-group">
                                            <button class="btn btn-sm btn-success" onclick="updateLeave(${l.id}, 'Approved')"><i class="fas fa-check"></i></button>
                                            <button class="btn btn-sm btn-danger" onclick="updateLeave(${l.id}, 'Rejected')"><i class="fas fa-times"></i></button>
                                        </div>
                                    </td>` : ''}
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            ` : '<div class="empty-state"><i class="fas fa-inbox"></i><h4>No Requests</h4><p>No leave requests found</p></div>'}
        </div>
    `;
}

function updateLeave(id, status) {
    const leave = state.leaves.find(l => l.id === id);
    if (!leave) return;

    leave.status = status;
    showSection(state.role === 'warden' ? 'leaves' : 'student-leaves');
    showToast(`Leave request ${status.toLowerCase()} for ${leave.student}`, status === 'Approved' ? 'success' : 'warning');

    // Add notification
    state.notifications.unshift({
        id: Date.now(),
        type: status === 'Approved' ? 'success' : 'warning',
        icon: status === 'Approved' ? 'fa-check-circle' : 'fa-times-circle',
        message: `Leave ${status.toLowerCase()} for ${leave.student}`,
        time: 'Just now'
    });
    renderNotifications();
}

// ========================
// WARDEN/ADMIN: COMPLAINTS
// ========================
function renderComplaints(container) {
    const open = state.complaints.filter(c => c.status === 'Open').length;
    const inProgress = state.complaints.filter(c => c.status === 'In-Progress').length;
    const resolved = state.complaints.filter(c => c.status === 'Resolved').length;

    container.innerHTML = `
        <div class="stats-grid">
            <div class="glass-card stat-card red">
                <div class="stat-icon red"><i class="fas fa-exclamation-circle"></i></div>
                <div class="stat-info"><h3>${open}</h3><p>Open</p></div>
            </div>
            <div class="glass-card stat-card blue">
                <div class="stat-icon blue"><i class="fas fa-spinner"></i></div>
                <div class="stat-info"><h3>${inProgress}</h3><p>In Progress</p></div>
            </div>
            <div class="glass-card stat-card green">
                <div class="stat-icon green"><i class="fas fa-check-circle"></i></div>
                <div class="stat-info"><h3>${resolved}</h3><p>Resolved</p></div>
            </div>
        </div>

        <div class="glass-card">
            <div class="card-header">
                <h3><i class="fas fa-tools"></i> All Complaints</h3>
            </div>
            <div class="table-container">
                <table>
                    <thead><tr><th>#</th><th>Student</th><th>Room</th><th>Category</th><th>Issue</th><th>Priority</th><th>Status</th><th>Actions</th></tr></thead>
                    <tbody>
                        ${state.complaints.map(c => `
                            <tr>
                                <td>${c.id}</td>
                                <td><strong>${c.student}</strong></td>
                                <td>${c.room}</td>
                                <td>${c.category}</td>
                                <td style="max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${c.issue}">${c.issue}</td>
                                <td><span class="badge ${c.priority === 'High' ? 'rejected' : c.priority === 'Medium' ? 'pending' : 'open'}">${c.priority}</span></td>
                                <td><span class="badge ${c.status.toLowerCase().replace(' ', '-')}">${c.status}</span></td>
                                <td>
                                    <select onchange="updateComplaintStatus(${c.id}, this.value)" style="padding:6px;font-size:0.78rem;width:auto">
                                        <option value="Open" ${c.status === 'Open' ? 'selected' : ''}>Open</option>
                                        <option value="In-Progress" ${c.status === 'In-Progress' ? 'selected' : ''}>In-Progress</option>
                                        <option value="Resolved" ${c.status === 'Resolved' ? 'selected' : ''}>Resolved</option>
                                    </select>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function updateComplaintStatus(id, status) {
    const complaint = state.complaints.find(c => c.id === id);
    if (complaint) {
        complaint.status = status;
        showToast(`Complaint #${id} updated to ${status}`, 'success');
        showSection('complaints');
    }
}

// ========================
// WARDEN: STUDENTS DIRECTORY
// ========================
function renderStudentsDirectory(container) {
    container.innerHTML = `
        <div class="glass-card">
            <div class="card-header">
                <h3><i class="fas fa-address-book"></i> Students Directory</h3>
            </div>
            <div class="table-container">
                <table>
                    <thead><tr><th>Reg No</th><th>Name</th><th>Room</th><th>Block</th><th>Phone</th><th>Email</th><th>Status</th></tr></thead>
                    <tbody>
                        ${state.students.map(s => `
                            <tr>
                                <td><strong>${s.regNo}</strong></td>
                                <td>${s.name}</td>
                                <td>${s.room}</td>
                                <td>${s.block}</td>
                                <td>${s.phone}</td>
                                <td>${s.email}</td>
                                <td><span class="badge ${s.status.toLowerCase()}">${s.status}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// ========================
// WARDEN: ANNOUNCEMENTS
// ========================
function renderAnnouncements(container) {
    const announcements = state.announcements || [];

    if (!state.announcements) {
        state.announcements = [
            { id: 1, title: 'Annual Sports Day', message: 'All students are invited to participate in the hostel sports day on Feb 15, 2026. Register at the warden office.', date: '2026-02-05', priority: 'normal' },
            { id: 2, title: 'Water Supply Interruption', message: 'Water supply will be interrupted on Feb 10 from 10 AM to 2 PM for annual tank cleaning.', date: '2026-02-03', priority: 'important' },
            { id: 3, title: 'WiFi Password Updated', message: 'New WiFi credentials — SSID: HostelX_WiFi, Password: HostelX@2026. Contact IT for issues.', date: '2026-01-28', priority: 'normal' }
        ];
    }

    container.innerHTML = `
        <div class="glass-card" style="margin-bottom:1rem">
            <div class="card-header">
                <h3><i class="fas fa-bullhorn"></i> Post Announcement</h3>
            </div>
            <form onsubmit="postAnnouncement(event)">
                <div class="form-row">
                    <div class="form-group">
                        <label>Title <span class="required">*</span></label>
                        <input type="text" id="announce-title" placeholder="Announcement title" required>
                    </div>
                    <div class="form-group">
                        <label>Priority</label>
                        <select id="announce-priority">
                            <option value="normal">Normal</option>
                            <option value="important">Important</option>
                        </select>
                    </div>
                </div>
                <div class="form-group">
                    <label>Message <span class="required">*</span></label>
                    <textarea id="announce-message" placeholder="Write your announcement here..." required></textarea>
                </div>
                <button type="submit" class="btn btn-primary"><i class="fas fa-paper-plane"></i> Post Announcement</button>
            </form>
        </div>

        <div class="glass-card">
            <h3 style="margin-bottom:1rem"><i class="fas fa-history" style="color:var(--primary-light)"></i> Previous Announcements</h3>
            ${state.announcements.map(a => `
                <div class="activity-item">
                    <div class="activity-dot ${a.priority === 'important' ? 'red' : 'blue'}"></div>
                    <div class="activity-text" style="flex:1">
                        <p><strong>${a.title}</strong> ${a.priority === 'important' ? '<span class="badge rejected" style="font-size:0.65rem">IMPORTANT</span>' : ''}</p>
                        <p style="font-size:0.82rem;color:var(--text-muted);margin-top:4px">${a.message}</p>
                        <small>${formatDate(a.date)}</small>
                    </div>
                    <button class="btn btn-sm btn-danger btn-icon" onclick="deleteAnnouncement(${a.id})" title="Delete"><i class="fas fa-trash"></i></button>
                </div>
            `).join('') || '<div class="empty-state"><p>No announcements yet</p></div>'}
        </div>
    `;
}

function postAnnouncement(e) {
    e.preventDefault();
    const title = document.getElementById('announce-title').value.trim();
    const message = document.getElementById('announce-message').value.trim();
    const priority = document.getElementById('announce-priority').value;

    if (!title || !message) {
        showToast('Please fill all fields', 'warning');
        return;
    }

    if (!state.announcements) state.announcements = [];
    state.announcements.unshift({
        id: Date.now(),
        title, message, priority,
        date: new Date().toISOString().split('T')[0]
    });

    showSection('announcements');
    showToast('Announcement posted successfully!', 'success');
}

function deleteAnnouncement(id) {
    showConfirm('Delete Announcement', 'Are you sure you want to delete this announcement?', () => {
        state.announcements = state.announcements.filter(a => a.id !== id);
        showSection('announcements');
        showToast('Announcement deleted', 'info');
    });
}

// ========================
// STUDENT: ROOM DETAILS
// ========================
function renderStudentRoom(container) {
    const student = state.students.find(s => s.name === state.currentUser.name) || state.students[0];
    const room = state.rooms.find(r => r.id === student.room);

    container.innerHTML = `
        <div class="grid-2">
            <div class="glass-card">
                <div class="card-header"><h3><i class="fas fa-bed"></i> My Room</h3></div>
                <div style="text-align:center;margin-bottom:1.5rem">
                    <div style="font-size:2.5rem;font-weight:800;background:linear-gradient(135deg,var(--primary),var(--secondary));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">${student.room}</div>
                    <span class="badge occupied">${room ? room.status : 'Occupied'}</span>
                </div>
                <div class="profile-details">
                    <div class="profile-detail-item"><span class="label">Block</span><span class="value">${student.block}</span></div>
                    ${room ? `
                        <div class="profile-detail-item"><span class="label">Floor</span><span class="value">${room.floor}</span></div>
                        <div class="profile-detail-item"><span class="label">Type</span><span class="value">${room.type}</span></div>
                        <div class="profile-detail-item"><span class="label">Capacity</span><span class="value">${room.capacity} bed(s)</span></div>
                        <div class="profile-detail-item"><span class="label">Roommates</span><span class="value">${room.occupants.filter(o => o !== student.name).length > 0 ? room.occupants.filter(o => o !== student.name).join(', ') : 'None'}</span></div>
                    ` : ''}
                </div>
            </div>

            <div class="glass-card">
                <div class="card-header"><h3><i class="fas fa-clipboard-list"></i> Room Guidelines</h3></div>
                <div style="display:flex;flex-direction:column;gap:12px">
                    <div style="display:flex;gap:10px;align-items:flex-start">
                        <i class="fas fa-clock" style="color:var(--primary-light);margin-top:3px"></i>
                        <div><strong>Curfew Time</strong><p style="font-size:0.82rem;color:var(--text-muted)">10:00 PM - 6:00 AM</p></div>
                    </div>
                    <div style="display:flex;gap:10px;align-items:flex-start">
                        <i class="fas fa-volume-mute" style="color:var(--warning);margin-top:3px"></i>
                        <div><strong>Quiet Hours</strong><p style="font-size:0.82rem;color:var(--text-muted)">11:00 PM - 7:00 AM</p></div>
                    </div>
                    <div style="display:flex;gap:10px;align-items:flex-start">
                        <i class="fas fa-broom" style="color:var(--success);margin-top:3px"></i>
                        <div><strong>Room Inspection</strong><p style="font-size:0.82rem;color:var(--text-muted)">Every Saturday at 10:00 AM</p></div>
                    </div>
                    <div style="display:flex;gap:10px;align-items:flex-start">
                        <i class="fas fa-user-friends" style="color:var(--accent);margin-top:3px"></i>
                        <div><strong>Visitor Hours</strong><p style="font-size:0.82rem;color:var(--text-muted)">4:00 PM - 8:00 PM (Common Area only)</p></div>
                    </div>
                    <div style="display:flex;gap:10px;align-items:flex-start">
                        <i class="fas fa-phone" style="color:var(--danger);margin-top:3px"></i>
                        <div><strong>Emergency Contact</strong><p style="font-size:0.82rem;color:var(--text-muted)">Warden: +91 98765 43211</p></div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ========================
// STUDENT: FEE PAYMENT
// ========================
function renderStudentFees(container) {
    const student = state.students.find(s => s.name === state.currentUser.name) || state.students[0];
    const myTransactions = state.feeTransactions.filter(t => t.studentId === student.id);
    const pendingAmount = student.feeAmount - student.feePaid;

    container.innerHTML = `
        <div class="grid-2">
            <div class="glass-card">
                <div class="card-header"><h3><i class="fas fa-file-invoice-dollar"></i> Fee Summary</h3></div>
                <div class="fee-summary">
                    <div class="fee-item">
                        <div class="fee-label">Total Fee</div>
                        <div class="fee-amount">₹${student.feeAmount.toLocaleString()}</div>
                    </div>
                    <div class="fee-item">
                        <div class="fee-label">Amount Paid</div>
                        <div class="fee-amount paid">₹${student.feePaid.toLocaleString()}</div>
                    </div>
                    <div class="fee-item">
                        <div class="fee-label">Pending</div>
                        <div class="fee-amount pending">₹${pendingAmount.toLocaleString()}</div>
                    </div>
                    <div class="fee-item">
                        <div class="fee-label">Status</div>
                        <div style="margin-top:4px"><span class="badge ${pendingAmount === 0 ? 'paid' : 'unpaid'}">${pendingAmount === 0 ? 'Fully Paid' : 'Partially Paid'}</span></div>
                    </div>
                </div>
                <div>
                    <div style="display:flex;justify-content:space-between;margin-bottom:6px">
                        <span style="font-size:0.82rem">Payment Progress</span>
                        <span style="font-size:0.82rem;font-weight:600">${Math.round((student.feePaid / student.feeAmount) * 100)}%</span>
                    </div>
                    <div class="progress-bar" style="height:12px">
                        <div class="progress-fill ${pendingAmount === 0 ? 'green' : 'orange'}" style="width:${(student.feePaid / student.feeAmount) * 100}%"></div>
                    </div>
                </div>
            </div>

            <div class="glass-card">
                <div class="card-header"><h3><i class="fas fa-credit-card"></i> Make Payment</h3></div>
                ${pendingAmount > 0 ? `
                    <form onsubmit="processPayment(event)">
                        <div class="form-group">
                            <label>Payment Amount (₹)</label>
                            <input type="number" id="pay-amount" min="1" max="${pendingAmount}" value="${pendingAmount}" required>
                        </div>
                        <div class="form-group">
                            <label>Payment Method</label>
                            <select id="pay-method">
                                <option value="UPI">UPI / Google Pay / PhonePe</option>
                                <option value="Debit Card">Debit Card</option>
                                <option value="Credit Card">Credit Card</option>
                                <option value="Net Banking">Net Banking</option>
                                <option value="Bank Transfer">Bank Transfer (NEFT/IMPS)</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width:100%"><i class="fas fa-rupee-sign"></i> Pay Now</button>
                    </form>
                ` : `
                    <div class="empty-state">
                        <i class="fas fa-check-circle" style="color:var(--success)"></i>
                        <h4>All Fees Paid!</h4>
                        <p>You have no pending fee payments.</p>
                    </div>
                `}
            </div>
        </div>

        <div class="glass-card">
            <div class="card-header"><h3><i class="fas fa-history"></i> Payment History</h3></div>
            ${myTransactions.length > 0 ? `
                <div class="table-container">
                    <table>
                        <thead><tr><th>Receipt</th><th>Amount</th><th>Method</th><th>Date</th><th>Status</th></tr></thead>
                        <tbody>
                            ${myTransactions.map(t => `
                                <tr>
                                    <td><strong>${t.receipt}</strong></td>
                                    <td>₹${t.amount.toLocaleString()}</td>
                                    <td>${t.method}</td>
                                    <td>${formatDate(t.date)}</td>
                                    <td><span class="badge approved">${t.status}</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            ` : '<div class="empty-state"><p>No payment history found</p></div>'}
        </div>
    `;
}

function processPayment(e) {
    e.preventDefault();
    const student = state.students.find(s => s.name === state.currentUser.name) || state.students[0];
    const amount = parseInt(document.getElementById('pay-amount').value);
    const method = document.getElementById('pay-method').value;
    const pending = student.feeAmount - student.feePaid;

    if (amount <= 0 || amount > pending) {
        showToast(`Please enter a valid amount (max ₹${pending.toLocaleString()})`, 'warning');
        return;
    }

    // Process payment
    student.feePaid += amount;
    if (student.feePaid >= student.feeAmount) {
        student.fees = 'Paid';
        student.feePaid = student.feeAmount;
    }

    const receipt = 'RCP' + String(state.feeTransactions.length + 1).padStart(3, '0');
    state.feeTransactions.push({
        id: Date.now(),
        studentId: student.id,
        student: student.name,
        amount,
        date: new Date().toISOString().split('T')[0],
        method,
        status: 'Success',
        receipt
    });

    showSection('fees');
    showToast(`Payment of ₹${amount.toLocaleString()} successful! Receipt: ${receipt}`, 'success');
}

// ========================
// STUDENT: LEAVE APPLICATION
// ========================
function renderStudentLeaveForm(container) {
    const student = state.students.find(s => s.name === state.currentUser.name) || state.students[0];
    const myLeaves = state.leaves.filter(l => l.studentId === student.id);

    container.innerHTML = `
        <div class="grid-2">
            <div class="glass-card">
                <div class="card-header"><h3><i class="fas fa-plane-departure"></i> Apply for Leave</h3></div>
                <form onsubmit="submitLeave(event)">
                    <div class="form-row">
                        <div class="form-group">
                            <label>From Date <span class="required">*</span></label>
                            <input type="date" id="leave-from" required min="${new Date().toISOString().split('T')[0]}">
                        </div>
                        <div class="form-group">
                            <label>To Date <span class="required">*</span></label>
                            <input type="date" id="leave-to" required min="${new Date().toISOString().split('T')[0]}">
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Reason <span class="required">*</span></label>
                        <textarea id="leave-reason" placeholder="Please explain the reason for your leave..." rows="4" required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width:100%"><i class="fas fa-paper-plane"></i> Submit Leave Request</button>
                </form>
            </div>

            <div class="glass-card">
                <div class="card-header"><h3><i class="fas fa-history"></i> My Leave History</h3></div>
                ${myLeaves.length > 0 ? myLeaves.map(l => `
                    <div class="activity-item">
                        <div class="activity-dot ${l.status === 'Pending' ? 'orange' : l.status === 'Approved' ? 'green' : 'red'}"></div>
                        <div class="activity-text">
                            <p>${l.reason}</p>
                            <small>${formatDate(l.fromDate)} to ${formatDate(l.toDate)}</small>
                            <div style="margin-top:4px"><span class="badge ${l.status.toLowerCase()}">${l.status}</span></div>
                        </div>
                    </div>
                `).join('') : '<div class="empty-state"><i class="fas fa-inbox"></i><h4>No Leaves</h4><p>You haven\'t applied for any leave yet</p></div>'}
            </div>
        </div>
    `;
}

function submitLeave(e) {
    e.preventDefault();
    const student = state.students.find(s => s.name === state.currentUser.name) || state.students[0];
    const fromDate = document.getElementById('leave-from').value;
    const toDate = document.getElementById('leave-to').value;
    const reason = document.getElementById('leave-reason').value.trim();

    if (!fromDate || !toDate || !reason) {
        showToast('Please fill all fields', 'warning');
        return;
    }

    if (new Date(toDate) < new Date(fromDate)) {
        showToast('End date cannot be before start date', 'error');
        return;
    }

    state.leaves.push({
        id: Date.now(),
        studentId: student.id,
        student: student.name,
        fromDate, toDate, reason,
        status: 'Pending',
        appliedOn: new Date().toISOString().split('T')[0]
    });

    // Add notification
    state.notifications.unshift({
        id: Date.now(),
        type: 'info',
        icon: 'fa-envelope-open-text',
        message: `New leave request from ${student.name}`,
        time: 'Just now'
    });
    renderNotifications();

    showSection('student-leaves');
    showToast('Leave application submitted successfully!', 'success');
}

// ========================
// STUDENT: COMPLAINTS
// ========================
function renderStudentComplaints(container) {
    const student = state.students.find(s => s.name === state.currentUser.name) || state.students[0];
    const myComplaints = state.complaints.filter(c => c.studentId === student.id);

    container.innerHTML = `
        <div class="grid-2">
            <div class="glass-card">
                <div class="card-header"><h3><i class="fas fa-headset"></i> File a Complaint</h3></div>
                <form onsubmit="submitComplaint(event)">
                    <div class="form-row">
                        <div class="form-group">
                            <label>Category <span class="required">*</span></label>
                            <select id="complaint-category" required>
                                <option value="">Select Category</option>
                                <option value="Plumbing">Plumbing</option>
                                <option value="Electrical">Electrical</option>
                                <option value="Furniture">Furniture</option>
                                <option value="Cleaning">Cleaning</option>
                                <option value="Internet">Internet/WiFi</option>
                                <option value="Security">Security</option>
                                <option value="Food">Food/Mess</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Priority</label>
                            <select id="complaint-priority">
                                <option value="Low">Low</option>
                                <option value="Medium" selected>Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Description <span class="required">*</span></label>
                        <textarea id="complaint-desc" placeholder="Describe your issue in detail..." rows="4" required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width:100%"><i class="fas fa-paper-plane"></i> Submit Complaint</button>
                </form>
            </div>

            <div class="glass-card">
                <div class="card-header"><h3><i class="fas fa-history"></i> My Complaints</h3></div>
                ${myComplaints.length > 0 ? myComplaints.map(c => `
                    <div class="activity-item">
                        <div class="activity-dot ${c.status === 'Resolved' ? 'green' : c.status === 'In-Progress' ? 'blue' : 'red'}"></div>
                        <div class="activity-text">
                            <p><strong>${c.category}</strong> — ${c.issue}</p>
                            <small>Filed on ${formatDate(c.date)} • Assigned: ${c.assignedTo}</small>
                            <div style="margin-top:4px">
                                <span class="badge ${c.priority === 'High' ? 'rejected' : c.priority === 'Medium' ? 'pending' : 'open'}">${c.priority}</span>
                                <span class="badge ${c.status.toLowerCase().replace(' ', '-')}">${c.status}</span>
                            </div>
                        </div>
                    </div>
                `).join('') : '<div class="empty-state"><i class="fas fa-check-circle"></i><h4>No Complaints</h4><p>You haven\'t filed any complaints</p></div>'}
            </div>
        </div>
    `;
}

function submitComplaint(e) {
    e.preventDefault();
    const student = state.students.find(s => s.name === state.currentUser.name) || state.students[0];
    const category = document.getElementById('complaint-category').value;
    const priority = document.getElementById('complaint-priority').value;
    const desc = document.getElementById('complaint-desc').value.trim();

    if (!category || !desc) {
        showToast('Please fill all required fields', 'warning');
        return;
    }

    state.complaints.push({
        id: state.complaints.length + 1,
        studentId: student.id,
        student: student.name,
        room: student.room,
        category, priority,
        issue: desc,
        status: 'Open',
        date: new Date().toISOString().split('T')[0],
        assignedTo: 'Unassigned'
    });

    state.notifications.unshift({
        id: Date.now(),
        type: 'warning',
        icon: 'fa-exclamation-triangle',
        message: `New ${category} complaint from ${student.name}`,
        time: 'Just now'
    });
    renderNotifications();

    showSection('student-complaints');
    showToast('Complaint submitted successfully!', 'success');
}

// ========================
// STUDENT: MESS MENU
// ========================
function renderMessMenu(container) {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = days[new Date().getDay()];

    container.innerHTML = `
        <div class="glass-card" style="margin-bottom:1rem">
            <div class="card-header">
                <h3><i class="fas fa-utensils"></i> Weekly Mess Menu</h3>
                <span class="badge active">${today}</span>
            </div>
        </div>

        <div class="grid-3">
            ${Object.entries(state.messMenu).map(([day, meals]) => `
                <div class="glass-card mess-day ${day === today ? 'today' : ''}">
                    <h4><i class="fas fa-calendar-day"></i> ${day}</h4>
                    <div class="meal-item"><span class="meal-type">🌅 Breakfast</span><span class="meal-desc">${meals.breakfast}</span></div>
                    <div class="meal-item"><span class="meal-type">☀️ Lunch</span><span class="meal-desc">${meals.lunch}</span></div>
                    <div class="meal-item"><span class="meal-type">🍵 Snacks</span><span class="meal-desc">${meals.snacks}</span></div>
                    <div class="meal-item"><span class="meal-type">🌙 Dinner</span><span class="meal-desc">${meals.dinner}</span></div>
                </div>
            `).join('')}
        </div>
    `;
}

// ========================
// PROFILE
// ========================
function renderProfile(container) {
    const user = state.currentUser;
    const student = state.role === 'student' ? (state.students.find(s => s.name === user.name) || state.students[0]) : null;

    container.innerHTML = `
        <div class="grid-2">
            <div class="glass-card profile-card">
                <div class="profile-pic">${user.name.charAt(0)}</div>
                <h2>${user.name}</h2>
                <div class="profile-role">${user.role.charAt(0).toUpperCase() + user.role.slice(1)}</div>
                <div class="profile-details">
                    <div class="profile-detail-item"><span class="label">Email</span><span class="value">${user.email}</span></div>
                    <div class="profile-detail-item"><span class="label">Phone</span><span class="value">${user.phone}</span></div>
                    <div class="profile-detail-item"><span class="label">Role</span><span class="value"><span class="badge active">${user.role.toUpperCase()}</span></span></div>
                    ${student ? `
                        <div class="profile-detail-item"><span class="label">Reg No</span><span class="value">${student.regNo}</span></div>
                        <div class="profile-detail-item"><span class="label">Room</span><span class="value">${student.room}</span></div>
                        <div class="profile-detail-item"><span class="label">Block</span><span class="value">${student.block}</span></div>
                        <div class="profile-detail-item"><span class="label">Fee Status</span><span class="value"><span class="badge ${student.fees === 'Paid' ? 'paid' : 'unpaid'}">${student.fees}</span></span></div>
                        <div class="profile-detail-item"><span class="label">Joined</span><span class="value">${formatDate(student.joinDate)}</span></div>
                    ` : `
                        <div class="profile-detail-item"><span class="label">Department</span><span class="value">Hostel Administration</span></div>
                        <div class="profile-detail-item"><span class="label">Since</span><span class="value">January 2020</span></div>
                    `}
                </div>
            </div>

            <div class="glass-card">
                <div class="card-header"><h3><i class="fas fa-edit"></i> Update Profile</h3></div>
                <form onsubmit="updateProfile(event)">
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" id="profile-edit-name" value="${user.name}">
                    </div>
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" id="profile-edit-email" value="${user.email}">
                    </div>
                    <div class="form-group">
                        <label>Phone</label>
                        <input type="tel" id="profile-edit-phone" value="${user.phone}">
                    </div>
                    <hr style="border:none;border-top:1px solid var(--glass-border);margin:1.5rem 0">
                    <h4 style="font-size:0.95rem;margin-bottom:1rem"><i class="fas fa-lock" style="color:var(--primary-light)"></i> Change Password</h4>
                    <div class="form-group">
                        <label>Current Password</label>
                        <input type="password" id="profile-current-pwd" placeholder="Enter current password">
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>New Password</label>
                            <input type="password" id="profile-new-pwd" placeholder="New password">
                        </div>
                        <div class="form-group">
                            <label>Confirm Password</label>
                            <input type="password" id="profile-confirm-pwd" placeholder="Confirm password">
                        </div>
                    </div>
                    <button type="submit" class="btn btn-primary"><i class="fas fa-save"></i> Save Changes</button>
                </form>
            </div>
        </div>
    `;
}

function updateProfile(e) {
    e.preventDefault();
    const name = document.getElementById('profile-edit-name').value.trim();
    const email = document.getElementById('profile-edit-email').value.trim();
    const phone = document.getElementById('profile-edit-phone').value.trim();
    const currentPwd = document.getElementById('profile-current-pwd').value;
    const newPwd = document.getElementById('profile-new-pwd').value;
    const confirmPwd = document.getElementById('profile-confirm-pwd').value;

    if (currentPwd) {
        if (currentPwd !== credentials[state.role].password) {
            showToast('Current password is incorrect', 'error');
            return;
        }
        if (newPwd.length < 6) {
            showToast('New password must be at least 6 characters', 'warning');
            return;
        }
        if (newPwd !== confirmPwd) {
            showToast('Passwords do not match', 'error');
            return;
        }
        credentials[state.role].password = newPwd;
        showToast('Password updated successfully!', 'success');
    }

    state.currentUser.name = name;
    state.currentUser.email = email;
    state.currentUser.phone = phone;
    credentials[state.role].name = name;
    credentials[state.role].email = email;
    credentials[state.role].phone = phone;

    // Update UI
    document.getElementById('user-role-name').textContent = name;
    document.getElementById('top-avatar').textContent = name.charAt(0);
    document.getElementById('profile-avatar-large').textContent = name.charAt(0);
    document.getElementById('profile-name').textContent = name;
    document.getElementById('profile-email').textContent = email;

    showToast('Profile updated successfully!', 'success');
    showSection('profile');
}

// ========================
// UTILITY FUNCTIONS
// ========================
function formatDate(dateStr) {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

// Keyboard shortcut: Escape to close modals
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        closeConfirm();
        document.getElementById('notifications-dropdown').classList.add('hidden');
        document.getElementById('profile-dropdown').classList.add('hidden');
    }
});

// Prevent body scroll when modal is open
const observer = new MutationObserver(() => {
    const modalOpen = !document.getElementById('modal').classList.contains('hidden') || !document.getElementById('confirm-dialog').classList.contains('hidden');
    document.body.style.overflow = modalOpen ? 'hidden' : '';
});

observer.observe(document.getElementById('modal'), { attributes: true, attributeFilter: ['class'] });
observer.observe(document.getElementById('confirm-dialog'), { attributes: true, attributeFilter: ['class'] });
