const http = require("http");
const PORT = 8000
// fs ファイルの読み込み
// readFileSync() 非同期でファイルを読み込む
const html = require("fs").readFileSync("./index.html")

const server = http.createServer((req, res) => {
    // ブラウザからアクセスが来た時の処理
    res.writeHead(200, { "Content-Type": "text/html" })
    // 何かを書き込む
    // ここでは読み込んだhtmlを書き込んでいる
    res.write(html)
    res.end()

    // ユーザー側の操作によって表示・処理を変更することが可能
    if (req.method == "GET") {

    }
    if (req.method == "POST") {

    }
})

// PORT どこでサーバーを作成するか指定
server.listen(PORT, () => {
    // 接続成功したらコンソールにメッセージを出力
    console.log("server running!")
})