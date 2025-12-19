<template>
  <div class="radio-group">
    <radio-input
      v-for="option in options"
      :key="option.value"
      v-bind="option"
      @click="emit('update:modelValue', option.value)"
    />
  </div>
</template>

<script setup>
  import { computed } from 'vue';

  const props = defineProps({
    modelValue: String,
    options: {
      type: Array,
      default: () => [],
      validator: (options) => options.every((option) => 'label' in option && 'value' in option),
    },
  });

  const emit = defineEmits(['update:modelValue']);

  const options = computed(() =>
    props.options.map((option) => {
      const isSelected = props.modelValue === option.value;

      return {
        ...option,
        labelText: option.label,
        isSelected,
        class: {
          'radio-group__input': true,
          'radio-group__input_selected': isSelected,
        },
      };
    }),
  );
</script>

<style lang="scss" scoped>
  .radio-group {
    @include flex($dir: column, $align: stretch);
    gap: space(3);

    &__input {
      border-radius: $radius-4x;
      border: 1px solid var(--palette-outline);
      padding: space(4);
      transition: {
        property: background-color, border-color;
        duration: 150ms;
        timing-function: ease-out;
      }

      &_selected {
        border-color: var(--palette-primary);
        background-color: var(--palette-primary-container);
        color: var(--palette-primary);
      }
    }
  }
</style>
