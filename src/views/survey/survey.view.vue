<template>
  <div class="survey">
    <div class="survey__container">
      <transition name="slide-fade-vert" mode="out-in">
        <component :is="selectedSection.component" v-bind="selectedSection.bindings ?? {}" />
      </transition>
    </div>
    <basic-dialog v-model="themePickerVisibility" v-bind="themeDialogProps">
      <theme-picker class="survey__theme-picker" />
    </basic-dialog>
  </div>
</template>

<script setup>
  import { computed, markRaw, ref } from 'vue';

  import useEventBus from '@/composable/use-event-bus.composable.js';

  import SurveyIntroduction from '@/components/view/survey/introduction.component.vue';
  import SurveyForm from '@/components/view/survey/form.component.vue';
  import ThemePicker from '@/components/view/shared/theme-picker.component.vue';

  const eventBus = useEventBus();

  const themePickerVisibility = ref(false);

  const showThemePicker = () => {
    themePickerVisibility.value = true;
  };

  const actions = {
    toggleTheme: showThemePicker,
  };

  const takeAction = (actionName) => {
    actions[actionName]?.();
  };

  eventBus.subscribeOn('panelLayout:action', takeAction);

  // Questions

  // TODO: get from external resources
  const questions = [
    {
      id: 'short-uuid-1',
      thumbnail:
        'https://img.freepik.com/premium-psd/business-man-illustration_1150-58987.jpg?semt=ais_hybrid&w=740&q=80',
      question: 'Hi 👋🏻 How long do you think will take you to answer all 5 questions?',
      tip: "Let's be realistic, it wont take that long!",
      answerForm: {
        type: 'slider',
        default: 0,
        config: {
          step: 4,
          labels: ['Too Much!', '5 Mins', '10 Mins', '15 Mins'],
        },
      },
    },
    {
      id: 'short-uuid-2',
      thumbnail:
        'https://cdn.dribbble.com/userupload/16128284/file/original-93e82699eb59f1701ca101c01b2b1925.jpg?resize=752x&vertical=center',
      question: "Hi 👋🏻 Are you enjoying surfey and it's beautiful waves through the way?",
      tip: 'Say yes and get the magical offer waiting to you!',
      answerForm: {
        type: 'singleChoice',
        default: '',
        config: {
          options: [
            {
              label: 'Sorry but this is the only time',
              value: 'once',
              disabled: true,
            },
            {
              label: 'I will use surfey every day from now on!',
              value: 'everyday',
            },
            {
              label: 'Sorry but this is the only time',
              value: 'once1',
            },
          ],
        },
      },
    },
    {
      id: 'short-uuid-3',
      thumbnail:
        'https://img.freepik.com/premium-psd/business-man-illustration_1150-58987.jpg?semt=ais_hybrid&w=740&q=80',
      question: "Hi 👋🏻 Are you enjoying surfey and it's beautiful waves through the way?",
      tip: 'Say yes and get the magical offer waiting to you!',
      answerForm: {
        type: 'multipleChoice',
        config: {
          options: [
            {
              value: 'beautiful',
              label: 'Beautiful',
              leadingIcon: 'sun',
              leadingIconStyleType: 'filled',
            },
            {
              value: 'private',
              label: 'Private',
              leadingIcon: 'sun',
              leadingIconStyleType: 'filled',
            },
            {
              value: 'superFast',
              label: 'Super Fast',
              leadingIcon: 'sun',
              leadingIconStyleType: 'filled',
            },
            {
              value: 'customizable',
              label: 'Highly Customizable',
              leadingIcon: 'sun',
              leadingIconStyleType: 'filled',
            },
            {
              value: 'easy',
              label: 'Easy To Use',
              leadingIcon: 'sun',
              leadingIconStyleType: 'filled',
            },
            {
              value: 'openSource',
              label: 'Open Source',
              leadingIcon: 'sun',
              leadingIconStyleType: 'filled',
            },
            {
              value: 'free',
              label: 'Free For Ever',
              leadingIcon: 'sun',
              leadingIconStyleType: 'filled',
            },
          ],
        },
      },
    },
    {
      id: 'short-uuid-4',
      thumbnail:
        'https://cdn.dribbble.com/userupload/12310761/file/original-39adf0dc94c05651cd9be8c1e9257141.png?resize=1600x1200',
      question: "Hi 👋🏻 Are you enjoying surfey and it's beautiful waves through the way?",
      tip: 'Say yes and get the magical offer waiting to you!',
      answerForm: {
        type: 'rating',
        config: {},
      },
    },
    {
      id: 'short-uuid-5',
      question: "Ok, that's it 👋🏻 Hope to see you soon again.",
      tip: 'Say yes and get the magical offer waiting to you!',
    },
  ];

  const visibleSectionName = ref('introduction');
  const setVisibleSectionByName = (sectionName) => {
    visibleSectionName.value = sectionName;
  };

  const sections = computed(() => ({
    introduction: {
      component: markRaw(SurveyIntroduction),
      bindings: {
        'onAction:start': () => {
          setVisibleSectionByName('survey');
        },
      },
    },
    survey: {
      component: markRaw(SurveyForm),
      bindings: {
        questions,
        class: 'survey__form',
      },
    },
  }));

  const selectedSection = computed(() => sections.value[visibleSectionName.value]);

  // Theme dialog

  const themeDialogProps = Object.freeze({
    iconName: 'routine',
    headlineText: 'Pick a Theme',
    supportingText: 'Select your desire theme from below theme mode options 🎨',
  });
</script>

<style lang="scss" scoped>
  .survey {
    position: relative;

    &__container {
      height: calc(100dvh - 122px);
      width: 100%;
      @include flex($justify: center, $align: center);
    }

    &__theme-picker {
      padding: space(8) space(6) space(3);
    }
  }
</style>
