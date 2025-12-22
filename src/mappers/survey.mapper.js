/**
 * @typedef {Object} AnswerForm
 *
 * @property {string} type
 * @property {*} [default]
 * @property {Object<string, any>} config
 */

/**
 * @typedef {Object} Question
 *
 * @property {string} id
 * @property {string} thumbnail
 * @property {string} question
 * @property {string} tip
 * @property {AnswerForm} answerForm
 */

export const fromRaw = (rawSurvey) => {
  return rawSurvey;
};

export default {
  fromRaw,
};
