const query = new URLSearchParams(window.location.search);
const submittedValues = {
    firstName: query.get("firstName"),
    lastName: query.get("lastName"),
    email: query.get("email"),
    phone: query.get("phone"),
    organization: query.get("organization"),
    timestamp: query.get("timestamp"),
};
const submissionStatus = document.querySelector("#submission-status");
const timestamp = new Date(submittedValues.timestamp);
const hasSubmissionDetails = Object.entries(submittedValues).every(
    ([key, value]) => key === "timestamp" ? value && !Number.isNaN(timestamp.getTime()) : value?.trim()
);

if (hasSubmissionDetails) {
    document.querySelector("#submitted-first-name").textContent = submittedValues.firstName;
    document.querySelector("#submitted-last-name").textContent = submittedValues.lastName;
    document.querySelector("#submitted-email").textContent = submittedValues.email;
    document.querySelector("#submitted-phone").textContent = submittedValues.phone;
    document.querySelector("#submitted-organization").textContent = submittedValues.organization;
    document.querySelector("#submitted-timestamp").textContent = new Intl.DateTimeFormat("en", {
        dateStyle: "long",
        timeStyle: "short",
    }).format(timestamp);
} else {
    submissionStatus.textContent = "We couldn't find complete application details. Please return to the membership form and submit it again.";
}
