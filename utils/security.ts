// Utilitários de segurança para sanitização e validação

/**
 * Sanitiza strings para prevenir XSS e injeção de código
 */
export const sanitizeString = (input: string): string => {
  if (typeof input !== 'string') return '';
  
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove caracteres HTML básicos
    .replace(/javascript:/gi, '') // Remove javascript:
    .replace(/on\w+\s*=/gi, '') // Remove event handlers
    .substring(0, 100); // Limita tamanho
};

/**
 * Valida formato de telefone brasileiro
 */
export const validatePhone = (phone: string): boolean => {
  const cleanPhone = phone.replace(/\D/g, '');
  return cleanPhone.length >= 10 && cleanPhone.length <= 11;
};

/**
 * Valida formato de email
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Valida nome (apenas letras, espaços e acentos)
 */
export const validateName = (name: string): boolean => {
  if (name.length < 2 || name.length > 50) return false;
  const nameRegex = /^[a-zA-ZÀ-ÿ\u00f1\u00d1\s]+$/;
  return nameRegex.test(name);
};

/**
 * Simples criptografia para localStorage (não é segurança real, apenas ofuscação)
 */
export const encryptData = (data: string): string => {
  // Implementação básica - em produção usar biblioteca apropriada
  return btoa(encodeURIComponent(data));
};

export const decryptData = (encryptedData: string): string => {
  try {
    return decodeURIComponent(atob(encryptedData));
  } catch {
    return '';
  }
};

/**
 * Rate limiting simples para formulários
 */
class RateLimiter {
  private attempts: Map<string, { count: number; lastAttempt: number }> = new Map();
  private maxAttempts = 5;
  private windowMs = 60000; // 1 minuto

  canAttempt(identifier: string): boolean {
    const now = Date.now();
    const userAttempts = this.attempts.get(identifier);

    if (!userAttempts) {
      this.attempts.set(identifier, { count: 1, lastAttempt: now });
      return true;
    }

    // Reset se passou da janela de tempo
    if (now - userAttempts.lastAttempt > this.windowMs) {
      this.attempts.set(identifier, { count: 1, lastAttempt: now });
      return true;
    }

    // Incrementa tentativas
    userAttempts.count++;
    userAttempts.lastAttempt = now;

    return userAttempts.count <= this.maxAttempts;
  }

  getRemainingTime(identifier: string): number {
    const userAttempts = this.attempts.get(identifier);
    if (!userAttempts || userAttempts.count <= this.maxAttempts) return 0;
    
    return Math.max(0, this.windowMs - (Date.now() - userAttempts.lastAttempt));
  }
}

export const rateLimiter = new RateLimiter();