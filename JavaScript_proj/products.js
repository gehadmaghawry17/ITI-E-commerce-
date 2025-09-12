// <!-- //fetch data then array loop then view - pic , -title , - price , btn add to cart -->
fetch("https://fakestoreapi.com/products")
.then(response=>response.json())
.then(data=> {
console.log(data) //aarray


// i get all products from endpoint then i need to view them in html pade => products.html
// loop evert product 
// make div (pic ,title , price , btn)

let productContainer = document.getElementById('products')
 // data => array =>loop for ever element اعمل له div احط فيه بياناته 
 // بعمل للديف كلاس بالجافا => classList.add  
data.forEach(product=> {
let div = document.createElement('div')
div.classList.add('product')

div.innerHTML = `
<img src = "${product.image}" width="100">
<h3>${product.title}</h3>
<p>${product.price} $ </p>
<button onclick = "addToCart(${product.id}, '${product.title}', ${product.price}, '${product.image}')">Add to cart </button>

`; // end of making div foreach prosuct in array => contains pic ,title ,price , btn (add to cart)
// need put every div in product
productContainer.append(div)
}) // end loop of data foreach

}) // end loop of recieve data .then data

function addToCart(id , title, price , image){
let cart = JSON.parse(localStorage.getItem('cart')) || [] // elements stored temoporily in local storage stored in string format

let existing = cart.find(item=>item.id === id)
if(existing){
    existing.quantity++

}else{
    cart.push({id,title,price,image ,quantity :1})
}

localStorage.setItem("cart",JSON.stringify(cart))

//redirect goto cart.html
window.location.href = 'cart.html'

} // end of fun addTocart 






