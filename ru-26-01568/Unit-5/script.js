document.addEventListener("DOMContentLoaded", function () {
    const aboutText = document.querySelector("#about p:last-child");

    fetch("./student.json")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Unable to load student information.");
            }
            return response.json();
        })
        .then(function (student) {
            if (aboutText) {
                aboutText.textContent =
                    `${student.name} is a ${student.course} student at ${student.university}. ` +
                    `Roll Number: ${student.rollNumber}.`;
            }
        })
        .catch(function () {
            // The page retains its HTML content when JSON cannot be loaded.
        });
});
