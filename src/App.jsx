import "./App.css";
import Title from "./components/Title.jsx";
import Todo from "./components/Todo.jsx";
import Modal from "./components/Modal";

function App() {
  return (
    <div>
      <Title />
      <div>
        <input type="text"  onChange={(event) => {
          console.log(event.target.value)
        }} />
        <button>Add todo</button>
      </div>
      <div className="todo__wrapper">
        <Todo 
          Title="Finish Frontend Simplified"
        />
        <Todo 
          Title="Finish Interview Section"
        />
        <Todo 
          Title="Land a 100k Job"
        />
      </div>
       <Modal title="Are you sure you want to delete?"/> 
    </div>
  );
}

export default App;
