import React, { useState } from 'react'

const Welcome = () => {
    const [email,setEmail] = useState("")
    const [count,setCount] = useState(0)
    const add = () =>{
        setCount(count+1)
    }
    const minus = () =>{
        (count > 0) ? setCount(count-1) : setCount(count)
    }
    const handleSubmit = (e)=> {
      e.preventDefault()
      console.log(email);
      
    }
  return (
    <>
    <div>Email: {email}</div>
    <div>Counter: {count}</div>

    <button onClick={minus}>-</button>
    <button onClick={add}>+</button>
    <form onSubmit={handleSubmit}>
        <input type="text" value={email} onChange={e =>setEmail(e.target.value)}/>
        <button type='submit'>Envoyer</button>
    </form>
    </>
  )
}

export default Welcome