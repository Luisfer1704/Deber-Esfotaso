import { useEffect } from 'react'
import './App.css'
import Carreras from './components/Carreras'
import AOS from "aos"
import "aos/dist/aos.css"

function App() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 80,
    });
  }, []);
  return (
    <>
     <Carreras/>
    </>
  )
}
export default App

