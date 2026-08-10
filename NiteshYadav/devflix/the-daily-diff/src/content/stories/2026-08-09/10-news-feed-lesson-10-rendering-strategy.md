---
title: "Lesson 10: News Feed — Phase 10: Rendering Strategy"
source: "HLD"
url: "#"
why_read: "System design masterclass comparing CSR vs SSR vs SSG vs ISR, initial paint LCP optimization, hybrid SSR-to-CSR transitions, and natural interview pitch."
authors:
  - "NITESH YADAV"
comments: "#"
interest_score: 95
---

### Phase 10: Rendering Strategy (SSR + CSR Hybrid)

![Rendering Strategy Architecture](/news_feed_rendering_strategy_wide.png)

---

### 1. 🗣️ Interview Script — Rendering Strategy

Practice speaking this exact script out loud during your System Design interview:

> *"For the main feed screen, I wouldn't go with a single strategy the whole way through — I'd actually mix two of them.*
> 
> *For the very first load, I'd want the server to render the initial batch of posts — say the first 10 — into real HTML and send that down, so the user sees actual content almost instantly instead of staring at a blank page with a spinner. That's server-side rendering. After that HTML arrives, the JS loads and hydrates the page, making everything interactive.*
> 
> *But after that first load, I wouldn't keep using SSR for everything — like when the user scrolls down and needs more posts, that's just a normal client-side fetch, the same pagination flow we talked about earlier. There's no reason to ask the server to rebuild a whole HTML page just to append 10 more posts — that'd be way more expensive than it needs to be. So from that point on, it's basically client-side rendering taking over.*
> 
> *As for static generation or ISR — those don't really fit the main feed, since the content is different for every single user and changes constantly. Where I would use something like SSR or ISR is on a single post's permalink page, like when you open one specific post directly — that content's more public, doesn't vary per viewer as much, and benefits from being indexable by search engines."*

---

### 2. Common Beginner Mistake

> ❌ **Mistake**: Using pure CSR for initial page load (forcing blank loading spinners) or attempting to use static site generation (SSG/ISR) for highly personalized real-time activity feeds.  
> ✅ **Correction**: Implement a **Hybrid Rendering Strategy**: SSR on the initial page request (serving the first 10 posts pre-rendered for instant Largest Contentful Paint), then hand off control to CSR for infinite scroll pagination, optimistic UI updates, and real-time SSE streams.
