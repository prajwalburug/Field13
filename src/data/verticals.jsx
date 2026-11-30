/*
 * Landing pages for one vertical each, served at /for/<slug>.
 * NOT linked from the main site; outreach and calls send people straight here.
 * Kept short on purpose: hero, problem, systems, three steps, guarantees, team, FAQ, call.
 * Agencies: systems for running the agency itself. No white label or reselling for now.
 * Copy rules (same as the main site): no prices, no delivery durations or go-live dates,
 * no free work, no results we can't stand behind, one action (book a call).
 * The system stays Field13's; clients own their accounts, data and everything it makes.
 * Research behind the angle: reports/Vertical research - aesthetics and agencies.md
 * (AI receptionists alone are a cheap commodity, so we lead with the whole loop.)
 */

const aesthetics = {
  slug: 'aesthetics',
  title: 'Field13 · AI systems for aesthetics clinics',
  description: 'For med spas, dermatology and plastic surgery clinics: new ads every week, every enquiry answered in minutes, and one view from ad to booked consultation.',
  hero: {
    tag: 'For aesthetics clinics',
    eyebrow: 'Med spas · Dermatology · Plastic surgery',
    title: <>New ads every week. <em>Every enquiry answered.</em></>,
    lede: 'One system that makes your ads and posts, replies to every lead and missed call in minutes, and shows which ad turned into a booked consultation.',
    note: 'A 30-min call with Subhajit. Walk us through how an enquiry becomes a booking at your clinic.'
  },
  problems: {
    heading: <>You pay for the lead. <em>Then it waits.</em></>,
    items: [
      { name: 'Ads wear out', body: 'Meta needs new creative every few weeks. Your team can’t film and edit that often.' },
      { name: 'Enquiries wait', body: 'A form comes in at 9pm and gets a call back the next afternoon. By then, they’ve booked elsewhere.' },
      { name: 'No one sees the whole picture', body: 'Ads Manager shows clicks. The booking system shows appointments. No one can say which ad filled the diary.' }
    ],
    check: 'Fill in the enquiry form on your own website tonight, and time the reply.'
  },
  systems: {
    heading: <>Three systems. <em>One loop.</em></>,
    lede: 'Start with one system, or one part of one. Add the rest once it’s working.',
    items: [
      { name: 'Creative', body: 'New ads and posts every week from your treatments, your team and consented before-and-afters. You approve everything.', parts: ['Hooks and scripts', 'Short videos', 'Before-and-afters', 'Ad variants', 'Posting'] },
      { name: 'Follow-up', body: 'Every enquiry answered by text, WhatsApp or a call within minutes. Missed calls picked up, reminders sent, past patients brought back.', parts: ['Instant reply', 'Missed calls', 'Booking', 'Reminders', 'Rebooking', 'Reviews'] },
      { name: 'Scoreboard', body: 'One view from ad to booked consultation. Tired ads flagged, and the next brief written from what worked.', parts: ['Ad to booking', 'Tired ads', 'Next brief', 'Monthly report'] }
    ],
    note: 'Already use an AI receptionist or booking assistant? We work with it, not against it.'
  },
  steps: {
    heading: <>Three steps. <em>Your team stays in charge.</em></>,
    items: [
      { name: 'Discovery', body: 'We look at your ads, enquiries and bookings, and pick the one system worth building first. You get a plan and a fixed price in writing.' },
      { name: 'Build', body: 'We set it up in your own ad accounts, booking software and phone line, and train it on your treatments and answers. You approve what it says.' },
      { name: 'Run', body: 'It goes live. We watch it, fix it and improve it. Your staff can step into any conversation at any time.' }
    ]
  },
  showGuarantees: true,
  faq: [
    { q: 'Will patients know they are talking to AI?', a: 'Yes. It says so, and hands over to your team the moment a patient asks for a person or a question needs one.' },
    { q: 'Does it give medical advice?', a: 'No. It answers only from what you approve and sends clinical questions to your team.' },
    { q: 'Does it replace our front desk?', a: 'No. It answers what they can’t get to and handles the reminders and follow-ups, so they can focus on the patients in front of them.' },
    { q: 'What about consent and patient data?', a: 'No automated call or message goes to anyone who hasn’t agreed to hear from you. Patient and lead records stay in your own tools and are never used to train anything else.' },
    { q: 'Who owns it?', a: 'You own your accounts, your data and everything the system makes. The system itself (its workflows, prompts and code) is ours, and your team uses it while we work together.' },
    { q: 'What happens on the call?', a: 'We go through how an enquiry becomes a booking at your clinic, show you the systems running, and say which one we’d start with. If it’s a fit, you get a plan and a fixed price in writing.' }
  ],
  cta: {
    heading: <>Show us how a lead becomes a booking.<br /><em>We’ll show you the system we’d build.</em></>,
    lede: 'A 30-min call with Subhajit. If it’s a fit, you get a plan and a fixed price in writing.',
    note: 'Bring whoever runs your front desk or bookings.'
  }
};

