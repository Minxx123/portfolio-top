import './App.css';
import { Routes, Route } from "react-router-dom";
import Home from './pages/Home/Home';
import Projects from './pages/Projects/Projects';

function App() {


  return (
    <div className="min-h-dvh bg-page text-ink font-sans text-base/normal antialiased" id="top">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects/>}/>
      </Routes>
    </div>
  )
}

export default App; 
