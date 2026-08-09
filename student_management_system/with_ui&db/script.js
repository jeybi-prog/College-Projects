const SUPABASE_URL = "https://fgnrpevtbwehwyqalqdi.supabase.co";
const SUPABASE_KEY = "sb_publishable_RV69vpkkHB3ynsffdTMESA_jbyOTK7C";

const SUPABASE = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const studentSection = document.getElementById("studentSection");
const loginSection = document.getElementById("loginSection");
const logoutBtn = document.getElementById("logoutBtn");
const dashboardPage = document.getElementById("dashboardPage");
const settingsPage = document.getElementById("settingsPage");
const sidebar = document.querySelector(".sidebar");

function updateUI(session) {

    if (session) {

        loginSection.style.display = "none";
        studentSection.style.display = "block";
        dashboardPage.style.display = "block";
        settingsPage.style.display = "none";

        logoutBtn.style.display = "block";

        sidebar.style.display = "flex";

        document.querySelector(".navigation").style.display = "flex";

    } else {

        loginSection.style.display = "block";
        studentSection.style.display = "none";
        dashboardPage.style.display = "none";
        settingsPage.style.display = "none";

        logoutBtn.style.display = "none";

        sidebar.style.display = "none";

        document.querySelector(".navigation").style.display = "none"

    }

}



// Check session(wether login or not)
async function checkSession() {

    const { data, error } = await SUPABASE.auth.getSession();

    if (error) {
        console.error("Session check failed:", error.message);
        return;
    }

    updateUI(data.session);
}

checkSession();

// check if login or logout
SUPABASE.auth.onAuthStateChange(function (event, session) {

    updateUI(session);

    if (session) {
        console.log("✅ Logged in:", session.user.email);
    } else {
        console.log("❌ Logged out");
    }

});





let students = [];
let editingIndex = -1;



// Login
document.getElementById("loginBtn").addEventListener("click", async function () {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (email == "" || password == "") {
        console.log("Please enter email and password.")
        return;

    }

    const {data, error} = await SUPABASE.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        console.error("Login failed:", error.message);
        return;
    }

    console.log("✅ Login successful!");
    console.log("User:", data.user);

});

// Logout
document.getElementById("logoutBtn")
.addEventListener("click", async function () {

    const { error } = await SUPABASE.auth.signOut();

    if (error) {
        console.error("Logout failed:", error.message);
        return;
    }

    console.log("✅ Logout successful!");

});


// Add / Save Student
let addButton = document.getElementById("addBtn");

addButton.addEventListener("click", async function () {

    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value.trim();
    let course = document.getElementById("course").value.trim();

    if (name === "" || age === "" || course === "") {
        document.getElementById("output").innerHTML =
            "Please fill all the fields.";
        return;
    }

    let student = {
        name,
        age,
        course
    };

    if (editingIndex === -1) {
        const { data, error } = await SUPABASE.from("students")
        .insert([student])
        .select()

        if (error) {
            console.error("Failed to add student:", error);
            return;
        }

        students.push(data[0]);
    } else {
        const studentId = students[editingIndex].id;

    const { data, error } = await SUPABASE
        .from("students")
        .update(student)
        .eq("id", studentId)
        .select();

    if (error) {
        console.error("Failed to update student:", error);
        return;
    }

    students[editingIndex] = data[0];

    editingIndex = -1;
    addButton.innerHTML = "Add Student";

    }

    clearInputs();
    displayStudents();
});



// Display Students
function displayStudents() {

    let output = document.getElementById("output");

    let searchText = document.getElementById("searchInput").value.toLowerCase();
    const studentCount = document.getElementById("studentCount");

    output.innerHTML = "";

    if (students.length === 0) {
        output.innerHTML = "No student added yet.";
        return;
    }

    let visibleStudents = 0;

    for (let i = 0; i < students.length; i++) {
        let buttonHTML = "";

        if (editingIndex === i) {
            
            buttonHTML = `
            <button onclick="cancelEdit()">Cancel</button>
            `;
            
        } else {
            
            buttonHTML = `
            <button onclick="editStudent(${i})">Edit</button>
            `;
            
        }
        
        if (students[i].name.toLowerCase().includes(searchText) ||
            students[i].age.toString().includes(searchText) ||
            students[i].course.toLowerCase().includes(searchText)) {
            visibleStudents++;
            output.innerHTML += `
                <div class="student-card">
    
                    <h3>${students[i].name}</h3>
                    <p>Age: ${students[i].age}</p>
                    <p>Course: ${students[i].course}</p>
    
                    ${buttonHTML}
    
                    <button onclick="deleteStudent(${i})">
                        Delete
                    </button>
    
                </div>
            `;

        }
    }

    studentCount.textContent =
    `${visibleStudents} student${visibleStudents === 1 ? "" : "s"}`;

    upadateSummary();
    displayRecentStudents();
    

}


