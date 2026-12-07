// Must stay the first import: declares Vuetify 4's cascade layer order before any component
// stylesheet is loaded. https://vuetifyjs.com/en/getting-started/upgrade-guide/#layers
import 'vuetify/styles/layers';
import GirderPlugin from './plugins';

export * from './components';
export * from './composables';
export * from './constants';
export * from './utils';

export default GirderPlugin
