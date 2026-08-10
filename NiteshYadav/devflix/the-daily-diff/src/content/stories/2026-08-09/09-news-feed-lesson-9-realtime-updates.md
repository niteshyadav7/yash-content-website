---
title: "Lesson 9: News Feed — Phase 9: Real-Time Updates"
source: "HLD"
url: "#"
why_read: "System design masterclass comparing Polling vs Server-Sent Events (SSE) vs WebSockets, directional efficiency, and natural interview pitch."
authors:
  - "NITESH YADAV"
comments: "#"
interest_score: 95
---

### Phase 9: Real-Time Updates Strategy

![Real-Time Updates Architecture](/news_feed_realtime_updates_wide.png)

---

### 1. 🗣️ Interview Script — Real-Time Updates

Practice speaking this exact script out loud during your System Design interview:

> *"So there are really three options here, and I'd think through them based on how much real-time-ness we actually need.*
> 
> *The simplest option is polling — the frontend just asks the backend 'anything new?' every few seconds on a timer. It's dead simple to build, but it's wasteful, because most of those requests come back with nothing new, and at scale that's a lot of unnecessary load on the server.*
> 
> *Then there's Server-Sent Events, or SSE — instead of repeatedly asking, the frontend opens one persistent connection, and the backend just pushes a message down that connection whenever something actually happens, like a new post. It's one-way, server to client only, but for a feed, that's actually all we need — we're not really sending real-time data back to the server from the feed screen itself.*
> 
> *And then there's WebSockets, which is like SSE but two-way — both sides can send messages anytime. That's great for something like a chat app, or live collaborative editing, but for a news feed specifically, it's honestly more than we need, since the client isn't pushing real-time data back.*
> 
> *So for this specific case, I'd go with SSE — it avoids the wasted requests of polling, and it's simpler to reason about than a full two-way WebSocket connection, since a feed's real-time needs are basically one-directional."*

---

### 2. Common Beginner Mistake

> ❌ **Mistake**: Over-engineering news feed real-time streaming with full-duplex WebSockets or degrading server capacity with high-frequency short polling.  
> ✅ **Correction**: Select Server-Sent Events (SSE) as the optimal sweet spot for news feeds. SSE delivers lightweight, unidirectional server-to-client streaming over standard HTTP without WebSocket handshake/reconnection complexity.
