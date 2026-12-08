# Math Adventure: The Kingdom of Numbers

A beginner-friendly Grade 3 math game made with HTML, CSS, and vanilla JavaScript.

## Run the game
1. Extract the ZIP file.
2. Open the `Math-Adventure` folder.
3. Double-click `index.html` to open it in a browser.
4. For editing, open the folder in VS Code.

## Project files
- `index.html` - screen structure and audio elements
- `style.css` - colors, layout, responsive design, and animations
- `script.js` - worlds, questions, scoring, stars, badges, and navigation

## Audio
Add your own MP3 files into `assets/audio/` with these exact names:
- `background.mp3` - cheerful looping background music
- `correct.mp3` - correct answer sound
- `incorrect.mp3` - incorrect answer sound
- `click.mp3` - button click
- `star.mp3` - star reward
- `level-complete.mp3` - world completion sound
- `victory.mp3` - final victory music

The game still works if these files are missing, but it will be silent. Browsers normally require a user click before audio can start.

## Images
The current visual design uses CSS gradients and emoji characters, so the game works without image files. You can add custom PNG artwork later and use it as a CSS background or an `<img>` element.

## Edit questions
Open `script.js` and find `const worlds` near the top. Each world has a `questions` array. A question must have:
- `question`: the text shown to the player
- `answers`: exactly four choices
- `correctAnswer`: the number that is correct

Make sure the correct answer is also one of the four choices.

## Add a world
Add another world object inside the `worlds` array. Give it a unique `id`, `name`, `topic`, `description`, `mascot`, `theme`, `badge`, and at least 10 question objects. Add a matching CSS theme class if you want a unique background. The next world unlocks after the previous world is completed.

## Customization
Change the color variables at the top of `style.css` inside `:root`. The main variables are `--purple`, `--pink`, `--yellow`, `--blue`, and `--green`.
