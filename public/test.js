let nums = [-1,0,1,2,-1,-4]
nums= nums.sort((a, b) => a - b)
let p1 
let p2 
let nizovi =[]
let br =0
for(let i=0; i<nums.length; i++){
    p1 =i+1
    p2 = nums.length-1
    while(p1<p2)
    {   
        let zbir = nums[p1]+nums[p2]
        if(zbir==(-nums[i])) {
            nizovi[br] = [nums[p1], nums[p2], nums[i]]
            br++
            p1++;
            p2--;
            while (nums[p1] === nums[p1 - 1] && p1 < p2) p1++;
while (nums[p2] === nums[p2 + 1] && p1 < p2) p2--;
        }
        if(zbir<(-nums[i])){
            p1++
        }else p2--
    }
}
console.log(nizovi)

// let numbers =  [-1,0]
// let target = -1
// let p1 = 0
// let p2 = numbers.length-1
// let nov = []
// console.log(p1, p2)
// while(p1<p2){
//     if(numbers[p1]+numbers[p2]==target) break
//     console.log("nestro")
//     if(numbers[p1]+numbers[p2]>target){
//         p2--
//     }else p1++
// }

// nov[0] = p1+1
// nov[1] = p2+1
// console.log(p1, p2)
// console.log(nov)

// let s = "0P"
// let s2 = s.replace(/[^a-zA-Z0-9\u00C0-\u017F]/g, '').toUpperCase();
// let p1 = 0
// let p2 = s2.length-1

// function aa(){
//     let da = true;
//     while(p1<p2){
//         console.log(s2[p1], s2[p2])
//         if(s2[p1]!=s2[p2]){
//             da = false
//             break;
//         }
//         p1++;
//         p2--;
//     }
//     return da;
// }
// console.log(aa())
// let nums = [1,2,4,6];
// let n = nums.length;

// // output će u početku čuvati prefix proizvode
// let output = [];
// output[0] = 1;

// // 1️⃣ Prolaz prefix
// for(let i = 1; i < n; i++){
//     output[i] = output[i-1] * nums[i-1];
// }
// console.log("Prefix proizvodi:", output);

// // 2️⃣ Prolaz suffix i kombinovanje u output
// let suffix = 1;
// for(let i = n-1; i >= 0; i--){
//     output[i] = output[i] * suffix;
//     suffix = suffix * nums[i]; // update suffix za sledeći element levo
// }

// console.log("Finalni output:", output);
// let nums = [1,2,3,4]
// let mapa = new Map()
// for(let i =0; i<nums.length; i++){
//      mapa.set(i, nums)
// }
// let strs = ["act","pots","tops","cat","stop","hat"]

// let mapa = new Map()
// for(let i =0; i<strs.length; i++){
//   let valu = ((strs[i].split('')).sort()).join('')
//   console.log(valu)
//   if(!mapa.has(valu)) mapa.set(valu, [strs[i]])
//   else mapa.get(valu).push(strs[i])
// }
// let res = []
// mapa.forEach((val, key) => {
//   res.push(val)
// })
// return res
// let nums = [1,2,1,2,1,2,3,1,3,2]
// let k = 2

// let mapa = new Map()
// let res = []
// for(let i =0; i<nums.length; i++){
//   if(!mapa.has(nums[i])) mapa.set(nums[i], 1)
//     else mapa.set(nums[i], mapa.get(nums[i])+1)
// }
// console.log(mapa)
// let bucket = new Array(nums.length + 1);
// for(let i=0; i<bucket.length; i++){
//   bucket[i] = []
// }
// for(let [key, val] of mapa){

//   bucket[val].push(key);
 
// }


// for (let i = bucket.length - 1; i >= 0; i--) {

//     for (let num of bucket[i]) {
//         res.push(num)

//         if (res.length === k) break
//     }

//     if (res.length === k) break
// }
// return res
// let s = "aacc";
// let t = "ccac";
// function x() {
//   if (s.length != t.length) return false;

//   let mapa = new Map();

//   for (let i = 0; i < s.length; i++) {
//     if (!mapa.has(s[i])) mapa.set(s[i], 1);
//     else mapa.set(s[i], mapa.get(s[i]) + 1);
//   }


//   for (let j = 0; j < s.length; j++) {
//     if (!mapa.has(t[j])) return false;
//     else mapa.set(t[j], mapa.get(t[j]) - 1);
//   }


//   for (let [key, val] of mapa) {
//     if (val != 0) return false;
//   }
//   return true;
// }

