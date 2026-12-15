const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

siteNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const contactCopyButtons = document.querySelectorAll("[data-copy-target]");
const contactCopyStatus = document.getElementById("contactCopyStatus");

async function copyContactDetail(value) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(value);
      return;
    } catch (error) {
      console.warn("Clipboard API failed; trying the compatibility copy method.", error);
    }
  }

  const textArea = document.createElement("textarea");
  textArea.value = value;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  let copied = false;
  try {
    textArea.focus();
    textArea.select();
    copied = document.execCommand("copy");
  } finally {
    textArea.remove();
  }

  if (!copied) {
    throw new Error("The browser did not allow copying to the clipboard.");
  }
}

contactCopyButtons.forEach(button => {
  button.addEventListener("click", async () => {
    const target = document.getElementById(button.dataset.copyTarget);
    const value = target && target.dataset.copyValue;
    if (!value) {
      contactCopyStatus.textContent = "This contact detail could not be copied.";
      console.error("Contact copy target is missing or has no copy value.");
      return;
    }

    try {
      await copyContactDetail(value);
      const label = button.textContent.trim();
      button.textContent = "Copied!";
      contactCopyStatus.textContent = "Contact detail copied to clipboard.";
      window.setTimeout(() => {
        button.textContent = label;
      }, 1800);
    } catch (error) {
      contactCopyStatus.textContent = "Copy failed. Please select and copy the contact detail.";
      console.error("Could not copy contact detail.", error);
    }
  });
});
