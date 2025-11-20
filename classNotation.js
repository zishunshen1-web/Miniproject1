/**
 * Define the Course and Assignment concepts using the class notations
 */


// Represents an assignment with a title and due date.
class Assignment {
    constructor(title, dueDate) {
        this.title = title;
        this.dueDate = dueDate;
    }

    // Prints assignment information exactly like plainObjects.js
    printAssignment() {
        console.log('   Title: ' + this.title + ' | Due Date: ' + this.dueDate);
    }
}



// Represents a course that stores basic course info
// and a list of Assignment objects.
class Course {
    constructor(courseName, instructor, creditHours) {
        this.courseName = courseName;
        this.instructor = instructor;
        this.creditHours = creditHours;
        this.assignments = []; // list of Assignment instances
    }

    // Adds an Assignment object to the course
    addAssignment(assignment) {
        this.assignments.push(assignment);
    }

    // Prints course info and all its assignments.
    // Format must match plainObjects.js output.
    courseInfo() {
        console.log('Course: ' + this.courseName +
                    ' | Instructor: ' + this.instructor +
                    ' | Credit Hours: ' + this.creditHours);
        console.log('Assignments >>>');
        for (let a of this.assignments) {
            a.printAssignment();
        }
    }
}




// Assignment objects
let a1 = new Assignment('Project Proposal', 'Jan 15');
let a2 = new Assignment('Midterm Report', 'Feb 20');
let a3 = new Assignment('Final Report', 'Mar 30');
let a4 = new Assignment('Presentation', 'Apr 10');




// create the objects using the classes

let c1 = new Course('Software Engineering', 'Dr. Pepper', 3);
c1.addAssignment(a1);
c1.addAssignment(a2);

let c2 = new Course('Data Science', 'Dr. Evil', 6);
c2.addAssignment(a3);
c2.addAssignment(a4);


c1.courseInfo();
c2.courseInfo();

