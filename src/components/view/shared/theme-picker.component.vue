<template>
  <ul class="theme-picker">
    <li
      v-for="theme in themeList"
      :key="theme.name"
      :class="theme.classes"
      @click="appearanceStore.themeName = theme.name"
    >
      <base-icon :icon-name="theme.iconName" variant="outlined" class="item__icon" />
      <span class="item__label">
        {{ theme.label }}
      </span>
    </li>
  </ul>
</template>

<script setup>
  import { computed } from 'vue';

  import useAppearanceStore from '@/store/appearance';
  import { SUPPORTED_THEMES } from '@/constants/appearance.constant';

  const appearanceStore = useAppearanceStore();

  const themeList = computed(() =>
    Object.values(SUPPORTED_THEMES).map((theme) => ({
      ...theme,
      classes: `theme-picker__item item${theme.name === appearanceStore.themeName ? ' item_selected' : ''}`,
    })),
  );
</script>

<style lang="scss" scoped>
  .theme-picker {
    @include flex($align: center);
    gap: space(2);
    padding: space(8) space(6) space(3);

    &__item {
      cursor: pointer;
    }
  }

  .item {
    @include flex($dir: column, $align: center);
    gap: space(4);
    flex: 1;
    border-radius: $radius-5x;
    border: 2px solid var(--palette-outline-variant);
    padding: space(4) space(2);
    color: var(--palette-on-surface-variant);
    transition: border-color 150ms ease-out;

    &_selected {
      color: var(--palette-primary);
      border-color: var(--palette-primary);
      background-color: var(--palette-primary-container);
    }

    &__label {
      @include typography(label-medium);
      text-align: center;
    }

    &__icon {
      --base-icon-size: 2rem;
    }
  }
</style>