// console.log(x());
//let sum = 0
// for(let i =0; i<k; i++){
//         sum += nums[i]
// }
// let max =sum/k
// for(let i =k; i<nums.length; i++){
//         sum += nums[i] - nums[i-k]
//         if(sum/k>max) max = sum/k
// }
// return max
// let nums = [0, 2, 1, 5, 3, 4]
// let ans = []
// for(let i=0; i<nums.length; i++){
//         ans[i] = nums[nums[i]]
// }
// console.log(ans)
// let nums1 = [1, 12, -5, -6, 50, 3]
// let k = 4
// let sum = 0
// for(let i =0; i<k; i++){
//         sum += nums1[i]
// }
// let max =sum/k
// for(let i =k; i<nums1.length; i++){
//         sum += nums1[i] - nums1[i-k]
//         if(sum/k>max) max = sum/k
// }
// console.log(max)
// let max = -Infinity
// let mapa = new Map()

// function x (i, br){
//         if(!mapa.has(i)){
//                 mapa.set(i, [0, 0, 0])
//         }

//        mapa.forEach((val, key)=>{

//         if(val[0]<k){
//             val[0] ++;
//             val[1] += br
//         }
//         if(val[0]==k) {
//                 val[2] = val[1]/k
//         }
//         })
//          console.log(mapa)
// }
// for(let i =0; i<nums1.length; i++){
//         x(i, nums1[i])
// }
// mapa.forEach((val, key)=>{
//         if(val[2]>max) max = val[2]
// })
// console.log(max)
// for(let i =0; i<nums1.length; i++){
//         sum = 0
//         for(let j =i; j<i+k; j++){
//                 sum += nums1[j]
//         }
//         let ar = sum/k
//         if(ar>max) max = ar
// }
// console.log(max)
// let nums1 = [4, 1, 2];
// let nums2 = [1, 3, 4, 2];

// for (let i = 0; i < nums1.length; i++) {
//         let ima = true
//   for (let j = nums2.indexOf(nums1[i]); j < nums2.length; j++) {
//         if(nums2[j]>nums1[i]  ){
//                 nums1[i] = nums2[j]
//                 ima = true
//                 break
//         }
//         ima = false
//   }
//   if(!ima) nums1[i] = -1
// }
// console.log(nums1)
// let nums1 = [1,2,2,1]
// let nums2 = [1, 1]

// let mapa = new Map()
// let res = []
// for(let i =0 ; i<nums1.length;i++){
//          mapa.set(nums1[i], mapa.get(nums1[i])!=undefined ? mapa.get(nums1[i])+1 : 1)

// }
// console.log(mapa)
// for(let i =0 ; i<nums2.length;i++){
//         if(mapa.has(nums2[i]) && mapa.get(nums2[i])>0){

//              mapa.set(nums2[i], mapa.get(nums2[i])-1)
//              res.push(nums2[i])
//         }
// }
// console.log(res)
// let nums1 = [1,2,3]
// let nums2 = [2,4]

// let mapa = new Map()
// let res = []
// for(let i =0 ; i<nums1.length;i++){
//          mapa.set(nums1[i], 0)

// }
// for(let i =0 ; i<nums2.length;i++){
//         if(mapa.has(nums2[i])){
//             res.push(nums2[i])
//             mapa.delete(nums2[i])
//         }
// }
// let min = res[0]
// for(let i=0; i<res.length; i++){
//     if(res[i]<min) min = res[i]
// }
// return min ? min:-1
// let mapa = new Map()
// let res = []
// for(let i =0 ; i<nums1.length;i++){
//         if(!mapa.has(nums1[i])){
//              mapa.set(nums1[i], 0)
//         }
// }
// for(let i =0 ; i<nums2.length;i++){
//         if(mapa.has(nums2[i])){
//             res.push(nums2[i])
//             mapa.delete(nums2[i])
//         }
// }
// console.log(res)
// let mapa = new Map()
// for(let i =0; i<nums.length; i++){
//     if(!mapa.has(nums[i])){
//         mapa.set(nums[i], 1)
//     }else mapa.delete(nums[i])
// }
// let [key, val] = mapa.entries().next().value;
// console.log(key)

// let numRows = 5
// let res = []
// for(let i=1; i<=numRows; i++){

//     for( j=1; j<i; j++){

//     }

// }
// let nums =  [2,2,3,1]
// let mapa = new Map([
//     ['max1', -Infinity],
//     ['max2', -Infinity],
//     ['max3', -Infinity]
// ])
// for(let i=0; i<nums.length;i++){
//     if(!mapa.has(nums[i])){
//         if(nums[i]>mapa.get('max1')){
//         mapa.set('max3', mapa.get('max2'))
//         mapa.set('max2', mapa.get('max1'))
//         mapa.set('max1', nums[i])
//         mapa.set(nums[i], 0)
//         continue
//     }
//     if(nums[i]>mapa.get('max2')){
//         mapa.set('max3', mapa.get('max2'))
//         mapa.set('max2', nums[i])
//          mapa.set(nums[i], 0)
//         continue
//     }
//      if(nums[i]>mapa.get('max3')){
//         mapa.set('max3', nums[i])
//          mapa.set(nums[i], 0)
//         continue
//     }
//     }

