


// async function to fetch data 
async function fetchData(){
  try {
    const response = await fetch("./data.json");

    if (!response.ok){
      throw new Error("Failed to fetch data");
    }

    const data = await response.json();

    renderItems(data);
  } catch (error) {
      console.error("Failed to load JSON data");
  }
}

function renderItems(deserts){
  const container = document.getElementById("deserts_lists");
  deserts.forEach( desert => {
    const card  = document.createElement("div");
    card.classList.add("desert_item");
    card.innerHTML = `
        <div class="desert_image">
          <img src="${desert.image.desktop} " alt= "${desert.name}">
        </div>
        <div class="addTocart_btn">
          <div class="cart_image">
            <img src="./assets/images/icon-add-to-cart.svg" alt="add to cart icon">
          </div>
          <p class="addtoCart_text">Add to Cart</p>
        </div>
        <p class="desert-category">${desert.category}</p>
        <h4 class="desert-name">${desert.name}</h4>
        <p class="desert-price">$${desert.price}</p>
    `
    container.appendChild(card);
  })
}

fetchData();