// display recent students
function displayRecentStudents() {

    const recentStudentsList =
        document.getElementById("recentStudentsList");

    recentStudentsList.innerHTML = "";

    if (students.length === 0) {

        recentStudentsList.innerHTML = `
            <p class="emptyRecentStudents">
                No students added yet.
            </p>
        `;

        return;
    }

    const recentStudents =
        students.slice(-5).reverse();

    for (let i = 0; i < recentStudents.length; i++) {

        recentStudentsList.innerHTML += `
            <div class="recentStudentItem">

                <div class="recentStudentInfo">

                    <h3>${recentStudents[i].name}</h3>

                    <p>
                        Age: ${recentStudents[i].age}
                    </p>

                </div>

                <div class="recentStudentCourse">
                    ${recentStudents[i].course}
                </div>

            </div>
        `;
    }
}




// Upadate dashboard summary
function upadateSummary() {
    // total students
    document.getElementById("totalStudents").textContent = students.length;

    // get unique courses
    const courses = new Set(
        students.map(student => student.courses)
    );

    document.getElementById("totalCourses").textContent = courses.size;

}


// Edit Student
function editStudent(index) {

    document.getElementById("name").value = students[index].name;
    document.getElementById("age").value = students[index].age;
    document.getElementById("course").value = students[index].course;

    editingIndex = index;

    addButton.innerHTML = "Save Changes";

    displayStudents();

}


// Cancel Edit
function cancelEdit() {

    editingIndex = -1;

    addButton.innerHTML = "Add Student";

    clearInputs();

    displayStudents();

}


// Delete One Student
async function deleteStudent(index) {
    const studentId = students[index].id;

    const { error } = await SUPABASE
        .from("students")
        .delete()
        .eq("id", studentId);

    if (error) {
        console.error("Failed to delete student:", error);
        return;
    }

    students.splice(index, 1);

    if (editingIndex === index) {
        editingIndex = -1;
        addButton.innerHTML = "Add Student";
        clearInputs();
    }

    displayStudents();

}


// Delete All Students
document.getElementById("deleteAllBtn")
.addEventListener("click", async function () {
    const { error } = await SUPABASE
        .from("students")
        .delete()
        .neq("id", 0);

    if (error) {
        console.error("Failed to delete all students:", error);
        return;
    }

    students = [];
    editingIndex = -1;

    addButton.innerHTML = "Add Student";

    clearInputs();

    displayStudents();

});


// Reset Inputs
document.getElementById("resetBtn")
.addEventListener("click", function () {

    clearInputs();

});


// Search Student
let searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {

    let searchText = searchInput.value.toLowerCase();

    displayStudents();

});

// Sort Student

let sortAscStudent = document.getElementById("sortAscBtn");

sortAscStudent.addEventListener("click", function () {
    students.sort(function(a, b) {
        return a.name.localeCompare(b.name);
    });

    displayStudents();

});

let sortDescStudent = document.getElementById("sortDescBtn");

sortDescStudent.addEventListener("click", function () {
    students.sort(function(a, b) {
        return b.name.localeCompare(a.name);
    });

    displayStudents();

});


// Helper Function
function clearInputs() {

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";

}

function setActiveButton(activeButton) {
    dashboardBtn.classList.remove("active");
    studentsBtn.classList.remove("active");
    settingsBtn.classList.remove("active");

    activeButton.classList.add("active");
}




async function loadStudents() {

    const { data, error } = await SUPABASE
        .from("students")
        .select("*");

    if (error) {
        console.error("❌ Connection failed:", error);
        return;
    }

    students = data;

    displayStudents();
}

loadStudents();


const dashboardBtn = document.getElementById("dashboardBtn");
const studentsBtn = document.getElementById("studentsBtn");
const settingsBtn = document.getElementById("settingsBtn");


// Show Dashboard
dashboardBtn.addEventListener("click", function () {

    dashboardPage.style.display = "block";
    studentSection.style.display = "none";
    settingsPage.style.display = "none";

    setActiveButton(dashboardBtn);

});


// Show Students
studentsBtn.addEventListener("click", function () {

    dashboardPage.style.display = "none";
    studentSection.style.display = "block";
    settingsPage.style.display = "none";

    setActiveButton(studentsBtn);
});


// Show Settings
settingsBtn.addEventListener("click", function () {

    dashboardPage.style.display = "none";
    studentSection.style.display = "none";
    settingsPage.style.display = "block";

    setActiveButton(settingsBtn);
});



// Dashboard Quick Actions
const quickAddStudentBtn =
    document.getElementById("quickAddStudentBtn");

const quickStudentsBtn =
    document.getElementById("quickStudentsBtn");


// Add Student button
quickAddStudentBtn.addEventListener("click", function () {

    studentsBtn.click();

    document.getElementById("name").focus();

});


// View Students button
quickStudentsBtn.addEventListener("click", function () {

    studentsBtn.click();

});
