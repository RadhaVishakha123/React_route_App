
import './App.css'
import Home from './Home';
import Password_currency from './Password_currency'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from './About';
import AuthPanel from './Authpanel';
function App() {

  return (
    <>
<BrowserRouter>
<Routes>
  <Route path='/' element={<AuthPanel/>}/>
  <Route path='/Home' element={<Home/>}></Route>
  <Route path='/Password_currency' element={<Password_currency/>}></Route>
  <Route path='/about' element={<About/>}></Route>
</Routes>
</BrowserRouter>
    
   </>
  );
}
export default App
