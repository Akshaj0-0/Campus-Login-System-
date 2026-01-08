let studentData = {
    name: "",
    id: "",
    course: "B.Tech CSE",
    grades: [
        { subject: "Data Structures", grade: "A" },
        { subject: "Web Development", grade: "A+" },
        { subject: "Mathematics II", grade: "B+" }
    ]
};

let facultyData = {
    name: "",
    id: "",
    department: "Computer Science",
    schedule: [
        { time: "09:00 AM", class: "Intro to AI" },
        { time: "11:00 AM", class: "Office Hours" },
        { time: "02:00 PM", class: "Web Dev Lab" }
    ]
};

let currentTab = 'student';
const loginSection = document.getElementById('login-section');
const studentDashboard = document.getElementById('student-dashboard');
const facultyDashboard = document.getElementById('faculty-dashboard');

const nameInput = document.getElementById('user-name');
const idInput = document.getElementById('user-id');
const passInput = document.getElementById('user-pass');

const errorMsg = document.getElementById('error-msg');
const tabBtns = document.querySelectorAll('.tab-btn');
const loginBtn = document.querySelector('.login-submit-btn');

function switchTab(role) {
    currentTab = role;
    errorMsg.classList.add('hidden');
    
    tabBtns.forEach(btn => btn.classList.remove('active-tab'));
    
    if(role === 'student') {
        tabBtns[0].classList.add('active-tab');
        document.querySelector('.active-tab').style.borderBottomColor = '#00d2ff';
        loginBtn.style.background = 'linear-gradient(135deg, #00d2ff, #3a7bd5)';
    } else {
        tabBtns[1].classList.add('active-tab');
        document.querySelector('.active-tab').style.borderBottomColor = '#ff512f';
        loginBtn.style.background = 'linear-gradient(135deg, #ff512f, #dd2476)';
    }
}

function attemptLogin() {
    const name = nameInput.value.trim();
    const id = idInput.value.trim();
    const pass = passInput.value.trim();

    if (!name || !id || !pass) {
        showError("Please fill in all fields.");
        return;
    }

    const alphaNumericRegex = /^[a-zA-Z0-9]+$/;

    if (!alphaNumericRegex.test(id)) {
        showError("ID must be alphanumeric (letters & numbers only).");
        return;
    }
    
    if (!alphaNumericRegex.test(pass)) {
        showError("Password must be alphanumeric (letters & numbers only).");
        return;
    }

    loginSuccess(currentTab, name, id);
}

function loginSuccess(role, name, id) {
    errorMsg.classList.add('hidden');
    loginSection.classList.add('hidden');

    if (role === 'student') {
        studentData.name = name;
        studentData.id = id;
        renderStudentDashboard();
        studentDashboard.classList.remove('hidden');
    } else {
        facultyData.name = name;
        facultyData.id = id;
        renderFacultyDashboard();
        facultyDashboard.classList.remove('hidden');
    }
    
    nameInput.value = '';
    idInput.value = '';
    passInput.value = '';
}

function showError(msg) {
    errorMsg.classList.remove('hidden');
    errorMsg.textContent = msg;
}

function logout() {
    studentDashboard.classList.add('hidden');
    facultyDashboard.classList.add('hidden');
    loginSection.classList.remove('hidden');
}

function getInitials(name) {
    return name
        .split(' ')
        .map(n => n[0])
        .join('')
        .substring(0,2)
        .toUpperCase();
}

function renderStudentDashboard() {
    document.getElementById('stu-avatar').textContent = getInitials(studentData.name);
    
    document.getElementById('student-info').innerHTML = `
        <p><strong>Name:</strong> ${studentData.name}</p>
        <p><strong>ID:</strong> ${studentData.id}</p>
        <p><strong>Program:</strong> ${studentData.course}</p>
    `;

    document.getElementById('student-grades').innerHTML = studentData.grades.map(item => 
        `<li><span>${item.subject}</span> <b>${item.grade}</b></li>`
    ).join('');
}

function renderFacultyDashboard() {
    document.getElementById('fac-avatar').textContent = getInitials(facultyData.name);

    document.getElementById('faculty-info').innerHTML = `
        <p><strong>Name:</strong> ${facultyData.name}</p>
        <p><strong>ID:</strong> ${facultyData.id}</p>
        <p><strong>Dept:</strong> ${facultyData.department}</p>
    `;

    document.getElementById('faculty-schedule').innerHTML = facultyData.schedule.map(item => 
        `<li><strong>${item.time}</strong> <span>${item.class}</span></li>`
    ).join('');
}