import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css'

import Landing from './routes/landing'

const router = createBrowserRouter([
  { path: "/", element: <Landing /> }
])

function App() {
  return <RouterProvider router={router} />;
}

export default App
