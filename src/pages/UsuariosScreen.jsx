import React from 'react'
import TableComponent from '../components/TableComponent';

const UsuariosScreen = () => {

const columns = [
  {
    title: "Nombre Usuario",
    dataIndex: "name",
    key: "name",
    render: (text) => <a>{text}</a>,
  },
  {
    title: "Edad del usuario",
    dataIndex: "edad", // busca la coincidencia matchea con los datos en data
    key: "age",
  },
  {
    title: "País del usuario",
    dataIndex: "pais",
    key: "address",
  },
];

const data = [
  {
    key: "1",
    name: "Juan Perez" ,
    edad: 32,
    pais: "México",
  },
  {
    key: "2",
    name: "Maria Lopez",
    edad: 28,
    pais: "Argentina",
  },
  {
    key: "3",
    name: "Luis Martinez",
    edad: 45,
    pais: "Colombia",
  },
]

  return (
    <div>
         <h5>Usuarios</h5>
        <TableComponent columns={columns} dataSource={data}/>
    </div>
  )
}

export default UsuariosScreen
