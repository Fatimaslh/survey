<template>
  <div class="group">
    <filter-chip v-for="chip in chips" :key="chip.value" v-bind="chip" @click="updateModelValue(chip)" />
  </div>
</template>

<script setup>
  import { computed } from 'vue';

  const props = defineProps({
    modelValue: {
      type: Array,
    },
    options: {
      type: Array,
      required: true,
      validator: (options) => options.every((option) => 'label' in option && 'value' in option),
    },
  });

  const emit = defineEmits(['update:modelValue']);

  const updateModelValue = (chip) => {
    const values = [...(props.modelValue ?? [])];

    if (!chip.isSelected) {
      values.push(chip.value);
    } else {
      const chipValueIndex = props.modelValue?.findIndex((value) => value === chip.value) ?? -1;

      if (chipValueIndex > -1) {
        values.splice(chipValueIndex, 1);
      }
    }

    emit('update:modelValue', values.length ? values : null);
  };

  const chips = computed(() =>
    props.options.map(({ label, ...restOfOption }) => {
      const isSelected = props.modelValue?.includes(restOfOption.value);

      return {
        ...restOfOption,
        labelText: label,
        isSelected,
      };
    }),
  );
</script>

<style lang="scss" scoped>
  .group {
    @include flex($wrap: wrap);
    gap: space(2);
  }
</style>
