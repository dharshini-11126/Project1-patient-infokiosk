const form = document.getElementById("patientForm");
const summary = document.getElementById("summary");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("patientName").value.trim();
    const age = document.getElementById("age").value;
    const gender = document.getElementById("gender").value;
    const symptoms = document.getElementById("symptoms").value.trim();
    const history = document.getElementById("medicalHistory").value.trim();
    const allergies = document.getElementById("allergies").value.trim();

    if (!name || !age || !gender || !symptoms) {
        alert("Please fill in all required fields.");
        return;
    }

    const patient = {
        name: name,
        age: age,
        gender: gender,
        symptoms: symptoms,
        history: history || "Not provided",
        allergies: allergies || "Not provided"
    };

    summary.replaceChildren();

    const heading = document.createElement("h2");
    heading.textContent = "Patient Case Summary";
    summary.appendChild(heading);

    const details = [
        ["Patient Name", patient.name],
        ["Age", patient.age],
        ["Gender", patient.gender],
        ["Symptoms", patient.symptoms],
        ["Medical History", patient.history],
        ["Medicine Allergies", patient.allergies]
    ];

    details.forEach(function (item) {
        const paragraph = document.createElement("p");
        const label = document.createElement("strong");

        label.textContent = item[0] + ": ";
        paragraph.appendChild(label);
        paragraph.appendChild(document.createTextNode(item[1]));

        summary.appendChild(paragraph);
    });

    summary.classList.remove("hidden");
    summary.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("printButton").addEventListener("click", function () {
    if (summary.classList.contains("hidden")) {
        alert("Please generate the case summary first.");
        return;
    }

    window.print();
});

document.getElementById("resetButton").addEventListener("click", function () {
    form.reset();
    summary.replaceChildren();
    summary.classList.add("hidden");
});