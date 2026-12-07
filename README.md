# Frontend Mentor - Results summary component solution

This is a solution to the [Results summary component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/results-summary-component-CE_K6s0maV). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- **Bonus**: Use the local JSON data to dynamically populate the content

### Screenshot

![](./assets/images/screenshot.png)

### Links

- Solution URL: [GitHub URL here](https://github.com/RoomForEpsilon/results-summary-component)
- Live Site URL: [Live site URL here](https://roomforepsilon.github.io/results-summary-component/)

## My process

### Built with

- Semantic HTML5 markup
- Flexbox
- Mobile-first workflow
- Sass

### What I learned

I attempted this challenge because I have difficulty styling an image when it switches from a column layout to a horizontal one.  I realized too late that this design uses a colored background instead of an image, so changing from a column layout to a horizontal one was easy.  Oh well.  The project also included a bonus objective, and that gave me more experience using JavaScript, so this project was beneficial to me overall.

I'm getting better at using JavaScript.  Adding the content using JavaScript instead of hard-coding it in HTML was straightforward for me.  The difficult part was using the `forEach()` method.  I'm still new to that kind of thing, and I ran into some errors with `async` and `await`.  That's a little advanced for me right now, but it's good to know I should work through some tutorials on those concepts.

The specific problem I ran into was that I had a function, `getData()`, that retrieved JSON, and I wanted to iterate over the objects in that JSON file, so I used the `forEach()` method.  However, the main problem was that `getData()` is an async function, and I needed to await it.  I couldn't simply write:

```js
await getData().forEach(...);
```

Instead, I needed to await the result of `getData()`.  So I eventually created a new function, awaited `getData()` inside it, and stored the result in a new variable. Then the code executed as I expected.  I still don't understand why `await getData().forEach(...)` doesn't work, but I can work through some MDN tutorials to understand it better.

### Continued development

I can see this project as a component of a larger project, like a math competition website.

### Useful resources

- [Working with JSON](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON) - This page helped me understand what JSON is.

### AI Collaboration

I asked ChatGPT to give me reading comprehension quizzes covering the web pages I read.  I also asked it questions when I couldn't figure something out.

## Author

- Frontend Mentor - [@RoomForEpsilon](https://www.frontendmentor.io/profile/RoomForEpsilon)
