let addButton=document.querySelector(".btn")
console.log(addButton)

addButton.addEventListener("click",function(event){
    console.log(event)

const name= event.target.parentElement.children[1].children[0].textContent
console.log(name)

const image=event.target.parentElement.children[0].src
console.log(image)


const price=event.target.parentElement.children[1].children[1].textContent.replace("Ksh."," ")
console.log(price)
})