document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu Toggle ---
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            // Toggle accessible attribute
            const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
            menuBtn.setAttribute('aria-expanded', !isExpanded);
        });
    }

    // --- Smooth Scrolling & Close Mobile Menu on Link Click ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }

            // If mobile menu is open, close it
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                menuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // --- Reservation Form Handler (Live Email Submission) ---
    const reservationForm = document.getElementById('reservation-form');
    const successMessage = document.getElementById('success-message');
    
    if (reservationForm && successMessage) {
        const submitButton = reservationForm.querySelector('button[type="submit"]');

        reservationForm.addEventListener('submit', async function(e) {
            e.preventDefault(); // Prevent default form submission

            // Get the form action URL
            const formAction = reservationForm.getAttribute('action');
            if (!formAction || formAction.includes('YOUR_UNIQUE_ID')) {
                console.error("Form action URL is not set. Please replace 'YOUR_UNIQUE_ID' in index.html.");
                // Show a visual warning to the user
                // Using alert() here as a last resort for configuration errors.
                alert("Reservation system is not yet configured. Please call the restaurant."); 
                return;
            }

            // Get form data
            const formData = new FormData(reservationForm);
            
            // Disable button and show loading state
            const originalButtonText = submitButton.innerHTML;
            submitButton.innerHTML = 'Sending...';
            submitButton.disabled = true;

            try {
                // Submit the form data using fetch
                const response = await fetch(formAction, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    // Success!
                    showSuccessMessage();
                } else {
                    // Handle server errors
                    throw new Error('Form submission failed.');
                }
            } catch (error) {
                console.error('Error submitting form:', error);
                // Show an error message (using alert for simplicity, but a custom modal is better)
                alert('There was an error sending your reservation. Please call us instead.');
            } finally {
                // Re-enable button
                submitButton.innerHTML = originalButtonText;
                submitButton.disabled = false;
            }
        });
    }

    function showSuccessMessage() {
        // Show the success message
        if (successMessage) successMessage.classList.remove('hidden');

        // Reset the form
        if (reservationForm) reservationForm.reset();

        // Scroll to the top of the form to show the message
        if (successMessage) {
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        // Hide the success message after 5 seconds
        setTimeout(() => {
            if (successMessage) successMessage.classList.add('hidden');
        }, 5000);
    }

});

