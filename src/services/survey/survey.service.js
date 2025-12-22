import surveyRepository from '@/repositories/survey.repository';
import surveyMappers from '@/mappers/survey.mapper.js';

const getQuestions = async (surveyId) => {
  const rawQuestions = await surveyRepository.get(surveyId);
  return rawQuestions.map(surveyMappers.fromRaw);
};

export default {
  getQuestions,
};
