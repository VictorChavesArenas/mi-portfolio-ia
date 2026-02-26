import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [consejo, setConsejo] = useState("Haz clic para obtener un consejo de IA");

  const consejosIA = [
    "🤖 Tip: Usa Zapier para conectar tu CRM con OpenAI y resumir leads.",
    "🚀 Tip: Automatiza tu agenda con Make.com y ahorra 5 horas semanales.",
    "💡 Tip: Implementa un chatbot con LangChain para atención al cliente 24/7.",
    "📈 Tip: Usa Python para limpiar tus datos antes de subirlos a tu portfolio."
  ];

  const generarConsejo = () => {
    const azar = Math.floor(Math.random() * consejosIA.length);
    setConsejo(consejosIA[azar]);
  };

  return (
    <div className="container">
      <h1>Víctor Chaves</h1>
      <h3>Junior Developer | AI Automation</h3>
      
      <div className="card-ia">
        <p>{consejo}</p>
        <button onClick={generarConsejo}>Generar Idea Pro</button>
      </div>
    </div>
  )
}

export default App

