import swaggerJsdoc from 'swagger-jsdoc';

/**
 * Swagger/OpenAPI Configuration for ASAP Kerala LMS API
 */

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'ASAP Kerala LMS API Documentation',
      version: '1.0.0',
      description: 'Complete API documentation for ASAP Kerala Learning Management System with PostgreSQL backend',
      termsOfService: 'https://asapkerala.in/terms',
      contact: {
        name: 'ASAP Kerala Support',
        url: 'https://asapkerala.in',
        email: 'support@asapkerala.in',
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT',
      },
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development Server',
        variables: {
          protocol: {
            enum: ['http', 'https'],
            default: 'http',
          },
          host: {
            default: 'localhost:5000',
          },
        },
      },
      {
        url: 'https://api.asapkerala.in',
        description: 'Production Server',
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter JWT token for authentication',
          example: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            name: {
              type: 'string',
            },
            email: {
              type: 'string',
              format: 'email',
            },
            phone: {
              type: 'string',
            },
            role: {
              type: 'string',
              enum: ['student', 'admin', 'trainer', 'mentor'],
            },
            status: {
              type: 'string',
              enum: ['active', 'inactive', 'pending'],
            },
            college: {
              type: 'string',
            },
            specialization: {
              type: 'string',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
          required: ['id', 'name', 'email', 'role', 'status'],
        },
        Course: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            title: {
              type: 'string',
            },
            description: {
              type: 'string',
            },
            sector: {
              type: 'string',
            },
            mode: {
              type: 'string',
              enum: ['online', 'offline', 'hybrid'],
            },
            duration: {
              type: 'integer',
            },
            fee: {
              type: 'number',
            },
            status: {
              type: 'string',
              enum: ['active', 'inactive', 'archived'],
            },
            nsqfLevel: {
              type: 'integer',
            },
            mentors: {
              type: 'array',
              items: {
                $ref: '#/components/schemas/User',
              },
            },
            createdBy: {
              $ref: '#/components/schemas/User',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
          required: ['id', 'title', 'sector', 'mode', 'fee', 'status'],
        },
        AuthResponse: {
          type: 'object',
          properties: {
            token: {
              type: 'string',
              description: 'JWT authentication token',
            },
            user: {
              $ref: '#/components/schemas/User',
            },
          },
          required: ['token', 'user'],
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Error message',
            },
            code: {
              type: 'integer',
              description: 'HTTP status code',
            },
            timestamp: {
              type: 'string',
              format: 'date-time',
            },
          },
          required: ['error'],
        },
      },
    },
    security: [
      {
        BearerAuth: [],
      },
    ],
    tags: [
      {
        name: 'Authentication',
        description: 'User authentication endpoints (register, login, profile)',
      },
      {
        name: 'Courses',
        description: 'Course management endpoints',
      },
      {
        name: 'Tests',
        description: 'Test and quiz endpoints',
      },
      {
        name: 'Assignments',
        description: 'Assignment and submission endpoints',
      },
      {
        name: 'Skill Coins',
        description: 'Skill coin wallet and transaction endpoints',
      },
      {
        name: 'Community',
        description: 'Forum, doubts, and community features',
      },
      {
        name: 'Opportunities',
        description: 'Internship and placement opportunities',
      },
      {
        name: 'Admin',
        description: 'Admin panel and management endpoints',
      },
    ],
  },
  apis: [
    './src/routes/auth.ts',
    './src/routes/courses.ts',
    './src/routes/tests.ts',
    './src/routes/skillCoins.ts',
    './src/routes/placements.ts',
    './src/routes/forum.ts',
    './src/routes/admin.ts',
  ],
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);
