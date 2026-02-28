import { useState, useEffect, useRef } from "react";

// ─── COMPLETE 22-CONTACT DATASET WITH PHONE/EMAIL ────────────────────────────
const CONTACTS = [
  { id: 1,  name: "Aanya Sharma",     avatar: "AS", platform: "WhatsApp", city: "Mumbai",    tags: ["close-friend", "college"],        type: "friend",   phone: "9876543210" },
  { id: 2,  name: "Rohan Mehta",      avatar: "RM", platform: "WhatsApp", city: "Bangalore", tags: ["tech-friend", "internship"],      type: "friend",   phone: "9876543211" },
  { id: 3,  name: "Priya Nair",       avatar: "PN", platform: "WhatsApp", city: "Mumbai",    tags: ["best-friend", "school"],          type: "friend",   phone: "9876543212" },
  { id: 4,  name: "Dev Kapoor",       avatar: "DK", platform: "WhatsApp", city: "Delhi",     tags: ["hackathon", "college"],           type: "friend",   phone: "9876543213" },
  { id: 5,  name: "Simran Kaur",      avatar: "SK", platform: "Email",    city: "Delhi",     tags: ["internship-colleague"],           type: "colleague", email: "simran@company.com" },
  { id: 6,  name: "Arjun Verma",      avatar: "AV", platform: "WhatsApp", city: "Mumbai",    tags: ["school-friend", "drifting"],      type: "friend",   phone: "9876543214" },
  { id: 7,  name: "Meera Iyer",       avatar: "MI", platform: "WhatsApp", city: "Bangalore", tags: ["dance", "college"],               type: "friend",   phone: "9876543215" },
  { id: 8,  name: "Prof. Kabir Rao",  avatar: "KR", platform: "Email",    city: "Mumbai",    tags: ["professor", "mentor"],            type: "mentor",   email: "kabirrao@university.edu" },
  { id: 9,  name: "Ishaan Chawla",    avatar: "IC", platform: "WhatsApp", city: "Delhi",     tags: ["romantic-interest"],              type: "romantic", phone: "9876543216" },
  { id: 10, name: "Nisha Patel",      avatar: "NP", platform: "Email",    city: "Bangalore", tags: ["internship-manager"],             type: "colleague", email: "nisha@company.com" },
  { id: 11, name: "Tara Bose",        avatar: "TB", platform: "WhatsApp", city: "Kolkata",   tags: ["cousin", "family"],               type: "family",   phone: "9876543217" },
  { id: 12, name: "Maa",              avatar: "M",  platform: "WhatsApp", city: "Pune",      tags: ["family", "daily"],                type: "family",   phone: "9876543218" },
  { id: 13, name: "Vikram Anand",     avatar: "VA", platform: "WhatsApp", city: "Bangalore", tags: ["college-senior", "mentor"],       type: "mentor",   phone: "9876543219" },
  { id: 14, name: "Zoya Khan",        avatar: "ZK", platform: "WhatsApp", city: "Mumbai",    tags: ["close-friend", "drama"],          type: "friend",   phone: "9876543220" },
  { id: 15, name: "Harsh Gupta",      avatar: "HG", platform: "WhatsApp", city: "Delhi",     tags: ["groupchat", "college"],           type: "friend",   phone: "9876543221" },
  { id: 16, name: "Ananya Reddy",     avatar: "AR", platform: "Email",    city: "Hyderabad", tags: ["project-partner", "college"],     type: "colleague", email: "ananya@college.edu" },
  { id: 17, name: "CS Dept Grp 🎓",  avatar: "GC", platform: "WhatsApp", city: "Mumbai",    tags: ["group-chat", "college", "exams"], type: "group",    phone: "9876543222" },
  { id: 18, name: "Internship Crew",  avatar: "IC", platform: "WhatsApp", city: "Bangalore", tags: ["group-chat", "work"],             type: "group",    phone: "9876543223" },
  { id: 19, name: "Dr. Sunita Menon", avatar: "SM", platform: "Email",    city: "Mumbai",    tags: ["professor", "research"],          type: "mentor",   email: "sunita@university.edu" },
  { id: 20, name: "Rishabh Jain",     avatar: "RJ", platform: "WhatsApp", city: "Jaipur",    tags: ["school-friend", "ghosting"],      type: "friend",   phone: "9876543224" },
  { id: 21, name: "Papa",             avatar: "P",  platform: "WhatsApp", city: "Pune",      tags: ["family"],                         type: "family",   phone: "9876543225" },
  { id: 22, name: "Kavya Menon",      avatar: "KM", platform: "WhatsApp", city: "Bangalore", tags: ["romantic-interest", "tension"],   type: "romantic", phone: "9876543226" },
];

const now = Date.now();
const D = 86400000;
const H = 3600000;
const M = 60000;

