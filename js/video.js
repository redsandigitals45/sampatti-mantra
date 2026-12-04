// YouTube videos and social media links. Values come from config.js
const videoUrl = () => `https://www.youtube-nocookie.com/embed/${CONFIG.videoId}?autoplay=1`;

// Video that plays inside the page (Media Centre)
$$('[data-inline]').forEach(button => {
  button.onclick = () => {
    if (!CONFIG.videoId) return toast('Coming soon');
    const player = document.createElement('iframe');
    player.src = videoUrl();
    player.title = 'Featured Sampatti Mantra video';
    player.allow = 'autoplay; encrypted-media; picture-in-picture';
    player.allowFullscreen = true;
    button.replaceWith(player);
    player.focus();
  };
});

// Video that plays in a popup (Home, Videos)
const dialog = $('dialog');
const dialogFrame = $('dialog iframe');

$$('[data-video]').forEach(button => {
  button.onclick = () => {
    if (!CONFIG.videoId) return toast('Coming soon');
    dialogFrame.src = videoUrl();
    dialog.showModal();
  };
});

$('dialog button').onclick = () => dialog.close();
dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
dialog.onclose = () => dialogFrame.removeAttribute('src');

// Social media cards
$$('[data-link]').forEach(card => {
  card.onclick = () => {
    const url = CONFIG[card.dataset.link];
    url ? open(url, '_blank', 'noopener') : toast('Coming soon');
  };
});
