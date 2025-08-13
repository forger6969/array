let arr = ['яблоко', 'банан', 'вишня', 'абрикос']

console.log(arr)

let arrayKol = alert(`Начальная длина массива: ${arr.length}`)



if (confirm('Хотите убрать некоторые информации из массива?')) {

    arr.length = 3
    console.log(arr)
    alert(`Длина массива: ${arr.length}`)
} else {
    alert(`Длина массива осталась: ${arr.length}`)
    console.log(arr)
}