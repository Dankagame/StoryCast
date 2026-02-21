const yearNodes = document.querySelectorAll('[data-year]');
const currentYear = new Date().getFullYear();

yearNodes.forEach((node) => {
  node.textContent = String(currentYear);
});
