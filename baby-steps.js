/*
 * learnyounode - Lesson 2: BABY STEPS
 * -----------------------------------
 * Goal: add up all the numbers given on the command line and print the sum.
 *   Example: `node baby-steps.js 1 2 3` should print 6
 *
 * Node.js concepts in this lesson:
 *   - `process` is a global object that describes the running program.
 *   - `process.argv` ("argument vector") is an array holding the command-line
 *     words, all stored as strings:
 *       process.argv[0] -> path to the node program
 *       process.argv[1] -> path to this script
 *       process.argv[2] and later -> the numbers we were given
 *
 * References:
 *   - Node.js docs, process.argv:
 *     https://nodejs.org/api/process.html#processargv
 *   - learnyounode exercise text and hints (`learnyounode print`):
 *     https://github.com/workshopper/learnyounode
 */

// Start the running total at zero.
let sum = 0;

// Start the loop at index 2, because indexes 0 and 1 are not numbers we
// were given (they are the node path and the script path).
for (let i = 2; i < process.argv.length; i++) {
  // Everything in process.argv is a string, such as "5". Number() turns
  // "5" into the number 5. Without it, + would join the strings ("1" + "2"
  // gives "12") instead of adding them.
  sum += Number(process.argv[i]);
}

// Print the result to standard output.
console.log(sum);
