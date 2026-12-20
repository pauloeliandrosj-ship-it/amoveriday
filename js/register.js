/**
 * Isolated registration submit handler for the Amoveri Day prototype.
 *
 * When APPS_SCRIPT_URL is later set to a Google Apps Script web app /exec URL,
 * this posts JSON as text/plain (a "simple" request, no CORS preflight),
 * matching the BrazilAPIDesk workshop pattern.
 *
 * While the URL is empty, the prototype only validates the form and shows a
 * local success message. It does not call any external service, and it does
 * not create a Google Sheet or Apps Script deployment.
 */
export const APPS_SCRIPT_URL = "";

const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_PHONE = 40;
const MAX_ORG = 160;
const MAX_TITLE = 120;
const MAX_COUNTRY = 80;
const MAX_CATEGORY = 500;
const CATEGORIES = [
  "API & Bulk Drug Manufacturer",
  "Finished Dosage Form (FDF) Manufacturer",
  "Medical Device Manufacturer",
  "Cosmetics & Personal Care Manufacturer",
  "Nutraceutical Manufacturer",
  "Pharmaceutical Exporter",
  "Regulatory Affairs Professional",
  "Business Development & International Market Expansion Leader",
  "Other",
];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9][0-9\s().-]{5,38}$/;

const MESSAGES = {
  required: "This field is required.",
  name: "Please enter your full name (at least 2 characters).",
  email: "Please enter a valid email address.",
  phone: "Please enter a valid phone number.",
  org: "Please enter your organisation (at least 2 characters).",
  title: "Please enter your job title.",
  country: "Please enter your country.",
  category: "Please select at least one participant category.",
  consent: "Please confirm you agree to be contacted about this event.",
  network: "The form could not be sent. Please try again.",
  server: "The registration service could not be reached. Please try again.",
};

function clean(value, max) {
  return String(value ?? "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max);
}

function fieldEl(form, name) {
  const input = form.elements.namedItem(name);
  if (input && typeof input.length === "number" && !input.tagName) return input[0] || null;
  return input;
}

function selectedCategories(form) {
  return Array.from(form.querySelectorAll('input[name="category"]:checked'))
    .map((input) => clean(input.value, 120))
    .filter((value) => CATEGORIES.includes(value));
}

function setError(form, name, message) {
  const input = fieldEl(form, name);
  const wrap = input && input.closest ? input.closest(".field") : null;
  const err = wrap && wrap.querySelector(".field-error");
  if (wrap) wrap.classList.toggle("is-invalid", Boolean(message));
  if (name === "category") {
    form.querySelectorAll('input[name="category"]').forEach((box) => {
      if (message) box.setAttribute("aria-invalid", "true");
      else box.removeAttribute("aria-invalid");
    });
  } else if (input) {
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }
  if (err) err.textContent = message || "";
}

function validate(form) {
  const data = {
    name: clean(form.elements.name.value, MAX_NAME + 1),
    email: clean(form.elements.email.value, MAX_EMAIL + 1).toLowerCase(),
    phone: clean(form.elements.phone.value, MAX_PHONE + 1),
    organisation: clean(form.elements.organisation.value, MAX_ORG + 1),
    title: clean(form.elements.title.value, MAX_TITLE + 1),
    country: clean(form.elements.country.value, MAX_COUNTRY + 1),
    categories: selectedCategories(form),
    consent: form.elements.consent.checked,
    hp_field: clean(form.elements.hp_field.value, 200),
  };

  const errors = {};
  if (data.name.length < 2 || data.name.length > MAX_NAME) errors.name = MESSAGES.name;
  if (!EMAIL_RE.test(data.email) || data.email.length > MAX_EMAIL) errors.email = MESSAGES.email;
  if (!PHONE_RE.test(data.phone) || data.phone.length > MAX_PHONE) errors.phone = MESSAGES.phone;
  if (data.organisation.length < 2 || data.organisation.length > MAX_ORG) errors.org = MESSAGES.org;
  if (data.title.length < 2 || data.title.length > MAX_TITLE) errors.title = MESSAGES.title;
  if (data.country.length < 2 || data.country.length > MAX_COUNTRY) errors.country = MESSAGES.country;
  data.category = data.categories.join("; ");
  if (!data.categories.length || data.category.length > MAX_CATEGORY) errors.category = MESSAGES.category;
  if (!data.consent) errors.consent = MESSAGES.consent;

  // Map org error key to field name
  const fieldMap = { org: "organisation" };
  ["name", "email", "phone", "organisation", "title", "country", "category", "consent"].forEach((name) => {
    const key = name === "organisation" ? "org" : name;
    setError(form, name, errors[key] || "");
  });

  return { ok: Object.keys(errors).length === 0, data, errors };
}

function setFormError(node, message) {
  if (!node) return;
  if (message) {
    node.hidden = false;
    node.textContent = message;
    node.focus();
  } else {
    node.hidden = true;
    node.textContent = "";
  }
}

async function submitToAppsScript(payload) {
  const response = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    // text/plain avoids a CORS preflight against Apps Script.
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error("http");
  const json = await response.json();
  if (!json || json.ok !== true) throw new Error(json && json.error ? json.error : "server");
  return json;
}

function showSuccess(form, success, categories) {
  const note = success.querySelector("p");
  if (note && categories && categories.length) {
    note.textContent =
      "Your registration for Amoveri Day 2027 (19 January) has been recorded on this page for the prototype. Categories: " +
      categories.join("; ") +
      ". When the form is connected to a spreadsheet, this message will confirm that your details have been received.";
  }
  form.hidden = true;
  success.hidden = false;
  success.focus();
}

export function bindRegistrationForm(form) {
  if (!form) return;
  const formError = document.getElementById("form-error");
  const success = document.getElementById("success");
  const button = document.getElementById("submit-button");

  form.querySelectorAll('input[name="category"]').forEach((box) => {
    box.addEventListener("change", () => {
      if (selectedCategories(form).length) setError(form, "category", "");
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    setFormError(formError, "");
    const result = validate(form);
    if (!result.ok) {
      const first = form.querySelector(".field.is-invalid input, .field.is-invalid select");
      if (first) first.focus();
      return;
    }

    // Honeypot filled: pretend success, do not send.
    if (result.data.hp_field) {
      showSuccess(form, success, result.data.categories);
      return;
    }

    const payload = {
      name: result.data.name,
      email: result.data.email,
      phone: result.data.phone,
      organisation: result.data.organisation,
      title: result.data.title,
      country: result.data.country,
      category: result.data.category,
      categories: result.data.categories,
      consent: true,
      userAgent: String(navigator.userAgent || "").slice(0, 400),
      referrer: String(document.referrer || "").slice(0, 500),
    };

    if (!APPS_SCRIPT_URL) {
      // Prototype mode: local success only. No network request.
      showSuccess(form, success, result.data.categories);
      return;
    }

    if (button) {
      button.disabled = true;
      button.textContent = "Sending…";
    }
    try {
      await submitToAppsScript(payload);
      showSuccess(form, success, result.data.categories);
    } catch (err) {
      setFormError(formError, MESSAGES.server);
    } finally {
      if (button && !form.hidden) {
        button.disabled = false;
        button.textContent = "Register for 19 January";
      }
    }
  });
}
