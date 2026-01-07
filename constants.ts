
import { RaffleConfig, Prize } from './types';

export const INITIAL_CONFIG: RaffleConfig = {
  title: "Rifa Solidária - Ajude o Samuel",
  description: "Participe desta rifa solidária e ajude o Samuel no seu tratamento. Sua contribuição faz a diferença! Chave PIX: 9399129-6303 (RAILANE DE SOUSA SANTIS)",
  price: 10.00,
  totalNumbers: 200,
  drawDate: "Quando todos os números forem vendidos",
  pixKey: "9399129-6303",
  pixName: "RAILANE DE SOUSA SANTIS"
};

export const INITIAL_PRIZES: Prize[] = [
  { position: 1, description: "Um par de brinco de ouro" },
  { position: 2, description: "Perfume importado pela aromas de grif" },
  { position: 3, description: "3 meses de consultoria presencial com a Personal Paula Macário na academia Rota 415" },
  { position: 4, description: "Um ano de academia pela Bomber Fitness" },
  { position: 5, description: "Surpresa especial" }
];

export const ADMIN_PASSWORD = "123456"; // Senha do administrador
