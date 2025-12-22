<template>
  <div class="congrats">
    <base-icon class="congrats__thumb" icon-name="party-celebrate" style-type="emoji" />
    <p class="congrats__title">Congratulations!</p>
    <p class="congrats__desc">You’ve just finished your first ride on the ocean of opinions! 🏄‍♂️🌊</p>
  </div>
</template>

<style lang="scss" scoped>
  .congrats {
    @include flex($dir: column, $align: center);

    &__thumb {
      --base-icon-size: 7rem;
    }

    &__title {
      @include typography(headline-small);
      margin-top: space(8);
    }

    &__desc {
      @include typography(body-medium);
      margin-top: space(3);
      text-align: center;
      color: var(--palette-on-surface-variant);
      padding: 0 space(4);
    }
  }
</style>
