let gerCart = localStorage.getItem("productInCart")
let allProducts = document.querySelector(".products")

if(gerCart){
    let item = JSON.parse(gerCart)
    drowProduct(item)
}

function drowProduct(products){
    let y  = products.map((item) => {
        return`
          <div class="product-item" style="width: 360px">
        <img src="${item.imgUrl}" alt="">
        <!-- <img src="image/IMG-20250728-WA0284.jpg" alt=""> -->
         <div class="product-desc">
            <h2>${item.title}</h2>
            <p>${item.p}</p>
            <span>${item.Span}</span>
            <h5>${item.h5}</h5>
         </div><!-- product-desc -->
         <div class="product-action">
            <button class="add-To-Cart" onclick= "remove(${item.id})">Remove From Cart</button>
         </div><!-- product-action -->
      </div><!-- product-item -->
        `
    })
    allProducts.innerHTML = y.join(" ");
}
////////////////////////////////////////////////////////////////////////////

// function remove(id){
//     let remove = products.remove(((item) => item.id === id))
//     Products.innerHTML -= `<p>${remove.title}</p>`
// }
// ////////////////////
// let remove = document.querySelector('add-To-Cart')
// remove.addEventListener("click" , () =>{
//     product-item.remove()
// })