const projectDetails = {
  trueread: {
    title: "TrueRead",
    summary: "A companion Android app that helps field teams capture electricity meter readings and keep work moving in low-connectivity areas.",
    sections: [
      ["The challenge", "Meter reading needs accurate capture in the field, where lighting, device capability, and network availability can vary."],
      ["My contribution", "Built Android workflows using CameraX, ML Kit, and custom TensorFlow Lite OCR models. Supported bundled and on-demand model delivery, and worked on background synchronization and secure platform integration."],
      ["What mattered", "Offline-friendly capture and queued sync helped keep the workflow usable during outages. The app was adopted for deployments across thousands of devices and integrated with an analytics platform processing 5M+ billing records monthly."]
    ], tags: ["Kotlin", "CameraX", "ML Kit", "TensorFlow Lite", "Room", "WorkManager", "Retrofit"]
  },
  delivery: {
    title: "Delivery & Last Mile",
    summary: "Rider app journeys and Java services supporting delivery and logistics operations.",
    sections: [
      ["The challenge", "Rider journeys span shifts, trips, bookings, earnings, and changing delivery states. The supporting services also need to keep location and order information useful across last-mile workflows."],
      ["Rider app contributions", "Contributed to shift and return-to-hub states, trip acceptance and execution, pickup, partial delivery, gig-slot booking, incentives, and payout experiences. Worked on location validation and geofence transitions, offline synchronization and recovery, production issue fixes, automated coverage, and release support."],
      ["Backend contributions", "Contributed to Java services and APIs for POI ingestion and geospatial processing, training content, payouts, and Last Mile order and trip consistency."],
      ["What mattered", "The work connected rider-facing Android features with the services behind them, with attention to reliable behavior in the field and consistent operational data."]
    ], tags: ["Kotlin", "MVVM", "Room", "WorkManager", "Java", "Spring Boot", "MongoDB", "REST APIs"]
  },
  crux: {
    title: "Crux MDM",
    summary: "Android device-management capabilities for policy-driven enterprise devices.",
    sections: [
      ["The challenge", "Managed devices need to apply organization policies consistently while handling Android permissions and background execution carefully."],
      ["My contribution", "Contributed secure background services, permission handling, and API-based device policy enforcement in the Android app."],
      ["What mattered", "Clear policy synchronization and robust background behavior help administrators manage devices more predictably."]
    ], tags: ["Android", "Kotlin", "Background services", "Permissions", "REST APIs"]
  }
};

const cards = [...document.querySelectorAll(".project-card")];
for (const filterButton of document.querySelectorAll(".filter-button")) {
  filterButton.addEventListener("click", () => {
    const filter = filterButton.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((button) => {
      const selected = button === filterButton;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    cards.forEach((card) => {
      const tags = card.dataset.tags.split(" ");
      card.classList.toggle("is-hidden", filter !== "all" && !tags.includes(filter));
    });
  });
}

const dialog = document.querySelector(".project-dialog");
const dialogTitle = dialog.querySelector("#dialog-title");
const dialogSummary = dialog.querySelector(".dialog-summary");
const dialogBody = dialog.querySelector(".dialog-body");
const dialogTags = dialog.querySelector(".dialog-tags");
const projectKeys = ["trueread", "delivery", "crux"];

document.querySelectorAll(".project-open").forEach((button, index) => {
  button.addEventListener("click", () => {
    const item = projectDetails[projectKeys[index]];
    dialogTitle.textContent = item.title;
    dialogSummary.textContent = item.summary;
    dialogBody.replaceChildren(...item.sections.map(([heading, body]) => {
      const section = document.createElement("section");
      const title = document.createElement("h3");
      const paragraph = document.createElement("p");
      title.textContent = heading;
      paragraph.textContent = body;
      section.append(title, paragraph);
      return section;
    }));
    dialogTags.replaceChildren(...item.tags.map((tag) => {
      const chip = document.createElement("span");
      chip.textContent = tag;
      return chip;
    }));
    dialog.showModal();
  });
});

dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const themeButton = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("sunil-portfolio-theme");
if (savedTheme !== "dark") document.body.classList.add("light-theme");
themeButton.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light-theme");
  localStorage.setItem("sunil-portfolio-theme", isLight ? "light" : "dark");
  themeButton.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  navLinks.classList.toggle("is-open", open);
});
navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  navLinks.classList.remove("is-open");
}));

document.querySelector("#year").textContent = new Date().getFullYear();
