import React from 'react';
import { Layout, Menu } from 'antd';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import ItemDAO from "./objetos/itens/ItemDAO.mjs";
import PratosPage from './pages/PratosPage';
import ClientesPage from './pages/ClientesPage';
import PedidosPage from './pages/PedidosPage';
import RelatorioPedidosPorCliente from './pages/RelatorioPedidosPorCliente';

const { Header, Content, Footer } = Layout;

export default function App() {
  return (
    <Router>
      <Layout style={{ minHeight: '100vh' }}>
        <Header>
          <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['1']}>
            <Menu.Item key="1"><Link to="/clientes">Clientes</Link></Menu.Item>
            <Menu.Item key="2"><Link to="/">Pratos</Link></Menu.Item>
            <Menu.Item key="3"><Link to="/pedidos">Pedidos</Link></Menu.Item>
            <Menu.Item key="4"><Link to="/relatorio">Relatório</Link></Menu.Item>
          </Menu>
        </Header>
        <Content style={{ padding: '24px' }}>
          <Routes>
            {/* Ajustei a ordem das rotas também */}
            <Route path="/clientes" element={<ClientesPage />} />
            <Route path="/" element={<PratosPage />} />
            <Route path="/pedidos" element={<PedidosPage />} />
            <Route path="/relatorio" element={<RelatorioPedidosPorCliente />} />
          </Routes>
        </Content>

        <Footer style={{ textAlign: 'center' }}>
          Sistema Restaurante ©2025
        </Footer>
      </Layout>
    </Router>
  );
}
