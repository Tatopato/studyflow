import { assignments } from "./assignments.js";

import {
  getPendingAssignments,
  getAssignmentTitles,
  getAssignmentById,
  getStatistics,
  getHighPriorityAssignments,
  getAssignmentsByCourse,
  getCompletedPercentage,
  searchAssignments,
} from "./assignmentUtils.js";

console.log("Pending assignments:");
console.log(getPendingAssignments(assignments));

console.log("Assignment titles:");
console.log(getAssignmentTitles(assignments));

console.log("Assignment with ID 2:");
console.log(getAssignmentById(assignments, 2));

console.log("Assignment statistics:");
console.log(getStatistics(assignments));

console.log("High Priority Assignments:");
console.log(getHighPriorityAssignments(assignments));

console.log("Assignments By Coursename:");
console.log(getAssignmentsByCourse(assignments, "Web Programming"));

console.log("Completed assignments:");
console.log(getCompletedPercentage(assignments));

console.log("Search assignments:");
console.log(searchAssignments(assignments, "database"));