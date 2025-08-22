import React, {useState, useEffect} from "react";
import Headerform from '../Header/Headerform.jsx'
import Boxtitle from "../Boxtitle/Boxtitle.jsx";
import '../Boxtitleprops/Boxtitleprops.css';
import todo from '../assets/todo.png';
import doing from '../assets/doing.png';
import done from '../assets/done.jpeg';



const oldTasks = localStorage.getItem("task")
console.log(oldTasks);

const Main = () =>{
  // const [tasks, setTasks] = useState(JSON.parse(oldTasks));
  const [tasks, setTasks] = useState(JSON.parse(oldTasks) || []);
  const [activecard, setActivecard]= useState(null);

  useEffect (() => {
        localStorage.setItem("task", JSON.stringify(tasks) )
  } , [tasks]);

  const handleDelete = (taskIndex) =>{
     const newTasks= tasks.filter((task, index) => index !== taskIndex)
     setTasks(newTasks);
  }


  /*ysed for drag and drop the box*/

  const onDrop = (status, position) =>{
     console.log(`${activecard} is going to be ${status} and the position at ${position}`)

    if(activecard === null || activecard === undefined) return ;
    const Tasktomove = tasks[activecard]
    const Updatedtask= tasks.filter((task, index) => index !== activecard)
    Updatedtask.splice(position, 0, {
       ...Tasktomove,
       status: status
    })

 setTasks(Updatedtask);
  }
  


    return(
        <div>
          <Headerform setTasks={setTasks} />
        <div className="main_section">
         <Boxtitle title="To Do" icon ={todo} tasks={tasks} status="To Do" handleDelete={handleDelete} setActivecard ={setActivecard} onDrop={onDrop}/>
           <Boxtitle title="Doing" icon={doing} tasks={tasks} status="Doing" handleDelete={handleDelete} setActivecard ={setActivecard} onDrop={onDrop}/>
            <Boxtitle title="Done" icon ={done} tasks={tasks} status="Done" handleDelete={handleDelete} setActivecard ={setActivecard} onDrop={onDrop}/>
             
        </div>
       
         
       </div>
    )
}

export default Main  


