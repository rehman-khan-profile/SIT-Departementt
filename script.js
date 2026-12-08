
"use strict";

(() => {

  /* =====================================================
     01. HEADER ELEMENTS
  ===================================================== */

  const header = document.querySelector(".site-header");

  const mobileNavToggle =
    document.querySelector("#mobile-nav-toggle");

  const primaryMenu =
    document.querySelector("#primary-menu");

  const dropdownItems = Array.from(
    document.querySelectorAll(".nav-item--has-dropdown")
  );

  const searchToggle =
    document.querySelector("#search-toggle");

  const searchPanel =
    document.querySelector("#site-search-panel");

  const searchInput =
    document.querySelector("#site-search-input");

  const searchClose =
    document.querySelector("#search-close");

  const desktopNavigation =
    window.matchMedia("(min-width: 1101px)");


  /* =====================================================
     02. DROPDOWN MANAGEMENT
  ===================================================== */

  function setDropdownState(item, shouldOpen) {

    const toggle =
      item.querySelector("[data-dropdown-toggle]");

    const panel =
      item.querySelector(".dropdown-panel");

    if (!toggle || !panel) return;

    item.classList.toggle("is-open", shouldOpen);

    toggle.setAttribute(
      "aria-expanded",
      String(shouldOpen)
    );

    panel.setAttribute(
      "aria-hidden",
      String(!shouldOpen)
    );

    panel.inert = !shouldOpen;

  }


  function closeDropdowns(except = null) {

    dropdownItems.forEach((item) => {

      if (item !== except) {
        setDropdownState(item, false);
      }

    });

  }


  dropdownItems.forEach((item) => {

    const toggle =
      item.querySelector("[data-dropdown-toggle]");


    if (toggle) {

      toggle.addEventListener("click", () => {

        const shouldOpen =
          toggle.getAttribute("aria-expanded") !== "true";

        closeDropdowns(item);

        setDropdownState(item, shouldOpen);

      });

    }


    // Desktop hover support

    item.addEventListener("pointerenter", (event) => {

      if (
        !desktopNavigation.matches ||
        event.pointerType === "touch"
      ) return;

      closeDropdowns(item);

      setDropdownState(item, true);

    });


    item.addEventListener("pointerleave", (event) => {

      if (
        !desktopNavigation.matches ||
        event.pointerType === "touch"
      ) return;

      setDropdownState(item, false);

    });


    // Keyboard focus handling

    item.addEventListener("focusout", (event) => {

      if (!item.contains(event.relatedTarget)) {
        setDropdownState(item, false);
      }

    });

  });


  /* =====================================================
     03. MOBILE NAVIGATION
  ===================================================== */

  function closeMobileMenu(returnFocus = false) {

    if (!mobileNavToggle || !primaryMenu) return;

    primaryMenu.classList.remove("is-open");

    mobileNavToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    closeDropdowns();

    if (returnFocus) {
      mobileNavToggle.focus();
    }

  }


  if (mobileNavToggle && primaryMenu) {

    mobileNavToggle.addEventListener("click", () => {

      const shouldOpen =
        mobileNavToggle.getAttribute("aria-expanded") !== "true";

      mobileNavToggle.setAttribute(
        "aria-expanded",
        String(shouldOpen)
      );

      primaryMenu.classList.toggle(
        "is-open",
        shouldOpen
      );

      if (!shouldOpen) {
        closeDropdowns();
      }

    });

  }


  /* =====================================================
     04. SEARCH PANEL
  ===================================================== */

  function closeSearch(returnFocus = false) {

    if (!searchToggle || !searchPanel) return;

    searchPanel.classList.remove("is-open");

    searchPanel.setAttribute(
      "aria-hidden",
      "true"
    );

    searchPanel.inert = true;

    searchToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    if (returnFocus) {
      searchToggle.focus();
    }

  }


  if (searchToggle && searchPanel) {

    searchToggle.addEventListener("click", () => {

      const shouldOpen =
        searchToggle.getAttribute("aria-expanded") !== "true";

      if (!shouldOpen) {

        closeSearch();

        return;

      }

      closeDropdowns();

      searchPanel.classList.add("is-open");

      searchPanel.setAttribute(
        "aria-hidden",
        "false"
      );

      searchPanel.inert = false;

      searchToggle.setAttribute(
        "aria-expanded",
        "true"
      );

      searchInput?.focus();

    });

  }


  if (searchClose) {

    searchClose.addEventListener("click", () => {
      closeSearch(true);
    });

  }


  /* =====================================================
     05. OUTSIDE CLICK
  ===================================================== */

  document.addEventListener("pointerdown", (event) => {

    if (header && !header.contains(event.target)) {

      closeDropdowns();

      closeMobileMenu(false);

      closeSearch(false);

    }

  });


  /* =====================================================
     06. ESCAPE KEY
  ===================================================== */

  document.addEventListener("keydown", (event) => {

    if (event.key !== "Escape") return;

    const searchIsOpen =
      searchToggle?.getAttribute("aria-expanded") === "true";

    const mobileMenuIsOpen =
      mobileNavToggle?.getAttribute("aria-expanded") === "true";

    const dropdownIsOpen =
      dropdownItems.some((item) =>
        item.classList.contains("is-open")
      );


    if (searchIsOpen) {

      closeSearch(true);

    } else if (dropdownIsOpen) {

      const openItem = dropdownItems.find((item) =>
        item.classList.contains("is-open")
      );

      const toggle =
        openItem?.querySelector("[data-dropdown-toggle]");

      closeDropdowns();

      toggle?.focus();

    } else if (mobileMenuIsOpen) {

      closeMobileMenu(true);

    }

  });


  /* =====================================================
     07. RESPONSIVE NAVIGATION BREAKPOINT
  ===================================================== */

  function handleNavigationBreakpoint() {

    if (desktopNavigation.matches) {

      primaryMenu?.classList.remove("is-open");

      mobileNavToggle?.setAttribute(
        "aria-expanded",
        "false"
      );

      closeDropdowns();

    }

  }


  if (typeof desktopNavigation.addEventListener === "function") {

    desktopNavigation.addEventListener(
      "change",
      handleNavigationBreakpoint
    );

  } else {

    desktopNavigation.addListener(
      handleNavigationBreakpoint
    );

  }


  /* =====================================================
     08. PREVIOUS HERO IMAGE LOADING
  ===================================================== */

  const assetImages = Array.from(
    document.querySelectorAll("[data-asset-image]")
  );


  function updateAssetImage(image, isLoaded) {

    const frame = image.closest(".asset-frame");

    if (!frame) return;

    frame.classList.toggle("has-image", isLoaded);

  }


  assetImages.forEach((image) => {

    image.addEventListener("load", () => {

      updateAssetImage(image, true);

    });


    image.addEventListener("error", () => {

      updateAssetImage(image, false);

      console.warn(
        "Hero image could not be loaded:",
        image.getAttribute("src")
      );

    });


    if (image.complete) {

      updateAssetImage(
        image,
        image.naturalWidth > 0
      );

    }

  });


  /* =====================================================
     09. LEADERSHIP PORTRAIT IMAGE LOADING
  ===================================================== */

  const leaderImages = Array.from(
    document.querySelectorAll("[data-leader-image]")
  );


  function updateLeaderImage(image, isLoaded) {

    const media = image.closest("[data-leader-media]");

    if (!media) return;

    media.classList.toggle("has-image", isLoaded);

  }


  leaderImages.forEach((image) => {

    image.addEventListener("load", () => {

      updateLeaderImage(image, true);

    });


    image.addEventListener("error", () => {

      updateLeaderImage(image, false);

      console.warn(
        "Leadership portrait could not be loaded:",
        image.getAttribute("src")
      );

    });


    // Support cached images

    if (image.complete) {

      updateLeaderImage(
        image,
        image.naturalWidth > 0
      );

    }

  });


  /* =====================================================
     10. PREMIUM 3D CARD TILT
  ===================================================== */

  const leaderCards = Array.from(
    document.querySelectorAll("[data-leader-card]")
  );

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  );


  function resetCardTilt(card) {

    card.style.removeProperty("--tilt-x");
    card.style.removeProperty("--tilt-y");

  }


  // Tilt is enabled only on mouse/precision-pointer devices.

  if (
    finePointer.matches &&
    !reducedMotion.matches
  ) {

    leaderCards.forEach((card) => {

      card.addEventListener("pointermove", (event) => {

        if (
          event.pointerType !== "mouse" &&
          event.pointerType !== "pen"
        ) return;

        const bounds = card.getBoundingClientRect();

        if (!bounds.width || !bounds.height) return;

        const pointerX =
          (event.clientX - bounds.left) / bounds.width;

        const pointerY =
          (event.clientY - bounds.top) / bounds.height;

        const rotateY =
          (pointerX - 0.5) * 5;

        const rotateX =
          (0.5 - pointerY) * 5;

        card.style.setProperty(
          "--tilt-x",
          `${rotateX.toFixed(2)}deg`
        );

        card.style.setProperty(
          "--tilt-y",
          `${rotateY.toFixed(2)}deg`
        );

      });


      card.addEventListener("pointerleave", () => {

        resetCardTilt(card);

      });


      card.addEventListener("pointercancel", () => {

        resetCardTilt(card);

      });

    });

  }


})();

