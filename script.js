const $ = s => document.querySelector(s);
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);

const plan = [
  ['Physical environment', 40, 'Location, geology, five physiographic divisions, rivers. Read the summary, then the Himalayas vs Peninsula comparison.'],
  ['Climate, monsoon, vegetation', 45, 'Factors, monsoon mechanism, seasons, El Nino, rainfall variability, forests and policy.'],
  ['Population, migration, settlements', 45, 'Census terms, density, growth, demographic attributes, migration types, rural and urban settlements.'],
  ['Land, water, agriculture, fishing', 45, 'Land use, irrigation, crops and leading states, Green Revolution, fishing problems.'],
  ['Minerals, energy, industries', 30, 'Iron ore, coal, petroleum, power, steel plants, sugar, cotton, industrial regions.'],
  ['Transport, communication, tourism, case studies', 15, 'Modes, ports, GQ, tourism impact, Chhattisgarh, Bengaluru, Haldia.'],
  ['Cards and quiz', 20, 'Flip through all cards once, then take the quiz. Re-read summaries for anything you missed.']
];

const sums = [
 ['1. Physical environment', [
  'India lies between 8°4′N and 37°6′N, and 68°7′E and 97°25′E. The 23°30′N line divides it almost in half. Its position at the head of the Indian Ocean gives trade and cultural links with East Africa, West Asia and South East Asia.',
  'Geology: the Peninsular Plateau is one of the oldest, rigid blocks (Pre-Cambrian, mostly igneous and metamorphic). The Himalayas are young fold mountains, still rising, formed by the Indian plate colliding with Eurasia.',
  'Five divisions: Himalayan complex, Indus-Ganga-Brahmaputra plains, Peninsular Plateau, coastal plains, islands.',
  'Himalayas: three parallel ranges (Greater, Lesser, Outer or Shiwalik) with an orthoclinal structure. Plains: bhabar, tarai, bhangar (old alluvium), khadar (new alluvium).',
  'Western Ghats: continuous wall, high, crossed by passes (Thalghat, Bhorghat, Palghat). Eastern Ghats: broken, lower, cut by rivers. West coast has short, fast rivers and estuaries. East coast has deltas.',
  'Himalayan rivers are perennial, long, youthful, with large catchments and deltas. Peninsular rivers are mostly rain fed, mature, with broad shallow valleys. Cauvery is almost perennial because it gets both monsoons.']],
 ['2. Climate and vegetation', [
  'Factors: latitude, distance from sea, northern mountains, relief, monsoon winds, upper air circulation (jet streams), western disturbances, El Nino and the Southern Oscillation.',
  'Monsoon: summer heating over land creates low pressure, the ITCZ shifts north, and SW winds pull in moist air. The Arabian Sea branch hits the Western Ghats. The Bay of Bengal branch hits Garo, Khasi and Jaintia hills, then runs parallel to the Himalayas.',
  'Seasons: hot dry (Mar to May, loo, Norwesters, mango showers), hot wet (Jun to Sep), retreating monsoon (Oct to Nov), cool dry (Dec to Feb).',
  'Mumbai gets rain mainly Jun to Sep. Chennai gets most rain Oct to Dec from the NE monsoon. Both have an equable temperature.',
  'Rainfall variability is highest in Rajasthan and Gujarat (over 60%), lowest in the NE and Western Ghats. High variability means drought risk, low means flood risk. This is the paradox of Indian rainfall.',
  'Forests: National Forest Policy 1988 aims at 33% forest cover. Social forestry (farm, community, urban), Van Mahotsav, Chipko. CAMPA funds compensatory afforestation.']],
 ['3. Population and settlements', [
  'India holds about 17% of the world population. Index of concentration is the share of a state in national population (Uttar Pradesh highest). Arithmetic density is people per sq km, physiological density is people per sq km of cultivated land.',
  'Growth: 1921 is the "great divide", after which growth accelerated as death rates fell faster than birth rates. 1921 to 1951 is steady growth, 1951 to 1981 is rapid growth, after 1981 growth slows.',
  'Demographic attributes: Kerala has the highest literacy and sex ratio and is furthest in demographic transition. Low female sex ratio is driven by son preference, sex selection and dowry. Marginal workers work less than six months a year.',
  'Migration: push factors (poverty, disaster, conflict) and pull factors (jobs, services). Streams: rural to rural (mainly marriage), rural to urban, urban to urban (advanced stage). Brain drain is loss of skilled people abroad.',
  'Rural settlements: compact, dispersed, linear, circular, star, rectangular. Dispersed in hills, forests and dry areas. Urban: census towns have 5000+ people, 400 per sq km, 75% non farm male workers.',
  'Urban agglomeration is a town with its outgrowths or adjoining towns. Conurbation is merged cities (Delhi, Mumbai). Urban sprawl eats farmland. Slums bring overcrowding, poor sanitation and disease.']],
 ['4. Land, water, agriculture, fishing', [
  'Land use: net sown area, area sown more than once, fallow, culturable waste, forest, land not available for cultivation. Culturable waste is the best category to bring into cultivation. Fragmentation is reduced by consolidation of holdings and cooperative farming.',
  'Irrigation: canals, wells and tube wells, tanks. Drip and sprinkler save water. Overwatering causes waterlogging and soil salinity. Rainwater harvesting recharges groundwater.',
  'Green Revolution (1960s) used HYV seeds, fertiliser and irrigation, mainly for wheat and rice in Punjab, Haryana and western UP. Problems: regional and personal inequality, soil damage. Second Green Revolution stresses sustainability and eco-agriculture.',
  'Crops: rice (West Bengal, UP, Punjab, Andhra Pradesh), wheat (UP, Punjab, Haryana), cotton (Gujarat, Maharashtra), sugarcane (UP, Maharashtra), jute (West Bengal), tea (Assam, grown on slopes for drainage), coffee (Karnataka), groundnut (Gujarat), coconut (Kerala).',
  'Horticulture gains importance from rising incomes, small holdings, export demand and employment.',
  'Fishing is held back by few coastal indentations, seasonal monsoon disruption, poor technology, and weak freezing, canning and transport. Kerala and Andhra Pradesh are key states.']],
 ['5. Minerals, energy, industries', [
  'Iron ore: Odisha, Jharkhand, Chhattisgarh, Karnataka. Mica: Jharkhand. Coal: Jharia and Raniganj. Petroleum: Mumbai High, Assam (Digboi has the oldest refinery).',
  'Power: thermal (coal), hydel, nuclear (Tarapur, Kalpakkam, Kaiga, Narora, Rawatbhata, Kakrapara). Non conventional: solar (Rajasthan, Gujarat), wind (Tamil Nadu), biogas (methane from dung), tidal, geothermal.',
  'Iron and steel: TISCO Jamshedpur (coal from Jharia, water from Subarnarekha), Bhilai, Rourkela, Durgapur, Bokaro, Salem, Visakhapatnam. Mini steel plants are smaller and use scrap.',
  'Sugar: Maharashtra and UP. Cotton textiles: Mumbai, Ahmedabad, Surat. Petrochemicals: Koyali, Vadodara. Refineries: Barauni, Haldia, Digboi, Mumbai, Visakhapatnam.',
  'Raw material oriented industries (steel, sugar) sit near the source. Footloose industries (readymade garments, IT) are not tied to one factor.',
  'Industrial regions: Mumbai-Pune, Hooghly, Bengaluru-Tamil Nadu, Gujarat, Chotanagpur, Visakhapatnam-Guntur, Gurgaon-Delhi-Meerut.']],
 ['6. Transport, tourism, case studies', [
  'Roads reach everywhere and give door to door service. Railways carry bulk goods cheaply over distance. Water transport is cheap and fuel efficient but slow. Air is fast but costly. Pipelines move oil and gas but are inflexible. Roads and railways complement each other.',
  'Golden Quadrilateral links Delhi, Mumbai, Chennai and Kolkata. North-South and East-West corridors cross at Jhansi and Nagpur area. Major ports: Mumbai, Chennai, Kolkata, Kochi, with Haldia built to relieve Kolkata.',
  'Chennai is an artificial harbour. Work is disrupted in Oct and Nov by cyclones. Mughalsarai and Tundla grew as railway junctions.',
  'Mass communication reaches many people (newspaper, TV). Telecommunication links individuals (phone, internet).',
  'Tourism creates jobs, supports handicrafts and builds infrastructure. Costs: pollution, pressure on space, cultural change. Ecotourism is the sustainable answer.',
  'Case studies: Chhattisgarh (mining, silk, farming), Bengaluru (electronics and IT: skilled English speaking workforce, low costs, outsourcing), Haldia (port, industries and hinterland).']]
];

