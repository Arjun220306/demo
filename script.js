// Show a welcome message when the page loads
window.onload = function() {
  alert("Welcome to My Website!");
};

// Change heading color when clicked
function changeColor() {
  document.querySelector("h1").style.color = "blue";
}

// Change image when button is clicked
function changeImage() {
  document.querySelector("img").src = "https://via.placeholder.com/200";
}