/* ==========================================================
   HIGHLIGHTS & SERVICES — SECTION INTERACTIONS
   Safe to load alongside the existing homepage script.js.
========================================================== */

(() => {
  "use strict";

  const section = document.querySelector("#highlights-services");
  if (!section) return;

  /* --------------------------------------------------------
     1. DEPARTMENT LOGO
     If the optional logo file is missing or invalid, leave
     the designed SIT typographic fallback visible.
  -------------------------------------------------------- */
  const avatar = section.querySelector("[data-hs-avatar]");
  const logo = section.querySelector("[data-hs-profile-logo]");

  if (avatar && logo) {
    const markLogoReady = () => {
      if (logo.naturalWidth > 0) {
        avatar.classList.add("has-logo");
      } else {
        avatar.classList.remove("has-logo");
      }
    };

    logo.addEventListener("load", markLogoReady);
    logo.addEventListener("error", () => {
      avatar.classList.remove("has-logo");
    });

    if (logo.complete) markLogoReady();
  }

  /* --------------------------------------------------------
     2. SHARE BUTTON
     Prefer the native share sheet. Otherwise copy the exact
     department Facebook URL to the clipboard.
  -------------------------------------------------------- */
  const shareButton = section.querySelector("[data-hs-share]");
  const shareStatus = section.querySelector("[data-hs-share-status]");
  const facebookUrl = "https://www.facebook.com/565981340165094?ref=embed_page";
  const shareTitle = "Science & Information Technology Department, Government of Balochistan";

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const temporaryInput = document.createElement("textarea");
    temporaryInput.value = text;
    temporaryInput.setAttribute("readonly", "");
    temporaryInput.style.position = "fixed";
    temporaryInput.style.opacity = "0";
    document.body.appendChild(temporaryInput);
    temporaryInput.select();

    const copied = document.execCommand("copy");
    temporaryInput.remove();

    if (!copied) throw new Error("Clipboard access is unavailable.");
  }

  if (shareButton) {
    shareButton.addEventListener("click", async () => {
      if (shareStatus) shareStatus.textContent = "";

      try {
        if (navigator.share) {
          await navigator.share({ title: shareTitle, url: facebookUrl });
          if (shareStatus) shareStatus.textContent = "Share dialog opened.";
        } else {
          await copyText(facebookUrl);
          if (shareStatus) shareStatus.textContent = "Facebook page link copied.";
        }
      } catch (error) {
        // A user cancelling the native share sheet is not an error to announce.
        if (error && error.name === "AbortError") return;
        if (shareStatus) shareStatus.textContent = "Unable to share automatically. Use the Follow Page link instead.";
      }
    });
  }

  /* --------------------------------------------------------
     3. NATIVE VIDEO PLAYER
     Keep the designed fallback visible until the browser
     confirms the video can play. Never expose a black error
     panel or the browser's raw media error UI.
  -------------------------------------------------------- */
  const videoCard = section.querySelector("[data-hs-video-card]");
  if (!videoCard) return;

  const stage = videoCard.querySelector(".hs-video-stage");
  const video = videoCard.querySelector("[data-hs-video]");
  const fallback = videoCard.querySelector("[data-hs-video-fallback]");
  const message = videoCard.querySelector("[data-hs-video-message]");
  const detail = videoCard.querySelector("[data-hs-video-detail]");
  const playButton = videoCard.querySelector("[data-hs-video-play]");
  const status = videoCard.querySelector("[data-hs-video-status]");

  if (!stage || !video || !fallback) return;

  const videoSource = video.querySelector("source");
  const sourceUrl = videoSource ? videoSource.getAttribute("src") : "";

  function setStatus(text, state = "") {
    if (!status) return;
    status.textContent = text;
    status.classList.remove("is-available", "is-error");
    if (state) status.classList.add(state);
  }

  function showFallback(title, description, isError = false) {
    video.pause();
    video.hidden = true;
    fallback.hidden = false;
    stage.classList.remove("is-ready", "is-playing");

    if (playButton) playButton.hidden = true;
    if (message) message.textContent = title;
    if (detail) detail.textContent = description;

    setStatus(isError ? "Video unavailable" : "Awaiting video file", isError ? "is-error" : "");
  }

  function showPlayableVideo() {
    video.hidden = false;
    fallback.hidden = true;
    stage.classList.add("is-ready");

    if (playButton) playButton.hidden = false;
    setStatus("Video ready", "is-available");
    video.play().catch(() => {
      setStatus("Press play to start the video", "is-ready");
    });
  }

  if (!sourceUrl) {
    showFallback(
      "Department video showcase",
      "Add the MP4 file to the project folder to enable playback.",
      false
    );
  } else {
    video.addEventListener("loadeddata", showPlayableVideo, { once: true });
    video.addEventListener("canplay", showPlayableVideo);

    video.addEventListener("playing", () => {
      stage.classList.add("is-playing");
      setStatus("Playing", "is-available");
    });

    video.addEventListener("pause", () => {
      stage.classList.remove("is-playing");
      if (!video.hidden && !video.ended) setStatus("Paused", "is-available");
    });

    video.addEventListener("ended", () => {
      stage.classList.remove("is-playing");
      setStatus("Playback complete", "is-available");
    });

    video.addEventListener("error", () => {
      showFallback(
        "Video currently unavailable",
        "Check that it-infrastructure.mp4 exists and is encoded as MP4 (H.264 video with AAC audio).",
        true
      );
    });

    // Explicitly request metadata only; there is no autoplay.
    video.load();
  }

  if (playButton) {
    playButton.addEventListener("click", async () => {
      try {
        await video.play();
      } catch (error) {
        if (detail) detail.textContent = "Playback could not start. Use the video controls or check the media file.";
        setStatus("Playback could not start", "is-error");
      }
    });
  }
})();


