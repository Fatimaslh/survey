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
        class: 'survey__form',
        'onAction:submit': () => {
          setVisibleSectionByName('introduction');
        },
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
