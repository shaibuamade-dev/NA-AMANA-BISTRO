document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuCards = document.querySelectorAll(".menu-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            // 1. Remove active styling status from previous tabs
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            // 2. Extract selected category string target
            const targetCategory = button.getAttribute("data-filter");

            // 3. Loop over elements to toggle visibility states gracefully
            menuCards.forEach(card => {
                const cardCategory = card.getAttribute("data-category");

                if (targetCategory === "all" || cardCategory === targetCategory) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });
});