const infrastructureVideo = document.getElementById(
  "infrastructureVideo"
);

if (infrastructureVideo) {
  infrastructureVideo.muted = true;
  infrastructureVideo.defaultMuted = true;
  infrastructureVideo.loop = true;
  infrastructureVideo.playsInline = true;

  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          infrastructureVideo.play().catch((error) => {
            console.warn("Video autoplay blocked:", error);
          });
        } else {
          infrastructureVideo.pause();
        }
      });
    },
    {
      threshold: 0.35
    }
  );

  videoObserver.observe(infrastructureVideo);
}

/* ==========================================================
   OUR DIGITAL INITIATIVES
   INTERACTIVE PROGRAM SWITCHING + 3D CARD EFFECTS
========================================================== */

(() => {
  "use strict";

  const section = document.querySelector("#digital-initiatives");

  if (!section) return;

  const cards = Array.from(
    section.querySelectorAll("[data-di-card]")
  );

  const grid = section.querySelector(".di-program-grid");

  const featurePanel = section.querySelector("[data-di-feature-panel]");
  const featureVisual = section.querySelector("[data-di-feature-visual]");
  const featureImage = section.querySelector("[data-di-feature-image]");
  const featureDetails = section.querySelector("[data-di-feature-details]");

  const featureCategory = section.querySelector("[data-di-feature-category]");
  const featureTitle = section.querySelector("[data-di-feature-title]");
  const featureDescription = section.querySelector("[data-di-feature-description]");
  const featureNumber = section.querySelector("[data-di-feature-number]");
  const featureNumberFooter = section.querySelector("[data-di-feature-number-footer]");
  const featureLink = section.querySelector("[data-di-feature-link]");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  );

  if (
    !cards.length ||
    !featurePanel ||
    !featureVisual ||
    !featureImage ||
    !featureDetails
  ) {
    console.warn("Digital Initiatives section is missing required elements.");
    return;
  }


  /* ======================================================
     01. INITIAL PROGRAM SELECTION
  ====================================================== */

  let selectedCard =
    cards.find((card) => card.getAttribute("aria-pressed") === "true") ||
    cards[0];


  /* ======================================================
     02. PROGRAM IMAGE MANAGEMENT
     Missing files are hidden automatically. The designed
     gradient fallback remains visible.
  ====================================================== */

  function prepareCardImage(image) {

    const media = image.closest("[data-di-card-media]");

    if (!media) return;

    function updateImage() {

      if (image.naturalWidth > 0) {

        image.hidden = false;
        media.classList.add("has-image");

      } else {

        image.hidden = true;
        media.classList.remove("has-image");

      }

    }

    image.addEventListener("load", updateImage);

    image.addEventListener("error", updateImage);

    if (image.complete) {
      updateImage();
    }

  }


  cards.forEach((card) => {

    const image = card.querySelector("[data-di-card-image]");

    if (image) {
      prepareCardImage(image);
    }

  });


  /* ======================================================
     03. UPDATE FEATURE IMAGE
  ====================================================== */

  function updateFeatureImage(card) {

    const imagePath = card.dataset.image || "";

    const imageAlt = card.dataset.imageAlt || "";

    featureImage.alt = imageAlt;

    featureImage.hidden = false;

    featureVisual.classList.remove("has-image");

    featureImage.onload = () => {

      if (featureImage.naturalWidth > 0) {
        featureVisual.classList.add("has-image");
        featureImage.hidden = false;
      }

    };

    featureImage.onerror = () => {

      featureVisual.classList.remove("has-image");
      featureImage.hidden = true;

    };

    if (!imagePath) {

      featureImage.hidden = true;

      return;

    }

    featureImage.src = imagePath;

    // Handle cached browser images.

    if (featureImage.complete) {

      if (featureImage.naturalWidth > 0) {

        featureVisual.classList.add("has-image");
        featureImage.hidden = false;

      } else {

        featureImage.hidden = true;

      }

    }

  }


  /* ======================================================
     04. UPDATE LEFT INFORMATION PANEL
  ====================================================== */

  function updateFeaturePanel(card) {

    const number = card.dataset.number || "01";

    if (featureCategory) {
      featureCategory.textContent = card.dataset.category || "";
    }

    if (featureTitle) {
      featureTitle.textContent = card.dataset.title || "";
    }

    if (featureDescription) {
      featureDescription.textContent = card.dataset.description || "";
    }

    if (featureNumber) {
      featureNumber.textContent = number;
    }

    if (featureNumberFooter) {
      featureNumberFooter.textContent = number;
    }

    if (featureLink) {

      const destination =
        card.dataset.url || "https://sit.balochistan.gov.pk/";

      featureLink.href = destination;

    }

    updateFeatureImage(card);

    // Restart the smooth information transition.

    featureDetails.classList.remove("is-refreshing");

    if (!reducedMotion.matches) {
      void featureDetails.offsetWidth;
      featureDetails.classList.add("is-refreshing");
    }

  }


  /* ======================================================
     05. ACTIVE CARD MANAGEMENT
  ====================================================== */

  function displayCard(card) {

    cards.forEach((item) => {

      item.classList.toggle(
        "is-active",
        item === card
      );

      item.setAttribute(
        "aria-pressed",
        String(item === selectedCard)
      );

    });

    grid.classList.toggle(
      "has-preview",
      card !== selectedCard
    );

    updateFeaturePanel(card);

  }


  /* ======================================================
     06. PREVIEW AND PERMANENT SELECTION
  ====================================================== */

  function previewCard(card) {

    displayCard(card);

  }


  function restoreSelectedCard() {

    if (selectedCard) {
      displayCard(selectedCard);
    }

  }


  function selectCard(card) {

    selectedCard = card;

    displayCard(selectedCard);

  }


  /* ======================================================
     07. CARD INTERACTIONS
  ====================================================== */

  cards.forEach((card) => {


    // Desktop hover: preview another program.

    card.addEventListener("pointerenter", (event) => {

      if (
        event.pointerType === "touch" ||
        !finePointer.matches
      ) return;

      previewCard(card);

    });


    // Pointer leaving: restore the last clicked program.

    card.addEventListener("pointerleave", () => {

      resetCardTilt(card);

      if (!card.matches(":focus")) {
        restoreSelectedCard();
      }

    });


    // Clicking commits the selected program.

    card.addEventListener("click", () => {

      selectCard(card);

    });


    // Keyboard navigation preview.

    card.addEventListener("focusin", () => {

      previewCard(card);

    });


    card.addEventListener("focusout", (event) => {

      if (!card.contains(event.relatedTarget)) {
        restoreSelectedCard();
      }

    });


  });


  /* ======================================================
     08. PREMIUM 3D CURSOR TILT
  ====================================================== */

  function resetCardTilt(card) {

    card.style.removeProperty("--di-tilt-x");
    card.style.removeProperty("--di-tilt-y");

  }


  if (
    finePointer.matches &&
    !reducedMotion.matches
  ) {

    cards.forEach((card) => {

      card.addEventListener("pointermove", (event) => {

        if (
          event.pointerType !== "mouse" &&
          event.pointerType !== "pen"
        ) return;

        const bounds = card.getBoundingClientRect();

        if (!bounds.width || !bounds.height) return;

        const pointerX =
          (event.clientX - bounds.left) / bounds.width;

        const pointerY =
          (event.clientY - bounds.top) / bounds.height;

        // Keep the 3D effect subtle and readable.

        const rotateY = (pointerX - 0.5) * 5;

        const rotateX = (0.5 - pointerY) * 5;

        card.style.setProperty(
          "--di-tilt-x",
          `${rotateX.toFixed(2)}deg`
        );

        card.style.setProperty(
          "--di-tilt-y",
          `${rotateY.toFixed(2)}deg`
        );

      });

    });

  }


  /* ======================================================
     09. RESTORE DEFAULT PROGRAM
  ====================================================== */

  if (selectedCard) {

    cards.forEach((card) => {
      resetCardTilt(card);
    });

    displayCard(selectedCard);

  }


})();

