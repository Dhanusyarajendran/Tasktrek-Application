import React from "react";
import Boxcontent from "../Boxcontent/Boxcontent.jsx";
 import '../Boxtitle/Boxtitle.css';
import Dropcontent from '../Dropcontent/Dropcontent.jsx'
const Boxtitle = ({title, tasks, status,icon ,handleDelete, setActivecard, onDrop}) =>{
    
    return(
        <section className="task_column">
         <h2><img src={icon} style={{width:"30px"}} alt="To Do" />{title}</h2>

         <Dropcontent onDrop={() => onDrop(status, 0)} />

         {
            tasks.map((task, index) =>
                task.status === status &&   
                <React.Fragment key={index} >
                <Boxcontent 
            title={task.title} 
            tags={task.tags}
            handleDelete={handleDelete}
            index={index} 
            setActivecard={setActivecard}
                />

      <Dropcontent onDrop={() => onDrop(status, index+1)} />


          </React.Fragment>
    
            )
         }
         
         
         </section>
         
        
    );
} 
export default Boxtitle; 





