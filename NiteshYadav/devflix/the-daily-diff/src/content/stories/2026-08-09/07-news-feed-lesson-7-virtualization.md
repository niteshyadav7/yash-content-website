---
title: "Lesson 7: News Feed — Phase 7: Virtualization"
source: "HLD"
url: "#"
why_read: "System design masterclass on DOM bloat, windowing placeholders, flat DOM node count scaling, virtualization libraries, and natural interview pitch."
authors:
  - "NITESH YADAV"
comments: "#"
interest_score: 95
---

### Phase 7: DOM Virtualization & Windowing

![DOM Virtualization Architecture](/news_feed_virtualization_wide.png)

---

### 1. 🗣️ Interview Script — Virtualization

Practice speaking this exact script out loud during your System Design interview:

> *"Yeah, this is actually a real problem with infinite scroll on its own — every time you load more posts, you're just appending them to the DOM, and nothing ever removes the old ones. So after scrolling through a few hundred posts, the browser's still holding onto all of them — all the images, all the event listeners — even though the user can only actually see, like, three or four posts on their screen at once. That starts to seriously hurt scroll performance and memory usage.*
> 
> *So on top of infinite scroll, I'd also use virtualization — sometimes called windowing. The idea is: only actually render the posts that are near the current viewport, and for everything else, just reserve the right amount of empty space so the scrollbar and scroll position still feel correct. As the user scrolls, posts that go far off-screen get removed from the DOM, and new ones get added in — so at any given moment, you've only got maybe 10 or 15 real DOM nodes for posts, no matter whether the user's scrolled through 50 posts or 5,000.*
> 
> *In React, I wouldn't hand-roll this myself — I'd reach for something like `react-window` or `react-virtualized`, or `@tanstack/react-virtual`, since getting the scroll math exactly right — especially with posts of different heights, like a text post versus an image post — is genuinely tricky to get right from scratch.*
> 
> *The one tradeoff I'd mention is that virtualization adds some complexity — things like browser find-on-page (`Ctrl+F`) won't find text in posts that aren't currently rendered, since they don't actually exist in the DOM at that moment. So it's a real tradeoff between performance and some of these edge-case behaviors, but for a feed with potentially thousands of items, it's basically necessary."*

---

### 2. Common Beginner Mistake

> ❌ **Mistake**: Assuming infinite scroll alone handles client performance, ignoring the exponential DOM memory growth that causes mobile browser tab crashes after 500+ posts.  
> ✅ **Correction**: Implement DOM virtualization (windowing) using established libraries (`@tanstack/react-virtual` or `react-window`) to maintain a flat, constant DOM node count (~10–15 nodes) regardless of total feed scroll distance.
