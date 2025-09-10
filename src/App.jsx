import React from 'react'
import './App.css'
import { useState } from 'react'

function App() {

  const[task, setTask] = useState("")
  const[list, setList] = useState([])


  let d = new Date().getDate() + "/" + (new Date().getMonth()+1) + "/" + new Date().getFullYear()

  function addTask(){
      if(task.trim()!='' && task.trim().length>=4){
        setList([...list, task])
        setTask('')
      }
      else{
        alert("Please write a proper task")
        setTask('')
      }
  }

  function deleteTask(ind){
     let updated = list.filter((item,index)=> index!=ind)
     setList(updated)
  }


  return (
    <>
        <p id='date'>Date: {d}</p>
        <hr/>

        <div id="main">
            <h1>To-Do App</h1>

            <input 
            type="text" 
            value={task}
            onChange={(event)=>{setTask(event.target.value)}}
            />

            
            
            <button id='add-btn' onClick={addTask}>Add Task</button>

            {list.map((item, index)=>

            <div className='task-list' key={index}>
              <p>{item}</p>
              <img src="bin.png" onClick={()=> deleteTask(index)}/>
            </div>
            
            )}
        </div>
    </>
  )
}

export default App