/* This Week at MECULS - DRAFT v3.
   One service per week, chosen by the calendar (no weekly upload needed).
   ORDER lists the services in the order they appear. A service with `boxes` is ready;
   one without is only used for the "Next week" teaser (and the page keeps showing the
   last ready service until its turn is built). Week 1 starts on START.
   Wording is taken from each service's own page. */
(function () {
  'use strict';

  var START = new Date(2026, 11, 7); /* Monday 7 Dec 2026 = week 1 */
  var WEEK_MS = 7 * 24 * 60 * 60 * 1000;
  var SITE = 'https://meculs.com/this-week.html';

  var ORDER = [
    {
      name: 'Mind Wellness',
      page: 'service-mind-wellness.html',
      title: 'The mind does not need to be fixed.',
      title2: 'It needs to be heard.',
      lede: 'When the inner life is given the same attention as the outer one, something shifts – not dramatically, not all at once, but in the direction of a life that feels like it belongs to the person living it.',
      heroImg: 'images/service-mind-wellness/tw-bright-lake.jpg',
      mirror: ['A tiredness that sleep does not fix.', 'A sense of going through the motions.', 'A distance from your own life that is hard to explain.'],
      teaser: 'The mind does not need to be fixed. It needs to be heard.',
      boxes: [
        { img: 'images/service-mind-wellness/tw-sky-mirror.jpg',
          h: 'Heard, not fixed',
          p: ['Two instruments, one person, attended to completely: conversation that goes deep enough to find what is actually happening, and meditation that creates the stillness in which it can settle.'] },
        { img: 'images/service-mind-wellness/tw-warm-tea.jpg',
          h: 'Conversation: what is underneath',
          p: ['The conversation moves below the surface of what you are feeling, toward the belief or pattern producing it.',
              'This is not advice and it is not analysis. It is the act of being genuinely understood – for many people, something they have not yet felt in a room with another person.'] },
        { img: 'images/service-mind-wellness/tw-calm-lake.jpg',
          h: 'Meditation: stillness as practice',
          p: ['Guided, personal, adjusted to what you need that day. The stillness is not an absence of thought. It is a quality of presence in which thoughts can be observed rather than inhabited.',
              'Over time it becomes available in ordinary life – in a meeting, in a difficult moment, in the space between a trigger and a response.'] },
        { img: 'images/service-mind-wellness/tw-lighthouse.jpg',
          h: 'What well really means',
          p: ['Wellness is not a state to be achieved. The person who is well is not the person who never meets difficulty.',
              'It is the person whose relationship with their inner life is honest enough to recognise difficulty early, deep enough to understand it, and steady enough not to be overwhelmed by it.'] },
        { img: 'images/this-week/tw-meditation-who.jpg',
          h: 'Who it is for',
          p: ['Anyone whose inner life is quieter than it deserves to be. No crisis required.',
              'A life can work well on the outside and still carry something heavy inside. This is for the person who knows the difference.'] },
        { img: 'images/service-mind-wellness/tw-reading-room.jpg',
          h: 'When you are ready',
          p: ['No preparation needed. No right way to begin. What you bring is where the session starts.'],
          door: { text: 'Begin a conversation', href: 'begin-conversation.html' } }
      ],
      read: { title: 'A Peaceful Life Is a Reality', href: 'blog-a-peaceful-life-is-a-reality.html',
              img: 'images/blog-a-peaceful-life-is-a-reality/blog-a-peaceful-life-is-a-reality-hero.jpg',
              text: 'Why peace is not the absence of conflict but structural coherence under pressure – and how to build it.' },
      credit: ''
    },
    {
          "name": "Counselling",
          "page": "service-counselling.html",
          "title": "Sometimes a person is not broken.",
          "title2": "They are in pieces.",
          "lede": "One-to-one work for grief, crisis, and the times when a relationship – with another person or with oneself – has come apart in ways that are hard to name.",
          "heroImg": "images/this-week/tw-meditation-lone-tree.jpg",
          "mirror": [
                "A grief that does not follow a timeline.",
                "Too much happening at once.",
                "A relationship that has come apart."
          ],
          "teaser": "Sometimes a person is not broken. They are in pieces.",
          "boxes": [
                {
                      "img": "images/this-week/tw-begin-conversation-hero.jpg",
                      "h": "Held, not hurried",
                      "p": [
                            "The counsellor’s role is not to hand the person a completed picture. It is to sit with them while they find which piece goes where – at the pace that is honest for them."
                      ]
                },
                {
                      "img": "images/this-week/tw-close-still-water.jpg",
                      "h": "Grief and loss",
                      "p": [
                            "Grief does not respond to being managed. It responds to being witnessed. The counselling creates space for that witnessing, without rushing toward acceptance before the person is ready."
                      ]
                },
                {
                      "img": "images/this-week/tw-close-misty-mountains.jpg",
                      "h": "Crisis and overwhelm",
                      "p": [
                            "The counselling does not solve the crisis. It gives the person a room in which to be in it without being alone in it."
                      ]
                },
                {
                      "img": "images/this-week/tw-kintsugi-bowl.jpg",
                      "h": "The Kintsugi principle",
                      "p": [
                            "Kintsugi is the Japanese art of repairing broken pottery with gold – not hiding the cracks but honouring them.",
                            "The seams are where the meaning lives."
                      ]
                },
                {
                      "img": "images/this-week/tw-seedling.jpg",
                      "h": "What happens",
                      "p": [
                            "No tools, no questionnaires, no homework. Only conversation, presence, and the patience to stay with what is true for as long as it takes."
                      ]
                },
                {
                      "img": "images/this-week/tw-waiting-teacup.jpg",
                      "h": "When you are ready",
                      "p": [
                            "The room is already ready. Whoever walks in is the right person."
                      ],
                      "door": {
                            "text": "Begin a conversation",
                            "href": "begin-conversation.html"
                      }
                }
          ],
          "read": {
                "title": "What Do We Stay Alive For: Why Do We Never Get It",
                "href": "blog-what-do-we-stay-alive-for.html",
                "img": "images/this-week/tw-blog-what-do-we-stay-alive-for-hero.jpg",
                "text": "Why purpose is not discovered but already being enacted – and why most questions about meaning are requests for permission, not clarity."
          },
          "credit": ""
    },
    {
          "name": "Consciousness & Clarity",
          "page": "service-consciousness-clarity.html",
          "title": "The problem you keep trying to fix",
          "title2": "is not the problem.",
          "lede": "Underneath every repeating pattern is a belief that was formed before you knew it was being formed. The work is to find it. Once it is seen clearly, it no longer needs to run the room.",
          "heroImg": "images/this-week/tw-consciousness-clarity.jpg",
          "mirror": [
                "Something keeps happening that you cannot explain by trying harder.",
                "A ceiling you cannot seem to break through.",
                "You understand it well enough to explain it, and it is still there."
          ],
          "teaser": "The problem you keep trying to fix is not the problem.",
          "boxes": [
                {
                      "img": "images/this-week/tw-our-work-proof-gmr.jpg",
                      "h": "The pattern was the signal",
                      "p": [
                            "A person who understands the belief underneath their repeating pattern does not need to manage the pattern anymore. The pattern was never the problem. It was the signal."
                      ]
                },
                {
                      "img": "images/this-week/tw-home-hero.jpg",
                      "h": "The driver and the wheel",
                      "p": [
                            "The conscious mind steers. The unconscious mind drives. Changing the intention without changing the belief produces effort without movement."
                      ]
                },
                {
                      "img": "images/this-week/tw-creative-clay-hands.jpg",
                      "h": "One level deeper",
                      "p": [
                            "The conversation does not stay at the level of the symptom. It moves to the belief underneath – gently, specifically, and without judgment about why the belief was formed."
                      ]
                },
                {
                      "img": "images/this-week/tw-home-track-individual.jpg",
                      "h": "The fear was never the wall",
                      "p": [
                            "The energy is not the problem. The direction is. And direction changes when the belief underneath it is understood."
                      ]
                },
                {
                      "img": "images/this-week/tw-org-health-canopy.jpg",
                      "h": "Who it is for",
                      "p": [
                            "Anyone whose inner life is not keeping pace with their outer one. The work does not require a crisis to begin."
                      ]
                },
                {
                      "img": "images/this-week/tw-services-wellness-plate.jpg",
                      "h": "When you are ready",
                      "p": [
                            "There are no tests, no questionnaires, no exercises to complete between sessions. The work is done entirely through conversation."
                      ],
                      "door": {
                            "text": "Begin a conversation",
                            "href": "begin-conversation.html"
                      }
                }
          ],
          "read": {
                "title": "Ego in Self & Others: Accept, Not Eliminate",
                "href": "blog-ego-accept-not-eliminate.html",
                "img": "images/this-week/tw-blog-ego-accept-not-eliminate-hero.jpg",
                "text": "Why ego is structural, not a flaw to overcome – and why elimination is itself an ego project."
          },
          "credit": ""
    },
    {
          "name": "Child Counselling",
          "page": "service-children.html",
          "title": "Your child is not the problem.",
          "title2": "Your child is carrying something.",
          "lede": "What schools call laziness is often suppressed fear. What parents call stubbornness is often pain that has no name yet.",
          "heroImg": "images/this-week/tw-for-children.jpg",
          "mirror": [
                "A child who is no longer themselves.",
                "Effort and tutoring go in and the result does not move.",
                "A child who will not speak."
          ],
          "teaser": "Your child is not the problem. Your child is carrying something.",
          "boxes": [
                {
                      "img": "images/this-week/tw-children-band.jpg",
                      "h": "Carrying, not failing",
                      "p": [
                            "A child who is restless, withdrawn, or struggling at school is responding – accurately – to something they do not yet have the language for."
                      ]
                },
                {
                      "img": "images/this-week/tw-children-next-chapter.jpg",
                      "h": "Six patterns, one source",
                      "p": [
                            "Addictions and bad habits, persistent subject weakness, fear of speaking, inability to concentrate, a talent not yet landing, a child who is no longer themselves."
                      ]
                },
                {
                      "img": "images/this-week/tw-contexts-children.jpg",
                      "h": "The block is not academic",
                      "p": [
                            "Once the underlying conflict is cleared, the intelligence the child already had becomes accessible again."
                      ]
                },
                {
                      "img": "images/this-week/tw-meditation-who.jpg",
                      "h": "The child is freed, not changed",
                      "p": [
                            "The child is not changed. The child is freed to be who they already are."
                      ]
                },
                {
                      "img": "images/this-week/tw-our-work-proof-individual.jpg",
                      "h": "A note for parents",
                      "p": [
                            "You are not the problem. Your child is not the problem. Something is being held that has not yet been heard."
                      ]
                },
                {
                      "img": "images/this-week/tw-seedling.jpg",
                      "h": "When you are ready",
                      "p": [
                            "The first meeting is with the parent. The second is with the child. It costs nothing to begin."
                      ],
                      "door": {
                            "text": "Begin a conversation",
                            "href": "begin-conversation.html"
                      }
                }
          ],
          "read": {
                "title": "Being Busy: The Real Story",
                "href": "blog-being-busy-the-real-story.html",
                "img": "images/this-week/tw-blog-being-busy-the-real-story-hero.jpg",
                "text": "The difference between being busy and being productive – why activity without direction creates the illusion of progress."
          },
          "credit": ""
    },
    {
          "name": "Addiction Freedom",
          "page": "service-addiction-freedom.html",
          "title": "The addiction is not the problem.",
          "title2": "It is the answer.",
          "lede": "Underneath every addiction – to any substance, behaviour, or excess – is something the heart truly wants and has not been able to reach.",
          "heroImg": "images/this-week/tw-meditation-close.jpg",
          "mirror": [
                "You know the cost, and you still reach for it.",
                "The relief lasts minutes.",
                "Something you want has gone unmet for years."
          ],
          "teaser": "The addiction is not the problem. It is the answer.",
          "boxes": [
                {
                      "img": "images/this-week/tw-blog-what-do-we-stay-alive-for-hero.jpg",
                      "h": "An escape, not a weakness",
                      "p": [
                            "They are not ignorant of the cost. They are managing a hurt that is more present to them than the cost is."
                      ]
                },
                {
                      "img": "images/this-week/tw-services-wellness-plate.jpg",
                      "h": "Not only substances",
                      "p": [
                            "Shopping, screens, overwork, approval. The substance changes. The structure is the same: something done in excess to avoid feeling something unfelt."
                      ]
                },
                {
                      "img": "images/this-week/tw-begin-conversation-whatsapp.jpg",
                      "h": "Conversation",
                      "p": [
                            "Finding what the heart truly wants. The want, when found and named, changes the relationship to the escape entirely."
                      ]
                },
                {
                      "img": "images/this-week/tw-meditation-depth.jpg",
                      "h": "Meditation",
                      "p": [
                            "The fear of the feeling is usually larger than the feeling itself. Meditation builds the capacity to be present to the inner life without needing to flee it."
                      ]
                },
                {
                      "img": "images/this-week/tw-home-track-individual.jpg",
                      "h": "The person does not need to be stronger",
                      "p": [
                            "Willpower applied to an addiction whose root is an unfulfilled want is like holding a door closed against pressure from the other side."
                      ]
                },
                {
                      "img": "images/this-week/tw-begin-conversation-hero.jpg",
                      "h": "When you are ready",
                      "p": [
                            "The escape was never the enemy. It was the only door the person could find. This work finds another one."
                      ],
                      "door": {
                            "text": "Begin a conversation",
                            "href": "begin-conversation.html"
                      }
                }
          ],
          "read": {
                "title": "The war no one talks about",
                "href": "blog-the-war-no-one-talks-about.html",
                "img": "images/this-week/tw-meditation-lone-tree.jpg",
                "text": "The quiet war between stated values and actual choices – the specific restlessness most senior leaders carry but rarely name."
          },
          "credit": ""
    },
    {
          "name": "Meditation as Medicine",
          "page": "service-zero-state-meditation.html",
          "title": "Meditation",
          "title2": "as medicine.",
          "lede": "A quiet daily practice with real therapeutic effect, taught one to one by Rajneesh. Considerable relief, with consistent practice, in depression, anxiety, chronic pain, addiction, and long-held emotional patterns.",
          "heroImg": "images/this-week/tw-close-misty-mountains.jpg",
          "mirror": [
                "Persistent low mood, an unnamed heaviness.",
                "Chronic low-grade anxiety with no clear cause.",
                "Pain that has not responded to other treatment."
          ],
          "teaser": "Most meditation works with the surface. This works with what the surface is covering.",
          "boxes": [
                {
                      "img": "images/this-week/tw-close-still-water.jpg",
                      "h": "Beneath the surface",
                      "p": [
                            "Most meditation works with the surface. This works with what the surface is covering."
                      ]
                },
                {
                      "img": "images/this-week/tw-blog-a-peaceful-life-is-a-reality-hero.jpg",
                      "h": "It is not relaxation",
                      "p": [
                            "It is not relaxation. It is not mindfulness. It is a different practice, with a different effect."
                      ]
                },
                {
                      "img": "images/this-week/tw-org-health-canopy.jpg",
                      "h": "The source, not the symptom",
                      "p": [
                            "Working at the level of the signal moves the signal around. Working at the level of the source dissolves the signal entirely."
                      ]
                },
                {
                      "img": "images/this-week/tw-org-health-ancient-tree.jpg",
                      "h": "Relief that lasts",
                      "p": [
                            "A relaxation technique gives an hour of calm. With consistent daily work, the underlying material is cleared."
                      ]
                },
                {
                      "img": "images/this-week/tw-blog-what-do-we-stay-alive-for-related-2.jpg",
                      "h": "Where people find relief",
                      "p": [
                            "Depression, anxiety, chronic pain, addiction, anger and reactivity, long-held emotional weather. This is what has been observed, not a clinical promise."
                      ]
                },
                {
                      "img": "images/this-week/tw-why-meculs-photo-break.jpg",
                      "h": "When you are ready",
                      "p": [
                            "It is taught one to one, from where you are, adjusted to what you actually do with it each day."
                      ],
                      "door": {
                            "text": "Begin a conversation",
                            "href": "begin-conversation.html"
                      }
                }
          ],
          "read": {
                "title": "A Peaceful Life Is a Reality",
                "href": "blog-a-peaceful-life-is-a-reality.html",
                "img": "images/this-week/tw-blog-a-peaceful-life-is-a-reality-hero.jpg",
                "text": "Why peace is not the absence of conflict but structural coherence under pressure – and how to build it."
          },
          "credit": ""
    }
  ];

  var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  function fmt(d) { return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function $(id) { return document.getElementById(id); }

  var now = new Date();
  var weeks = Math.floor((now - START) / WEEK_MS);
  if (weeks < 0) weeks = 0;
  var pv = /[?&]week=(\d+)/.exec(location.search); if (pv) { weeks = parseInt(pv[1], 10) - 1; }   /* preview: this-week.html?week=3 shows week 3 */
  var idx = weeks % ORDER.length;
  var shownIdx = idx;
  while (shownIdx > 0 && !ORDER[shownIdx].boxes) { shownIdx--; }   /* until built, keep the last ready service */
  var svc = ORDER[shownIdx];
  var weekStart = new Date(START.getTime() + weeks * WEEK_MS);
  var nextStart = new Date(weekStart.getTime() + WEEK_MS);
  var nextSvc = ORDER[(idx + 1) % ORDER.length];

  $('twEyebrow').textContent = 'This week at MECULS · Week of ' + fmt(weekStart);
  var t = $('twTitle'); t.textContent = '';
  t.appendChild(el('span', '', svc.title)); t.appendChild(el('span', 'tw-gold', svc.title2));
  $('twLede').textContent = svc.lede;
  var full = $('twFull'); full.textContent = 'Read the full page on ' + svc.name + ' →'; full.setAttribute('href', svc.page);
  if (svc.heroImg) { $('twHeroBg').style.backgroundImage = 'url("' + svc.heroImg + '")'; }

  /* "Does any of this sound familiar?" - quiet recognition lines */
  if (svc.mirror) {
    var m = $('twMirror');
    m.appendChild(el('p', 'tw-mirror-q', 'Does any of this sound familiar?'));
    var lines = el('div', 'tw-mirror-lines');
    svc.mirror.forEach(function (l, i) { var p = el('p', 'tw-mirror-line', l); p.style.animationDelay = (i * 4) + 's'; lines.appendChild(p); });
    m.appendChild(lines);
  }

  var grid = $('twGrid');
  svc.boxes.forEach(function (b, i) {
    var card = el('article', 'tw-card');
    var bg = el('div', 'tw-bg');
    var img = document.createElement('img');
    img.src = b.img; img.alt = ''; img.loading = i < 3 ? 'eager' : 'lazy'; img.width = 800; img.height = 1000;
    bg.appendChild(img);
    card.appendChild(bg);
    card.appendChild(el('div', 'tw-overlay'));
    card.appendChild(el('span', 'tw-num', '0' + (i + 1)));
    var body = el('div', 'tw-content');
    body.appendChild(el('h2', '', b.h));
    b.p.forEach(function (tx) { body.appendChild(el('p', '', tx)); });
    if (b.door) { var a = el('a', 'tw-door', b.door.text + ' →'); a.href = b.door.href; body.appendChild(a); body.appendChild(document.createElement('br')); }
    body.appendChild(el('span', 'tw-bar'));
    card.appendChild(body); grid.appendChild(card);
  });

  /* gentle reveal as each box scrolls into view */
  var cards = grid.querySelectorAll('.tw-card');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('tw-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    cards.forEach(function (c) { io.observe(c); });
  } else { cards.forEach(function (c) { c.classList.add('tw-in'); }); }

  /* READ THIS WEEK - light band, dark text */
  if (svc.read) {
    var band = $('twRead');
    var inner = el('div', 'tw-read-in');
    var fig = el('a', 'tw-read-fig'); fig.href = svc.read.href; fig.setAttribute('aria-hidden', 'true'); fig.tabIndex = -1;
    var ri = document.createElement('img'); ri.src = svc.read.img; ri.alt = ''; ri.loading = 'lazy'; ri.width = 900; ri.height = 700; fig.appendChild(ri);
    var txt = el('div', 'tw-read-txt');
    txt.appendChild(el('p', 'tw-read-eyebrow', 'Read this week'));
    var h = el('h2', 'tw-read-title'); var a2 = el('a', '', svc.read.title); a2.href = svc.read.href; h.appendChild(a2);
    txt.appendChild(h);
    txt.appendChild(el('p', 'tw-read-text', svc.read.text));
    txt.appendChild(el('p', 'tw-read-by', 'An essay by Rajneesh Jain'));
    var btn = el('a', 'tw-btn', 'Read the essay →'); btn.href = svc.read.href; txt.appendChild(btn);
    inner.appendChild(fig); inner.appendChild(txt); band.appendChild(inner);
  }

  /* pass it on - a quiet way for readers to share */
  var share = $('twShare');
  var msg = encodeURIComponent(svc.title + ' ' + svc.title2 + ' – this week at MECULS: ' + SITE);
  share.appendChild(el('p', 'tw-share-q', 'Know someone who would like to read this?'));
  var row = el('div', 'tw-share-row');
  var wa = el('a', 'tw-share-btn', 'Send on WhatsApp'); wa.href = 'https://wa.me/?text=' + msg; wa.target = '_blank'; wa.rel = 'noopener';
  var li2 = el('a', 'tw-share-btn', 'Share on LinkedIn'); li2.href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(SITE); li2.target = '_blank'; li2.rel = 'noopener';
  var cp = el('button', 'tw-share-btn', 'Copy link'); cp.type = 'button';
  cp.addEventListener('click', function () {
    var done = function () { cp.textContent = 'Link copied'; setTimeout(function () { cp.textContent = 'Copy link'; }, 2200); };
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(SITE).then(done, done); } else { done(); }
  });
  row.appendChild(wa); row.appendChild(li2); row.appendChild(cp); share.appendChild(row);

  /* next Monday - a reason to come back */
  if (nextSvc) {
    var nx = $('twNext'); nx.hidden = false;
    var nin = el('div', 'tw-next-in');
    nin.appendChild(el('p', 'tw-next-eyebrow', 'Next Monday · ' + fmt(nextStart)));
    nin.appendChild(el('h2', 'tw-next-name', nextSvc.name));
    nin.appendChild(el('p', 'tw-next-line', '“' + nextSvc.teaser + '”'));
    var nl = el('a', 'tw-next-link', 'Read about ' + nextSvc.name + ' now →'); nl.href = nextSvc.page; nin.appendChild(nl);
    nx.appendChild(nin);
  }

  /* earlier weeks: only weeks that have already happened and are built, newest first */
  var list = $('twEarlierList'), shown = 0;
  for (var w = weeks - 1; w >= 0 && shown < 12; w--) {
    var s = ORDER[w % ORDER.length]; if (!s.boxes) continue;
    var li = el('li'); var link = el('a', '', s.name); link.href = s.page;
    li.appendChild(link); li.appendChild(document.createTextNode(' – week of ' + fmt(new Date(START.getTime() + w * WEEK_MS))));
    list.appendChild(li); shown++;
  }
  if (shown) { $('twEarlier').hidden = false; }

  if (svc.credit) { $('twCredit').textContent = svc.credit; }
})();