/* ==========================================================
   ONGOING SCHEMES
   IMAGE FALLBACK + INTERACTIVE CIRCULAR PROJECT SELECTION
   ROTATING RINGS + SUBTLE 3D POINTER TILT
========================================================== */

(() => {
  "use strict";

  const section = document.querySelector("#ongoing-schemes");

  if (!section) return;

  const cards = Array.from(
    section.querySelectorAll("[data-os-project]")
  );

  const status = section.querySelector("[data-os-status]");

  if (!cards.length) return;

  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  );

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );


  /* ======================================================
     01. INITIAL PROJECT SELECTION
  ====================================================== */

  let selectedCard =
    cards.find((card) =>
      card.getAttribute("aria-pressed") === "true"
    ) || cards[0];

  let previewCard = null;


  /* ======================================================
     02. PROJECT IMAGE LOADING
     Keep fallback artwork visible whenever an image fails.
  ====================================================== */

  function updateProjectImage(image) {

    const circle = image.closest("[data-os-image-wrap]");

    if (!circle) return;

    const isAvailable = image.naturalWidth > 0;

    circle.classList.toggle("has-image", isAvailable);

    image.hidden = !isAvailable;

  }


  function prepareProjectImages() {

    const images = Array.from(
      section.querySelectorAll("[data-os-image]")
    );

    images.forEach((image) => {

      image.addEventListener("load", () => {
        updateProjectImage(image);
      });

      image.addEventListener("error", () => {

        updateProjectImage(image);

        console.warn(
          "Ongoing scheme image unavailable. Displaying fallback:",
          image.getAttribute("src")
        );

      });


      // Handle already-cached images.

      if (image.complete) {
        updateProjectImage(image);
      }

    });

  }


  prepareProjectImages();


  /* ======================================================
     03. SELECTED PROJECT STATE
  ====================================================== */

  function updateProjectStates() {

    cards.forEach((card) => {

      const isSelected = card === selectedCard;

      const isPreview =
        card === previewCard && !isSelected;

      card.classList.toggle(
        "is-selected",
        isSelected
      );

      card.classList.toggle(
        "is-preview",
        isPreview
      );

      card.setAttribute(
        "aria-pressed",
        String(isSelected)
      );

    });

  }


  /* ======================================================
     04. SELECT PROJECT
     Click or keyboard activation keeps the selection.
  ====================================================== */

  function selectProject(card) {

    selectedCard = card;

    previewCard = null;

    updateProjectStates();

    if (status) {

      const projectName =
        card.dataset.osName || "Selected project";

      status.textContent =
        "Selected project: " + projectName;

    }

  }


  /* ======================================================
     05. TEMPORARY HOVER PREVIEW
     Preview a project without changing the committed
     selection. Restore the selected project on pointer exit.
  ====================================================== */

  function previewProject(card) {

    previewCard = card;

    updateProjectStates();

  }


  function restoreSelectedProject() {

    previewCard = null;

    updateProjectStates();

  }


  /* ======================================================
     06. CARD INTERACTIONS
  ====================================================== */

  cards.forEach((card) => {


    // Desktop mouse hover preview.

    card.addEventListener("pointerenter", (event) => {

      if (
        event.pointerType === "touch" ||
        !finePointer.matches
      ) return;

      previewProject(card);

    });


    // Restore the selected project when pointer leaves.

    card.addEventListener("pointerleave", () => {

      resetProjectTilt(card);

      if (!card.matches(":focus")) {
        restoreSelectedProject();
      }

    });


    // A click commits the selected project.

    card.addEventListener("click", () => {

      selectProject(card);

    });


    // Keyboard focus previews the focused project.

    card.addEventListener("focusin", () => {

      previewProject(card);

    });


    card.addEventListener("focusout", (event) => {

      if (!card.contains(event.relatedTarget)) {
        restoreSelectedProject();
      }

    });


  });


  /* ======================================================
     07. SUBTLE 3D POINTER TILT
     Only active on mouse and precision-pointer devices.
  ====================================================== */

  function resetProjectTilt(card) {

    card.style.removeProperty("--os-tilt-x");

    card.style.removeProperty("--os-tilt-y");

  }


  if (
    finePointer.matches &&
    !reducedMotion.matches
  ) {

    cards.forEach((card) => {

      card.addEventListener("pointermove", (event) => {

        if (
          event.pointerType !== "mouse" &&
          event.pointerType !== "pen"
        ) return;

        const bounds = card.getBoundingClientRect();

        if (!bounds.width || !bounds.height) return;

        const pointerX =
          (event.clientX - bounds.left) / bounds.width;

        const pointerY =
          (event.clientY - bounds.top) / bounds.height;

        // Keep rotation subtle so project names stay readable.

        const rotateY =
          (pointerX - 0.5) * 5;

        const rotateX =
          (0.5 - pointerY) * 5;

        card.style.setProperty(
          "--os-tilt-x",
          `${rotateX.toFixed(2)}deg`
        );

        card.style.setProperty(
          "--os-tilt-y",
          `${rotateY.toFixed(2)}deg`
        );

      });

      card.addEventListener("pointercancel", () => {
        resetProjectTilt(card);
        restoreSelectedProject();
      });

    });

  }


  /* ======================================================
     08. INITIALIZE DEFAULT PROJECT
  ====================================================== */

  cards.forEach((card) => {
    resetProjectTilt(card);
  });

  updateProjectStates();

})();


