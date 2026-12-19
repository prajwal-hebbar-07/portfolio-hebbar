# Requirements

## Contract rate designs

Portfolio by Hebbar this is the paper design file. It includes /auth, /desktop, and /ops designs. I see that the calculations are not consistent and not matching. /auth is fine, but the other designs are not.

Based on the calculations done for payments, hourly rates, weekly rates, and monthly rates, do the same for the others as well. In Ops, there are two different prices, so show them in a different way where both are visible and easily understood by the person who wants to take up the contract.

The end-to-end in the ops page should be $35 per hour. In the desktop app, if the web app is already available and we do not need to build from scratch, let's say the web application (a React-based application that will run on the web) is already available. We don't have to build from scratch.
- If I just have to convert that into a PWA, it will be $15/hour or $20/hour.
- If I have to just use the web application and package it into a REST and online thing, that would be $20/hour.
- The first one: if the web app is already available and I just have to convert it into a PWA, $15.
- This would be $20.
- If I have to build from scratch, that would be $30.

Fix the math in the other two pages that I created.

## Build the site from the Paper design (2026-12-19)

The UI is ready, and all the pages are there in the Paper design file Portfolio by Hebbar.

Build everything, and none of the pages, like /ads [read as /auth] or /ops, are linked on the main page. This way, no one who is just entering the main page knows that these are the contractor-related pages, which will be sent only to the contractor.

Have a theme file that will carry the theme so we can use it everywhere, and build components that can be reused across the pages.

Don't build everything word for word, line by line. Divide it into components and sections that can be reused, make it reusable, and then build it.

## Book a Call on the pricing table (2026-12-19)

This part looks very bad. Can you figure out a better way to add the "Book a Call" part somewhere in this table or in this part? In art, there are different cards, and this "Book a Call" placement makes a lot of difference.

Thing is, I don't need three buttons because all three will go to the same place, so I just need one button.
