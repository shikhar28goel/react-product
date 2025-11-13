import { useNavigate } from 'react-router-dom';
import './Item.css'

export default function Drawer() {

  const navigate = useNavigate();

  const list = [
    { name: 'Home', id: 1, img: 'https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTExL3YxMTgxLXR1LWVsZW1lbnQtMjUwLXAtbTN3cXR3dTEucG5n.png' },
    { name: 'Profile', id: 2, img: 'https://static.thenounproject.com/png/638636-200.png' },
    { name: 'About', id: 3, img: 'https://png.pngtree.com/png-vector/20190420/ourmid/pngtree-information-vector-icon-png-image_963973.jpg' },
    { name: 'Product', id: 4, img: 'https://static.thenounproject.com/png/1247947-200.png' }
  ]

  const handleClick = (item) => {
    // alert('Item click');
    if (item.name == 'Home') {
      navigate('/');
    }else if(item.name == 'Product'){
      navigate('/product');
    }else if(item.name == 'About'){
      navigate('/about');
    }else{
      navigate('/product');
    }
  }
  return (
    <div className="drawerContainer">
      <h1>Logo Image</h1>
      {
        list.map((item) => (
          <div className='mainDrawer' onClick={() => handleClick(item)}
            onMouseEnter={(e) => e.target.style.background = "#eac8c8ff"}
            onMouseLeave={(e) => e.target.style.background = "transparent"}
          >
            <img src={item.img} style={{ height: '20px', width: '20px', }} />
            <ul className='drawerul' >
              {item.name}

            </ul>
          </div>

        ))
      }
    </div>
  )
}