# Recipe app
This is an app designed to relieve some cognitive load when doing tasks such as writing a grocery list or figuring out what to eat for dinner. And it's meant to do so while keeping you happy, healthy, and most importantly in possesion of as much of your hard earned money as possible.
## Core features
- Recipes
  - Create, delete, and edit recipes
  - Attributes of each recipe
    - title
    - description
    - servings
    - ingredients and quantities
    - prep time and cook time
  - recipe display
    - recipes will have a breakdown of that recipe's cost per serving as well as the total cost if you had to buy every ingredient from scratch
    - recipes will have a breakdown of the recipe's nutrition based on the nutrition of the ingredients
- Ingredients
  - Create, delete, and edit ingredients
  - Attributes of each ingredient
    - ingredient
    - brand
    - nutrition facts - protein, fat, sugars, etc.
    - price observations
      - price observed
      - quantity of ingredient
      - Store where the price was observed
      - Date it was observed
- recipes can be used as ingredients. e.g. if you have a recipe for a graham cracker crust you can use that recipe in any sort of pie or cheesecake or whatever else without having to copy it over. The hardest part of this will be the solver that ensures there are no circular references. 
## Stretch goals
- Custom ingredient units. In addition to having the standard units for each ingredient class like cups, oz, etc. I'd like the user to be able to create custom unit for their ingredients and sub recipes. For example, a recipe woudl be able to take "5 small potatoes" instead of having to convert that to grams or cups or whatever.
- Menu/shopping list. You can select recipes that you want to eat and how many servings you need (if youre meal prepping a larger batch or cooking a smaller batch of a recipe that would normally be for a larger group) and a grocery list will be built for you with all the ingredients you need and how much, how much they will probably cost, and what stores you need to go to to get them
  - even stretchier stretch goal: multiple solvers for the grocery break down to prioritize going to the least number of stores, lowest cost, least leftover ingredients, etc.
- Pantry/fridge tracker
  - You can track each ingredient you currently have in your fridge/pantry, how much you have, expiration dates, and an option to automatically add it to your grocery list if you fall below a certain amount.
  - notifications/alerts (email?) about ingredients about to expire and reminders to update the quantities stored in the pantry
  - While viewing the pantry view there would also be an option to show all the recipes in your recipe book that you can make right now, and optionally any additional recipes that can be made with just a couple more ingredients (or instead of basing it on number of ingredients basing it on additional cost)
  - in the list of all the recipes you can see a third cost: how much it would cost to make the recipe taking into account your current pantry/fridge
- tagging system for tagging recipes. Secondary stretch to this - small AI model trained on the tagging habbits of each user to help suggest tags for newly added recipes.
- Price tracking over time - a graph view where you can see all the past price observations for any ingredients you select, or all the ingredients in a recipe, etc. This is so you can potentially observe any trends that might be useful for making food cheaper - like maybe it would be cheaper to buy the ingredients for your thanksgiving dinner 3 weeks before thanksgiving.
## Who is this even for?
This is primarily meant to be for my demographic --- that is, college students trying to figure out how to get all the nutrients they need without breaking the bank. I feel like most of us wind up giving up or going based on vibes, especially any of us who are Neurodivergent, since we just don't have the time or energy to actually figure it out.
## Team makeup
Its just me. I'll be doing this project entirely myself.
## Relation to this course
The recipes and ingredients will all be stored in a postgresql database. The recipes will be served up via an Express API and then the frontend will be built using Vite and React. One thing I would like to do is to learn a more proper way of setting up the Vite connection to Express so that they are properly two different services, especially if I intend to potentially self host this service for the submission.
## AI Use
I do not plan to use AI on this assignment except for the most menial tasks of documentation research and maybe finding especially tricky bugs. Why would I shunt off every part of coding that makes it actually fun and intersting, becoming a passive bystander in my own education, just so I can give you a mediocre app that maybe does more stuff and maybe looks and feels more polished? If I have an agentic AI do any more than that then it will be done when I am at my absolute breaking point and this assignment will at that point become the least enjoyable project I have ever done in my entire career so far.
