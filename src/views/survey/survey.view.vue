<template>
  <div class="survey">
    <div class="survey__container">
      <transition name="slide-fade-vert" mode="out-in">
        <component :is="selectedSection.component" v-bind="selectedSection.bindings ?? {}" />
      </transition>
    </div>
    <basic-dialog
      v-bind="visibleDialog?.dialogBindings"
      :model-value="!!visibleDialogName"
      @update:model-value="visibleDialogName = ''"
    >
      <component v-if="visibleDialog?.component" :is="visibleDialog.component" />
    </basic-dialog>
  </div>
</template>

<script setup>
  import { computed, markRaw, ref } from 'vue';

  import useEventBus from '@/composable/use-event-bus.composable.js';

  import SurveyIntroduction from '@/components/view/survey/introduction.component.vue';
  import SurveyForm from '@/components/view/survey/form.component.vue';
  import ThemePicker from '@/components/view/shared/theme-picker.component.vue';
  import ContactMe from '@/components/view/shared/contact-me.component.vue';

  const eventBus = useEventBus();

  const visibleDialogName = ref('');

  // Dialogs
  const dialogs = Object.freeze({
    themePicker: {
      component: ThemePicker,
      dialogBindings: {
        iconName: 'routine',
        headlineText: 'Pick a Theme',
        supportingText: 'Select your desire theme from below theme mode options 🎨',
      },
    },
    contactMe: {
      component: ContactMe,
      dialogBindings: {
        hasPadding: false,
      },
    },
  });

  const visibleDialog = computed(() => dialogs[visibleDialogName.value]);

  const actions = {
    themePicker: () => (visibleDialogName.value = 'themePicker'),
    contactMe: () => (visibleDialogName.value = 'contactMe'),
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
</script>

<style lang="scss" scoped>
  .survey {
    position: relative;

    &__container {
      height: calc(100dvh - 122px);
      width: 100%;
      @include flex($justify: center, $align: center);
    }
  }
</style>