const cards = [
 ['Orthoclinal structure','Himalayas: gentle slope on the south, steep on the north.'],
 ['Bhangar vs khadar','Bhangar is old alluvium, khadar is new alluvium.'],
 ['Index of concentration','State population divided by national population. Highest: Uttar Pradesh.'],
 ['Physiological density','Population per sq km of cultivated land.'],
 ['Marginal worker','Works less than six months in a year.'],
 ['Brain drain','Migration of skilled, educated people to other countries.'],
 ['Which land category should be brought under cultivation?','Culturable waste.'],
 ['Urban sprawl','Unplanned outward spread of a city onto farmland.'],
 ['Conurbation','Merging of adjoining towns and cities into one urban area.'],
 ['Why does Chennai get winter rain?','NE winds pick up moisture over the Bay of Bengal during retreating monsoon.'],
 ['Why is Rajasthan rainfall so variable?','Aravallis lie parallel to the Arabian Sea branch, so it brings little rain.'],
 ['Why are Himalayan rivers called youthful?','They flow over steep slopes in rising mountains and cut deep gorges.'],
 ['Why do east coast rivers form deltas?','Long courses, many tributaries, heavy sediment and broad coastal plains.'],
 ['Why is tea grown on slopes?','Stagnant water harms the roots, slopes give drainage.'],
 ['Footloose industry','Not tied to a raw material or one location, e.g. readymade garments.'],
 ['Why Haldia port?','Built to decongest Kolkata port.'],
 ['Which method fights fragmentation of holdings?','Consolidation of holdings or cooperative farming.'],
 ['Cause of soil salinity','Overwatering and poor drainage.'],
 ['Green Revolution problems','Regional disparity, personal inequality, inter-crop imbalance.'],
 ['Mass vs telecommunication','Mass reaches the public, tele links individuals.']
];



