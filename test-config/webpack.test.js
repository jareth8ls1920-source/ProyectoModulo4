var webpack = require('webpack');
var path = require('path');

module.exports = {
  devtool: 'inline-source-map',

  resolve: {
    extensions: ['.ts', '.js']
  },

  module: {
    rules: [
      {
        test: /\.ts$/,
        loaders: [
          {
            loader: 'ts-loader',
            // transpileOnly evita el chequeo de tipos durante los tests
            // (no hace falta para ejecutar las specs) y elimina los falsos
            // errores TS2304 de los globals de Jasmine en este setup.
            options: { transpileOnly: true }
          },
          'angular2-template-loader'
        ]
      },
      {
        test: /\.html$/,
        loader: 'html-loader'
      },
      {
        test: /\.(png|jpe?g|gif|svg|woff|woff2|ttf|eot|ico)$/,
        loader: 'null-loader'
      },
      {
        test: /\.scss$/,
        loader: 'null-loader'
      },
      {
        test: /\.css$/,
        loader: 'null-loader'
      }
    ]
  },

  plugins: [
    // Workaround para warnings de Angular 5 con System.import en tests
    new webpack.ContextReplacementPlugin(
      /angular(\\|\/)core(\\|\/)/,
      path.resolve(__dirname, '../src'),
      {}
    )
  ],

  performance: {
    hints: false
  }
};
