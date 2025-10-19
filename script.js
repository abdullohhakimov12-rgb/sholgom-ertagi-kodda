const pages = document.querySelectorAll(".page");
let current = 0;

function showPage(index) {
  pages.forEach((page, i) => {
    if (i === index) {
      page.classList.add("active");
    } else {
      page.classList.remove("active");
    }
  });
}

document.getElementById("next").addEventListener("click", () => {
  if (current < pages.length - 1) {
    current++;
    showPage(current);
  }
});

document.getElementById("prev").addEventListener("click", () => {
  if (current > 0) {
    current--;
    showPage(current);
  }
});

// Dastlab 1-bet ko‘rinadi
showPage(current);
