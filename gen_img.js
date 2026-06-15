const key = 'sk-e5suO9mpNPvovlJsJRMB6b63ZXfWalGBOfrOPeJsId2iBptX';
const base = 'https://ai.leihuo.netease.com';
const fs = require('fs');

const prompt = `Create a cute mascot character design: "Jelly Bangboo" — a small round robot-like creature with a semi-transparent jelly body in mint green color. 

Key features:
- Round, compact body shape like a chibi robot (similar to ZZZ's Bangboo)
- Large expressive eyes with visible irises (not mechanical goggles, natural cute eyes)
- Body is translucent jelly material — you can partially see through it, with subtle internal light refraction
- Smooth glossy surface with soft highlights
- Tiny stubby arms and legs
- Simple cute face with a happy smile
- A small subtle mechanical detail or collar hinting it's partly a robot

Style: Game concept art, clean 2D digital illustration on soft pastel gradient background (light green to pale pink), visible character sheet style with the character centered.`;

fetch(base + '/v1/chat/completions', {
  method: 'POST',
  headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json' },
  body: JSON.stringify({
    model: 'gemini-3-pro-image-preview',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 4096
  })
}).then(r => r.json()).then(data => {
  let content = data.choices[0].message.content;
  let m = content.match(/!\[.*?\]\((data:image\/[^;]+;base64,[^)]+)\)/);
  if (m) {
    let b64 = m[1].replace(/^data:image\/[^;]+;base64,/, '');
    fs.writeFileSync('C:/Users/huangwenjie09/.openclaw/workspace/jelly_bangboo_v2.png', Buffer.from(b64, 'base64'));
    console.log('OK size=' + b64.length);
  } else {
    console.log('NO_MATCH first 200:', content.slice(0,200));
  }
}).catch(e => console.error(e));
