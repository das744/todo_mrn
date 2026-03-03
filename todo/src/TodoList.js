import React from 'react'

const TodoList = ({todos, deleteTodo, removeAll}) => {
  return (
    <>
    
    {todos?.length > 0 ? (
                <ul className="todo-list">
                    {todos.map((entry, index) => (
                        <div className="todo">
                            <li key={index}> {entry} </li>
                            <button className="delete-button" onClick={() =>{deleteTodo(entry); }} > <i class="fas fa-trash"></i> Delete </button>
                        </div>
                        ))}
                        <button className="delete-button" onClick={() =>{removeAll() }}>Remove All</button>
                 </ul>
      ) : (
        <div className="empty">
          <p>No task found</p>
        </div>
      )}

    </>
  )
}

export default TodoList