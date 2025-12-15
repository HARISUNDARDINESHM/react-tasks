import React from 'react'

function Task1() {
  const [count, setCount] = React.useState(0);

    return (
<div>
    <div style={{ fontFamily: "sans-serif", textAlign: "center", marginTop: "50px" }}>
      <h1>Hello from React!</h1>
      <p>You clicked the button {count} times</p>
      </div>
    <div>
    <button style={{color:'white',backgroundColor:'blue',height:40,marginRight:20}}
        onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button style={{color:'white',backgroundColor:'blue',height:40,marginRight:20}}
        onClick={() => setCount(count - 1)}>
        Decrement
      </button>
      <button style={{color:'white',backgroundColor:'blue',height:40}}
        onClick={() => setCount(count * 0)}>
        Reset
      </button>
    </div>
</div> 
)
}

export default Task1
