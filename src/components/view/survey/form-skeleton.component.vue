<template>
  <div class="survey-skeleton">
    <base-skeleton class="survey-skeleton__thumb" block :order="1" />
    <div class="survey-skeleton__content">
      <base-skeleton class="survey-skeleton__title" variant="text" :order="2" />
      <base-skeleton class="survey-skeleton__tip" variant="text" :order="3" />
      <div class="survey-skeleton__answer"></div>
      <div class="survey-skeleton__actions">
        <base-skeleton class="survey-skeleton__action_secondary" variant="pill" :order="4" />
        <base-skeleton class="survey-skeleton__action_primary" variant="pill" :order="5" />
      </div>
    </div>
  </div>
</template>

<script setup>
  import BaseSkeleton from '@/components/common/skeleton/base.component.vue';
</script>

<style lang="scss" scoped>
  .survey-skeleton {
    width: 100%;
    max-width: 420px;
    border-radius: $radius-8x;
    overflow: hidden;

    &__thumb {
      height: 240px;
      width: 100%;
      bottom: space(-8);
      position: relative;
      border-radius: $radius-8x $radius-8x 0 0;
    }

    &__content {
      height: 480px;
      @include flex($dir: column, $align: stretch);
      padding: space(6);
      background-color: var(--palette-surface-container-lowest);
      border-radius: $radius-8x;
      z-index: 1;
      position: relative;
    }

    &__title {
      margin-top: space(8);
      height: 32px;
      width: 100%;
    }

    &__tip {
      margin-top: space(2);
      height: 16px;
      width: 50%;
    }

    &__answer {
      flex-grow: 1;
    }

    &__actions {
      @include flex($align: center);
      margin-top: space(6);
      align-self: flex-end;
      @include flex($align: center, $justify: flex-end);
      gap: space(2);
    }

    &__action {
      &_primary {
        --base-skeleton-width: 100px;
        --base-skeleton-height: 40px;
      }

      &_secondary {
        --base-skeleton-width: 40px;
        --base-skeleton-height: 40px;
      }
    }
  }
</style>
