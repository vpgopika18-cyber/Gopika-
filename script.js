// Animate skill bars

const onVisible = (el, cb) => {

  const obs = new IntersectionObserver(entries => {

    entries.forEach(e => { if (e.isIntersecting) { cb(); obs.disconnect(); } });

  }, {threshold: .3});

  obs.observe(el);

};

document.querySelectorAll('.fill').forEach(bar => {

  onVisible(bar, () => {

    const pct = bar.style.getPropertyValue