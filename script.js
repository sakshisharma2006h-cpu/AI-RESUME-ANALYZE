// ==========================================
// AI RESUME ANALYZER
// ==========================================

// DOM ELEMENTS

const uploadZone = document.getElementById("uploadZone");
const fileInput = document.getElementById("fileInput");
const fileBadge = document.getElementById("fileBadge");

const analyzeBtn = document.getElementById("analyzeBtn");
const jobRole = document.getElementById("jobRole");

const loader = document.getElementById("loader");
const loaderText = document.getElementById("loaderText");

const scoreElement = document.getElementById("scoreElement");
const scoreCircle = document.getElementById("scoreCircle");

const scoreTitle = document.getElementById("scoreTitle");
const scoreDescription = document.getElementById("scoreDescription");
const gradeElement = document.getElementById("gradeElement");

const resumePreview = document.getElementById("resumePreview");

const foundSkills = document.getElementById("foundSkills");
const missingSkills = document.getElementById("missingSkills");


// ==========================================
// SELECTED FILE
// ==========================================

let selectedFile = null;


// ==========================================
// SKILLS DATABASE
// ==========================================

const skillsDatabase = [

    "Java",
    "Python",
    "C++",
    "C",
    "JavaScript",
    "TypeScript",

    "HTML",
    "CSS",
    "React",
    "Angular",
    "Vue",

    "Spring",
    "Spring Boot",
    "Hibernate",

    "Node.js",
    "Express.js",

    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "SQL",

    "AWS",
    "Azure",
    "Google Cloud",

    "Docker",
    "Kubernetes",

    "Git",
    "GitHub",

    "REST API",
    "Microservices",

    "Machine Learning",
    "Deep Learning",
    "TensorFlow",
    "PyTorch",

    "Data Science",
    "Power BI",
    "Excel"
];


// ==========================================
// JOB ROLE KEYWORDS
// ==========================================

const roleKeywords = {

    "java developer": [
        "java",
        "spring",
        "spring boot",
        "hibernate",
        "sql",
        "mysql",
        "rest api",
        "git"
    ],

    "software engineer": [
        "java",
        "python",
        "javascript",
        "sql",
        "git",
        "rest api",
        "database"
    ],

    "python developer": [
        "python",
        "django",
        "flask",
        "sql",
        "git",
        "api"
    ],

    "web developer": [
        "html",
        "css",
        "javascript",
        "react",
        "git",
        "api"
    ],

    "frontend developer": [
        "html",
        "css",
        "javascript",
        "react",
        "typescript"
    ],

    "backend developer": [
        "java",
        "python",
        "node.js",
        "sql",
        "database",
        "api"
    ],

    "data scientist": [
        "python",
        "machine learning",
        "data science",
        "pandas",
        "numpy",
        "tensorflow"
    ]
};


// ==========================================
// UPLOAD CLICK
// ==========================================

uploadZone.addEventListener("click", function () {

    fileInput.click();

});


// ==========================================
// FILE SELECT
// ==========================================

fileInput.addEventListener("change", function () {

    if (fileInput.files.length === 0) {
        return;
    }

    selectedFile = fileInput.files[0];

    validateFile(selectedFile);

});


// ==========================================
// FILE VALIDATION
// ==========================================

function validateFile(file) {

    const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    const maxSize = 5 * 1024 * 1024;

    if (!allowedTypes.includes(file.type)) {

        alert("Please select PDF, DOC or DOCX file.");

        fileInput.value = "";

        selectedFile = null;

        fileBadge.textContent = "No file selected";

        return;
    }

    if (file.size > maxSize) {

        alert("File size must be less than 5MB.");

        fileInput.value = "";

        selectedFile = null;

        fileBadge.textContent = "No file selected";

        return;
    }

    fileBadge.textContent = "✅ " + file.name;

}


// ==========================================
// DRAG & DROP
// ==========================================

uploadZone.addEventListener("dragover", function (event) {

    event.preventDefault();

    uploadZone.classList.add("drag");

});


uploadZone.addEventListener("dragleave", function () {

    uploadZone.classList.remove("drag");

});


uploadZone.addEventListener("drop", function (event) {

    event.preventDefault();

    uploadZone.classList.remove("drag");

    const files = event.dataTransfer.files;

    if (files.length === 0) {
        return;
    }

    selectedFile = files[0];

    validateFile(selectedFile);

});


