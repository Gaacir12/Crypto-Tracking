import { BrowserRouter, Routes, Route } from "react-router"
import Home from "./pages/Home"
import Coindetail from "./pages/Coindetail"

const App = () => {
  return (
   <BrowserRouter>
     <Routes>
       <Route path="/" element={<Home/>} />
       <Route path="/coin/:id" element={<Coindetail/>} />
     </Routes>
   </BrowserRouter>
  )
}
export default App

