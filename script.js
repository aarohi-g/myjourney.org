function ensureSideNav() {
  const basePath = window.location.pathname.includes("/pages/") ? "../" : "";

  if (document.querySelector(".top-actions")) {
    document.body.classList.add("has-side-nav");
    return;
  }

  const nav = document.createElement("nav");
  nav.className = "top-actions";
  nav.setAttribute("aria-label", "Site");
  nav.innerHTML = `
    <a class="top-link top-link-home" href="${basePath}index.html">Home</a>
    <a class="top-link" href="${basePath}pages/about-the-founder.html">Mission Statement</a>
    <details class="top-dropdown">
      <summary class="top-link top-link-dropdown">Resources</summary>
      <div class="dropdown-panel" role="menu" aria-label="Resources">
        <a class="dropdown-link" href="${basePath}pages/scientific-information.html">Scientific Information</a>
        <a class="dropdown-link" href="${basePath}pages/mental-health-resources.html">Mental Health Resources</a>
        <a class="dropdown-link" href="${basePath}pages/support-services.html">Support Services</a>
        <a class="dropdown-link" href="${basePath}pages/camps-for-kids-patients-families.html">Camps for kids, Patients &amp; families</a>
        <a class="dropdown-link" href="${basePath}pages/practical-resources-for-cancer-patients.html">Daily Living Resources for Cancer Patients</a>
        <a class="dropdown-link" href="${basePath}pages/resources-i-found-useful-in-chronological-order.html">Resources I Found Useful in Chronological Order</a>
      </div>
    </details>
    <details class="top-dropdown">
      <summary class="top-link top-link-dropdown">Donations</summary>
      <div class="dropdown-panel" role="menu" aria-label="Donations">
        <a class="dropdown-link" href="${basePath}pages/donations.html">Donations</a>
        <a
          class="dropdown-link external-link"
          href="https://www.stjude.org/donate/prospects-tssl.html?sc_dcm=137187317254&sc_cid=kwp&sc_cat=b&&&&&gclsrc=aw.ds&ds_rl=1290690&ds_rl=1285465&ds_rl=1291300&gad_source=1&gad_campaignid=17681678597&gbraid=0AAAAADuyZN4vumURUzuXIAcJO2SUeBOVF&gclid=Cj0KCQjwzqXQBhD2ARIsAKrIeU-iRmTLMhSVYLfIi6ud4axupKb1Y17JG0BT-sJotenxIq-82j2X8OoaAgfWEALw_wcB"
          target="_blank"
          rel="noreferrer"
        >
          <span>Donate to St. Jude</span>
          <svg class="external-link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3ZM5 5h6v2H7v10h10v-4h2v6H5V5Z"></path>
          </svg>
        </a>
      </div>
    </details>
    <a class="top-link" href="${basePath}pages/prefieres-espanol.html">¿Prefieres Español?</a>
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
