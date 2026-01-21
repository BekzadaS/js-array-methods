const sales = [
    { date: '2023-10-01', item: 'apple', amount: 100 },
    { date: '2023-10-02', item: 'banana', amount: 150 },
    { date: '2023-10-03', item: 'apple', amount: 200 }
];

const totalByItem = sales.reduce((acc, sale) => {
    if (!acc[sale.item]) {
        acc[sale.item] = 0;
    }
    acc[sale.item] += sale.amount;
    return acc;
}, {});

console.log(totalByItem);