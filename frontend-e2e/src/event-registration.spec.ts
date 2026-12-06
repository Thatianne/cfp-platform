import { test, expect } from '@playwright/test';

test('registers an event venue from the main navigation', async ({ page }) => {
  await page.goto('/');
  const navigation = page.getByRole('navigation', { name: 'Navegação principal' });
  await expect(navigation.getByRole('link')).toHaveText([
    'Cadastro de Evento',
    'Cadastro de Palestra',
    'Dashboard',
  ]);
  await navigation.getByRole('link', { name: 'Cadastro de Evento' }).click();
  await expect(page).toHaveURL(/\/event\/new$/);

  const submit = page.getByRole('button', { name: 'Cadastrar local' });
  await expect(submit).toBeDisabled();

  await page.getByLabel('Nome', { exact: true }).fill('Auditório Central');
  await page.getByLabel('Endereço').fill('Rua das Flores, 100');
  await page.getByLabel('Capacidade').fill('1.5');
  await page.getByLabel('Data').fill('2027-05-10');
  await expect(submit).toBeDisabled();
  await page.getByLabel('Capacidade').fill('120');

  const created = page.waitForResponse(response =>
    response.url().endsWith('/api/events') && response.request().method() === 'POST',
  );
  await submit.click();
  const response = await created;
  expect(response.status()).toBe(201);
  expect(await response.json()).toEqual({
    name: 'Auditório Central',
    address: 'Rua das Flores, 100',
    capacity: 120,
    date: '2027-05-10',
  });
  await expect(page.getByRole('status')).toHaveText('Local do evento cadastrado com sucesso.');
  await expect(submit).toBeDisabled();
});
