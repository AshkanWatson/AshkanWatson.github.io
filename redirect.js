/* Counts down, then opens the same page on the new website. */
(() => {
  const SECONDS = 15;
  const SITE = 'https://ashkanwatson.vercel.app';
  const $ = (id) => document.getElementById(id);

  // 404.html answers for every address without its own page; the others say where they lead.
  const { target } = document.body.dataset;
  const path = target ?? location.pathname.replace(/\/(index\.html)?$/, '').replace(/\.html$/, '');
  // Old links such as /work/?project=x are understood by the new website.
  const url = SITE + path + (document.body.hasAttribute('data-plain') ? '' : location.search + location.hash);

  let left = SECONDS;
  let timer;
  const show = () => {
    $('seconds').textContent = left;
    $('ring').style.strokeDashoffset = 100 - (left / SECONDS) * 100;
  };
  const go = () => location.replace(url);
  const tick = () => {
    left -= 1;
    show();
    if (left <= 0) {
      stop();
      go();
    }
  };
  const start = () => {
    clearInterval(timer);
    left = SECONDS;
    show();
    $('status').textContent = `You will be taken there in ${SECONDS} seconds.`;
    $('stop').hidden = false;
    timer = setInterval(tick, 1000);
  };
  const stop = () => clearInterval(timer);

  $('go').href = url;
  $('stop').addEventListener('click', () => {
    stop();
    $('timer').hidden = true;
    $('stop').hidden = true;
    $('status').textContent = 'Stopped. Use the button when you are ready.';
    $('go').focus();
  });
  // Coming back with the Back button shows the page as it was left; begin again unless it was stopped.
  addEventListener('pageshow', (event) => event.persisted && !$('timer').hidden && start());
  start();
})();
