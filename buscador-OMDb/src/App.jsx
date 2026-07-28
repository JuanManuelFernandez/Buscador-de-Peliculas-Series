import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [pelicula, setPelicula] = useState(null)
  const [busqueda, setBusqueda] = useState('')
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)

  const apiKey = import.meta.env.VITE_OMDB_API_KEY

  const buscar = async() => {
    try{
      setCargando(true)
      setError(null)
      const res = await fetch(`http://www.omdbapi.com/?t=${busqueda}&apikey=${apiKey}`)
      const data = await res.json()
      console.log(data)
      setPelicula(data)
    }
    catch {
      console.log("Error en la busqueda")
    }
    setCargando(false)
  }

  return (
    <>
      <input value={busqueda} onChange={(e) => setBusqueda(e.target.value)}></input>
      <button onClick={buscar}>Buscar</button>
      <img src={pelicula?.Poster}></img>
      <span>Nombre: {pelicula?.Title}</span>
    </>
  )
}

export default App
