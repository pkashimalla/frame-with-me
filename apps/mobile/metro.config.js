const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// Expo monorepo: watch workspace packages
config.watchFolders = [workspaceRoot];
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

// Never bundle Node-only Razorpay HMAC adapter into Expo
config.resolver.blockList = [
  /packages[/\\]payments[/\\]src[/\\]RazorpayPaymentAdapter\.tsx?$/,
  /packages[/\\]payments[/\\]src[/\\]server\.tsx?$/,
];

/**
 * Permanent fix for npm workspaces:
 * Expo sets assetPlugins to the bare string "expo-asset/tools/hashAssetFiles".
 * Metro then `require()`s that from its own install (repo root). If expo-asset
 * is only nested under apps/mobile, bundling fails on PNG assets.
 * Always pass an absolute path resolved from the mobile app.
 */
let hashAssetFiles;
try {
  hashAssetFiles = require.resolve('expo-asset/tools/hashAssetFiles', {
    paths: [projectRoot, workspaceRoot],
  });
} catch {
  throw new Error(
    'expo-asset/tools/hashAssetFiles not found. From repo root run: npm install -w @frame-with-me/mobile',
  );
}
config.transformer = config.transformer ?? {};
config.transformer.assetPlugins = [hashAssetFiles];

module.exports = config;
