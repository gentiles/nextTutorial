'use client'
import React from 'react'

function Counter() {
    const [count, setCount] = React.useState(0)
  return (
    <div>  <h1>Increment:{count}</h1>
        <button className='bg-blue-100 rounded-md hover:bg-blue-200 p-4' onClick={()=> setCount(count+1)}>Increment</button></div>
  )
}

export default Counter