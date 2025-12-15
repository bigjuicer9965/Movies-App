const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

// Get default Expo Metro config and extend it so Metro resolves to the project's
// single copy of React / React Native (prevents duplicate-react hook errors).
const config = getDefaultConfig(__dirname);

config.resolver = {
  ...config.resolver,
  extraNodeModules: {
    ...(config.resolver.extraNodeModules || {}),
    react: path.resolve(__dirname, 'node_modules/react'),
    'react-native': path.resolve(__dirname, 'node_modules/react-native'),
  },
};

config.watchFolders = [
  ...(config.watchFolders || []),
  path.resolve(__dirname),
];

module.exports = config;
