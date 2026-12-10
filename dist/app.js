const backdrop = new URLSearchParams(location.search).get('background');
const backgroundChoices = ['spires', 'sunset', 'alpine', 'original', 'snowglow', 'snow-sun', 'twilight', 'layers'];
document.body.dataset.background = backgroundChoices.includes(backdrop) ? backdrop : 'layers';
const journey = document.querySelector('.journey');
const sky = document.querySelector('.sky');
const mountain = document.querySelector('.mountain');
const solarLight = document.querySelector('.solar-light');
const dusk = document.querySelector('.dusk');
const nightStars = document.querySelector('.night-stars');
const firstName = document.querySelector('.first-name');
const sceneFade = document.querySelector('.scene-fade');
const portrait = document.querySelector('.portrait');
const hint = document.querySelector('.scroll-hint');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = value => Math.max(0, Math.min(1, value));
let queued = false;
function render(position = scrollY) {
  const y = reduced.matches ? 0 : Math.max(0, Math.min(position, journey.offsetHeight));
  const progress = clamp(y / journey.offsetHeight);
  // Normal page flow, with the original slower background planes.
  sky.style.transform = `translateY(${y * .7}px)`;
  solarLight.style.transform = `translateY(${y * 1.1}px)`;
  mountain.style.transform = `translateY(${y * .55}px)`;
  firstName.style.transform = `translateY(${y * .4}px)`;
  portrait.style.transform = `translateX(-50%) translateY(${y * .1}px)`;
  const nightProgress = clamp((progress - .025) / .5);
  const night = nightProgress * nightProgress * (3 - 2 * nightProgress);
  dusk.style.opacity = String(night * .82);
  nightStars.style.opacity = String(night * .65);
  sceneFade.style.opacity = String(clamp((progress - .15) / .6));
}
function scheduleRender() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(() => { render(); queued = false; });
  }
}
addEventListener('scroll', scheduleRender, {passive:true});
addEventListener('resize', scheduleRender);
reduced.addEventListener('change', scheduleRender);
render();
const navigationLinks = [...document.querySelectorAll('.dock a')];
const sections = navigationLinks.map(link => document.querySelector(link.hash));
function updateNavigation() {
  let active = -1;
  sections.forEach((section, index) => { if (section.getBoundingClientRect().top <= innerHeight * .45) active = index; });
  navigationLinks.forEach((link,index) => { if(index === active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current'); });
}
addEventListener('scroll', updateNavigation, {passive:true});
addEventListener('resize', updateNavigation);
updateNavigation();
if (!reduced.matches) {
  document.body.classList.add('js-motion');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => { if(entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } });
  }, {threshold:.1});
  document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
}

let smoothScroll;
function configureSmoothScroll() {
  smoothScroll?.destroy();
  smoothScroll = undefined;
  if (!reduced.matches && typeof Lenis !== 'undefined') {
    smoothScroll = new Lenis({
      autoRaf: true,
      duration: 1.1,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: {offset: -45}
    });
  }
}
reduced.addEventListener('change', configureSmoothScroll);
configureSmoothScroll();

const projectDataElement = document.querySelector('#project-data');
if (projectDataElement) {
  const projectData = JSON.parse(projectDataElement.textContent);
  const cards = [...document.querySelectorAll('[data-project]')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  const showProjects = document.querySelector('#show-projects');
  const projectCount = document.querySelector('#project-count');
  const dialog = document.querySelector('#project-dialog');
  let category = 'All';
  let expanded = false;
  function updateProjects() {
    let visible = 0;
    cards.forEach(card => {
      const matches = category === 'All' || card.dataset.category === category;
      card.hidden = !matches || (category === 'All' && !expanded && card.dataset.featured !== 'true');
      if (!card.hidden) visible++;
    });
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    showProjects.hidden = category !== 'All';
    showProjects.textContent = expanded ? 'Back to featured projects' : `Browse all ${cards.length} projects`;
    showProjects.setAttribute('aria-expanded', String(expanded));
    projectCount.textContent = category === 'All' ? `${visible} of ${cards.length} projects` : `${visible} project${visible === 1 ? '' : 's'}`;
  }
  filters.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter;
    expanded = false;
    updateProjects();
  }));
  showProjects.addEventListener('click', () => { expanded = !expanded; updateProjects(); });
  cards.forEach(card => card.addEventListener('click', () => {
    const project = projectData.find(item => item.name === card.dataset.project);
    if (!project) return;
    document.querySelector('#project-category').textContent = project.category;
    document.querySelector('#project-title').textContent = project.name;
    document.querySelector('#project-description').textContent = project.description;
    document.querySelector('#project-metric').textContent = project.metric;
    document.querySelector('#project-context').textContent = project.context;
    document.querySelector('#project-tech').textContent = project.tech.join(' · ');
    document.querySelector('#project-link').href = project.url;
    dialog.showModal();
  }));
  updateProjects();
}
