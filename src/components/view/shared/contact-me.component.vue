<template>
  <div class="contact">
    <div class="contact__cover">
      <div class="contact__avatar">
        <base-image alt="avatar" src="/images/avatars/female-4.jpg" />
      </div>
    </div>
    <div class="contact__card">
      <p class="contact__name">Fatemeh Salehi</p>
      <p class="contact__position">Front-End Developer</p>
    </div>
    <ul class="contact__info">
      <li v-for="information in contactInformation" :key="information.key" class="contact-item">
        <div class="contact-item__title">
          <base-icon
            class="contact-item__thumb"
            :icon-name="information.icon?.name"
            :style-type="information.icon?.styleType"
          />
          <span>{{ information.title }}</span>
        </div>
        <a :href="information.link" :target="information.linkTarget" class="contact-item__value">
          {{ information.value }}
        </a>
      </li>
    </ul>
  </div>
</template>

<script setup>
  const contactInformation = Object.freeze([
    {
      key: 'email',
      title: 'Email',
      value: 'fatemehslh20@gmail.com',
      icon: {
        name: 'mail',
        styleType: 'filled',
      },
      link: 'mailto:fatemehslh20@gmail.com',
      linkTarget: '_self',
    },
    {
      key: 'github',
      title: 'GitHub',
      value: 'Fatimaslh',
      icon: {
        name: 'github',
        styleType: 'filled',
      },
      link: 'https://github.com/Fatimaslh',
      linkTarget: '_blank',
    },
    {
      key: 'linkedin',
      title: 'LinkedIn',
      value: 'Fatemeh Salehi',
      icon: {
        name: 'linked-in',
        styleType: 'filled',
      },
      link: 'https://www.linkedin.com/in/fatemeh-salehii/',
      linkTarget: '_blank',
    },
    {
      key: 'source',
      title: 'source',
      value: 'Surfey',
      icon: {
        name: 'terminal',
        styleType: 'outlined',
      },
      link: 'https://github.com/Fatimaslh/survey',
      linkTarget: '_blank',
    },
  ]);
</script>

<style lang="scss" scoped>
  @use 'sass:math';

  .contact {
    $avatar-size: 84px;
    padding: space(2);

    &__cover {
      border-radius: $radius-5x;
      background-image: linear-gradient(-225deg, #5d9fff 0%, #b8dcff 48%, #6bbbff 100%);
      margin-bottom: math.div($avatar-size, 2);
    }

    &__avatar {
      width: $avatar-size;
      height: $avatar-size;
      border-radius: $circle;
      overflow: hidden;
      margin: 0 space(5);
      transform: translateY(50%);
      border: 4px solid var(--palette-surface-container-high);
    }

    &__card {
      padding: space(3) space(6);
    }

    &__name {
      @include typography(title-large);
      color: var(--palette-on-surface);
    }

    &__position {
      @include typography(label-medium);
      color: var(--palette-on-surface-variant);
      margin-top: space(1);
    }

    &__info {
      padding: space(4) space(1) space(2);
    }
  }

  .contact-item {
    @include flex($align: center);
    padding: space(1) space(2);

    &__title {
      @include flex($align: center);
      gap: space(2);
      @include typography(label-medium);
      color: var(--palette-on-surface-variant);
      flex-basis: 100px;
      opacity: 0.78;
    }

    &__thumb {
      --base-icon-size: 1.25rem;
    }

    &__value {
      @include typography(label-large);
      color: var(--palette-on-surface);
      text-decoration: none;
      flex-grow: 1;
      padding: space(1) space(2);
      border-radius: $radius-2x;
      transition: {
        property: background-color, padding;
        duration: 150ms;
        timing-function: ease-out;
      }

      &:hover {
        background-color: var(--palette-surface-container);
        padding: space(1) space(4);
      }
    }
  }
</style>
