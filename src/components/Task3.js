import React, { useState } from 'react'

function Task3() {
    const [theme,setTheme]=useState(true);
    function btnfun(){
         setTheme(!theme);
    }
    const themeClass = theme ? 'lightTheme' : 'DarkTheme';
  return (
    <div className={themeClass} style={{height:'700hv',width:'100%'}}>
    <style>{`
        .Btn {
            background-color:green;
            color:white;
            width:150px;
            height:30px;
            border-radius:10px;
            margin:50px;
        }
        .lightTheme{
        background-color:white;
        color:black;
        }
        .DarkTheme{
        background-color:black;
        color:white;
        }
    `}</style>
        <div><button className='Btn' onClick={btnfun}>Change Theme</button></div>
    </div>
  )
}

export default Task3