// ─── FULL MESSAGE LOGS ────────────────────────────────────────────────────────
const RAW_LOGS = [
  { contactId: 1, ts: now - 0.3*D,         direction:"in",  text:"yaar suno, Zoya ne phir drama kiya aaj 😤 can we call tonight?" },
  { contactId: 1, ts: now - 0.3*D - 20*M,  direction:"out", text:"WHAT happened now?? haan call karte hain 11 ke baad?" },
  { contactId: 1, ts: now - 0.3*D - 35*M,  direction:"in",  text:"haan perfect. and before that — did you submit the ML assignment??" },
  { contactId: 1, ts: now - 0.3*D - 40*M,  direction:"out", text:"AREY bhool gayi thi 😭 submitting now only" },
  { contactId: 1, ts: now - 2*D,            direction:"in",  text:"bhai kal ke lecture mein kya hua? I zoned out completely" },
  { contactId: 1, ts: now - 2*D - H,        direction:"out", text:"same 💀 prof rao went on and on about backpropagation" },
  { contactId: 1, ts: now - 2*D - 2*H,      direction:"in",  text:"okay notes bhej please I beg" },
  { contactId: 1, ts: now - 4*D,            direction:"out", text:"hey are you applying to the Flipkart internship?" },
  { contactId: 1, ts: now - 4*D - 3*H,      direction:"in",  text:"YES omg I've been working on my resume since 2 days, it's a mess" },
  { contactId: 1, ts: now - 6*D,            direction:"in",  text:"miss you 😭 we literally haven't met since the trip" },

  { contactId: 2, ts: now - 5*D,            direction:"in",  text:"bro your GitHub is insane yaar. that NLP project 🔥" },
  { contactId: 2, ts: now - 5*D - H,        direction:"out", text:"haha thanks man, still a WIP. how's your Bangalore life?" },
  { contactId: 2, ts: now - 5*D - 2*H,      direction:"in",  text:"hectic but fun. startup culture hits different" },
  { contactId: 2, ts: now - 14*D,           direction:"out", text:"did you end up getting the return offer from Swiggy?" },
  { contactId: 2, ts: now - 22*D,           direction:"in",  text:"bro check this leetcode problem, been stuck 2 hours 😭" },
  { contactId: 2, ts: now - 30*D,           direction:"in",  text:"congrats on the hackathon win yaar!! proud of you 🎉" },

  { contactId: 3, ts: now - 1*D,            direction:"out", text:"PRIYAAAA did you see what Ishaan posted 👀" },
  { contactId: 3, ts: now - 1*D - 30*M,     direction:"in",  text:"I SAW. what is happening with you two just tell me already 😭" },
  { contactId: 3, ts: now - 1*D - H,        direction:"out", text:"nothing yaar I promise. we just talk sometimes" },
  { contactId: 3, ts: now - 3*D,            direction:"in",  text:"are you okay? you seemed really off today in class" },
  { contactId: 3, ts: now - 3*D - H,        direction:"out", text:"just tired I think. everything piling up — internship apps, exams, home stuff" },
  { contactId: 3, ts: now - 5*D,            direction:"in",  text:"mummy ne phir call kiya tera? 😬" },

  { contactId: 5, ts: now - 3*D,            direction:"out", channel:"email", subject:"Re: Data Pipeline Documentation", text:"Hi Simran, thanks for reviewing the docs! Updated schema section per your comments. Are we still on for sync tomorrow 3pm?" },
  { contactId: 5, ts: now - 2*D - 4*H,      direction:"in",  channel:"email", subject:"Re: Re: Data Pipeline Documentation", text:"Yes, 3pm works! I've added inline comments on 3.2. Also — your caching layer approach is really smart!" },

  { contactId: 8, ts: now - 7*D,            direction:"out", channel:"email", subject:"Research Opportunity — Seeking Guidance", text:"Dear Prof. Rao, I hope you're doing well. I wanted to reach out regarding the NLP research project..." },
  { contactId: 8, ts: now - 6*D,            direction:"in",  channel:"email", subject:"Re: Research Opportunity — Seeking Guidance", text:"Dear Student, thank you for reaching out — this is exactly the kind of initiative I appreciate. Let's meet Thursday at 4pm." },
  { contactId: 8, ts: now - 4*D,            direction:"out", channel:"email", subject:"Re: Research Opportunity — Seeking Guidance", text:"Dear Prof. Rao, Thank you so much! I'll be there Thursday at 4pm with a detailed write-up. Looking forward to your feedback." },

  { contactId: 9, ts: now - 2*D,            direction:"in",  text:"hey, how was your day?" },
  { contactId: 9, ts: now - 2*D - 5*H,      direction:"out", text:"hectic honestly 😅 yours?" },
  { contactId: 9, ts: now - 2*D - 6*H,      direction:"in",  text:"same. been thinking about what you said the other day though" },
  { contactId: 9, ts: now - 2*D - 8*H,      direction:"in",  text:"nothing, just... you're easy to talk to. that's all 🙂" },
  { contactId: 9, ts: now - 25*D,           direction:"out", text:"hey are you free this weekend?" },
  { contactId: 9, ts: now - 27*D,           direction:"out", text:"no worries if not! just thought I'd ask" },

  { contactId: 10, ts: now - 1*D,           direction:"in",  channel:"email", subject:"Mid-Term Performance Review — Action Items", text:"Hi, following up on our review call yesterday — I've outlined the action items below. Overall your progress has been strong. Keep it up!" },
  { contactId: 10, ts: now - 0.5*D,         direction:"out", channel:"email", subject:"Re: Mid-Term Performance Review", text:"Hi Nisha, Thank you! Started on the rate-limiting module. Should have a draft ready by Thursday. One question — for the demo, should I focus on end-to-end flow or just the new features?" },

  { contactId: 11, ts: now - 4*D,           direction:"in",  text:"didi!! when are you coming to Kolkata?? Didu keeps asking 🥺" },
  { contactId: 11, ts: now - 4*D - 2*H,     direction:"out", text:"yaar I genuinely don't know, internship + exams ka chakkar hai 😭" },
  { contactId: 11, ts: now - 4*D - 3*H,     direction:"in",  text:"Didu misses you so much. even I do. it's been 6 months!!" },
  { contactId: 11, ts: now - 20*D,          direction:"in",  text:"bhai sent photos from the puja! you missed it again 😢" },

  { contactId: 12, ts: now - 0.5*D,         direction:"in",  text:"beta khana khaya? 🥺" },
  { contactId: 12, ts: now - 0.5*D - H,     direction:"out", text:"haan Maa khaya, hostel ka khana tha so-so but managed" },
  { contactId: 12, ts: now - 0.5*D - 2*H,   direction:"in",  text:"ghar ka khana yaad aata hoga. kal kuch bhejun courier se?" },
  { contactId: 12, ts: now - 1*D,           direction:"in",  text:"beta aaj ka schedule kya tha? classes hue?" },
  { contactId: 12, ts: now - 1*D - 3*H,     direction:"out", text:"haan Maa 3 lectures the. thak gayi hun thoda" },
  { contactId: 12, ts: now - 2*D,           direction:"in",  text:"beta Papa puch rahe hain internship ke baare mein, call kab karogi?" },
  { contactId: 12, ts: now - 3*D,           direction:"in",  text:"neend poori ho rahi hai na? aankhon ke neeche circles aa gaye hain teri DP mein 😢" },

  { contactId: 13, ts: now - 10*D,          direction:"out", text:"bhai ek baat poochni thi — Google ke referral ke liye eligible hun main? 3rd year hun abhi" },
  { contactId: 13, ts: now - 10*D - 4*H,    direction:"in",  text:"haan yaar, 3rd year se apply kar sakte ho. resume share kar, main dekhunga" },
  { contactId: 13, ts: now - 12*D,          direction:"in",  text:"resume dekha — strong hai. sirf impact metrics add kar. numbers bolta hai" },
  { contactId: 13, ts: now - 18*D,          direction:"out", text:"bhai tera Swiggy wala experience kaisa tha? considering that as backup option" },

  { contactId: 14, ts: now - 6*D,           direction:"in",  text:"okay I need to tell you something but promise not to tell Aanya" },
  { contactId: 14, ts: now - 6*D - 30*M,    direction:"out", text:"...okay what happened" },
  { contactId: 14, ts: now - 6*D - H,       direction:"in",  text:"I think Harsh likes me. he was acting so weird at the fest" },
  { contactId: 14, ts: now - 6*D - 2*H,     direction:"out", text:"ZOYA. HARSH from our group?? 😭 what did he say" },
  { contactId: 14, ts: now - 21*D,          direction:"in",  text:"your internship update??" },
  { contactId: 14, ts: now - 21*D - H,      direction:"out", text:"second round cleared!! 🎉 final round next week" },
  { contactId: 14, ts: now - 21*D - 2*H,    direction:"in",  text:"YESSSS I KNEW IT 🎉🎉 you're going to smash it" },

  { contactId: 17, ts: now - 0.5*D,         direction:"in",  text:"[Harsh]: bhai kal ka lab cancelled hai kya anyone knows??" },
  { contactId: 17, ts: now - 0.5*D - 30*M,  direction:"in",  text:"[Meera]: Prof sent mail yaar — lab shifted to Friday" },
  { contactId: 17, ts: now - 0.5*D - H,     direction:"out", text:"omg thank you! almost went for nothing 😭" },
  { contactId: 17, ts: now - 1*D,           direction:"in",  text:"[Dev]: End sem schedule out!! check portal rn" },
  { contactId: 17, ts: now - 1*D - 30*M,    direction:"in",  text:"[Aanya]: yaar 5 exams in 6 days I'm going to cry" },
  { contactId: 17, ts: now - 1*D - 2*H,     direction:"out", text:"can we organize a group study session? my hostel common room Saturday?" },

  { contactId: 18, ts: now - 1*D,           direction:"in",  text:"[Simran]: team lunch kal!! 1pm at the rooftop cafe 🍕" },
  { contactId: 18, ts: now - 1*D - H,       direction:"out", text:"I'm in!! finally a break 😭" },
  { contactId: 18, ts: now - 2*D,           direction:"in",  text:"[Nisha]: great sprint everyone 🙌 PRs reviewed, we're ahead of schedule" },
  { contactId: 18, ts: now - 4*D,           direction:"out", text:"anyone figured out the rate limiting issue? stuck since morning" },
  { contactId: 18, ts: now - 4*D - H,       direction:"in",  text:"[Simran]: check the Redis TTL config, that was my issue last week" },
  { contactId: 18, ts: now - 4*D - 2*H,     direction:"out", text:"THAT WAS IT thank you Simran I love you 😭🙏" },

  { contactId: 19, ts: now - 14*D,          direction:"out", channel:"email", subject:"Application for Research Assistantship", text:"Dear Dr. Menon, I am a third-year B.Tech student deeply interested in NLP and HCI..." },
  { contactId: 19, ts: now - 12*D,          direction:"in",  channel:"email", subject:"Re: Application for Research Assistantship", text:"Your CV is impressive for a third-year student. Are you available Wednesday at 11am?" },
  { contactId: 19, ts: now - 11*D,          direction:"out", channel:"email", subject:"Re: Application for Research Assistantship", text:"Wednesday at 11am works perfectly! Looking forward to it." },

  { contactId: 20, ts: now - 40*D,          direction:"out", text:"bhai kahan hai tu?? literally no response since 2 months" },
  { contactId: 20, ts: now - 60*D,          direction:"out", text:"Rishabh yaar everything okay? drop a text whenever" },
  { contactId: 20, ts: now - 90*D,          direction:"in",  text:"yaar sorry for the late reply, was going through a rough patch. will explain soon" },

  { contactId: 21, ts: now - 3*D,           direction:"in",  text:"beta, internship ke baad kya plan hai? placements ya higher studies?" },
  { contactId: 21, ts: now - 3*D - 2*H,     direction:"out", text:"Papa abhi decide nahi kiya, both options dekh rahi hun" },
  { contactId: 21, ts: now - 3*D - 3*H,     direction:"in",  text:"MBA mat karna, waste of time. direct placement lo. mere zamane mein..." },
  { contactId: 21, ts: now - 10*D,          direction:"in",  text:"woh neighbour ka beta Microsoft join kar liya. 18 LPA. humne suna toh..." },

  { contactId: 22, ts: now - 3*D,           direction:"out", text:"hey, I've been meaning to talk to you properly for a while" },
  { contactId: 22, ts: now - 3*D - 6*H,     direction:"in",  text:"yeah me too actually. it's been weird between us lately" },
  { contactId: 22, ts: now - 3*D - 7*H,     direction:"out", text:"I know. I think we need to clear some things up" },
  { contactId: 22, ts: now - 3*D - 8*H,     direction:"in",  text:"can we meet in person? it's easier to talk" },
  { contactId: 22, ts: now - 3*D - 9*H,     direction:"out", text:"yes. this weekend?" },
  { contactId: 22, ts: now - 10*D,          direction:"in",  text:"hey, how was your presentation?" },
  { contactId: 22, ts: now - 10*D - H,      direction:"out", text:"it went well! thanks for asking 🙂" },
  { contactId: 22, ts: now - 10*D - 2*H,    direction:"in",  text:"I knew you'd nail it. you always do" },

  { contactId: 6,  ts: now - 35*D,          direction:"out", text:"Arjun bhai! long time yaar, how are you?" },
  { contactId: 6,  ts: now - 37*D,          direction:"in",  text:"yaar sorryyy for late reply, exams chal rahe the. ab theek hun, tu bata" },
  { contactId: 6,  ts: now - 50*D,          direction:"in",  text:"happy diwali yaar! 🪔" },
  { contactId: 6,  ts: now - 80*D,          direction:"in",  text:"bhai tera naya profile pic fire hai 🔥" },

  { contactId: 7,  ts: now - 8*D,           direction:"in",  text:"dance practice kal subah? 7am?" },
  { contactId: 7,  ts: now - 8*D - H,       direction:"out", text:"yes!! see you there 💃" },

  { contactId: 15, ts: now - 2*D,           direction:"out", text:"group study Saturday?" },
  { contactId: 15, ts: now - 2*D - 2*H,     direction:"in",  text:"I'm in!! who else is coming?" },

  { contactId: 16, ts: now - 2*D,           direction:"in",  channel:"email", subject:"Final Year Project — Milestone 2", text:"Hey! Pushed my part to the repo. Model accuracy is at 87.3% now — much better after we switched optimizers. Can you review the results section?" },
  { contactId: 16, ts: now - 1*D - 6*H,     direction:"out", channel:"email", subject:"Re: Final Year Project — Milestone 2", text:"Great work on the accuracy improvement! I'll review the results section tonight and push edits by tomorrow morning. Thursday evening for dry run?" },

  { contactId: 4,  ts: now - 12*D,          direction:"in",  text:"hackathon results out! we made semis 🎉" },
  { contactId: 4,  ts: now - 12*D - H,      direction:"out", text:"YESSSS let's gooo 🎉 so proud of us!!" },
];

