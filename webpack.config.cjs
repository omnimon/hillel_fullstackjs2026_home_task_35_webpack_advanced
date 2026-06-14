const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const ESLintPlugin = require("eslint-webpack-plugin");
const { BundleAnalyzerPlugin } = require("webpack-bundle-analyzer");

module.exports = (env, argv) => {
  const isProd = argv && argv.mode === "production";

  return {
    context: path.resolve(__dirname, "src"),
    mode: isProd ? "production" : "development",
    entry: {
      main: "./js/main.js",
    },
    output: {
      path: path.resolve(__dirname, "dist"),
      filename: "js/[name].[contenthash].js",
      assetModuleFilename: "assets/[name].[contenthash][ext]",
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
        "@css": path.resolve(__dirname, "src/scss"),
        "@img": path.resolve(__dirname, "src/img"),
      },
      extensions: [".js", ".ts", ".json"],
    },
    optimization: {
      splitChunks: { chunks: "all" },
      runtimeChunk: "single",
    },
    ignoreWarnings: [
      /The legacy JS API is deprecated/, // suppress Dart Sass legacy JS API deprecation warning
    ],
    devServer: {
      static: path.resolve(__dirname, "dist"),
      compress: true,
      port: 3000,
      open: true,
      hot: true,
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: "./index.html",
        filename: "index.html",
      }),
      new HtmlWebpackPlugin({
        template: "./contacts.html",
        filename: "contacts.html",
      }),
      new CleanWebpackPlugin(),
      ...(isProd
        ? [
            new MiniCssExtractPlugin({
              filename: "css/[name].[contenthash].css",
            }),
          ]
        : []),
      new ESLintPlugin({
        extensions: ["js", "ts"],
        exclude: "node_modules",
      }),

      ...(process.env.ANALYZE === "true"
        ? [
            new BundleAnalyzerPlugin({
              analyzerMode: "server",
              openAnalyzer: true,
            }),
          ]
        : []),
    ],
    module: {
      rules: [
        {
          test: /\.html$/i,
          loader: "html-loader",
        },
        {
          test: /\.css$/i,
          use: [
            isProd ? MiniCssExtractPlugin.loader : "style-loader",
            "css-loader",
          ],
        },
        {
          test: /\.(scss|sass)$/i,
          use: [
            isProd ? MiniCssExtractPlugin.loader : "style-loader",
            "css-loader",
            "sass-loader",
          ],
        },
        {
          test: /\.js$/i,
          exclude: /node_modules/,
          use: {
            loader: "babel-loader",
          },
        },
        {
          test: /\.ts$/i,
          exclude: /node_modules/,
          use: "ts-loader",
        },
        {
          test: /\.less$/i,
          use: [
            isProd ? MiniCssExtractPlugin.loader : "style-loader",
            "css-loader",
            "less-loader",
          ],
        },
        {
          test: /\.(png|svg|jpg|jpeg|gif|webp)$/i,
          type: "asset/resource",
          generator: { filename: "assets/images/[name].[contenthash][ext]" },
        },
        {
          test: /\.(woff|woff2|ttf|eot)$/i,
          type: "asset/resource",
          generator: { filename: "assets/fonts/[name].[contenthash][ext]" },
        },
        { test: /\.xml$/i, use: ["xml-loader"] },
        { test: /\.csv$/i, use: ["csv-loader"] },
      ],
    },
  };
};
