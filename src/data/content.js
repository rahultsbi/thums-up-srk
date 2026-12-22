// Everything list-shaped in the deck lives here, so a deck edit is a one-line change. Slides that read it: main.js.
// Deck: "Thums Up 50 SRK Kochi - Black Red.pptx" (22 Dec), visible slides 1–55. Hidden slides 56–76 are not used.

// The evening at a glance (deck 4, times from the client's feedback, 22 Dec). to: the slide that shows the moment.
export const moments = [
  { time: '19:00 – 19:30', name: 'Arrival', line: 'Creators walk into the venue', to: 'look' },
  { time: '19:30 – 19:40', name: 'Host', line: 'Host sets up the mood & the first act', to: 'host' },
  { time: '19:40 – 20:00', name: 'Act 1', line: 'An act to set the vibe', to: 'reble' },
  { time: '20:00 – 20:20', name: 'Thunderverse VR', line: 'The VR experience: 50 years + the film’s world', to: 'vr' },
  { time: '20:20 – 20:30', name: 'SRK on stage', line: 'SRK and the host interact', to: 'vr', srk: true },
  { time: '20:30 – 21:00', name: 'Creators + SRK', line: 'The creators’ interaction with SRK', to: 'ch-interaction', srk: true },
  { time: '21:00', name: 'Ad film reveal', line: 'The Thums Up ad film, revealed in an immersive experience', to: 'immersive', srk: true },
  { time: '21:10', name: 'Packaging reveal', line: 'With the TCCC official', to: 'packaging', srk: true },
  { time: '21:15', name: 'Creator giveaways', line: 'The TCCC official announces them', to: 'kit', srk: true },
  { time: '21:20', name: 'Closing act', line: 'SRK exits; the closing act begins', to: 'srk-exits' },
  { time: '21:40 onwards', name: 'After party', line: 'The DJ takes over' },
];

// The creator ecosystem (deck 5). n: the cohort size as the deck states it.
export const cohorts = [
  { id: 'reach', n: 14, name: 'Internet reach drivers', who: 'The 14 biggest creators in India', why: 'Scale: they make the drop impossible to miss' },
  { id: 'pop', n: 22, name: 'Pop culture', who: 'Top creators who are relevant with the current trends', why: 'Passion: the loudest, fastest reactions' },
  { id: 'friends', n: 5, name: 'Friends of Thums Up', who: 'Creators who have worked with Thums Up the longest', why: 'Credibility: the brand’s own voices' },
  { id: 'thrill', n: 9, name: 'Thrill seekers', who: 'Action, adventure and fitness creators', why: 'Fit: they carry the brand’s adrenaline' },
];

// Creators in deck order (deck 6–15); followers in millions, as the deck gives them. Photo: /img/cr-<slug of name>.webp.
const c = (cohort, name, handle, followers) => ({ cohort, name, handle, followers });
export const creators = [
  c('reach', 'Nischay Malhan', 'triggeredinsaan', 13.9), c('reach', 'Abhishek Malhan', 'fukrainsaan', 12.9),
  c('reach', 'Prajakta Koli', 'mostlysane', 8.6), c('reach', 'Kusha Kapila', 'kushakapila', 4.4),
  c('reach', 'Anubhav Bassi', 'beabassi', 3.8), c('reach', 'RJ Mahvash', 'rjmahvash', 2.9),
  c('reach', 'Ruhee Dosani', 'ruheedosani', 2.4), c('reach', 'RJ Princy Parikh', 'rjprincyparikh', 1.8),
  c('reach', 'Rida Tharana', 'rida.tharanaa', 1.6), c('reach', 'Karan Sonawane', 'focusedindian', 1.6),
  c('reach', 'Viraj Ghelani', 'virajghelani', 1.4), c('reach', 'Prakhar Gupta', 'prvkhvr', 1.1),
  c('reach', 'Rahul Dua', 'therahuldua', 1), c('reach', 'Sakshi Shivdasani', 'sakshishivdasani', 0.469),

  c('pop', 'Aarush Bhola', 'arushbhola', 4.5), c('pop', 'Abhijit Kain', 'abhijitkain', 3.5),
  c('pop', 'Funcho', 'funcho', 3), c('pop', 'Danny Pandit', 'annyypandit', 2.3),
  c('pop', 'Vishnu Kaushal', 'vishnukaushal', 1.4), c('pop', 'Dharna Durga', 'dharnadurga', 1.2),
  c('pop', 'Agu Stanley', 'agustanley', 1.2), c('pop', 'Niharicka Singh', 'niharickasingh', 1.2),
  c('pop', 'Sharanya Nambiar', 'nambyaar', 1), c('pop', 'Rajat Sood', 'rajatsoodpomedy', 1),
  c('pop', 'Vishakha & Divesh', 'vishakha_divesh', 0.977), c('pop', 'Sameeksha Takke', 'sameekshatakke', 0.797),
  c('pop', 'Srishti Dixit', 'srishtipatch', 0.713), c('pop', 'Aaditya Kulshreshth', 'kullubaaazi', 0.7),
  c('pop', 'Vrushali Jawale', 'vinewali', 0.596), c('pop', 'Agasthya Shah', 'agasthya.shah', 0.487),
  c('pop', 'Srishti Garg', 'srishtigargg', 0.454), c('pop', 'Vriddhi Patwa', 'vriddhipatwa', 0.285),
  c('pop', 'Naina Bee', 'naina.bee', 0.217), c('pop', 'Ansh Chopra', 'anshstagram04', 0.112),

  c('friends', 'Ashish Chanchlani', 'ashishchanchlani', 17.5), c('friends', 'Ranveer Brar', 'ranveer.brar', 4.7),
  c('friends', 'Hanumankind', 'hanumankind', 2.5), c('friends', 'Mumbaiker Nikhil', 'nikkkhil', 1.2),
  c('friends', 'Leo Saqib', '_saqib7', 0.372),

  c('thrill', 'Akash Malhotra', 'wanderwithsky', 2.3), c('thrill', 'Priyanka Kochchar', 'bikewithgirl', 2.1),
  c('thrill', 'Anmol Raina', 'anmolraina', 0.486), c('thrill', 'Vishakha Fulsunge', 'ridergirlvishakha', 0.828),
  c('thrill', 'Prathamesh Maulingkar', 'prathameshmaulingkar', 0.617), c('thrill', 'Sharanya Iyer', 'trulynomadly', 0.513),
  c('thrill', 'Erika Packard', 'erikapackard', 0.37), c('thrill', 'Akshada Patil', 'overlyda', 0.308),
  c('thrill', 'Trevon Dias', 'trevondias', 0.101),
];

