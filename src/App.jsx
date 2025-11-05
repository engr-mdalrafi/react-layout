import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Layout from "./layouts/Layout"
import NotFound from "./components/NotFound"


function App() {

  const alRafi = createBrowserRouter(createRoutesFromElements(

    <Route path="/" element={<Layout/>}>
      <Route index element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Route>
  ))
  

  return (
    <>
    <RouterProvider router={alRafi}/>
    </>
  )
}

export default App
