const books = [{ title: "Athomic Habite" , auther: "james clear" , year: 2018 , rating:4.8},
    {title: "Clean Code" , auther: "Robert c. Martin" , year: 2008 , rating:4.7},
    {title: "The alchemist" , auther: "PAULO COELHO" , year: 1988 , rating:4.2},
    {title: "RICH DAD POOR DAD" , auther: "ROBERT KIYOSAKI" , year: 1997 , rating:4.6},
    {title: "DEEP WORK " , auther: "NEWPORT" , year: 2018 , rating:4.8},
];
const booktitle = books.map(book => 4.5);
console.log("Book titels: ", booktitle);
const highrateboook = books.filter(book => book.rating >= 4.5);
console.log("Highly Reated Books: ", highrateboook);