const links = [
 ['Physical features of India (structure, divisions)', yt('ISC Class 12 geography physical features of India'), 'Video search'],
 ['Indian monsoon mechanism', yt('Indian monsoon mechanism explained jet stream El Nino'), 'Video search'],
 ['Rivers of India: Himalayan vs Peninsular', yt('Himalayan rivers vs peninsular rivers class 12'), 'Video search'],
 ['Population, migration, urban settlements', yt('ISC geography class 12 population migration settlements'), 'Video search'],
 ['Green Revolution and Indian agriculture', yt('Green Revolution India explained class 12 geography'), 'Video search'],
 ['Iron and steel industry in India', yt('iron and steel industry India location Jamshedpur Bhilai'), 'Video search'],
 ['Transport: Golden Quadrilateral and ports', yt('Golden Quadrilateral India ports geography'), 'Video search'],
 ['NCERT geography textbooks (free)', 'https://ncert.nic.in/textbook.php', 'Official, matches the syllabus topics closely'],
 ['CISCE sample papers and syllabus', 'https://www.cisce.org', 'Official board site']
];

// Plan with saved progress
const saved = JSON.parse(localStorage.getItem('isc-plan') || '[]');
let clock = 0;
const fmt = m => Math.floor(m/60) + ':' + String(m%60).padStart(2,'0');
plan.forEach((p, i) => {
  const li = document.createElement('li');
  li.innerHTML = `<input type="checkbox" id="p${i}"><label for="p${i}"><b>${p[0]} <span class="tag">${fmt(clock)} to ${fmt(clock+p[1])}</span></b>${p[2]}</label>`;
  clock += p[1];
  const cb = li.querySelector('input');
  cb.checked = saved.includes(i);
  cb.onchange = () => { sync(); };
  $('#planList').appendChild(li);
});
function sync(){
  const done = [...document.querySelectorAll('#planList input')].map((c,i)=>c.checked?i:-1).filter(i=>i>=0);
  try { localStorage.setItem('isc-plan', JSON.stringify(done)); } catch(e){}
  document.querySelectorAll('#planList li').forEach((li,i)=>li.classList.toggle('done', done.includes(i)));
  $('#bar').style.width = (done.length/plan.length*100) + '%';
  $('#progText').textContent = done.length === plan.length ? 'All blocks complete. Well done.' : `${done.length} of ${plan.length} blocks done`;
}
sync();

// Summaries
sums.forEach((s, i) => {
  const d = document.createElement('details');
  if (i === 0) d.open = true;
  d.innerHTML = `<summary>${s[0]}</summary><ul>${s[1].map(t=>`<li>${t}</li>`).join('')}</ul>`;
  $('#sumList').appendChild(d);
});

