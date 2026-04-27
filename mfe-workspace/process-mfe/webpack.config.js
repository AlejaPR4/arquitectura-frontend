const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

const config = withModuleFederationPlugin({

  name: "process-mfe",

  library: { type: "var", name: "process_mfe" },

  filename: "remoteEntry.js",

  exposes: {
    './Module': './src/app/app-routing.module.ts',
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: false, requiredVersion: 'auto' }),
  },

});

config.output.publicPath = 'http://localhost:4202/';

module.exports = config;
