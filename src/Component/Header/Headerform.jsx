import React, { useState } from 'react';
import Tag from '../Tag/Tag.jsx';
import "../Header/Headerform.css"


const Headertask = ({setTasks})=>{

    const [data, setData] = useState({
        title: '',
        status: "To Do",
        tags: [],

    });


    const handleChange = (e) =>{
        const {name, value,} = e.target;
     setData(prev =>{ 
            return {...prev, [name]: value}
        })
    };


    const handleSubmit = (e) =>{
        e.preventDefault();
      console.log(data);
      setTasks(prev =>{
        return[...prev, data];
      });

      setData(
        {
            title: '',
        status: "To Do",
        tags: [],
        }
      )

    }; 




    const selectTag = (tag)=>{
        if(data.tags.some(item=> item === tag)){
        const filterTags = data.tags.filter(item=> item!== tag)
        setData(prev =>{
            return{...prev, tags: filterTags };
        })
    }
    else {
        setData(prev=> {
            return{...prev, tags:[...prev.tags, tag] };
        })
    }
};

 

const checkTag = (tag)=>{
return data.tags.some(item=> item === tag);
}


    return(
        <div className="app_header">
            <form onSubmit={handleSubmit}>
                <input type="text" name="title" placeholder="Enter Your Task" value={data.title} className="task_input" onChange={handleChange}></input>


                <div className="task_button">  
                    <div>
                       <Tag tagName="HTML"  selectTag ={selectTag} selected ={checkTag("HTML")} />
                       <Tag tagName="CSS" selectTag ={selectTag} selected ={checkTag("CSS")} />
                       <Tag tagName="JavaScript" selectTag ={selectTag} selected ={checkTag("JavaScript") }/>
                       <Tag tagName="React" selectTag ={selectTag} selected ={checkTag("React")} />
                    </div>


                    <div>
                     <select className="todo_select" name='status' value={data.status} onChange={handleChange}>
                      <option value="To Do">To Do</option>
                      <option value="Doing">Doing</option>
                      <option value="Done">Done</option>
                     </select>
                     </div>

                     <div>
                     <button type="submit" className="add_task_button"> +ADD TASK</button>
                     </div>
                    
                </div>
            </form>
        </div>
    )
}

export default Headertask 

