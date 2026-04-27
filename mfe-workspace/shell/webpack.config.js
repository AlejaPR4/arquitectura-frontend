const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

const config = withModuleFederationPlugin({

  remotes: {
    "mfeAuth": "http://localhost:4201/remoteEntry.js",
    "mfeProcess": "http://localhost:4202/remoteEntry.js",
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: false, requiredVersion: 'auto' }),
  },

});

config.output.publicPath = 'auto';

module.exports = config;
