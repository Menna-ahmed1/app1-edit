
let allProducts = document.querySelector(".products")
let products = [
    {
        id : 1,
        title : "718 Cayman S",
        p : "135,800$",
        Span : "536hp" ,
        h5 : "3.5 s",
        imgUrl : "image/IMG-20250728-WA0283.jpg",
    },
    {
        id : 2,
        title : "Macan Turbo Electric",
        p : "109,100$",
        Span : "630hp" ,
        h5 : "3.1 s",
        imgUrl :"image/IMG-20250728-WA0285.jpg",
    },
    {
        id : 3,
        title : "Cayenne S E-Hybrid",
        p : "109,400$",
        Span : "512hp" ,
        h5 : "4.4 s",
        imgUrl : "image/IMG-20250728-WA0287.jpg",
    },
    {
        id : 4,
        title : "911 Carrera 4 GTS",
        p : "184,000$",
        Span : "532hp" ,
        h5 : "2.9 s",
        imgUrl : "image/IMG-20250728-WA0292.jpg",
    },
    {
        id : 5,
        title : "Panamera 4 E-Hybrid",
        p : "135,800$",
        Span : "463hp" ,
        h5 : "3.9 s",
        imgUrl :"image/IMG-20250728-WA0291.jpg",
    },
    {
        id : 6,
        title : "Taycan Black Edition",
        p : "138,500$",
        Span : "590hp" ,
        h5 : "3.5 s",
        imgUrl : "image/IMG-20250728-WA0290.jpg",
    }
]
function drowProduct(){
    const allProducts = document.querySelector(".products")
    // allProducts.style.display = "grid";
    // allProducts.style.gridTamplateColumns = "repeat(3 , 3fr)";
    // allProducts.style.gap = "20px";
    // allProducts.style.marginLeft = "50px"; 
    // allProducts.style.marginTop = "70px";
    let y  = products.map((item) => {
        return`
          <div class="product-item">
        <img src="${item.imgUrl}" alt="">
        <!-- <img src="image/IMG-20250728-WA0284.jpg" alt=""> -->
         <div class="product-desc">
            <h2>${item.title}</h2>
            <p>${item.p}</p>
            <span>${item.Span}</span>
            <h5>${item.h5}</h5>
         </div><!-- product-desc -->
         <div class="product-action">
            <button class="add-To-Cart" onclick= "addToCart(${item.id})">Add To Cart</button>
            <i class="fa-solid fa-heart"></i>
         </div><!-- product-action -->
      </div><!-- product-item -->
        `
    })
    allProducts.innerHTML = y.join(" ");
}
  drowProduct()
  /////////////////////////////////////////////////////////////////////////////////

//   function check(){
//     if(
//         localStorage.getItem("username")){
//         window.location = "cartProducts.html"
//         }else{
//          window.location = "login.html"
//         }
//   }
  ////////////////////////////////////////////////////////////////////////////////
  let viewProductsDiv = document.querySelector(".viewProduct div")
  let badge = document.querySelector(".badge")

  let addedItem = localStorage.getItem('productInCart') ?JSON.parse( localStorage.getItem('productInCart')) : [];

  if(addedItem){
    addedItem.map(item =>{
        viewProductsDiv.innerHTML += `<p>${item.title}</p>`
    })
    badge.style.display = "block"
    badge.innerHTML = addedItem.length
  }

  function addToCart(id){
    let chooseItem = products.find((item) => item.id === id)  //ازاي افرق عنصر عن عنصر عن طريق المقارنة
    viewProductsDiv.innerHTML += `<p>${chooseItem.title}</p>`
    
    addedItem = [...addedItem , chooseItem]
    localStorage.setItem("productInCart" , JSON.stringify(addedItem))

     let viewProductsDivP = document.querySelectorAll(".viewProduct div p")
     badge.innerHTML = viewProductsDivP.length
     badge.style.display = "block"


     viewProduct.style.display = "block"
}





let cart = document.querySelector(".cart")
let viewProduct = document.querySelector(".viewProduct")
cart.addEventListener('click' , () =>{
    if(viewProduct.innerHTML !=""){
        if(viewProduct.style.display == "block"){
            viewProduct.style.display = "none"
        }else{
            viewProduct.style.display = "block"
        }
    }
})
