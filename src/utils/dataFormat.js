export default function dataFormat(data){
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0'); // Meses começam em 0
    const dia = String(data.getDate()).padStart(2, '0');
    let dataFormatada = `${dia}/${mes}/${ano}`;
    return dataFormatada;
}