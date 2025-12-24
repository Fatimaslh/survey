<template>
  <div class="album">
    <div
      v-for="(item, index) in albumItems"
      :key="item.id"
      class="album__item"
      :style="item.style"
      :class="{ album__item_static: middleIndex === index }"
    >
      <base-image alt="album-photo" :src="item.src" />
    </div>
  </div>
</template>

<script setup>
  import { computed, ref } from 'vue';

  const props = defineProps({
    items: {
      type: Array,
      required: true,
      validator(value) {
        return value.length <= 5 && !!(value.length % 2);
      },
    },
  });

  const isEffectApplied = ref(false);

  setTimeout(() => (isEffectApplied.value = true), 350);

  const middleIndex = computed(() => Math.floor(props.items.length / 2));

  const BASE_TRANSFORMS = Object.freeze({
    scale: 0.95,
    rotate: 5,
    translateX: 60,
  });

  const getItemStyleByIndex = (index) => {
    const { scale, rotate, translateX } = BASE_TRANSFORMS;

    if (middleIndex.value === index) {
      return '';
    }

    const changeFactor = index > middleIndex.value ? -1 : 1;
    const fromMiddle = Math.abs(middleIndex.value - index);

    const scaleStyle = `scale(${scale})`;
    const rotateStyle = `rotate(${rotate * fromMiddle * -changeFactor}deg)`;
    const translateStyle = `translateX(${translateX * fromMiddle * -changeFactor}%)`;

    const style = `transform: ${scaleStyle} ${rotateStyle} ${translateStyle}; z-index: ${-fromMiddle}; position: absolute; opacity: 1; filter: none`;

    return style;
  };

  const albumItems = computed(() => {
    return props.items.map((item, index) => {
      const itemStyle = getItemStyleByIndex(index);

      return {
        id: index,
        src: item,
        style: isEffectApplied.value ? itemStyle : '',
      };
    });
  });
</script>

<style lang="scss" scoped>
  .album {
    @include flex($align: center);
    user-select: none;

    &__item {
      border: 4px solid var(--palette-surface-container-lowest);
      border-radius: $radius-8x;
      overflow: hidden;
      @include elevation(6);
      width: 176px;
      height: 176px;
      transition: {
        property: transform, opacity, filter;
        duration: 600ms;
        timing-function: ease-out;
      }
      transform-origin: center;
      opacity: 0;
      filter: blur(12px);
      background-color: var(--palette-surface-container-low);

      &_static {
        z-index: 1;
        position: relative;
        opacity: 1;
        filter: none;
      }
    }

    @include media-query(medium) {
      &__item:last-child,
      &__item:first-child {
        display: none;
      }
    }
  }
</style>
