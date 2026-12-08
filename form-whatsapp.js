const fieldLabels = {
    name: "Name",
    father: "Father's name",
    dob: "Date of birth",
    phone: "Mobile number",
    email: "Email",
    course: "Course",
    marks: "Previous class percentage",
    address: "Address",
    message: "Message"
};

document.querySelectorAll("form[data-whatsapp-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const details = Array.from(new FormData(form), ([name, value]) => {
            const text = String(value).trim();
            return text ? `${fieldLabels[name] || name}: ${text}` : "";
        }).filter(Boolean);
        const message = [form.dataset.whatsappTitle, "", ...details].join("\n");
        const url = `https://wa.me/919208596868?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank", "noopener,noreferrer");
    });
});
