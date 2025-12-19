<template>
  <div :class="imageClasses">
    <transition :name="transitionName" appear>
      <img v-show="imageVisibility" :src="src" :alt="alt" @load="setLoading(false)" @error="setError" />
    </transition>
    <transition :name="transitionName" appear>
      <div v-if="loadingVisibility" class="image__indicator">
        <base-skeleton :order="order" class="image__indicator-skeleton" variant="rect" />
        <base-icon
          v-if="loadingIcon"
          :icon-name="loadingIcon"
          :variant="loadingIconVariant"
          class="image__indicator-icon"
        />
      </div>
    </transition>
    <base-icon
      v-if="hasError"
      class="image__error-icon"
      :icon-name="errorIcon"
      :style-type="errorIconVariant"
    />
  </div>
</template>

<script setup>
  import { computed, ref } from 'vue';

  const props = defineProps({
    src: String,
    alt: String,
    order: {
      type: Number,
      default: 0,
    },
    hasRevealDelay: {
      type: Boolean,
      default: true,
    },
    transitionName: {
      type: String,
      default: 'fade-blur',
    },
    errorIcon: {
      type: String,
      default: 'broken-image',
    },
    loadingIcon: String,
    loadingIconVariant: {
      type: String,
      default: 'fill',
    },
    errorIconVariant: {
      type: String,
      default: 'outlined',
    },
  });

  const emit = defineEmits(['error']);

  const isLoading = ref(true);
  const setLoading = (value) => {
    const revealDelay = !props.hasRevealDelay ? 1 : (props.order + 1) / 2;
    setTimeout(() => (isLoading.value = value), 150 * revealDelay);
  };

  const hasError = ref(!props.src);
  const setError = () => {
    hasError.value = true;
    emit('error');
  };

  // watch(
  //   () => props.src,
  //   () => {
  //     isLoading.value = true;
  //     hasError.value = !props.src;
  //   },
  // );

  const imageVisibility = computed(() => props.src && !isLoading.value);

  const loadingVisibility = computed(() => !hasError.value && isLoading.value);

  const imageClasses = computed(() => ({
    image: true,
    image_error: hasError.value,
  }));
</script>

<style lang="scss" scoped>
  .image {
    width: 100%;
    height: 100%;
    position: relative;
    @include flex($align: center, $justify: center);

    img {
      width: 100%;
      height: 100%;
      object-fit: var(--base-image-fit, cover);
    }

    &_error {
      background-color: var(--base-image-error-background);
    }

    &__error-icon {
      --base-icon-size: var(--base-image-icon-size, 2rem);
      color: var(--base-image-error-icon-color, --palette-on-surface-variant);
    }

    &__indicator {
      position: absolute;
      @include flex($align: center, $justify: center);
      z-index: 1;
      width: 100%;
      height: 100%;
    }

    &__indicator-skeleton {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
    }

    &__indicator-icon {
      z-index: 1;
      color: var(--palette-on-surface-variant);
      opacity: 0.2;
      --base-icon-size: var(--base-image-icon-size, 2rem);
    }
  }
</style>
