

import { BrowserRouter } from "react-router-dom"
import Menu from "./componentes/Menu"
import AppRoutes from "./AppRoutes"
import './index.css';


function App() {

  
  return (
   <>

  
<BrowserRouter>
<Menu/>
<div className="container">
  <AppRoutes></AppRoutes>
</div>
    
</BrowserRouter>
    
   
   
   </>
 
  )
}



export default App
