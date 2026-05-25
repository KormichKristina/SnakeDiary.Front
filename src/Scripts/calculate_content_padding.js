
//Main wrapper

let headerH = document.querySelector("header")
console.log(headerH)

let wrapper = document.getElementById("main-wrapper");

let padding = headerH  + 20;

let mainH = 'calc(100vh * 4)'

wrapper.style.paddingTop = padding + 'px'
wrapper.style.paddingBottom = '20px'
wrapper.style.height = mainH;



//sections-scroll

let contentItem = document.getElementById("stack-content")
contentItem.style.scrollMarginTop = padding + 'px'

let aboutTopikContent = document.getElementById("about-topik-content")
aboutTopikContent.style.scrollMarginTop = padding + 'px'