---
title: "Lesson 15: News Feed — How to Draw & Explain System Architecture Live in an Interview"
source: "HLD"
url: "#"
why_read: "Ultra-practical whiteboard guide: 4-step drawing sequence, 60-second layout blueprint, word-for-word speaking script, and memory mnemonics for system design interviews."
authors:
  - "NITESH YADAV"
comments: "#"
interest_score: 100
---

### How to Draw & Explain the News Feed Architecture Live in an Interview

![Interview Whiteboard Architecture Diagram](/news_feed_interview_whiteboard_architecture_wide.png)

---

### 1. The 60-Second Whiteboard Drawing Order (4-Step Blueprint)

When asked to draw the system architecture on a whiteboard, **do NOT start drawing random arrows or 50 microservices**. Follow this clean 4-column layout (**C &rarr; G &rarr; S &rarr; D**):

```
+-------------------+     +-------------+     +--------------------+     +-------------------+
|   1. CLIENT APP   |     | 2. API      |     | 3. SERVICES        |     | 4. STORAGE & CDN  |
|   (Left Box)      | --> |    GATEWAY  | --> |    (Right Top)     | --> |    (Right Bottom) |
| Views | Cache | DB|     | (Center)    |     | Feed | Post | Auth |     | Postgres|Redis|CDN|
+-------------------+     +-------------+     +--------------------+     +-------------------+
```

#### Step 1: Draw the Client Container (Left Column)
- Draw a large rectangle for the **Client App**.
- Inside, divide into 3 horizontal blocks:
  1. **Views**: `FeedList`, `PostCard`, `Composer`
  2. **Cache Layer**: `React Query / SWR` (Stale-While-Revalidate)
  3. **Local DB**: `IndexedDB / LocalStorage`

#### Step 2: Draw the API Gateway (Middle Column)
- Draw a tall narrow pill shape labeled **API Gateway**.
- Label its 3 core duties: *Authentication*, *Rate Limiting*, *REST / SSE Router*.

#### Step 3: Draw Backend Services (Right-Top Column)
- Draw 2 main service boxes:
  1. **Feed Service**: Generates & orders personalized news feed arrays.
  2. **Post & Reaction Service**: Handles post creation, likes, and comments.

#### Step 4: Draw Storage & CDN (Right-Bottom Column)
- Draw 3 storage boxes:
  1. **Primary DB**: `PostgreSQL / MySQL` (relational truth for posts & users)
  2. **Cache Store**: `Redis` (hot timeline feeds & fast counter lookups)
  3. **Media CDN**: `Cloudflare / CloudFront` (image/video asset distribution)

---

### 2. 🗣️ Word-for-Word Interview Pitch Script (Speak While Drawing)

Practice speaking this exact script out loud as you draw each box on the board:

> *"Sure! Let me sketch out how I'd structure the end-to-end architecture for this News Feed.*
> 
> *(Draw Step 1 - Client Box)*  
> *'Starting on the **Client side**, I'd break the frontend into clear layers. At the top, we have our UI Views — `FeedList` for infinite scrolling, `PostCard` for rendering items, and `Composer` for creating posts. Below that, I'd use a dedicated data-fetching layer like **React Query or SWR** to handle client caching, background revalidation, and optimistic state rollbacks. And for offline support, we can store cached posts in **IndexedDB**.'*
> 
> *(Draw Step 2 - Gateway Pill)*  
> *'All client network requests go through a single **API Gateway**. This handles token authentication, rate limiting, and routes requests — sending feed fetches over standard REST/GraphQL, and establishing a persistent **SSE (Server-Sent Events)** connection for real-time new post notifications.'*
> 
> *(Draw Step 3 - Backend Services)*  
> *'Behind the gateway, I'd decouple the backend into dedicated services. The **Feed Service** is responsible for computing and retrieving the user's timeline using cursor-based pagination. The **Post & Reaction Service** handles creating posts and processing likes or comments.'*
> 
> *(Draw Step 4 - Storage & CDN)*  
> *'For data storage, **PostgreSQL** serves as our relational source of truth for user profiles and posts. To keep feed reads ultra-fast, pre-computed user feed IDs are cached in **Redis**. And all heavy image and video media assets are served directly from a global **Media CDN**, so our core app servers never get bogged down serving static files.'*

---

### 3. Whiteboard Memory Mnemonic: C-G-S-D

> 🧠 **Remember the 4 Columns**:  
> **C** &rarr; **Client** *(Views + React Query Cache + Local Storage)*  
> **G** &rarr; **Gateway** *(Auth + Rate Limiting + SSE Router)*  
> **S** &rarr; **Services** *(Feed Generation + Post/Reaction Service)*  
> **D** &rarr; **Databases** *(Postgres + Redis Cache + Media CDN)*

---

### 4. Common Beginner Mistake

> ❌ **Mistake**: Drawing lines and arrows before drawing box containers, or cluttering the board with detailed code syntax rather than clean architectural boundaries.  
> ✅ **Correction**: Draw the 4 core column boundaries first (**Client &rarr; Gateway &rarr; Services &rarr; Storage**), label each box clearly in block letters, and draw directional arrows as you speak through the request flow.
