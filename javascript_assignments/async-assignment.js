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

function greet(){
    console.log("Hello");
}
function welcome(){
    console.log("Welcome");
}
greet();
welcome();

// 2. Blocking Behaviour
// Q1. Write a program that prints "Start", then uses a while loop to block execution for 5 seconds, and finally prints "End".
console.log("Start");

let start = Date.now();

while (Date.now() - start < 5000) {
    // Block the program for 5 seconds
}

console.log("End");

// Q2. Write a program using a for loop that prints numbers from 1 to 10. Observe whether the statement after the loop executes before or after all iterations are completed.
console.log("start")
for(i=0;i<4;i++){
    console.log(i)
}
console.log("end")

// 3. Asynchronous Execution
// Q1. Write a program that prints "Program Started", schedules a message "Task Completed" after 3 seconds using setTimeout(), and immediately prints "Program Ended".

console.log("Program Started")
setTimeout(()=>{
    console.log("Task Completed")
    console.log("Program Ended")
},3000)

// Q2. Write a program that schedules two different messages using setTimeout():

// Print "Hello Students" after 2 seconds.
// Print "Welcome to JavaScript" after 4 seconds.
setTimeout(()=>{
    console.log("Hello Students")
},2000)
setTimeout(()=>{
    console.log("Welcome to JavaScript")
},4000)

// 4. Synchronous vs AsyQ1. Write a program containing:

// Two console.log() statements.

// One setTimeout() with a delay of 2 seconds.
// Two more console.log() statements.
// Observe the difference between synchronous and asynchronous execution.nchronous Execution

console.log("1")
console.log("2")
setTimeout(()=>{
    console.log("after 2 seconds!")
},2000)
console.log("3")
console.log("4")

// Q2. Predict the output of the following code before executing it:

// console.log("A");

// setTimeout(() => {
//   console.log("B");
// }, 2000);

// console.log("C");

// setTimeout(() => {
//   console.log("D");
// }, 1000);

// console.log("E");
// Write the correct output and explain why.

// output:A
// C
// E
// D
// B

// Program Starts
//       │
//       ▼
// Print A
//       │
//       ▼
// Start 2-second timer for B
//       │
//       ▼
// Print C
//       │
//       ▼
// Start 1-second timer for D
//       │
//       ▼
// Print E
//       │
//       ▼
// 1 second completed
//       │
//       ▼
// Print D
//       │
//       ▼
// 2 seconds completed
//       │
//       ▼
// Print B
// Why does this happen?
// - console.log() statements are synchronous, so they execute immediately.
// - setTimeout() is asynchronous. It starts a timer and lets JavaScript continue executing the next lines.
// - The callback runs only after:
//   1. the timer finishes, and
//   2. the Call Stack is empty.

// 5. Need for Asynchronous Programming
// Q1. Imagine you are developing a website where a user clicks a button to fetch student details from a server. Write a simple program using setTimeout() to 
// simulate fetching student details after 3 seconds. Print "Loading student details..." immediately and display "Student details received" after the delay.
console.log("Loading student details...");
setTimeout(()=>{
    console.log("Student details received")
},3000)

// Q2. Create a simple program that simulates a food delivery process:

// Print "Order placed".
// After 2 seconds, print "Food is being prepared".
// After another 3 seconds, print "Food is ready for delivery".
// Print "You can continue using the application" immediately after starting the process.

console.log("Order placed");
console.log("You can continue using the application");
setTimeout(()=>{
    console.log("Food is being prepared")
},2000)
setTimeout(()=>{
    console.log("Food is ready for delivery")
},3000)

// 6. Asynchronous Features in JavaScript
// Q1. setTimeout()
// Write a program using setTimeout() to display "Happy Coding!" after 5 seconds.
setTimeout(()=>{
    console.log("Happy Coding!")
},5000)

// Q2. setInterval()
// Create a digital timer using setInterval() that:

// Starts counting from 1.
// Displays the count after every 1 second.
// Stops automatically when the count reaches 10 using clearInterval().

// let count=1;
// const timer  = setInterval(()=>{
//     console.log(count);

//     if(count==10){
//         clearInterval(timer);
//     }
//     count++
// },1000)

// Q3. Promises
// Create a Promise that resolves with the message "Registration Successful".
// Use .then() to display the resolved message.
const registration = new Promise((resolve, reject) => {
    resolve("Registration Successful");
});

registration.then((message) => {
    console.log(message);
});
// Q4. Async and Await
// Create an asynchronous function named getStudentData().
// Use await with Promise.resolve() to get "Student data received".
// Display the result using console.log().

async function getStudentData(){
    const data = await Promise.resolve("Student data received");
    console.log(data);
}
getStudentData();

// 7. Understanding Asynchronous Execution
// Q1. Predict the output of the following code before executing it:
// console.log("Start");
// setTimeout(() => {
//   console.log("Task 1");
// }, 2000);
// console.log("Middle");
// setTimeout(() => {
//   console.log("Task 2");
// }, 1000);
// console.log("End");
// Write the output in the correct order.

// Start
// Middle
// End
// Task 2
// Task 1

// Q2. Create a program that uses all three of the following:
// A normal function.
// setTimeout().
// setInterval().
// Print suitable messages from each and observe their execution order. Stop the interval after 3 executions.

function greet(){
    console.log("welcome!")
}
greet();
setTimeout(()=>{
    console.log("setTimeout example!")
},1000)
let count=1
const timer = setInterval(()=>{
    console.log(count);
    if(count==10){
        clearInterval(timer);
    }
    count++
},1000)

