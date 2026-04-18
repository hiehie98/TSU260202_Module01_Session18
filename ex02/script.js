let products = [
    {id:1, name: "milk", count: 100},
    {id:2, name: "Orange", count: 100},
    {id:3, name: "Butter", count: 100},
];

let product = {id: 4, name: "cookie", count: 200};
products.push(product);
products.splice(1, 1);
products.forEach(p => {
    if(p.id === 3){
        p.count = 0;
    }
})
let result = products.find(p => {
    return p.name === "Butter";
})
if(result) {
    console.log(result);    
} else console.log("khÔng có dữ liệu");
console.log(products);