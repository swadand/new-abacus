let salary = 0;
let sale = 20000;
let insurance = 10000;
let cashamt = 10000;
let onlienamt = 10000;
let ctc = 20000;
let target = ctc * 5;

let incentiveRate = 0;

let slabs = [
    { "min": 0, "max": 150000, "rate": 0.10 },
    { "min": 150000, "max": null, "rate": 0.15 },
];

function reduceInsurance(totalSale, insurance, cash, online) {
    // percentage of contribution in total sale
    if (insurance == 0) 
        return [cash, online];

    let cashpercent = (cash / totalSale);
    let onlinepercent = 1 - cashpercent;

    // cash and online contribution according to above percentage
    let cashInsurance = insurance * cashpercent;
    let onlineInsurance = insurance * onlinepercent;

    if ((cashInsurance + onlineInsurance) == insurance) {
        return [cash - cashInsurance, online - onlineInsurance];
    }
    throw Error("insurance contribution does not match up");
}

function calcEffectiveSale(
    insuranceAmt,
    final_cash,       // of the non-insurance portion
    final_online      // of the non-insurance portion
) {
    const INS_FACTOR = 0.92
    const ONLINE_FACTOR = 0.85
    const CASH_FACTOR = 1.0

    const effIns = insuranceAmt * INS_FACTOR

    const effNonIns =
        (final_cash * CASH_FACTOR) +
        (final_online * ONLINE_FACTOR)

    return effIns + effNonIns
}

let [finalcash, finalonline] = reduceInsurance(sale, insurance, cashamt, onlienamt);

let totalSale = calcEffectiveSale(insurance, finalcash, finalonline);

let incentive = 0;
let overAchievement = totalSale - target;

if (overAchievement > 0) {
    slabs.forEach((slab) => {
        let min = slab.min;
        let max = slab.max ?? overAchievement;

        if (overAchievement > min && overAchievement <= max) {
            incentiveRate = slab.rate;
        }
    });
}

if (totalSale > target) {
    salary = ctc;
    incentive = overAchievement * incentiveRate;
} else if (totalSale != 0) {
    salary = totalSale / 5;
} else {
    salary = 3000;
}

console.log("Final Sale after deduction: ", totalSale);
console.log("Over Achievement: ", overAchievement);
console.log("Salary: ", salary);
console.log("incentive Rate: ", incentiveRate);
console.log("Incentive Amount: ", incentive);