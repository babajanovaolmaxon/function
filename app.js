//Functions

//js da  funksiyalar   function kalit so'zi  bilan e'lon qilinadi
//Funksiyalar parametr qabul qilishi mumkin
//parametr-kiruvchi ma'lumot
//return-funksiya qaytarishi kerak bolgan natija
//argument-parametrga berilgan qiymat


//Funksiya e'lon qilish
function nameofFunction(a){
    return a*2
}

//funksiya chiqarish
console.log (nameofFunction,(10))

function nameLenght(name){
    return name.length
}

console.log(nameLenght('Aziza'))
console.log(nameLenght('Inobat'))
console.log(nameLenght('Olmaxon'))

let arr=[1,2,'3',"4","5"]

function  sumMix(x){
    let result = 0
    for (let el of x){
       if (typeof el ==Number) {
        result +=el
       }
    }
    return result ;
    
}

console.log(sumMix(arr))
