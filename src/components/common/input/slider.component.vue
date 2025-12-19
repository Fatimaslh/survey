<template>
  <div :class="sliderClasses">
    <div class="input">
      <input
        class="input__range"
        type="range"
        min="0"
        :max="step - 1"
        step="1"
        :value="modelValue"
        @input="updateValue(Number($event.target.value))"
      />
      <div class="input__track">
        <div class="input__handle"></div>
      </div>
    </div>
    <ul class="labels" v-if="labelList.length">
      <li
        v-for="(label, index) in labelList"
        :key="label"
        :class="getLabelItemClasses(index)"
        @click="updateValue(index)"
      >
        <span class="labels__item-text"> {{ label }} </span>
        <span v-if="isLastLabelVisible(index)">
          {{ lastLabel }}
        </span>
      </li>
    </ul>
  </div>
</template>

<script setup>
  import { computed, ref } from 'vue';

  const props = defineProps({
    labels: {
      type: Array,
      default: () => [],
    },
    step: {
      type: Number,
      default: (props) => props.labels.length || 4,
      validator(step) {
        return step > 1;
      },
    },
    modelValue: {
      type: Number,
      default: 0,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  });

  const getLabelItemClasses = (index) => ({
    labels__item: true,
    labels__item_active: props.modelValue > index,
    labels__item_selected: props.modelValue === index,
    'labels__item_hide-after': index === labelList.value.length - 1 && props.modelValue > index,
  });

  const sliderClasses = computed(() => ({
    slider: true,
    slider_disabled: props.disabled,
  }));

  const emit = defineEmits(['update:modelValue']);

  const updateValue = (value) => {
    emit('update:modelValue', value);
  };

  const lastLabel = computed(() => props.labels.slice(-1)?.[0]);

  const isLastLabelVisible = (index) => {
    return lastLabel.value && index === labelList.value.length - 1;
  };

  const labelList = computed(() => {
    const labelCount = props.labels.length;

    if (labelCount < props.step) {
      return props.labels;
    }

    const list = props.labels.slice(0, props.step - 1);

    return list;
  });

  const stepUnit = computed(() => 100 / (props.step - 1));

  const activeTrackSize = computed(() => {
    const sizeWithGap = stepUnit.value * props.modelValue;
    //INFO: 10 is the half of gap and half of `handle` width
    const gapSize = sizeWithGap === 100 ? 20 : 10;

    return `calc(${sizeWithGap}% - ${gapSize}px)`;
  });
</script>

<style lang="scss" scoped>
  .slider {
    line-height: 0;

    &_disabled {
      pointer-events: none;
      opacity: 0.56;
    }
  }

  .labels {
    $labels: &;
    @include flex;

    &__item {
      @include flex($justify: space-between);
      @include typography(label-small);
      position: relative;
      max-width: v-bind('`${stepUnit}%`');
      flex-basis: 100%;
      text-align: center;
      color: var(--palette-on-surface-variant);
      box-sizing: border-box;
      padding: space(3) 0;
      user-select: none;
      cursor: pointer;

      &::before {
        @extend %stop-indicator;

        @at-root [dir='ltr'] & {
          left: 0;
          transform: translate(-50%, -50%);
        }

        @at-root [dir='rtl'] & {
          right: 0;
          transform: translate(50%, -50%);
        }
      }

      &:last-child::after {
        @extend %stop-indicator;
        margin: 0 space(1);

        @at-root [dir='ltr'] & {
          right: 0;
          transform: translate(-50%, -50%);
        }

        @at-root [dir='rtl'] & {
          left: 0;
          transform: translate(50%, -50%);
        }
      }

      #{$labels}__item-text {
        @at-root [dir='ltr'] & {
          transform: translateX(-50%);
        }

        @at-root [dir='rtl'] & {
          transform: translateX(50%);
        }
      }

      &:first-child {
        &::before {
          margin: 0 space(2);
        }

        #{$labels}__item-text {
          transform: translateX(0);
        }
      }

      &_active {
        &::before,
        &::after {
          background-color: var(--palette-on-primary);
        }
      }

      &_selected {
        &::before {
          opacity: 0;
        }
      }

      &_hide-after {
        &::after {
          opacity: 0;
        }
      }
    }
  }

  .input {
    position: relative;

    &__range {
      width: 100%;
      cursor: pointer;
      position: relative;
      z-index: 1;
      opacity: 0;
    }

    &:hover &__handle {
      background-color: #335983;
    }

    &__handle {
      background-color: var(--palette-primary);
      width: 4px;
      height: 24px;
      border-radius: $pill;
      transition: background-color 0.15s ease-out;
      flex-shrink: 0;
    }

    &__track {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      @include flex($align: center, $justify: space-between);
      // overflow: hidden;
      border-radius: $pill;
      gap: space(2);

      &::after,
      &::before {
        content: '';
        transition: flex-basis 0.25s ease-out;
        flex-shrink: 0;
        height: 100%;
      }

      &::before {
        flex-basis: v-bind(activeTrackSize);
        background: var(--palette-primary);
      }

      &::after {
        flex-grow: 1;
        background: var(--palette-primary-container);
      }

      @at-root [dir='ltr'] & {
        &::before {
          border-radius: 12px 4px 4px 12px;
        }

        &::after {
          border-radius: 4px 12px 12px 4px;
        }
      }

      @at-root [dir='rtl'] & {
        &::before {
          border-radius: 2px 8px 8px 2px;
        }

        &::after {
          border-radius: 8px 2px 2px 8px;
        }
      }
    }
  }
</style>