// 7.Practice Questions – Callbacks in JavaScript
// Section A: Multiple Choice Questions
// 1. What is a callback in JavaScript?

// a) A function that calls itself
// b) A function passed as an argument to another function
// c) A function that always runs immediately
// d) A built-in JavaScript method
// option b

// 2. Which of the following is an example of a callback?
// a) console.log("Hello")
// b) setTimeout(function() {}, 1000)
// c) let x = 10
// d) return true
// Option: (b) setTimeout(function() {}, 1000)

// 3. What is the main problem with deeply nested callbacks?

// a) They run faster
// b) They cause Callback Hell
// c) They are not allowed in JavaScript
// d) They only work with promises
// option :b) They cause Callback Hell

// 4. In the following code, which function is the callback?

// function greet(name, callback) {
//   console.log("Hello " + name);
//   callback();
// }

// greet("Alex", sayBye);
// a) greet
// b) sayBye
// c) console.log
// d) None
// Option: (b) sayBye

// Section B: Predict the Output
// 5. What will be the output of the following code?

// console.log("A");

// setTimeout(function() {
//   console.log("B");
// }, 0);
// console.log("C");
// output:
// A
// C
// B

// 6. What will be the output?

// function first(callback) {
//   console.log("First");
//   callback();
// }

// function second() {
//   console.log("Second");
// }

// first(second);
// console.log("Third");
// output:
// First
// Second
// Third

// 7. Predict the output:

// console.log("Start");

// setTimeout(() => {
//   console.log("Middle");
// }, 2000);

// console.log("End");
// output:
// Start
// End
// Middle

// Section C: Identify the Callback
// 8. In the code below, identify the callback function:
// const numbers = [1, 2, 3]
// numbers.forEach(function(num) {
//   console.log(num * 2);
// });

// The callback function is:
// function(num) {
//     console.log(num * 2);
// }

// 9. Identify the callback in this code:

// button.addEventListener("click", function() {
//   console.log("Button clicked");
// });
// The callback function is:
// function() {
//     console.log("Button clicked");
// }

// Section D: Write Code
// 10. Write a function called processUser that accepts a name and a callback.
// The function should print "Processing user: <name>" and then call the callback.
function processUser(name, callback){
    console.log("Processing user:",name)
    callback();
}
function greet(){
    console.log("this is  a callback!")
}
processUser("angel",greet)

// 11. Create a simple example using setTimeout where a callback prints "Task completed" after 3 seconds.
setTimeout(()=>{
     console.log("Task completed")
},3000)

// 12. Write a function calculate that takes two numbers and a callback.
// The callback should decide whether to add or multiply the numbers.
// Example usage:

// calculate(5, 3, add);      // should print 8
// calculate(5, 3, multiply); // should print 15

function calculate(num1,num2,callback){
    //deciding calling to which function 
    callback(num1,num2);
}
function add(num1,num2){
    console.log(num1+num2)
}
function multiply(num1,num2){
    console .log(num1*num2)
}

calculate(5, 3, add); 
calculate(5, 3, multiply); 

// Section E: Conceptual Questions
// 13. What is Callback Hell? Explain with a short example.
// When you nest many callbacks inside each other, the code becomes hard to read and maintain.
// getUser(function(user) {
//   getOrders(user.id, function(orders) {
//     getOrderDetails(orders[0], function(details) {
//       console.log(details);
//       // more nesting...
//     });
//   });
// });
// This pyramid shape is called Callback Hell (or Pyramid of Doom).

// 14. Why do we need callbacks in JavaScript?
// JavaScript is single-threaded. Callbacks help us handle asynchronous tasks without blocking the rest of the code.

// 15. What is the difference between a normal function and a callback function?
// Normal Function
// 1.A normal function is called directly by the programmer.
// 2.It executes immediately when called.
// 3.It is called using its name followed by ().
// Callback Function
// 1.A callback function is passed as an argument to another function.
// 2.It executes later, when the other function decides to call it.
// 3.It is called by another function, event, or timer.

// 16. Name three common places where callbacks are used in JavaScript.
// 1.setTimeout / setInterval
// 2.Event listeners (addEventListener)
// 3.Array methods (forEach, map, filter)

// 17. How can we avoid Callback Hell?
// Modern JavaScript prefers:
// 1.Promises
// 2.Async/Await

// Section F: Fix the Code / Debug
// 18. The following code has a problem. Fix it so that it works correctly.
function greet(name, callback) {
  console.log("Hello " + name);
}

greet("Alex", function() {
  console.log("Welcome!");
});
// output:
// function greet(name, callback) {
//   console.log("Hello " + name);

//   callback();   // Calling the callback
// }

// greet("Alex", function() {
//   console.log("Welcome!");
// });

// 19. Rewrite the following nested callbacks in a cleaner way (you can just explain the approach or write improved structure):

// getUser(function(user) {
//   getPosts(user.id, function(posts) {
//     getComments(posts[0].id, function(comments) {
//       console.log(comments);
//     });
//   });
// });

// function showComments(comments) {
//     console.log(comments);
// }

// function loadPosts(posts) {
//     getComments(posts[0].id, showComments);
// }

// function loadUser(user) {
//     getPosts(user.id, loadPosts);
// }

// getUser(loadUser);

// 20. Create a small program that:

// Prints "Starting process..."
// Waits 2 seconds using setTimeout
// Then prints "Process completed!" using a callback
console.log("Starting process...")
setTimeout(()=>{
   console.log("Process completed!") 
},2000)





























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
