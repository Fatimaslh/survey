import afterEach from './after-each.js';
import beforeEach from './before-each.js';

/**
 * Apply beforeEach and afterEach middlewares
 * @param {Object} router - router instance
 */
const applyMiddlewares = (router) => {
  router.afterEach(afterEach);
  router.beforeEach(beforeEach);
};

export default { apply: applyMiddlewares };
