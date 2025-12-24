export const PRESENTATION_ROUTE = Object.freeze({
  name: 'survey',
  path: '/survey',
  component: () => import('@/views/survey/survey.view.vue'),
  meta: {
    title: 'Introduction | Surfey',
    // TODO: it's better to include name in layout property
    layout: 'panel',
    layoutConfig: {
      title: 'Survey',
      actions: [
        {
          iconName: 'routine',
          name: 'themePicker',
        },
        {
          iconName: 'call',
          name: 'contactMe',
        },
      ],
    },
  },
});

export const ROOT_ROUTE = Object.freeze({
  name: 'root',
  path: '/',
  redirect: { name: 'survey' },
});

export const NOT_FOUND_ROUTE = Object.freeze({
  path: '/:pathMatch(.*)*',
  name: 'NotFound',
  redirect: { name: 'survey' },
});

export default { PRESENTATION_ROUTE, ROOT_ROUTE, NOT_FOUND_ROUTE };
