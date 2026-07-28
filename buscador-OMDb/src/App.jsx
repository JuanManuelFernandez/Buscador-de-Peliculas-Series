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
    <section className='ContenedorMain'>
      <nav className='NavBar'>
        <input className='Buscador' placeholder='Titulo...' value={busqueda} onChange={(e) => setBusqueda(e.target.value)}></input>
        <button className='BtnBuscar' onClick={buscar}>Buscar</button>
      </nav>

      <div className='ContenedorPelicula'>
        <div className='ContenedorPoster'>
          <span className='SpanTitulo'>{pelicula?.Title}</span>
          <span className='SpanDato'>{pelicula?.Year}</span>
          <img className='Poster' src={pelicula?.Poster}></img>
        </div>
        <div className='ContenedorDatos'>
          <span className='SpanDato'>Director: <br></br> {pelicula?.Director}</span>
          <span className='SpanDato'>Actores: <br></br>{pelicula?.Actors}</span>
        </div>
      </div>
    </section>
    </>
  )
}

export default App
