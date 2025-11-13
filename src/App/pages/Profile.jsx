
import { act, useReducer } from 'react';
import './header.css';


const empData = {
    name: '',
    password: '',
    email: '',
    city: '',
    address: ''
}
const reducer = (data, action) => {
    console.log(data, action);
    return { ...data, [action.type]: action.val }
}

export default function Profile() {
    const [state, dispatch] = useReducer(reducer, empData);
    console.log('state', state);
    return (
        <div className="college">
            <h1 style={{ fontSize: 24, fontWeight: '600' }}>In Profile Page Use Reducer</h1>

            <input className="inputfeild" type="text" onChange={(event) => {
                dispatch({ val: event.target.value, type: 'name' })
            }} placeholder='Enter Name' />
            <br /><br />

            <input className="inputfeild" type="text" onChange={(event) => {
                dispatch({ val: event.target.value, type: 'password' })
            }} placeholder='Enter Password' />
            <br /><br />

            <input className="inputfeild" type="text" onChange={(event) => {
                dispatch({ val: event.target.value, type: 'email' })
            }} placeholder='Enter Email' />
            <br /><br />

            <input className="inputfeild" type="text" onChange={(event) => {
                dispatch({ val: event.target.value, type: 'city' })
            }} placeholder='Enter City' />
            <br /><br />

            <input className="inputfeild" type="text" onChange={(event) => {
                dispatch({ val: event.target.value, type: 'address' })
            }} placeholder='Enter address' />
            <br /><br />

            {/* <ul style={{justifyContent:'flex-start',backgroundColor:'red',}}> */}
            <ul>Name:{state.name}</ul>
            <ul>Password:{state.password}</ul>
            <ul>Email:{state.email}</ul>
            <ul>City:{state.city}</ul>
            <ul>Address:{state.address}</ul>


            {/* </ul> */}




            <button > Add Details </button>



        </div>
    );
}
