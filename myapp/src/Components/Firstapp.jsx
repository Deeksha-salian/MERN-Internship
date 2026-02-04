import React from 'react'

export default function Firstapp() {
    const mystyle={
        color:'yellow',
        backgroundColor:'black',
        border:'2px green dashed'
    }
  return (
    <div>
      <h1>Hello my app</h1>
      <h3 style={{color:"red",backgroundColor:'black',border:'2px blue dotted'}}>INLINE CSS</h3>
      <h4 style={mystyle}>INTERNAL CSS</h4>
    </div>
  )
}
