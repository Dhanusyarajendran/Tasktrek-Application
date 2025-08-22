import React from "react";
import '../Tag/Tag.css'

const Tag = ({tagName, selectTag, selected})=>{
    // console.log("props",props)
   
    const tagStyle = {
        HTML:{backgroundColor:"#e79959a4"},
        CSS:{backgroundColor:"#5292f193"},
        JavaScript:{backgroundColor:"#e980bd93"},
        React:{backgroundColor:"#cd7cec93"},
        default:{backgroundColor:"#ffffffff"}
    };

    return( 
     <>
        {/* <button type='button'  className='tag' onClick={()=>selectTag(tagName)}  style={selected? tagStyle[tagName] : tagStyle.default}>{tagName}</button> */}
        <button
  type='button'
  className='tag'
  onClick={selectTag ? () => selectTag(tagName) : undefined}
  style={selected ? tagStyle[tagName] : tagStyle.default}
>
  {tagName}
</button>
   </>    
    ); /*this tag is used for props method*/ 
}

export default Tag;

