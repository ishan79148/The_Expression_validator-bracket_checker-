if (typeof prompt === 'undefined') {
    const fs = require('fs');
    globalThis.prompt = function (message) {
        process.stdout.write(message + ': ');
        const buffer = Buffer.alloc(1024);
        try {
            const bytesRead = fs.readSync(0, buffer, 0, 1024, null);
            return buffer.toString('utf8', 0, bytesRead).trim();
        } catch (e) {
            return "";
        }
    };
};

// user input for equation
let user_equation = prompt("Enter your equation");

// defining empty stack
let stack = [];

// function for checking brackets
let check_brackets = () => {
    for (let i = 0; i < user_equation.length; i++) {
        let char = user_equation[i];

        // Push opening brackets to the stack
        if (char === '(' || char === '[' || char === '{') {
            stack.push(char);
        }
        // For closing brackets, check if they match the stack's top element
        else if (char === ')' || char === ']' || char === '}') {
            if (stack.length === 0) {
                return false; // Closing bracket with no matching opening bracket
            }
            let last = stack.pop();
            if ((char === ')' && last !== '(') ||
                (char === ']' && last !== '[') ||
                (char === '}' && last !== '{')) {
                return false; // Mismatched brackets
            }
        }
    }

    // If the stack is empty, all brackets were correctly matched and closed
    return stack.length === 0;
};

// Validate the equation and display the result
if (check_brackets()) {
    console.log("The expression is valid! All brackets are balanced.");
} else {
    console.log("The expression is invalid! Brackets are unbalanced or mismatched.");
}