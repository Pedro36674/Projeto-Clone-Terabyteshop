class MobileLineBar {
  constructor(lineBarSelector, navLinksSelector) {
    this.lineBar = document.querySelector(lineBarSelector);
    this.navLinks = document.querySelector(navLinksSelector);
    this.activeClass = 'active';
  }

  addClickEvent() {
    this.lineBar.addEventListener('click', () => {
      this.navLinks.classList.toggle(this.activeClass);
    });
  }

  init() {
    if (this.lineBar) {
      this.addClickEvent();
    }
    return this;
  }
}

const mobileBar = new MobileLineBar('.lineBar', '.navLinks');
mobileBar.init();
