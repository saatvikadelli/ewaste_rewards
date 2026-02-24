import EWasteApp from "./pages/EWasteApp";
import { Routes, Route } from "react-router-dom";
const App = () => {
  return (
<>
    
    <Routes>
       <Route path="/" element={<EWasteApp/>} />
      </Routes></>
  )}
  //test
  export default App;