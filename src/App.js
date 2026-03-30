import Todoapp from "./component/TodoApp/Todoapp";

import Header from "./component/Header/Header";
import About from "./component/About/About";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
function App() {
  return (
    <div className="App">
      <Router>
        <Header></Header>
        <Routes>
          <Route path="/" exact Component={Todoapp}></Route>
          <Route path="/About" Component={About}></Route>
        </Routes>
      </Router>

      
    </div>
  );
}

export default App;
