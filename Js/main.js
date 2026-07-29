const firstName = 'Pasquale';

//console.log(firstName);

const secondName = 'Zavatta';
const age = 33;
const job = 'Studente Boolean';

console.log('Mi chiamo ' + firstName + ' ' + secondName + '.');
console.log('Ho ' + age + ' anni e la mia professione è: ' + job + '.');

//template literal

console.log(
    `
    Mi chiamo ${firstName}.Ho ${age} anni e la mia professione è ${(job)}
    
    `
);


const a = 1;
const b = 3;
const c = 5;
const d = '10';

let sum = a + b;
console.log('the sum between ' + a + ' and ' + b + ' is: ' + sum, typeof sum);

let concat = a + d;
console.log('the concat  between ' + a + ' and ' + d + ' is: ' + concat, typeof concat);

let sub = c - b;
console.log('the subtraction between ' + c + ' and ' + b + ' is: ' + sub, typeof sub);

let div = d / b;
console.log('the division between ' + d + ' and ' + b + ' is: ' + div, typeof div);

let divFloat = div.toFixed(2);
console.log('now the division is still : ' + div);
console.log('the division with two numbers behing dot between ' + d + ' and ' + b + ' is: ' + divFloat, typeof divFloat);


divFloat = divFloat - 0.33;

console.log(divFloat);



let mult = b * c;
console.log('the moltiplication between ' + b + ' and ' + c + ' is: ' + mult, typeof mult);
