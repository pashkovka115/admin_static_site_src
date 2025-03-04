const $ = require("jquery")


function getPagesList(){
    $('h1').remove();
    
    $.get('./api/', (data) => {
        data.forEach((file) => {
            $('body').append('<h1>' + file + '</h1>');
        });
    }, "JSON");
}
getPagesList();

$('input[type=button]').click(()=>{
    $.post('./api/createNewHtmlPage.php', {
        'name': $('input[name="filename"]').val(),
    }, (data)=>{
        getPagesList();
    })
        .fail(()=>{
            alert('Такая страница уже существует!');
        });
});
