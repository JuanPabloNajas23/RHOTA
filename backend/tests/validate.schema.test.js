import { describe, it, expect } from 'vitest';
import {
  registerSchema,
  workspaceSchema,
  projectSchema,
  activitySchema,
  inviteMemberSchema,
  tokenSchema,
  updateStartSprintSchema,
} from '../libs/validate.schema.js';

describe('registerSchema - Validación de Esquemas de Registro', () => {
  // UT-01: Registro válido con todos los datos requeridos
  it('UT-01: Debe aceptar registro válido con todos los campos requeridos', () => {
    const validData = {
      name: 'Juan Pérez',
      email: 'juan@example.com',
      password: 'SecurePass123',
      university: 'Universidad Nacional',
      career: 'Ingeniería de Sistemas',
      currentSemester: 5,
    };
    const result = registerSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // UT-02: Nombre con 2 caracteres (límite inferior incorrecto)
  it('UT-02: Debe rechazar nombre con 2 caracteres (valor límite bajo)', () => {
    const invalidData = {
      name: 'Jo',
      email: 'juan@example.com',
      password: 'SecurePass123',
      university: 'Universidad Nacional',
      career: 'Ingeniería de Sistemas',
      currentSemester: 5,
    };
    const result = registerSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-03: Nombre con 3 caracteres (límite inferior válido)
  it('UT-03: Debe aceptar nombre con 3 caracteres (valor límite válido)', () => {
    const validData = {
      name: 'Jua',
      email: 'juan@example.com',
      password: 'SecurePass123',
      university: 'Universidad Nacional',
      career: 'Ingeniería de Sistemas',
      currentSemester: 5,
    };
    const result = registerSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // UT-04: Email inválido
  it('UT-04: Debe rechazar email inválido (sin @)', () => {
    const invalidData = {
      name: 'Juan Pérez',
      email: 'juanexample.com',
      password: 'SecurePass123',
      university: 'Universidad Nacional',
      career: 'Ingeniería de Sistemas',
      currentSemester: 5,
    };
    const result = registerSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-05: Email vacío
  it('UT-05: Debe rechazar email vacío', () => {
    const invalidData = {
      name: 'Juan Pérez',
      email: '',
      password: 'SecurePass123',
      university: 'Universidad Nacional',
      career: 'Ingeniería de Sistemas',
      currentSemester: 5,
    };
    const result = registerSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-06: Contraseña con 7 caracteres (límite inferior incorrecto)
  it('UT-06: Debe rechazar contraseña con 7 caracteres (valor límite bajo)', () => {
    const invalidData = {
      name: 'Juan Pérez',
      email: 'juan@example.com',
      password: 'Pass123',
      university: 'Universidad Nacional',
      career: 'Ingeniería de Sistemas',
      currentSemester: 5,
    };
    const result = registerSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-07: Contraseña con 8 caracteres (límite inferior válido)
  it('UT-07: Debe aceptar contraseña con 8 caracteres (valor límite válido)', () => {
    const validData = {
      name: 'Juan Pérez',
      email: 'juan@example.com',
      password: 'Pass1234',
      university: 'Universidad Nacional',
      career: 'Ingeniería de Sistemas',
      currentSemester: 5,
    };
    const result = registerSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // UT-08: Universidad vacía
  it('UT-08: Debe rechazar universidad vacía', () => {
    const invalidData = {
      name: 'Juan Pérez',
      email: 'juan@example.com',
      password: 'SecurePass123',
      university: '',
      career: 'Ingeniería de Sistemas',
      currentSemester: 5,
    };
    const result = registerSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-09: Universidad con 51 caracteres (excede límite)
  it('UT-09: Debe rechazar universidad con 51 caracteres (excede máximo)', () => {
    const invalidData = {
      name: 'Juan Pérez',
      email: 'juan@example.com',
      password: 'SecurePass123',
      university: 'A'.repeat(51),
      career: 'Ingeniería de Sistemas',
      currentSemester: 5,
    };
    const result = registerSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-10: Semestre 0 (límite inferior incorrecto)
  it('UT-10: Debe rechazar semestre 0 (valor límite bajo)', () => {
    const invalidData = {
      name: 'Juan Pérez',
      email: 'juan@example.com',
      password: 'SecurePass123',
      university: 'Universidad Nacional',
      career: 'Ingeniería de Sistemas',
      currentSemester: 0,
    };
    const result = registerSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-11: Semestre 1 (límite inferior válido)
  it('UT-11: Debe aceptar semestre 1 (valor límite válido)', () => {
    const validData = {
      name: 'Juan Pérez',
      email: 'juan@example.com',
      password: 'SecurePass123',
      university: 'Universidad Nacional',
      career: 'Ingeniería de Sistemas',
      currentSemester: 1,
    };
    const result = registerSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // UT-12: Semestre 12 (límite superior válido)
  it('UT-12: Debe aceptar semestre 12 (valor límite válido)', () => {
    const validData = {
      name: 'Juan Pérez',
      email: 'juan@example.com',
      password: 'SecurePass123',
      university: 'Universidad Nacional',
      career: 'Ingeniería de Sistemas',
      currentSemester: 12,
    };
    const result = registerSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // UT-13: Semestre 13 (excede límite superior)
  it('UT-13: Debe rechazar semestre 13 (excede máximo)', () => {
    const invalidData = {
      name: 'Juan Pérez',
      email: 'juan@example.com',
      password: 'SecurePass123',
      university: 'Universidad Nacional',
      career: 'Ingeniería de Sistemas',
      currentSemester: 13,
    };
    const result = registerSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-14: Campos obligatorios ausentes
  it('UT-14: Debe rechazar cuando faltan campos obligatorios', () => {
    const invalidData = {
      name: 'Juan Pérez',
      email: 'juan@example.com',
    };
    const result = registerSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-15: Career vacío
  it('UT-15: Debe rechazar carrera vacía', () => {
    const invalidData = {
      name: 'Juan Pérez',
      email: 'juan@example.com',
      password: 'SecurePass123',
      university: 'Universidad Nacional',
      career: '',
      currentSemester: 5,
    };
    const result = registerSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});

describe('workspaceSchema - Validación de Esquema de Workspace', () => {
  // UT-16: Workspace válido
  it('UT-16: Debe aceptar workspace válido', () => {
    const validData = {
      name: 'Mi Workspace',
      description: 'Descripción del workspace',
      color: '#FF5733',
    };
    const result = workspaceSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // UT-17: Workspace sin nombre (nombre vacío)
  it('UT-17: Debe rechazar workspace con nombre vacío', () => {
    const invalidData = {
      name: '',
      description: 'Descripción del workspace',
      color: '#FF5733',
    };
    const result = workspaceSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-18: Workspace con nombre válido (1 carácter)
  it('UT-18: Debe aceptar workspace con nombre de 1 carácter', () => {
    const validData = {
      name: 'A',
      color: '#FF5733',
    };
    const result = workspaceSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // UT-19: Color vacío
  it('UT-19: Debe rechazar workspace sin color', () => {
    const invalidData = {
      name: 'Mi Workspace',
      color: '',
    };
    const result = workspaceSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-20: Description es opcional
  it('UT-20: Debe aceptar workspace sin description (opcional)', () => {
    const validData = {
      name: 'Mi Workspace',
      color: '#FF5733',
    };
    const result = workspaceSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });
});

describe('projectSchema - Validación de Esquema de Proyecto', () => {
  // UT-21: Proyecto válido
  it('UT-21: Debe aceptar proyecto válido con todos los campos', () => {
    const validData = {
      title: 'Nuevo Proyecto',
      description: 'Descripción del proyecto',
      status: 'Planning',
      startDate: '2024-01-01',
      dueDate: '2024-12-31',
      tags: 'backend,api',
      members: [
        { user: '507f1f77bcf86cd799439011', role: 'manager' },
        { user: '507f1f77bcf86cd799439012', role: 'contributor' },
      ],
    };
    const result = projectSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // UT-22: Título con 2 caracteres (límite inferior incorrecto)
  it('UT-22: Debe rechazar título con 2 caracteres', () => {
    const invalidData = {
      title: 'AB',
      status: 'Planning',
      startDate: '2024-01-01',
    };
    const result = projectSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-23: Título con 3 caracteres (límite inferior válido)
  it('UT-23: Debe aceptar título con 3 caracteres', () => {
    const validData = {
      title: 'ABC',
      status: 'Planning',
      startDate: '2024-01-01',
    };
    const result = projectSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // UT-24: Status inválido (fuera del enum)
  it('UT-24: Debe rechazar status no válido', () => {
    const invalidData = {
      title: 'Nuevo Proyecto',
      status: 'InvalidStatus',
      startDate: '2024-01-01',
    };
    const result = projectSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-25: Status válidos del enum
  it('UT-25: Debe aceptar todos los status válidos', () => {
    const statuses = ['Planning', 'In Progress', 'On Hold', 'Completed', 'Cancelled'];
    statuses.forEach((status) => {
      const validData = {
        title: 'Nuevo Proyecto',
        status,
        startDate: '2024-01-01',
      };
      const result = projectSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });
  });

  // UT-26: Members con role inválido
  it('UT-26: Debe rechazar member con role no válido', () => {
    const invalidData = {
      title: 'Nuevo Proyecto',
      status: 'Planning',
      startDate: '2024-01-01',
      members: [{ user: '507f1f77bcf86cd799439011', role: 'superuser' }],
    };
    const result = projectSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-27: Proyecto mínimo requerido
  it('UT-27: Debe aceptar proyecto con mínimos datos requeridos', () => {
    const validData = {
      title: 'Proyecto Mínimo',
      status: 'Planning',
      startDate: '2024-01-01',
    };
    const result = projectSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });
});

describe('activitySchema - Validación de Esquema de Actividad', () => {
  // UT-28: Actividad válida con todos los campos
  it('UT-28: Debe aceptar actividad válida con todos los campos', () => {
    const validData = {
      typeOf: 'Story',
      title: 'Implementar login',
      description: 'Sistema de autenticación',
      status: 'In Progress',
      priority: 'High',
      dueDate: '2024-12-31',
      assignees: ['507f1f77bcf86cd799439011', '507f1f77bcf86cd799439012'],
    };
    const result = activitySchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // UT-29: Título vacío
  it('UT-29: Debe rechazar actividad sin título', () => {
    const invalidData = {
      typeOf: 'Story',
      title: '',
      status: 'In Progress',
      priority: 'High',
      dueDate: '2024-12-31',
      assignees: ['507f1f77bcf86cd799439011'],
    };
    const result = activitySchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-30: TypeOf inválido
  it('UT-30: Debe rechazar typeOf no válido', () => {
    const invalidData = {
      typeOf: 'InvalidType',
      title: 'Implementar login',
      status: 'In Progress',
      priority: 'High',
      dueDate: '2024-12-31',
      assignees: ['507f1f77bcf86cd799439011'],
    };
    const result = activitySchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-31: TypeOf válidos
  it('UT-31: Debe aceptar todos los typeOf válidos', () => {
    const types = ['Epic', 'Story', 'Task', 'Subtask'];
    types.forEach((type) => {
      const validData = {
        typeOf: type,
        title: 'Actividad de prueba',
        status: 'To Do',
        priority: 'Medium',
        dueDate: '2024-12-31',
        assignees: ['507f1f77bcf86cd799439011'],
      };
      const result = activitySchema.safeParse(validData);
      expect(result.success).toBe(true);
    });
  });

  // UT-32: Status inválido en activity
  it('UT-32: Debe rechazar status no válido en activity', () => {
    const invalidData = {
      typeOf: 'Task',
      title: 'Actividad de prueba',
      status: 'In Review',
      priority: 'Medium',
      dueDate: '2024-12-31',
      assignees: ['507f1f77bcf86cd799439011'],
    };
    const result = activitySchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-33: Assignees vacío (debe rechazar)
  it('UT-33: Debe rechazar activity sin assignees', () => {
    const invalidData = {
      typeOf: 'Task',
      title: 'Actividad de prueba',
      status: 'To Do',
      priority: 'Medium',
      dueDate: '2024-12-31',
      assignees: [],
    };
    const result = activitySchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-34: Assignees con un elemento (válido)
  it('UT-34: Debe aceptar activity con un assignee', () => {
    const validData = {
      typeOf: 'Task',
      title: 'Actividad de prueba',
      status: 'To Do',
      priority: 'Medium',
      dueDate: '2024-12-31',
      assignees: ['507f1f77bcf86cd799439011'],
    };
    const result = activitySchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // UT-35: Priority inválida
  it('UT-35: Debe rechazar priority no válida', () => {
    const invalidData = {
      typeOf: 'Task',
      title: 'Actividad de prueba',
      status: 'To Do',
      priority: 'Critical',
      dueDate: '2024-12-31',
      assignees: ['507f1f77bcf86cd799439011'],
    };
    const result = activitySchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-36: Description es opcional
  it('UT-36: Debe aceptar activity sin description', () => {
    const validData = {
      typeOf: 'Task',
      title: 'Actividad de prueba',
      status: 'To Do',
      priority: 'Medium',
      dueDate: '2024-12-31',
      assignees: ['507f1f77bcf86cd799439011'],
    };
    const result = activitySchema.safeParse(validData);
    expect(result.success).toBe(true);
  });
});

describe('inviteMemberSchema - Validación de Esquema de Invitación', () => {
  // UT-37: Invitación válida
  it('UT-37: Debe aceptar invitación válida', () => {
    const validData = {
      email: 'miembro@example.com',
      role: 'member',
    };
    const result = inviteMemberSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // UT-38: Email inválido en invitación
  it('UT-38: Debe rechazar email inválido en invitación', () => {
    const invalidData = {
      email: 'notanemail',
      role: 'member',
    };
    const result = inviteMemberSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-39: Role inválido en invitación
  it('UT-39: Debe rechazar role no válido en invitación', () => {
    const invalidData = {
      email: 'miembro@example.com',
      role: 'superuser',
    };
    const result = inviteMemberSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-40: Todos los roles válidos
  it('UT-40: Debe aceptar todos los roles válidos', () => {
    const roles = ['admin', 'member', 'viewer'];
    roles.forEach((role) => {
      const validData = {
        email: 'miembro@example.com',
        role,
      };
      const result = inviteMemberSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });
  });
});

describe('tokenSchema - Validación de Esquema de Token', () => {
  // UT-41: Token válido
  it('UT-41: Debe aceptar token válido', () => {
    const validData = {
      token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
    };
    const result = tokenSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // UT-42: Token vacío
  it('UT-42: Debe rechazar token vacío', () => {
    const invalidData = {
      token: '',
    };
    const result = tokenSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});

describe('updateStartSprintSchema - Validación de Esquema de Sprint', () => {
  // UT-43: Sprint válido
  it('UT-43: Debe aceptar sprint válido con duración predefinida', () => {
    const validData = {
      sprintName: 'Sprint 1',
      duration: '2 weeks',
      startDay: '2024-01-01',
      finishDay: '2024-01-15',
      sprintGoal: 'Completar la autenticación',
    };
    const result = updateStartSprintSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // UT-44: Sprint con duración customizada
  it('UT-44: Debe aceptar sprint con duración customizada', () => {
    const validData = {
      sprintName: 'Sprint 1',
      duration: 'customized',
      startDay: '2024-01-01',
      finishDay: '2024-01-20',
      sprintGoal: 'Completar el proyecto',
    };
    const result = updateStartSprintSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // UT-45: Sprint con duración inválida
  it('UT-45: Debe rechazar sprint con duración inválida', () => {
    const invalidData = {
      sprintName: 'Sprint 1',
      duration: '5 weeks',
      startDay: '2024-01-01',
      finishDay: '2024-01-35',
      sprintGoal: 'Completar el proyecto',
    };
    const result = updateStartSprintSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // UT-46: Todas las duraciones válidas
  it('UT-46: Debe aceptar todas las duraciones válidas', () => {
    const durations = ['1 week', '2 weeks', '3 weeks', '4 weeks', 'customized'];
    durations.forEach((duration) => {
      const validData = {
        sprintName: 'Sprint Test',
        duration,
        startDay: '2024-01-01',
        finishDay: '2024-01-31',
        sprintGoal: 'Goal',
      };
      const result = updateStartSprintSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });
  });
});
