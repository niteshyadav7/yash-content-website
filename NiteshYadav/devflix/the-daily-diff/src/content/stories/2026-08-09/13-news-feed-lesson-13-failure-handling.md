---
title: "Lesson 13: News Feed — Phase 13: Failure Handling & Reliability"
source: "HLD"
url: "#"
why_read: "System design masterclass on Total vs Partial Failure isolation, Exponential Backoff retry strategies, Offline fallback states, and natural interview pitch."
authors:
  - "NITESH YADAV"
comments: "#"
interest_score: 95
---

### Phase 13: Failure Handling & Reliability Architecture

![Failure Handling & Reliability Architecture](/news_feed_failure_handling_wide.png)

---

### 1. 🗣️ Interview Script — Failure Handling & Reliability

Practice speaking this exact script out loud during your System Design interview:

> *"I'd think about failures at a couple different levels, because not every failure should be treated the same way.*
> 
> *If the entire feed fails to load — say the initial request totally fails — I'd show a clear error state with a retry button, rather than just leaving a blank screen or crashing the page. And I wouldn't necessarily give up after just one failed attempt either — I'd retry automatically a few times first, with increasing delay between each attempt, so I'm not hammering a struggling server with retries back to back. If it still fails after that, then I'd surface the error to the user.*
> 
> *But then there's partial failure, which I think is actually more common in practice — like, the feed loads fine, but one image inside one post fails to load. In that case, I definitely wouldn't want that to break the whole page. I'd just show a broken-image fallback for that one spot, and every other post keeps working normally. The general principle I'm following is: isolate failures to the smallest piece possible, don't let one broken thing take down the whole experience.*
> 
> *I'd also handle going offline explicitly — if the browser tells me the user's lost connection, I'd show a subtle banner saying something like 'you're offline, showing cached posts,' but I wouldn't blank the screen — they can still scroll through whatever's already loaded, and once they're back online, I'd quietly resume or refetch in the background.*
> 
> *And for something like liking a post specifically, if that optimistic update fails, I'd just roll back that one action and show a small, non-blocking error — not something that interrupts or breaks the rest of the feed."*

---

### 2. Common Beginner Mistake

> ❌ **Mistake**: Allowing a single component error (like a corrupted post image) to crash the entire application, or bombarding struggling backend servers with instant unthrottled retries.  
> ✅ **Correction**: Isolate component failures with UI error boundaries/fallbacks, enforce **Exponential Backoff** retry logic (`1s → 2s → 4s`), and maintain offline usability by presenting cached content with non-intrusive status banners.
