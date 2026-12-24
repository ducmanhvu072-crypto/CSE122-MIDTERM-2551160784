const cart =[]
const cartCount = document.getElementById('cart-count');
    document.querySelectorAll("#catalog .card").forEach((card) => {
        card.querySelector(".btn").addEventListener("click", () => {
            const name = card.querySelector(".card-title").textContent;
        
    const paragraph = card.querySelectorAll(P)
    const priceText = paragraph[1].textContent;

    const price = parseFloat(priceText.replace("Price: ", "").replace(" đ", "").replace(/,/g, "")); 
    if (item){
        item.quantity++;
        
    }
            