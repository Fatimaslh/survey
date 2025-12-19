<template>
  <ul class="stepper">
    <li v-for="step in stepItems" :key="step.key" :class="step.classes"></li>
  </ul>
</template>

<script setup>
  import { computed } from 'vue';

  const props = defineProps({
    steps: {
      type: Number,
      default: 3,
    },
    currentStep: {
      type: Number,
      required: true,
      validator(value, { steps }) {
        return value > 0 && value <= steps;
      },
    },
  });

  const stepItems = computed(() =>
    Array.from({ length: props.steps }, (_, index) => {
      const classes = {
        stepper__indicator: true,
        stepper__indicator_active: index <= props.currentStep - 1,
      };

      return {
        key: index,
        classes,
      };
    }),
  );
</script>

<style lang="scss" scoped>
  .stepper {
    width: 100%;
    @include flex($align: center);
    gap: space(2);

    &__indicator {
      flex: 1;
      height: 6px;
      border-radius: $pill;
      background-color: var(--palette-surface-container-high);
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        background-color: var(--palette-primary);
        width: 0%;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
        opacity: 0;
        transition: {
          property: opacity, width;
          duration: 150ms;
          timing-function: ease-out;
        }
      }

      &_active::before {
        width: 100%;
        opacity: 1;
      }
    }
  }
</style>
