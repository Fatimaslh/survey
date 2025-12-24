<template>
  <div class="panel-layout">
    <div class="panel-layout__header">
      <transition name="scale-x" appear>
        <panel-header @action="emitAction" />
      </transition>
    </div>
    <slot />
  </div>
</template>

<script setup>
  import useEventBus from '@/composable/use-event-bus.composable.js';

  import PanelHeader from '@/components/layout/panel/panel-header.component.vue';

  const eventBus = useEventBus();

  const emitAction = (actionName) => {
    eventBus.publish('panelLayout:action', actionName);
  };
</script>

<style lang="scss" scoped>
  .panel-layout {
    @include flex($dir: column, $align: stretch);
    padding-top: space(6);

    &__header {
      align-self: center;
      width: 100%;
      max-width: 748px;
      position: sticky;
      top: space(6);
      min-height: 74px;
      z-index: $panel-header;
      padding: 0 space(6);
    }
  }
</style>
