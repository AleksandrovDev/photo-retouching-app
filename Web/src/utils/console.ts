const noop = () => undefined;

// console.debug(process.env.NODE_ENV)
// process.env.NODE_ENV = 'production';
// TODO: Still see console in safari
if (process.env.NODE_ENV === 'production') {
  console.log = () => {}
  console.debug = () => {}
}

export default process.env.NODE_ENV === 'production'
  ? Object.fromEntries(Object.keys(console).map((key) => [key, noop]))
  : console;
