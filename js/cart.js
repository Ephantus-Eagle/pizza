let cartCounter= document.querySelector(".cart-above")
let cartContainer=document.querySelector(".cart")
let cartIcon= document.querySelector(".cart-icon")
let cartItems=[]
console.log(cartItems)
console.log(cartContainer)
console.log(cartCounter)
console.log(cartIcon)

cartIcon.addEventListener("click",function(){
//  console.log("hello world")
cartContainer.classList.toggle("show-cart")

}

)
let pizzaName=document.getElementsByTagName("h5")
console.log(pizzaName)
// let pizzaImage=document.getElementsByClassName("")
let cartButton=document.querySelectorAll(".add") 
console.log(cartButton)

function updateCartContainer(){
    cartContainer.innerHTML=""
    cartItems.map(function(cartItem){
const cartProduct=document.createElement("div")
cartProduct.classList.add("main_cart")
cartProduct.innerHTML=`
   <div><img src=${cartItem.image} width="50px" ></div>
        <div><p>${cartItem.name}</p></div>
        <div><p>${cartItem.price}</p></div>
        

        <div class="quantity">
       <button class="decrement">-</button> 
        <p> 1 </p>
        <button class="increment">+</button>
        </div>
        
        <div><p>${cartItem.price}</p></div>

`
cartContainer.append(cartProduct)
    }
)

}




for (let button of cartButton){
button.addEventListener("click",function(event){
const pizzaImage=event.target.parentElement.parentElement.children[0].src
console.log(pizzaImage)
const pizzaPrice=event.target.parentElement.children[2].textContent.replace("Ksh.","")
console.log(pizzaPrice)
const pizzaName=event.target.parentElement.children[0].textContent
console.log(pizzaName)

// button.classList.toggle("selected")
    if( button.textContent.toLowerCase()==="add to cart"){

    button.style.backgroundColor="red"
    button.textContent="Remove from cart"
    let pizzaItems={
        name:pizzaName,
        price:pizzaPrice,
        image:pizzaImage
    }
    cartItems.push(pizzaItems)
    console.log(cartItems)
    updateCartContainer()
    
    }else {
    
        button.style.backgroundColor="black"
        button.textContent="add to cart"
        const indexToRemove=cartItems.findIndex(function(element){
            element.name===pizzaName})
            cartItems.splice(indexToRemove,1)
            console.log(cartItems)
        updateCartContainer()    
    }
})
}

cartContainer.addEventListener("click",function(event){
    if(event.target.classList.contains("increment")){
        // console.log("hello")
      event.target.previousElementSibling.textContent++
    }else if(event.target.classList.contains("decrement")){
        if(event.target.nextElementSibling.textContent >1)

console.log(event.target.nextElementSibling.textContent--)
    }
})