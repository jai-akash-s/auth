import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import 'bootstrap/dist/css/bootstrap.min.css';
import Main from "./components/Main";



function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to='/login' />
}

function App() {
  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <PrivateRoute>
            <Main />
          </PrivateRoute>
        }

        />
        <Route path="/login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
          <Route path="*" element={<Navigate to ='/' replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
