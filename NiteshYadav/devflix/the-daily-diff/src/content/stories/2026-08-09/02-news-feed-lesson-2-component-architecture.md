---
title: "Lesson 2: News Feed — Frontend Component Architecture"
source: "HLD"
url: "#"
why_read: "Frontend Component Tree architecture infographic image, reusable design patterns, and verbal interview pitch."
authors:
  - "NITESH YADAV"
comments: "#"
interest_score: 95
---

### Phase 2: Component Architecture & Component Tree Design

![News Feed Component Tree Architecture Diagram](/news_feed_component_architecture_wide.png)

---

### 1. Key Architectural Principle

> 🔑 **"Write once, reuse everywhere. Fix once, fixed everywhere."**

#### Practical Engineering Example:
If the product team requests: *"Make the Like button bigger and change its color to Crimson"*:
- **With Component Architecture**: You edit `ReactionBar.jsx` **one time**, and **every single post** across the entire app updates instantly.
- **Without Component Architecture**: You would have to hunt down and copy-paste changes across hundreds of separate code blocks.

---

### 2. 🗣️ Interview Opening Script (Verbal Pitch to Interviewer)

Practice speaking this exact script out loud during your System Design interview:

> *"For the frontend, I'd break the feed screen down into a few main pieces rather than building it as one big component.*
> 
> *At the top, I'd have a `FeedPage`, which is basically the container for the whole screen. Inside that, I'd have a `FeedHeader` for things like the logo or feed tabs, a `PostComposer` where the user can write a new post, and then a `FeedList`, which is responsible for rendering the actual scrollable list of posts.*
> 
> *Now, instead of writing separate code for every single post, I'd have one reusable `PostCard` component, and just feed it different post data each time it's rendered — so the exact same component gets reused for every post in the feed.*
> 
> *And then inside `PostCard`, I'd break it down even further — a `PostHeader` for who posted it and when, `PostContent` for the actual text or image, and a `ReactionBar` for the like and comment buttons.*
> 
> *The main benefit of structuring it this way is that each piece has one clear responsibility, and if something needs to change — like the design of the like button — I only need to update it in one place, and it reflects everywhere it's used."*

---

### ❓ Next Lesson: Data Fetching & State Ownership

> **Upcoming Architecture Question**:  
> *Who should be responsible for FETCHING post data from the server?*
> - `FeedPage`?
> - `FeedList`?
> - Or each individual `PostCard`?
> 
> *(Covered in **Lesson 3: State Ownership & Data Fetching Models**)*
