import { useDispatch, useSelector } from 'react-redux';
import './Item.css';
import { addItem, removeItem } from '../redux/slice';
import { fetchProduct } from "../redux/productSlice";
import {useEffect} from 'react';
const Item = () => {

    const dispatch = useDispatch();
    
    useEffect(()=>{
        dispatch(fetchProduct())
    },[])

    const productSelector=useSelector((state)=>state.products.items)
    console.log('selector',productSelector);

    const cartSelector=useSelector((state)=>state.cart.items);
    console.log('cartSelector',cartSelector);

    return (
        <div className="grid">
            {/* <img src="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQq0OgUoSnuOUw5J1RebLOqVXo7-SZ5zv4KW0kppW_Xy0MqpWyR-ciPux_ENQz5uFq53WqUpiPzmXfybsOiqB4jCwgRtnnQ0oKwLKy7q4BB2L9PCaF-5oYr" alt="Product Image" className="product-img" />
            
            <h2 className="product-title">Stylish Headphones</h2>
            <p className="product-description">Experience high-quality sound with noise cancellation and long battery life.</p>
            <p className="product-price">₹1,999</p>
            <div style={{ display: 'flex', justifyContent: 'space-around' }}>


                <button onClick={() => {
                    dispatch(addItem(1))
                }} className="add-to-cart" id="addToCartBtn">Add to Cart</button>

                <button onClick={() => {
                    dispatch(removeItem(1))
                }} className="remove-to-cart" id="removeCartBtn">Remove from Cart</button>
            </div> */}
            {
                productSelector.length &&  productSelector.map((item)=>(
                    <div className='product-card' key={item.id}>
                        <img className='product-img' src={item.thumbnail} style={{width:'200px',height:'200px'}}/>
                        <div className='content'>
                            <div className='product-title'>{item.title}</div>
                            <div className='product-description'>{item.brand}</div>
                            <div className='product-price'>{' Rs. '}{item.price}</div>
                            <div className='rating'>{item.rating}</div>

                            {
                               ( cartSelector.find(
                                    cartItem=>
                                    cartItem.id === item.id)
                                ?
                                <button onClick={()=>dispatch(removeItem(item))}  className="remove-to-cart">Remove From Cart</button>
                                :
                                <button onClick={()=>dispatch(addItem(item))} className="add-to-cart">Add To Cart</button>

                            )
                            }
                            {/* <button onClick={()=>dispatch(addItem(item))} className="add-to-cart">Add To Cart</button> */}

                        </div>
                    </div>
                ))
            }
        </div>
    )
}
export default Item;