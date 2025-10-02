import { Route, Routes } from "react-router-dom"
import HomePage from "../Page/HomePage/HomePage"
import About from "../Page/AboutPage/About"
import ContactPage from "../Page/ContactPage/ContactPage"
import Leyout from "../Page/Leyout"


const AppNavigation = () => {
  
return(
    <Routes>
        <Route path="/" element = {<Leyout/>}>
            <Route index element= {<HomePage/>}/>
            <Route path="About" element= {<About/>}/>
            <Route path="ContactPage" element= {<ContactPage/>}/>
        </Route>
    </Routes>
)}

export default AppNavigation