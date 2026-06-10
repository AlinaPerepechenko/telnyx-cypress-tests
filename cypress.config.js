const { defineConfig } = require("cypress");


module.exports = defineConfig({
  e2e: {
    chromeWebSecurity: false, // ✅ дозволяє працювати з iframe
    setupNodeEvents(on, config) {}
  }
})
