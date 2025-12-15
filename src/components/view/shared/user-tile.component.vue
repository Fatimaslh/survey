<template>
  <div class="user-tile">
    <div class="user-tile__avatar">
      <base-image alt="avatar" :src="avatar" />
    </div>
    <div class="user-tile__content">
      <h3 v-if="title" class="user-tile__name">{{ title }}</h3>
      <p v-if="description" class="user-tile__desc">{{ description }}</p>
    </div>
  </div>
</template>

<script setup>
  defineProps({
    title: String,
    description: String,
    avatar: String,
  });
</script>

<style lang="scss" scoped>
  .user-tile {
    @include flex($align: center);
    gap: space(2);

    &__avatar {
      $size: 48px;
      width: $size;
      height: $size;
      flex-shrink: 0;
      overflow: hidden;
      border-radius: 1rem;
    }

    &__content {
      @include flex($dir: column);
    }

    &__name {
      @include typography(body-medium);
      color: var(--palette-on-surface);
    }

    &__desc {
      @include typography(body-small);
      color: var(--palette-on-surface-variant);
    }
  }
</style>
