import React from 'react'

export default function Card({name,img}) {
  return (
    <div id="Card">
      <div id="images">
                  <img src={img}  alt=""/>
               </div>
               <div>
              <p>{name}</p>
    
         </div>
        
    </div>
  )
}
