import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import jwt from 'jsonwebtoken';
import authMiddleware from '../middleware/auth.middleware.js';
import User from '../models/user.js';

vi.mock('jsonwebtoken');
vi.mock('../models/user.js');

describe('authMiddleware - Validación de Autenticación', () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      headers: {},
    };
    res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn().mockReturnThis(),
    };
    next = vi.fn();

    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  // UT-47: Sin token en header (authorization ausente)
  it('UT-47: Debe rechazar solicitud sin token en header', async () => {
    req.headers.authorization = undefined;

    await authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Unauthorized',
    });
    expect(next).not.toHaveBeenCalled();
  });

  // UT-48: Header authorization sin formato "Bearer <token>"
  it('UT-48: Debe rechazar authorization sin formato Bearer (401)', async () => {
    req.headers.authorization = 'InvalidFormat';

    await authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Unauthorized',
    });
    expect(next).not.toHaveBeenCalled();
  });

  // UT-49: Token inválido (jwt.verify lanza error)
  it('UT-49: Debe rechazar token inválido', async () => {
    req.headers.authorization = 'Bearer invalidtoken123';

    const error = new Error('invalid signature');
    error.name = 'JsonWebTokenError';
    jwt.verify.mockImplementation(() => {
      throw error;
    });

    await authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Unauthorized',
    });
    expect(next).not.toHaveBeenCalled();
  });

  // UT-50: Token expirado (jwt.verify lanza TokenExpiredError)
  it('UT-50: Debe rechazar token expirado', async () => {
    req.headers.authorization = 'Bearer expiredtoken123';

    const expiredError = new Error('jwt expired');
    expiredError.name = 'TokenExpiredError';
    jwt.verify.mockImplementation(() => {
      throw expiredError;
    });

    await authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Unauthorized',
    });
    expect(next).not.toHaveBeenCalled();
  });

  // UT-51: Token válido pero usuario no existe
  it('UT-51: Debe rechazar token válido si usuario no existe', async () => {
    req.headers.authorization = 'Bearer validtoken123';

    jwt.verify.mockReturnValue({
      userId: '507f1f77bcf86cd799439011',
    });

    User.findById.mockResolvedValue(null);

    await authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Unauthorized',
    });
    expect(next).not.toHaveBeenCalled();
  });

  // UT-52: Token válido y usuario existe
  it('UT-52: Debe aceptar token válido con usuario existente', async () => {
    req.headers.authorization = 'Bearer validtoken123';

    const mockUser = {
      _id: '507f1f77bcf86cd799439011',
      email: 'user@example.com',
      name: 'Juan Pérez',
    };

    jwt.verify.mockReturnValue({
      userId: '507f1f77bcf86cd799439011',
    });

    User.findById.mockResolvedValue(mockUser);

    await authMiddleware(req, res, next);

    expect(req.user).toEqual(mockUser);
    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });

  // UT-53: Token vacío tras "Bearer "
  it('UT-53: Debe rechazar cuando token está vacío tras Bearer', async () => {
    req.headers.authorization = 'Bearer ';

    await authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Unauthorized',
    });
    expect(next).not.toHaveBeenCalled();
  });

  // UT-54: JWT_SECRET indefinido durante verificación (error genérico)
  it('UT-54: Debe manejar error cuando JWT_SECRET es inválido', async () => {
    req.headers.authorization = 'Bearer sometoken';

    jwt.verify.mockImplementation(() => {
      const error = new Error('secret not found');
      // No asignar name de JsonWebTokenError, es un error genérico
      throw error;
    });

    await authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Internal server error',
    });
    expect(next).not.toHaveBeenCalled();
  });

  // UT-55: Usuario encontrado correctamente
  it('UT-55: Debe asignar usuario a req.user cuando todo es válido', async () => {
    req.headers.authorization = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9';

    const mockUser = {
      _id: '507f1f77bcf86cd799439012',
      email: 'admin@example.com',
      name: 'Admin User',
      isEmailVerified: true,
    };

    jwt.verify.mockReturnValue({
      userId: '507f1f77bcf86cd799439012',
    });

    User.findById.mockResolvedValue(mockUser);

    await authMiddleware(req, res, next);

    expect(req.user).toBe(mockUser);
    expect(next).toHaveBeenCalledTimes(1);
  });

  // UT-56: Header authorization sin espacio
  it('UT-56: Debe rechazar authorization sin espacio separador (401)', async () => {
    req.headers.authorization = 'Bearertoken123';

    await authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Unauthorized',
    });
  });

  // UT-57: Múltiples espacios en authorization (token vacío)
  it('UT-57: Debe rechazar cuando hay espacios múltiples (token vacío)', async () => {
    req.headers.authorization = 'Bearer  ';

    await authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Unauthorized',
    });
    expect(next).not.toHaveBeenCalled();
  });
});