// ─── AI PIPELINE ─────────────────────────────────────────────────────────────
function runPipeline(contacts, logs) {
  const results = [];
  for (const contact of contacts) {
    const cLogs = logs.filter(l => l.contactId === contact.id).sort((a, b) => b.ts - a.ts);
    if (!cLogs.length) continue;

    const lastMsg = cLogs[0];
    const daysSince = (now - lastMsg.ts) / D;
    const totalMsgs = cLogs.length;
    const outbound = cLogs.filter(l => l.direction === "out").length;
    const inbound  = cLogs.filter(l => l.direction === "in").length;
    const emailThread = cLogs.some(l => l.channel === "email");
    const isGroup = contact.type === "group";

    const freqScore = Math.round(Math.max(0, 100 - daysSince * 5));
    const ratio = outbound / (totalMsgs || 1);
    const reciprocity = Math.round(ratio > 0.7 ? 40 : ratio < 0.3 ? 55 : 85);

    const pos = ["love","miss","excited","thanks","great","❤️","🎉","🙏","fire","smash","incredible","proud","appreciate","brilliant","amazing","congrats","yay","haha"];
    const neg = ["rough","weird","stressed","cry","💀","awkward","sad","not okay","going through","sorry","missed","problem","stuck"];
    const posHits = cLogs.filter(l => pos.some(w => l.text?.toLowerCase().includes(w))).length;
    const negHits = cLogs.filter(l => neg.some(w => l.text?.toLowerCase().includes(w))).length;
    const sentimentScore = Math.min(100, Math.max(20, 50 + posHits * 8 - negHits * 5));

    const lastOut = cLogs.find(l => l.direction === "out");
    const lastIn  = cLogs.find(l => l.direction === "in");
    const pendingReply = lastOut && (!lastIn || lastOut.ts > lastIn.ts);

    const planWords = ["weekend","tomorrow","tonight","meet","lunch","call","schedule","plan","fest","practice","session","sync","Thursday","Friday","Saturday"];
    const hasPlan = cLogs.some(l => planWords.some(w => l.text?.toLowerCase().includes(w)));

    const health = Math.round(freqScore * 0.45 + reciprocity * 0.3 + sentimentScore * 0.25);

    let status, urgency, actionType;
    if (contact.type === "family") {
      status = daysSince <= 2 ? "Active" : daysSince <= 7 ? "Drifting" : "Needs Attention";
      urgency = daysSince <= 2 ? "low" : daysSince <= 7 ? "medium" : "high";
      actionType = "checkin";
    } else if (daysSince <= 3 && health >= 65) {
      status = "Thriving"; urgency = "low"; actionType = "nurture";
    } else if (daysSince <= 10 && health >= 50) {
      status = "Active"; urgency = "low"; actionType = "followup";
    } else if (daysSince > 10 && daysSince <= 35) {
      status = "Drifting"; urgency = "medium"; actionType = "reconnect";
    } else {
      status = "Fading"; urgency = "high"; actionType = "rescue";
    }

    const firstName = contact.name.split(" ")[0];
    const actionMap = {
      nurture:   `Keep the energy alive — drop a fun follow-up or share something relevant.`,
      followup:  `${pendingReply ? "⚠️ You haven't replied yet! " : ""}Follow up on: "${lastMsg.text?.slice(0,45)}..."`,
      reconnect: `It's been ${Math.round(daysSince)} days — reach out before this connection fades.`,
      rescue:    `Relationship at risk! A heartfelt message could revive this.`,
      checkin:   `Family check-in overdue. ${firstName} is waiting to hear from you.`,
    };
    const action = actionMap[actionType];

    const msgMap = {
      nurture: {
        friend:    `yaar random but — I just thought of that thing you said about ${contact.tags[0]} and it made me smile 😄`,
        romantic:  `hey 🙂 just wanted to say today was actually really nice`,
        colleague: `Hey! Following up on our last convo — came across something useful for the project.`,
        mentor:    `Dear ${firstName}, thank you again for your time. I've been implementing your suggestions and wanted to share a quick update.`,
        group:     `anyone up for a study/catch-up session this weekend? 🙋`,
        family:    `Hi ${firstName}, just thinking of you! Will call this evening 😊`,
      },
      followup: {
        friend:    `yaar kya hua, did things work out? been thinking about what you told me`,
        romantic:  `still thinking about what you said the other day... can we talk properly?`,
        colleague: `Hi ${firstName}, just following up on my last email — no rush, whenever you get a chance!`,
        mentor:    `Dear ${firstName}, I wanted to follow up on our last exchange. Have applied your feedback — would love your thoughts when convenient.`,
        group:     `did anyone sort out what we discussed? sharing my notes here if helpful!`,
        family:    `${firstName} sorry I went quiet! calling tonight for sure 🙏`,
      },
      reconnect: {
        friend:    `${firstName} yaar!! miss your existence. what's going on in your life these days?? call lagaein?`,
        romantic:  `hey stranger 🙂 it's been a while. how have you been?`,
        colleague: `Hi ${firstName}! It's been a bit — hope everything's going well. Wanted to reconnect and catch up on how things are progressing.`,
        mentor:    `Dear ${firstName}, it's been a while since I last reached out. I've been making progress and would love to share an update when you have a moment.`,
        group:     `guys are we all still alive 😭 group has been dead — weekend plan?`,
        family:    `${firstName}!! been thinking of you so much. can we video call this Sunday?`,
      },
      rescue: {
        friend:    `${firstName} yaar — I know it's been way too long and that's entirely on me. I miss you genuinely. can we start fresh?`,
        romantic:  `hey. I know things got weird and I haven't handled it well. can we talk?`,
        colleague: `Hi ${firstName}, I realize I've been out of touch — I hope everything's been well on your end. Would love to reconnect.`,
        mentor:    `Dear ${firstName}, I apologize for the long silence. I've been meaning to write and kept putting it off. I'd love to reconnect when you have a moment.`,
        group:     `okay group revival incoming 📣 we NEED a plan, it's been months`,
        family:    `I know I've been terrible at staying in touch and I'm so sorry. I love you and miss you 🥺`,
      },
      checkin: {
        family: `${firstName}, just thinking of you!! how is everything? will call tonight ❤️`,
      },
    };

    const suggestedMsg = (msgMap[actionType]?.[contact.type]) || msgMap[actionType]?.friend || "";

    results.push({
      contact, daysSince: Math.round(daysSince * 10) / 10,
      totalMsgs, outbound, inbound, emailThread, isGroup,
      health: Math.min(100, Math.max(5, health)),
      freqScore, reciprocity, sentimentScore: Math.round(sentimentScore),
      status, urgency, action, actionType, hasPlan, pendingReply,
      lastText: lastMsg.text || lastMsg.subject || "",
      suggestedMsg, logs: cLogs.slice(0, 6),
    });
  }

  const urgOrder = { high: 0, medium: 1, low: 2 };
  return results.sort((a, b) => urgOrder[a.urgency] - urgOrder[b.urgency] || b.health - a.health);
}

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const STATUS_COL = {
  "Thriving":        "#06d6a0",
  "Active":          "#4cc9f0",
  "Drifting":        "#ffd60a",
  "Fading":          "#ff4d6d",
  "Needs Attention": "#ff9f1c",
};
const URG_COL = { high: "#ff4d6d", medium: "#ffd60a", low: "#06d6a0" };
const TYPE_ICON = {
  friend: "👥", family: "🏠", colleague: "💼",
  mentor: "🎓", romantic: "💛", group: "📣",
};
const ACT_ICON = { nurture:"💬", followup:"🔔", reconnect:"🔁", rescue:"🚨", checkin:"🏠" };

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [pipeline, setPipeline] = useState([]);
  const [selected, setSelected] = useState(null);
  const [tab, setTab]           = useState("dashboard");
  const [running, setRunning]   = useState(false);
  const [aiLog, setAiLog]       = useState([]);
  const [filter, setFilter]     = useState("all");
  const [copiedId, setCopiedId] = useState(null);
  const [search, setSearch]     = useState("");
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [aiLog]);

  const runAnalysis = async () => {
    setRunning(true); setAiLog([]); setPipeline([]); setSelected(null);
    const steps = [
      `🔍 Ingesting communication logs — ${RAW_LOGS.length} messages detected`,
      `👥 Loaded ${CONTACTS.length} contacts across WhatsApp, Email, and Group Chats`,
      "📊 Segmenting by relationship type: friends, family, colleagues, romantic, mentors...",
      "🧠 Running behavioral pattern analysis per contact...",
      "📈 Computing frequency decay scores (recency-weighted)...",
      "↔️  Evaluating reciprocity ratios (outbound/inbound balance)...",
      "💬 Scanning sentiment signals across Hindi-English code-switched messages...",
      "📧 Parsing email thread context and subject line continuity...",
      "⚠️  Detecting missed follow-ups and unanswered messages...",
      "📌 Flagging plan mentions and scheduled events...",
      "⚡ Composite health scoring: Frequency × Reciprocity × Sentiment...",
      "🎯 Decision engine: classifying Thriving / Active / Drifting / Fading...",
      "✉️  Generating context-aware message suggestions (type + platform aware)...",
      `✅ Pipeline complete — ${CONTACTS.length} relationships analyzed and prioritized.`,
    ];
    for (let i = 0; i < steps.length; i++) {
      await new Promise(r => setTimeout(r, 300 + Math.random() * 220));
      setAiLog(prev => [...prev, steps[i]]);
    }
    setPipeline(runPipeline(CONTACTS, RAW_LOGS));
    setRunning(false);
    setTab("dashboard");
  };

  const copy = (id, msg) => {
    navigator.clipboard.writeText(msg);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Send via WhatsApp or Email
  const sendMessage = (contact, message) => {
    if (contact.platform === "WhatsApp" && contact.phone) {
      window.open(`https://wa.me/91${contact.phone}?text=${encodeURIComponent(message)}`, "_blank");
    } else if (contact.email) {
      window.location.href = `mailto:${contact.email}?subject=Hey!&body=${encodeURIComponent(message)}`;
    } else {
      alert("No contact info configured");
    }
  };

  const visible = pipeline.filter(p => {
    const matchFilter =
      filter === "all" ||
      p.contact.type === filter ||
      p.urgency === filter ||
      p.status.toLowerCase() === filter;
    const matchSearch =
      !search ||
      p.contact.name.toLowerCase().includes(search.toLowerCase()) ||
      p.contact.tags.some(t => t.includes(search.toLowerCase()));
    return matchFilter && matchSearch;
  });

  const stats = pipeline.length ? {
    thriving: pipeline.filter(p => p.status === "Thriving").length,
    active:   pipeline.filter(p => p.status === "Active").length,
    drifting: pipeline.filter(p => p.status === "Drifting").length,
    fading:   pipeline.filter(p => p.status === "Fading" || p.status === "Needs Attention").length,
    avgHealth: Math.round(pipeline.reduce((s, p) => s + p.health, 0) / pipeline.length),
    pending:  pipeline.filter(p => p.pendingReply).length,
  } : null;

  return (
    <div style={{ minHeight:"100vh", background:"#080810", fontFamily:"'DM Sans','Segoe UI',sans-serif", color:"#e8e8f0" }}>
      {/* Ambient background glows */}
      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none" }}>
        <div style={{ position:"absolute", top:"-10%", left:"20%", width:800, height:800, borderRadius:"50%", background:"radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 65%)" }} />
        <div style={{ position:"absolute", bottom:"5%", right:"5%",  width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle, rgba(6,214,160,0.05) 0%, transparent 65%)" }} />
        <div style={{ position:"absolute", top:"40%",  left:"-5%",  width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle, rgba(255,77,109,0.04) 0%, transparent 65%)" }} />
      </div>

      <div style={{ position:"relative", zIndex:1, maxWidth:1160, margin:"0 auto", padding:"28px 18px" }}>

        {/* ── HEADER ── */}
        <div style={{ marginBottom:32 }}>
          <div style={{ display:"flex", alignItems:"center", gap:14 }}>
            <div style={{ fontSize:40 }}>🤝</div>
            <div>
              <h1 style={{ margin:0, fontSize:26, fontWeight:800, letterSpacing:"-0.5px",
                background:"linear-gradient(135deg,#a5b4fc,#06d6a0)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
                Social Life on Auto‑Pilot
              </h1>
              <p style={{ margin:0, fontSize:12, color:"#6b7280" }}>
                AI Relationship Intelligence · {CONTACTS.length} contacts · {RAW_LOGS.length} messages · WhatsApp + Email · Indian Social Context
              </p>
            </div>
            {pipeline.length > 0 && (
              <button onClick={runAnalysis} style={{
                marginLeft:"auto", background:"transparent", color:"#6366f1",
                border:"1px solid #6366f1", borderRadius:8, padding:"7px 16px",
                fontSize:12, fontWeight:600, cursor:"pointer",
              }}>↺ Re-run</button>
            )}
          </div>
        </div>

        {/* ── AI TERMINAL ── */}
        {(running || aiLog.length > 0) && (
          <div style={{ background:"#0d1117", border:"1px solid #1f2937", borderRadius:12, padding:"18px 22px", marginBottom:24, fontFamily:"monospace" }}>
            <div style={{ fontSize:10, color:"#4ade80", marginBottom:8, letterSpacing:2 }}>▶ AI PIPELINE EXECUTION</div>
            <div ref={logRef} style={{ maxHeight:200, overflowY:"auto" }}>
              {aiLog.map((line, i) => (
                <div key={i} style={{ fontSize:12, color:"#a5b4fc", padding:"2px 0" }}>
                  <span style={{ color:"#4ade80", marginRight:8 }}>[{String(i+1).padStart(2,"0")}]</span>{line}
                </div>
              ))}
              {running && <div style={{ color:"#fbbf24", fontSize:12 }}>⟳ Processing...</div>}
            </div>
          </div>
        )}

        {/* ── LAUNCH SCREEN ── */}
        {!pipeline.length && (
          <div style={{ textAlign:"center", padding:"70px 0" }}>
            <div style={{ fontSize:60, marginBottom:16 }}>🧠</div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:8 }}>Real-World Indian Social Dataset Loaded</h2>
            <p style={{ color:"#6b7280", marginBottom:10, fontSize:13, maxWidth:520, margin:"0 auto 28px" }}>
              {CONTACTS.length} contacts across WhatsApp & Email — friends, family, professors, internship managers, romantic interests, and group chats.
            </p>
            <div style={{ display:"flex", justifyContent:"center", gap:12, flexWrap:"wrap", marginBottom:32 }}>
              {["👥 Friends","🏠 Family","💼 Colleagues","🎓 Mentors","💛 Romantic","📣 Groups"].map(t => (
                <span key={t} style={{ background:"#111118", border:"1px solid #1f2937", borderRadius:20, padding:"4px 12px", fontSize:12, color:"#9ca3af" }}>{t}</span>
              ))}
            </div>
            <button onClick={runAnalysis} disabled={running} style={{
              background: running ? "#1f2937" : "linear-gradient(135deg,#6366f1,#06d6a0)",
              color:"#fff", border:"none", borderRadius:12, padding:"14px 44px",
              fontSize:15, fontWeight:700, cursor:running?"not-allowed":"pointer",
              boxShadow:"0 0 40px rgba(99,102,241,0.3)",
            }}>
              {running ? "Running Pipeline..." : "⚡ Run AI Pipeline"}
            </button>
          </div>
        )}

        {/* ── DASHBOARD ── */}
        {pipeline.length > 0 && (
          <>
            {/* Stats bar */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", gap:10, marginBottom:24 }}>
              {[
                { label:"Avg Health", value:`${stats.avgHealth}%`, color:"#a5b4fc" },
                { label:"Thriving",   value:stats.thriving,        color:"#06d6a0" },
                { label:"Active",     value:stats.active,          color:"#4cc9f0" },
                { label:"Drifting",   value:stats.drifting,        color:"#ffd60a" },
                { label:"Fading",     value:stats.fading,          color:"#ff4d6d" },
                { label:"Need Reply", value:stats.pending,         color:"#ff9f1c" },
              ].map(s => (
                <div key={s.label} style={{ background:"#111118", border:"1px solid #1f2937", borderRadius:10, padding:"14px 10px", textAlign:"center" }}>
                  <div style={{ fontSize:24, fontWeight:800, color:s.color }}>{s.value}</div>
                  <div style={{ fontSize:10, color:"#6b7280", marginTop:3 }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Tabs + Filters */}
            <div style={{ display:"flex", gap:8, marginBottom:16, alignItems:"center", flexWrap:"wrap" }}>
              {["dashboard","pipeline","logs"].map(t => (
                <button key={t} onClick={() => setTab(t)} style={{
                  background:tab===t?"#6366f1":"#111118", color:tab===t?"#fff":"#6b7280",
                  border:`1px solid ${tab===t?"#6366f1":"#1f2937"}`, borderRadius:8,
                  padding:"6px 16px", fontSize:12, fontWeight:600, cursor:"pointer",
                }}>
                  {t==="dashboard"?"📊 Dashboard":t==="pipeline"?"🔬 Pipeline":"📋 Logs"}
                </button>
              ))}
              <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
                <input value={search} onChange={e=>setSearch(e.target.value)}
                  placeholder="Search contacts..."
                  style={{ background:"#111118", border:"1px solid #1f2937", borderRadius:8,
                    padding:"6px 12px", fontSize:12, color:"#e8e8f0", outline:"none", width:150 }} />
                <select value={filter} onChange={e=>setFilter(e.target.value)} style={{
                  background:"#111118", border:"1px solid #1f2937", borderRadius:8,
                  padding:"6px 10px", fontSize:12, color:"#9ca3af", outline:"none",
                }}>
                  <option value="all">All</option>
                  <option value="high">🚨 High Urgency</option>
                  <option value="medium">⚠️ Medium</option>
                  <option value="friend">👥 Friends</option>
                  <option value="family">🏠 Family</option>
                  <option value="colleague">💼 Work</option>
                  <option value="mentor">🎓 Mentors</option>
                  <option value="romantic">💛 Romantic</option>
                  <option value="group">📣 Groups</option>
                </select>
              </div>
            </div>

            {/* ── DASHBOARD GRID ── */}
            {tab === "dashboard" && (
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                {visible.map(p => {
                  const isOpen = selected?.contact.id === p.contact.id;
                  return (
                    <div key={p.contact.id}
                      onClick={() => setSelected(isOpen ? null : p)}
                      style={{
                        background:"#111118", border:`1px solid ${isOpen?"#6366f1":"#1a1a28"}`,
                        borderRadius:12, padding:16, cursor:"pointer",
                        boxShadow:isOpen?"0 0 0 1px #6366f122":"none",
                        transition:"border-color 0.2s",
                      }}>

                      {/* Card top */}
                      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
                        <div style={{
                          width:40, height:40, borderRadius:"50%",
                          background:"linear-gradient(135deg,#6366f1,#06d6a0)",
                          display:"flex", alignItems:"center", justifyContent:"center",
                          fontSize:12, fontWeight:700, flexShrink:0,
                        }}>{p.contact.avatar}</div>
                        <div style={{ flex:1 }}>
                          <div style={{ fontWeight:700, fontSize:14, display:"flex", alignItems:"center", gap:6, flexWrap:"wrap" }}>
                            {TYPE_ICON[p.contact.type]} {p.contact.name}
                            {p.pendingReply && <span style={{ fontSize:10, background:"#ff9f1c22", color:"#ff9f1c", border:"1px solid #ff9f1c44", borderRadius:10, padding:"1px 6px" }}>Reply needed</span>}
                            {p.emailThread && <span style={{ fontSize:10, background:"#4cc9f022", color:"#4cc9f0", border:"1px solid #4cc9f044", borderRadius:10, padding:"1px 6px" }}>📧 Email</span>}
                          </div>
                          <div style={{ fontSize:11, color:"#6b7280" }}>
                            {p.contact.platform} · {p.contact.city} · {p.contact.tags.slice(0,2).join(", ")}
                          </div>
                        </div>
                        <span style={{
                          background:STATUS_COL[p.status]+"22", color:STATUS_COL[p.status],
                          border:`1px solid ${STATUS_COL[p.status]}44`,
                          borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:700,
                        }}>{p.status}</span>
                      </div>

                      {/* Health bar */}
                      <div style={{ marginBottom:10 }}>
                        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                          <span style={{ fontSize:11, color:"#6b7280" }}>Relationship Health</span>
                          <span style={{ fontSize:12, fontWeight:700, color:STATUS_COL[p.status] }}>{p.health}%</span>
                        </div>
                        <div style={{ height:4, background:"#1f2937", borderRadius:999 }}>
                          <div style={{ height:"100%", borderRadius:999, width:`${p.health}%`,
                            background:`linear-gradient(90deg,${STATUS_COL[p.status]},${STATUS_COL[p.status]}88)`,
                            transition:"width 1.2s ease" }} />
                        </div>
                      </div>

                      {/* Meta */}
                      <div style={{ display:"flex", gap:10, fontSize:11, color:"#9ca3af", marginBottom:10, flexWrap:"wrap" }}>
                        <span>📅 {p.daysSince < 1 ? "Today" : `${Math.ceil(p.daysSince)}d ago`}</span>
                        <span>💬 {p.totalMsgs} msgs</span>
                        <span>↕ {p.outbound}↑ {p.inbound}↓</span>
                        {p.hasPlan && <span style={{ color:"#fbbf24" }}>📌 Plans</span>}
                        {p.isGroup && <span style={{ color:"#a5b4fc" }}>👥 Group</span>}
                      </div>

                      {/* Action badge */}
                      <div style={{
                        background:URG_COL[p.urgency]+"11", border:`1px solid ${URG_COL[p.urgency]}33`,
                        borderRadius:8, padding:"7px 11px", fontSize:12, color:URG_COL[p.urgency],
                      }}>
                        {ACT_ICON[p.actionType]} {p.action}
                      </div>

                      {/* ── EXPANDED PANEL ── */}
                      {isOpen && (
                        <div style={{ marginTop:14, borderTop:"1px solid #1f2937", paddingTop:14 }} onClick={e=>e.stopPropagation()}>
                          <div style={{ fontSize:10, color:"#6b7280", marginBottom:6, letterSpacing:1 }}>💡 SUGGESTED MESSAGE</div>
                          <div style={{ background:"#0d1117", borderRadius:8, padding:"10px 12px",
                            fontSize:13, color:"#e8e8f0", marginBottom:10, fontStyle:"italic", lineHeight:1.5 }}>
                            {p.suggestedMsg}
                          </div>

                          {/* Action buttons */}
                          <div style={{ display:"flex", gap:8, marginBottom:12, flexWrap:"wrap" }}>
                            {/* Send via WhatsApp or Email */}
                            <button
                              onClick={e => { e.stopPropagation(); sendMessage(p.contact, p.suggestedMsg); }}
                              style={{
                                background: p.contact.platform === "WhatsApp"
                                  ? "linear-gradient(135deg,#25D366,#128C7E)"
                                  : "linear-gradient(135deg,#6366f1,#4338ca)",
                                color:"#fff", border:"none", borderRadius:8,
                                padding:"8px 16px", fontSize:12, fontWeight:700, cursor:"pointer",
                                display:"flex", alignItems:"center", gap:6,
                              }}>
                              {p.contact.platform === "WhatsApp" ? "📱 Open WhatsApp" : "📧 Open Email"}
                            </button>

                            {/* Copy message */}
                            <button onClick={e => { e.stopPropagation(); copy(p.contact.id, p.suggestedMsg); }} style={{
                              background:copiedId===p.contact.id?"#06d6a0":"#1f2937",
                              color:"#fff", border:"none", borderRadius:8,
                              padding:"8px 14px", fontSize:12, fontWeight:600, cursor:"pointer",
                            }}>
                              {copiedId===p.contact.id?"✓ Copied!":"Copy Message"}
                            </button>
                          </div>

                          {/* Score breakdown */}
                          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, marginBottom:12 }}>
                            {[
                              { label:"Frequency",   val:p.freqScore },
                              { label:"Reciprocity", val:p.reciprocity },
                              { label:"Sentiment",   val:p.sentimentScore },
                            ].map(sc => (
                              <div key={sc.label} style={{ background:"#0d1117", borderRadius:8, padding:"8px", textAlign:"center" }}>
                                <div style={{ fontSize:18, fontWeight:700, color:"#a5b4fc" }}>{sc.val}</div>
                                <div style={{ fontSize:10, color:"#6b7280" }}>{sc.label}</div>
                              </div>
                            ))}
                          </div>

                          {/* Last message */}
                          <div style={{ background:"#0d1117", borderRadius:8, padding:"8px 12px" }}>
                            <div style={{ fontSize:10, color:"#6b7280", marginBottom:4 }}>LAST MESSAGE</div>
                            <div style={{ fontSize:12, color:"#9ca3af", fontStyle:"italic" }}>
                              "{p.lastText.slice(0,100)}{p.lastText.length>100?"...":""}"
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* ── PIPELINE TABLE ── */}
            {tab === "pipeline" && (
              <div style={{ background:"#111118", border:"1px solid #1f2937", borderRadius:12, overflow:"auto" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
                  <thead>
                    <tr style={{ borderBottom:"1px solid #1f2937" }}>
                      {["Contact","Type","Platform","Status","Health","Freq","Recip","Sentiment","Urgency","Days","Pending","Plans"].map(h => (
                        <th key={h} style={{ padding:"12px 14px", textAlign:"left", color:"#6b7280", fontWeight:600, fontSize:10, letterSpacing:0.5, whiteSpace:"nowrap" }}>{h.toUpperCase()}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {visible.map((p, i) => (
                      <tr key={p.contact.id} style={{ borderBottom:"1px solid #151520", background:i%2?"#0d0d14":"transparent" }}>
                        <td style={{ padding:"10px 14px", fontWeight:600, whiteSpace:"nowrap" }}>{TYPE_ICON[p.contact.type]} {p.contact.name}</td>
                        <td style={{ padding:"10px 14px", color:"#9ca3af", textTransform:"capitalize" }}>{p.contact.type}</td>
                        <td style={{ padding:"10px 14px", color:"#9ca3af" }}>{p.contact.platform}</td>
                        <td style={{ padding:"10px 14px" }}>
                          <span style={{ background:STATUS_COL[p.status]+"22", color:STATUS_COL[p.status], borderRadius:20, padding:"2px 8px", fontSize:10, fontWeight:700 }}>
                            {p.status}
                          </span>
                        </td>
                        <td style={{ padding:"10px 14px", fontWeight:700, color:STATUS_COL[p.status] }}>{p.health}%</td>
                        <td style={{ padding:"10px 14px", color:"#9ca3af" }}>{p.freqScore}</td>
                        <td style={{ padding:"10px 14px", color:"#9ca3af" }}>{p.reciprocity}</td>
                        <td style={{ padding:"10px 14px", color:"#9ca3af" }}>{p.sentimentScore}</td>
                        <td style={{ padding:"10px 14px" }}>
                          <span style={{ color:URG_COL[p.urgency], fontWeight:600 }}>{p.urgency.toUpperCase()}</span>
                        </td>
                        <td style={{ padding:"10px 14px", color:"#9ca3af" }}>{p.daysSince < 1 ? "<1" : Math.ceil(p.daysSince)}d</td>
                        <td style={{ padding:"10px 14px", color:p.pendingReply?"#ff9f1c":"#374151" }}>{p.pendingReply?"⚠️ Yes":"—"}</td>
                        <td style={{ padding:"10px 14px", color:p.hasPlan?"#fbbf24":"#374151" }}>{p.hasPlan?"📌 Yes":"—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* ── LOGS ── */}
            {tab === "logs" && (
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                {visible.map(p => (
                  <div key={p.contact.id} style={{ background:"#111118", border:"1px solid #1a1a28", borderRadius:12, overflow:"hidden" }}>
                    <div style={{ padding:"11px 16px", background:"#0d0d14", borderBottom:"1px solid #1f2937",
                      display:"flex", alignItems:"center", gap:10 }}>
                      <div style={{ width:26, height:26, borderRadius:"50%", background:"linear-gradient(135deg,#6366f1,#06d6a0)",
                        display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:700 }}>
                        {p.contact.avatar}
                      </div>
                      <span style={{ fontWeight:700, fontSize:13 }}>{TYPE_ICON[p.contact.type]} {p.contact.name}</span>
                      <span style={{ color:"#6b7280", fontSize:11 }}>— {p.contact.platform} · {p.contact.city}</span>
                      {p.emailThread && <span style={{ marginLeft:"auto", fontSize:10, color:"#4cc9f0" }}>📧 Email thread</span>}
                    </div>
                    <div style={{ padding:"12px 16px", display:"flex", flexDirection:"column", gap:6 }}>
                      {p.logs.map((log, i) => (
                        <div key={i} style={{ display:"flex", flexDirection:"column", alignItems:log.direction==="out"?"flex-end":"flex-start" }}>
                          {log.subject && (
                            <div style={{ fontSize:10, color:"#6366f1", marginBottom:2, fontWeight:600 }}>📧 {log.subject}</div>
                          )}
                          <div style={{
                            background:log.direction==="out"?"#6366f122":"#1f2937",
                            border:`1px solid ${log.direction==="out"?"#6366f133":"#2d3748"}`,
                            borderRadius:10, padding:"7px 12px", fontSize:12, maxWidth:"75%",
                            color:log.direction==="out"?"#c7d2fe":"#e8e8f0", lineHeight:1.5,
                          }}>
                            {log.text?.length > 120 ? log.text.slice(0,120)+"..." : log.text}
                            <div style={{ fontSize:10, color:"#6b7280", marginTop:3 }}>
                              {log.direction==="out"?"You":"Them"} · {new Date(log.ts).toLocaleDateString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        <div style={{ textAlign:"center", marginTop:36, fontSize:10, color:"#1f2937" }}>
          Pipeline: Ingestion → Segmentation → Behavioral Analysis → Scoring → Decision Engine → Action Generation · Indian Social Context
        </div>
      </div>

      <style>{`
        * { box-sizing:border-box; }
        ::-webkit-scrollbar { width:4px; height:4px; }
        ::-webkit-scrollbar-track { background:#080810; }
        ::-webkit-scrollbar-thumb { background:#2d3748; border-radius:4px; }
        select option { background:#111118; }
      `}</style>
    </div>
  );
}
