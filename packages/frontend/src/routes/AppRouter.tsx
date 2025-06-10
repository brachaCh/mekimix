import { createBrowserRouter } from 'react-router-dom';
import Hompage from "..//pages/homepage"

export const router = createBrowserRouter([
     {
     path: '/',
    element: <Hompage />
     },
     
   ] )