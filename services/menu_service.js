export function initializeMobileMenu() {
  const menuButton = document.getElementById("menuButton");
  const navigation = document.querySelector(".main-navigation");

  if (!menuButton || !navigation) return;

  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("menu-open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}
