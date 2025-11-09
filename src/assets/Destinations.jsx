import React from 'react'
import { useState } from 'react';
import Card from './Components/Card';

export default function Destinations() {
   const destinations=[
     {id: 1, name: "Maldives", type: "Island", country: "maldives",img:"https://i.pinimg.com/1200x/e7/ec/82/e7ec82953cbfcc68c2027772a59d8953.jpg",id:"img1"},
     {id: 2, name: "Bora Bora", type: "Island", country: "French",img:"https://i.pinimg.com/1200x/6a/c8/be/6ac8be9aca464065dbf5cc189cd5d025.jpg",id:"img2"},
     {id: 3, name: "Mount Everest", type: "Mountains", country: "Japan",img:"https://i.pinimg.com/1200x/58/4d/91/584d9111f357ed581c6b688b0ee2ad32.jpg"},
     {id: 4, name: "Mount fuji", type: "Mountains", country: "Japan",img:"https://i.pinimg.com/736x/3f/91/ca/3f91ca5bb89f9980f7840350224bb393.jpg"},
     {id: 5, name: "Sahara Desert", type: "Desert", country: "Africa",img:"https://i.pinimg.com/1200x/3f/2f/ef/3f2fef1b79ef312c1eef5180429a5f80.jpg"},
     {id: 6, name: "Gobi Desert", type: "Desert", country: "China",img:"https://i.pinimg.com/1200x/f6/3a/0a/f63a0a4a786dd6d2da3c655f4c36731d.jpg"},
     {id: 7, name: "Lake victoria", type: "Lakes", country: "Kenya",img:"https://i.pinimg.com/736x/3a/07/96/3a0796c95fa78c48527b8992461c6686.jpg"},
     {id: 8, name: "Lake Como", type: "Lakes", country: "Italy",img:"https://i.pinimg.com/1200x/46/5a/cb/465acbe41940fb5b7225693b70fc5178.jpg"},
     {id: 9, name: "Three Gorges Dam", type: "Dam", country: "China",img:"https://i.pinimg.com/736x/d8/93/83/d89383d0c012ad5df6fe94be33a3d060.jpg"},
     {id: 10, name: "Itaipu", type: "Dam", country: "Brazil",img:"https://i.pinimg.com/736x/2c/a2/ed/2ca2ed08c1b710f28f9367a5dcfc2dbc.jpg"}
   ];  

   const[filtered,setfiltered]= useState(destinations);

   function showall(){
    setfiltered(destinations);
   }

   function  showisland(){
     const island=destinations.filter((item)=> item.type=='Island');
     setfiltered(island);
   }

    function showmountains(){
      const mountains = destinations.filter((item)=>item.type=='Mountains');
      setfiltered(mountains);
    }
     
    function showdeserts(){
      const desert= destinations.filter((item)=>item.type=='Desert');
      setfiltered(desert);
    }
    
     function showlakes(){
      const lakes = destinations.filter((item)=>item.type=='Lakes');
      setfiltered(lakes);
    }

 function showdam(){
      const dam = destinations.filter((item)=>item.type=='Dam');
      setfiltered(dam);
    }

 return(
   <div>
      <div className="buttons">
          <button onClick={showall}>All</button>
          <button onClick={showisland}>Island</button>
          <button onClick={showmountains}>Mountains</button>
          <button onClick={showdeserts}>Deserts</button>
          <button onClick={showlakes}>Lakes</button>
           <button onClick={showdam}>Dam</button>
      </div>
       <div className="cards" >
        {
          filtered.map((dest)=>(
            <Card key={dest.id} name={dest.name} img={dest.img}/>
          ))
        }
       </div>
   </div>
 )
}
















  
