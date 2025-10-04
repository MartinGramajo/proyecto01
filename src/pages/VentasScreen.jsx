import React from 'react'
import TableComponent from '../components/TableComponent';

const VentasScreen = () => {
const columns = [
  {
    title: "Nombre Comprador",
    dataIndex: "nombreComprador",
    key: "name",
    render: (text) => <a>{text}</a>,
  },
  {
    title: "nombre vendedor",
    dataIndex: "nombreVendedor", 
    key: "nombreVendedor",
  },
  {
    title: "Producto vendido",
    dataIndex: "productoVendido",
    key: "productoVendido",
  },
    {
    title: "fecha venta",
    dataIndex: "fechaVenta",
    key: "fecha",
  },
];

const data = [
  {
    key: "1",
    nombreComprador: "Juan Perez" ,
    nombreVendedor: "Ana Gomez",
    productoVendido: "Coca cola 1.5L",
    fechaVenta: "2023-10-01",
  },
  {
    key: "2",
    nombreComprador: "Maria Lopez",
    nombreVendedor: "Carlos Ruiz",
    productoVendido: "Pepsi 1.5L",
    fechaVenta: "2023-10-02",
  },
  {
    key: "3",
    nombreComprador: "Luis Martinez", 
    nombreVendedor: "Sofia Fernandez",
    productoVendido: "Fanta 1.5L",
    fechaVenta: "2023-10-03",
  },
]

  return (
    <div>
      <h5>Ventas</h5>
      <TableComponent columns={columns} dataSource={data}/>
    </div>
  )
}

export default VentasScreen
