import { useDispatch, useSelector } from "react-redux";
import ProfileHeader from "./ProfileHeader";
import './Item.css';
import { clearAllItem, removeItem } from "../redux/slice";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Drawer from "./Drawer";

export default function CartList() {
    const cartSelector = useSelector((state) => state.cart.items);

    const [cartItem, setCartItems] = useState(cartSelector);

    console.log('cartSelector', cartSelector);
    const navigate = useNavigate();

    const dispatch = useDispatch()

    useEffect(() => {
        setCartItems(cartSelector)
    }, [cartSelector])

    const handelPlaceOrder = () => {
        localStorage.clear();
        dispatch(clearAllItem());
        alert("Order Placed");
        navigate('/product');
    }


    const manageQuantity = (id, q) => {
        console.log(id, q);

        let quantity = parseInt(q) > 1 ? parseInt(q) : 1;
        const cartTempItems = cartSelector.map((item) => {
            return item.id == id ?
                { ...item, quantity } : item
        })
        console.log(cartTempItems[0]);

        setCartItems(cartTempItems);

    }

    return (
        <div >
            <ProfileHeader />
            <div style={{ display: 'flex' }}>
                <Drawer />
                {/* <h1>Cart Item Listing</h1> */}
                <div className="cart-container">
                    <div className="cart-header">
                        <h2>
                            Your cart Item
                        </h2>
                        <span>{cartItem.length} {'items'}</span>
                    </div>
                    {
                        cartItem.length > 0 ?
                            cartItem.map((item) => (
                                <div key={item.id} className="cart-item">
                                    <div className="item-info">
                                        <img src={item.thumbnail} />
                                        <div className="item-details">
                                            <h4>{item.title}</h4>
                                            <p>
                                                {item.brand}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="item-action">
                                        <div style={{ display: 'flex' }}>
                                            <input onChange={(e) => manageQuantity(item.id, e.target.value)} style={{ margin: '25px' }} placeholder="Enter Quantity" type="number" value={item.quantity ? item.quantity : 1} />
                                            <div>
                                                <span className="price">{'Rs '}{(item.quantity ? item.price * item.quantity : item.price).toFixed(2)}</span>
                                                <button className="removebtn" onClick={() => dispatch(removeItem(item))}>
                                                    Remove
                                                </button>
                                            </div>
                                        </div>

                                    </div>

                                </div>
                            ))
                            : null
                    }

                    <div className="cart-footer">
                        Total: {cartItem.reduce((sum, item) => item.quantity ? sum + item.price * item.quantity : sum + item.price, 0)}
                    </div>
                    <button className="placebtn" onClick={() => handelPlaceOrder()}>
                        Order Place
                    </button>

                </div>
            </div>

        </div>
    )
}