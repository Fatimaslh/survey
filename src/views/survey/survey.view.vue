<template>
  <div class="survey">
    <h1>Survey View Here</h1>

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

  const eventBus = useEventBus();

  const actionsVisibility = ref(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const showTip = () => {
    console.log('tip');
    actionsVisibility.value = !actionsVisibility.value;
  };

  const actions = {
    tip: showTip,
    scrollToTop,
  };

  const takeAction = (actionName) => {
    actions[actionName]?.();
  };

  eventBus.subscribeOn('panelLayout:action', takeAction);
</script>

<style lang="scss" scoped>
  .survey {
    padding: space(12) 0;

    &__actions {
      position: fixed;
      bottom: space(6);
      width: 100%;
      @include flex($justify: center);
    }
  }
</style>
