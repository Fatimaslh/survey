<template>
  <div class="actions">
    <div class="actions__nav">
      <icon-button icon-name="arrow-up" variant="filled-tonal" />
      <base-button variant="text" trailing-icon="arrow-down">Next</base-button>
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
      background-color: rgba(255, 255, 255, 0.7);
      padding: space(1);
      border-radius: $pill;
    }

    &__scroll-to {
      --icon-button-size: 48px;
    }
  }
</style>
