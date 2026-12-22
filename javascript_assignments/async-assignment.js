// Practice Questions
// Q1. Write a JavaScript program to print the following messages in the given order using console.log():

// Wake up
// Get ready
// Go to college
// Attend lecture

console.log("Wake up")
console.log("Get ready")
console.log("Go to college")
console.log("Attend lecture")

// Q2. Create two functions, greet() and welcome(). Call them one after another and observe the order in which their messages are printed.

function(greet(),{
    
}) 








































// Part A: Theory Questions
// // Level 1 – Basic Understanding

// What is synchronous execution in JavaScript? Explain with a simple example.
// Asynchronous execution allows javascript to start a time-consuming task
//  and continue executing the other code without waiting for that task to finish.
// example: console.log("program started")
// setTimeout(()=>{
//     console.log("Task completeed");
// },2000);
// console.log("program ended")

// What is meant by blocking behaviour? Give one real-life analogy.
// Blocking occurs when a task takes time to complete and prevent javascript from executing other code .
// example : console.log("Program started");

// let start = Date.now();

// while (Date.now() - start < 3000) {
//   // Waiting for 3 seconds
// }

// console.log("Program ended");

// What is asynchronous execution? How is it different from synchronous execution?
// Synchronous:
// 1.Executes one statement after another.
// 2.Waits for the current operation to finish.
// 3.Long-running tasks can block execution.
// 4.Example: Normal functions and loops.
// Asynchronous
// 1.Allows other code to execute while waiting for certain tasks.
// 2.Does not block the main execution flow while waiting.
// 3.Helps avoid blocking during waiting operations.
// 4.Example: Timers, network requests and file operations.

// Why Imagine you are developing a website.

// When a user clicks the Login button:

// The website sends login details to the server.
// The server checks the details.
// The server sends a response.
// This process may take some time.

// If JavaScript waited synchronously for the server response, the website could become unresponsive.

// With asynchronous programming:

// The request is started.
// JavaScript can continue handling other work.
// The response is processed when it arrives.does JavaScript need asynchronous programming?

// What is the purpose of setTimeout()?
// Executes a callback function after a specified delay.

// What is the purpose of setInterval()?
// Executes a callback function repeatedly after a specified time interval.

// Write the basic syntax of setTimeout() and setInterval().
// setTimeout(()=>{
//     console.log("hello!")
// },2000);

// setInterval(()=>{
//     console.log("hello!")
// },2000)
// Level 2 – Conceptual Understanding
// Explain the difference between synchronous and asynchronous execution using a table.
// What is asynchronous execution? How is it different from synchronous execution?
// Synchronous:
// 1.Executes one statement after another.
// 2.Waits for the current operation to finish.
// 3.Long-running tasks can block execution.
// 4.Example: Normal functions and loops.
// Asynchronous
// 1.Allows other code to execute while waiting for certain tasks.
// 2.Does not block the main execution flow while waiting.
// 3.Helps avoid blocking during waiting operations.
// 4.Example: Timers, network requests and file operations.

// Why does a long-running while loop freeze the browser or program?
// JavaScript executes code synchronously by default.
// JavaScript cannot execute the next statement during this time.
// The program continues only after the loop finishes.
// What happens when we use setTimeout() with a delay of 0 milliseconds? Does it run immediately? Explain.

// Can JavaScript execute multiple statements at the exact same time? Justify your answer.
// No. JavaScript cannot execute multiple statements at the exact same time because it is single-threaded.

// A thread is like a worker that performs tasks.

// JavaScript has only one main thread, so it executes one statement at a time, in the order they appear.
// JavaScript uses:
// - Web APIs (provided by the browser)
// - Callback Queue
// - Event Loop
// These allow long-running tasks (like timers or network requests) to happen in the background while JavaScript continues executing other code.

// So although JavaScript appears to do many things at once, it still executes one piece of JavaScript code at a time.
// Explain why the following output occurs:
// console.log("A");
// setTimeout(() => console.log("B"), 0);
// console.log("C");
// - JavaScript gives the timer to the browser (Web API).
// - The browser starts the timer.
// - When the timer finishes (0 ms), the callback is placed in the Callback Queue.
// - It does not execute immediately.
// console.log("A")
//       ↓
// Print A
//       ↓
// setTimeout()
//       ↓
// Browser starts timer (0 ms)
//       ↓
// JavaScript continues
//       ↓
// console.log("C")
//       ↓
// Print C
//       ↓
// Call Stack becomes empty
//       ↓
// Event Loop moves callback
//       ↓
// Print B

// What is the role of the callback function in setTimeout() and setInterval()?
// A callback function is a function that is passed as an argument to another function and is executed later.
// Role
// - Waits for the specified time.
// - Executes only once after the delay

// Part B: Practical / Coding Questions
// Q1. Predict the output of the following code and explain the reason:

