// TODO: use API when it's ready
// Mocked for now

const MOCKED_QUESTIONS = [
  {
    id: 'short-uuid-1',
    thumbnail:
      'https://img.freepik.com/premium-psd/business-man-illustration_1150-58987.jpg?semt=ais_hybrid&w=740&q=80',
    question: 'Hi 👋🏻 How long do you think it will take to answer all 5 questions?',
    tip: "Let's be realistic — it won’t take that long!",
    answerForm: {
      type: 'slider',
      default: 0,
      config: {
        step: 4,
        labels: ['Too Much!', '5 Mins', '10 Mins', '15 Mins'],
      },
    },
  },
  {
    id: 'short-uuid-2',
    thumbnail:
      'https://cdn.dribbble.com/userupload/16128284/file/original-93e82699eb59f1701ca101c01b2b1925.jpg?resize=752x&vertical=center',
    question: 'Are you enjoying Surfey and its beautiful waves along the way?',
    tip: 'Say yes — there’s a magical offer waiting for you 🌊✨',
    answerForm: {
      type: 'singleChoice',
      default: '',
      config: {
        options: [
          {
            label: 'I will never use Surfey again!',
            value: 'never',
            disabled: true,
          },
          {
            label: 'I will use Surfey every day from now on!',
            value: 'everyday',
          },
          {
            label: 'This is my first time, but I like it',
            value: 'firstTime',
          },
        ],
      },
    },
  },
  {
    id: 'short-uuid-3',
    thumbnail:
      'https://img.freepik.com/premium-psd/business-man-illustration_1150-58987.jpg?semt=ais_hybrid&w=740&q=80',
    question: 'What do you like most about Surfey so far?',
    tip: 'You can choose more than one 🌟',
    answerForm: {
      type: 'multipleChoice',
      config: {
        options: [
          {
            value: 'beautiful',
            label: 'Beautiful Design',
            leadingIcon: 'local-florist',
            leadingIconStyleType: 'outlined',
          },
          {
            value: 'superFast',
            label: 'Super Fast',
            leadingIcon: 'bolt',
            leadingIconStyleType: 'outlined',
          },
          {
            value: 'private',
            label: 'Private in Heart',
            leadingIcon: 'shield-with-heart',
            leadingIconStyleType: 'outlined',
          },
          {
            value: 'customizable',
            label: 'Highly Customizable',
            leadingIcon: 'style',
            leadingIconStyleType: 'outlined',
          },
          {
            value: 'easy',
            label: 'Easy to Use',
            leadingIcon: 'settings-accessibility',
            leadingIconStyleType: 'outlined',
          },
          {
            value: 'openSource',
            label: 'Open Source',
            leadingIcon: 'terminal',
            leadingIconStyleType: 'outlined',
          },
          {
            value: 'free',
            label: 'Free Forever',
            leadingIcon: 'cheer',
            leadingIconStyleType: 'outlined',
          },
        ],
      },
    },
  },
  {
    id: 'short-uuid-4',
    thumbnail:
      'https://cdn.dribbble.com/userupload/12310761/file/original-39adf0dc94c05651cd9be8c1e9257141.png?resize=1600x1200',
    question: 'How would you rate your overall experience with Surfey?',
    tip: 'Every wave counts — be honest 🌊',
    answerForm: {
      type: 'rating',
      config: {},
    },
  },
];

const getQuestions = async (surveyId) =>
  new Promise((resolve) => setTimeout(() => resolve(MOCKED_QUESTIONS), 2000));

export default {
  get: getQuestions,
};