/* ==========================================================
   OUR TIMELINE + DIGIBIZZ PROGRAM INTERACTIONS
   Append to the end of the existing script.js.
========================================================== */

(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* --------------------------------------------------------
     1. TIMELINE IMAGE FALLBACKS
     A failed remote image is hidden while the designed
     placeholder remains visible. Replace the src with a
     local image path whenever you download an original.
  -------------------------------------------------------- */
  const timeline = document.querySelector(".sit-timeline");

  if (timeline) {
    const photoFrames = Array.from(timeline.querySelectorAll("[data-sit-photo]"));

    photoFrames.forEach((frame) => {
      const image = frame.querySelector("img");
      if (!image) return;

      const update = () => {
        const loaded = image.complete && image.naturalWidth > 0;
        frame.classList.toggle("is-loaded", loaded);
        image.hidden = !loaded;
      };

      image.addEventListener("load", update);
      image.addEventListener("error", () => {
        update();
        console.warn("Timeline photograph unavailable; fallback is shown:", image.src);
      });

      if (image.complete) update();
    });

    /* ------------------------------------------------------
       2. SCROLL REVEAL AND ACTIVE MARKERS
    ------------------------------------------------------ */
    const track = timeline.querySelector("[data-sit-timeline-track]");
    const items = Array.from(timeline.querySelectorAll("[data-sit-timeline-item]"));

    if (track && items.length) {
      timeline.classList.add("is-enhanced");

      if ("IntersectionObserver" in window && !reducedMotion.matches) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible", "is-active");
            } else {
              entry.target.classList.remove("is-active");
            }
          });
        }, { root: null, rootMargin: "0px 0px -12% 0px", threshold: 0.18 });

        items.forEach((item) => observer.observe(item));
      } else {
        items.forEach((item) => item.classList.add("is-visible", "is-active"));
      }

      /* Fill the central timeline line progressively as it scrolls. */
      let ticking = false;
      const updateProgress = () => {
        const rect = track.getBoundingClientRect();
        const viewport = window.innerHeight || document.documentElement.clientHeight;
        const travelled = viewport - rect.top;
        const total = rect.height + viewport;
        const progress = Math.max(0, Math.min(1, travelled / Math.max(total, 1)));
        track.style.setProperty("--sit-timeline-progress", `${progress * 100}%`);
        ticking = false;
      };

      const requestProgressUpdate = () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      };

      updateProgress();
      window.addEventListener("scroll", requestProgressUpdate, { passive: true });
      window.addEventListener("resize", requestProgressUpdate, { passive: true });
    }
  }

  /* --------------------------------------------------------
     3. DIGIBIZZ ROTATING HEADLINE
     All four source headline concepts are included. The
     text changes slowly and stops for reduced-motion users.
  -------------------------------------------------------- */
  const digibizz = document.querySelector("#digibizz-program");

  if (digibizz) {
    const rotator = digibizz.querySelector("[data-digibizz-rotator]");
    const rotatorNote = digibizz.querySelector("[data-digibizz-rotator-note]");

    const headlinePhrases = [
      "Learn & Earn",
      "with the Science & IT Department",
      "DigiBizz Freelancing Program",
      "Empowering the Youth of Balochistan"
    ];

    let phraseIndex = 0;

    if (rotator && !reducedMotion.matches) {
      window.setInterval(() => {
        rotator.classList.add("is-changing");

        window.setTimeout(() => {
          phraseIndex = (phraseIndex + 1) % headlinePhrases.length;
          rotator.textContent = headlinePhrases[phraseIndex];
          if (rotatorNote) {
            rotatorNote.textContent = headlinePhrases[(phraseIndex + 1) % headlinePhrases.length];
          }
          rotator.classList.remove("is-changing");
        }, 220);
      }, 3600);
    }

    /* ------------------------------------------------------
       4. DIGIBIZZ VIDEO: CUSTOM FALLBACK UNTIL CAN PLAY
       Video uses native controls. It does not autoplay.
    ------------------------------------------------------ */
    const frame = digibizz.querySelector("[data-digibizz-frame]");
    const video = digibizz.querySelector("[data-digibizz-video]");
    const fallback = digibizz.querySelector("[data-digibizz-fallback]");
    const status = digibizz.querySelector("[data-digibizz-status]");
    const posterImage = digibizz.querySelector("[data-digibizz-poster-image]");
    const watchButton = digibizz.querySelector("[data-digibizz-watch]");

    const setStatus = (message, state = "") => {
      if (!status) return;
      status.textContent = message;
      status.classList.remove("is-ready", "is-error");
      if (state) status.classList.add(state);
    };

    if (posterImage && fallback) {
      const updatePoster = () => fallback.classList.toggle("has-poster", posterImage.naturalWidth > 0);
      posterImage.addEventListener("load", updatePoster);
      posterImage.addEventListener("error", updatePoster);
      if (posterImage.complete) updatePoster();
    }

    if (video && frame && fallback) {
      video.muted = true;
      video.defaultMuted = true;
      video.volume = 0;
      video.loop = true;
      video.autoplay = true;
      video.playsInline = true;
      const showPlayableVideo = () => {
        video.hidden = false;
        fallback.hidden = true;
        setStatus("Video ready", "is-ready");
      };

      const showVideoFallback = () => {
        video.pause();
        video.hidden = true;
        fallback.hidden = false;
        setStatus("Video unavailable", "is-error");
      };

      video.addEventListener("loadeddata", showPlayableVideo);
      video.addEventListener("canplay", showPlayableVideo);
      video.addEventListener("playing", () => setStatus("Playing", "is-ready"));
      video.addEventListener("pause", () => {
        if (!video.hidden && !video.ended) setStatus("Paused", "is-ready");
      });
      video.addEventListener("error", () => {
        showVideoFallback();
        console.warn("DigiBizz video could not be loaded. Check assets/videos/digibizz-promotion.mp4 and its encoding.");
      });

      // Start with the designed fallback; show the video only when playable.
      video.hidden = true;
      fallback.hidden = false;
      video.load();
    }

    if (watchButton) {
      watchButton.addEventListener("click", async () => {
        const videoElement = digibizz.querySelector("[data-digibizz-video]");
        const videoFrame = digibizz.querySelector("[data-digibizz-frame]");
        if (videoFrame) videoFrame.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "center" });

        if (!videoElement || videoElement.hidden) {
          setStatus("Add the DigiBizz MP4 file to enable playback", "is-error");
          return;
        }

        try {
          await videoElement.play();
        } catch (error) {
          setStatus("Press the video play control to start playback", "is-error");
        }
      });
    }
  }
})();

