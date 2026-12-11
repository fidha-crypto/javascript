// for (let i = 1; i <= 20; i++) {
//     console.log(i * i);
// }

// *Cube

// for (let i=1;i<=20;i++)
// {
//     console.log(i*i*i);
// }
    //    multiplication
// mul=4
// for(let i=1;i<=10;i++)
// {
//     console.log(mul * i);
// }
// sqr=1;
// sum=1;
// for(i=1;i<=10;i++)
// {
//     sqr=i*i;
//     sum=sum+sqr;
// }
// console.log(sum);

cube=1;
sum=1;
for(let i=1;i<=5;i++)
{
    cube=i*i*i;
    sum=sum+cube;   
}
console.log(sum);


for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log(i);
    }
}


let num = 7;
let count = 0;

for (let i = 1; i <= num; i++) {
    if (num % i === 0) {
        count++;
    }
}

if (count === 2) {
    console.log(num + " is a Prime Number");
}
else {
    console.log(num + " is Not a Prime Number");
}



for (let num = 2; num <= 50; num++) {
    let count = 0;

    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            count++;
        }
    }

    if (count === 2) {
        console.log(num);
    }
}

