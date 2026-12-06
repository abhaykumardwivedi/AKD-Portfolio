// Copies text. The modern clipboard API needs a secure page and permission, so there is an
// old-fashioned fallback: put the text in a hidden textarea, select it and run the "copy" command.
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const a = document.createElement('textarea');
      a.value = text;
      a.style.cssText = 'position:fixed;left:0;top:0;opacity:0';
      document.body.appendChild(a);
      a.select();
      const ok = document.execCommand('copy');
      a.remove();
      return ok;
    } catch {
      return false;
    }
  }
}
