

// import { BrowserRouter, Routes, Route } from 'react-router'
// import ShowOuter from "./components/showOuter"
// import Home from "./components/home"
// import About from  "./components/about"
// import WorkGalley from './components/workGalley'

// const App = () => {
//   return (
//     <>

//       <BrowserRouter>
//         <Routes >

//           <Route path="/" element={<ShowOuter />}>
//             <Route index element={<Home />} />
//             <Route path="about" element={<About/>}/>
//             <Route path="workgalley" element={<WorkGalley/>}/>


//           </Route>
//         </Routes>





//       </BrowserRouter>

//     </>
//   )
// }

// export default App
import { BrowserRouter, Routes, Route } from 'react-router-dom'  

import ShowOuter from "./components/showOuter"
import Home from "./components/home"
import About from  "./components/about"
import WorkGalley from './components/workGalley'
import Login from './components/login'
import Register from './components/Register'



const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ShowOuter />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />}/>
          <Route path="/workgalley" element={<WorkGalley />}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          
        </Route>
       

      </Routes>
    </BrowserRouter>
  )
}

export default App


