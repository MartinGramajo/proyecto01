import TableComponent from "../components/TableComponent";

const columns = [
  {
    title: "Nombre producto",
    dataIndex: "name",
    key: "name",
    render: (text) => <a>{text}</a>,
  },
  {
    title: "Precio del producto",
    dataIndex: "precio", // busca la coincidencia matchea con los datos en data
    key: "precio",
  },
  {
    title: "Descripción del producto",
    dataIndex: "descripcion",
    key: "descripcion",
  },
];

const data = [
  {
    key: "1",
    name: "Coca cola 1.5L" ,
    precio: 1600,
    descripcion: "La bebida más famosa del mundo",
  },
  {
    key: "2",
    name: "Pepsi 1.5L",
    precio: 1500,
    descripcion: "La competencia directa de la coca cola",
  },
  {
    key: "3",
    name: "Fanta 1.5L", 
    precio: 1400,
    descripcion: "La bebida de naranja más famosa del mundo",
  },
];

const ProductoScreen = () => {
  return (
    <div>
      <h5> productos</h5>
      <hr />
      <TableComponent columns={columns} dataSource={data} />
    </div>
  );
};

export default ProductoScreen;
