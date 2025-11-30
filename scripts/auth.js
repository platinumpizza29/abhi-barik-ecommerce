export function setupAuthForm(formId, actionLabel) {
  const form = document.getElementById(formId);
  if (!form) return;

  const message = document.getElementById("auth-message");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const email = data.get("email");
    const name = data.get("name");
    const text =
      actionLabel === "Signup"
        ? `Signup successful for ${name || "new user"} (${email}).`
        : `Logged in as ${email}.`;
    if (message) {
      message.textContent = `${text} No backend is wired—this is a mock flow.`;
    } else {
      alert(text);
    }
    form.reset();
  });
}
