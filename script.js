/* =====================================================
   WEB DEVELOPMENT PRACTICAL NO. 3
   Modern JavaScript (ES6+) Concepts
   ===================================================== */


/* =====================================================
   1. ARROW FUNCTIONS
   ===================================================== */

// Normal function
function normalFunction(a, b) {
    return a + b;
}

// Arrow function
const addNumbers = (a, b) => a + b;


// Function to demonstrate Arrow Function
function demonstrateArrowFunction() {

    const number1 = 20;
    const number2 = 30;

    const result = addNumbers(number1, number2);

    document.getElementById("arrowOutput").innerHTML = `
        <strong>Arrow Function Example</strong><br><br>

        Numbers: ${number1} and ${number2}<br>
        Result: ${result}<br><br>

        <code>const addNumbers = (a, b) => a + b;</code>
    `;
}


/* =====================================================
   2. TEMPLATE LITERALS
   ===================================================== */

function demonstrateTemplateLiteral() {

    const studentName = "Prathamesh";
    const subject = "Web Development";
    const practicalNumber = 3;

    const message = `
        Student Name: ${studentName}
        Subject: ${subject}
        Practical Number: ${practicalNumber}
        Topic: Modern JavaScript ES6+
    `;

    document.getElementById("templateOutput").innerHTML = `
        <strong>Template Literal Example</strong><br><br>

        ${message}

        <br>
        <code>
        const message = \`Student Name: \${studentName}
        Subject: \${subject}\`;
        </code>
    `;
}


/* =====================================================
   3. DESTRUCTURING ASSIGNMENT
   ===================================================== */

function demonstrateDestructuring() {

    // Array
    const subjects = [
        "JavaScript",
        "HTML",
        "CSS"
    ];

    // Array destructuring
    const [firstSubject, secondSubject, thirdSubject] = subjects;


    // Object
    const student = {
        name: "Prathamesh",
        rollNo: 66,
        branch: "Information Technology",
        college: "Indira College of Engineering and Management"
    };

    // Object destructuring
    const {
        name,
        rollNo,
        branch
    } = student;


    // Nested object
    const studentDetails = {
        studentName: "Prathamesh",
        marks: {
            javascript: 85,
            html: 90
        }
    };

    // Nested destructuring
    const {
        studentName,
        marks: {
            javascript,
            html
        }
    } = studentDetails;


    document.getElementById("destructuringOutput").innerHTML = `
        <strong>Array Destructuring</strong><br>
        First Subject: ${firstSubject}<br>
        Second Subject: ${secondSubject}<br>
        Third Subject: ${thirdSubject}<br><br>

        <strong>Object Destructuring</strong><br>
        Name: ${name}<br>
        Roll Number: ${rollNo}<br>
        Branch: ${branch}<br><br>

        <strong>Nested Destructuring</strong><br>
        Student: ${studentName}<br>
        JavaScript Marks: ${javascript}<br>
        HTML Marks: ${html}
    `;
}


/* =====================================================
   4. SPREAD OPERATOR
   ===================================================== */

function demonstrateSpread() {

    // Two arrays
    const frontend = [
        "HTML",
        "CSS",
        "JavaScript"
    ];

    const backend = [
        "Node.js",
        "MongoDB"
    ];


    // Merge arrays using spread operator
    const completeStack = [
        ...frontend,
        ...backend
    ];


    // Original object
    const student = {
        name: "Prathamesh",
        rollNo: 66
    };


    // Clone and add new property
    const updatedStudent = {
        ...student,
        branch: "Information Technology"
    };


    document.getElementById("spreadOutput").innerHTML = `
        <strong>Array Spread</strong><br>

        Frontend Technologies:
        ${frontend.join(", ")}<br>

        Backend Technologies:
        ${backend.join(", ")}<br>

        Merged Technologies:
        ${completeStack.join(", ")}<br><br>

        <strong>Object Spread</strong><br>

        Name: ${updatedStudent.name}<br>
        Roll Number: ${updatedStudent.rollNo}<br>
        Branch: ${updatedStudent.branch}
    `;
}


/* =====================================================
   5. REST PARAMETER
   ===================================================== */

// Rest parameter collects all arguments
const calculateTotal = (...numbers) => {

    return numbers.reduce(
        (total, number) => total + number,
        0
    );
};


function demonstrateRest() {

    const marks = [
        80,
        75,
        90,
        85,
        88
    ];

    const total = calculateTotal(...marks);

    const average = total / marks.length;


    document.getElementById("restOutput").innerHTML = `
        <strong>Rest Parameter Example</strong><br><br>

        Marks:
        ${marks.join(", ")}<br>

        Total Marks:
        ${total}<br>

        Average Marks:
        ${average.toFixed(2)}<br><br>

        <code>
        const calculateTotal = (...numbers) => {
            return numbers.reduce(
                (total, number) => total + number, 0
            );
        };
        </code>
    `;
}


/* =====================================================
   6. COMPLETE ES6+ DEMONSTRATION
   ===================================================== */

function runAllExamples() {

    // ---------------------------------------------
    // Arrow Function
    // ---------------------------------------------

    const multiply = (a, b) => a * b;

    const multiplicationResult = multiply(10, 5);


    // ---------------------------------------------
    // Template Literal
    // ---------------------------------------------

    const studentName = "Prathamesh";

    const introduction = `
        Hello ${studentName}!
        Welcome to the ES6+ demonstration.
    `;


    // ---------------------------------------------
    // Array Destructuring
    // ---------------------------------------------

    const technologies = [
        "HTML",
        "CSS",
        "JavaScript"
    ];

    const [
        technology1,
        technology2,
        technology3
    ] = technologies;


    // ---------------------------------------------
    // Object Destructuring
    // ---------------------------------------------

    const student = {
        name: "Prathamesh",
        rollNo: 66,
        branch: "Information Technology"
    };

    const {
        name,
        rollNo,
        branch
    } = student;


    // ---------------------------------------------
    // Spread Operator
    // ---------------------------------------------

    const additionalTechnologies = [
        "React",
        "Node.js"
    ];

    const allTechnologies = [
        ...technologies,
        ...additionalTechnologies
    ];


    // ---------------------------------------------
    // Rest Parameter
    // ---------------------------------------------

    const calculateSum = (...numbers) => {

        return numbers.reduce(
            (sum, number) => sum + number,
            0
        );
    };

    const total = calculateSum(10, 20, 30, 40);


    // ---------------------------------------------
    // Display all results
    // ---------------------------------------------

    document.getElementById("allOutput").innerHTML = `

        <strong>1. Arrow Function</strong><br>
        10 × 5 = ${multiplicationResult}

        <br><br>

        <strong>2. Template Literal</strong><br>
        ${introduction}

        <br>

        <strong>3. Array Destructuring</strong><br>
        Technology 1: ${technology1}<br>
        Technology 2: ${technology2}<br>
        Technology 3: ${technology3}

        <br><br>

        <strong>4. Object Destructuring</strong><br>
        Name: ${name}<br>
        Roll Number: ${rollNo}<br>
        Branch: ${branch}

        <br><br>

        <strong>5. Spread Operator</strong><br>
        All Technologies:
        ${allTechnologies.join(", ")}

        <br><br>

        <strong>6. Rest Parameter</strong><br>
        Sum of 10, 20, 30 and 40:
        ${total}
    `;
}


/* =====================================================
   END OF PRACTICAL
   ===================================================== */