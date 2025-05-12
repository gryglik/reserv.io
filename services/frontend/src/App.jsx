import { RouterProvider } from 'react-router-dom';
import './App.css'
import { prepareRouter } from "./router"


const router = prepareRouter();

function App() {

  return (<RouterProvider router={router} />);
}

export default App;
