import './App.css';
import { Button } from 'primereact/button';
//theme
import "primereact/resources/themes/lara-light-indigo/theme.css";      
//core
import "primereact/resources/primereact.min.css";
//icons
import "primeicons/primeicons.css"; 
import { AppTopbar } from './AppTopbar';
import { Route, Routes } from 'react-router-dom';
import { ForgotPassword } from './pages/forgot-password/ForgotPassword';
import { NotFound } from './pages/not-found/NotFound' ;
import { Home } from './pages/Home';
import ResetPassword from './pages/reset-password/ResetPassword';



function App() {
  return (
    <div className="App">

<AppTopbar />
      <h1>Hello in IZY CHECK Site Web</h1>
      

      <Routes>
        <Route path="/" element={ <Home/> } />
        <Route path="/forgot" exact element={<ForgotPassword/>} />
        <Route path="/reset" exact element={<ResetPassword/>} />
        {/* <Route path="*" element={<NotFound/>} /> */}
      
      </Routes>

    </div>
  );
}

export default App;
