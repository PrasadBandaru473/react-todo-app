import { useEffect, useRef, useState } from "react";
import "./App.css";
import Button from "./Button";

function App() {
  const [taskList, setTaskList] = useState([]);
  const [isUpdate, setIsUpdate] = useState(-1);
  let inputRef = useRef(null);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [isCancelDisabled, setIsCancelDisabled] = useState(true);
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    if (isUpdate !== -1) {
      inputRef.current.value = taskList[isUpdate];
    } else {
      inputRef.current.value = "";
    }
  }, [isUpdate, taskList]);

  useEffect(() => {
    setIsSubmitDisabled(inputValue.trim() === "");
    setIsCancelDisabled(isUpdate === -1 && inputValue.trim() === "");
  }, [inputValue, isUpdate]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  function addTask() {
    let task = inputRef.current.value.trim();
    if (task !== "") {
      if (isUpdate !== -1) {
        const newTaskList = [...taskList];
        newTaskList[isUpdate] = task;
        setTaskList(newTaskList);
        setIsUpdate(-1);
      } else {
        setTaskList((t) => [...t, task]);
      }
      setInputValue("");
    }
  }

  function cancelAddTask() {
    setInputValue("");
    setIsUpdate(-1);
  }

  function editTask(index) {
    setIsUpdate(index);
  }

  function deleteTask(index) {
    const newTaskList = taskList.filter((task, i) => i != index);
    setTaskList(newTaskList);
    inputRef.current.value = "";
  }

  function taskCompleted(e) {
    e.target.classList.toggle("task-complete");
  }

  function PlaceItems() {
    return taskList.map((task, index) => (
      <div className="task-div" key={index}>
        <li onDoubleClick={(e) => taskCompleted(e)}>{task}</li>
        <div>
          <Button
            className="edit-button"
            onClick={() => editTask(index)}
            label="Edit"
          />
          <Button
            className="delete-button"
            onClick={() => deleteTask(index)}
            label="Delete"
          />
        </div>
      </div>
    ));
  }

  return (
    <>
      <h1>Todo List</h1>
      <input
        type="text"
        placeholder="Enter your todo"
        ref={inputRef}
        onChange={handleInputChange}
      />
      <div className="buttons-div">
        <Button
          className="submit-button"
          onClick={addTask}
          disabled={isSubmitDisabled}
          label={isUpdate === -1 ? "Submit" : "Update"}
        />
        <Button
          className="cancel-button"
          onClick={cancelAddTask}
          disabled={isCancelDisabled}
          label="Cancel"
        />
      </div>
      <div className="info-para">
        Double click on todo to toggle completion status
      </div>
      <ul className="list-items">{PlaceItems()}</ul>
    </>
  );
}

export default App;
