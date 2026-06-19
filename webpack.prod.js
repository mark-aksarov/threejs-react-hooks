const { merge } = require("webpack-merge");
const common = require("./webpack.common.js");

module.exports = merge(common, {
  mode: "production",
  output: {
    publicPath: "/threejs-react-hooks/",
  },
  optimization: {
    minimize: true,
  },
});
