import React from 'react';
// import Tag  from './Tag';
import Tag from '../Tag/Tag.jsx';
import '../Boxcontent/Boxcontent.css'
import remove from '../assets/remove.png';
// import '../Header/Taskcard.css';

const Boxcontent = ({title, tags, handleDelete, index, setActivecard}) =>{
    return(
        <article className='px-5 task_card' draggable onDragStart={()=>setActivecard(index)} onDragEnd={()=> setActivecard(null)}>
        <div className='task_title'>
           <p>{title}</p>     {/* added the functionality using props */}
       
        </div>
        <div className='task_display_flex'>
        <div className='task_tags'>
            {tags.map((tag, index) => (<Tag key={index} tagName={tag} selected={true} />))}
          
        </div>

        <div className='task_delete' onClick={()=>handleDelete(index)} style={{cursor:"pointer"}}>
         <img src={remove} style={{width:"3vh"}} alt="deleteicon"></img>
        </div>
        </div>

        </article>
    );


}

export default Boxcontent;  
 


