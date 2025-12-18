<template>
  <div class="actions">
    <div class="actions__nav">
      <icon-button icon-name="arrow-up" variant="filled-tonal" />
      <base-button variant="text" trailing-icon="arrow-down" trailing-icon-style-type="outlined">
        Next
      </base-button>
    </div>
    <icon-button
      icon-name="scroll-to-top"
      variant="filled-tonal"
      class="actions__scroll-to"
      @click="takeAction('scrollToTop')"
    />
  </div>
</template>

<script setup>
  const emit = defineEmits(['action']);

  const takeAction = (actionName) => {
    emit('action', actionName);
  };
</script>

<style lang="scss" scoped>
  .actions {
    @include flex($align: center);
    gap: space(2);

    &__nav {
      @include flex($align: center);
      gap: space(1);
      backdrop-filter: blur(8px);
      padding: space(1);
      border-radius: $pill;

      @at-root [data-theme='light'] & {
        background-color: rgba(255, 255, 255, 0.6);
      }

      @at-root [data-theme='dark'] & {
        background-color: rgba(0, 0, 0, 0.3);
      }
    }

    &__scroll-to {
      --icon-button-size: 48px;
    }
  }
</style>
