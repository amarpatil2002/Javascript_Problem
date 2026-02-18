// let n = 4
// for(let i=0;i<n;i++){
//     let row = ""
//     for(let j=0;j<n;j++){
//         row += "*" + " "
//     }
//     console.log(row)
// }

// let n=5
// for(let i=0;i<n;i++){
//     let row = ""
//     for(let j=n-1;j>i;j--){
//         row += " "
//     }
//     for(let k=0;k<2*i+1;k++){
//         row += String.fromCharCode(65+k)
//     }
//     console.log(row)
// }

// let n=3
// let a = 1
// for(let i=0;i<n;i++){
//     let row = ""
//     for(let k=0;k<n;k++){
//         row += a + "\t"
//         a += 1
//     }
//     console.log(row)
// }

let n = 5
for (let i = 0; i < n; i++) {
    let row = ""
    for (let j = n - 1; j > i; j--) {
        row += " "
    }
    for (let k = 0; k < 2 * i + 1; k++) {
        row += String.fromCharCode(65 + k)
    }
    console.log(row)
}