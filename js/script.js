document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".site-nav");
  const backTop = document.getElementById("backToTop");
  const ticker = document.getElementById("tickerText");
  const visitorEl = document.getElementById("visitorCount");
  document.getElementById("year").textContent = new Date().getFullYear();

  // Simple browser-based visitor counter (per browser/device).
  let visits = Number(localStorage.getItem("alpineAscentsVisits") || 0);
  visits += 1;
  localStorage.setItem("alpineAscentsVisits", visits);
  visitorEl.textContent = visits.toLocaleString();

  // Current date and time ticker.
  function updateClock() {
    const now = new Date();
    const date = now.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "short", day: "numeric" });
    const time = now.toLocaleTimeString();
    const place = window.alpineLocation || "Location unavailable";
    ticker.textContent = `LOCAL DATE: ${date}  •  TIME: ${time}  •  LOCATION: ${place}  •  CLIMB RESPONSIBLY — LEAVE NO TRACE  •  `;
  }
  updateClock();
  setInterval(updateClock, 1000);

  // HTML5 Geolocation: location is requested only with the visitor's permission.
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        window.alpineLocation = `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`;
        updateClock();
      },
      () => {
        window.alpineLocation = "Permission not granted";
        updateClock();
      },
      { timeout: 8000, maximumAge: 300000 }
    );
  } else {
    window.alpineLocation = "Geolocation not supported";
  }

  // Navbar and back-to-top behaviour.
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
    backTop.classList.toggle("show", window.scrollY > 500);
  });
  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Update active menu link while navigating the single page.
  const navLinks = [...document.querySelectorAll(".navbar-nav .nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => observer.observe(section));

  // Close the mobile navigation after a menu item is selected.
  navLinks.forEach(link => link.addEventListener("click", () => {
    const menu = document.getElementById("mainNav");
    if (menu.classList.contains("show") && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  }));
});
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".site-nav");
  const backTop = document.getElementById("backToTop");
  const ticker = document.getElementById("tickerText");
  const visitorEl = document.getElementById("visitorCount");
  document.getElementById("year").textContent = new Date().getFullYear();

  // Simple browser-based visitor counter (per browser/device).
  let visits = Number(localStorage.getItem("alpineAscentsVisits") || 0);
  visits += 1;
  localStorage.setItem("alpineAscentsVisits", visits);
  visitorEl.textContent = visits.toLocaleString();

  // Current date and time ticker.
  function updateClock() {
    const now = new Date();
    const date = now.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "short", day: "numeric" });
    const time = now.toLocaleTimeString();
    const place = window.alpineLocation || "Location unavailable";
    ticker.textContent = `LOCAL DATE: ${date}  •  TIME: ${time}  •  LOCATION: ${place}  •  CLIMB RESPONSIBLY — LEAVE NO TRACE  •  `;
  }
  updateClock();
  setInterval(updateClock, 1000);

  // HTML5 Geolocation: location is requested only with the visitor's permission.
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        window.alpineLocation = `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`;
        updateClock();
      },
      () => {
        window.alpineLocation = "Permission not granted";
        updateClock();
      },
      { timeout: 8000, maximumAge: 300000 }
    );
  } else {
    window.alpineLocation = "Geolocation not supported";
  }

  // Navbar and back-to-top behaviour.
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
    backTop.classList.toggle("show", window.scrollY > 500);
  });
  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Update active menu link while navigating the single page.
  const navLinks = [...document.querySelectorAll(".navbar-nav .nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => observer.observe(section));

  // Close the mobile navigation after a menu item is selected.
  navLinks.forEach(link => link.addEventListener("click", () => {
    const menu = document.getElementById("mainNav");
    if (menu.classList.contains("show") && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  }));

  // The trip planner stays entirely in this browser; nothing is sent to a server.
  initExpeditionPlanner();
});

function initExpeditionPlanner() {
  const guidelines = document.getElementById("guidelines");
  if (!guidelines) return;

  const styleLink = document.createElement("link");
  styleLink.rel = "stylesheet";
  styleLink.href = "css/expedition-form.css";
  document.head.appendChild(styleLink);

  const section = document.createElement("section");
  section.id = "trip-planner";
  section.className = "trip-planner-section section-pad";
  section.innerHTML = `
    <div class="container">
      <div class="section-heading">
        <div><p class="section-kicker">YOUR NEXT ADVENTURE</p><h2>Make a plan.<br><em>Take it further.</em></h2></div>
        <p class="section-description">Keep the details of a future climb together. Your plans are saved only in this browser, so you can come back and update them later.</p>
      </div>
      <div class="planner-layout mt-4">
        <form class="planner-form" id="expeditionForm">
          <div class="planner-form-heading"><span class="planner-step">TRIP NOTES</span><h3>Plan an ascent</h3><p>Start with the basics. You can change these details any time.</p></div>
          <div class="planner-fields">
            <div class="planner-field"><label for="tripName">Trip or peak name</label><input id="tripName" name="name" type="text" maxlength="80" placeholder="e.g. A weekend in the Karakoram" required></div>
            <div class="planner-field"><label for="tripArea">Mountain range or area</label><input id="tripArea" name="area" type="text" maxlength="80" placeholder="Where are you heading?"></div>
            <div class="planner-field"><label for="tripDate">Target date</label><input id="tripDate" name="date" type="date"></div>
            <div class="planner-field"><label for="tripLevel">Experience level</label><select id="tripLevel" name="level"><option value="">Choose one</option><option>Getting started</option><option>Some experience</option><option>Experienced</option></select></div>
            <div class="planner-field planner-field-wide"><label for="tripNotes">Notes and preparation</label><textarea id="tripNotes" name="notes" rows="4" maxlength="1000" placeholder="Route ideas, gear to check, people to contact…"></textarea></div>
          </div>
          <div class="planner-actions"><button class="btn btn-summit" type="submit">Save this plan <i class="bi bi-arrow-right"></i></button><button class="planner-clear-draft" id="clearTripDraft" type="button">Clear form</button></div>
          <p class="planner-privacy"><i class="bi bi-lock"></i> Saved locally on this device. Avoid entering sensitive personal information.</p>
          <p class="planner-status" id="plannerStatus" role="status" aria-live="polite"></p>
        </form>
        <aside class="saved-plans" aria-labelledby="savedPlansTitle"><div class="saved-plans-heading"><div><span class="planner-step">YOUR NOTEBOOK</span><h3 id="savedPlansTitle">Saved plans</h3></div><button id="clearSavedTrips" class="planner-clear-all" type="button" hidden>Clear all</button></div><div id="savedPlansList" class="saved-plans-list"></div></aside>
      </div>
    </div>`;
  guidelines.parentNode.insertBefore(section, guidelines);

  const form = section.querySelector("#expeditionForm");
  const status = section.querySelector("#plannerStatus");
  const list = section.querySelector("#savedPlansList");
  const clearAll = section.querySelector("#clearSavedTrips");
  const fields = [...form.querySelectorAll("input, select, textarea")];
  const draftKey = "alpineAscentsTripDraft";
  const plansKey = "alpineAscentsSavedPlans";

  function readStored(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function saveDraft() {
    const draft = Object.fromEntries(fields.map(field => [field.name, field.value]));
    try {
      localStorage.setItem(draftKey, JSON.stringify(draft));
    } catch (error) {
      status.textContent = "Browser storage is unavailable. Your changes may not be saved.";
    }
  }

  function renderPlans() {
    const plans = readStored(plansKey, []);
    list.replaceChildren();
    clearAll.hidden = plans.length === 0;
    if (!plans.length) {
      const empty = document.createElement("p");
      empty.className = "saved-plans-empty";
      empty.textContent = "Your saved trip ideas will show up here.";
      list.appendChild(empty);
      return;
    }
    plans.slice().reverse().forEach(plan => {
      const card = document.createElement("article");
      card.className = "saved-plan-card";
      const title = document.createElement("h4");
      title.textContent = plan.name || "Untitled trip";
      card.appendChild(title);
      const details = [plan.area, plan.date, plan.level].filter(Boolean).join(" · ");
      if (details) {
        const meta = document.createElement("p");
        meta.className = "saved-plan-meta";
        meta.textContent = details;
        card.appendChild(meta);
      }
      if (plan.notes) {
        const notes = document.createElement("p");
        notes.className = "saved-plan-notes";
        notes.textContent = plan.notes;
        card.appendChild(notes);
      }
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "saved-plan-remove";
      remove.textContent = "Remove";
      remove.setAttribute("aria-label", `Remove ${plan.name || "untitled trip"}`);
      remove.addEventListener("click", () => {
        const updated = readStored(plansKey, []).filter(item => item.id !== plan.id);
        localStorage.setItem(plansKey, JSON.stringify(updated));
        renderPlans();
        status.textContent = "Trip plan removed.";
      });
      card.appendChild(remove);
      list.appendChild(card);
    });
  }

  const savedDraft = readStored(draftKey, {});
  fields.forEach(field => {
    if (savedDraft[field.name] !== undefined) field.value = savedDraft[field.name];
    field.addEventListener("input", saveDraft);
    field.addEventListener("change", saveDraft);
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const plan = Object.fromEntries(fields.map(field => [field.name, field.value.trim()]));
    plan.id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const plans = readStored(plansKey, []);
    plans.push(plan);
    try {
      localStorage.setItem(plansKey, JSON.stringify(plans));
      localStorage.removeItem(draftKey);
      form.reset();
      renderPlans();
      status.textContent = "Plan saved on this device.";
    } catch (error) {
      status.textContent = "Could not save this plan. Check available browser storage and try again.";
    }
  });

  section.querySelector("#clearTripDraft").addEventListener("click", () => {
    form.reset();
    localStorage.removeItem(draftKey);
    status.textContent = "Form cleared.";
  });

  clearAll.addEventListener("click", () => {
    localStorage.removeItem(plansKey);
    renderPlans();
    status.textContent = "Saved plans cleared.";
  });

  renderPlans();
}
