---
title: "Lesson 8: News Feed — Phase 8: Optimistic UI"
source: "HLD"
url: "#"
why_read: "System design masterclass on Optimistic updates, snapshot rollback patterns, network latency vs UX responsiveness, action suitability matrix, and natural interview pitch."
authors:
  - "NITESH YADAV"
comments: "#"
interest_score: 95
---

### Phase 8: Optimistic UI & Snapshot Rollback

![Optimistic UI Architecture](/news_feed_optimistic_ui_wide.png)

---

### 1. 🗣️ Interview Script — Optimistic UI

Practice speaking this exact script out loud during your System Design interview:

> *"So normally, if you wait for the server to confirm before updating the UI, there's this awkward little delay — the user clicks like, and nothing visibly happens for a few hundred milliseconds, sometimes longer on a bad connection. That just feels broken, even though technically nothing's wrong.*
> 
> *So instead, I'd use an optimistic update — meaning, the moment the user clicks like, I immediately update the local state to show it as liked and bump the count, before the server has even responded. The request still goes out in the background, but the user isn't waiting on it visually.*
> 
> *Now, the important part is handling the failure case properly, because I've now shown the user something that hasn't actually been confirmed by the server yet. So if that request comes back with an error — say the network dropped, or the server rejected it for some reason — I need to roll back the UI to what it was before, so it goes back to unliked, and probably show a small error, like a toast saying something went wrong.*
> 
> *One thing I'd be careful about is making sure I'm storing the previous state before I optimistically update, so the rollback is accurate — I don't want to just guess what it was before, I want to snapshot it. And also, this pattern makes way more sense for something low-stakes and reversible like a like button, versus something like, say, deleting a post — for higher-stakes actions I might actually prefer to wait for confirmation, since a wrong optimistic update there is more disruptive to undo."*

---

### 2. Common Beginner Mistake

> ❌ **Mistake**: Applying optimistic updates to high-stakes irreversible operations (e.g. deleting a post or initiating a payment) or guessing previous state during rollback.  
> ✅ **Correction**: Limit optimistic UI to low-stakes, easily reversible interactions (likes, bookmarks, follows). Always snapshot exact prior state (`previousState`) before mutating UI to ensure 100% accurate rollback when network requests fail.
