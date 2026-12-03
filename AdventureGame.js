/*
Adventure Game
This game will be a text-based game where the player will be able
to make choices that affect the outcome of the game.
The player will be able to choose their own path and the story will change
based on their decisions.
*/
const readline = require("readline-sync");


// Display the game title
console.log("Welcome to the Adventure Game");

// Add a welcome message
console.log("Prepare yourself for an epic journey!");

// Get player name using readline-sync
let playerName = readline.question("What your name");

// creat variable for player stats
let gameRunning = true;
let playerHealth = 100;
let currentLocation = "village";
let playerGold = 20;
let inventory = [];