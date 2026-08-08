function ensureSideNav() {
  const basePath = window.location.pathname.includes("/pages/es/") ? "../../" : "../";

  if (document.querySelector(".top-actions")) {
    document.body.classList.add("has-side-nav");
    return;
  }

  const nav = document.createElement("nav");
  nav.className = "top-actions";
  nav.setAttribute("aria-label", "Sitio");
  nav.innerHTML = `
    <a class="top-link top-link-home" href="${basePath}pages/prefieres-espanol.html">Inicio</a>
    <a class="top-link" href="${basePath}pages/es/about-the-founder.html">Declaración de la Misión</a>
    <details class="top-dropdown">
      <summary class="top-link top-link-dropdown">Recursos</summary>
      <div class="dropdown-panel" role="menu" aria-label="Recursos">
        <a class="dropdown-link" href="${basePath}pages/es/scientific-information.html">Información Científica</a>
        <a class="dropdown-link" href="${basePath}pages/es/mental-health-resources.html">Recursos de Salud Mental</a>
        <a class="dropdown-link" href="${basePath}pages/es/support-services.html">Servicios de Apoyo</a>
        <a class="dropdown-link" href="${basePath}pages/es/camps-for-kids-patients-families.html">Campamentos para Niños, Pacientes &amp; Familias</a>
        <a class="dropdown-link" href="${basePath}pages/es/practical-resources-for-cancer-patients.html">Recursos para la Vida Diaria de Pacientes con Cáncer</a>
        <a class="dropdown-link" href="${basePath}pages/es/resources-i-found-useful-in-chronological-order.html">Recursos que me Resultaron Útiles en Orden Cronológico</a>
      </div>
    </details>
    <details class="top-dropdown">
      <summary class="top-link top-link-dropdown">Donaciones</summary>
      <div class="dropdown-panel" role="menu" aria-label="Donaciones">
        <a class="dropdown-link" href="${basePath}pages/es/donations.html">Donaciones</a>
        <a
          class="dropdown-link external-link"
          href="https://www.stjude.org/donate/prospects-tssl.html?sc_dcm=137187317254&sc_cid=kwp&sc_cat=b&&&&&gclsrc=aw.ds&ds_rl=1290690&ds_rl=1285465&ds_rl=1291300&gad_source=1&gad_campaignid=17681678597&gbraid=0AAAAADuyZN4vumURUzuXIAcJO2SUeBOVF&gclid=Cj0KCQjwzqXQBhD2ARIsAKrIeU-iRmTLMhSVYLfIi6ud4axupKb1Y17JG0BT-sJotenxIq-82j2X8OoaAgfWEALw_wcB"
          target="_blank"
          rel="noreferrer"
        >
          <span>Donar a St. Jude</span>
          <svg class="external-link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3ZM5 5h6v2H7v10h10v-4h2v6H5V5Z"></path>
          </svg>
        </a>
      </div>
    </details>
    <a class="top-link" href="${basePath}index.html">English</a>
  `;

  document.body.prepend(nav);
  document.body.classList.add("has-side-nav");
}

ensureSideNav();

const topDropdowns = document.querySelectorAll(".top-dropdown");

topDropdowns.forEach((dropdown) => {
  dropdown.addEventListener("toggle", () => {
    if (!dropdown.open) {
      return;
    }

    topDropdowns.forEach((otherDropdown) => {
      if (otherDropdown !== dropdown) {
        otherDropdown.open = false;
      }
    });
  });
});

document.addEventListener("click", (event) => {
  const anchor = event.target.closest("a");
  const clickedDropdown = event.target.closest(".top-dropdown");

  if (!anchor && !clickedDropdown) {
    topDropdowns.forEach((dropdown) => {
      dropdown.open = false;
    });
  }

  if (anchor) {
    topDropdowns.forEach((dropdown) => {
      dropdown.open = false;
    });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }

  topDropdowns.forEach((dropdown) => {
    dropdown.open = false;
  });
});
