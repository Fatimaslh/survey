<template>
  <div class="rate">
    <icon-button
      v-for="(item, index) in items"
      :key="index"
      v-bind="item"
      @click="emit('update:modelValue', index + 1)"
    />
  </div>
</template>

<script setup>
  import { computed } from 'vue';

  const props = defineProps({
    modelValue: {
      type: Number,
      default: 0,
    },
    steps: {
      type: Number,
      default: 5,
    },
    icon: {
      type: Object,
      default: () => ({
        name: 'kid-star',
        styleType: 'outlined',
      }),
    },
    selectedIcon: {
      type: Object,
      default: () => ({
        name: 'kid-star',
        styleType: 'filled',
      }),
    },
  });

  const emit = defineEmits(['update:modelValue']);

  const items = computed(() =>
    Array.from({ length: props.steps }, (_, index) => {
      const isSelected = props.modelValue >= index + 1;
      const icon = isSelected ? props.selectedIcon : props.icon;

      return {
        iconName: icon.name,
        styleType: icon.styleType,
        isSelected,
      };
    }),
  );
</script>

<style lang="scss" scoped>
  .rate {
    @include flex($align: center, $justify: center);
    gap: space(1);
    --icon-button-size: 48px;
    --icon-button-icon-size: 2.125rem;
    background-color: var(--palette-surface-container);
    border-radius: $radius-6x;
    padding: space(4) space(2);
    color: var(--palette-primary);

    &__item {
      color: var(--palette-outline);

      &_selected {
        color: var(--palette-primary);
      }
    }
  }
</style>
