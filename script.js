const button = document.getElementById("btn") // IDが "btn" の要素をHTMLから取得し、button という変数に入れる
const message = document.getElementById("message") // IDが "message" の要素をHTMLから取得し、message という変数に入れる
let count = 0
const countDisplay = document.getElementById("count")
button.addEventListener("click", () => { // button をクリックしたときに、() => { ... } の中の処理を実行する
  message.textContent = "クリックされました！" // message の内容を "クリックされました！" に変える
})

const increment = document.getElementById("increment")
increment.addEventListener("click", () => { // increment をクリックしたときに、() => { ... } の中の処理を実行する
  count++
  countDisplay.textContent = count
})
const reset = document.getElementById("reset")
reset.addEventListener("click", () => { // reset をクリックしたときに、() => { ... } の中の処理を実行する
  count = 0
  countDisplay.textContent = count
})

// .env を読み込むために dotenv パッケージを使う
require('dotenv').config()
 
console.log(process.env.MY_NAME)    // → とんペディア
console.log(process.env.MY_SECRET)  // → super-secret-value