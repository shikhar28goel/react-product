
import { Link } from 'react-router-dom'
import AddToCart from './AddToCart'
import './ProfileHeader.css'
const ProfileHeader = () => {
    return (
        <header className="header">
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <img src={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR73RU2k8PyAhvCUQmOTvx_PyA8JLhW8_ExGw&s'} style={{ width: '60px', height: '30px', margin: 10 }} />
                <div className="logo">MyShop</div>
            </div>



            <nav className="nav">
                <ul style={{ display: 'flex' }}>
                    {/* <Link to={'/product'}>Home</Link> */}
                    {/* <li><a href="#">About</a></li> */}
                </ul>


            </nav>
            <AddToCart />


        </header>
    )
}
export default ProfileHeader