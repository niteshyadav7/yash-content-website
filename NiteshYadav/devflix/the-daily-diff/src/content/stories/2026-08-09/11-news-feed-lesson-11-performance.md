---
title: "Lesson 11: News Feed — Phase 11: Performance Optimization"
source: "HLD"
url: "#"
why_read: "System design masterclass on Code Splitting, Route Lazy Loading, Re-render prevention with React.memo/useCallback, native image lazy loading, and natural interview pitch."
authors:
  - "NITESH YADAV"
comments: "#"
interest_score: 95
---

### Phase 11: Performance Optimization & Re-render Prevention

![Performance Optimization Architecture](/news_feed_performance_wide.png)

---

### 1. 🗣️ Interview Script — Performance Optimization

Practice speaking this exact script out loud during your System Design interview:

> *"There's kind of two different performance problems here — how fast the app loads initially, and how smooth it feels once you're actually using it.*
> 
> *For the initial load, I'd use code splitting, so the user isn't downloading JS for pages they haven't even visited yet — like, if they're just looking at the feed, they shouldn't be paying the download cost for the settings page or the chat feature. That code only loads later, when they actually navigate there.*
> 
> *For how it feels while scrolling and interacting, the big thing is avoiding unnecessary re-renders. So say a user likes one post out of a hundred visible on screen — I don't want the entire list re-rendering because of that, I only want that one PostCard to update. I'd lean on things like `React.memo` to skip re-rendering components whose props haven't actually changed, and be careful with things like `useCallback` so I'm not accidentally creating new function references every render that would defeat that memoization.*
> 
> *And then for images specifically, since a feed is pretty image-heavy, I'd lazy-load them — only actually load an image once it's about to scroll into view, rather than loading every single image in the feed upfront, which would waste a lot of bandwidth and slow down that initial paint."*

---

### 2. Common Beginner Mistake

> ❌ **Mistake**: Bundling the entire application into a single giant JavaScript file or recreating inline callback props on every render, causing all 100 visible post items to re-render when a single like button is clicked.  
> ✅ **Correction**: Implement route-level code splitting (`React.lazy`), wrap list items in `React.memo` with stable `useCallback` handler props, and defer off-screen images with native `<img loading="lazy">` to achieve silky 60fps scrolling and rapid initial paint.
