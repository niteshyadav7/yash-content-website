---
title: "Lesson 1: News Feed — Phase 1: Requirements & System Scope"
source: "HLD"
url: "#"
why_read: "Phase 1 breakdown covering UI Layout Wireframe, Requirements & Scope Infographic, and Verbal Pitch Script."
authors:
  - "NITESH YADAV"
comments: "#"
interest_score: 100
---

### Phase 1: Requirements Gathering & Scope Clarification

![News Feed Application UI Wireframe](/news_feed_ui_wireframe.png)

---

### 1. Requirements & System Scope Overview

![News Feed Requirements & System Scope Overview](/news_feed_requirements_wide.png)

---

### 2. 🗣️ Interview Opening Script (Verbal Pitch to Interviewer)

Practice speaking this exact script out loud to open your System Design interview with confidence:

> *"Sure — before I jump into the design, let me just quickly nail down the scope with you, since 'news feed' can honestly mean a lot of different things depending on the product.*
> 
> *So I'll assume we're mainly talking about the core experience — a user opening the app, scrolling through a feed of posts from people they follow, being able to create a post themselves, like or react to posts, and leave comments. And obviously, as they scroll, more posts should keep loading in.*
> 
> *I'll leave out things like stories, DMs, notifications, or search for now — happy to touch on those later if you want, but I don't think they're the core of this problem.*
> 
> *And then just thinking about scale for a second — I'll assume this is for a pretty large user base, so performance actually matters here. I want the feed to feel fast, ideally loading in a second or two, and I want it to stay usable even if the network's a bit weak, like on mobile. It also doesn't need to be perfectly real-time — if a new post takes a few seconds to show up, that's fine, but the whole thing should feel reliable, not break if something fails in the background.*
> 
> *Does that sound like a reasonable scope to start with, or is there something specific you want me to focus more on?"*

---

### 💡 Quick Reference: Functional vs Non-Functional

> **Functional Requirement** = A **Feature** (*What* the app does)  
> *Example:* "User can comment on a post"

> **Non-Functional Requirement** = A **Quality Metric** (*How well* the app behaves)  
> *Example:* "Feed renders smoothly at 60fps on a low-end mobile device over a 3G network"
