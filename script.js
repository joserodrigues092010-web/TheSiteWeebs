const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const currentYear = document.querySelector("#current-year");
const themeToggle = document.querySelector(".theme-toggle");
const themeLabel = document.querySelector(".theme-label");
const themeColor = document.querySelector('meta[name="theme-color"]');
const projectList = document.querySelector("#project-list");
const projectPrevious = document.querySelector("#project-previous");
const projectNext = document.querySelector("#project-next");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isLight = document.documentElement.dataset.theme !== "light";
    document.documentElement.dataset.theme = isLight ? "light" : "dark";
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute("aria-label", `Switch to ${isLight ? "dark" : "light"} mode`);

    if (themeLabel) {
      themeLabel.textContent = isLight ? "Dark mode" : "Light mode";
    }

    if (themeColor) {
      themeColor.content = isLight ? "#f4f4f4" : "#101010";
    }
  });
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      navigation.classList.remove("is-open");
    }
  });
}

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

if (projectList && projectPrevious && projectNext) {
  const updateProjectControls = () => {
    const maxScrollLeft = projectList.scrollWidth - projectList.clientWidth;
    projectPrevious.disabled = projectList.scrollLeft <= 1;
    projectNext.disabled = maxScrollLeft - projectList.scrollLeft <= 1;
  };

  const scrollProjects = (direction) => {
    const firstProject = projectList.querySelector(".project-card");

    if (firstProject) {
      const gap = Number.parseFloat(window.getComputedStyle(projectList).columnGap) || 0;
      projectList.scrollBy({
        left: direction * (firstProject.getBoundingClientRect().width + gap),
        behavior: "smooth",
      });
    }
  };

  projectPrevious.addEventListener("click", () => scrollProjects(-1));
  projectNext.addEventListener("click", () => scrollProjects(1));
  projectList.addEventListener("scroll", updateProjectControls, { passive: true });
  window.addEventListener("resize", updateProjectControls);
  updateProjectControls();
}
