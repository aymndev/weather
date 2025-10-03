
import WeatherCards from './components/weatherCards.jsx';
import { Routes, Route } from "react-router-dom"
import "./App.css"
import Sidebar from './components/sidebar.jsx';
import Home from "./pages/home.jsx"
import MainLayout from './layouts/MainLayout.jsx';
import Day_10 from './pages/day_10.jsx';
import Redar from "./pages/Radar.jsx";
import Today from "./pages/Today.jsx";
import Video from "./pages/video.jsx";
import Hourly from "./pages/Hourly.jsx";

function App() {


  return (
    <Routes>
      <Route element={<MainLayout/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/Radar" element={<Redar/>}/>
        <Route path="/Day_10" element={<Day_10/>}/>
        <Route path="/Today" element={<Today/>}/>
        <Route path="/Hourly" element={<Hourly/>}/>
        <Route path="/Video" element={<Video/>}/>

      </Route>
    </Routes>




  )
}

export default App
