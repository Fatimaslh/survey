import { computed, ref } from 'vue';
import { defineStore } from 'pinia';

import { SUPPORTED_THEMES } from '@/constants/appearance.constant';

const SUPPORTED_THEMES_LIST = Object.values(SUPPORTED_THEMES);

const useAppearanceStore = defineStore(
  'appearance',
  () => {
    // THEME
    const _themeName = ref('');

    const themeName = computed({
      get: () => _themeName.value,
      set: (name) => {
        const isSupported = SUPPORTED_THEMES_LIST.findIndex((theme) => theme.name === name) > -1;
        if (!isSupported) throw new Error(`Unsupported theme ${name}`);

        _themeName.value = name;
        _applyTheme();
        _saveTheme();
      },
    });

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    const systemThemeMode = ref(prefersDark.matches ? 'dark' : 'light');

    const _applyTheme = () => {
      const targetTheme = themeName.value === 'auto' ? systemThemeMode.value : themeName.value;
      document.documentElement.setAttribute('data-theme', targetTheme);
    };

    prefersDark.addEventListener('change', (event) => {
      systemThemeMode.value = event.matches ? 'dark' : 'light';
      if (themeName.value === 'auto') {
        _applyTheme();
      }
    });

    const _saveTheme = () => {
      // TODO: update on server user preferences - call the service [Future]
    };

    const initialize = () => {
      console.log('Initialize');

      if (!themeName.value) {
        _themeName.value = 'auto';
      }

      _applyTheme();
    };

    return {
      _themeName,
      themeName,
      systemThemeMode,
      initialize,
      SUPPORTED_THEMES,
    };
  },
  {
    persist: {
      pick: ['_themeName'],
    },
  },
);

// TODO: find a more global place so every store can have
// special initialize method to get called automatically
const appearanceStore = useAppearanceStore();
appearanceStore.initialize();

export default useAppearanceStore;
