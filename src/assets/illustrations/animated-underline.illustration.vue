<template>
  <svg viewBox="0 0 130 8" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0" style="stop-color: #f9e1e5" />
        <stop offset="25%" style="stop-color: #f4dae3" />
        <stop offset="37.5%" style="stop-color: #f1d2e1" />
        <stop offset="50%" style="stop-color: #ead7e4" />
        <stop offset="62.5%" style="stop-color: #e2d7e6" />
        <stop offset="75%" style="stop-color: #ddd2e5" />
        <stop offset="87.5%" style="stop-color: #d9cee5" />
        <stop offset="100%" style="stop-color: #d5c8e4" />
        <stop offset="100%" style="stop-color: #d2c4e3" />
      </linearGradient>
    </defs>
    <path
      d="M1.5 5.6123C27.9943 3.52106 90.4864 -0.0340648 128.5 2.47543"
      stroke="url(#pathGradient)"
      stroke-width="3"
      stroke-linecap="round"
    />
  </svg>
</template>

<style lang="scss" scoped>
  svg path {
    stroke-dasharray: 150;
    stroke-dashoffset: 150;
    animation: draw-line 950ms forwards 100ms;
    animation-timing-function: cubic-bezier(0.6, -0.28, 0.735, 0.045);
  }

  @keyframes draw-line {
    to {
      stroke-dashoffset: 0;
    }
  }
</style>
