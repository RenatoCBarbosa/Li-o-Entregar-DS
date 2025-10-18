import {useEffect, useState} from 'react'
import './App.css'
import { Produto } from './assets/componentes/Produto'

function App() {
  const [numero, setNumero] = useState(0)
  const [numeroEmReais, setNumeroEmReais] = useState("");

    const converterNumerosEmReais = (valorNumero) => {
        setNumeroEmReais("R$ " + valorNumero)
    }

    useEffect(() => {
        converterNumerosEmReais(numero)
    }, [numero]);

  return (
    <div>

      <Produto nome = "Mesa" preco = "100"/>
      <Produto nome = "Chuteira" preco = "800"/>
      <Produto nome = "Bola" preco = "80"/>
      <Produto nome = "Luva" preco = "50"/>
      <Produto nome = "Camisa" preco = "157"/>
      <Produto nome = "Meião" preco = "20"/>

        <input
            type="number"
            name="valor"
            value={numero}
            onChange={(evento) => setNumero(evento.target.value)}
        />

        <div>
            Valor recebido: {numero}
        </div>
        <div>
            Valor em reais: {numeroEmReais}
        </div>
    </div>
  )
}

export default App
