function toggleActions(card) {
    let actions = card.querySelector(".actions");

    // Hide all other action buttons
    document.querySelectorAll(".actions").forEach(a => {
        if (a !== actions) a.style.display = "none";
    });

    // Toggle current card actions
    actions.style.display = actions.style.display === "flex" ? "none" : "flex";
}

function addToCart(event) {
    event.stopPropagation();
    alert("Added to cart!");
}

function buyNow(event, button) {
    event.stopPropagation();
    let card = button.closest(".product-card");
    let bought = card.querySelector(".bought");

    bought.textContent = parseInt(bought.textContent) + 1;
    alert("Purchase successful!");
}
