import { Routes, Route } from "react-router-dom"
import Login from "../Componentes/Pages/Login.jsx"
import Register from "../Componentes/Pages/Register.jsx"

export default function Rotas() {
  return (
    <Routes>
      <Route index element={<Login />} />
      <Route path="registro" element={<Register />} />
    </Routes>
  )
}
