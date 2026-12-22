const quizData = {
  html: {
  easy: [
    { q: "HTML stands for?", options: ["Hyper Text Markup Language","High Text Machine Language","Hyperlinks Text Markup","Home Tool Markup"], answer: 0 },
    { q: "Which tag is used for headings?", options: ["<head>","<h1>","<title>","<header>"], answer: 1 },
    { q: "Which tag creates a paragraph?", options: ["<p>","<para>","<text>","<pg>"], answer: 0 },
    { q: "Which tag is used for line break?", options: ["<br>","<lb>","<break>","<hr>"], answer: 0 },
    { q: "HTML files are saved with extension?", options: [".ht",".html",".web",".txt"], answer: 1 },
    { q: "Which tag is used for image?", options: ["<img>","<image>","<pic>","<src>"], answer: 0 },
    { q: "Which tag is root of HTML?", options: ["<body>","<head>","<html>","<root>"], answer: 2 },
    { q: "Which tag is used for bold text?", options: ["<b>","<bold>","<stronger>","<text>"], answer: 0 },
    { q: "Which tag creates list?", options: ["<list>","<ul>","<li>","<ol>"], answer: 1 },
    { q: "Which tag adds title?", options: ["<meta>","<title>","<head>","<name>"], answer: 1 }
  ],

  medium: [
    { q: "Which attribute specifies link address?", options: ["src","href","url","link"], answer: 1 },
    { q: "Which tag is used for forms?", options: ["<form>","<input>","<fieldset>","<submit>"], answer: 0 },
    { q: "Which attribute opens link in new tab?", options: ["target","href","open","blank"], answer: 0 },
    { q: "Which input type is used for password?", options: ["text","password","hidden","secure"], answer: 1 },
    { q: "Which tag is used for tables?", options: ["<table>","<tab>","<tr>","<td>"], answer: 0 },
    { q: "Which tag defines table row?", options: ["<td>","<tr>","<th>","<row>"], answer: 1 },
    { q: "Which attribute is mandatory for img?", options: ["alt","src","href","title"], answer: 1 },
    { q: "Which tag is used for dropdown?", options: ["<select>","<option>","<dropdown>","<list>"], answer: 0 },
    { q: "Which tag groups form elements?", options: ["<group>","<fieldset>","<form>","<div>"], answer: 1 },
    { q: "Which tag is used for checkbox?", options: ["check","input","box","select"], answer: 1 }
  ],

  hard: [
    { q: "Which HTML5 tag is semantic?", options: ["<div>","<span>","<section>","<b>"], answer: 2 },
    { q: "Which tag embeds video?", options: ["<media>","<video>","<movie>","<mp4>"], answer: 1 },
    { q: "Which input type is used for email?", options: ["text","mail","email","input"], answer: 2 },
    { q: "Which tag is used for audio?", options: ["<sound>","<audio>","<music>","<mp3>"], answer: 1 },
    { q: "Which tag defines navigation links?", options: ["<menu>","<nav>","<header>","<links>"], answer: 1 },
    { q: "Which attribute provides image description?", options: ["title","alt","desc","src"], answer: 1 },
    { q: "Which tag is used for responsive images?", options: ["<img>","<picture>","<source>","<media>"], answer: 1 },
    { q: "Which element is inline?", options: ["<div>","<p>","<span>","<section>"], answer: 2 },
    { q: "Which HTML5 feature stores data offline?", options: ["LocalStorage","Cookies","Cache","Session"], answer: 0 },
    { q: "Which attribute is used for form validation?", options: ["required","validate","pattern","check"], answer: 0 }
  ]
},

css: {
easy: [
{q:"CSS stands for?",options:["Cascading Style Sheets","Creative Style System","Computer Style Sheet","Colorful Style Sheet"],answer:0},
{q:"CSS used for?",options:["Structure","Styling","Logic","Database"],answer:1},
{q:"Color property sets?",options:["Font","Background","Text color","Border"],answer:2},
{q:"Background color property?",options:["color","bgcolor","background-color","fill"],answer:2},
{q:"Font size property?",options:["size","font-size","text-size","style"],answer:1},
{q:"Center text?",options:["align","text-align","center","position"],answer:1},
{q:"Comment in CSS?",options:["//","/* */","<!-- -->","#"],answer:1},
{q:"External CSS file extension?",options:[".css",".style",".html",".js"],answer:0},
{q:"Border property?",options:["outline","edge","border","line"],answer:2},
{q:"Margin controls?",options:["Inside space","Outside space","Border","Text"],answer:1}
],
medium: [
{q:"Class selector symbol?",options:["#",".","*","@"],answer:1},
{q:"ID selector symbol?",options:[".","#","*","@"],answer:1},
{q:"Position fixed means?",options:["Scrolls","Static","Fixed on screen","Relative"],answer:2},
{q:"Display flex used for?",options:["Text","Layout","Color","Border"],answer:1},
{q:"Z-index works with?",options:["Color","Position","Font","Border"],answer:1},
{q:"Opacity range?",options:["0-1","0-10","1-100","0-255"],answer:0},
{q:"Hidden overflow?",options:["overflow:hidden","display:none","hide","clip"],answer:0},
{q:"Rounded corners?",options:["border","radius","border-radius","curve"],answer:2},
{q:"Box model includes?",options:["Margin","Padding","Border","All"],answer:3},
{q:"Media queries used for?",options:["JS","Responsive","Animation","Forms"],answer:1}
],
hard: [
{q:"Flex default direction?",options:["row","column","grid","inline"],answer:0},
{q:"Grid layout uses?",options:["Rows","Columns","Both","None"],answer:2},
{q:"Pseudo-class example?",options:[":hover","::before","div","class"],answer:0},
{q:"Pseudo-element example?",options:[":hover","::after","class","id"],answer:1},
{q:"Specificity highest?",options:["Class","Element","ID","Universal"],answer:2},
{q:"Transform property?",options:["rotate","scale","translate","All"],answer:3},
{q:"Transition used for?",options:["Animation","Smooth change","Layout","Color"],answer:1},
{q:"Position absolute relative to?",options:["Viewport","Parent","HTML","Body"],answer:1},
{q:"Inline-block allows?",options:["Width","Height","Margin","All"],answer:3},
{q:"CSS preprocessor?",options:["SASS","HTML","JS","SQL"],answer:0}
]
},

javascript: {
easy: [
{q:"JavaScript is?",options:["Markup","Styling","Programming","Database"],answer:2},
{q:"JS runs in?",options:["Server","Browser","Compiler","Database"],answer:1},
{q:"Variable keyword?",options:["var","int","string","define"],answer:0},
{q:"Alert box function?",options:["msg()","alert()","box()","prompt()"],answer:1},
{q:"Single line comment?",options:["//","<!-- -->","/* */","#"],answer:0},
{q:"Data type for text?",options:["int","string","text","char"],answer:1},
{q:"Boolean values?",options:["0/1","true/false","yes/no","on/off"],answer:1},
{q:"Operator for equality?",options:["=","==","===","!="],answer:1},
{q:"Prompt returns?",options:["number","string","boolean","object"],answer:1},
{q:"Console output?",options:["log()","print()","write()","out()"],answer:0}
],
medium: [
{q:"Strict equality?",options:["==","===","=","!="],answer:1},
{q:"Array starts index?",options:["0","1","-1","any"],answer:0},
{q:"Function keyword?",options:["method","func","function","define"],answer:2},
{q:"DOM stands for?",options:["Document Object Model","Data Object Model","Digital Object Map","Display Object Model"],answer:0},
{q:"Select by id?",options:["getElement","query","getElementById","select"],answer:2},
{q:"Event example?",options:["click","hover","press","move"],answer:0},
{q:"JSON full form?",options:["Java Script Object Notation","Java Source Object","JS Online","None"],answer:0},
{q:"Local storage method?",options:["setItem","save","store","add"],answer:0},
{q:"Loop example?",options:["for","if","switch","try"],answer:0},
{q:"NaN means?",options:["No and No","Not a Number","Null","Negative"],answer:1}
],
hard: [
{q:"Arrow function symbol?",options:["=>","->","<-","==>"],answer:0},
{q:"Promise states?",options:["2","3","4","5"],answer:1},
{q:"Async keyword used with?",options:["await","then","catch","finally"],answer:0},
{q:"Closure means?",options:["Inner function","Global var","Loop","Array"],answer:0},
{q:"Hoisting applies to?",options:["Variables","Functions","Both","None"],answer:2},
{q:"Event bubbling?",options:["Inner to outer","Outer to inner","Random","None"],answer:0},
{q:"this refers to?",options:["Object","Function","Window","Context"],answer:3},
{q:"Spread operator?",options:["...","***","+++","==="],answer:0},
{q:"Map returns?",options:["Array","Object","Boolean","String"],answer:0},
{q:"Strict mode keyword?",options:["strict","use strict","safe","secure"],answer:1}
]
},

general: {
easy: [
{q:"CPU stands for?",options:["Central Processing Unit","Computer Power Unit","Central Program Unit","Core Processing Unit"],answer:0},
{q:"RAM is?",options:["Permanent","Temporary","External","Virtual"],answer:1},
{q:"OS example?",options:["Windows","HTML","CSS","JS"],answer:0},
{q:"Input device?",options:["Keyboard","Monitor","Printer","Speaker"],answer:0},
{q:"Output device?",options:["Mouse","Keyboard","Monitor","Scanner"],answer:2},
{q:"Binary uses?",options:["0 & 1","1 & 2","2 & 3","A & B"],answer:0},
{q:"Internet is?",options:["Network","Software","Hardware","OS"],answer:0},
{q:"Email protocol?",options:["SMTP","FTP","HTTP","IP"],answer:0},
{q:"Storage device?",options:["RAM","CPU","Hard Disk","Monitor"],answer:2},
{q:"Virus is?",options:["Hardware","Software","Network","OS"],answer:1}
],
medium: [
{q:"IP stands for?",options:["Internet Protocol","Internal Program","Input Process","Internet Port"],answer:0},
{q:"Firewall used for?",options:["Security","Storage","Speed","Design"],answer:0},
{q:"DBMS stands for?",options:["Database Management System","Data Base Machine","Data Business Model","None"],answer:0},
{q:"LAN means?",options:["Local Area Network","Large Area Network","Long Access Network","Link Area Network"],answer:0},
{q:"Primary memory?",options:["RAM","ROM","Hard Disk","Pen Drive"],answer:0},
{q:"Backup device?",options:["Printer","Scanner","Cloud","Monitor"],answer:2},
{q:"HTTP full form?",options:["Hyper Text Transfer Protocol","High Text Transfer","Home Tool Transfer","None"],answer:0},
{q:"Malware example?",options:["Virus","Firewall","Antivirus","OS"],answer:0},
{q:"Compiler converts?",options:["High to low","Low to high","Binary to text","None"],answer:0},
{q:"Cloud example?",options:["Google Drive","MS Word","Paint","Notepad"],answer:0}
],
hard: [
{q:"OSI layers?",options:["5","6","7","8"],answer:2},
{q:"Encryption used for?",options:["Security","Speed","Storage","Design"],answer:0},
{q:"Two factor auth means?",options:["Password","OTP","Two steps","Biometric"],answer:2},
{q:"AI stands for?",options:["Artificial Intelligence","Automated Info","Advanced Internet","None"],answer:0},
{q:"Big data means?",options:["Large datasets","Small data","Fast net","Cloud"],answer:0},
{q:"VPN used for?",options:["Privacy","Speed","Storage","Design"],answer:0},
{q:"Phishing is?",options:["Attack","Protocol","Software","OS"],answer:0},
{q:"SQL used for?",options:["Database","Design","Logic","Network"],answer:0},
{q:"Cyber crime example?",options:["Hacking","Coding","Testing","Design"],answer:0},
{q:"Blockchain used in?",options:["Bitcoin","Email","OS","HTML"],answer:0}
]
},

};


