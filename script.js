// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    if (this.getAttribute("href") !== "javascript:void(0);") {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

// Resume download
function downloadResume() {
  const link = document.createElement("a");
  link.href = "assets/nihal.pdf";  // Make sure this file exists
  link.download = "Nihal_S_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
