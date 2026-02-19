"use strict";

const students = ['Peter', 'Andrew', 'Ann', 'Mark', 'Josh', 'Sandra', 'Cris', 'Bernard', 'Takesi', 'Sam'];



/* 
function sortStudentsByGroups(arr) {
    arr.sort();
    const result = [];
    for (let i = 0; i < 3; i++) {
        result.push(arr.slice(i * 3, i * 3 + 3));
    }
    const rest = arr.slice(9);
    const restStr = rest.length === 0 ? "-" : rest.join(", ");
    result.push(`Last students: ${restStr}`);
    return result;
} */

const sortStudentsByGroups = (arr) => {
    arr.sort();
    const group1 = arr.slice(0, 3);
    const group2 = arr.slice(3, 6);
    const group3 = arr.slice(6, 9);
    
    const rest = arr.slice(9);
    return [
        group1,
        group2,
        group3,
        `Last students: ${rest.length > 0 ? rest.join(", ") : "-"}`,
    ];
};

console.log(sortStudentsByGroups(students));