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
          "name": "360° Pulse Rate",
          "page": "360-pulse-rate.html",
          "title": "The same mistake, made again.",
          "title2": "The pattern is not in the training.",
          "lede": "When a capable leader repeats the same decision under pressure, it is not a missing skill. It is a pattern below the level where effort reaches. This work finds it, names it, and rebuilds it.",
          "heroImg": "images/this-week/tw-w02-hero.jpg",
          "mirror": [
                "The same decision, wrong again, under pressure.",
                "A pattern that has survived every course.",
                "Feedback that is heard and not followed.",
                "Knowing what to do and not doing it."
          ],
          "teaser": "The same mistake, made again. The pattern is not in the training.",
          "boxes": [
                {
                      "img": "images/this-week/tw-w02-b1.jpg",
                      "alt": "Sand running through an hourglass",
                      "h": "The repeat",
                      "p": [
                            "When did you last make a decision you knew was wrong, and then make it again? That repeat is not forgetfulness. It is structure."
                      ]
                },
                {
                      "img": "images/this-week/tw-w02-b2.jpg",
                      "alt": "Sunlight sparkling on moving water",
                      "h": "Below effort",
                      "p": [
                            "Training cannot reach it. Frameworks cannot reach it. The pattern works exactly where conscious effort does not."
                      ]
                },
                {
                      "img": "images/this-week/tw-w02-b3.jpg",
                      "alt": "Smooth stones balanced at sunset",
                      "h": "Two halves",
                      "p": [
                            "PULSE finds where leadership momentum breaks. RATE redesigns the inner structure that broke it."
                      ]
                },
                {
                      "img": "images/this-week/tw-w02-b4.jpg",
                      "alt": "A curved library wall of books lit by daylight",
                      "h": "Built on Jung",
                      "p": [
                            "Not adapted from him. Twenty-two years of study, from the first file in 2009."
                      ]
                },
                {
                      "img": "images/this-week/tw-w02-b5.jpg",
                      "alt": "A key in a door lock",
                      "h": "A named block",
                      "p": [
                            "Not a category or a label. The specific block governing how this leader decides, speaks and holds authority."
                      ]
                },
                {
                      "img": "images/this-week/tw-w02-b6.jpg",
                      "alt": "A yellow tape measure and steel rulers on a white surface",
                      "h": "Measured",
                      "p": [
                            "25–50% cognitive potential released at BCG, 2019–2020. A documented return on the engagement cost."
                      ]
                }
          ],
          "read": {
                "title": "Why Industry Is Trapped",
                "href": "blog-why-industry-is-trapped.html",
                "img": "images/blog-why-industry-is-trapped/blog-why-industry-is-trapped-hero.jpg",
                "text": "Why industries fail not from lack of vision but because vision is subordinated to profitability and ego protection."
          },
          "credit": "",
          "heroAlt": "Quiet glass meeting room in bright daylight"
    },
    {
          "name": "Counselling",
          "page": "service-counselling.html",
          "title": "Sometimes a person is not broken.",
          "title2": "They are in pieces.",
          "lede": "One-to-one work for grief, crisis, and the times when a relationship – with another person or with oneself – has come apart in ways that are hard to name.",
          "heroImg": "images/this-week/tw-w03-hero.jpg",
          "mirror": [
                "A grief that does not follow a timeline.",
                "Too much happening at once.",
                "A relationship that has come apart."
          ],
          "teaser": "Sometimes a person is not broken. They are in pieces.",
          "boxes": [
                {
                      "img": "images/this-week/tw-w03-b1.jpg",
                      "alt": "Hands holding a warm cup",
                      "h": "Held, not hurried",
                      "p": [
                            "The counsellor’s role is not to hand the person a completed picture. It is to sit with them while they find which piece goes where – at the pace that is honest for them."
                      ]
                },
                {
                      "img": "images/this-week/tw-w03-b2.jpg",
                      "alt": "Calm water over pale pebbles",
                      "h": "Grief and loss",
                      "p": [
                            "Grief does not respond to being managed. It responds to being witnessed. The counselling creates space for that witnessing, without rushing toward acceptance before the person is ready."
                      ]
                },
                {
                      "img": "images/this-week/tw-w03-b3.jpg",
                      "alt": "Golden mist over hills at sunrise",
                      "h": "Crisis and overwhelm",
                      "p": [
                            "The counselling does not solve the crisis. It gives the person a room in which to be in it without being alone in it."
                      ]
                },
                {
                      "img": "images/this-week/tw-w03-b4.jpg",
                      "alt": "A bowl repaired with gold, in the kintsugi style",
                      "h": "The Kintsugi principle",
                      "p": [
                            "Kintsugi is the Japanese art of repairing broken pottery with gold – not hiding the cracks but honouring them.",
                            "The seams are where the meaning lives."
                      ]
                },
                {
                      "img": "images/this-week/tw-w03-b5.jpg",
                      "alt": "Two women talking in a bright cafe",
                      "h": "What happens",
                      "p": [
                            "No tools, no questionnaires, no homework. Only conversation, presence, and the patience to stay with what is true for as long as it takes."
                      ]
                },
                {
                      "img": "images/this-week/tw-w03-b6.jpg",
                      "alt": "An open door in a white house",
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
          "credit": "",
          "heroAlt": "A sunlit path through trees"
    },
    {
          "name": "Executive Coaching (Bespoke)",
          "page": "bespoke-coaching.html",
          "title": "Leadership quality",
          "title2": "is a business risk.",
          "lede": "The people who most need this work rarely ask for it. A senior leader thinks alone. A new manager has authority and no one to tell them what it is. This is one-to-one work, built around one person.",
          "heroImg": "images/this-week/tw-w04-hero.jpg",
          "mirror": [
                "Nobody around you can hear the truth.",
                "Strong, and quietly very alone.",
                "Promoted last year, still finding your feet.",
                "No place to think aloud without a cost."
          ],
          "teaser": "Leadership quality is a business risk.",
          "boxes": [
                {
                      "img": "images/this-week/tw-w04-b1.jpg",
                      "alt": "Sticky notes on a whiteboard",
                      "h": "Skill is not the gap",
                      "p": [
                            "A leader who is internally stuck absorbs every new skill and changes nothing."
                      ]
                },
                {
                      "img": "images/this-week/tw-w04-b2.jpg",
                      "alt": "A plant by a window with soft curtains",
                      "h": "The invisible layer",
                      "p": [
                            "Identity, pressure, inner dialogue. That is where leadership either changes or does not."
                      ]
                },
                {
                      "img": "images/this-week/tw-w04-b3.jpg",
                      "alt": "An empty armchair in a bright room",
                      "h": "Strategic isolation",
                      "p": [
                            "Senior leaders carry pressure with no safe place to think. That costs more than anyone says."
                      ]
                },
                {
                      "img": "images/this-week/tw-w04-b4.jpg",
                      "alt": "A small team meeting in a bright room",
                      "h": "The new manager",
                      "p": [
                            "Weak feedback breeds silent culture decay long before anyone names it."
                      ]
                },
                {
                      "img": "images/this-week/tw-w04-b5.jpg",
                      "alt": "Two women in a one-to-one conversation on a sofa",
                      "h": "One to one",
                      "p": [
                            "Designed for one leader in one organisation. No template. No session plan reused."
                      ]
                },
                {
                      "img": "images/this-week/tw-w04-b6.jpg",
                      "alt": "A confident professional standing outdoors",
                      "h": "Personally done",
                      "p": [
                            "By Rajneesh. Not a programme that scales by copying."
                      ]
                }
          ],
          "read": {
                "title": "Why Industry Is Trapped",
                "href": "blog-why-industry-is-trapped.html",
                "img": "images/blog-why-industry-is-trapped/blog-why-industry-is-trapped-hero.jpg",
                "text": "Why industries fail not from lack of vision but because vision is subordinated to profitability and ego protection."
          },
          "credit": "",
          "heroAlt": "A bright open office with large windows"
    },
    {
          "name": "Consciousness & Clarity",
          "page": "service-consciousness-clarity.html",
          "title": "The problem you keep trying to fix",
          "title2": "is not the problem.",
          "lede": "Underneath every repeating pattern is a belief that was formed before you knew it was being formed. The work is to find it. Once it is seen clearly, it no longer needs to run the room.",
          "heroImg": "images/this-week/tw-w05-hero.jpg",
          "mirror": [
                "Something keeps happening that you cannot explain by trying harder.",
                "A ceiling you cannot seem to break through.",
                "You understand it well enough to explain it, and it is still there."
          ],
          "teaser": "The problem you keep trying to fix is not the problem.",
          "boxes": [
                {
                      "img": "images/this-week/tw-w05-b1.jpg",
                      "alt": "Sunlight through green branches",
                      "h": "The pattern was the signal",
                      "p": [
                            "A person who understands the belief underneath their repeating pattern does not need to manage the pattern anymore. The pattern was never the problem. It was the signal."
                      ]
                },
                {
                      "img": "images/this-week/tw-w05-b2.jpg",
                      "alt": "An old brass compass on a map",
                      "h": "The driver and the wheel",
                      "p": [
                            "The conscious mind steers. The unconscious mind drives. Changing the intention without changing the belief produces effort without movement."
                      ]
                },
                {
                      "img": "images/this-week/tw-w05-b3.jpg",
                      "alt": "Pebbles under clear water",
                      "h": "One level deeper",
                      "p": [
                            "The conversation does not stay at the level of the symptom. It moves to the belief underneath – gently, specifically, and without judgment about why the belief was formed."
                      ]
                },
                {
                      "img": "images/this-week/tw-w05-b4.jpg",
                      "alt": "Stone steps leading upward",
                      "h": "The fear was never the wall",
                      "p": [
                            "The energy is not the problem. The direction is. And direction changes when the belief underneath it is understood."
                      ]
                },
                {
                      "img": "images/this-week/tw-w05-b5.jpg",
                      "alt": "A sunlit room with plants",
                      "h": "Who it is for",
                      "p": [
                            "Anyone whose inner life is not keeping pace with their outer one. The work does not require a crisis to begin."
                      ]
                },
                {
                      "img": "images/this-week/tw-w05-b6.jpg",
                      "alt": "Sunlight through white curtains",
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
          "credit": "",
          "heroAlt": "A still blue lake at dawn"
    },
    {
          "name": "Personality Profiling",
          "page": "service-personality-profiling.html",
          "title": "What a person cannot say about themselves",
          "title2": "is already written in what they have said.",
          "lede": "A CV, a LinkedIn history and years of writing are a record of what someone chose to show. This work reads the patterns inside it, connects them, and gives them words the person recognises.",
          "heroImg": "images/this-week/tw-pp-1.jpg",
          "mirror": [
                "A CV that reads well and says nothing.",
                "A candidate everyone likes and no one can describe.",
                "Two people on paper who cannot work together.",
                "A hire you cannot explain afterwards."
          ],
          "teaser": "What a person cannot say about themselves is already written in what they have said.",
          "boxes": [
                {
                      "img": "images/this-week/tw-w06-b1.jpg",
                      "alt": "Old airmail envelopes",
                      "h": "Already written",
                      "p": [
                            "Every person has been writing their own profile for years."
                      ]
                },
                {
                      "img": "images/this-week/tw-pp-2.jpg",
                      "alt": "A fountain pen resting on handwritten paper",
                      "h": "Not a test",
                      "p": [
                            "The person does not sit anything. The reading is done on what they have already left in the world."
                      ]
                },
                {
                      "img": "images/this-week/tw-pp-3.jpg",
                      "alt": "An old folded letter with handwriting",
                      "h": "Identify",
                      "p": [
                            "What do they return to, what do they avoid, where do the words soften or sharpen."
                      ]
                },
                {
                      "img": "images/this-week/tw-pp-4.jpg",
                      "alt": "A person writing in a notebook",
                      "h": "Connect",
                      "p": [
                            "Patterns alone suggest. Patterns in relation to each other diagnose."
                      ]
                },
                {
                      "img": "images/this-week/tw-pp-5.jpg",
                      "alt": "An open handwritten journal",
                      "h": "Make them talk",
                      "p": [
                            "A profile the person recognises on first reading and cannot put down on the second."
                      ]
                },
                {
                      "img": "images/this-week/tw-pp-6.jpg",
                      "alt": "An old handwritten letter",
                      "h": "Not for AI",
                      "p": [
                            "AI can polish words. It cannot give shape to the journey behind them."
                      ]
                }
          ],
          "read": {
                "title": "Ego: Accept, Not Eliminate",
                "href": "blog-ego-accept-not-eliminate.html",
                "img": "images/blog-ego-accept-not-eliminate/blog-ego-accept-not-eliminate-hero.jpg",
                "text": "Why ego is structural, not a flaw to overcome – and why elimination is itself an ego project."
          },
          "credit": "",
          "heroAlt": "Handwritten text with shadows across the page"
    },
    {
          "name": "Child Counselling",
          "page": "service-children.html",
          "title": "Your child is not the problem.",
          "title2": "Your child is carrying something.",
          "lede": "What schools call laziness is often suppressed fear. What parents call stubbornness is often pain that has no name yet.",
          "heroImg": "images/this-week/tw-w07-hero.jpg",
          "mirror": [
                "A child who is no longer themselves.",
                "Effort and tutoring go in and the result does not move.",
                "A child who will not speak."
          ],
          "teaser": "Your child is not the problem. Your child is carrying something.",
          "boxes": [
                {
                      "img": "images/this-week/tw-w07-b1.jpg",
                      "alt": "A child reading a book on a bed",
                      "h": "Carrying, not failing",
                      "p": [
                            "A child who is restless, withdrawn, or struggling at school is responding – accurately – to something they do not yet have the language for."
                      ]
                },
                {
                      "img": "images/this-week/tw-w07-b2.jpg",
                      "alt": "Colourful puzzle pieces painted on wood",
                      "h": "Six patterns, one source",
                      "p": [
                            "Addictions and bad habits, persistent subject weakness, fear of speaking, inability to concentrate, a talent not yet landing, a child who is no longer themselves."
                      ]
                },
                {
                      "img": "images/this-week/tw-w07-b3.jpg",
                      "alt": "An open book by a sunny window",
                      "h": "The block is not academic",
                      "p": [
                            "Once the underlying conflict is cleared, the intelligence the child already had becomes accessible again."
                      ]
                },
                {
                      "img": "images/this-week/tw-w07-b4.jpg",
                      "alt": "Three girls sitting together on the grass",
                      "h": "The child is freed, not changed",
                      "p": [
                            "The child is not changed. The child is freed to be who they already are."
                      ]
                },
                {
                      "img": "images/this-week/tw-w07-b5.jpg",
                      "alt": "A parent and child holding hands",
                      "h": "A note for parents",
                      "p": [
                            "You are not the problem. Your child is not the problem. Something is being held that has not yet been heard."
                      ]
                },
                {
                      "img": "images/this-week/tw-w07-b6.jpg",
                      "alt": "Yellow flowers in soft sunlight",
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
          "credit": "",
          "heroAlt": "Children playing in a circle on a green lawn"
    },
    {
          "name": "Corporate Programmes",
          "page": "corporate-programs.html",
          "title": "When leaders are promoted,",
          "title2": "the real work is invisible.",
          "lede": "Technical excellence earns the promotion. What happens inside the leader decides whether they lead. A twelve-week programme for newly promoted leaders, built on personality profiling, group work and one-to-one coaching.",
          "heroImg": "images/this-week/tw-w08-hero.jpg",
          "mirror": [
                "Your best performer is struggling as a leader.",
                "Promoted for the wrong reason.",
                "A polite course that changed nothing.",
                "No one inside can say what needs to be said."
          ],
          "teaser": "When leaders are promoted, the real work is invisible.",
          "boxes": [
                {
                      "img": "images/this-week/tw-w08-b1.jpg",
                      "alt": "Colleagues looking at a laptop together",
                      "h": "The wrong reason",
                      "p": [
                            "Performance does not predict leadership."
                      ]
                },
                {
                      "img": "images/this-week/tw-w08-b2.jpg",
                      "alt": "Sunlight and shadow on a plant by a wall",
                      "h": "Invisible blocks",
                      "p": [
                            "Fear of exposure, trouble trusting, over-control. None of it shows in a review."
                      ]
                },
                {
                      "img": "images/this-week/tw-w08-b3.jpg",
                      "alt": "A wall covered in colourful notes",
                      "h": "Not training",
                      "p": [
                            "Frameworks teach. A blocked leader absorbs them and changes nothing."
                      ]
                },
                {
                      "img": "images/this-week/tw-w08-b4.jpg",
                      "alt": "Colleagues talking at a bright table",
                      "h": "The outsider",
                      "p": [
                            "Your own HR cannot tell a new DGM their style is built on fear. A coach can."
                      ]
                },
                {
                      "img": "images/this-week/tw-w08-b5.jpg",
                      "alt": "A monthly planner and pens",
                      "h": "Twelve weeks",
                      "p": [
                            "Profiling and baseline, application and practice, assessment and report."
                      ]
                },
                {
                      "img": "images/this-week/tw-w08-b6.jpg",
                      "alt": "Charts on a laptop screen",
                      "h": "Measured shift",
                      "p": [
                            "Behaviour measured against baseline, with a final report to the organisation."
                      ]
                }
          ],
          "read": {
                "title": "Why Industry Is Trapped",
                "href": "blog-why-industry-is-trapped.html",
                "img": "images/blog-why-industry-is-trapped/blog-why-industry-is-trapped-hero.jpg",
                "text": "Why industries fail not from lack of vision but because vision is subordinated to profitability and ego protection."
          },
          "credit": "",
          "heroAlt": "A team gathered around a laptop"
    },
    {
          "name": "Addiction Freedom",
          "page": "service-addiction-freedom.html",
          "title": "The addiction is not the problem.",
          "title2": "It is the answer.",
          "lede": "Underneath every addiction – to any substance, behaviour, or excess – is something the heart truly wants and has not been able to reach.",
          "heroImg": "images/this-week/tw-w09-hero.jpg",
          "mirror": [
                "You know the cost, and you still reach for it.",
                "The relief lasts minutes.",
                "Something you want has gone unmet for years."
          ],
          "teaser": "The addiction is not the problem. It is the answer.",
          "boxes": [
                {
                      "img": "images/this-week/tw-w09-b1.jpg",
                      "alt": "Soft light through a window",
                      "h": "An escape, not a weakness",
                      "p": [
                            "They are not ignorant of the cost. They are managing a hurt that is more present to them than the cost is."
                      ]
                },
                {
                      "img": "images/this-week/tw-w09-b2.jpg",
                      "alt": "A desk with coffee and a notebook",
                      "h": "Not only substances",
                      "p": [
                            "Shopping, screens, overwork, approval. The substance changes. The structure is the same: something done in excess to avoid feeling something unfelt."
                      ]
                },
                {
                      "img": "images/this-week/tw-w09-b3.jpg",
                      "alt": "Two women talking in a bright office",
                      "h": "Conversation",
                      "p": [
                            "Finding what the heart truly wants. The want, when found and named, changes the relationship to the escape entirely."
                      ]
                },
                {
                      "img": "images/this-week/tw-w09-b4.jpg",
                      "alt": "A woman reading by a sunny window",
                      "h": "Meditation",
                      "p": [
                            "The fear of the feeling is usually larger than the feeling itself. Meditation builds the capacity to be present to the inner life without needing to flee it."
                      ]
                },
                {
                      "img": "images/this-week/tw-w09-b5.jpg",
                      "alt": "Two people walking through a golden field",
                      "h": "The person does not need to be stronger",
                      "p": [
                            "Willpower applied to an addiction whose root is an unfulfilled want is like holding a door closed against pressure from the other side."
                      ]
                },
                {
                      "img": "images/this-week/tw-w09-b6.jpg",
                      "alt": "Sunbeams through a forest",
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
          "credit": "",
          "heroAlt": "Sunrise over a calm sea"
    },
    {
          "name": "Organisational Health",
          "page": "organisational-health-consulting.html",
          "title": "The third CHRO has just resigned.",
          "title2": "The problem is still here.",
          "lede": "When one leader changes and nothing else does, the leader was never the problem. The system was. This work reads the patterns in the room and changes them.",
          "heroImg": "images/this-week/tw-w10-hero.jpg",
          "mirror": [
                "The same problem under a different name.",
                "Leaders replaced, nothing changed.",
                "Agreed in the meeting, ignored after it.",
                "Something everyone knows and no one says."
          ],
          "teaser": "The third CHRO has just resigned. The problem is still here.",
          "boxes": [
                {
                      "img": "images/this-week/tw-w10-b1.jpg",
                      "alt": "People working in a bright open office",
                      "h": "The faces change",
                      "p": [
                            "The pattern at the operating layer does not."
                      ]
                },
                {
                      "img": "images/this-week/tw-w10-b2.jpg",
                      "alt": "A team in a bright meeting room",
                      "h": "The room, not the leader",
                      "p": [
                            "Who speaks, who defers, what gets agreed and quietly dropped."
                      ]
                },
                {
                      "img": "images/this-week/tw-w10-b3.jpg",
                      "alt": "A tall tree seen from below",
                      "h": "Patterns have sources",
                      "p": [
                            "The personalities in the leadership layer and the incentives built around them."
                      ]
                },
                {
                      "img": "images/this-week/tw-w10-b4.jpg",
                      "alt": "A team working around a long table",
                      "h": "Decision architecture",
                      "p": [
                            "Who actually decides, at what level, with what information. Not the org chart."
                      ]
                },
                {
                      "img": "images/this-week/tw-w10-b5.jpg",
                      "alt": "Stacked stones in warm light",
                      "h": "Leadership coherence",
                      "p": [
                            "Who is aligned, who is in conflict, and the named source of each conflict."
                      ]
                },
                {
                      "img": "images/this-week/tw-w10-b6.jpg",
                      "alt": "A young leaf in the sun",
                      "h": "Ninety days",
                      "p": [
                            "A change plan that can be tested, not a three-year roadmap."
                      ]
                }
          ],
          "read": {
                "title": "Why Industry Is Trapped",
                "href": "blog-why-industry-is-trapped.html",
                "img": "images/blog-why-industry-is-trapped/blog-why-industry-is-trapped-hero.jpg",
                "text": "Why industries fail not from lack of vision but because vision is subordinated to profitability and ego protection."
          },
          "credit": "",
          "heroAlt": "Looking up a tall tree into the sun"
    },
    {
          "name": "Meditation as Medicine",
          "page": "service-zero-state-meditation.html",
          "title": "Meditation",
          "title2": "as medicine.",
          "lede": "A quiet daily practice with real therapeutic effect, taught one to one by Rajneesh. Considerable relief, with consistent practice, in depression, anxiety, chronic pain, addiction, and long-held emotional patterns.",
          "heroImg": "images/this-week/tw-w11-hero.jpg",
          "mirror": [
                "Persistent low mood, an unnamed heaviness.",
                "Chronic low-grade anxiety with no clear cause.",
                "Pain that has not responded to other treatment."
          ],
          "teaser": "Most meditation works with the surface. This works with what the surface is covering.",
          "boxes": [
                {
                      "img": "images/this-week/tw-w11-b1.jpg",
                      "alt": "A calm blue sea and sky",
                      "h": "Beneath the surface",
                      "p": [
                            "Most meditation works with the surface. This works with what the surface is covering."
                      ]
                },
                {
                      "img": "images/this-week/tw-w11-b2.jpg",
                      "alt": "White daisies in soft light",
                      "h": "It is not relaxation",
                      "p": [
                            "It is not relaxation. It is not mindfulness. It is a different practice, with a different effect."
                      ]
                },
                {
                      "img": "images/this-week/tw-w11-b3.jpg",
                      "alt": "Pine trees reflected in a lake at sunset",
                      "h": "The source, not the symptom",
                      "p": [
                            "Working at the level of the signal moves the signal around. Working at the level of the source dissolves the signal entirely."
                      ]
                },
                {
                      "img": "images/this-week/tw-w11-b4.jpg",
                      "alt": "Sunlight over a golden grass field and a quiet hill",
                      "h": "Relief that lasts",
                      "p": [
                            "A relaxation technique gives an hour of calm. With consistent daily work, the underlying material is cleared."
                      ]
                },
                {
                      "img": "images/this-week/tw-w11-b5.jpg",
                      "alt": "Green leaves with soft light",
                      "h": "Where people find relief",
                      "p": [
                            "Depression, anxiety, chronic pain, addiction, anger and reactivity, long-held emotional weather. This is what has been observed, not a clinical promise."
                      ]
                },
                {
                      "img": "images/this-week/tw-w11-b6.jpg",
                      "alt": "Warm light through lace curtains",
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
          "credit": "",
          "heroAlt": "A green hill under a blue sky"
    },
    {
          "name": "Executive Search",
          "page": "service-executive-search.html",
          "title": "The shortlist is not",
          "title2": "a long list with a number attached.",
          "lede": "Five names, each one a serious candidate. The evaluation is done before the list is sent, not in your interview calendar. 300+ placements in India and Dubai.",
          "heroImg": "images/this-week/tw-es-1.jpg",
          "mirror": [
                "Twelve CVs and no clear choice.",
                "A hire that must not be wrong.",
                "Interviews that fill the calendar and close nothing.",
                "A candidate who looked right on paper."
          ],
          "teaser": "The shortlist is not a long list with a number attached.",
          "boxes": [
                {
                      "img": "images/this-week/tw-w12-b1.jpg",
                      "alt": "A meeting around a long table with large windows",
                      "h": "Five, not fifteen",
                      "p": [
                            "Industry shortlists run ten to fifteen names. Most are sourced, not evaluated."
                      ]
                },
                {
                      "img": "images/this-week/tw-es-2.jpg",
                      "alt": "Two men shaking hands in an office",
                      "h": "1 : 5",
                      "p": [
                            "For every five names submitted, one is hired."
                      ]
                },
                {
                      "img": "images/this-week/tw-es-3.jpg",
                      "alt": "The New York skyline at dusk",
                      "h": "300+",
                      "p": [
                            "Strategic placements across India and Dubai."
                      ]
                },
                {
                      "img": "images/this-week/tw-w12-b4.jpg",
                      "alt": "City towers under a blue sky",
                      "h": "Read before submitted",
                      "p": [
                            "At senior level, a personality reading happens before the name goes to you."
                      ]
                },
                {
                      "img": "images/this-week/tw-es-5.jpg",
                      "alt": "A man writing on paper at a desk",
                      "h": "Same-day CVs",
                      "p": [
                            "Speed without turning a person into a keyword match."
                      ]
                },
                {
                      "img": "images/this-week/tw-es-6.jpg",
                      "alt": "A bright meeting room with a round table",
                      "h": "Fit, not a CV match",
                      "p": [
                            "The same profiling lens used in coaching."
                      ]
                }
          ],
          "credit": "",
          "heroAlt": "Two people shaking hands at a business meeting"
    },
    {
          "name": "HR Analytics",
          "page": "service-hr-analytics.html",
          "title": "Most sector data tells you what already happened.",
          "title2": "This one tells you what to do next.",
          "lede": "SIOS, the Sector Intelligence Operating System, is an instrument built to produce decisions, not reports. Built for The Boston Consulting Group, then built further.",
          "heroImg": "images/this-week/tw-w13-hero.jpg",
          "mirror": [
                "A benchmark report read once, filed forever.",
                "Third quartile, and no idea why.",
                "Slides, but no decision.",
                "Compensation data you cannot act on."
          ],
          "teaser": "Sector data that arrives as a report and sits there.",
          "boxes": [
                {
                      "img": "images/this-week/tw-w13-b1.jpg",
                      "alt": "A laptop and notes on a white table",
                      "h": "Report vs system",
                      "p": [
                            "A report is read once. A system is used."
                      ]
                },
                {
                      "img": "images/this-week/tw-w13-b2.jpg",
                      "alt": "A laptop and coffee on a light desk",
                      "h": "So what?",
                      "p": [
                            "Every output is held against that question. If it is not a decision, it is not finished."
                      ]
                },
                {
                      "img": "images/this-week/tw-hra-1.jpg",
                      "alt": "A laptop showing a dashboard",
                      "h": "One source of truth",
                      "p": [
                            "No hardcoded numbers. Every view comes from one master database."
                      ]
                },
                {
                      "img": "images/this-week/tw-w13-b4.jpg",
                      "alt": "A compass on a map",
                      "h": "22 KPI views",
                      "p": [
                            "Nine compensation levels. IT, green energy and mobility."
                      ]
                },
                {
                      "img": "images/this-week/tw-hra-3.jpg",
                      "alt": "City buildings at sunset",
                      "h": "Built for BCG",
                      "p": [
                            "An external brief that went beyond the brief."
                      ]
                },
                {
                      "img": "images/this-week/tw-hra-4.jpg",
                      "alt": "A pressure gauge in a bright room",
                      "h": "Board-grade",
                      "p": [
                            "Translating HR data into what a board can decide on."
                      ]
                }
          ],
          "credit": "",
          "heroAlt": "Hands typing on a laptop with charts"
    },
    {
          "name": "Data Science & Analytics",
          "page": "service-data-science-analytics.html",
          "title": "Data is only worth what",
          "title2": "the person holding it decides to do.",
          "lede": "From sector benchmarking to farmer tools, mutual funds to investment returns, one standard runs through all of it: the decision the data enables. Six live projects.",
          "heroImg": "images/this-week/tw-w14-hero.jpg",
          "mirror": [
                "Plenty of reports, no decisions.",
                "A dashboard nobody opens twice.",
                "Data that is accurate and not useful.",
                "A question that needs an answer by Friday."
          ],
          "teaser": "Too much data, not enough clarity.",
          "boxes": [
                {
                      "img": "images/this-week/tw-w14-b1.jpg",
                      "alt": "A farmer in a green field",
                      "h": "The question",
                      "p": [
                            "Not what the data shows. What will the person do differently because of it."
                      ]
                },
                {
                      "img": "images/this-week/tw-ds-2.jpg",
                      "alt": "A wheat field at sunrise",
                      "h": "Backward from the decision",
                      "p": [
                            "Data architecture, tool and output are built from the answer."
                      ]
                },
                {
                      "img": "images/this-week/tw-ds-3.jpg",
                      "alt": "A notebook on a wooden table",
                      "h": "SIOS",
                      "p": [
                            "22 KPI views, nine compensation levels. Built for BCG, extended into green energy."
                      ]
                },
                {
                      "img": "images/this-week/tw-w14-b4.jpg",
                      "alt": "Harvested fields in warm light",
                      "h": "Seedball",
                      "p": [
                            "A full market tool and report for an emerging agricultural product."
                      ]
                },
                {
                      "img": "images/this-week/tw-ds-5.jpg",
                      "alt": "A river winding through a green valley",
                      "h": "GauVansh",
                      "p": [
                            "A farmer operating system that works on a basic phone in a field."
                      ]
                },
                {
                      "img": "images/this-week/tw-w14-b6.jpg",
                      "alt": "A web analytics chart on a screen",
                      "h": "India MF Engine",
                      "p": [
                            "2,000+ mutual funds tracked, allocation intelligence without a broker in the room."
                      ]
                }
          ],
          "credit": "",
          "heroAlt": "A golden field in morning haze"
    },
    {
          "name": "Market Intelligence",
          "page": "service-market-actionable-intelligence.html",
          "title": "By the time the market tells you,",
          "title2": "it is too late to move first.",
          "lede": "Intelligence that produces a decision before the window closes, not a report that arrives after it. Sold alone or as the answer layer of a data science project.",
          "heroImg": "images/this-week/tw-w15-hero.jpg",
          "mirror": [
                "You heard about it after your competitor did.",
                "A market report that arrived too late.",
                "Enter now, wait, or walk away?",
                "A company you are about to hire from or buy."
          ],
          "teaser": "By the time the market tells you, it is too late to move first.",
          "boxes": [
                {
                      "img": "images/this-week/tw-w15-b1.jpg",
                      "alt": "A hand holding a compass at sunset",
                      "h": "The window is the work",
                      "p": [
                            "A decision made before the window closes."
                      ]
                },
                {
                      "img": "images/this-week/tw-w15-b2.jpg",
                      "alt": "A wooden chess board",
                      "h": "Sector",
                      "p": [
                            "Where the sector is going before it has announced it."
                      ]
                },
                {
                      "img": "images/this-week/tw-w15-b3.jpg",
                      "alt": "A modern glass office building against a pale sky",
                      "h": "Company",
                      "p": [
                            "A reading of one company before you hire from it, buy it or compete with it."
                      ]
                },
                {
                      "img": "images/this-week/tw-mi-4.jpg",
                      "alt": "A pile of old clocks",
                      "h": "Market entry",
                      "p": [
                            "Whether to enter, when, and with what."
                      ]
                },
                {
                      "img": "images/this-week/tw-mi-5.jpg",
                      "alt": "A bridge tower above the clouds",
                      "h": "Investment",
                      "p": [
                            "The real return, the real risk and the question the investment is asking."
                      ]
                },
                {
                      "img": "images/this-week/tw-w15-b6.jpg",
                      "alt": "A city skyline across the water",
                      "h": "Same day",
                      "p": [
                            "A decision you can act on the day you receive it."
                      ]
                }
          ],
          "credit": "",
          "heroAlt": "Boats on calm water at dusk"
    }
  ];
;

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
  if (svc.heroImg) { var hb = $('twHeroBg'); hb.style.backgroundImage = 'url("' + svc.heroImg + '")'; if (svc.heroAlt) { hb.setAttribute('role', 'img'); hb.setAttribute('aria-label', svc.heroAlt); } }

  /* "Does any of this sound familiar?" - quiet recognition lines */
  if (svc.mirror) {
    var m = $('twMirror');
    m.appendChild(el('p', 'tw-mirror-q', 'Does any of this sound familiar?'));
    var lines = el('div', 'tw-mirror-lines' + (svc.mirror.length === 4 ? ' tw-mirror-lines--4' : ''));
    svc.mirror.forEach(function (l, i) { var p = el('p', 'tw-mirror-line', l); p.style.animationDelay = (i * 4) + 's'; lines.appendChild(p); });
    m.appendChild(lines);
  }

  var grid = $('twGrid');
  svc.boxes.forEach(function (b, i) {
    var card = el('article', 'tw-card');
    var bg = el('div', 'tw-bg');
    var img = document.createElement('img');
    img.src = b.img; img.alt = b.alt || ''; img.loading = i < 3 ? 'eager' : 'lazy'; img.width = 800; img.height = 1000;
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
