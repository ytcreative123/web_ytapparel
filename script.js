document.addEventListener("DOMContentLoaded", () => {
  console.log("Website portfolio jersey siap digunakan!");
});
document.querySelectorAll('.gallery img').forEach(img => {
  img.addEventListener('click', () => {
    const popup = document.createElement('div');
    popup.classList.add('popup');
    popup.innerHTML = `
      <div class="popup-content">
        <img src="${img.src}" alt="${img.alt}" />
        <button class="close-popup">Tutup</button>
      </div>
    `;
    document.body.appendChild(popup);

    document.querySelector('.close-popup').addEventListener('click', () => {
      popup.remove();
    });
  });
});
window.addEventListener("scroll", () => {
  const contactSection = document.querySelector("#contact");
  const rect = contactSection.getBoundingClientRect();
  if (rect.top < window.innerHeight) {
    contactSection.classList.add("fade-in");
  }
});
