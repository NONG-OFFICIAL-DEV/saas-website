---
title: Why I choose [your stack] for client projects
slug: why-i-choose-my-stack
excerpt: Every stack is a set of tradeoffs, not a universal best answer. Here's how I think about the choice for a typical client project.
category: development
date: 2026-09-18
---

*Sample article — replace this content with your own writing before launch, including the stack name itself.*

I get asked fairly often why I build on [your stack] instead of whatever's trending that month. The honest answer isn't that it's objectively the best choice — it's that it fits the kind of projects I actually take on, and I'd rather be upfront about the reasoning than pretend there's one universal right answer.

## It has to be boring in the right places

A client project needs to still be maintainable in three years, possibly by someone other than me. That rules out anything that depends on a tool still being actively maintained, well-documented, and easy to hire for later. Exciting and new is a fine choice for a personal project; it's a liability for something a business depends on.

## A small, representative example

Here's roughly the shape of a typical page component in projects like this — nothing exotic, just clear, readable structure that a future developer can pick up without a learning curve:

```ts
export async function getPageData(slug: string) {
  const page = await fetchContent(slug)
  if (!page) {
    throw createNotFoundError(slug)
  }
  return page
}
```

> The goal isn't clever code. It's code that reads the same way six months from now as it did the day it was written.

## It has to scale down as well as up

Most client projects start small — a handful of pages, a simple form, maybe one integration. The stack needs to be just as comfortable staying that size permanently as it is growing into something bigger later. Tools built assuming every project becomes a large application add overhead that a small, permanently small site never gets any benefit from.

## It has to be something I can stand behind for support

If something breaks at 11pm, I need to be able to reason about the whole system quickly. That's a strong pull toward tools I know deeply over tools that are marginally more fashionable. Depth of familiarity with a slightly older tool usually beats shallow familiarity with a newer one, especially under time pressure.

None of this means [your stack] is the right choice for every project, or that other approaches are wrong. It's the stack that matches how I work and what I optimize for — maintainability and reliability over novelty. If a project's requirements genuinely call for something else, that's a conversation worth having early, not a reason to force a bad fit.
