<template>
  <div>
    <component :is="currentComponent" v-bind="config" v-model="modelValue" />
  </div>
</template>

<script setup>
  import { computed } from 'vue';

  const props = defineProps({
    type: {
      type: String,
      required: true,
      validator(type) {
        return ['slider', 'singleChoice', 'multipleChoice', 'rating'].includes(type);
      },
    },
    config: {
      type: Object,
      required: true,
    },
  });

  const modelValue = defineModel();

  const SUPPORTED_TYPES = Object.freeze({
    slider: 'slider-input',
    singleChoice: 'radio-group',
    multipleChoice: 'grouped-filter-chip',
    rating: 'rate-input',
  });

  const currentComponent = computed(() => SUPPORTED_TYPES[props.type]);
</script>

<style lang="scss" scoped></style>
