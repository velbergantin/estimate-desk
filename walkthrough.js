const steps = [...document.querySelectorAll("[data-step]")];
const panels = [...document.querySelectorAll("[data-panel]")];

function updateWalkthrough() {
  const current = steps.find(step => step.hash === window.location.hash) ?? steps[0];
  for (const step of steps) {
    if (step === current) {
      step.setAttribute("aria-current", "step");
    } else {
      step.removeAttribute("aria-current");
    }
  }
  for (const panel of panels) {
    panel.hidden = `#${panel.id}` !== current.hash;
  }
}

for (const step of steps) {
  step.addEventListener("click", event => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    if (window.location.hash !== step.hash) {
      window.history.pushState(null, "", step.hash);
    }
    updateWalkthrough();
  });
}
window.addEventListener("hashchange", updateWalkthrough);
updateWalkthrough();

const configuredUrl = window.estimateDeskBookingUrl;
if (configuredUrl && URL.canParse(configuredUrl)) {
  const url = new URL(configuredUrl);
  if (url.protocol === "https:") {
    for (const link of document.querySelectorAll("[data-booking-link], [data-booking-primary]")) {
      link.href = url.href;
      link.hidden = false;
    }
    const status = document.querySelector("[data-booking-status]");
    if (status) status.hidden = true;
  }
}
