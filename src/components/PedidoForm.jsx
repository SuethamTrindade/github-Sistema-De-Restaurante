import { Form, Select, InputNumber, Button, Card, Space, message } from 'antd';
import { useState, useEffect } from 'react';

export default function PedidoForm({ pedidoDAO, clienteDAO, pratoDAO, onSaved }) {
  const [clientes, setClientes] = useState([]);
  const [pratos, setPratos] = useState([]);
  const [itens, setItens] = useState([]);

  useEffect(() => {
    (async () => {
      setClientes(await clienteDAO.list());
      setPratos(await pratoDAO.list());
    })();
  }, []);

  const addItem = () =>
    setItens([...itens, { pratoId: null, quantidade: 1, precoUnitario: 0 }]);

  const updateItem = (idx, patch) => {
    const next = [...itens];
    next[idx] = { ...next[idx], ...patch };
    if (patch.pratoId) {
      const p = pratos.find((x) => x.id === patch.pratoId);
      next[idx].precoUnitario = p?.preco || 0;
    }
    setItens(next);
  };

  const removeItem = (idx) => setItens(itens.filter((_, i) => i !== idx));

  const total = itens.reduce(
    (acc, i) => acc + i.quantidade * i.precoUnitario,
    0
  );

  const save = async (values) => {
    const payload = {
      clienteId: values.clienteId,
      itens: itens.filter((i) => i.pratoId),
      data: new Date().toISOString(),
      valorTotal: total,
    };
    if (payload.itens.length === 0)
      return message.error('Adicione ao menos 1 item');
    await pedidoDAO.create(payload);
    message.success('Pedido registrado');
    onSaved?.();
  };

  return (
    <Form layout="vertical" onFinish={save}>
      <Form.Item
        name="clienteId"
        label="Cliente"
        rules={[{ required: true }]}
      >
        <Select
          options={clientes.map((c) => ({ value: c.id, label: c.nome }))}
        />
      </Form.Item>

      <Space direction="vertical" style={{ width: '100%' }}>
        {itens.map((item, idx) => {
          const pratoSelecionado = pratos.find((p) => p.id === item.pratoId);
          return (
            <Card
              key={idx}
              size="small"
              title={`Item ${idx + 1}`}
              extra={
                <Button danger onClick={() => removeItem(idx)}>
                  Remover
                </Button>
              }
            >
              <Select
                value={item.pratoId}
                onChange={(val) => updateItem(idx, { pratoId: val })}
                options={pratos.map((p) => ({
                  value: p.id,
                  label: `${p.nome} (R$ ${p.preco})`,
                }))}
              />
              <InputNumber
                min={1}
                value={item.quantidade}
                onChange={(q) => updateItem(idx, { quantidade: q })}
              />
              <div>Preço unitário: R$ {item.precoUnitario.toFixed(2)}</div>

              {/* Ingredientes do prato selecionado */}
              {pratoSelecionado && (
                <div style={{ marginTop: 8, fontStyle: 'italic' }}>
                  Ingredientes: {pratoSelecionado.ingredientes.join(', ')}
                </div>
              )}
            </Card>
          );
        })}
        <Button onClick={addItem}>Adicionar item</Button>
        <h4>Total: R$ {total.toFixed(2)}</h4>
      </Space>

      <Button type="primary" htmlType="submit">
        Salvar pedido
      </Button>
    </Form>
  );
}