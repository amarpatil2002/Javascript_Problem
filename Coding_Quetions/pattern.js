// let n = 4
// for(let i=0;i<n;i++){
//     let row = ""
//     for(let j=0;j<n;j++){
//         row += "*"
//     }
//     console.log(row)
// }

// ****
// ****
// ****
// ****

// let n = 5
// for (let i = 0; i < n; i++) {
//     let row = ""
//     for (let k = 0; k < i + 1; k++) {
//         row += "*"
//     }
//     console.log(row)
// }

// *
// **
// ***
// ****
// *****

// let n = 5
// for (let i = 0; i < n; i++) {
//     let row = ""
//     for (let k = 0; k < i + 1; k++) {
//         row += "*"
//     }
//     console.log(row)
// }

// let n = 4
// for(let i=0;i<n;i++){
//     let row = ""
//     for(let j=n;j>i+1;j--){
//         row += " "
//     }
//     for(let k=0;k<i*2+1;k++){
//         row += "*"
//     }
//     console.log(row)
// }

//    *
//   ***
//  *****
// *******


// let n = 5
// for(let i=0;i<n;i++){
//     let row = ""
//     for(let j=0;j<n;j++){
//         if(i===0 || i===(n-1)){
//             row += "*"
//         }else{
//             if(j===0 || j==(n-1)){
//                 row += "*"
//             }else{
//                 row += " "
//             }
//         }
//     }
//     console.log(row)
// }

// *****
// *   *
// *   *
// *   *
// *****


// let n = 4
// for(let i=0;i<n;i++){
//     let row = ""
//     for(let j=0;j<i;j++){
//         row += " "
//     }
//     for(let k=0;k<n;k++){
//         row += "*"
//     }
//     console.log(row)
// }

// ****
//  ****
//   ****
//    ****


// let n = 4
// for(let i=0;i<n;i++){
//     let row = ""
//     for(let j=n;j>i+1;j--){
//         row += " "
//     }
//     for(let k=0;k<n;k++){
//         row += "*"
//     }
//     console.log(row)
// }

//    ****
//   ****
//  ****
// ****


// let n = 4
// for(let i=0;i<n;i++){
//     let row = ""
//     for(let j=n;j>i+1;j--){
//         row += " "
//     }
//     for(let k=0;k<i*2+1;k++){
//         if(i === 0 || i === (n-1)){
//             row += "*"
//         }else{
//             if(k===0 || k===(i*2)){
//                 row += "*"
//             }else{
//                 row += " "
//             }
//         }
//     }
//     console.log(row)
// }

//    *
//   * *
//  *   *
// *******


// let n = 4
// let m = 7
// for(let i=0;i<n;i++){
//     let row = ""
//     for(let j=0;j<i;j++){
//         row += " "
//     }
//     for(let k=m;k>i;k--){
//         row += "*"
//     }
//     m -= 1
//     console.log(row)
// }

// *******
//  *****
//   ***
//    *

// let n = 4
// let m = 7

// for(let i=0;i<n;i++){
//     let row = ""
//     for(let j=0;j<i;j++){
//         row += " "
//     }
//     for(let k=m;k>0;k--){
//         if(i===0 || i===(n-1)){
//             row += "*"
//         }else{
//             if(k===m || k===1){
//                 row += "*"
//             }else{
//                 row += " "
//             }
//         }
//     }
//     m -= 2
//     console.log(row)
// }

// *******
//  *   *
//   * *
//    *