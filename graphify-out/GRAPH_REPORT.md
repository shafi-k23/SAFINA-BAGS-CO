# Graph Report - C:\Users\HP\Desktop\SAFINA-BAGS-CO  (2026-05-12)

## Corpus Check
- 92 files · ~150,342 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 101 nodes · 145 edges · 10 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]

## God Nodes (most connected - your core abstractions)
1. `staggerContainer()` - 7 edges
2. `useA11yVariants()` - 7 edges
3. `sendMessage()` - 6 edges
4. `prefetchRoute()` - 4 edges
5. `getReviews()` - 4 edges
6. `useSEO()` - 4 edges
7. `staggerChild` - 4 edges
8. `viewportOnce` - 4 edges
9. `FullReviewSystem()` - 3 edges
10. `ReviewsPreview()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `ExtraSections()` --calls--> `buildSrcSet()`  [INFERRED]
  src/components/ExtraSections.jsx → src/Carousel.jsx
- `RecentOrdersGallery()` --calls--> `staggerContainer()`  [EXTRACTED]
  src/components/RecentOrdersGallery.jsx → src/utils/motion.js
- `FullReviewSystem()` --calls--> `useA11yVariants()`  [EXTRACTED]
  src/components/FullReviewSystem.jsx → src/utils/motion.js
- `FullReviewSystem()` --calls--> `staggerContainer()`  [EXTRACTED]
  src/components/FullReviewSystem.jsx → src/utils/motion.js
- `ReviewsPreview()` --calls--> `useA11yVariants()`  [EXTRACTED]
  src/components/ReviewsPreview.jsx → src/utils/motion.js

## Communities (10 total, 0 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.0
Nodes (5): prefetchRoute(), useSEO(), CollectionAndCraft(), Contact(), Home()

### Community 1 - "Community 1"
Cohesion: 0.0
Nodes (14): easeOut, fadeUpVariants, gentleSpring, imageHover, mobileMenuDrawer, mobileMenuItem, mobileMenuOverlay, mobileMenuStagger (+6 more)

### Community 2 - "Community 2"
Cohesion: 0.0
Nodes (12): ChatBubble(), parseMessageContent(), QUICK_REPLIES, conversationHistory, getApiUrl(), getLocalResponse(), MODELS, normalizeText() (+4 more)

### Community 3 - "Community 3"
Cohesion: 0.0
Nodes (14): FullReviewSystem(), recentOrders, RecentOrdersGallery(), ReviewsPreview(), getReviews(), initialReviews, saveReview(), cardHover (+6 more)

### Community 4 - "Community 4"
Cohesion: 0.0
Nodes (7): CollectionAndCraft, Contact, FloatingWhatsApp, Footer, Home, container, root

### Community 5 - "Community 5"
Cohesion: 0.0
Nodes (3): ExtraSections(), buildSrcSet(), products

## Knowledge Gaps
- **22 isolated node(s):** `Home`, `CollectionAndCraft`, `Contact`, `Footer`, `FloatingWhatsApp` (+17 more)
  These have ≤1 connection - possible missing edges or undocumented components.