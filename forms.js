/* ============================================================
   OpenDev — enquiry forms (Netlify Forms)
   Submits every form[data-enquiry] in place. Without JavaScript the
   form still posts normally and Netlify shows /thanks/.
   ============================================================ */
(() => {
  const forms = document.querySelectorAll("form[data-enquiry]");
  if (!forms.length) return;

  const EMAIL = "contact@opendev.agency";
  const messages = {
    name: "Please tell us your name.",
    email: "Please enter a valid email address so we can reply.",
    service: "Please choose what you need.",
    message: "Please add a few lines about the project.",
  };

  const fieldError = (input) => {
    const wrap = input.closest(".enq-field");
    if (!wrap) return;
    let err = wrap.querySelector(".enq-error");
    if (input.validity.valid) {
      input.removeAttribute("aria-invalid");
      if (err) err.remove();
      return;
    }
    input.setAttribute("aria-invalid", "true");
    if (!err) {
      err = document.createElement("span");
      err.className = "enq-error";
      err.id = input.id + "-error";
      wrap.appendChild(err);
      input.setAttribute("aria-describedby", err.id);
    }
    err.textContent = messages[input.name] || "Please check this field.";
  };

  forms.forEach((form) => {
    const source = form.querySelector("[data-source]");
    if (source && !source.value) source.value = location.pathname;
    const status = form.querySelector(".enq-status");
    const button = form.querySelector('button[type="submit"]');
    const fields = form.querySelectorAll("input[required], select[required], textarea[required]");

    // validate a field once the visitor leaves it, and live after the first error
    fields.forEach((el) => {
      el.addEventListener("blur", () => el.value && fieldError(el));
      el.addEventListener("input", () => el.hasAttribute("aria-invalid") && fieldError(el));
      el.addEventListener("change", () => el.hasAttribute("aria-invalid") && fieldError(el));
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      let firstBad = null;
      fields.forEach((el) => {
        fieldError(el);
        if (!el.validity.valid && !firstBad) firstBad = el;
      });
      if (firstBad) {
        firstBad.focus();
        status.textContent = "Please fix the highlighted fields.";
        status.dataset.state = "error";
        return;
      }

      const data = new FormData(form);
      // honeypot filled = bot: pretend it worked, send nothing
      if (data.get("bot-field")) return done(form, data);

      button.disabled = true;
      status.textContent = "Sending…";
      status.dataset.state = "sending";
      try {
        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(data).toString(),
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        done(form, data);
      } catch (err) {
        console.error(err);
        button.disabled = false;
        status.dataset.state = "error";
        status.innerHTML = `That didn't send. Please try again, or email us at <a href="mailto:${EMAIL}">${EMAIL}</a>.`;
      }
    });
  });

  function done(form, data) {
    const name = String(data.get("name") || "").trim().split(/\s+/)[0];
    const panel = document.createElement("div");
    panel.className = "enq-success";
    panel.setAttribute("role", "status");
    panel.setAttribute("tabindex", "-1");
    panel.innerHTML = `
      <p class="terminal"><span class="terminal-prefix">&gt; </span>TRANSMISSION RECEIVED<span class="terminal-cursor">_</span></p>
      <h3>Thanks${name ? ", " + name.replace(/[<>&"]/g, "") : ""}.</h3>
      <p>Your enquiry is with us. We'll reply to <strong>${String(data.get("email") || "").replace(/[<>&"]/g, "")}</strong> with a few questions, then set up a short call.</p>
      <p>Need us sooner? <a href="https://wa.me/919101443253" target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>.</p>`;
    form.replaceWith(panel);
    panel.focus({ preventScroll: true });
  }
})();