/* ==========================================================
   OUR IMPACT IN NUMBERS
   PREMIUM ANIMATED STATISTICS COUNTERS
========================================================== */

(() => {
    "use strict";

    const section = document.querySelector("#impact-statistics");

    if (!section) return;

    const counters = Array.from(
        section.querySelectorAll("[data-impact-value]")
    );

    if (!counters.length) return;


    /* --------------------------------------------------------
       1. ACCESSIBILITY SETTINGS
    -------------------------------------------------------- */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* --------------------------------------------------------
       2. COUNTER CONFIGURATION
       Update the data-target values in HTML when statistics
       need to be changed in the future.
    -------------------------------------------------------- */

    const duration = 2400;

    const staggerDelay = 100;

    const formatter = new Intl.NumberFormat("en-US", {
        maximumFractionDigits: 0
    });


    /* --------------------------------------------------------
       3. FORMAT DISPLAYED VALUES
    -------------------------------------------------------- */

    function formatCounter(counter, value) {

        const prefix = counter.dataset.prefix || "";

        const suffix = counter.dataset.suffix || "";

        return (
            prefix +
            formatter.format(Math.round(value)) +
            suffix
        );

    }


    /* --------------------------------------------------------
       4. PREPARE COUNTERS
    -------------------------------------------------------- */

    const counterData = counters.map((counter, index) => {

        const target = Number(counter.dataset.target);

        const isValid = Number.isFinite(target) && target >= 0;

        if (!isValid) {
            console.warn(
                "Invalid impact counter target:",
                counter.dataset.target
            );
        }

        return {
            element: counter,
            target: isValid ? target : 0,
            delay: index * staggerDelay
        };

    });


    /* --------------------------------------------------------
       5. COUNTER ANIMATION
       Smooth ease-out movement from zero to final value.
    -------------------------------------------------------- */

    function startCounters() {

        // Respect accessibility preferences.

        if (reducedMotion.matches) {

            counterData.forEach((item) => {

                item.element.textContent = formatCounter(
                    item.element,
                    item.target
                );

            });

            section.classList.add("is-animated");

            return;

        }


        section.classList.add("is-animated");


        // Begin from zero.

        counterData.forEach((item) => {

            item.element.textContent = formatCounter(
                item.element,
                0
            );

        });


        const animationStart = performance.now();

        function animate(timestamp) {

            const elapsed = timestamp - animationStart;

            let allFinished = true;


            counterData.forEach((item) => {

                const localElapsed = elapsed - item.delay;

                if (localElapsed < 0) {

                    allFinished = false;

                    return;

                }


                const progress = Math.min(
                    localElapsed / duration,
                    1
                );


                // Ease-out quart: fast initial movement,
                // smooth deceleration near the final value.

                const easedProgress =
                    1 - Math.pow(1 - progress, 4);


                const currentValue =
                    item.target * easedProgress;


                item.element.textContent = formatCounter(
                    item.element,
                    currentValue
                );


                if (progress < 1) {

                    allFinished = false;

                } else {

                    // Guarantee the exact final number.

                    item.element.textContent = formatCounter(
                        item.element,
                        item.target
                    );

                }

            });


            if (!allFinished) {

                window.requestAnimationFrame(animate);

            }

        }


        window.requestAnimationFrame(animate);

    }


    /* --------------------------------------------------------
       6. DETECT WHEN THE SECTION ENTERS THE VIEWPORT
       Animate only once per page load.
    -------------------------------------------------------- */

    let hasAnimated = false;


    function triggerAnimation() {

        if (hasAnimated) return;

        hasAnimated = true;

        if (observer) {
            observer.disconnect();
        }

        startCounters();

    }


    let observer = null;


    if (reducedMotion.matches) {

        triggerAnimation();

    } else if ("IntersectionObserver" in window) {

        observer = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (
                        entry.isIntersecting &&
                        entry.intersectionRatio >= 0.2
                    ) {

                        triggerAnimation();

                    }

                });

            },
            {
                threshold: [0.2],
                rootMargin: "0px 0px -35px 0px"
            }
        );


        observer.observe(section);


        // If the section is already in view, trigger promptly.

        const bounds = section.getBoundingClientRect();

        const visible =
            bounds.top < window.innerHeight * 0.85 &&
            bounds.bottom > 0;

        if (visible) {
            triggerAnimation();
        }

    } else {

        // Older browser fallback.

        triggerAnimation();

    }


    /* --------------------------------------------------------
       7. HANDLE REDUCED-MOTION PREFERENCE CHANGES
    -------------------------------------------------------- */

    function handleMotionPreferenceChange(event) {

        if (event.matches && !hasAnimated) {

            triggerAnimation();

        }

    }


    if (typeof reducedMotion.addEventListener === "function") {

        reducedMotion.addEventListener(
            "change",
            handleMotionPreferenceChange
        );

    }

})();

