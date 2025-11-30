export function initNav(activePage) {
  const links = document.querySelectorAll(".nav-links a[data-page]");
  links.forEach((link) => {
    link.classList.toggle("active", link.dataset.page === activePage);
  });
}
