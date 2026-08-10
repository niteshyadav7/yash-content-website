---
title: "Lesson 5: News Feed — Phase 5: API Design & Data Contracts"
source: "HLD"
url: "#"
why_read: "System design masterclass on API request/response flow, HTTP status codes, over-fetching vs under-fetching, data contracts, and natural interview pitch."
authors:
  - "NITESH YADAV"
comments: "#"
interest_score: 91
---

### Phase 5: API Design & Data Contracts

![API Design & Data Contracts Architecture](/news_feed_api_data_contracts_wide.png)

---

### 1. The Data Contract Principle

```
   Frontend code assumes:              Backend one day changes to:
   ------------------------            ---------------------------
   likes: number                       "likes": "five"   <-- string!
   post.likes + 1  -> works fine       post.likes + 1  -> BREAKS ("five1" or NaN)
```

> 🔑 **"A Data Contract is a promise about field names and data types that BOTH sides rely on. Changing it silently breaks the other side's code."**

- **Field Name Stability**: Changing `"likes"` to `"like_count"` without notice breaks frontend property access (`post.likes` evaluates to `undefined`).
- **Type Safety**: Changing a `number` to a `string` breaks math, sorting, and comparison logic.

---

### 2. 🗣️ Interview Script — API Design & Data Contracts

Practice speaking this exact script out loud during your System Design interview:

> *"So, at a basic level, I'd have the frontend hit something like `GET /feed`, and the backend responds with a list of posts — each post having stuff like an `id`, the `author`, the `text` or image, and the `likes` count.*
> 
> *The thing I actually care most about here isn't really the URL itself, it's more about agreeing on the shape of that response upfront — what fields exist, what type each one is. I'd think of it like a contract between frontend and backend — if the frontend expects `likes` to always be a number, and one day the backend sends it as a string instead, that's going to break something on my end, maybe silently. So getting that contract nailed down early, and not changing it without both sides knowing, really matters.*
> 
> *I'd also try to keep the response lean — only sending what the UI actually needs to render the feed. So, I wouldn't want the backend dumping the user's entire profile object with fifty fields just to show their name and avatar next to a post — that's wasted bandwidth, especially on mobile. I'd rather have a trimmed-down author object with just `id`, `name`, and `avatar` URL.*
> 
> *And on the flip side, I'd make sure it's not too lean either — like, if I need comment count on the feed screen, I want that included in the initial response, rather than firing off a separate request per post just to get comment counts. That would be a classic case of under-fetching, and it'd tank performance with a feed full of posts.*
> 
> *So basically, my approach is: define the exact shape of the request and response upfront, treat it like a contract both sides commit to, and keep the payload as close as possible to exactly what the UI needs — not more, not less."*

---

### 3. Common Beginner Mistake

> ❌ **Mistake**: Designing backend APIs based on database tables rather than UI screen requirements.  
> ✅ **Correction**: APIs serving frontend UI (BFF - Backend For Frontend pattern) should deliver aggregated, clean, and screen-tailored JSON payloads so the client can render the UI in a single round-trip.


