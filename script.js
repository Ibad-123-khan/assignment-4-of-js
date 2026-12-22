
// JavaScript Assignment #4
// Logical Operators


// Step 1: Logical AND (&&)

// A student can enter the exam if age is 18 or above
// AND fee is paid.

let age = 20;
let feePaid = true;

let examAllowed = age >= 18 && feePaid;

console.log("Exam Permission:", examAllowed);


// Step 2: Logical OR (||)

// A user can login if email is correct
// OR phone number is correct.

let emailCorrect = true;
let phoneCorrect = false;

let loginAllowed = emailCorrect || phoneCorrect;

console.log("Login Permission:", loginAllowed);


// Step 3: Logical NOT (!)

// If a user is not blocked, access is allowed.

let isBlocked = false;

let accessAllowed = !isBlocked;

console.log("Website Access:", accessAllowed);


// Step 4: Combine Logical Operators

// A user gets a special discount if:
// User is logged in AND
// (User is premium OR has a coupon).

let isLoggedIn = true;
let isPremium = false;
let hasCoupon = true;

let specialDiscount = isLoggedIn && (isPremium || hasCoupon);

console.log("Special Discount:", specialDiscount);


// Step 5: Practice Task

// Change values and observe the results.

// Example 1: Age below 18
age = 16;
feePaid = true;

console.log("Exam Permission Updated:", age >= 18 && feePaid);

// Example 2: Both login conditions false
emailCorrect = false;
phoneCorrect = false;

console.log("Login Permission Updated:", emailCorrect || phoneCorrect);

// Example 3: User is blocked
isBlocked = true;

console.log("Website Access Updated:", !isBlocked);

// Example 4: User is not logged in
isLoggedIn = false;

console.log("Discount Updated:", isLoggedIn && (isPremium || hasCoupon));


// Observations:
// AND (&&) requires both conditions to be true.
// OR (||) requires at least one condition to be true.
// NOT (!) reverses true into false and false into true.
