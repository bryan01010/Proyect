        // Traductions
const traducciones = {
            "int-btn": {
                es: {
                    ul: [
                        "Inicio",
                        "Recetas",
                        "Consejos",
                        "Contacto"
                    ]
                },
                en: {
                    ul: [
                        "Home",
                        "Recipes",
                        "Tips",
                        "Contact"
                    ]
                }
            },
            banner: {
                es: "Recetas Diabéticas",
                en: "Diabetic Recipes"
            },
            intro: {
                es: {
                    h1: "Bienvenido a Recetas Diabéticas",
                    p: "Aquí encontrarás una selección de recetas deliciosas, fáciles y especialmente pensadas para quienes buscan cuidar su salud y mantener niveles de glucosa estables. Nuestro objetivo es ayudarte a disfrutar de la comida sin preocupaciones, con ingredientes frescos y consejos prácticos para una alimentación equilibrada. ¡Descubre cómo comer rico y saludable cada día!"
                },
                en: {
                    h1: "Welcome to Diabetic Recipes",
                    p: "Here you will find a selection of delicious, easy recipes specially designed for those who want to take care of their health and maintain stable glucose levels. Our goal is to help you enjoy food without worries, with fresh ingredients and practical tips for a balanced diet. Discover how to eat tasty and healthy every day!"
                }
            },
            info1: {
                es: {
                    ul: [
                        "Prefiere verduras frescas y de temporada.",
                        "Elige proteínas magras como pollo, pescado o pavo.",
                        "Utiliza aceites saludables como el de oliva extra virgen.",
                        "Evita productos procesados y altos en sodio.",
                    ],
                    h3: "Consejos para Preparar Recetas Saludables para Personas Diabéticas",
                    p: "Descubre cómo cocinar platillos deliciosos y saludables, ideales para mantener niveles de glucosa estables. Aquí te compartimos recomendaciones para elegir ingredientes y técnicas de cocina que favorecen una alimentación balanceada.",
                    h3: "Consejo Destacado: Elige Ingredientes Frescos y Naturales",
                    h2: "Consejos destacados para personas diabéticas",
                    p: "Descubre cómo cocinar platillos deliciosos y saludables, ideales para mantener niveles de glucosa estables. Aquí te compartimos recomendaciones para elegir ingredientes y técnicas de cocina que favorecen una alimentación balanceada."
                },
                en: {
                    ul: [
                        "Prefer fresh, seasonal vegetables.",
                        "Choose lean proteins like chicken, fish, or turkey.",
                        "Use healthy oils like extra virgin olive oil.",
                        "Avoid processed products high in sodium.",
                    ],
                    h1: "Tips for Preparing Healthy Recipes for Diabetic People",
                    h3: "Featured Tip: Choose Fresh and Natural Ingredients",
                    h2: "Featured Tips for persons Diabetics",
                    p: "Discover how to cook delicious and healthy dishes, ideal for maintaining stable glucose levels. Here we share recommendations for choosing ingredients and cooking techniques that promote a balanced diet."
                }
            },
            info2: {
                
                es: {
                    
                    h1: "Beneficios de Cocinar en Casa",
                    p: "Cocinar en casa te permite controlar los ingredientes y reducir el consumo de azúcares y grasas no saludables. ¡Haz de la cocina tu aliada para una vida más sana!",
                    ul: [
                        ""
                    ]
                },
                en: {
                    
                    h1: "Benefits of Cooking at Home",
                    p: "Cooking at home allows you to control the ingredients and reduce the consumption of unhealthy sugars and fats. Make the kitchen your ally for a healthier life!"
                }
            }
        };
let idioma = 'es'; // Idioma inicial
function toggleIdioma() {
    idioma = idioma === 'es' ? 'en' : 'es';

    // Banner
    document.getElementById('banner-title').textContent = traducciones.banner[idioma];

    // Intro
    document.querySelector('.intro h1').textContent = traducciones.intro[idioma].h1;
    document.getElementById('intro-text').textContent = traducciones.intro[idioma].p;
    document.getElementById('intro-btn').textContent = idioma;

    // Info1
    document.querySelector('.info h2').textContent = traducciones.info1[idioma].h1;
    document.getElementById('info1-text').textContent = traducciones.info1[idioma].p;
    document.getElementById('info1-btn').textContent = idioma;

    // Info2
    document.getElementById('info2-text').textContent = traducciones.info2[idioma].p;
    document.getElementById('info2-btn').textContent = idioma;

    // Menú navegación
    const navLinks = document.querySelectorAll('.nav-links li a');
    traducciones["int-btn"][idioma].ul.forEach((txt, i) => {
        navLinks[i].textContent = txt;
    });
    document.getElementById('int-btn').textContent = idioma;
}
// ...existing code...