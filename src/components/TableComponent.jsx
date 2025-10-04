import React from "react";
import { Space, Table, Tag } from "antd";



const TableComponent = ({ columns, dataSource }) => {
  return (
    <div>
      <Table columns={columns} dataSource={dataSource} />
    </div>
  );
};

export default TableComponent;
