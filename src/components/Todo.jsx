import React from "react";
import "./Todo.css";
import { useState, useRef, useEffect } from "react";
import { MdDoneAll } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
function Todo() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(0)

  const handleSubmit = (e) => {
    e.preventDefault();
    setTodo("");
  };

  const addTodo = () => {
    if(todo !== ''){
      setTodos([...todos, {list : todo , id : Date.now(), status : false}]);
      console.log(todos);
      setTodo("");
    }
    if(editId){
      const editTodo = todos.find((todo) => todo.id == editId)
      const updateTodo = todos.map((to) => to.id === editTodo.id
      ? (to = {id : to.id, list : todo})
      : (to = {id : to.id, list : to.list}))
      setTodos(updateTodo)
      setEditId(0)
      setTodo('')
    }
  };

  const inputRef = useRef("null");

  useEffect(() => {
    inputRef.current.focus();
  });

  const onDelete = (id) => {
    setTodos( 
      todos.filter((to) => to.id !== id )
  )
  }

  const onComplete = (id) => {
    let complete = todos.map((list)=> {
      if(list.id === id){
        return ({...list, status : !list.status })
    }
    return list
  })
  setTodos(complete)
}

const onEdit = (id) => {
  const editTodo = todos.find((to)=> to.id === id) 
  setTodo(editTodo.list)
  setEditId(editTodo.id)
}

  return (
    <div className="container">
      <h2 className="main-head">Todos</h2>

      <form onSubmit={handleSubmit} className="form-group">
        <input
          ref={inputRef}
          onChange={(event) => setTodo(event.target.value)}
          className="form-control"
          type="text"
          value={todo}
          placeholder="Enter a Task"
        />
        <button onClick={addTodo} className="add-button">
          {editId ? 'EDIT' : 'ADD'}
        </button>
      </form>

      <div className="list">
        <ul>
          {todos.map((to) => (
            <li className="list-items">
              <div className="list-item-list" id={to.status ? 'list-item' : ''} >{to.list}</div>
              <span>
                <MdDoneAll
                  onClick={() => onComplete(to.id)}
                  className="list-item-icons"
                  id="complete"
                  title="Complete"
                />
                <FaEdit
                 onClick={() => onEdit(to.id)}
                 className="list-item-icons" 
                 id="edit" 
                 title="Edit" 
                 />
                <MdDelete
                  onClick={() => onDelete(to.id)}
                  className="list-item-icons"
                  id="delete"
                  title="Delete"
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Todo;
