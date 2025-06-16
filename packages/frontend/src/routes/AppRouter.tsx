import { createBrowserRouter } from 'react-router-dom';
import Hompage from "../pages/Homepage"

export const router = createBrowserRouter([
     {
    path: '/',
    element: <Hompage />
     },
     
   ] )