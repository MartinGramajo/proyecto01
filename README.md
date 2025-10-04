#  Proyecto base + ant design 

1. [https://ant.design/components/overview/?theme=dark uses ](https://ant.design/components/overview)

- npm install antd --save

2. Para el sistema de ruta usamos la libreria react-router-dom 
- npm i react-router-dom
- creamos la carpeta 'router' para manejar el sistema de rutas y creamos en dicha carpeta el archivo AppRouter.jsx que va a contener nuestras rutas. 
- creamos la carpeta 'pages' en 'src' y ahi nuestros archivos screen.jsx 

3. Agregamos la carpeta 'components' en donde haremos un sidebar de ant design. 

4. Al tener un error con la dependencia react-router-dom por incompatibilidad con las versiones de react 19 tuvimos que fixear de la siguiente manera: 
-  Remove-Item -Recurse -Force node_modules, package-lock.json 
- npm install react@18 react-dom@18
- npm install react-router-dom@6

5. Usando ant design crearemos un componente Layout y lo invocamos en nuestro AppRouter. 

6. Creamos el componente TableComponent