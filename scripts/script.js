class App {
  // UPDATE YEAR
  yearEl = document.querySelector(".year");

  // MOBILE MENU
  menu = document.querySelector(".main-nav");
  menuBtn = document.querySelector(".menu-btn");
  menuLinks = document.querySelectorAll(".main-nav-list a");
  overlay = document.querySelector(".overlay");

  // TOGGLE MODE
  modeBtn = document.querySelector(".mode-btn");
  btnText = document.querySelector(".mode-btn-text");
  modeBtnIcon = document.querySelectorAll(".mode-btn-icon");

  // STICKY NAV BAR
  header = document.querySelector(".header");
  hdrHeight = this.header.getBoundingClientRect().height;
  stickingPoint = document.querySelector(".section-hero");

  constructor() {
    this._updateYear();
    this._createObserver(".hidden", "reveal");
    this._mobileMenu();
    this._toggleThemeMode();
    this._stickyNavBar();
  }
  // UPDATE YEAR
  _updateYear() {
    this.yearEl.textContent = new Date().getFullYear();
  }

  // REVEAL CONTENT
  _createObserver(selector, revealClass, options = { thrshold: 0.1 }) {
    const elements = document.querySelectorAll(selector);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(revealClass);
          observer.unobserve(entry.target);
        }
      });
    }, options);
    elements.forEach((el) => observer.observe(el));
  }
  // MOBILE MENU
  _mobileMenu() {
    this.menuBtn.addEventListener("click", (e) => {
      e.preventDefault();
      this.menu.classList.toggle("nav-open");
      this.menuBtn.classList.toggle("active");

      // this.overlay.style.display === this.menu.classList.contains("nav-open")
      //   ? "block"
      //   : "none";
      this.overlay.classList.toggle("enable");

      if (this.menu.classList.contains("nav-open")) {
        document.body.classList.add("no-scroll");
      } else {
        document.body.classList.remove("no-scroll");
      }

      this.menuLinks.forEach((link) =>
        link.addEventListener("click", () => {
          this.menu.classList.remove("nav-open");
          this.overlay.classList.remove("enable");
          document.body.classList.remove("no-scroll");
          this.menuBtn.classList.remove("active");
        })
      );

      this.overlay.addEventListener("click", () => {
        menu.classList.remove("nav-open");
        overlay.classList.remove("enable");
        document.body.classList.remove("no-scroll");
        menuBtn.classList.remove("active");
      });
    });
  }

  // //
  // TOGGLE MODE
  _toggleThemeMode() {
    window.addEventListener("DOMContentLoaded", () => {
      if (localStorage.getItem("theme") === "dark") {
        document.documentElement.classList.add("dark-mode");
        updateButton();
      }

      this.modeBtn.addEventListener("click", () => {
        window.toggleMode = function () {
          document.documentElement.classList.toggle("dark-mode");
          localStorage.setItem(
            "theme",
            document.documentElement.classList.contains("dark-mode")
              ? "dark"
              : "light"
          );
        };
        window.toggleMode();

        this._updateButton();
      });
    });
  }
  _updateButton() {
    if (document.documentElement.classList.contains("dark-mode")) {
      this.btnText.textContent = "Light Mode";
    } else {
      this.btnText.textContent = "Dark Mode";
    }

    this.modeBtnIcon.forEach((icon) => {
      if (document.documentElement.classList.contains("dark-mode")) {
        icon.classList.add("dark");
      } else {
        icon.classList.remove("dark");
      }
    });
  }
  // STICKY NAV BAR
  _stickyNavBar() {
    const observer = new IntersectionObserver(
      (entries) => {
        const point = entries[0];
        if (!point.isIntersecting) {
          document.body.classList.add("sticky");
        } else {
          document.body.classList.remove("sticky");
        }
      },
      { root: null, thrshold: 0, rootMargin: `-${this.hdrHeight}px` }
    );
    observer.observe(this.stickingPoint);
  }
}

const pp = new App();
