// Must stay the first import: declares Vuetify 4's cascade layer order before any component
// stylesheet is loaded. https://vuetifyjs.com/en/getting-started/upgrade-guide/#layers
import 'vuetify/styles/layers';
import { createApp } from 'vue';
import App from './App.vue';

import GirderPlugin from '@/';

const app = createApp(App)

app.use(GirderPlugin, {
    girder: {apiRoot: import.meta.env.VITE_API_ROOT},
    // useEventSource for Girder 3; useWebSocket for Girder 5
    notifications: {useEventSource: true},
    components: true,
})
app.mount('#app')
