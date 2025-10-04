import {
  ShopOutlined,
  ShoppingCartOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Menu } from "antd";
import Sider from "antd/es/layout/Sider";
import { Link } from "react-router-dom";

const items = [
  {
    key: "productos",
    label: <Link to="/"> Productos</Link>,
    icon: <ShopOutlined />,
  },
  {
    key: "ventas",
    label: <Link to="/ventas"> Ventas</Link>,
    icon: <ShoppingCartOutlined />,
  },
  {
    key: "usuarios",
    label: <Link to="/usuarios"> Usuarios</Link>,
    icon: <UserOutlined />,
  },
];

const SidebarComponent= () => {
  const onClick = (e) => {
    console.log("click ", e);
  };
  return (
    <Sider width={200} className="site-layout-background">
      <Menu
        onClick={onClick}
        style={{ height: "100%", borderRight: 0 }}
        defaultSelectedKeys={["1"]}
        mode="inline"
        items={items}
        theme="dark"
      />
    </Sider>
  );
};

export default SidebarComponent;
