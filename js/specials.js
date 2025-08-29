const specials=[
  'Halo-Halo Happy Hour: 2–5p daily! 🍧',
  'Karaoke Thursdays — book a room 🎤',
  'OPM DJ Fridays • Pulutan + San Miguel 🍻'
];
let i=0;
const txt=document.getElementById('specials-text');
if(txt){
  setInterval(()=>{
    i=(i+1)%specials.length;
    txt.textContent=specials[i];
  },4000);
}
