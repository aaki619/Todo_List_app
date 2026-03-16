import React, { useEffect, useState } from "react";
import { MdDeleteForever } from "react-icons/md";

export const Todo = () => {
  const [inputValue, setInputValue] = useState("");
  const [dateTime, setDateTime] = useState("");


  const [items, setItems] = useState(() => {
    const rawTodos = localStorage.getItem("Todo");
    if (!rawTodos || rawTodos === "undefined") return [];

    return JSON.parse(rawTodos);
  });


  const getDateTime = () => {
    const interval = setInterval(() => {
      const date = new Date();
      const formattedDate = date.toLocaleDateString();
      const formattedTime = date.toLocaleTimeString();
      setDateTime(`${formattedDate} - ${formattedTime}`);
    }, 1000);

    return () => clearInterval(interval);
  };

  const storeDataInLs = () => {
    return localStorage.setItem("Todo", JSON.stringify(items));
  };

  useEffect(()=>{
    storeDataInLs();
  },[items])

  

  useEffect(() => {
    getDateTime();
  }, []);

  const deleteItem=(value)=>{
    const updatedTask=items.filter((CurTask)=>CurTask!==value)
    setItems(updatedTask)
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!inputValue) return;
    if (items.includes(inputValue) ) {
      return setInputValue("");
    }

    setItems((prev) => [...prev, inputValue]);

    setInputValue("");
  };

  const deleteAll=()=>{
    setItems([])
  }
  return (
    <section className="section-todo">
      <div className="container">
        <h1>Todo List</h1>
        <p>{dateTime}</p>
        <form onSubmit={handleSubmit}>
          <div className="input-box">
            <input
              type="text"
              placeholder="Enter task"
              value={inputValue}
              // onChange={(e) => setInputValue(e.target.value)}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button>Add Task</button>
          </div>
        </form>
        {items.map((curElem, index) => {
          return (
        
            <div className="item" key={index}>
              <p>{curElem}</p>

              <p className="btn-del" onClick={()=>deleteItem(curElem)}>
                <MdDeleteForever />
              </p>
            </div>
    
          );
        })}
        <button className="clear-all" onClick={deleteAll}>Clear All</button>
      </div>
    </section>
  );
};
