const greetFn = new Function(
    'name',
    'email',
    `
     const fName = name.split(' ')[0];
     console.log('Hello ' + fName + ', your email is ' + email);
     console.log("Yeah this is mine");
     return fName;
     `
);
console.log(typeof greetFn);
const fName = greetFn('Humayun Kabir', 'humayun172@gmail.com');
console.log('first name is ' + fName);