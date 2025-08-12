const quotes = [
    {
        quote: "답답하면 니들이 뛰든지.",
        author: "Ki Sung-yueng"
    },
    {
        quote: "대충해서 견적봐서 미치세요.",
        author: "Calm Down Man"
    },
    {
        quote: "인생의 어느 순간에는 반드시 낚시를 해야 할 때가 온다.",
        author: "Paul Quinnett"
    },
    {
        quote: "가장 밝게 빛나는 순간은 주위의 모든 것이 가장 어두울 때이다.",
        author: "Bear Grylls"
    },
    {
        quote: "중요한 것은 꺾이지 않는 마음",
        author: "Deft"
    },
    {
        quote: "나는 아직도 배가 고프다.",
        author: "Guus Hiddink"
    },
    {
        quote: "늦었다고 생각할 때가 진짜 너무 늦었다. 그러니 지금 당장 시작하라.",
        author: "Park Myung-soo"
    },
    {
        quote: "당신은 지체할 수도 있지만 시간은 그러하지 않을 것이다.",
        author: "Benjamin Franklin"
    },
    {
        quote: "성숙이란 어릴 때 놀이에 열중하던 진지함을 다시 발견하는 데 있다.",
        author: "Friedrich Nietzsche"
    },
    {
        quote: "인생은 공평하지 않다. 이에 익숙해져라.",
        author: "Bill Gates"
    }
]

const quote = document.querySelector("#quote div:first-child");
const author = document.querySelector("#quote div:last-child");

const todaysQuote = quotes[Math.floor(Math.random() * quotes.length)];

quote.innerText = todaysQuote.quote;
author.innerText = `- ${todaysQuote.author}`;

