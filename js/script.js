
let $ = document

const hourElem =  $.getElementById('hour')
const minuteElem = $.getElementById('minute')
const secondsElem = $.getElementById('seconds')

setInterval(function name(params) {
 
 let myTime = new Date()

let nowhour = myTime.getHours()
let nowminute = myTime.getMinutes()
let nowseconds = myTime.getSeconds()

if (nowhour < 10) {
    nowhour = '0' + nowhour
}if (nowminute < 10) {
    nowminute = '0' + nowminute
}if (nowseconds < 10) {
    nowseconds = '0' + nowseconds
}


hourElem.innerHTML = nowhour
minuteElem.innerHTML = nowminute
secondsElem.innerHTML = nowseconds

},1000)