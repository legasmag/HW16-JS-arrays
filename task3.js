function isInvalidData(numbers) {       
    return !Array.isArray(numbers) || numbers.length === 0 || !numbers.every(Number.isFinite);    
}

function filterPassedGrades(grades) {
    const goodGrades = grades.filter((grade) => grade >= 60);
    return goodGrades;
}

function removeDuplicates(grades) {
    const uniqueGrades = new Set(grades);
    return [...uniqueGrades];    
}

function sortArray(numbers) {
    const sortedArray = [...numbers];
    return sortedArray.sort((a, b) => b - a);
}

function statistics(grades) {
    const stat = grades.reduce((total, grade) => {
        total.sum += grade;
        if (grade < total.min) {
            total.min = grade;
        }
        if (grade > total.max) {
            total.max = grade;
        }
        return total;
    }, {sum: 0, min: Infinity, max: -Infinity});
    return {
        min: stat.min,
        max: stat.max,
        average: Math.round((stat.sum / grades.length) * 10) / 10
    }
}

function hasFailedGrades(grades) {
    return grades.some(grade => grade < 60);
}

function gradesInRange(grades) {
    return grades.every(grade => grade >= 0 && grade <= 100);
}

function reportGrades(grades, stat) {    
    return [
        `Exam grades: ${grades}`,
        `Grades 60 and above: ${filterPassedGrades(grades)}`,
        `Unique grades: ${removeDuplicates(grades)}`,
        `Sorted grades: ${sortArray(grades)}`,
        `Lowest grade: ${stat.min}`,
        `Highest grade: ${stat.max}`,
        `Average grade: ${stat.average}`,
        `Someone has got unsatisfactory grade: ${hasFailedGrades(grades)}`,
        `All grades have correct value: ${gradesInRange(grades)}`
    ].join('\n');
}

function processGrades(grades) {    
    if (isInvalidData(grades)) {
        console.log("Invalid input data!");        
        return ;
    }
    const examStatistics = statistics(grades);
    const formattedReport = reportGrades(grades, examStatistics);
    console.log(formattedReport);    
}

const grades = [78, 45, 90, 67, 45, 100, 39];
processGrades(grades);
