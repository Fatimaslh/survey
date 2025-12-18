<template>
  <div class="survey">
    <survey-introduction class="survey__intro" />
    <div class="survey__actions">
      <transition name="scale-x" appear>
        <survey-actions v-if="actionsVisibility" @action="takeAction" />
      </transition>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  import useEventBus from '@/composable/use-event-bus.composable.js';

  import SurveyActions from '@/components/view/survey/actions.component.vue';
  import SurveyIntroduction from '@/components/view/survey/introduction.component.vue';

  const eventBus = useEventBus();

  const actionsVisibility = ref(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const toggleTheme = () => {
    actionsVisibility.value = !actionsVisibility.value;
  };

  const actions = {
    toggleTheme: toggleTheme,
    scrollToTop,
  };

  const takeAction = (actionName) => {
    actions[actionName]?.();
  };

  eventBus.subscribeOn('panelLayout:action', takeAction);
</script>

<style lang="scss" scoped>
  .survey {
    &__intro {
      margin-top: space(6);
      height: calc(100dvh - 122px);
    }

    &__actions {
      position: fixed;
      bottom: space(6);
      width: 100%;
      @include flex($justify: center);
    }
  }
</style>
