import Button from "./Button";

function PlaceItems({ taskList, editTask, deleteTask, taskCompleted }) {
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

export default PlaceItems;
