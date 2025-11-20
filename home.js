//cons mean variable cannot be re-assigned, but can still modify inside array
//products is variable name 
//[........] is array , so we put the product inside array 
const products =[
{ id:1 ,name:"totebag", Price:15},
{ id:2 ,name:"PALA SHIMA TOBI pants", Price:200},
{ id:3 ,name:"Set of Tie's", Price:50},
{ id:4 ,name:"Ripped Jeans", Price:5},
{ id:5 ,name:"Leather Boots", Price:150},
{ id:6 ,name:"Fur Coat", Price:15},

]

//LocalStorage.getitem("cart") is storage in the browser, "cart" to get the saved cart
//JSON.parse(...) data in Localstorage is stored as text(a string)
// || is OR
// [] empty array
//load the saved shpping cart from browser, if theres none, start with an empty cart 
let cart=JSON.parse(localStorage.getitem("cart"))||[];
updateCartCount();

//for add to cart button
//to find all HTML elements in the class ".add-to-cart"
document.querySelectorAll(".add-to-cart").forEach((button, home) => {
 button.addEventListener("click", () => {
   const product = products[home];
                                                                                                                                                                                                                                                                                                                                
   // check if already in cart
   let existing = cart.find(item => item.id === product.id);
   if (existing) {
     existing.quantity += 1;
   } else {
     cart.push({ ...product, quantity: 1 });
   }


   localStorage.setItem("cart", JSON.stringify(cart));
   updateCartCount();
   alert(`${product.name} added to cart!`);
 });
});


//LocalStorage setitem("cart", JSON.stringify(cart))
//this is your cart into browser Localstorage
//cart is keyname where youll store the data
//JSON.stringify(cart) converts your js array into text string
//alert('%{product.name} added to cart!');

localStorage.setiteam("cart", JSON,stringify(cart));
updateCartCount();
alert('${product.name} added to cart!');


function updateCartCount(){
document.getElementById("cart-count").textContent =cart.reduce((submitEvent,item) =>sum +item.quantity,0)

};


