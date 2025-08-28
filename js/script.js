const selectTabs = document.querySelectorAll(".select");
const pizzaCategories = document.querySelectorAll(".pizza-items");
console.log(pizzaCategories);
console.log(selectTabs);

for (let tab of selectTabs) {
  if (tab.textContent === "Chicken Pizza") {
    tab.classList.add("active");
  }
}

for (let category of pizzaCategories) {
  if (category.classList.contains("chicken-pizza")) {
    console.log(category);
    category.style.display = "flex";
  } else {
    category.style.display = "none";
  }
}

for (let tab of selectTabs) {
  tab.addEventListener("click", function () {
    for (let tab of selectTabs) {
      if (tab.classList.contains("active")) {
        tab.classList.remove("active");
      }
    }
    tab.classList.add("active");
    const tabName = tab.textContent;
    // console.log(tabName)
    if (tabName === "Chicken Pizza") {
      for (let category of pizzaCategories) {
        if (category.classList.contains("chicken-pizza")) {
          category.style.display = "flex";
        } else {
          category.style.display = "none";
        }
      }
    } else if (tabName === "Pepperoni") {
      for (let category of pizzaCategories) {
        if (category.classList.contains("pepperoni")) {
          category.style.display = "flex";
        } else {
          category.style.display = "none";
        }
      }
    } else if (tabName === "Margherita") {
      for (let category of pizzaCategories) {
        if (category.classList.contains("margherita")) {
          category.style.display = "flex";
        } else {
          category.style.display = "none";
        }
      }
    } else if (tabName === "Hawaiian") {
      for (let category of pizzaCategories) {
        if (category.classList.contains("hawaiian")) {
          category.style.display = "flex";
        } else {
          category.style.display = "none";
        }
      }
    }else if(tabName==="Meat Lover's Pizza"){
     for (let category of pizzaCategories){
      if (category.classList.contains("meat")){
          category.style.display="flex"
      }else{
          category.style.display="none"
      }
  }   
    }

  });
 
}
