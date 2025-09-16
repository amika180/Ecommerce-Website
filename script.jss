function scrollLeft() {
  document.getElementById("product-container").scrollBy({
    left: -200,
    behavior: "smooth",
  });
}

function scrollRight() {
  document.getElementById("product-container").scrollBy({
    left: 200,
    behavior: "smooth",
  });
}
