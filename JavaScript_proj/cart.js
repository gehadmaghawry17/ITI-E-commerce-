document.addEventListener('DOMContentLoaded', () => {

let cart = JSON.parse(localStorage.getItem('cart')) || []
let cartContainer = document.getElementById('cart-items')
let totalPrice = document.getElementById('total-price')

// virw cart بعد اى تحديثات اضافه حذف 
function renderCart(){
cartContainer.innerHTML = ''
let total =0

//calcualte price
cart.forEach((item,index)=> {
let price = Number(item.price)
let itemTotal = price*item.quantity
total += itemTotal
    


// view elements nd create div to view elemnts in it + totalprice + checkout + cotinue shop

let div = document.createElement('div')

div.classList.add('cart-items') // بعمل كلاس باستخدام الجافا بدل ما اروح html واعلمه يدوي 

div.innerHTML = `
<img src="${item.image}" alt="${item.title}" width="80" height="80">
<h3>${item.title}</h3>
<p>Price: ${item.price} $ </p>
<p>
<button class="minus">-</button>
${item.quantity}
<button class="plus">+</button>
</p>
<p>Total: ${itemTotal.toFixed(2)} $</p>
<button class="remove">Remove</button>

`; // end of الحاجات الى هعرضها



div.querySelector('.plus').addEventListener('click',()=>changeQuantity(index,1))
div.querySelector('.minus').addEventListener('click',()=>changeQuantity(index,-1))
div.querySelector('.remove').addEventListener('click',()=>removeItem(index))

cartContainer.appendChild(div)


}); // end of foreach

totalPrice.textContent = total.toFixed(2);

} // end of fun renderCart

function changeQuantity(index,change){
if (!cart[index]) return;
cart[index].quantity+=change
if(cart[index].quantity<=0){
    cart.splice(index,1)
}
localStorage.setItem('cart',JSON.stringify(cart))
renderCart();
} //end of fun changeQuantity


function removeItem(index){
cart.splice(index,1)
localStorage.setItem('cart', JSON.stringify(cart));
renderCart();
}//end of fun remove




window.Checkout=function(){
    if(cart.length===0){
        alert ("Cart is empty")
        return ;
    } 
alert ("Cart purchased successfully")

localStorage.removeItem("cart")
cart = []
renderCart()
// document.getElementById("cart-items").innerHTML = ""
// document.getElementById("total-price").textContent = 0


    
} //end of checkout method بشوف فاضيه ولا لا => لو مش فاضيه 
// if not empty => فضيها  => change page content

window.continueShopping =function(){
    window.location.href = 'products.html'

}


// <p>
// <button onclick="changeQuantity(${index},-1)" >-</button>
// ${item.quantity}
// <button onclick="changeQuantity(${index},1)">+</button>
// </p>
// <p>Total: ${itemTotal.toFixed(2)} $</p>
// <button onclick="removeItem(${index})">Remove</button>

renderCart(); 

});