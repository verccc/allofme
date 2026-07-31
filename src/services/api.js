const API_BASE = '/api';

export async function createPage(pageData) {
  const response = await fetch(`${API_BASE}/pages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pageData)
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Erro ao criar página.');
  }
  return response.json();
}

export async function getPage(id) {
  const response = await fetch(`${API_BASE}/pages/${id}`);
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Página não encontrada.');
  }
  return response.json();
}

export async function getPageStatus(id) {
  const response = await fetch(`${API_BASE}/pages/${id}/status`);
  if (!response.ok) {
    throw new Error('Erro ao consultar status.');
  }
  return response.json();
}

export async function createPixCharge(id) {
  const response = await fetch(`${API_BASE}/checkout/create-pix`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id })
  });
  if (!response.ok) {
    throw new Error('Erro ao gerar código Pix.');
  }
  return response.json();
}

export async function simulatePayment(id) {
  const response = await fetch(`${API_BASE}/checkout/simulate-pay`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id })
  });
  if (!response.ok) {
    throw new Error('Erro ao simular pagamento.');
  }
  return response.json();
}
