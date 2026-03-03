import React from 'react'

const TodoInput = ({todo, setTodo, addTodo}) => {
  return (
    <div className='input-wrapper'>

        <input type="text" name="todo" value={todo}
        placeholder='Create new list for todo'
        onChange={(e)=>{setTodo(e.target.value)}}
         />
        <button className="add-button" onClick={addTodo}> <i class="fa fa-plus"></i> 
          Add
        </button>


    </div>
  )
}

export default TodoInput