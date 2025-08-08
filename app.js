
const comentarios = [
    "Es un libro muy bueno apto para todo publico, me encanto, soy una colegiala y este libro brinda mucho conocimiento sobre el origen del universo, su historia, teorías físicas que destacan y como hemos evolucionado con el pasar del tiempo, agujeros negros, la radiación de Hawking, etc. Me gusto que estuviera abierto a cualquier probabilidad como lo menciono, que la idea de un Big Bang no impide la probabilidad de un creador, solo puede limitar hasta donde este intervino. Es un libro para toda clase de personas, para todos los grupos y es muy poco probable que te disguste ya sea por tu religión como por la física y tus ideas. Hawking hizo un resumen de la Física y el universo.",
    "📚 Un viaje fascinante a través del cosmos. ✨ Aunque a veces me perdía un poco, ¡me encantó! 🤓 ",
    "🌟 Un recorrido profundo y apasionante por la historia del universo. 🤩 La pasión de Hawking por la física se nota en cada página. "
];

const palabrasVacias = [ "el", "la", "los", "las", "un", "una", "unos", "unas", "lo", "al", "del",
    "a", "de", "en", "por", "con", "para", "sin", "sobre", "bajo", "entre", "hacia", 
    "hasta", "desde", "durante", "mediante", "según", "ante", "bajo", "cabe", "contra",
    "e", "ni", "o", "u", "y", "que", "pero", "aunque", "como", "cuando", "donde",
    "yo", "tú", "él", "ella", "nosotros", "vosotros", "ellos", "ellas", "me", "te", 
    "se", "nos", "os", "le", "les", "mi", "mis", "tu", "tus", "su", "sus",
    "es", "son", "soy", "eres", "somos", "sois", "estoy", "está", "estamos", "están",
    "he", "has", "ha", "hemos", "han", "hay", "tengo", "tiene", "tenemos", "tienen",
    "muy", "mucho", "poco", "todo", "todos", "esta", "este", "eso", "ese", "aquí", 
    "allí", "ahora", "antes", "después", "siempre", "nunca", "tan", "tanto", "así",];

function LimpiezaTexto(texto) {
    return texto.toLowerCase()
        .replace(/[^\p{L}\s]/gu, '')  // Quitar todo excepto letras y espacios
        .split(/\s+/)                 // Separar palabras
        .filter(palabra => palabra && !palabrasVacias.includes(palabra)) // Filtrar stopwords
        .join(' ');                    // Unir con espacios, no con cadena vacía
};


const corpusLimpio = comentarios.map(texto => LimpiezaTexto(texto)); // esta limpiando y funciona la funcion limpiezaTexto
console.log("El texto está limpio:");
corpusLimpio.forEach((t, i) => {
    console.log(`texto ${i + 1}:`, t);
});