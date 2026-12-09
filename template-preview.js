(() => {
  'use strict';
  const WHATSAPP = '27677574436';
  const templates = {
    restaurant: {title:'Neighbourhood Kitchen',brand:'THE<br>KITCHEN',address:'neighbourhoodkitchen.co.za',eyebrow:'A LITTLE TASTE OF HOME',headline:'Good food.<br><em>Good people.</em>',copy:'Local flavour, generous plates and a seat waiting for you.',action:'ORDER AHEAD',link:'Explore the menu ↗',symbol:'✳',features:['FRESH DAILY','MADE WITH HEART','PULL IN, DIG IN'],description:'A warm, appetite-led site for restaurants, cafés, takeaways and caterers.',items:['Menu & specials','Booking enquiries','Mobile-first layout'],className:'restaurant'},
    taxi: {title:'Route Connect',brand:'ROUTE<br>CONNECT',address:'routeconnect.co.za',eyebrow:'YOUR CITY. YOUR ROUTE.',headline:'Move the city<br><em>together.</em>',copy:'Clear route information and helpful updates for every passenger.',action:'FIND A ROUTE',link:'Explore routes ↗',symbol:'↗',features:['ROUTE DIRECTORY','RANK INFORMATION','TRAVEL UPDATES'],description:'A practical information hub for taxi associations, shuttle operators and transport businesses.',items:['Route & rank directory','Service updates','Passenger information'],className:'taxi'},
    nightlife: {title:'After Hours',brand:'AFTER<br>HOURS',address:'afterhours.co.za',eyebrow:'DURBAN AFTER DARK',headline:'The night is<br><em>yours.</em>',copy:'Discover the next sound, the next show and the people bringing it to life.',action:'SEE WHAT’S ON',link:'View events ↗',symbol:'♫',features:['EVENT CALENDAR','DJ LINE-UP','TICKETING ENQUIRIES'],description:'A high-energy home for venues, DJs, promoters and nightlife brands.',items:['Events & line-ups','Promoter profiles','Ticketing enquiry flow'],className:'nightlife'},
    property: {title:'New Day Properties',brand:'NEW DAY<br>PROPERTY',address:'newdayproperty.co.za',eyebrow:'FIND YOUR NEXT CHAPTER',headline:'Room to grow.<br><em>Space to belong.</em>',copy:'Thoughtful property listings and a friendly team ready to help you move.',action:'BROWSE HOMES',link:'View properties ↗',symbol:'⌂',features:['PROPERTY LISTINGS','VIEWING REQUESTS','LOCAL EXPERTISE'],description:'A confident, trustworthy website for estate agencies, property managers and home services.',items:['Property listing layouts','Viewing enquiries','Agent & area profiles'],className:'property'},
    fleet: {title:'Fleet Watch',brand:'FLEET<br>WATCH',address:'fleetwatch.co.za',eyebrow:'VISIBILITY FOR EVERY JOURNEY',headline:'Know your<br><em>next move.</em>',copy:'Bring fleet information, service updates and support into one clear experience.',action:'EXPLORE SOLUTIONS',link:'See capabilities ↗',symbol:'◎',features:['FLEET OVERVIEW','SERVICE REQUESTS','OPERATIONS READY'],description:'A polished product experience for fleet, tracking, logistics and vehicle-service providers.',items:['Product capability pages','Lead generation','Dashboard concept preview'],className:'fleet'},
    events: {title:'Live Made',brand:'LIVE<br>MADE',address:'livemade.co.za',eyebrow:'MAKE THE MOMENT MATTER',headline:'Big ideas.<br><em>Built live.</em>',copy:'Showcase the crew, the production and the work behind unforgettable events.',action:'PLAN AN EVENT',link:'Explore production ↗',symbol:'✦',features:['PRODUCTION SERVICES','PROJECT GALLERY','QUOTE REQUESTS'],description:'A visual portfolio and enquiry experience for event producers, stages and creative crews.',items:['Services & production','Project gallery','Quote enquiry flow'],className:'events'}
  };
  const byId = (id) => document.getElementById(id);
  const esc = (value) => encodeURIComponent(value);
  const buttons = [...document.querySelectorAll('.template-choice')];
  function select(key) {
    const item = templates[key] || templates.restaurant;
    buttons.forEach((button) => { const active = button.dataset.template === item.className; button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active)); });
    const demo = byId('site-demo');
    demo.className = `site-demo theme-${item.className}${demo.classList.contains('is-mobile') ? ' is-mobile' : ''}`;
    byId('preview-address').textContent = item.address;
    byId('demo-brand').innerHTML = item.brand;
    byId('demo-eyebrow').textContent = item.eyebrow;
    byId('demo-title').innerHTML = item.headline;
    byId('demo-copy').textContent = item.copy;
    byId('demo-action').textContent = item.action;
    byId('demo-link').textContent = item.link;
    byId('demo-symbol').textContent = item.symbol;
    item.features.forEach((feature, index) => { byId(`demo-feature${index + 1}`).textContent = feature; });
    byId('detail-title').textContent = item.title;
    byId('detail-description').textContent = item.description;
    byId('feature-list').innerHTML = item.items.map((feature) => `<span>${feature}</span>`).join('');
    const message = `Hi AbantuWeb, please quote for a ${item.title} website based on the template preview.`;
    const trial = `Hi AbantuWeb, I would like to ask about a limited demo trial for the ${item.title} website template.`;
    byId('quote-link').href = `https://wa.me/${WHATSAPP}?text=${esc(message)}`;
    byId('trial-link').href = `https://wa.me/${WHATSAPP}?text=${esc(trial)}`;
    const url = new URL(window.location.href); url.searchParams.set('template', key); history.replaceState(null, '', url);
  }
  buttons.forEach((button) => { button.setAttribute('aria-pressed', String(button.classList.contains('is-active'))); button.addEventListener('click', () => select(button.dataset.template)); });
  document.querySelectorAll('.device-button').forEach((button) => button.addEventListener('click', () => {
    const mobile = button.dataset.device === 'mobile'; byId('site-demo').classList.toggle('is-mobile', mobile);
    document.querySelectorAll('.device-button').forEach((item) => { const active = item === button; item.classList.toggle('selected', active); item.setAttribute('aria-pressed', String(active)); });
  }));
  const year = byId('year'); if (year) year.textContent = new Date().getFullYear();
  const requested = new URLSearchParams(location.search).get('template'); select(templates[requested] ? requested : 'restaurant');
})();
