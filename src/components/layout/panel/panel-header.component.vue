<template>
  <header class="header">
    <h1 class="header__title">{{ layoutConfig?.title ?? '' }}</h1>
    <div class="header__actions" v-if="layoutConfig.actions">
      <icon-button
        v-for="action in layoutConfig.actions"
        :key="action.name"
        :icon-name="action.iconName"
        variant="filled-tonal"
        @click="takeAction(action)"
      />
    </div>
    <user-tile class="header__profile" v-bind="profileConfig" />
  </header>
</template>

<script setup>
  import { computed } from 'vue';
  import { useRoute } from 'vue-router';

  import UserTile from '@/components/view/shared/user-tile.component.vue';

  const emit = defineEmits(['action']);

  const route = useRoute();
  const layoutConfig = computed(() => route.meta.layoutConfig);

  const profileConfig = {
    title: 'Fatemeh Salehi',
    description: 'fatimaslh',
    avatar: '/images/avatars/female-4.jpg',
  };

  const takeAction = (action) => {
    emit('action', action.name);
  };
</script>

<style lang="scss" scoped>
  .header {
    border-radius: $radius-6x;
    backdrop-filter: blur(8px);
    padding: space(2) space(7);
    @include flex($align: center, $justify: space-between, $wrap: wrap);
    gap: space(2);

    @at-root [data-theme='light'] & {
      background-color: rgba(255, 255, 255, 0.5);
    }

    @at-root [data-theme='dark'] & {
      background-color: rgba(0, 0, 0, 0.25);
    }

    &__title {
      @include typography(title-large);
    }

    &__actions {
      line-height: 0;
      @include flex($align: center);
      gap: space(2);
    }

    &__profile {
      flex-shrink: 0;
      user-select: none;
    }
  }
</style>
