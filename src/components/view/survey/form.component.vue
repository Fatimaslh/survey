<template>
  <div class="survey-form">
    <transition name="fade-blur" mode="out-in">
      <SurveyFormSkeleton v-if="isLoadingQuestions" />
      <!-- TODO: implement error component -->
      <div v-else-if="error">
        <p>Has Error</p>
        <p>{{ error }}</p>
      </div>
      <div v-else class="form">
        <collapsible-container class="form__thumb-container" :collapsed="!!selectedQuestion.thumbnail">
          <div class="form__thumb">
            <transition name="thumbnail" mode="out-in">
              <base-image :key="selectedQuestion.thumbnail" :src="selectedQuestion.thumbnail" />
            </transition>
          </div>
        </collapsible-container>
        <div class="form__content content">
          <linear-stepper
            class="content__stepper"
            :steps="questions.length + 1"
            :current-step="currentQuestionIndex + 1"
          />
          <transition name="fade-blur" mode="out-in">
            <div v-if="isCongratsStep" class="content__congrats-wrapper">
              <survey-congrats />
            </div>
            <div v-else class="content__question" :key="currentQuestionIndex">
              <p class="content__title">{{ selectedQuestion.question }}</p>
              <p class="content__tip" v-show="selectedQuestion.tip">{{ selectedQuestion.tip }}</p>
              <div class="content__answer" v-if="selectedQuestion.answerForm">
                <survey-answer v-bind="selectedQuestion.answerForm" v-model="answers[selectedQuestion.id]" />
              </div>
            </div>
          </transition>
          <div class="content__actions">
            <template v-for="action in actionList" :key="action.name">
              <component :is="action.component" v-bind="action.bindings" />
            </template>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
  // TODO: make congratulation page optional

  import { computed, ref } from 'vue';

  import usePromise from '@/composable/use-promise.composable.js';
  import useSurveyStore from '@/store/survey';

  import { clamp } from '@/utils/math.util.js';

  import SurveyAnswer from '@/components/view/survey/answer.component.vue';
  import SurveyFormSkeleton from '@/components/view/survey/form-skeleton.component.vue';
  import SurveyCongrats from '@/components/view/survey/congrats.component.vue';

  const emit = defineEmits(['action:submit']);

  const surveyStore = useSurveyStore();

  const { execute: getQuestions, loading: isLoadingQuestions, error } = usePromise(surveyStore.getQuestions);
  getQuestions();

  const answers = ref({});

  const questions = computed(() => surveyStore.questionList);

  (function setDefaultAnswers() {
    answers.value = questions.value?.reduce((defaultAnswers, question) => {
      defaultAnswers[question.id] = question.answerForm?.default;
      return defaultAnswers;
    }, {});
  })();

  const currentQuestionIndex = ref(0);
  const selectedQuestion = computed(() => questions.value?.[currentQuestionIndex.value] ?? {});
  const isCongratsStep = computed(() => currentQuestionIndex.value === questions.value?.length);

  const StepController = {
    toStep(stepIndex) {
      currentQuestionIndex.value = clamp(stepIndex, { max: questions.value?.length });
    },
    next() {
      this.toStep(currentQuestionIndex.value + 1);
    },
    previous() {
      this.toStep(currentQuestionIndex.value - 1);
    },
  };

  const actionList = computed(() => [
    {
      name: 'previous',
      component: 'icon-button',
      bindings: {
        iconName: 'arrow-back',
        variant: 'filled-tonal',
        styleType: 'filled',
        disabled: currentQuestionIndex.value === 0,
        onClick() {
          StepController.previous();
        },
      },
    },
    {
      name: 'previous',
      component: 'base-button',
      bindings: {
        variant: 'filled',
        labelText: isCongratsStep.value ? 'Submit Answers' : 'Next',
        trailingIcon: isCongratsStep.value ? 'check' : 'arrow-forward',
        disabled: !isCongratsStep.value && !answers.value[selectedQuestion.value.id],
        onClick() {
          if (isCongratsStep.value) {
            return emit('action:submit');
          }
          StepController.next();
        },
      },
    },
  ]);
</script>

<style lang="scss" scoped>
  .survey-form {
    border-radius: $radius-8x;
    overflow: hidden;
    width: 100%;
    max-width: 420px;
    margin: space(-8) space(6) 0;
  }

  .form {
    &__thumb-container {
      --collapsible-container-duration: 250ms;
      bottom: space(-8);
      position: relative;
    }

    &__thumb {
      border-radius: $radius-8x $radius-8x 0 0;
      overflow: hidden;
      height: 240px;
      background-color: var(--palette-surface-container-high);
      user-select: none;
    }

    &__content {
      z-index: 1;
      position: relative;
      height: 480px;
    }
  }

  .content {
    @include flex($dir: column, $align: stretch);
    padding: space(6);
    background-color: var(--palette-surface-container-lowest);
    border-radius: $radius-8x;

    &__stepper {
      padding: 0 space(3);
      flex-shrink: 0;
    }

    &__congrats-wrapper {
      height: 100%;
      padding: space(6);
      @include flex($align: center, $justify: center);
    }

    &__question {
      flex-grow: 1;
      overflow: hidden;
      @include flex($dir: column, $align: stretch);
    }

    &__title {
      @include typography(title-medium);
      color: var(--palette-on-surface);
      margin-top: space(8);
    }

    &__tip {
      @include typography(label-medium);
      color: var(--palette-on-surface-variant);
      margin-top: space(2);
    }

    &__answer {
      margin-top: space(8);
      padding-top: space(1);
      overflow: hidden auto;
      @extend %hide-scrollbar;
      height: 100%;
    }

    &__actions {
      flex-shrink: 0;
      @include flex($align: center);
      margin-top: space(6);
      align-self: flex-end;
      @include flex($align: center, $justify: flex-end);
      gap: space(2);
    }
  }

  // Thumbnail Transition

  .thumbnail-leave-active,
  .thumbnail-enter-active {
    transition: {
      property: opacity, filter, transform;
      duration: 150ms;
      timing-function: ease-in;
    }
  }

  .thumbnail-leave-to,
  .thumbnail-enter-from {
    opacity: 0;
    filter: blur(6px);
    transform: scale(1.2);
  }
</style>
