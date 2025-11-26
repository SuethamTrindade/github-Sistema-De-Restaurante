import { Form, Input, InputNumber, Select, Button, message } from 'antd';
import { useState } from 'react';

// Lista padrão de ingredientes sugeridos
const INGREDIENTES_PADRAO = [
  "Arroz", "Feijão", "Batata", "Carne bovina", "Frango", "Peixe", "Porco",
  "Ovos", "Queijo", "Presunto", "Tomate", "Cebola", "Alho", "Pimentão",
  "Cenoura", "Ervilha", "Milho", "Alface", "Rúcula", "Espinafre",
  "Molho de tomate", "Molho branco", "Azeite", "Manteiga", "Farinha",
  "Macarrão", "Massa de pizza", "Chocolate", "Açúcar", "Sal", "Pimenta",
  "Orégano", "Manjericão", "Salsa", "Coentro"
];

export default function PratoForm({ dao, initialValues, onSaved }) {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const payload = {
        nome: values.nome.trim(),
        preco: Number(values.preco),
        categoria: values.categoria,
        ingredientes: values.ingredientes || [],
      };
      const res = initialValues?.id
        ? await dao.update(initialValues.id, payload)
        : await dao.create(payload);
      message.success('Prato salvo com sucesso');
      onSaved?.(res);
      form.resetFields();
    } catch {
      message.error('Erro ao salvar prato');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form form={form} layout="vertical" initialValues={initialValues} onFinish={onFinish}>
      <Form.Item name="nome" label="Nome" rules={[{ required: true }]}>
        <Input />
      </Form.Item>
      <Form.Item name="preco" label="Preço" rules={[{ required: true }]}>
        <InputNumber prefix="R$" style={{ width: '100%' }} />
      </Form.Item>
      <Form.Item name="categoria" label="Categoria" rules={[{ required: true }]}>
        <Select options={[
          { value: 'Entrada', label: 'Entrada' },
          { value: 'Principal', label: 'Principal' },
          { value: 'Sobremesa', label: 'Sobremesa' },
        ]} />
      </Form.Item>
      {/* Ingredientes com opções padrão */}
      <Form.Item name="ingredientes" label="Ingredientes">
        <Select
          mode="tags"
          tokenSeparators={[',']}
          placeholder="Digite ou selecione os ingredientes"
          options={INGREDIENTES_PADRAO.map(i => ({ value: i, label: i }))}
        />
      </Form.Item>
      <Button type="primary" htmlType="submit" loading={loading}>
        {initialValues?.id ? 'Atualizar' : 'Cadastrar'}
      </Button>
    </Form>
  );
}