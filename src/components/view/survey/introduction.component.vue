<template>
  <div class="intro">
    <div class="intro__tip tip">
      <base-icon class="tip__thumb" icon-name="wave" style-type="emoji" />
      <p class="tip__label">Surf the Ocean of Opinions</p>
      <div class="tip__border"></div>
    </div>
    <div class="intro__title-wrapper">
      <span class="intro__title">Start Your</span>
      <h1 class="intro__title">
        <span class="intro__title_emphasize">Surfey</span>
        <animated-underline class="intro__title-underline" />
      </h1>
      <span class="intro__title">Journey</span>
    </div>
    <introduction-album class="intro__album" :items="albumItems" />
    <p class="intro__copyright">
      Avatars by
      <a
        class="intro__copyright_link"
        href="https://www.figma.com/community/file/1359232203768969718/cute-cozy-3d-avatars-unipaws"
      >
        Unipaws</a
      >
      (CC BY 4.0)
    </p>
    <p class="intro__desc">
      Surfey is your ultimate ride on the wave of opinions. It makes sharing feedback effortless and fun,
      letting users create and take surveys with ease-turning every question into a smooth journey.
    </p>
    <div class="intro__actions">
      <base-button
        class="intro__action"
        trailing-icon="eyes-look"
        trailing-icon-style-type="emoji"
        variant="filled"
        @click="$emit('action:start')"
      >
        View Survey
      </base-button>
    </div>
  </div>
</template>

<script setup>
  import AnimatedUnderline from '@/assets/illustrations/animated-underline.illustration.vue';
  import IntroductionAlbum from '@/components/view/shared/album.component.vue';

  defineEmits(['action:start']);

  const albumItems = [
    '/images/avatars/female-3.png',
    '/images/avatars/female-1.jpg',
    '/images/avatars/female-2.jpg',
    '/images/avatars/male-2.png',
    '/images/avatars/male-1.png',
  ];
</script>

<style lang="scss" scoped>
  .intro {
    padding-top: space(2);
    @include flex($dir: column, $align: center);

    &__tip {
      margin-bottom: space(8);
    }

    &__title-wrapper {
      @include flex($align: center, $wrap: wrap, $justify: center);
      padding: space(0) space(8) space(5);
    }

    &__title {
      @include typography(display-medium);
      text-align: center;
      font-weight: 600;
      position: relative;

      &_emphasize {
        padding: 0 space(4);
        color: var(--palette-primary);
      }
    }

    &__title-underline {
      position: absolute;
      width: 100%;
      color: var(--palette-primary);
      bottom: space(-5);
      right: 0;
      transform-origin: right;
      transition: {
        property: transform, opacity;
        duration: 500ms;
        timing-function: ease-out;
      }
    }

    @include media-query(medium) {
      &__title_emphasize {
        padding: 0 space(2);
      }

      &__title-underline {
        bottom: 0;
      }
    }

    &__album {
      margin: space(12) 0 space(24);
    }

    &__copyright {
      margin: space(8) auto 0;
      @include typography(label-small);
      color: var(--palette-on-surface-variant);

      &_link {
        color: var(--palette-primary);
        text-decoration: underline;
      }
    }

    &__desc {
      @include typography(body-large);
      color: var(--palette-on-surface-variant);
      text-align: center;
      margin: space(4) auto 0;
      max-width: 680px;
      padding: 0 space(4);
    }

    &__actions {
      margin-top: space(10);
    }

    &__action {
      --base-button-icon-size: 1.75rem;
      --base-button-height: 48px;
    }
  }

  .tip {
    @include typography(body-medium);
    @include flex($align: center);
    gap: space(2);
    background-color: var(--palette-surface-container-lowest);
    padding: space(3) space(4);
    border-radius: $pill;
    position: relative;
    overflow: hidden;

    &__border {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border: 2px solid transparent;
      border-radius: $pill;
      background: linear-gradient(-45deg, #9795f0 0%, #fbc8d4 100%) border-box;
      mask: linear-gradient(#000 0 0) padding-box, linear-gradient(#000 0 0);
      mask-composite: exclude;
    }

    &__label {
      @include text-effect;
    }

    &__thumb {
      flex-shrink: 0;
      --base-icon-size: 1.25rem;
    }
  }
</style>