// }
// return mapa.get('max3')!=-Infinity ?  mapa.get('max3') :  mapa.get('max1')
// console.log(mapa)
// let k = 1
// let mapa = new Map()
// function vrati(){
//     for(let i=0; i<nums.length;i++){
//         if(!mapa.has(nums[i]))  mapa.set(nums[i], i)
//         else{
//             if(Math.abs(i-mapa.get(nums[i]))<=k) return true
//             else{
//                 mapa.set(nums[i], i)
//             }
//         }
//     }
// return false
// }
// console.log(vrati())
// function vrati(){
//     for(let i=0; i<nums.length;i++){
//     for(let j = i+1; j<=i+k; j++){
//         if(nums[i]==nums[j]) {
//             return true
//         }
//     }
// }
// return false
// }
// console.log(vrati())
// let mapa = new Map()
// for(let i=0; i<nums.length;i++){
//     if(!mapa.has(nums[i])){
//         mapa.set(nums[i], 1)
//     }
//     else return true
// }
// return false
// for(let i=0; i<nums.length;i++){
//     mapa.set(nums[i], 0)
// }
// let res = []
// for(let i=1; i<=nums.length; i++){
//     if(!(mapa.has(i))){
//         res.push(i)
//     }
// }
// console.log(res)
// let nums = [2,2,1,1,1,2,2]

// let mapa = new Map()
// for (let i = 0; i < nums.length; i++) {
// mapa.set(nums[i], 1)

// }
// for(let i =0; i<nums.length; i++){
//     if(mapa.has(nums[i])){
//         mapa.set(nums[i], mapa.get(nums[i])+1)
//     }
// }
// let max  =0
// let mem
// for (let i = 0; i < nums.length; i++) {
//     if(mapa.get(nums[i])>max){
//         max = mapa.get(nums[i])
//         mem = nums[i]
//     }

// }
// console.log(mem)

// PROVERI POnovo da li moze sa 1 forom

// let nums = [1, 2, 2, 4]
// let mapa = new Map()

// let res = []
// for(let i=0; i<nums.length; i++){
//     if(mapa.get(nums[i])!=undefined){
//         res.push(nums[i])
//         if(nums[i+1]==nums[i]+1){
//              res[1] = res[0]-1
//         }else{
//              res[1] = res[0]+1
//         }
//     }
//     mapa.set(nums[i], i)
// }
// for(let i=1; i<nums.length; i++){
//     if(!mapa.has(i)){
//         res[1]=i
//         break
//     }
// }
// return res
// let words = ["js", "csharp", "go", "python"]

// function processArray(words, callback){
//   let res = []
//   for(let i = 0; i<words.length; i++){
//     if(callback(words[i])!=undefined){
//       res.push(callback(words[i]))
//     }
//   }
//   return res
// }

// let result = processArray(words, function(word) {
//     if (word.length > 3) {
//         return word.toUpperCase()
//     }
// })

// console.log(result)

// let nums = [1, 2, 3]
// function mojafun(niz, callback){
//   let n = []
//   for(let i =0 ;i <niz.length; i++){

//     n[i] = niz[i] * 2

//   }
//   return n
// }
// let result = mojafun(nums)
// console.log(result)
// let nums = [1, 2, 3]

// function myMap(array, callback) {
//     let result = []

//     for (let i = 0; i < array.length; i++) {
//         result.push( callback(array[i]) )
//     }

//     return result
// }

// let result = myMap(nums, function(n) {
//     return n * 2
// })

// console.log(result) // [2, 4, 6]

// let numbers = [10, 20, 30]

// let sum = numbers.reduce((acc, current) => {
//     console.log(acc, current)
//   return acc + current
// }, 0)

// console.log(sum)

// let numbers = [1, 2, 3, 4, 5, 6]
// let users = [
//   { name: "Pavle", age: 17 },
//   { name: "Marko", age: 22 },
//   { name: "Ana", age: 19 }
// ]
// let even = users.filter((num) => {
//     if(num.age%2==0) {

//         return num
//     }
// })

// console.log(even)

// let arr = [1, 2, 3, 4, 5];

// const fun = (num) => {
//     return num*2
// }
// let newArr = arr.map((e) => {

//     return e*2
// });

// const x = arr.forEach((num, index, niz)=>{
//     return num
// })

// console.log(newArr);

// let users = [
//   { name: "Pavle", age: 17 },
//   { name: "Marko", age: 22 },
//   { name: "Ana", age: 19 }
// ]

// let niz = users.map((key, value) => {
//     return key.name
// })
// console.log(niz)

// let numbers = [3, 7, 10, 15]
// const parNepar = (num) => {
//     if(num%2==0) return num*2
//     else return num*3
// }
// let niz2 = numbers.map((num) => {
//     return parNepar(num)
// })
// console.log(niz2)

// let nums = [5, 10, 15]
// let suma = 0
// nums.forEach((e)=>{
//     suma+=e
// })
// console.log(suma)
