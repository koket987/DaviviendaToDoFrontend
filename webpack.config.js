const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const webpack = require('webpack');

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    publicPath: '/',
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html',
    }),
    new webpack.DefinePlugin({
      'process.env': JSON.stringify({
        REACT_APP_ENTRA_CLIENT_ID: '25d711d9-cc2d-44fe-a07b-084b33456ad5',
        REACT_APP_ENTRA_TENANT_ID: 'deca26fd-d64e-49f4-95ed-87ecaf3e0e47',
        REACT_APP_REDIRECT_URI: 'http://localhost:3000',
        REACT_APP_API_URL: 'http://localhost:8080/api/v1',
        REACT_APP_BACKEND_CLIENT_ID: '367cb4d7-b06d-4fa5-9dd5-fcb48ee748e8',
        NODE_ENV: 'development'
      })
    }),
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    compress: true,
    port: 3000,
    historyApiFallback: true,
    hot: true,
    open: true,
  },
  resolve: {
    extensions: ['.js', '.jsx'],
    fallback: {
      process: false,
      buffer: false,
      util: false,
      stream: false,
    },
  },
};
