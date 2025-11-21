console.log("Hola");

// Get scroll button
const scrollButton = document.getElementById("scrollBtn");
console.log(scrollButton);

// When user scrolls down 20px from the top of the page, show the button
window.onscroll = function () {
  scrollFunction();
};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    scrollButton.style.display = "block";
  } else {
    scrollButton.style.display = "none";
  }
}

// when user clicks on button, scroll to the top of the document
function topFunction() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}