/* ==========================================================
   GET IN TOUCH
   PREMIUM 3D CONTACT CARD INTERACTIONS
========================================================== */

(() => {
    "use strict";

    const section = document.querySelector(".contact-section");

    if (!section) return;

    const cards = Array.from(
        section.querySelectorAll("[data-contact-card]")
    );

    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* ------------------------------------------------------
       1. RESET CARD PERSPECTIVE
    ------------------------------------------------------ */

    function resetCard(card) {

        card.style.removeProperty("--contact-tilt-x");
        card.style.removeProperty("--contact-tilt-y");

    }


    /* ------------------------------------------------------
       2. ENABLE SUBTLE 3D EFFECT ON DESKTOP
    ------------------------------------------------------ */

    if (
        finePointer.matches &&
        !reducedMotion.matches
    ) {

        cards.forEach((card) => {

            card.addEventListener("pointermove", (event) => {

                if (
                    event.pointerType !== "mouse" &&
                    event.pointerType !== "pen"
                ) return;

                const bounds = card.getBoundingClientRect();

                if (!bounds.width || !bounds.height) return;

                const pointerX =
                    (event.clientX - bounds.left) / bounds.width;

                const pointerY =
                    (event.clientY - bounds.top) / bounds.height;


                // Very subtle rotation keeps text readable.

                const rotateY =
                    (pointerX - 0.5) * 3.5;

                const rotateX =
                    (0.5 - pointerY) * 3.5;


                card.style.setProperty(
                    "--contact-tilt-x",
                    `${rotateX.toFixed(2)}deg`
                );

                card.style.setProperty(
                    "--contact-tilt-y",
                    `${rotateY.toFixed(2)}deg`
                );

            });


            /* Restore original position */

            card.addEventListener("pointerleave", () => {

                resetCard(card);

            });


            card.addEventListener("pointercancel", () => {

                resetCard(card);

            });

        });

    }


    /* ------------------------------------------------------
       3. PREVENT STALE INLINE TRANSFORMS
    ------------------------------------------------------ */

    cards.forEach((card) => {
        resetCard(card);
    });


})();

