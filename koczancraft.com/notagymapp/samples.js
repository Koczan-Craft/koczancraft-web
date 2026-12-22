(() => {
  const audio = new Audio();
  let active;
  function reset() {
    active?.classList.remove('playing');
    active = undefined;
  }
  audio.addEventListener('ended', reset);
  document.querySelectorAll('[data-tone]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      audio.pause();
      reset();
      active = link;
      link.classList.add('playing');
      audio.src = link.href;
      audio.play().catch(error => {
        if (error.name === 'AbortError' || active !== link) return;
        reset();
        location.assign(link.href);
      });
    });
  });
})();