// The host options (deck 16)
export const hosts = [
  { name: 'Rohan Joshi', img: 'host-rohan-joshi', followers: 0.925, style: 'Pop-culture satire, corporate panels/keynotes, stage writing' },
  { name: 'Raunaq Rajjani', img: 'host-raunaq-rajjani', followers: 0.247, style: 'Panel/talk-show hosting, crowd work, clean observational comedy' },
];
// Two more options (team, 22 Dec, with photos and counts)
export const hostsMore = [
  { name: 'Sahil Shah', img: 'host-sahil-shah', followers: 0.278, style: 'High-energy hosting, spontaneous crowd work, witty banter, interactive panel discussions and quirky observational comedy' },
  { name: 'Gursimran Khamba', img: 'host-gursimran-khamba', followers: 0.208, style: 'Pop-culture satire, sharp social commentary, panel discussions, witty stage writing and unapologetic humour' },
];

// The Toofani moment: ten creators and what each asks of SRK (deck 36–37, in the order of deck 37)
export const asks = [
  ['Ruhee Dosani', 'Their missed moment with SRK at the Meta event; for example: SRK didn’t hug Ruhee.'],
  ['Aaditya Kulshreshth', 'While shooting this new Thums Up ad, was there a single second where you looked at the stunt director and thought, ‘Bhai, main 25 ka nahi hoon, thoda aaram se’?'],
  ['Sharanya Nambiar', 'Gets SRK to join her in her most iconic and crazy: Saturday dance.'],
  ['Prakhar Gupta', 'SRK answers what he chases after being the biggest Bollywood celebrity at a Thums Up event.'],
  ['Ansh Chopra', 'SRK breaks a bottle on his head during the Thums Up launch.'],
  ['Srishti Garg', 'Recreate an iconic K3G scene but with a Gen Z twist.'],
  ['RJ Princy Parikh', 'Makes SRK join her in a shayari on Thums Up.'],
  ['Agu Stanley', 'What’s the most ridiculous thing you’ve ever done to prove a point?'],
  ['Danny Pandit', 'Asks SRK to give him the most thunderous advice.'],
  ['Vriddhi Patwa', 'Sir, you’ve done almost everything, action, romance, adventure. Is there literally anything you’re actually bad at or are you just flexing on us at this point?'],
];

// Distribution (deck 53 names the pages only). Handles, profile pictures and follower counts are ours, from public
// trackers (instastatistics, Qoruz) on 22 Dec 2026. Clipper pages: the team's picks (22 Dec); pictures and counts from
// the profile screenshots they sent.
const pg = (name, handle, img, followers, yt = false) => ({ name, handle, img, followers, yt });
export const pages = [
  ['Seeding pages', [pg('Log Kya Sochenge', 'log.kya.sochenge', 'log-kya-sochenge', 7.1), pg('Laughter Colours', 'laughtercolours', 'laughter-colours', 4.1), pg('The Indian Sarcasm', 'theindiansarcasm', 'the-indian-sarcasm', 3.5)]],
  ['Pap pages', [pg('Instant Bollywood', 'instantbollywood', 'instant-bollywood', 45.9), pg('Viral Bhayani', 'viralbhayani', 'viral-bhayani', 16), pg('Manav Manglani', 'manav.manglani', 'manav-manglani', 8.6)]],
  ['Clipper pages', [pg('WPF', 'watchperfectfilms', 'wpf', 0.126), pg('Peak Cinema', 'peakcinema.on', 'peak-cinema', 0.107), pg('Thalaiver Version', 'thalaiver_versions', 'thalaiver-versions', 0.226)]],
];

export const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const creatorByName = (name) => creators.find((x) => x.name === name);
export const fmtFollowers = (m) => (m >= 1 ? `${+m.toFixed(1)}M` : `${+(m * 1000).toFixed(1)}K`);
