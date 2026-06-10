document.addEventListener("DOMContentLoaded", () => {
    const bookingForm = document.getElementById("reservation-form");
    const modalOverlay = document.getElementById("success-modal");
    const closeModalBtn = document.getElementById("close-modal");

    // Make sure tomorrow is the minimum pickable date to prevent historical bookings
    const dateInput = document.getElementById("booking-date");
    if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const isoString = tomorrow.toISOString().split("T")[0];
        dateInput.min = isoString;
    }

    if (bookingForm && modalOverlay && closeModalBtn) {
        // Intercept form dispatch
        bookingForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Halt default browser reloading redirection

            // Grab inputs for tracking or state routing if needed later
            const guestName = document.getElementById("guest-name").value;
            console.log(`Processing pristine allocation request for: ${guestName}`);

            // Activate modal overlay views smoothly
            modalOverlay.classList.add("active");
        });

        // Close modal and clear inputs gracefully
        closeModalBtn.addEventListener("click", () => {
            modalOverlay.classList.remove("active");
            bookingForm.reset();
        });

        // Hide overlay if user clicks the dark background blur zone directly
        modalOverlay.addEventListener("click", (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove("active");
                bookingForm.reset();
            }
        });
    }
});