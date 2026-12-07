<script>
import { computed } from 'vue';
import md from 'markdown-it';

export default {
  name: 'GirderMarkdown',
  props: {
    text: { default: '', type: String },
  },

  setup(props) {
    const markdown = computed(() => md({ linkify: true }).render(props.text));
    return {
      markdown,
    }
  },
};
</script>

<template>
  <!-- eslint-disable vue/no-v-html -->
  <div
    class="g-md-viewer"
    v-html="markdown"
  />
  <!-- eslint-enable vue/no-v-html -->
</template>

<style lang="scss">
// Vuetify 4 dropped its global `* { margin: 0; padding: 0 }` reset. Keep rendered markdown
// spaced as it was under Vuetify 3. :where() keeps specificity at zero so the rules below win.
// https://vuetifyjs.com/en/getting-started/upgrade-guide/#css-reset
.g-md-viewer :where(*) {
  margin: 0;
  padding: 0;
}

.g-md-viewer ul {
  padding-left: 20px;
}
</style>
