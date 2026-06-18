import { BrowserRouter, Route, Routes } from "react-router-dom";
import './App.css';
import HomeView from "./view/HomeView";
import SubView from "./view/SubView";
import SubView2 from "./view/SubView2";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element = {<HomeView />}/>
        <Route path="/sub" element = {<SubView />}/>
        <Route path="/sub2" element = {<SubView2 />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