// Cards
let order = cards.map((_, i) => i), pos = 0, flipped = false;
function showCard(){
  const c = cards[order[pos]];
  $('#cardText').textContent = flipped ? c[1] : c[0];
  $('#card').classList.toggle('back', flipped);
  $('#cardCount').textContent = `${pos+1} / ${cards.length}`;
  $('#prev').disabled = pos === 0;
  $('#next').disabled = pos === cards.length - 1;
}
const flip = () => { flipped = !flipped; showCard(); };
const move = d => { pos = Math.min(cards.length-1, Math.max(0, pos+d)); flipped = false; showCard(); };
$('#card').onclick = flip;
$('#prev').onclick = () => move(-1);
$('#next').onclick = () => move(1);
$('#shuffle').onclick = () => { order.sort(() => Math.random()-.5); pos = 0; flipped = false; showCard(); };
$('#card').onkeydown = e => {
  if (e.key === ' ') { e.preventDefault(); flip(); }
  if (e.key === 'ArrowRight') move(1);
  if (e.key === 'ArrowLeft') move(-1);
};
showCard();

// Quiz
const SET_SIZE = 30;
const qid = q => { let h = 0; for (const c of q[0]) h = (h * 31 + c.charCodeAt(0)) | 0; return 'q' + h; };
let done = {};
try {
  const savedAnswers = JSON.parse(localStorage.getItem('isc-answered') || '{}');
  if (savedAnswers && typeof savedAnswers === 'object' && !Array.isArray(savedAnswers)) {
    done = Object.fromEntries(Object.entries(savedAnswers).map(([id, result]) => [
      id,
      result === 'correct' || result === 'incorrect' ? result : result ? 'answered' : ''
    ]).filter(([, result]) => result));
  }
} catch (e) {}
const saveDone = () => { try { localStorage.setItem('isc-answered', JSON.stringify(done)); } catch (e) {} };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let score = 0, answered = 0, total = 0;

function status(){
  const n = QUESTIONS.filter(q => done[qid(q)]).length;
  const correct = QUESTIONS.filter(q => done[qid(q)] === 'correct').length;
  const incorrect = QUESTIONS.filter(q => done[qid(q)] === 'incorrect').length;
  $('#qStatus').textContent = `${n} of ${QUESTIONS.length} answered · ${correct} correct · ${incorrect} incorrect`;
}
function newSet(){
  const filter = $('#questionFilter').value;
  const pool = QUESTIONS.filter(q => {
    const result = done[qid(q)];
    if (filter === 'unanswered') return !result;
    if (filter === 'incorrect') return result === 'incorrect';
    if (filter === 'incorrect-or-unanswered') return !result || result === 'incorrect';
    if (filter === 'correct') return result === 'correct';
    if (filter === 'answered') return Boolean(result);
    return true;
  });
  renderQuiz(shuffle(pool).slice(0, SET_SIZE));
}
function renderQuiz(set){
  const box = $('#quizBox');
  box.innerHTML = '';
  score = 0; answered = 0; total = set.length;
  status();
  if (!total) { box.innerHTML = '<p>No questions match this filter. Choose another filter or answer more questions.</p>'; return; }
  set.forEach((q, qi) => {
    const idx = q[1].map((_, i) => i);
    if (!q[0].startsWith('Assertion: ')) shuffle(idx);
    const div = document.createElement('div');
    div.className = 'q';
    div.innerHTML = `<p>${qi + 1}. ${q[0]}</p>`;
    idx.forEach(oi => {
      const b = document.createElement('button');
      b.className = 'opt';
      b.textContent = q[1][oi];
      b.onclick = () => {
        div.querySelectorAll('.opt').forEach((x, xi) => { x.disabled = true; if (idx[xi] === q[2]) x.classList.add('ok'); });
        if (oi === q[2]) score++; else b.classList.add('no');
        const e = document.createElement('p');
        e.className = 'expl';
        e.textContent = q[3];
        div.appendChild(e);
        done[qid(q)] = oi === q[2] ? 'correct' : 'incorrect'; saveDone(); status();
        if (++answered === total) finish();
      };
      div.appendChild(b);
    });
    box.appendChild(div);
  });
  const r = document.createElement('div');
  r.id = 'result';
  box.appendChild(r);
}
function finish(){
  const pct = score / total;
  const msg = pct >= .8 ? 'Strong result.' : pct >= .5 ? 'Solid base. Re-read the summaries for the ones you missed.' : 'Good start. Go through the summaries once more, then try a new set.';
  $('#result').innerHTML = `<p><b>${score} / ${total}.</b> ${msg}</p><button id="again">New set</button>`;
  $('#again').onclick = () => { newSet(); $('#quiz').scrollIntoView(); };
}
$('#newSet').onclick = newSet;
$('#resetDone').onclick = () => { done = {}; saveDone(); newSet(); };
newSet();

// Links
links.forEach(l => {
  const li = document.createElement('li');
  li.innerHTML = `<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a><span>${l[2]}</span>`;
  $('#linkList').appendChild(li);
});