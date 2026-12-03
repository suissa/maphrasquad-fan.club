const base = require('./base');
const helmet = require('./helmet');
const cors = require('./cors');
const security = require('./security');
const resilience = require('./resilience');
const performance = require('./performance');
const observability = require('./observability');
const catchModule = require('./catch');
const preset = require('./preset');

module.exports = {
  ...base,
  ...helmet,
  ...cors,
  ...security,
  ...resilience,
  ...performance,
  ...observability,
  ...catchModule,
  ...preset,
};
