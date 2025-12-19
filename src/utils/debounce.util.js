export const debounce = (callback, durationInMillisecond = 500) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => callback(...args), durationInMillisecond);
  };
};

export default { debounce };
