export const SPECKLE_CONFIG = {
  apiUrl: 'https://app.speckle.systems',
  streamUrl:
    process.env.NEXT_PUBLIC_SPECKLE_STREAM_URL ||
    'https://app.speckle.systems/projects/1c1da26189/models/7b5c824e13?embedToken=9cb5e7907550159433b3ae85106e4a6ea77333a46b#embed=%7B%22isEnabled%22%3Atrue%2C%22isTransparent%22%3Afalse%7D',
  options: {
    quality: 'medium',
    keepAlive: false,
    verbose: false
  }
};
