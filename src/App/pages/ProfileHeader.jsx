
import { Link } from 'react-router-dom'
import AddToCart from './AddToCart'
import './ProfileHeader.css'
const ProfileHeader=()=> {
    return(
        <header className="header">
            <div className="logo">MyShop</div>
            
            <nav className="nav">
                <ul style={{display:'flex'}}>
                    <Link to={'/product'}>Home</Link>
                    {/* <li><a href="#">About</a></li> */}
                </ul>
            
            
            </nav>
            <AddToCart/>
            
            
        </header>
    )
}
export default ProfileHeader