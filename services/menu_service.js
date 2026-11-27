export function initializeMobileMenu() {
  const menuButton = document.getElementById("menuButton");
  const navigation = document.querySelector(".main-navigation");
  if (!menuButton || !navigation || menuButton.dataset.ready === "true") return;
  menuButton.dataset.ready = "true";
  const close = () => { navigation.classList.remove("menu-open"); menuButton.setAttribute("aria-expanded", "false"); };
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("menu-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  navigation.addEventListener("click", event => { if (event.target.closest("a")) close(); });
  document.addEventListener("click", event => { if (!navigation.contains(event.target) && !menuButton.contains(event.target)) close(); });
}
