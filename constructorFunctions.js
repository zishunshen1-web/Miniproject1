/**
 * Define the Course and Assignment concepts using the constructor functions
 */

// Creates an Assignment object with a title and due date.
function Assignment(title, dueDate) {
    this.title = title;
    this.dueDate = dueDate;
}

// Prints assignment details in the same style as plainObjects.js
Assignment.prototype.printAssignment = function () {
    console.log('   Title: ' + this.title + ' | Due Date: ' + this.dueDate);
};



// Creates a Course object with basic course information
// and an array to store Assignment objects.
function Course(courseName, instructor, creditHours) {
    this.courseName = courseName;
    this.instructor = instructor;
    this.creditHours = creditHours;
    this.assignments = []; // stores Assignment instances
}

// Helper method: adds an Assignment object to the course
Course.prototype.addAssignment = function (assignment) {
    this.assignments.push(assignment);
};

// Prints all course information and its assignments.
// Output MUST match plainObjects.js exactly.
Course.prototype.courseInfo = function () {
    console.log('Course: ' + this.courseName +
                ' | Instructor: ' + this.instructor +
                ' | Credit Hours: ' + this.creditHours);
    console.log('Assignments >>>');
    for (let a of this.assignments) {
        a.printAssignment();
    }
};



// Assignment objects
let a1 = new Assignment('Project Proposal', 'Jan 15');
let a2 = new Assignment('Midterm Report', 'Feb 20');
let a3 = new Assignment('Final Report', 'Mar 30');
let a4 = new Assignment('Presentation', 'Apr 10');



// create the objects using the constructor functions

let c1 = new Course('Software Engineering', 'Dr. Pepper', 3);
c1.addAssignment(a1);
c1.addAssignment(a2);

let c2 = new Course('Data Science', 'Dr. Evil', 6);
c2.addAssignment(a3);
c2.addAssignment(a4);


c1.courseInfo();
c2.courseInfo();




