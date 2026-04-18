let student = {
    id: 1,
    name: "Hien",
    age: 18,
    dress: "HN",
    phoneNumber: '0123456789',
    mark: 8
}

let newStudent = {
    id: 2,
    name: "A",
    age: 18,
    dress: "HN",
    phoneNumber: '0123456789',
    mark: 9
}

let students = [];
students.push(student);
students.push(newStudent);
let newArr = students.map(s => s.mark);
let max = Math.max(...newArr);
console.log(students);
console.log(max);

