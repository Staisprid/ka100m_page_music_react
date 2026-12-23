import { Routes, Route } from "react-router";
import Progress from "./pages/Progress";
import Lessons from "./pages/Lessons";
import Record from "./pages/Record";
import Blog from "./pages/Blog";
import Courses from "./pages/Courses";
import First from "./pages/First";
import Header from "./components/Header";
import Footer from "./components/Footer";
// import LessonDetails from "./pages/Lessons";

// import StudentsList from './pages/StudentsList';
// import StudentProfile from './pages/StudentProfile';
import StudentsListPage from './pages/StudentsListPage';
import StudentDetailPage from './pages/StudentDetailPage';
import TeacherCabinet from './pages/TeacherCabinet';

import ProgressLesson from './pages/ProgressLesson';


import MusicSnow from './components/MusicSnow';



function App() {
  return (
    <div className="wrapper">
    <Header/>
     <MusicSnow/>
     <Routes>
      <Route path="/" element={<First/>}/>
      <Route path="/Progress" element={<Progress/>}/>
      <Route path="/Lesson" element={<Lessons/>}/>
      <Route path="/Courses" element={<Courses/>}/>
      <Route path="/Record" element={<Record/>}/>
      <Route path="/Blog" element={<Blog/>}/>
      <Route path="*" element={<div>404</div>}/>
      {/* <Route path="/" element={<StudentDetailPage />} /> */}

      {/* <Route path="/Lesson/:subject" element={<Lessons />} /> */}
      
      <Route path="/teacher" element={<TeacherCabinet/>}/>
      {/* <Route path="/" element={<StudentsList />} />
      <Route path="/student/:id" element={<StudentProfile />} /> */}
  
      <Route path="/" element={<StudentsListPage />} />
      <Route path="/student/:id" element={<StudentDetailPage />} />

      
<Route path="/lesson/:topic" element={<ProgressLesson />} />
      
     </Routes>
    <Footer/>

    
     
    </div>
  )
}

export default App


// вернуть в конце "build": "tsc -b && vite build", в package.json