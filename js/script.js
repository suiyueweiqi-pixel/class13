"use strict";
    const SIZE = {
      egg: 40,
      chick: 40,
      basketW: 100,
      basketH: 80,
      brokenW: 40,
      brokenH: 40
    };

      let ctx;  // 描画コンテキスト
      let score = 0;  // スコア
      let prob = 0.96;   // 落下確率
      let basketX = 0;  // カゴX座標
      let timerId = NaN;  // タイマーID
      let basket, chick, egg1, egg2;  // 各種画像
      let eggs = [];  // タマゴの配列
      let back; // 背景画像

      onload = function () {
        ctx = document.getElementById("field").getContext("2d");
        ctx.font = "32px 'Times New Roman'";
        basket = document.getElementById("basket");
        chick = document.getElementById("chick");
        egg1 = document.getElementById("egg1");
        egg2 = document.getElementById("egg2");
        back = document.getElementById("back");

        timerId = setInterval(tick, 50);
        window.onmousemove = (e) => {
          basketX = e.clientX;  // マウスX座標をカゴの座標に反映
        };
      };

      function tick() {
        ctx.clearRect(0, 0, 600, 600); // 画面クリア
        ctx.drawImage(back, 0, 0, 600, 600); // 背景画像を描画
        ctx.drawImage(basket, basketX - 50, 500, SIZE.basketW, SIZE.basketH); // カゴ描画
        if ( Math.random() > prob) { 
          eggs.push({ x: Math.random() * 500, y: 1 });  // タマゴ追加
        }
        let prev = eggs.length; // 現在のタマゴの数
        eggs = eggs.filter((e) => {
      const caught =
        e.y > 500 &&
        e.y < 550 &&
        e.x > basketX - 50 &&
        e.x < basketX + 50;

      return !caught; // 捕まえたら消す
       });        
        if (prev != eggs.length) {  // タマゴの数が変化＝キャッチした
          score++;
          prob -= 0.001;
        }
        
        ctx.fillStyle = "white";
        ctx.fillText("Score:" + score, 450, 50);
        eggs.forEach((e) => {
          e.y += 5; // タマゴのY座標を増加
          if (e.y < 50) {
            ctx.drawImage(chick, e.x, 10, SIZE.chick, SIZE.chick);  // 0～50 : ニワトリ
          } else {
            ctx.drawImage(egg1, e.x, e.y, SIZE.egg, SIZE.egg);  // 50～  : タマゴ
          }

          if (e.y > 550) {
            clearInterval(timerId); // タマゴ落下＝ゲームオーバー
            ctx.fillText("GAME OVER", 200, 300);
            ctx.drawImage(egg2, e.x, e.y, SIZE.brokenW, SIZE.brokenH);
          }
        });
      }