
// import './header.css';
import Item from './Item';
import ProfileHeader from './ProfileHeader';
import '../../App.css';
import { useDispatch } from 'react-redux';
import { clearAllItem } from '../redux/slice';

export default function Product() {
    const dispatch=useDispatch();
    return (
    <>
    <ProfileHeader/>
    {/* <button className='BTN' onClick={()=>dispatch(clearAllItem())} >Clear Cart</button> */}
    <Item/>
    </>
    );
  }
  