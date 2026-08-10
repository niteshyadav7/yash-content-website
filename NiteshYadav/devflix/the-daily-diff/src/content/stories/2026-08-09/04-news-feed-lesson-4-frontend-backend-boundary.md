---
title: "Lesson 4: News Feed — Phase 4: Frontend / Backend Boundary"
source: "HLD"
url: "#"
why_read: "System design masterclass on Frontend vs Backend responsibilities, UX vs Security boundaries, and API authorization rules."
authors:
  - "NITESH YADAV"
comments: "#"
interest_score: 88
---

### Phase 4: Frontend / Backend Boundary & Security Architecture

![Frontend vs Backend Boundary Architecture](/news_feed_frontend_backend_boundary_wide.png)

---

### 1. The Core Boundary Idea: Restaurant Analogy

| Layer | Analogy | Responsibilities |
|---|---|---|
| **Frontend** *(User's Device)* | **The Waiter** | Takes orders, presents UI nicely, client caching, local UI state, routing. Does **NOT** control stock or rules. |
| **Backend** *(Server Infrastructure)* | **The Kitchen** | Holds real database data, validates payload rules, enforces permissions, generates feed ordering. Has **FINAL SAY**. |

---

### 2. The Golden Security Rule

![Frontend Authorization is UX, Backend Authorization is Security](/news_feed_authorization_security_wide.png)

> 🔑 **"Frontend authorization is UX. Backend authorization is security."**

#### Why Hiding a Button is NOT Security:
1. **Step 1**: Frontend hides *"Delete"* button on posts that aren't yours (*Looks safe in UI*).
2. **Step 2**: A malicious user opens DevTools or Postman.
3. **Step 3**: They bypass the UI entirely and send: `DELETE /posts/999` directly to the API.
4. **Step 4**: If the backend does **NOT** independently verify ownership and reject the request, **the delete succeeds anyway**!

> ⚠️ **Metaphor**:  
> *Hiding the button = Locking the front door.*  
> *Unprotected API Endpoint = Leaving the back window wide open.*

| Goal | Layer Responsible | Architectural Impact |
|---|---|---|
| 🛡️ **SECURITY** | **Backend's Job** *(Non-Negotiable)* | Does the HTTP request actually succeed or get rejected? |
| 🎨 **USER EXPERIENCE** | **Frontend's Job** *(Nice-to-Have)* | Does the user see a smooth, sensible interface without broken buttons? |

---

### 3. 🗣️ Interview Script — Frontend / Backend Boundary

Practice speaking this exact script out loud during your System Design interview:

> *"Yeah, so I try to keep this line pretty clear in my head. Basically — anything about how things look and feel is frontend's job. Rendering the feed, handling scroll, showing loading spinners, caching stuff locally, making the UI feel snappy with optimistic updates — that's all frontend.*
> 
> *The backend, on the other hand, owns anything that's actually real — like, who's allowed to do what, what data actually exists, what gets stored, and what posts should even show up in your feed in the first place.*
> 
> *And honestly, the one rule I always come back to is — **frontend authorization is really just UX, it's not security**. Like, say I hide the delete button on a post that isn't mine. That's fine, that's nice, but it's not actually protecting anything. If someone's determined enough, they can just open dev tools, or fire off a request straight to the API themselves, completely skip my UI — and if my backend isn't checking 'hey, do you actually own this post?' on its own, that delete just... goes through. Doesn't matter that the button was hidden.*
> 
> *So yeah — I'd still hide the button, for sure, because it just makes the experience cleaner, users shouldn't be staring at options they can't use. But if you ask me where the real enforcement has to live, it's a hundred percent the backend. Every single time. The frontend can be as locked-down as it wants visually, but it's never the thing actually stopping a bad request."*

---

### 4. Common Beginner Mistake

> ❌ **Mistake**: Thinking *"The frontend checks if the user is logged in, so our system is secure."*  
> ✅ **Correction**: Frontend checks are for UX display only. The backend MUST independently verify session identity and resource ownership on **every single incoming HTTP request**, or the entire system is vulnerable to bypass attacks.

---

### ❓ Phase 4 Complete & Next Steps

> **Phase 4 Summary**: Masterclass on boundary separation, UX vs Security enforcement, and API authorization principles.  
> **Next Phase**: **Phase 5: API Design & Data Contracts**
