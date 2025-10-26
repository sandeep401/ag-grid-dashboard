import React from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import RootLayout from './components/RootLayout';

// Create the browser router configuration
const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <Dashboard />,
            },
            // Add other potential routes here (e.g., /reports, /settings)
        ],
    },
]);

function App() {

  return (
    <RouterProvider router={router} />
  )
} 

export default App
