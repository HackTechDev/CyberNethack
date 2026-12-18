// Visionneuse : un clic sur une capture l'affiche en grand ; clic ou Échap pour fermer.
(function () {
  var box = document.getElementById("lightbox");
  var big = box.querySelector("img");
  var caption = box.querySelector("p");

  function close() { box.classList.remove("open"); big.removeAttribute("src"); }

  document.querySelectorAll(".shot img").forEach(function (img) {
    img.addEventListener("click", function () {
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      var fc = img.closest("figure").querySelector("figcaption");
      caption.textContent = fc ? fc.textContent : img.alt;
      box.classList.add("open");
    });
  });
  box.addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();
