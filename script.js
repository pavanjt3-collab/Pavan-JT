$(document).ready(function() {
  $("#learnMore").click(function() {
    $(".intro p").slideToggle(600);
    $(this).text($(this).text() === "Learn More" ? "Show Less" : "Learn More");
  });
});
