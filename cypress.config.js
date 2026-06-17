const { defineConfig } = require('cypress')

module.exports = defineConfig({
  projectId: "3ee01cfa", 
  viewportWidth: 1440,
  viewportHeight: 900,
  e2e: {
    baseUrl: 'https://telnyx.com',
    setupNodeEvents(on, config) {
     
    }
  }
})