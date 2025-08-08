function toggleFaq(button) {
  const faqItem = button.parentElement;
  const isActive = faqItem.classList.contains("active");

  // Close all FAQ items
  document.querySelectorAll(".faq-item").forEach((item) => {
    item.classList.remove("active");
    !item?.classList?.contains('text-gray-800') && item.classList.add('text-gray-800');
    item?.classList?.contains('text-white') && item.classList.remove('text-white');
  });

  // Open clicked item if it wasn't active
  if (!isActive) {
    faqItem.classList.add("active");
    item.classList.add('text-white');
  }
}

// Add smooth scrolling animation when FAQ opens
document.addEventListener("DOMContentLoaded", function () {
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const answer = item.querySelector(".faq-answer");
    answer.style.transition = "max-height 0.3s ease-out, padding 0.3s ease-out";
  });
});
