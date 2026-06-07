import Countries from './components/countries/countries'
import './App.css'
import { Suspense } from 'react'


const Apipromise = fetch("https://openapi.programming-hero.com/api/all")
  .then(res => res.json())
  
function App() {


  return (
    <>
      <Suspense fallback={<div> Countries are Loading...</div>}>
        <Countries Apipromise={Apipromise}></Countries>
      </Suspense>

    </>
  )
}

export default App
