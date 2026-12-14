// Vanilla JavaScript: Dynamic year and current date
document.getElementById("year").textContent = new Date().getFullYear();

const dateEl = document.getElementById("today-date");
if (dateEl) {
  dateEl.textContent = new Date().toLocaleDateString();
}

// jQuery: Dark mode toggle & collapsible project card
$(document).ready(function () {
  $("#theme-btn").click(function () {
    $("body").toggleClass("dark-mode");
  });

  $(".project-card").click(function () {
    $(this).find(".project-desc").slideToggle();
  });
});
