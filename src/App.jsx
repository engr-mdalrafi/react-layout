import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Layout from "./layouts/Layout"
import NotFound from "./components/NotFound"
import LayoutTwo from "./layouts/LayoutTwo"
import Location from "./components/Location"
import Phone from "./components/Phone"
import Branch from "./components/Branch"



function App() {

  const alRafi = createBrowserRouter(createRoutesFromElements(

    <Route>
      <Route path="/" element={<Layout/>}>
        <Route index element={<Home/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Route>
      <Route path="/layoutTwo" element={<LayoutTwo/>}>
        <Route index element={<About/>}/>
        <Route path="/layoutTwo/location" element={<Location/>}/>
        <Route path="/layoutTwo/phone" element={<Phone/>}/>
        <Route path="/layoutTwo/branch" element={<Branch/>}/>
      </Route>
    </Route>

  ))
  

  return (
    <>
    <RouterProvider router={alRafi}/>
    </>
  )
}

export default App
