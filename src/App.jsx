import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Navbar'
import Content from './Content'
import Projects from './Projects'
import Skills from './Skills'
import Contact from './Contact'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>


    <Navbar></Navbar>
    <Content></Content>
    <Projects></Projects>
    <Skills></Skills>
    <Contact></Contact>
      




    </>



  )
}



export default App
