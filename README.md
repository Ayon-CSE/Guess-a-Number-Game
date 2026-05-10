# Number Guessing Game

A modern, interactive number guessing game built with vanilla JavaScript, HTML5, and CSS3. This project demonstrates core web development fundamentals including DOM manipulation, event handling, input validation, and dynamic UI updates.

## Project Overview

The Number Guessing Game is a full-featured web application where users attempt to guess a randomly generated number between 1 and 100. The game provides real-time feedback and tracks user attempts, offering an engaging and responsive user experience.

## Features

- **Random Number Generation**: Generates a cryptographically appropriate random number between 1 and 100
- **Input Validation**: Comprehensive validation to ensure users enter valid numeric values within the specified range
- **Real-time Feedback**: Immediate feedback indicating whether the guess is too high, too low, or correct
- **Attempt Tracking**: Visual display of previous guesses and remaining attempts (maximum 10)
- **Responsive Design**: Fully responsive UI that adapts to different screen sizes
- **Game Reset**: Ability to restart the game and play multiple rounds
- **Modern UI**: Professional dark theme with green accent colors and smooth interactions

## Technical Implementation

### Technologies Used

- **HTML5**: Semantic markup for accessible structure
- **CSS3**: Modern styling with flexbox, gradients, and responsive design patterns
- **JavaScript (ES6+)**: Core game logic including:
  - DOM manipulation and event listeners
  - Conditional logic and flow control
  - Function composition and modular code structure
  - Input validation and error handling

### Key JavaScript Concepts Demonstrated

- Event handling with `addEventListener()`
- DOM element selection and manipulation
- String template literals for dynamic content
- Array operations for tracking game state
- Conditional statements for game logic
- Function organization and separation of concerns
- Document object model (DOM) traversal

## Game Mechanics

### How to Play

1. Enter a number between 1 and 100 in the input field
2. Click the "Submit" button
3. The game provides feedback:
   - "Your guess is too high" - number is greater than the target
   - "Your guess is too low" - number is less than the target
   - "You guessed it right!" - correct number reached
4. Continue guessing within 10 attempts
5. Game ends when the correct number is found or 10 attempts are exhausted
6. Click "Start new Game" to play again

### Input Validation

The application validates all inputs to ensure:

- Value is numeric (not NaN)
- Value is within range (1-100)
- Value is not empty
- Invalid entries trigger user-friendly alert messages

## Code Architecture

### Function Structure

```
valid(num)
├── Input validation
├── updateGuess(num) - Display guess and update attempts
├── checkGuess(num) - Compare and provide feedback
└── Game over check

checkGuess(num)
├── Compare with randomNum
├── Display appropriate message
└── End game if correct

updateGuess(num)
├── Clear input field
├── Add to guess history
├── Increment attempts counter
└── Update remaining attempts display

endGame()
├── Disable input
├── Create restart button
└── Initialize newGame()

newGame()
└── Reset all game variables and UI
```

## Screenshots

### Game Interface - Initial State

![Game Initial State](Screenshot%202026-05-10%20115551.png)
The game interface displays the title, instructions, input field, and current game status.

### Active Gameplay

![Active Gameplay](Screenshot%202026-05-10%20115640.png)
Shows previous guesses, remaining attempts, and real-time feedback during gameplay.

### Game Feedback System

![Feedback System](Screenshot%202026-05-10%20120129.png)
Demonstrates the feedback mechanism that guides players with "too high" or "too low" messages.

### Game Over State

![Game Over](Screenshot%202026-05-10%20120210.png)
Displays the final game state with the "Start new Game" button for replaying.

## Design Features

### UI/UX Highlights

- **Color Scheme**: Professional dark background (#1a1a1a to #2d2d2d) with neon green accents (#00ff00, #1b7c2e)
- **Typography**: Clear hierarchy with distinct font sizes and weights
- **Contrast**: High contrast text for accessibility and readability
- **Spacing**: Proper padding and margins for visual organization
- **Borders**: Green accent borders highlighting interactive elements
- **Hover States**: Interactive feedback on buttons for user engagement

## Browser Compatibility

- Chrome/Chromium
- Firefox
- Safari
- Edge
- Mobile browsers

## Responsive Breakpoints

The application includes responsive design optimizations for:

- Desktop screens (600px and above)
- Tablet devices (600px and below)
- Mobile devices with adjusted font sizes and touch-friendly controls

## How to Run

1. Clone or download the project files
2. Open `index.html` in a modern web browser
3. Start guessing numbers

No build process or dependencies required - pure vanilla web technologies.

## File Structure

```
Guess-a-Number/
├── index.html      (Semantic HTML structure)
├── style.css       (Modern CSS with responsive design)
├── script.js       (JavaScript game logic)
└── README.md       (Project documentation)
```

## Learning Outcomes

This project effectively demonstrates:

- Core JavaScript fundamentals and DOM manipulation
- Event-driven programming paradigms
- Input validation and error handling best practices
- Responsive web design principles
- Code organization and function composition
- User interface design and UX considerations
- State management in client-side applications

## Potential Enhancements

Future improvements could include:

- Difficulty levels with varying number ranges
- Score tracking using localStorage
- Hint system
- Leaderboard functionality
- Sound effects and animations
- Mobile app version

## Professional Notes

This project showcases the ability to:

- Build functional, user-centric applications
- Write clean, maintainable JavaScript code
- Implement responsive design patterns
- Create professional user interfaces
- Apply fundamental programming concepts effectively

## Author Notes

Created as part of a comprehensive JavaScript learning journey, this project successfully combines technical proficiency with user experience design. The implementation prioritizes code clarity, performance, and accessibility.

---

**Project Status**: Complete and Fully Functional

**Last Updated**: May 2026
