<?php
include 'File.php';


$f = new File();
$tmp_file = $f->getFileAsStr('temp_temp_temp.html');

if ($tmp_file) {
    echo $tmp_file;
}else{
    echo '<html lang="ru"><head><title>Ошибка</title></head><body><p>Фйл не найден.</p><p></p></body></html>';
}