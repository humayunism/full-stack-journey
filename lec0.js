// JavaScript array and object deepdive

let studentsidGenerator = function() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}


let studentsGenerator = function(name,age) {
    return {
        name: name,
        age : age,
        id : studentsidGenerator(),
    }
}

let students = [
  {
    name: 'John Doe',
    age: 20,
    id: '5f2a40f7-d36b-45a3-88d5-6b3614a6c137'
  },
  {
    name: 'Jane Smith',
    age: 22,
    id: '0d23d52f-1195-47eb-91d1-a4b0aade5c7e'
  },
  {
    name: 'Alice Johnson',
    age: 19,
    id: 'a41dcebd-e8bb-4569-8720-58be86030750'
  },
  {
    name: 'Bob Brown',
    age: 21,
    id: 'eec60b43-82aa-4db0-a1ef-b65a955ac6ab'
  },
  {
    name: 'Charlie White',
    age: 23,
    id: 'a9429b0d-2c9c-419d-96fc-10faa62faaa9'
  }
];

//Create a new student object and add it to the students array
//students.push(studentsGenerator('David Green', 24));

//update any student's propertires 


// let studentInfoUpdator = function(id, updatedData) {
//     const studentNeededToUpdate = students.find((item) => item.id === id);
//     if (studentNeededToUpdate) {
//         Object.keys(updatedData).forEach(key => {
//             if (studentNeededToUpdate.hasOwnProperty(key)) {
//                 studentNeededToUpdate[key] = updatedData[key];
//             }
//         });
//         console.log('Updated Student:', studentNeededToUpdate);
//     } else {
//         console.log('Student not found');
//     }   
// };

// // Delete student by id
// let studentDeleter = function(id) {
//     const index = students.findIndex((item) => item.id === id);
//     if (index !== -1) {
//         const deletedStudent = students.splice(index, 1);
//         console.log('Deleted Student:', deletedStudent[0]);
//     } else {
//         console.log('Student not found');
//     }   
// }
// students.push(studentsGenerator('David Green', 24));
// console.log(students);

const idToUpdate = '5f2a40f7-d36b-45a3-88d5-6b3614a6c137';
const updatedData = { name: 'John Updated', age: 21 };
const updatedIndex = students.findIndex(student => student.id === idToUpdate);
students[updatedIndex] = { ...students[updatedIndex], ...updatedData };
console.log('Updated Students:', students);
