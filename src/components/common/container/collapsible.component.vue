<template>
  <div ref="container" :class="{ collapsible: true, collapsed }">
    <slot />
  </div>
</template>

<script setup>
  import { watch, ref, onMounted, onBeforeUnmount } from 'vue';

  import { debounce } from '@/utils/debounce.util';

  const props = defineProps({
    collapsed: {
      type: Boolean,
      default: false,
    },
    minHeight: {
      type: Number,
      default: 0,
    },
  });

  const container = ref(null);

  const onCollapseUpdate = (collapsed) => {
    const containerElement = container.value;
    if (containerElement)
      containerElement.style.maxHeight = `${collapsed ? containerElement.scrollHeight : props.minHeight}px`;
  };

  watch(() => props.collapsed, onCollapseUpdate);

  const debouncedOnCollapseUpdate = debounce(() => onCollapseUpdate(props.collapsed));

  onBeforeUnmount(() => {
    window.removeEventListener('resize', debouncedOnCollapseUpdate);
  });

  onMounted(() => {
    window.addEventListener('resize', debouncedOnCollapseUpdate);
    onCollapseUpdate(props.collapsed);
  });
</script>

<style lang="scss" scoped>
  .collapsible {
    overflow: hidden;
    transition: max-height var(--collapsible-container-duration, 0.15s) ease-out;
  }
</style>
