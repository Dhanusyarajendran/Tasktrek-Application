import React, { useState } from "react";
import '../Dropcontent/Dropcontent.css'

const Drop = ({onDrop}) =>{
    const [showDrop, setShowDrop] = useState(false)
    return (
      <div onDragEnter={() => setShowDrop(true)} onDragLeave={()=> setShowDrop(false)} 

      onDrop={()=>{
         onDrop();
         setShowDrop(false);
      }
    }
        onDragOver={e=> e.preventDefault()}
           className={showDrop? "drop_box" : "hide_box"}>Drop Here
           </div>
           );
       }

export default Drop;  


