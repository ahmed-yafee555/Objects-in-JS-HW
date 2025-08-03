let student = {
    name : `Foysal`,
    age : 14,
    isStudent: true,
    Greet : function(){
        document.getElementById("p0").textContent=`
        Hello my cousin's name is ${this.name}, He is ${this.age}years old , Is he student? =======> ${this.isStudent}`
    } 
}
student.Greet()
document.getElementById("p1").textContent=student.name



function sumOfNumbers(...params){
    let sum = 0;
    for (let i=0; i<params.length;i++){
        sum += params[i];
    }
    return sum;
}


document.getElementById("sum").textContent=sumOfNumbers(4353,7657)