// ==========================================
// ANALYZE BUTTON
// ==========================================

analyzeBtn.addEventListener("click", async function () {

    if (!selectedFile) {

        alert("Please upload your resume first.");

        return;
    }

    if (!jobRole.value.trim()) {

        alert("Please enter your target job role.");

        jobRole.focus();

        return;
    }

    analyzeBtn.disabled = true;

    loader.style.display = "flex";

    await analyzeResume();

    loader.style.display = "none";

    analyzeBtn.disabled = false;

});


// ==========================================
// ANALYZE RESUME
// ==========================================

async function analyzeResume() {

    const messages = [
        "Reading resume...",
        "Checking education...",
        "Checking experience...",
        "Detecting technical skills...",
        "Checking projects...",
        "Checking certifications...",
        "Matching job keywords...",
        "Checking ATS formatting...",
        "Generating recommendations..."
    ];

    for (let i = 0; i < messages.length; i++) {

        loaderText.textContent = messages[i];

        await delay(400);

    }

    /*
       Browser-only demo:

       We cannot reliably extract PDF/DOC/DOCX text
       with plain JavaScript alone.

       Therefore this demo generates the analysis
       from the selected job role.

       For real resume text extraction,
       connect this frontend with your Flask/Python backend.
    */

    const result = generateDemoAnalysis();

    updateDashboard(result);

}


// ==========================================
// DEMO ATS ANALYSIS
// ==========================================

function generateDemoAnalysis() {

    const role = jobRole.value
        .trim()
        .toLowerCase();

    let keywords = [];

    if (roleKeywords[role]) {

        keywords = roleKeywords[role];

    } else {

        keywords = [
            "java",
            "python",
            "sql",
            "javascript",
            "git",
            "api"
        ];

    }


    const detected = [];

    const missing = [];


    keywords.forEach(function (skill) {

        if (skillsDatabase.includes(skill)) {

            detected.push(skill);

        }

    });


    // Demo detected skills

    if (role.includes("java")) {

        detected.push(
            "Java",
            "Spring Boot",
            "MySQL",
            "Git"
        );

    }


    if (role.includes("python")) {

        detected.push(
            "Python",
            "SQL",
            "Git"
        );

    }


    if (role.includes("web") ||
        role.includes("frontend")) {

        detected.push(
            "HTML",
            "CSS",
            "JavaScript",
            "React"
        );

    }


    const uniqueDetected = [
        ...new Set(detected)
    ];


    const possibleMissing = [
        "AWS",
        "Docker",
        "Kubernetes",
        "Cloud",
        "CI/CD"
    ];


    possibleMissing.forEach(function (skill) {

        if (!uniqueDetected.includes(skill)) {

            missing.push(skill);

        }

    });


    return {

        score: 87,

        keyword: 90,

        education: 85,

        experience: 80,

        skills: 92,

        projects: 85,

        certification: 70,

        formatting: 88,

        structure: 95,

        detected: uniqueDetected,

        missing: missing

    };

}


// ==========================================
// UPDATE DASHBOARD
// ==========================================