/* ==========================================================
   SIT FOOTER
   COPYRIGHT YEAR + BACK TO TOP INTERACTION
========================================================== */

(() => {
    "use strict";

    const footer = document.querySelector("#site-footer");

    if (!footer) return;


    /* ------------------------------------------------------
       1. AUTOMATIC COPYRIGHT YEAR
    ------------------------------------------------------ */

    const yearElement = footer.querySelector("[data-footer-year]");

    if (yearElement) {
        yearElement.textContent = String(new Date().getFullYear());
    }


    /* ------------------------------------------------------
       2. BACK TO TOP BUTTON
    ------------------------------------------------------ */

    const topButton = footer.querySelector("[data-footer-top]");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (topButton) {

        topButton.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: reducedMotion.matches ? "auto" : "smooth"
            });

        });

    }

})();

/* ==========================================================
   SCROLL PROGRESS CIRCLE
   COMPLETE PAGE SCROLL TRACKING + BACK TO TOP
========================================================== */

(() => {

    "use strict";


    const button = document.getElementById(
        "scroll-progress-button"
    );

    const progressPath = document.getElementById(
        "scroll-progress-path"
    );


    if (!button || !progressPath) return;


    /* ------------------------------------------------------
       1. ACCESSIBILITY AND MOTION SETTINGS
    ------------------------------------------------------ */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* ------------------------------------------------------
       2. GET ACTUAL CIRCULAR SVG PATH LENGTH
    ------------------------------------------------------ */

    const circleLength = progressPath.getTotalLength();

    progressPath.style.strokeDasharray =
        `${circleLength} ${circleLength}`;


    /* Start with an empty circle */

    progressPath.style.strokeDashoffset =
        circleLength;


    /* ------------------------------------------------------
       3. UPDATE SCROLL PROGRESS
    ------------------------------------------------------ */

    let animationPending = false;


    function updateScrollProgress() {


        const scrollTop =
            window.scrollY ||
            document.documentElement.scrollTop;


        const documentHeight =
            document.documentElement.scrollHeight;


        const viewportHeight =
            window.innerHeight;


        const maximumScroll =
            documentHeight - viewportHeight;


        /* Avoid division by zero */

        const progress =
            maximumScroll > 0
                ? Math.max(
                    0,
                    Math.min(1, scrollTop / maximumScroll)
                )
                : 0;


        /* Calculate the circular stroke offset */

        const offset =
            circleLength * (1 - progress);


        progressPath.style.strokeDashoffset =
            offset.toFixed(3);


        /* Show button after scrolling */

        const shouldShow = scrollTop > 120;

        button.classList.toggle(
            "is-visible",
            shouldShow
        );


        button.setAttribute(
            "aria-hidden",
            String(!shouldShow)
        );


        button.tabIndex = shouldShow ? 0 : -1;


        /* Update accessible tooltip */

        button.title =
            `Scroll progress: ${Math.round(progress * 100)}%. Back to top`;


        animationPending = false;

    }


    /* ------------------------------------------------------
       4. OPTIMIZED SCROLL EVENT
    ------------------------------------------------------ */

    function requestProgressUpdate() {

        if (animationPending) return;

        animationPending = true;

        window.requestAnimationFrame(
            updateScrollProgress
        );

    }


    window.addEventListener(
        "scroll",
        requestProgressUpdate,
        { passive: true }
    );


    window.addEventListener(
        "resize",
        requestProgressUpdate,
        { passive: true }
    );


    /* ------------------------------------------------------
       5. BACK TO TOP CLICK
    ------------------------------------------------------ */

    button.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: reducedMotion.matches
                ? "auto"
                : "smooth"

        });

    });


    /* ------------------------------------------------------
       6. INITIALIZE
    ------------------------------------------------------ */

    updateScrollProgress();


})();

/* =========================================================
   SCIENCE & IT DEPARTMENT — DAY / NIGHT MODE
   Saves the visitor's preference in localStorage
========================================================= */

(() => {
  "use strict";

  const themeToggle = document.querySelector("[data-theme-toggle]");
  const root = document.documentElement;
  const themeColorMeta = document.querySelector("#theme-color-meta");

  if (!themeToggle) return;

  const STORAGE_KEY = "sit-theme";

  function applyTheme(theme, savePreference = false) {
    const selectedTheme = theme === "dark" ? "dark" : "light";
    const isDark = selectedTheme === "dark";

    // Apply the theme to the complete website.
    root.setAttribute("data-theme", selectedTheme);

    // Update the accessibility information.
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to day mode" : "Switch to night mode"
    );

    themeToggle.setAttribute(
      "title",
      isDark ? "Switch to day mode" : "Switch to night mode"
    );

    // Update the browser address-bar theme color.
    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        "content",
        isDark ? "#08111f" : "#07164a"
      );
    }

    // Remember the visitor's choice.
    if (savePreference) {
      try {
        localStorage.setItem(STORAGE_KEY, selectedTheme);
      } catch (error) {
        console.warn("The theme preference could not be saved.", error);
      }
    }
  }

  // Read the theme selected earlier in the HTML head.
  const startingTheme =
    root.getAttribute("data-theme") === "dark" ? "dark" : "light";

  applyTheme(startingTheme);

  // Switch between day and night when clicked.
  themeToggle.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(nextTheme, true);
  });

  // Keep multiple open tabs in sync.
  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY) return;

    if (event.newValue === "dark" || event.newValue === "light") {
      applyTheme(event.newValue);
    }
  });

})();

