const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

// имитация БД
const users = {
    name: "Anderson",
    pass: "123"
}

// определяем тип отправляемого файла
const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.jpg': 'image/jpeg',
    '.css': 'text/css'
};
// Переключатель показываюший что пользователь вышел из кабинета или нет
let isLogined = false;

// отправляет запросимые файлы клиенту
function getRoute(res,pathFile,url){
    const extname = String(path.extname(url)).toLocaleLowerCase();

    res.setHeader("Content-type",mimeTypes[extname]+'; charset=utf-8');

    fs.readFile(pathFile,(error,data)=>{
        if(error){
            res.statusCode = 404;
            res.end("404");
            return;
        }

        res.end(data);
    });
}

// определение сервера и парсить query параметр
http.createServer((req,res)=>{
    let urlParsed = url.parse(req.url,true);
    let pathname  = urlParsed.pathname;
    let query = urlParsed.query;
    let urls = req.url;
    console.log('URL: '+urls);

    switch (pathname){
        case '/home':
        case '/':
            console.log('home page');
            getRoute(res,__dirname+'/html/home.html',urls)
            break;
        case '/admin':
            console.log('admin page');
            getRoute(res,__dirname+showAdmin(isLogined),urls)
            break;
        case '/contacts':
            console.log('admin page');
            getRoute(res,__dirname+'/html/contacts.html',urls)
            break;
        case '/login':
            console.log('login page');
            getRoute(res,__dirname+'/html'+checkLogin(query)+'.html',urls)
            break;
        default:
            console.log('default page');
            getRoute(res,__dirname+urls,urls)
            break;
    }
    console.log('-------------------------------------');
}).listen(1000);
// Показывает кабинет user'а
function showAdmin(log){
    if(log)
        return '/html/admin.html';
    else
        return '/html/notadmin.html';
}

// Проверяет пользователь ввел правильные данные, если да заходит свой личный кабинет
function checkLogin(query){
    if(!isLogined){
        if(users.name === query.login && users.pass === query.password){
            isLogined = true;
            console.log("True data:---------");
            return "/logined";

        }else{
            console.log("Wrong data:---------");
            return "/login";
        }
    }else if(isLogined && query.exit === "true"){
        isLogined = false;
        console.log("Exit page:---------"+isLogined);
        return "/login";
    }else{
        return "/logined"
    }

}

