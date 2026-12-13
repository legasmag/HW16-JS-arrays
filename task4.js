function isInvalidData(numbers) {
    return !Array.isArray(numbers) || numbers.length === 0 || !numbers.every(week => Array.isArray(week) && week.length > 0);
}

function hasInvalidValue(numbers) {
    return !numbers.every(Number.isFinite);
}

function flattenArray(numbers) {
    const newArr = numbers.flat();
    return newArr;
}

function dailyStat(numbers) {
    const stat = numbers.reduce((total, temperature) => {
        total.sum += temperature;
        if (temperature < total.min) {
            total.min = temperature;
        }
        if (temperature > total.max) {
            total.max = temperature;
        }
        return total;
    }, {sum: 0, min: Infinity, max: -Infinity});
    return {
        min: stat.min,
        max: stat.max,
        averageTemp: Math.round((stat.sum / numbers.length) * 10) / 10
    }
}

function filterTemperatures(numbers) {
    const res = numbers.filter(number => number >= 25);
    return res;
}

function findFirstHotDay(numbers) {
    return numbers.find(number => number > 30);
}

function sortTemperatures(numbers) {
    const sortedArray = [...numbers];
    return sortedArray.sort((a, b) => b - a);
}

function weeklyAverageTemperature(numbers) {
    const weeklyAverages = numbers.map(week => {
        const weekSum = week.reduce((total, temp) => {
            return total + temp;
        }, 0);
        return Math.round((weekSum / week.length) * 10) / 10;
    });
    return weeklyAverages;
}

function reportTemperatures(numbers, flatArr) {
    const stat = dailyStat(flatArr);
    return [
        `Minimum temperature: ${stat.min}`,
        `Maximum temperature: ${stat.max}`,
        `Average temperature: ${stat.averageTemp}`,
        `Days with temperature 25 degrees or higher: ${filterTemperatures(flatArr).join(', ')}`,
        `First hot day: ${findFirstHotDay(flatArr) ?? "No hot days found"}`,
        `Sorted measurements: ${sortTemperatures(flatArr).join(', ')}`,
        `Weekly average temperatures: ${weeklyAverageTemperature(numbers).join(', ')}`
    ].join('\n');
}

function processTemperatures(numbers) {
    if (isInvalidData(numbers)) {
        console.log("Wrong input! Please, try again.");
        return;
    }
    const flatArr = flattenArray(numbers);
    if (hasInvalidValue(flatArr)) {
        console.log("Wrong input! Please, try again.");
        return;
    }
    console.log(`Initial measurements: ${numbers}`);
    const message = reportTemperatures(numbers, flatArr);
    console.log(message);    
}

const temperatures = [
    [17, 20, 24, 26, 19],
    [15, 28, 31, 18, 22], 
    [21, 23, 27, 30, 16]
];
processTemperatures(temperatures);

