export function htmlExample(markup: string, css: string, script = '') {
  return `${markup}\n${script ? `\n<script>\n${script}\n</script>\n` : ''}\n<style>\n${css}\n</style>`;
}
