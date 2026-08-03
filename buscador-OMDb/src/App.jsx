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
  const [trailerID, setTrailerID] = useState(null)
  const [busqueda, setBusqueda] = useState('Obsession')
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)
  const [plotTraducido, setPlotTraducido] = useState(null)

  const apiKey = import.meta.env.VITE_OMDB_API_KEY
  const youtubeKey = import.meta.env.VITE_YOUTUBE_API_KEY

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
        setTrailerID(null)
        setPlotTraducido(null)
      }else {
        setPelicula(data)
        buscarTrailer(data.Title)
        traducirPlot(data.Plot)
      }
    }
    catch {
      console.log("Error en la busqueda")
    }
    setCargando(false)
  }

  const buscarTrailer = async (titulo) => {
    try {
      const res = await fetch(`
        https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(titulo + " trailer")}&key=${youtubeKey}&type=video`
      )
      const data = await res.json()
      const trailer = data.items.find(item =>
        item.snippet.title.toLowerCase().includes("trailer")
      )
      if(trailer){
        setTrailerID(trailer.id.videoId)
      }
    }
    catch {
      console.log("Error al encontrar el trailer")
    }
  }

  const traducirPlot = async (plot) => {
    try {
      const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(plot)}&langpair=en|es`)
      const data = await res.json()
      setPlotTraducido(data.responseData.translatedText)
    }
    catch {
      console.log("Error al traducir la sinopsis")
    }
  }


  useEffect(() => {
    buscar()
  }, [])

  const generos = pelicula?.Genre?.split(",") || []

  return (
    <>
    <section className='ContenedorMain'>
      <nav className='NavBar'>
        <div className='WrapperBuscador'>
          <input
            className='Buscador'
            placeholder='Titulo...'
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <button className='BtnBuscar' onClick={buscar}>Buscar</button>
        </div>
      </nav>

      <div className='ContenedorPelicula'>
        <div className='ContenedorSuperior'>
          <div className='TituloPoster'>
            <span className='SpanTitulo'>{pelicula?.Title}</span>
            <span>{pelicula?.Year + " - " + pelicula?.Runtime}</span>
          </div>

          <img className='Poster' src={pelicula?.Poster}></img>

          {trailerID ? (
            <div className="ContenedorTrailer">
              <iframe
                className='IframeTrailer'
                src={`https://www.youtube.com/embed/${trailerID}`}
                title="Trailer"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          ) : (
            <p className="NoTrailer">Trailer no disponible</p>
          )}
        </div>
        <div className='ContenedorGeneros'>
          {generos.map((genero, index) =>(
            <span key={index} className='GeneroTag'>
              {genero.trim()}
            </span>
          ))}
        </div>
        <div className='ContenedorDatos'>
          <p className='Plot'>{plotTraducido}</p>
          <span className='SpanDato'>Director <span className='Dato'>{pelicula?.Director}</span></span>
          <span className='SpanDato'>Guionista <span className='Dato'>{pelicula?.Writer}</span></span>
          <span className='SpanDato'>Actores <span className='Dato'>{pelicula?.Actors}</span></span>
        </div>
      </div>
    </section>
    </>
  )
}

export default App
