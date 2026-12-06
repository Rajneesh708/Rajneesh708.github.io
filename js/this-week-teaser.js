/* Homepage "This week at MECULS" band.
   Shows the same service as this-week.html. Keep START and the order in step with js/pages/this-week.js. */
(function () {
  'use strict';
  var START = new Date(2026, 11, 7);
  var WEEK_MS = 7 * 24 * 60 * 60 * 1000;
  var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var WEEKS = [
    { name: 'Mind Wellness', t1: 'The mind does not need to be fixed.', t2: 'It needs to be heard.', img: 'images/service-mind-wellness/tw-bright-lake.jpg', alt: 'A calm mountain lake with a clear reflection' },
    { name: 'Counselling', t1: 'Sometimes a person is not broken.', t2: 'They are in pieces.', img: 'images/this-week/tw-meditation-lone-tree.jpg', alt: 'A lone tree against a warm sunrise sky' },
    { name: 'Consciousness & Clarity', t1: 'The problem you keep trying to fix', t2: 'is not the problem.', img: 'images/this-week/tw-consciousness-clarity.jpg', alt: 'A snow mountain reflected in still water' },
    { name: 'Child Counselling', t1: 'Your child is not the problem.', t2: 'Your child is carrying something.', img: 'images/this-week/tw-for-children.jpg', alt: 'Dandelions in a sunlit meadow' },
    { name: 'Addiction Freedom', t1: 'The addiction is not the problem.', t2: 'It is the answer.', img: 'images/this-week/tw-meditation-close.jpg', alt: 'A person sitting quietly in the mountains at sunrise' },
    { name: 'Meditation as Medicine', t1: 'Meditation', t2: 'as medicine.', img: 'images/this-week/tw-close-misty-mountains.jpg', alt: 'Soft morning light over distant mountains' }
  ];
  var weeks = Math.max(0, Math.floor((new Date() - START) / WEEK_MS));
  var w = WEEKS[weeks % WEEKS.length];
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
