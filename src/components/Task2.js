import React, { useState } from 'react';

function Task2() {
  const [name , setName]=useState('');
  const [email , setEmail]=useState('');
  const [message , setMessage]=useState('');
  const [disply , setDisplay]=useState('');

  function fun(){
    if (name && email && message){
      console.log('Submitted Successfully')
      setDisplay('Submitted Successfully')
    }
  }
  return (
    <div className="Main">
      <style>{`
        .Main {
          color: white;
          padding: 20px;
          width:auto;
          align-items:center;
          justify-content:center;

        }
        .Container {
          margin-top: 10px;
          display:flex;
          flex-direction:column;
          align-items:center;
          gap:10px;
          width:300px;
          background-color:pink;
          padding:20px;
          color:black;
        }
        
      `}</style>

      <div className="Container">
        <div>Name : <input type="text" name="Name" onChange={(e)=>setName(e.target.value)} required /></div>
        <div>Email : <input type="email" name="email" onChange={(e)=>setEmail(e.target.value)} required /></div>
        <div>Message : <textarea name='message' onChange={(e)=>setMessage(e.target.value)} required/></div>
        <div><input type='submit' name='Submit' onClick={fun}/></div>
      </div>
      <p style={{color:'black'}}>{disply}</p>
    </div>
  );
}

export default Task2;