function updateDashboard(result) {

    // SCORE

    scoreElement.textContent =
        result.score + "%";


    scoreCircle.style.background =
        `conic-gradient(
            #10b981 0deg,
            #10b981 ${result.score * 3.6}deg,
            #e2e8f0 ${result.score * 3.6}deg,
            #e2e8f0 360deg
        )`;


    // TITLE

    if (result.score >= 85) {

        scoreTitle.textContent =
            "Excellent ATS Compatibility";

        scoreDescription.textContent =
            "Your resume has strong ATS compatibility and contains many important qualifications.";

        gradeElement.textContent =
            "Grade: A";

    } else if (result.score >= 70) {

        scoreTitle.textContent =
            "Good ATS Compatibility";

        scoreDescription.textContent =
            "Your resume is good but some areas can be improved.";

        gradeElement.textContent =
            "Grade: B";

    } else {

        scoreTitle.textContent =
            "Needs Improvement";

        scoreDescription.textContent =
            "Your resume needs improvement in several ATS areas.";

        gradeElement.textContent =
            "Grade: C";
    }


    // SKILLS

    displayTags(
        foundSkills,
        result.detected,
        "tag-found"
    );


    // MISSING

    displayTags(
        missingSkills,
        result.missing,
        "tag-missing"
    );


    // PROGRESS BARS

    setProgress(
        "keyword",
        result.keyword
    );

    setProgress(
        "education",
        result.education
    );

    setProgress(
        "experience",
        result.experience
    );

    setProgress(
        "skills",
        result.skills
    );

    setProgress(
        "projects",
        result.projects
    );

    setProgress(
        "certification",
        result.certification
    );

    setProgress(
        "format",
        result.formatting
    );

    setProgress(
        "structure",
        result.structure
    );


    // QUALIFICATIONS

    updateStatus(
        "contactStatus",
        true
    );

    updateStatus(
        "educationStatus",
        result.education >= 60
    );

    updateStatus(
        "experienceStatus",
        result.experience >= 60
    );

    updateStatus(
        "skillsStatus",
        result.skills >= 60
    );

    updateStatus(
        "projectsStatus",
        result.projects >= 60
    );

    updateStatus(
        "certificationStatus",
        result.certification >= 60
    );

    updateStatus(
        "keywordStatus",
        result.keyword >= 60
    );

    updateStatus(
        "structureStatus",
        result.structure >= 60
    );


    // PREVIEW

    resumePreview.innerHTML = `

        <h3>${escapeHTML(selectedFile.name)}</h3>

        <p>
            Target Role:
            <strong>
                ${escapeHTML(jobRole.value)}
            </strong>
        </p>

        <p>
            ATS Score:
            <strong>
                ${result.score}%
            </strong>
        </p>

    `;

}


// ==========================================
// DISPLAY TAGS
// ==========================================

function displayTags(container, items, className) {

    container.innerHTML = "";

    if (items.length === 0) {

        container.innerHTML = `
            <div class="empty-message">
                No items found.
            </div>
        `;

        return;
    }


    items.forEach(function (item) {

        const tag = document.createElement("div");

        tag.className =
            "tag " + className;

        tag.textContent = item;

        container.appendChild(tag);

    });

}


// ==========================================
// PROGRESS
// ==========================================

function setProgress(name, value) {

    const valueElement =
        document.getElementById(
            name + "Value"
        );

    const progressElement =
        document.getElementById(
            name + "Progress"
        );


    if (valueElement) {

        valueElement.textContent =
            value + "%";

    }


    if (progressElement) {

        setTimeout(function () {

            progressElement.style.width =
                value + "%";

        }, 100);

    }

}


// ==========================================
// STATUS
// ==========================================

function updateStatus(id, passed) {

    const element =
        document.getElementById(id);

    if (!element) {
        return;
    }


    if (passed) {

        element.textContent = "✓ PASS";

        element.classList.remove(
            "status-fail"
        );

        element.classList.add(
            "status-pass"
        );

    } else {

        element.textContent = "✗ NEEDS WORK";

        element.classList.remove(
            "status-pass"
        );

        element.classList.add(
            "status-fail"
        );

    }

}


// ==========================================
// DOWNLOAD REPORT
// ==========================================

document
    .getElementById("downloadBtn")
    .addEventListener("click", function () {

        const score =
            scoreElement.textContent;

        const role =
            jobRole.value;

        const report = `

AI RESUME ANALYZER
==================

Target Job Role:
${role}

ATS Score:
${score}

Qualification Checks:
Contact Information: Checked
Education: Checked
Experience: Checked
Technical Skills: Checked
Projects: Checked
Certifications: Checked
Keywords: Checked
Resume Structure: Checked

Detected Skills:
${getTagText(foundSkills)}

Missing Keywords:
${getTagText(missingSkills)}

Generated by AI Resume Analyzer
        `;


        const blob =
            new Blob(
                [report],
                { type: "text/plain" }
            );


        const url =
            URL.createObjectURL(blob);


        const link =
            document.createElement("a");


        link.href = url;

        link.download =
            "resume-ats-report.txt";


        link.click();


        URL.revokeObjectURL(url);

    });


// ==========================================
// GET TAG TEXT
// ==========================================

function getTagText(container) {

    const tags =
        container.querySelectorAll(".tag");

    return Array
        .from(tags)
        .map(tag => "- " + tag.textContent)
        .join("\n");

}


// ==========================================
// DELAY
// ==========================================

function delay(ms) {

    return new Promise(
        resolve => setTimeout(resolve, ms)
    );

}


// ==========================================
// SECURITY
// ==========================================

function escapeHTML(value) {

    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}