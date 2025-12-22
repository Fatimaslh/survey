import { computed, ref } from 'vue';
import { defineStore } from 'pinia';

import surveyService from '@/services/survey/survey.service';

const useSurveyStore = defineStore('survey', () => {
  const _questions = ref([]);

  const questionList = computed(() => _questions.value);

  const getQuestions = async (surveyId) => {
    const questions = await surveyService.getQuestions(surveyId);
    _questions.value = questions;
  };

  return {
    questionList,
    getQuestions,
  };
});

export default useSurveyStore;