// console.log("One");

// setTimeout(() => {
//   console.log("Two");
// }, 1000);

// console.log("Three");

// setTimeout(() => {
//   console.log("Four");
// }, 0);

// console.log("Five");
// output:
// One
// Three
// Five
// Four
// Two
// 1. "One" prints immediately.
// 2. setTimeout("Two", 1000) starts a 1-second timer.
// 3. "Three" prints immediately.
// 4. setTimeout("Four", 0) is sent to the browser. Even with 0ms, it waits until the Call Stack is empty.
// 5. "Five" prints immediately.
// 6. After the Call Stack becomes empty, "Four" is printed.
// 7. After 1 second, "Two" is printed.
// Q2. Write a program that prints "Loading..." immediately and then prints "Data Loaded Successfully" after 4 seconds using setTimeout().
// console.log("Loading...");
// setTimeout(()=>{
//     console.log("Data Loaded Successfully")
// },4000)
// Q3. Create a program using setInterval() that prints "Hello Students" every 2 seconds. Stop the interval after it has run 4 times using clearInterval().
// let count = 0;

// const timer = setInterval(() => {
//     console.log("Hello Students");
//     count++;

//     if (count === 4) {
//         clearInterval(timer);
//     }
// }, 2000);
// Q4. Write a program that contains:

// Two normal console.log() statements
// One setTimeout() with 3 seconds delay
// One setInterval() that runs every 1 second and stops after 3 times
// Observe and write the complete output order.

// console.log("start!")
// setTimeout(()=>{
//     console.log("time out!")
// },3000)
// let count=0 
// let time=setInterval(()=>{
//     console.log("interval",count)
//     count++
//     if(count==4){
//         clearInterval(time);
//     }
// },1000);

// console.log("end")
// Q5 Create a program that simulates a traffic light system using setTimeout():

// Print "Red Light" immediately
// After 3 seconds, print "Yellow Light"
// After another 2 seconds, print "Green Light"
// After another 4 seconds, print "Traffic Light Cycle Completed"
// console.log("Red Light")
// setTimeout(()=>{
//     console.log("Yellow Light")
// },3000)
// setTimeout(()=>{
//     console.log("Green Light")
// },2000)
// setTimeout(()=>{
//     console.log("Traffic Light Cycle Completed")
// },4000)

// Q6. Predict the complete output of the following code with proper explanation:

// console.log("Start");

// setTimeout(() => {
//   console.log("Timeout 1");
// }, 2000);

// setTimeout(() => {
//   console.log("Timeout 2");
// }, 1000);

// let i = 1;
// const timer = setInterval(() => {
//   console.log("Interval:", i);
//   i++;
//   if (i > 3) {
//     clearInterval(timer);
//     console.log("Interval stopped");
//   }
// }, 500);

// console.log("End");
// Start
// End
// Interval: 1
// Timeout 2
// Interval: 2
// Interval: 3
// Interval stopped
// Timeout 1
// 1. Both are placed in the Callback Queue.
// 2. The Event Loop checks if the Call Stack is empty.
// 3. It moves one callback at a time to the Call Stack.
// 4. The callback that enters the queue first is usually executed first.

// Q7. Create a small simulation of a student login system:

// Print "Login request sent to server..."
// After 3 seconds, print "Validating credentials..."
// After another 2 seconds, print "Login Successful"
// Print "User can continue using the website" immediately after sending the login request
// console.log("Login request sent to server...");
// console.log("User can continue using the website");
// setTimeout(()=>{
//   console.log("Login Successful")
// },2000)
// setTimeout(()=>{
//   console.log("Validating credentials...")
// },3000)

// Part C: Short Answer / Observation Questions
// What is the difference in behaviour between a normal function and a function passed to setTimeout()?
// A normal function executes immediately when it is called.
// A function passed to setTimeout() executes after the specified delay.

// Why does code written after setTimeout() execute before the callback of setTimeout()?
// Because setTimeout() does not stop the program. It only starts a timer and lets JavaScript continue executing the next lines of code. When the timer finishes, the callback is placed in the Callback Queue and runs only after the Call Stack is empty.

// When should we prefer setInterval() over setTimeout()?
// Use setInterval() when you want to repeat a task automatically at regular intervals.
// Examples
// - Digital clock
// - Stopwatch
// - Countdown timer
// - Auto-refreshing data
// - Animation

// What happens if we forget to use clearInterval()?
// The interval will keep running forever (or until the page is closed). It will continue executing the callback repeatedly, which can waste memory and CPU resources.

// Explain one real-life situation where asynchronous programming is necessary.

// A login system is a real-life example.

// When a user clicks the Login button, the website sends the login details to the server. While waiting for the server's response, the user can still scroll, click buttons, or use other parts of the website. When the server responds, JavaScript processes the result. This keeps the website responsive and provides a better user experience.
