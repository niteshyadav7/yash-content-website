---
title: "Lesson 12: News Feed — Phase 12: Client Caching & Invalidation"
source: "HLD"
url: "#"
why_read: "System design masterclass on Client Caching, Cache Staleness, Stale-While-Revalidate (SWR), Manual Invalidation, TanStack Query / SWR, and natural interview pitch."
authors:
  - "NITESH YADAV"
comments: "#"
interest_score: 95
---

### Phase 12: Client-Side Caching & Cache Invalidation

![Client Caching & Invalidation Architecture](/news_feed_caching_wide.png)

---

### 1. 🗣️ Interview Script — Client Caching

Practice speaking this exact script out loud during your System Design interview:

> *"I wouldn't want to refetch the entire feed every single time the user navigates back to it — if they were just on the feed 5 seconds ago, went to their profile, and came right back, refetching everything again is wasteful, both for speed and for server load. So I'd cache the fetched posts locally.*
> 
> *The tricky part with caching isn't really storing the data, it's knowing when to treat it as stale. I'd probably lean towards a stale-while-revalidate approach — show the cached data immediately so it feels instant, but quietly refetch in the background at the same time, and update the UI if anything actually changed. That way the user isn't staring at a spinner, but the data also doesn't stay wrong forever.*
> 
> *But there are also cases where I don't want to wait for any staleness timer at all — like if the user just created a new post themselves, I know for a fact the cached feed is now outdated, so I'd actively invalidate it right then rather than waiting for it to expire naturally.*
> 
> *In practice, I probably wouldn't hand-roll all of this myself — I'd reach for something like React Query or SWR, since they already handle caching, background revalidation, and invalidation in a pretty battle-tested way."*

---

### 2. Common Beginner Mistake

> ❌ **Mistake**: Forcing fresh network round-trips every time a user navigates back to the feed tab, or allowing stale cached feeds to persist after a user publishes a new post.  
> ✅ **Correction**: Adopt a **Stale-While-Revalidate (SWR)** caching pattern paired with active manual cache invalidation (`queryClient.invalidateQueries(['feed'])`) on post creation actions using industry-standard tools like `@tanstack/react-query` or `swr`.
