import React, { useEffect, useState } from 'react';
import '../App.css';

function TodoList({
    setStep
    , searchQuery
    , setSearchQuery
    , step, todoList, setTodoList, countNumber, setCountNumber }) {

    useEffect(() => {
        localStorage.setItem("todoList", JSON.stringify(todoList))
    }, [todoList])

    useEffect(() => {
        localStorage.setItem("countNumber", JSON.stringify(countNumber))
    }, [countNumber])


    function inpHandler(e) {
        setStep(e.target.value)
    }
    function addBtn() {
        if (step !== "") {
            setTodoList([...todoList, { qty: countNumber, text: step, completed: false }])
            setStep("")
        }
    }

    function deleteBtn(index) {

        const confirmDelete = window.confirm("Are you sure you want to delete this item? 😮");

        if (confirmDelete) {
            let deleteItem = todoList.filter((_, i) => {
                return i !== index
            })
            setTodoList(deleteItem)
        }
    }
    function editBtn(index) {
        let editValue = prompt("Update List: ", todoList[index].text)
        let editItem = todoList.map((item, i) => {
            return i === index ? { ...item, text: editValue } : item
        })

        setTodoList(editItem)
    }

    function checkHandler(item, index) {
        let chechVal = todoList.map((val, i) => {
            return i === index ? { ...val, completed: !val.completed } : val
        })
        setTodoList(chechVal)
    }

    let pendingList = todoList.filter(val => !val.completed)
    let doneList = todoList.filter(val => val.completed)
    let totalList = todoList

    function totalClearList() {
        setTodoList(pendingList)
    }
    function selectHandler(e) {
        setCountNumber(e.target.value)
    }

    function searchHandler(e) {
        setSearchQuery(e.target.value)
    }
    const filterdList = todoList.filter((item, index) => {
        return item.text.toLowerCase().includes(searchQuery.toLowerCase())
    })
    return (
        <div className="app-container">
            <div className="todo-card">
                <h1 className="main-heading">🌴 FAR AWAY 🧳</h1>

                {/* Stats Section */}
                <div className="stats-container">
                    <span className="stat-badge pending">Pending: {pendingList.length}</span>
                    <span className="stat-badge complete">Complete: {doneList.length}</span>
                    <span className="stat-badge total">Total: {todoList.length}</span>
                </div>

                {/* Search Input */}
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="🔍 Search items..."
                        value={searchQuery}
                        onChange={searchHandler}
                        className="search-input"
                    />
                </div>

                {/* Add Item Form Group */}
                <div className="input-group">
                    <input
                        type="text"
                        placeholder="What do you need for your trip? 😍"
                        onChange={inpHandler}
                        value={step}
                        className="main-input"
                    />
                    <select onChange={selectHandler} value={countNumber} className="qty-select">
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                        <option value="6">6</option>
                        <option value="7">7</option>
                        <option value="8">8</option>
                        <option value="9">9</option>
                        <option value="10">10</option>
                    </select>
                    <button onClick={addBtn} className="btn-add">Add List</button>
                </div>

                {/* Todo Items List */}
                <ul className="todo-list">
                    {
                        filterdList.map((item) => {
                            let originalIndex = todoList.findIndex(val => val === item)
                            return (
                                <li
                                    key={originalIndex}
                                    className={`todo-item ${item.completed ? 'is-completed' : ''}`}
                                    style={{
                                        textDecoration: item.completed ? "line-through" : "none"
                                    }}
                                >
                                    <div className="item-left">
                                        <span className="item-qty">{item.qty}</span>
                                        <input
                                            type="checkBox"
                                            checked={item.completed}
                                            onChange={() => checkHandler(item, originalIndex)}
                                            className="item-checkbox"
                                        />
                                        <span className="item-text">{item.text}</span>
                                    </div>

                                    <div className="item-actions">
                                        <button onClick={() => editBtn(originalIndex)} className="btn-edit">edit</button>
                                        <button onClick={() => deleteBtn(originalIndex)} className="btn-delete">×</button>
                                    </div>
                                </li>
                            )
                        })
                    }
                </ul>


                <div className="footer-actions">
                    <button onClick={() => setTodoList([])} className="btn-clear total">Total Clear List</button>
                    <button onClick={totalClearList} className="btn-clear complete">Complete Clear List</button>
                </div>
            </div>
        </div>
    )
}

export default TodoList;