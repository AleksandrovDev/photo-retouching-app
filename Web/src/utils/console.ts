const noop = () => undefined;

console.debug(process.env)
// process.env.NODE_ENV = 'production';

export default process.env.NODE_ENV === 'production'
  ? Object.fromEntries(Object.keys(console).map((key) => [key, noop]))
  : console;
