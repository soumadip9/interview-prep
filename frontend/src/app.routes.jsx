import {createBrowserRouter} from 'react-router'
import Register from './features/auth/pages/register.jsx'
import Login from './features/auth/pages/login.jsx'

export const router = createBrowserRouter([
    {
        path:"/login",
        element:<Login />
    },
    {
        path:"/register",
        element:<Register />
    }
])
