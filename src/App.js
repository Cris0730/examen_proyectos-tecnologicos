import { useState } from "react";
import "./App.css";

function App() {
  const proyectos = [
    {
      nombre: "Sistema de Gestión Académica",
      area: "Software",
      descripcion: "Administración de matrículas y calificaciones",
      estado: "Finalizado",
      impacto: "Alto",
      imagen: "https://blog.continentaluniversity.us/sistema-de-gesti%C3%B3n-acad%C3%A9mica-clave-para-la-educaci%C3%B3n-moderna"
    },
    {
      nombre: "Chatbot Educativo",
      area: "IA",
      descripcion: "Asistente virtual para consultas académicas",
      estado: "En Desarrollo",
      impacto: "Alto",
      imagen: "https://images.unsplash.com/photo-1677442136019-21780ecad995"
    },
    {
      nombre: "Casa Inteligente",
      area: "IoT",
      descripcion: "Automatización del hogar con sensores",
      estado: "Propuesto",
      impacto: "Medio",
      imagen: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914"
    },
    {
      nombre: "Portal Web Institucional",
      area: "Web",
      descripcion: "Página informativa institucional",
      estado: "Finalizado",
      impacto: "Medio",
      imagen: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
    },
    {
      nombre: "Sistema de Seguridad",
      area: "Seguridad",
      descripcion: "Detección de accesos no autorizados",
      estado: "En Desarrollo",
      impacto: "Alto",
      imagen: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b"
    },
    {
      nombre: "Red LAN Universitaria",
      area: "Redes",
      descripcion: "Diseño de red interna",
      estado: "Propuesto",
      impacto: "Bajo",
      imagen: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0"
    }
  ];

  const [areaFiltro, setAreaFiltro] = useState("");
  const [orden, setOrden] = useState("");

  const proyectosFiltrados = proyectos
    .filter(p => (areaFiltro ? p.area === areaFiltro : true))
    .sort((a, b) => {
      if (!orden) return 0;
      return a[orden].localeCompare(b[orden]);
    });

  return (
    <div className="container">
      <h1>Sistema de Información de Proyectos Tecnológicos</h1>

      <p>
        Este sistema permite informar, organizar y permitir la consulta
        interactiva de los proyectos tecnológicos realizados por estudiantes
        o investigadores.
      </p>

      <h3 className="titulo-boton">¿Qué son los proyectos tecnológicos?</h3>
      <p>
        Son iniciativas que aplican tecnologías emergentes para resolver
        problemas reales en distintas áreas del conocimiento.
      </p>

      <h3 className="titulo-boton">Tecnologías utilizadas</h3>
      <ul>
        <li>React</li>
        <li>Firebase Hosting</li>
        <li>Inteligencia Artificial</li>
      </ul>

      <div className="catalogo">
        <h2>Catálogo de Proyectos</h2>

        <div className="filtros">
          <select onChange={(e) => setAreaFiltro(e.target.value)}>
            <option value="">Todas las áreas</option>
            <option value="Software">Software</option>
            <option value="IA">IA</option>
            <option value="IoT">IoT</option>
            <option value="Web">Web</option>
            <option value="Redes">Redes</option>
            <option value="Seguridad">Seguridad</option>
          </select>

          <select onChange={(e) => setOrden(e.target.value)}>
            <option value="">Sin ordenar</option>
            <option value="estado">Ordenar por estado</option>
            <option value="impacto">Ordenar por impacto</option>
          </select>
        </div>

        <div className="grid">
          {proyectosFiltrados.map((p, i) => (
            <div className="card" key={i}>
              <img src={p.imagen} alt={p.nombre} className="img-proyecto" />
              <h3>{p.nombre}</h3>
              <p>{p.descripcion}</p>
              <p><strong>Área:</strong> {p.area}</p>
              <p><strong>Estado:</strong> {p.estado}</p>
              <p><strong>Impacto:</strong> {p.impacto}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
