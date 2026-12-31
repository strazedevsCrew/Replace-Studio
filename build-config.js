const { build } = require('./package.json');

// The update feed is embedded into each installer.
build.publish = [{
  provider: 'github',
  owner: 'strazedevsCrew',
  repo: 'Replace-Studio'
}];

// Optional alternative for deployments on a separate HTTPS server.
const updateUrl = process.env.REPLACE_STUDIO_UPDATE_URL || process.env.PROGRAMMER_UPDATE_URL || process.env.PRGRAMMER_UPDATE_URL || process.env.YEKEEZ_UPDATE_URL;
if (updateUrl) {
  const url = new URL(updateUrl);
  if (url.protocol !== 'https:') throw new Error('REPLACE_STUDIO_UPDATE_URL muss eine HTTPS-Adresse sein.');
  build.publish = [{ provider: 'generic', url: url.href.endsWith('/') ? url.href : url.href + '/' }];
}

module.exports = build;
