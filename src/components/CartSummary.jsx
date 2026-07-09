import { useSelector } from "react-redux";
function CartSummary(){
    const cartItems=useSelector(state=>state.cart.items);

    const total=cartItems.reduce(
        (sum,item)=>sum+item.price * item.quantity,0
    );
    const handleCheckout = () => {
    alert("🎉 Order placed successfully!\nThank you for shopping with KidzCart.");
};
    return(
        <div className="summary">
            <h2>Total : ₹{total}</h2>
            <button className="checkout" onClick={handleCheckout}>Checkout</button>
        </div>
    );
}
export default CartSummary;