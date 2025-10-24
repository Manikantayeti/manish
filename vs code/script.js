// A simple script to show JavaScript is linked and handle the form submission

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            // Prevent the default form submission behavior
            event.preventDefault(); 
            
            // Log the "submission" to the console
            console.log('Form submission intercepted. Data:');
            const formData = new FormData(this);
            for (let [key, value] of formData.entries()) {
                console.log(`${key}: ${value}`);
            }

            // Provide user feedback (non-functional alert)
            alert('Thank you for your message! This form is non-functional, but your "submission" has been logged.');
            
            // Optionally, reset the form after "submission"
            this.reset();
        });
    }
});