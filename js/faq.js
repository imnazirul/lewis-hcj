// FAQ Toggle Functionality
document.querySelectorAll('.faq-question').forEach(button => {
	button.addEventListener('click', () => {
		const faqItem = button.parentElement;
		const isActive = faqItem.classList.contains('active');

		// Close all FAQ items
		document.querySelectorAll('.faq-item').forEach(item => {
			item.classList.remove('active');
			item.querySelector('.faq-question span').textContent = '+';
		});

		// Open clicked item if it wasn't active
		if (!isActive) {
			faqItem.classList.add('active');
			button.querySelector('span').textContent = '−';
		}
	});
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
	anchor.addEventListener('click', function (e) {
		e.preventDefault();
		const target = document.querySelector(this.getAttribute('href'));
		if (target) {
			target.scrollIntoView({
				behavior: 'smooth'
			});
		}
	});
});
