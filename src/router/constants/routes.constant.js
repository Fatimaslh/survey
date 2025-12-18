export const PRESENTATION_ROUTE = Object.freeze({
  name: 'survey',
  path: '/survey',
  component: () => import('@/views/survey/survey.view.vue'),
  meta: {
    title: 'Survey | Surfey',
    // TODO: it's better to include name in layout property
    layout: 'panel',
    layoutConfig: {
      title: 'Survey',
      actions: [
        {
          iconName: 'routine',
          name: 'toggleTheme',
        },
      ],
    },
  },
});

export const PLAYGROUND_ROUTE = Object.freeze({
  name: 'playground',
  path: '/playground',
  component: () => import('@/views/playground/playground-view.vue'),
  meta: {
    title: 'Playground | Surfey',
  },
});

export const ROOT_ROUTE = Object.freeze({
  name: 'root',
  path: '/',
  redirect: { name: 'presentation' },
});

export default { PRESENTATION_ROUTE, PLAYGROUND_ROUTE, ROOT_ROUTE };
