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
    
    }else {
    
        button.style.backgroundColor="black"
        button.textContent="add to cart"
    }
})
}