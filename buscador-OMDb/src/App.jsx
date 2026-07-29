import { useState, useEffect } from 'react'
import './App.css'

// Title → Nombre de la película/serie

// Year → Año de lanzamiento

// Rated → Clasificación (ej. PG-13)

// Released → Fecha de estreno

// Runtime → Duración

// Genre → Género(s)

// Director → Director(es)

// Writer → Guionista(s)

// Actors → Actores principales

// Plot → Sinopsis (puede ser corta o completa según parámetro plot=short/full)

// Language → Idioma(s)

// Country → País de producción

// Awards → Premios recibidos

// Poster → URL del póster oficial

// Ratings → Array con ratings de distintas fuentes (IMDb, Rotten Tomatoes, Metacritic)

// Metascore → Puntaje de Metacritic

// imdbRating → Puntaje en IMDb

// imdbVotes → Cantidad de votos en IMDb

// imdbID → ID único en IMDb (ej. tt1375666)

// Type → Tipo de resultado (movie, series, episode)

// DVD → Fecha de lanzamiento en DVD (si aplica)

// BoxOffice → Recaudación en taquilla (si está disponible)

// Production → Productora

// Website → Sitio oficial

function App() {
  const [pelicula, setPelicula] = useState(null)
  const [busqueda, setBusqueda] = useState('Obsession')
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
      if(data.Response === "False"){
        setError(data.Error)
        setPelicula(null)
      }else {
        setPelicula(data)
      }
    }
    catch {
      console.log("Error en la busqueda")
    }
    setCargando(false)
  }

  useEffect(() => {
    buscar()
  }, [])

  const generos = pelicula?.Genre?.split(",") || []

  return (
    <>
    <section className='ContenedorMain'>
      <nav className='NavBar'>
        <input className='Buscador' placeholder='Titulo...' value={busqueda} onChange={(e) => setBusqueda(e.target.value)}></input>
        <button className='BtnBuscar' onClick={buscar}>Buscar</button>
      </nav>

      <div className='ContenedorPelicula'>
        <div className='ContenedorSuperior'>
          <div className='ContenedorPoster'>
            <span className='SpanTitulo'>{pelicula?.Title}</span>
            <span>{pelicula?.Year + " - " + pelicula?.Runtime}</span>
            <img className='Poster' src={pelicula?.Poster}></img>
            <div className='ContenedorGeneros'>
              {generos.map((genero, index) =>(
                <span key={index} className='GeneroTag'>
                  {genero.trim()}
                </span>
              ))}
            </div>
          </div>
          <div className='ContenedorTrailer'>
            <p>Este es un párrafo de ejemplo que cuenta una historia muy simple sobre la vida,<br></br> el tiempo y el movimiento de las cosas en la tierra. Cada mañana, <br></br>el sol sale por el este y da luz a los campos verdes. <br></br>Los animales despiertan con el sonido del viento y buscan su comida cerca del río azul. <br></br>Las personas caminan por los senderos de tierra para llegar a sus trabajos en el pueblo cercano. <br></br>El mundo sigue su marcha sin parar, un día tras otro, con calma y orden.</p>
          </div>

        </div>
        <div className='ContenedorDatos'>
          <p className='Plot'>{pelicula?.Plot}</p>
          <span className='SpanDato'>Director {pelicula?.Director}</span>
          <span className='SpanDato'>Guionista {pelicula?.Writer}</span>
          <span className='SpanDato'>Actores {pelicula?.Actors}</span>
        </div>
      </div>
    </section>
    </>
  )
}

export default App
