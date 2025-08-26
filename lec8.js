// function sleep(name) {
//     console.log(`${name} is sleeping`);
// }

// function awake(name) {
//     console.log(`${name} is awake`);
// }

// function eat(name, time) {
//     console.log(`${name} is taking ${time}`);
// }

// function walk(name, destination) {
//     console.log(`${name} is walking to ${destination}`);
// }

// function study(name) {
//     console.log(`${name} is studying`);
// }

// function work(name) {
//     console.log(`${name} is working`);
// }

// function jobHolderLifecycle(name) {
//     awake(name);
//     eat(name, 'breakfast');
//     walk(name, 'office');
//     work(name);
//     eat(name, 'lunch');
//     walk(name, 'home');
//     eat(name, 'dinner');
//     sleep(name);
// }

// function studentsLifecycle(name) {
//     awake(name);
//     eat(name, 'breakfast');
//     study(name);
//     eat(name, 'lunch');
//     study(name);
//     eat(name, 'dinner');
//     sleep(name);
// }
// studentsLifecycle('Alice');

function testFunction() {
    console.log('This is a test function');

}
const fn = testFunction;
console.log(fn);
fn();

const arr = [fn, testFunction]; 
const obj = {
    fn: testFunction
}
obj.fn();

function fnArgument(fn) {
    return fn();
}
fnArgument(testFunction);

// function construction using Function constructor
function strToObj(str) {
    let obj = {};
    for (let s of str) {
        obj[s] = s;
    }
    return obj;
}
console.log(strToObj('I am Humayun Kabir'));
// now let build the same function using Function constructor

const strToObjFn = new Function(
    'str',
    `let obj = {};
    for (let s of str) {
        if (s !== " ") {
            obj[s] = s;
        }
    }
    return obj;`
);
console.log(strToObjFn('I am Humayun Kabir'));
