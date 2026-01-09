// ===== Data Storage & Persistence =====

// ===== THEME CUSTOMIZATION =====

// 1. Dark Mode Toggle
function initDarkModeToggle() {
  // Create dark mode toggle switch
  const darkModeToggle = document.createElement("div");
  darkModeToggle.id = "dark-mode-toggle";
  darkModeToggle.innerHTML = `
    <label class="toggle-switch">
      <input type="checkbox" id="dark-mode-checkbox">
      <span class="slider"></span>
      <span class="toggle-label">🌙 Dark Mode</span>
    </label>
  `;
  
  // Insert toggle in header or at top
  const header = document.querySelector("header");
  if (header) {
    header.appendChild(darkModeToggle);
  } else {
    document.body.insertAdjacentElement("afterbegin", darkModeToggle);
  }

  const checkbox = document.getElementById("dark-mode-checkbox");
  
  // Load saved preference
  loadDarkModePreference();
  
  // Save preference on toggle
  checkbox.addEventListener("change", function() {
    if (this.checked) {
      enableDarkMode();
      localStorage.setItem("darkMode", "enabled");
    } else {
      disableDarkMode();
      localStorage.setItem("darkMode", "disabled");
    }
  });
}

function enableDarkMode() {
  document.body.classList.add("dark-mode");
  document.getElementById("dark-mode-checkbox").checked = true;
}

function disableDarkMode() {
  document.body.classList.remove("dark-mode");
  document.getElementById("dark-mode-checkbox").checked = false;
}

function loadDarkModePreference() {
  const preference = localStorage.getItem("darkMode");
  if (preference === "enabled") {
    enableDarkMode();
  } else {
    disableDarkMode();
  }
}

// ===== FORM AUTO-SAVE =====

// 2. Auto-save form data
function initFormAutoSave() {
  // Get all form inputs
  const formInputs = document.querySelectorAll("input[type='text'], input[type='email'], input[type='password']");
  
  formInputs.forEach(input => {
    // Restore previously saved value
    const savedValue = localStorage.getItem(`form_${input.id}`);
    if (savedValue) {
      input.value = savedValue;
    }

    // Save on input
    input.addEventListener("input", function() {
      localStorage.setItem(`form_${this.id}`, this.value);
      showSavedNotification();
    });
  });
}

// 3. Show saved notification
function showSavedNotification() {
  // Remove existing notification if present
  const existingNotif = document.getElementById("saved-notification");
  if (existingNotif) {
    existingNotif.remove();
  }

  // Create and show notification
  const notification = document.createElement("div");
  notification.id = "saved-notification";
  notification.className = "saved-notification";
  notification.innerHTML = "✓ Saved!";
  document.body.appendChild(notification);

  // Auto-hide after 2 seconds
  setTimeout(() => {
    notification.classList.add("fade-out");
    setTimeout(() => {
      notification.remove();
    }, 500);
  }, 2000);
}

// 4. Clear saved form data
function clearSavedFormData() {
  // Get all form inputs
  const formInputs = document.querySelectorAll("input[type='text'], input[type='email'], input[type='password']");
  
  formInputs.forEach(input => {
    // Remove from localStorage
    localStorage.removeItem(`form_${input.id}`);
    // Clear input value
    input.value = "";
  });

  // Show confirmation
  alert("Form data cleared!");
}

// 5. Add clear data button to forms
function addClearDataButton() {
  const forms = document.querySelectorAll("form");
  
  forms.forEach(form => {
    // Check if clear button already exists
    if (!form.querySelector(".clear-data-btn")) {
      const clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "clear-data-btn";
      clearBtn.innerHTML = "Clear Saved Data";
      clearBtn.addEventListener("click", function(e) {
        e.preventDefault();
        clearSavedFormData();
      });
      
      // Insert after form buttons
      const lastButton = form.querySelector("button[type='submit']");
      if (lastButton) {
        lastButton.insertAdjacentElement("afterend", clearBtn);
      } else {
        form.appendChild(clearBtn);
      }
    }
  });
}

// ===== READING PREFERENCES (FONT SIZE) =====

// 6. Font size controls
function initFontSizeControls() {
  // Only add to blog page
  const mainElement = document.querySelector("main");
  if (!mainElement) return;

  // Create font size control panel
  const fontSizePanel = document.createElement("div");
  fontSizePanel.id = "font-size-controls";
  fontSizePanel.className = "font-size-controls";
  fontSizePanel.innerHTML = `
    <div class="font-label">Text Size:</div>
    <button class="font-btn" data-size="small">Small</button>
    <button class="font-btn" data-size="medium">Medium</button>
    <button class="font-btn" data-size="large">Large</button>
  `;

  // Insert before main content
  mainElement.insertAdjacentElement("beforebegin", fontSizePanel);

  // Load saved preference
  loadFontSizePreference();

  // Add click listeners to font buttons
  const fontBtns = document.querySelectorAll(".font-btn");
  fontBtns.forEach(btn => {
    btn.addEventListener("click", function(e) {
      e.preventDefault();
      const size = this.getAttribute("data-size");
      setFontSize(size);
      localStorage.setItem("fontSize", size);
      
      // Update button states
      fontBtns.forEach(b => b.classList.remove("active"));
      this.classList.add("active");
    });
  });
}

// 7. Set font size
function setFontSize(size) {
  const article = document.querySelector("article");
  const section = document.querySelector("section");
  
  if (!article && !section) return;

  const elements = document.querySelectorAll("article, section");
  
  elements.forEach(elem => {
    elem.classList.remove("font-small", "font-medium", "font-large");
    
    if (size === "small") {
      elem.classList.add("font-small");
    } else if (size === "medium") {
      elem.classList.add("font-medium");
    } else if (size === "large") {
      elem.classList.add("font-large");
    }
  });
}

// 8. Load saved font size preference
function loadFontSizePreference() {
  const savedSize = localStorage.getItem("fontSize") || "medium";
  setFontSize(savedSize);
  
  // Update button states
  const fontBtns = document.querySelectorAll(".font-btn");
  fontBtns.forEach(btn => {
    if (btn.getAttribute("data-size") === savedSize) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

// ===== PREFERENCE MANAGEMENT =====

// 9. Generic preference functions
function savePreference(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadPreference(key, defaultValue) {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : defaultValue;
}

function clearPreferences() {
  localStorage.clear();
  console.log("All preferences cleared");
}

// ===== INITIALIZATION =====

// 10. Initialize all data storage features
function initializeDataStorage() {
  // Dark mode toggle
  initDarkModeToggle();
  
  // Form auto-save
  initFormAutoSave();
  addClearDataButton();
  
  // Font size controls
  initFontSizeControls();
}

// Run when DOM is loaded
document.addEventListener("DOMContentLoaded", function() {
  initializeDataStorage();
});

// Alternative initialization on window load
window.addEventListener("load", function() {
  // Ensure dark mode is applied if it was saved
  const preference = localStorage.getItem("darkMode");
  if (preference === "enabled") {
    document.body.classList.add("dark-mode");
  }
});
