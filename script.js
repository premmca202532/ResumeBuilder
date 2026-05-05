function generateResume() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;
    let summary = document.getElementById("summary").value;
    let education = document.getElementById("education").value;
    let skills = document.getElementById("skills").value;
    let experience = document.getElementById("experience").value;

    document.getElementById("resume").innerHTML = `
        <div class="resume-header">
            <h2>${name}</h2>
            <p>${email} | ${phone}</p>
            <p>${address}</p>
        </div>

        <div class="section">
            <h3>Career Objective</h3>
            <p>${summary}</p>
        </div>

        <div class="section">
            <h3>Education</h3>
            <p>${education}</p>
        </div>

        <div class="section">
            <h3>Skills</h3>
            <p>${skills}</p>
        </div>

        <div class="section">
            <h3>Experience / Projects</h3>
            <p>${experience}</p>
        </div>
    `;
}
