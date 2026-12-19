# Recipe app
This is an app designed to relieve some cognitive load when doing tasks such as writing a grocery list or figuring out what to eat for dinner. And it's meant to do so while keeping you happy, healthy, and most importantly in possesion of as much of your hard earned money as possible.
## Planned features
- [ ] Core
  - [ ] Recipes
    - [ ] Create, delete, and edit recipes
    - [ ] Attributes of each recipe
      - [ ] title
      - [ ] description
      - [ ] servings
      - [ ] ingredients and quantities
      - [ ] prep time and cook time
    - [ ] recipe display
      - [ ] recipes will have a breakdown of that recipe's cost per serving as well as the total cost if you had to buy every ingredient from scratch
      - [ ] recipes will have a breakdown of the recipe's nutrition based on the nutrition of the ingredients
  - [ ] Ingredients
    - [ ] Create, delete, and edit ingredients
    - [ ] Attributes of each ingredient
      - [ ] ingredient
      - [ ] brand
      - [ ] nutrition facts - protein, fat, sugars, etc.
      - [ ] price observations
        - [ ] price observed
        - [ ] quantity of ingredient
        - [ ] Store where the price was observed
        - [ ] Date it was observed
- [ ] Stretch
  - [ ] recipes can be used as ingredients. e.g. if you have a recipe for a graham cracker crust you can use that recipe in any sort of pie or cheesecake or whatever else without having to copy it over. The hardest part of this will be the solver that ensures there are no circular references. 
  - [ ] Custom ingredient units. In addition to having the standard units for each ingredient class like cups, oz, etc. I'd like the user to be able to create custom unit for their ingredients and sub recipes. For example, a recipe woudl be able to take "5 small potatoes" instead of having to convert that to grams or cups or whatever.
  - [ ] Menu/shopping list. You can select recipes that you want to eat and how many servings you need (if youre meal prepping a larger batch or cooking a smaller batch of a recipe that would normally be for a larger group) and a grocery list will be built for you with all the ingredients you need and how much, how much they will probably cost, and what stores you need to go to to get them
    - [ ] even stretchier stretch goal: multiple solvers for the grocery break down to prioritize going to the least number of stores, lowest cost, least leftover ingredients, etc.
  - [ ] Pantry/fridge tracker
    - [ ] You can track each ingredient you currently have in your fridge/pantry, how much you have, expiration dates, and an option to automatically add it to your grocery list if you fall below a certain amount.
    - [ ] notifications/alerts (email?) about ingredients about to expire and reminders to update the quantities stored in the pantry
    - [ ] While viewing the pantry view there would also be an option to show all the recipes in your recipe book that you can make right now, and optionally any additional recipes that can be made with just a couple more ingredients (or instead of basing it on number of ingredients basing it on additional cost)
    - [ ] in the list of all the recipes you can see a third cost: how much it would cost to make the recipe taking into account your current pantry/fridge
  - [ ] tagging system for tagging recipes. Secondary stretch to this - small AI model trained on the tagging habbits of each user to help suggest tags for newly added recipes.
  - [ ] Price tracking over time - a graph view where you can see all the past price observations for any ingredients you select, or all the ingredients in a recipe, etc. This is so you can potentially observe any trends that might be useful for making food cheaper - like maybe it would be cheaper to buy the ingredients for your thanksgiving dinner 3 weeks before thanksgiving.
## Who is this even for?
This is primarily meant to be for my demographic --- that is, college students trying to figure out how to get all the nutrients they need without breaking the bank. I feel like most of us wind up giving up or going based on vibes, especially any of us who are neurodivergent, since we just don't have the time or energy to actually figure it out.
## Architecture & relation to course content
This app was hosted using a Cloudflare Worker. The frontend is React, provided by Vite.

Since cloudflare workers are serverless I wound up having to use Hono instead, which operates very similarly to Express, with just a few differences. The primary difference is that, instead of listening on a port and being called over the network, it pretends using a built in fetch function. The fetch function then sends the Request object through the pipeline, same as express would do, and returns out a Response object. The other major difference to express is it actually uses the onion middleware model we learned about in class, rather than the waterfall model that express uses.

Cloudflare provides a database called D1, which workers support natively and which has a built in migration system, so I just used that instead of trying to host a postgresql server. D1 uses sqlite syntax.
## AI Use
I wound up getting sick on Wednesday which slowed me down badly. Because of this I relented and installed Claude Code to help with some more menial tasks like writing boiler plate and to speed up bug hunting. I also had Claude write the first draft of most of the react frontends since that is what I had the least experience with and what was taking me the longest. I also used Claude to refresh myself on syntax things rather than trying to google and reading through docs.

Other than react and boilerplate (both of which I reviewed thoroughly) I did not allow claude to touch any actual files and just had it suggest specific changes; Claude writes code like me when I was 12.

Had I not gotten sick I am confident I could have reached this point and gone further without using Claude Code.
## Using the app
A test user, `JohnDoe`, with the password `cs2610ass5` has been provided to showcase the app. John has one recipe he has created, which is a taco salad recipe.
