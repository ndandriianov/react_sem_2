import {TaskList} from "./Components/TaskList.tsx";
import {useState} from "react";
import {TaskListClass} from "./Components/TaskListClass.tsx";

function App() {
  const [classMode, setClassMode] = useState<boolean>(false);

  return (
    <>
      <button onClick={() => setClassMode(!classMode)}>
        Показать версию с {classMode ? "функциональным" : "классовым"} родительским компонентом TaskList
      </button>
      {classMode ? <TaskListClass/> : <TaskList/>}
    </>
  )
}

export default App
