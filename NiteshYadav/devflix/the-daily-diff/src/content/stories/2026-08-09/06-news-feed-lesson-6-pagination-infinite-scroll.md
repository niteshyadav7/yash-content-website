---
title: "Lesson 6: News Feed — Phase 6: Pagination & Infinite Scroll"
source: "HLD"
url: "#"
why_read: "System design masterclass on Offset vs Cursor-based pagination, IntersectionObserver sentinel trigger, isLoadingMore concurrency control, and natural interview pitch."
authors:
  - "NITESH YADAV"
comments: "#"
interest_score: 95
---

### Phase 6: Pagination & Infinite Scroll

![Pagination & Infinite Scroll Architecture](/news_feed_pagination_infinite_scroll_wide.png)

---

### 1. 🗣️ Interview Script — Pagination & Infinite Scroll

Practice speaking this exact script out loud during your System Design interview:

> *"Yeah, so I definitely wouldn't send the entire feed in one response — that's obviously not feasible at scale. I'd paginate it, so the backend sends back a fixed batch, say 10 or 20 posts at a time, and the frontend requests more as the user gets close to the bottom.*
> 
> *Now, for how I'd actually paginate — I'd lean towards cursor-based pagination over plain offset-based. With offset, you're basically saying 'give me posts 21 to 30,' but the problem is, if new posts get added while the user's scrolling — which, in a live feed, happens constantly — the whole list shifts underneath you, and you can end up seeing duplicate posts or skipping some entirely.*
> 
> *Cursor-based pagination avoids that, because instead of saying 'give me page 3,' you're saying 'give me the next batch after this specific post ID' — so it stays stable even if new stuff gets inserted above.*
> 
> *On the frontend side, I'd detect when the user's near the bottom of the feed — usually with something like an `IntersectionObserver` watching a sentinel element at the end of the list — and that triggers the next fetch. While that request is in flight, I'd show a loading spinner at the bottom, and once the new batch comes back, I'd just append it to the existing posts array in state.*
> 
> *One thing I'd be careful about is not firing duplicate requests if the user scrolls fast — so I'd track something like an `isLoadingMore` flag, and just ignore additional scroll triggers while a fetch is already in progress."*

---

### 2. Common Beginner Mistake

> ❌ **Mistake**: Using page offsets (`page=2` or `offset=20`) for dynamic news feeds, which causes duplicate or skipped posts when new content is published during scroll.  
> ✅ **Correction**: Always use immutable cursor-based pagination (`cursor=post_id`) paired with an `IntersectionObserver` sentinel trigger and an `isLoadingMore` concurrency lock to guarantee stable infinite scrolling.


