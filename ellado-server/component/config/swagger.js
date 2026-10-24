const swaggerJsdoc = require('swagger-jsdoc')
const swaggerUi = require('swagger-ui-express')

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Ellado-BulldogEx',
      description: 'Example of CRUD API',
      version: '1.0.0',
    },
  },
  apis: ['./component/routes/*.js'], // path to routers
}

const swaggerSpec = swaggerJsdoc(options)

function swaggerDocs(app, port) {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

  app.get('/api-docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json')
    res.send(swaggerSpec)
  })
}

module.exports = { swaggerDocs }