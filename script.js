let navbar = document.getElementById('navbar')
let home = document.getElementById('home')
let trending = document.getElementById('trending')
let todaytrend = document.getElementById('todaytrend')
let news = document.getElementById('news')
let language = document.getElementById('language')
let more = document.getElementById('more')
let button = document.getElementById('button')
let topview = document.getElementById('topview')
let trendingg = document.getElementById('trendingg')
let latestnews = document.getElementById('latestnews')
let todaytrendd = document.getElementById('todaytrendd')
let tit1 = document.getElementById('tit1')
let tit2 = document.getElementById('tit2')
let tit3 = document.getElementById('tit3')

button.onclick = function nav() {
    navcont.classList.toggle('open')
    navbar.classList.toggle('open')

    home.querySelector('p').classList.toggle('openn')
    trending.querySelector('p').classList.toggle('openn')
    todaytrend.querySelector('p').classList.toggle('openn')
    news.querySelector('p').classList.toggle('openn')
    language.querySelector('p').classList.toggle('openn')
    more.querySelector('p').classList.toggle('openn')

    button.style.transform += 'rotate(180deg)';
    button.classList.toggle('rotated')
}

language.onclick = function () {
    if (language.innerHTML === 'العربية') {
        language.innerHTML = 'English'
    } else {
        language.innerHTML = 'العربية'
    }
}
trending.onclick = function(){
    home.style.backgroundColor = '#f5f5f5'
    home.style.color = 'black'
    todaytrend.style.backgroundColor = '#f5f5f5'
    todaytrend.style.color = 'black'
    news.style.backgroundColor = '#f5f5f5'
    news.style.color = 'black'
    trending.style.backgroundColor = 'black'
    trending.style.color = 'white'
    trending.style.borderRadius = '10px'
    tit1.style.opacity = '1'
    tit1.style.display = 'block'
    trendingg.style.opacity = '1'
    trendingg.style.display = 'grid'
    topview.style.opacity = '0'
    topview.style.display = 'none'
    latestnews.style.opacity = '0'
    latestnews.style.display = 'none'
    todaytrendd.style.opacity = '0'
    todaytrendd.style.display = 'none'
    tit2.style.opacity = '0'
    tit2.style.display = 'none'
    tit3.style.opacity = '0'
    tit3.style.display = 'none'
}
news.onclick = function(){
    home.style.backgroundColor = '#f5f5f5'
    home.style.color = 'black'
    todaytrend.style.backgroundColor = '#f5f5f5'
    todaytrend.style.color = 'black'
    trending.style.backgroundColor = '#f5f5f5'
    trending.style.color = 'black'
    news.style.backgroundColor = 'black'
    news.style.color = 'white'
    news.style.borderRadius = '10px'
    tit2.style.opacity = '1'
    tit2.style.display = 'block'
    latestnews.style.opacity = '1'
    latestnews.style.display = 'flex'
    topview.style.opacity = '0'
    topview.style.display = 'none'
    trendingg.style.opacity = '0'
    trendingg.style.display = 'none'
    todaytrendd.style.opacity = '0'
    todaytrendd.style.display = 'none'
    tit1.style.opacity = '0'
    tit1.style.display = 'none'
    tit3.style.opacity = '0'
    tit3.style.display = 'none'
}
todaytrend.onclick = function(){
    trending.style.backgroundColor = '#f5f5f5'
    trending.style.color = 'black'
    home.style.backgroundColor = '#f5f5f5'
    home.style.color = 'black'
    news.style.backgroundColor = '#f5f5f5'
    news.style.color = 'black'
    todaytrend.style.backgroundColor = 'black'
    todaytrend.style.color = 'white'
    todaytrend.style.borderRadius = '10px'
    tit3.style.opacity = '1'
    tit3.style.display = 'block'
    todaytrendd.style.opacity = '1'
    todaytrendd.style.display = 'flex'
    topview.style.opacity = '0'
    topview.style.display = 'none'
    trendingg.style.opacity = '0'
    trendingg.style.display = 'none'
    latestnews.style.opacity = '0'
    latestnews.style.display = 'none'
    latestnews.style.opacity = '0'
    latestnews.style.display = 'none'
    tit1.style.opacity = '0'
    tit1.style.display = 'none'
    tit2.style.opacity = '0'
    tit2.style.display = 'none'
}
home.onclick = function(){
    trending.style.backgroundColor = '#f5f5f5'
    trending.style.color = 'black'
    news.style.backgroundColor = '#f5f5f5'
    news.style.color = 'black'
    todaytrend.style.backgroundColor = '#f5f5f5'
    todaytrend.style.color = 'black'
    home.style.backgroundColor = 'black'
    home.style.color = 'white'
    home.style.borderRadius = '10px'
    tit3.style.opacity = '1'
    tit3.style.display = 'block'
    todaytrendd.style.opacity = '1'
    todaytrendd.style.display = 'flex'
    trendingg.style.opacity = '1'
    trendingg.style.display = 'grid'
    topview.style.opacity = '1'
    topview.style.display = 'flex'
    latestnews.style.opacity = '1'
    latestnews.style.display = 'grid'
    tit1.style.opacity = '1'
    tit1.style.display = 'block'
    tit2.style.opacity = '1'
    tit2.style.display = 'block'
}
