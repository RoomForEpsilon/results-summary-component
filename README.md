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
- [Acknowledgments](#acknowledgments)

**Note: Delete this note and update the table of contents based on what sections you keep.**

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

I attempted this challenge because I have difficulty styling an image when it switches from a column layout to a horizontal one.  I realized too late that this does not use an image, but uses a colored background, so changing from column to horizontal was easy.  Oh well.  The project also included a bonus objective, and that gave me more experience using JavaScript, so this project was overall a benefit to me.

I'm getting better at using JavaScript.  Adding the content using Javascript instead of hard coding it in html was straightforward for me.  The difficult was using the forEach function.  I'm still new to that kind of thing, and I ran into some errors with await/async.  That's a little advanced for me right now, but it's good to know I should do some tutorials with those.

The specific problem I ran into was I had a function getData that retrieved JSON, and I wanted to iterate over the objects in that JSON file, so I used the forEach method.  However, the main problem was that getData is an async function, and I needed to await it.  I couldn't just 
```
await getData().forEach(...);
```
Instead, I needed to await the getData function.  So I eventually created a new function, awaited the getData inside it using a new variable, and then it executed as I thought it would.  I still don't understand why I can't await getData.forEach, but I can work through some MDN tutorials to give me a better chance to understand that.

### Continued development

I've had ideas of creating a math tutoring website

### Useful resources

- [Example resource 1](https://www.example.com) - This helped me for XYZ reason. I really liked this pattern and will use it going forward.
- [Example resource 2](https://www.example.com) - This is an amazing article which helped me finally understand XYZ. I'd recommend it to anyone still learning this concept.

**Note: Delete this note and replace the list above with resources that helped you during the challenge. These could come in handy for anyone viewing your solution or for yourself when you look back on this project in the future.**

### AI Collaboration

Describe how you used AI tools (if any) during this project. This helps demonstrate your ability to work effectively with AI assistants.

- What tools did you use (e.g., ChatGPT, Claude, GitHub Copilot)?
- How did you use them (e.g., debugging, generating boilerplate, brainstorming solutions)?
- What worked well? What didn't?

**Note: Delete this note and the content above if you didn't use AI, or replace with your own experience.**

## Author

- Website - [Add your name here](https://www.your-site.com)
- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
- Twitter - [@yourusername](https://www.twitter.com/yourusername)

**Note: Delete this note and add/remove/edit lines above based on what links you'd like to share.**

## Acknowledgments

This is where you can give a hat tip to anyone who helped you out on this project. Perhaps you worked in a team or got some inspiration from someone else's solution. This is the perfect place to give them some credit.

**Note: Delete this note and edit this section's content as necessary. If you completed this challenge by yourself, feel free to delete this section entirely.**
