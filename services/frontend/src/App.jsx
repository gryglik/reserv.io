import { RouterProvider } from 'react-router-dom';
import './App.css'
import { prepareRouter } from "./router"
import LoginContextProvider from '../store/LoginContextProvider';


const router = prepareRouter();

function App() {

  return (
    <LoginContextProvider >
      <RouterProvider router={router} />
    </LoginContextProvider>
  );
}

export default App;
