import { render, screen } from '@testing-library/react';
import axios from 'axios';
import App from './App';

jest.mock('axios');

window.alert = jest.fn();

axios.get.mockResolvedValue({ data: [] });
axios.post.mockResolvedValue({ data: {} });
axios.delete.mockResolvedValue({ data: {} });

test('renderiza o título do sistema', async () => {
  render(<App />);
  expect(await screen.findByText(/Sistema de Casos de Dengue/i)).toBeInTheDocument();
});
