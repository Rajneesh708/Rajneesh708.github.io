/* Homepage "This week at MECULS" band.
   Shows the same service as this-week.html. Keep START and the order in step with js/pages/this-week.js. */
(function () {
  'use strict';
  var START = new Date(2026, 11, 7);
  var WEEK_MS = 7 * 24 * 60 * 60 * 1000;
  var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var WEEKS = [
    { name: 'Mind Wellness', t1: 'The mind does not need to be fixed.', t2: 'It needs to be heard.', img: 'images/service-mind-wellness/tw-bright-lake.jpg', alt: 'A calm mountain lake with a clear reflection' },
    { name: '360° Pulse Rate', t1: 'The same mistake, made again.', t2: 'The pattern is not in the training.', img: 'images/360-pulse-rate/360-pulse-rate-pressure.jpg', alt: 'An empty boardroom with chairs around a long table' },
    { name: 'Counselling', t1: 'Sometimes a person is not broken.', t2: 'They are in pieces.', img: 'images/this-week/tw-meditation-lone-tree.jpg', alt: 'A lone tree against a warm sunrise sky' },
    { name: 'Executive Coaching (Bespoke)', t1: 'Leadership quality', t2: 'is a business risk.', img: 'images/bespoke-coaching/bespoke-coaching-isolation.jpg', alt: 'A desk and chair lit by a single lamp in a dark room' },
    { name: 'Consciousness & Clarity', t1: 'The problem you keep trying to fix', t2: 'is not the problem.', img: 'images/this-week/tw-consciousness-clarity.jpg', alt: 'A snow mountain reflected in still water' },
    { name: 'Personality Profiling', t1: 'What a person cannot say about themselves', t2: 'is already written in what they have said.', img: 'images/this-week/tw-pp-1.jpg', alt: 'Handwriting on paper' },
    { name: 'Child Counselling', t1: 'Your child is not the problem.', t2: 'Your child is carrying something.', img: 'images/this-week/tw-for-children.jpg', alt: 'Dandelions in a sunlit meadow' },
    { name: 'Corporate Programmes', t1: 'When leaders are promoted,', t2: 'the real work is invisible.', img: 'images/executive-golden-strategy-meeting.jpg', alt: 'A team around a table looking at sticky notes on a wall' },
    { name: 'Addiction Freedom', t1: 'The addiction is not the problem.', t2: 'It is the answer.', img: 'images/this-week/tw-meditation-close.jpg', alt: 'A person sitting quietly in the mountains at sunrise' },
    { name: 'Organisational Health', t1: 'The third CHRO has just resigned.', t2: 'The problem is still here.', img: 'images/organisational-health-consulting/org-health-ancient-tree.jpg', alt: 'Sunlight through an old moss-covered tree' },
    { name: 'Meditation as Medicine', t1: 'Meditation', t2: 'as medicine.', img: 'images/this-week/tw-close-misty-mountains.jpg', alt: 'Soft morning light over distant mountains' },
    { name: 'Executive Search', t1: 'The shortlist is not', t2: 'a long list with a number attached.', img: 'images/this-week/tw-es-1.jpg', alt: 'Two people shaking hands at a business meeting' },
    { name: 'HR Analytics', t1: 'Most sector data tells you what already happened.', t2: 'This one tells you what to do next.', img: 'images/service-hr-analytics/service-hr-analytics-instrument.jpg', alt: 'An instrument dial' },
    { name: 'Data Science & Analytics', t1: 'Data is only worth what', t2: 'the person holding it decides to do.', img: 'images/this-week/tw-ds-2.jpg', alt: 'A wheat field at sunrise' },
    { name: 'Market Intelligence', t1: 'By the time the market tells you,', t2: 'it is too late to move first.', img: 'images/this-week/tw-mi-1.jpg', alt: 'A harbour at dusk with still water' }
  ];
  var weeks = Math.max(0, Math.floor((new Date() - START) / WEEK_MS));
  var wi = weeks % WEEKS.length;
  while (wi > 0 && !WEEKS[wi].img) { wi--; }   /* services still waiting for photos: keep showing the last ready one */
  var w = WEEKS[wi];
  var ws = new Date(START.getTime() + weeks * WEEK_MS);
  function $(id) { return document.getElementById(id); }
  if (!$('hwTitle')) { return; }
  $('hwLabel').textContent = 'This week at MECULS · ' + w.name;
  var title = $('hwTitle'); title.textContent = w.t1 + ' ';
  var em = document.createElement('em'); em.textContent = w.t2; title.appendChild(em);
  $('hwText').textContent = 'Week of ' + ws.getDate() + ' ' + MONTHS[ws.getMonth()] + '. A new service every Monday, in six short boxes. Take a look when you have a few minutes.';
  $('hwBtn').textContent = 'See this week';
  $('hwImg').src = w.img; $('hwImg').alt = w.alt;
  $('hwFig').hidden = false;
  $('hwFig').removeAttribute('aria-hidden'); $('hwFig').removeAttribute('tabindex');
  $('hwFig').setAttribute('aria-label', 'This week at MECULS: ' + w.name);
})();
