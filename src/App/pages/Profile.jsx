
import { act, useReducer } from 'react';
import './header.css';


const empData={
    name:'',
    password:'',
    email:'',
    city:'',
    address:''
}
const reducer=(data,action)=>{
    console.log(data,action);  
    return {...data,[action.type]:action.val}
}   

export default function Profile() {
    const [state,dispatch]=useReducer(reducer,empData);
    console.log('state',state);
    return (
    <div style={{textAlign:'center'}} className="college">
        <h1>Profile Page Use Reducer</h1>

        <input type="text" onChange={(event)=>{
            dispatch({val:event.target.value,type:'name'})}} placeholder='eneter name'/>
        <br /><br />

        <input type="text" onChange={(event)=>{
            dispatch({val:event.target.value,type:'password'})}} placeholder='eneter password'/>
        <br /><br />

        <input type="text" onChange={(event)=>{
            dispatch({val:event.target.value,type:'email'})}} placeholder='eneter email'/>
        <br /><br />

        <input type="text" onChange={(event)=>{
            dispatch({val:event.target.value,type:'city'})}} placeholder='eneter city'/>
        <br /><br />

        <input type="text" onChange={(event)=>{
            dispatch({val:event.target.value,type:'address'})}} placeholder='eneter address'/>
        <br /><br />

        <ul>
            <li>Name:{state.name}</li>
            <li>Password:{state.password}</li>
            <li>Email:{state.email}</li>
            <li>City:{state.city}</li>
            <li>Address:{state.address}</li>
            

        </ul>




        <button > Add Details </button>


        
    </div>
    );
  }
  