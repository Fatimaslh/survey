<template>
  <div class="album">
    <div v-for="item in albumItems" :key="item.id" class="album__item" :style="item.style">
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
      return 'z-index: 1; position: relative';
    }

    const changeFactor = index > middleIndex.value ? -1 : 1;
    const fromMiddle = Math.abs(middleIndex.value - index);

    const scaleStyle = `scale(${scale})`;
    const rotateStyle = `rotate(${rotate * fromMiddle * -changeFactor}deg)`;
    const translateStyle = `translateX(${translateX * fromMiddle * -changeFactor}%)`;

    const style = `transform: ${scaleStyle} ${rotateStyle} ${translateStyle}; z-index: ${-fromMiddle}; position: absolute`;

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
      border-radius: $radius-3x;
      overflow: hidden;
      @include elevation(6);
      width: 100%;
      max-width: 176px;
      height: 176px;
      transition: transform 450ms ease-out;
      transform-origin: center;
    }
  }
</style>