const agencies = {
  slug: 'agencies',
  title: 'Field13 · AI systems for agencies',
  description: 'AI systems for running your agency: more creative shipped per client, reports that build themselves, and a steady flow of new client calls. Built around how your team works.',
  hero: {
    tag: 'For agencies',
    eyebrow: 'Paid social · Content · Short-form video',
    title: <>Win more clients. <em>Deliver more with the team you have.</em></>,
    lede: 'AI systems for running your agency: more creative shipped per client, reports that build themselves, and a steady flow of new client calls.',
    note: 'A 30-min call with Subhajit. Walk us through how your agency wins and delivers work today.'
  },
  problems: {
    heading: <>More clients means more hires. <em>Until it doesn’t.</em></>,
    items: [
      { name: 'Delivery eats the week', body: 'Variants, resizes, re-exports and reports for every client, every month. Your best people spend their days on it.' },
      { name: 'Growth means hiring', body: 'Every new retainer needs another editor or account manager, and margins shrink as you grow.' },
      { name: 'Pipeline runs on referrals', body: 'New clients come in waves, and the founder still sells every deal.' }
    ],
    check: 'Add up the hours your team spent on reports and resizing last month.'
  },
  systems: {
    heading: <>Four systems. <em>Built for your agency.</em></>,
    lede: 'Start with one system, or one part of one. Add the rest once it’s working.',
    items: [
      { name: 'Delivery engine', body: 'Ad and UGC variants, captions and sizes for the client accounts you run. Your editors and strategists stay in charge and ship more.', parts: ['Hooks and scripts', 'Variants', 'Captions', 'Sizes'] },
      { name: 'Client reporting', body: 'Reports for every client built from their ad accounts automatically, on your branding, with the next brief suggested.', parts: ['Live scoreboard', 'Monthly report', 'Next brief'] },
      { name: 'Client acquisition', body: 'Your ideal clients found and researched, personal outreach written and followed up, and your case studies turned into posts. You approve every message.', parts: ['Research', 'Outreach', 'Follow-ups', 'Case-study posts'] },
      { name: 'Sales follow-up', body: 'Every inbound lead answered fast, call notes turned into proposal drafts, and follow-ups sent until there is a yes or a no.', parts: ['Fast reply', 'Proposal drafts', 'Follow-ups'] }
    ],
    note: 'Your team stays in charge. The system takes the repetitive work, so the people you have can take on more clients.'
  },
  steps: {
    heading: <>Three steps. <em>Built around your team.</em></>,
    items: [
      { name: 'Discovery', body: 'We look at how your agency wins and delivers work, and pick the one system worth building first. You get a plan and a fixed price in writing.' },
      { name: 'Build', body: 'We set it up in your own tools and the client accounts we start with, and train it with your team on your past work.' },
      { name: 'Run', body: 'It goes live. We watch it, fix it and improve it, and add parts as your agency grows.' }
    ]
  },
  showGuarantees: true,
  faq: [
    { q: 'Does it replace our team?', a: 'No. It takes the repetitive work, so your strategists, editors and account managers can take on more clients.' },
    { q: 'Do our clients see Field13?', a: 'No. You use the system inside your agency. Your clients only see better work from you, on your branding.' },
    { q: 'Can we resell it to our clients?', a: 'Not for now. The systems are built to run your own agency.' },
    { q: 'What about our clients’ data?', a: 'It stays in their accounts and yours, is never used to train anything else, and we sign an NDA if you want one.' },
    { q: 'Who owns it?', a: 'You own your accounts, your data and everything the system makes. The system itself (its workflows, prompts and code) is ours, and your team uses it while we work together.' },
    { q: 'What happens on the call?', a: 'We go through how your agency wins and delivers work, show you the systems running, and say which one we’d start with. If it’s a fit, you get a plan and a fixed price in writing.' }
  ],
  cta: {
    heading: <>Show us how your agency runs.<br /><em>We’ll show you the system we’d build.</em></>,
    lede: 'A 30-min call with Subhajit. If it’s a fit, you get a plan and a fixed price in writing.',
    note: 'Bring whoever runs delivery, and one client account you’d start with.'
  }
};

export const verticals = { aesthetics, agencies };
