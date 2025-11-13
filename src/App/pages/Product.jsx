
// import './header.css';
import Item from './Item';
import ProfileHeader from './ProfileHeader';
import '../../App.css';
import { useDispatch } from 'react-redux';
import { clearAllItem } from '../redux/slice';
import Drawer from './Drawer';

export default function Product() {
    const dispatch=useDispatch();
    return (
    <>
    <ProfileHeader/>
    <div style={{ display: 'flex' }}>
      <Drawer />
    {/* <button className='BTN' onClick={()=>dispatch(clearAllItem())} >Clear Cart</button> */}
    <Item/>
    </div>
    </>

    );
  }
  