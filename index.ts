import { isStudent, parseStudent } from "./models/student.model.js";


function processStudent(raw: unknown) {
  if (isStudent(raw)) {
    const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
    console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
  } else {
    console.error("Invalid student data received");
  }
}
import { Temporal } from "@js-temporal/polyfill";

// Test calls
processStudent({ id: "STU-001", name: "Hana", gpa: 3.7 });
processStudent(42);

console.log(parseStudent({ id: "STU-001", name: "Hana", enrollmentDate: Temporal.Now.instant()})); 
//parseStudent({ id: 42, name: "Test" }); 