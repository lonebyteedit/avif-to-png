import type { Translation } from './en.tsx';

const es: Translation = {
    static: {
        index_lang: 'es',
        index_dir: 'ltr',
        index_title: "Convertidor de AVIF TO PNG: 100% gratis, conversiones ilimitadas, procesamiento rápido & no requiere registro | avif-to-png.org",
        index_description: "AVIF TO PNG ofrece conversiones 100% gratuitas, rápidas e ilimitadas de AVIF a PNG de alta calidad sin necesidad de registrarse; todo se procesa en su navegador para mayor privacidad.",
        index_keywords: "AVIF a PNG, Convertir AVIF a PNG, Convertidor de AVIF TO PNG, Convertidor de AVIF en línea, AVIF a PNG gratis, Herramienta de AVIF a PNG, Conversión por lotes de AVIF, AVIF a PNG en línea",
        whatIsThis: "AVIF TO PNG es un convertidor en línea fácil de usar para una conversión perfecta de AVIF a PNG, que ofrece conversiones completamente gratuitas e ilimitadas sin necesidad de registrarse. Convierta sin esfuerzo uno o varios archivos en PNG de alta calidad con solo unos pocos clics. Todo el procesamiento se realiza en su navegador para una privacidad del 100%. Para desarrolladores, diseñadores o cualquier persona, AVIF TO PNG es la solución rápida, confiable y verdaderamente gratuita.",
        themeToggle_title: "Cambiar tema",
        howToGuide: {
            title: "¿Cómo usar AVIF TO PNG?",
            subtitle: "Convierte AVIF a PNG en tres sencillos pasos",
            steps: [
                {
                    title: "Añadir archivos",
                    description: "Haz clic en el botón 'Seleccionar imágenes' o arrastra y suelta uno o más de tus archivos AVIF directamente en el área de carga de AVIF TO PNG. Nuestra herramienta admite el procesamiento por lotes para ahorrar tu valioso tiempo."
                },
                {
                    title: "Conversión automática",
                    description: "Una vez que se añaden los archivos, la conversión de AVIF TO PNG comenzará automáticamente. Nuestro motor convertirá tus archivos AVIF a formato PNG de alta calidad con una configuración óptima, sin pasos complicados."
                },
                {
                    title: "Descargar y usar",
                    description: "Después de la conversión, puedes 'Descargar todo' con un solo clic o descargar cada archivo individualmente en el área de vista previa. Todo el proceso es rápido, fluido y completamente gratuito."
                }
            ]
        },
        featureDeepDive: {
            title: "¿Por qué elegir AVIF TO PNG?",
            subtitle: "Potentes funciones diseñadas para la conversión de AVIF a PNG",
            features: [
                {
                    title: "Calidad sin pérdidas y la mejor compatibilidad",
                    description: "AVIF TO PNG se compromete a convertir tus archivos AVIF al formato PNG, ampliamente compatible, con el más alto estándar sin pérdidas. Esto significa que durante el proceso de conversión, cada detalle de píxel, profundidad de color e información de transparencia de la imagen original se conservarán perfectamente, asegurando que la imagen de salida sea visualmente idéntica al archivo de origen. Al mismo tiempo, esta conversión resuelve eficazmente las barreras de compatibilidad del formato AVIF en muchos dispositivos antiguos, sistemas operativos y algunas aplicaciones, permitiendo así que tus imágenes se muestren sin problemas en cualquier entorno sin preocuparte por problemas de visualización o pasos adicionales de conversión de formato."
                },
                {
                    title: "Privacidad y seguridad absolutas",
                    description: "Entendemos que la privacidad de tus datos es de suma importancia y la ponemos por encima de todo. En la plataforma AVIF TO PNG, todas las operaciones de conversión de imágenes se realizan estrictamente en el entorno de tu navegador local. Esto significa que tus archivos de imagen originales y cualquier dato relacionado, de principio a fin, nunca se subirán a nuestros servidores ni se transmitirán por la red. Por lo tanto, puedes procesar cualquier imagen sensible o privada con total tranquilidad, eliminando por completo el riesgo de filtraciones de datos, acceso no autorizado o uso indebido, y garantizando que tu información personal y el contenido de tus archivos estén protegidos al más alto nivel."
                },
                {
                    title: "Procesamiento por lotes diseñado para la eficiencia",
                    description: "Para despedirnos por completo del tedioso modo de procesamiento de un solo archivo del procesamiento de imágenes tradicional, nuestra herramienta ha diseñado capacidades de procesamiento por lotes como un objetivo de optimización central desde el principio. AVIF TO PNG te permite cargar y convertir una gran cantidad de archivos AVIF a la vez, ya sea una sola imagen o varias imágenes, se puede procesar de manera eficiente. Esta potente función de conversión por lotes mejora en gran medida la eficiencia de tu trabajo, ahorra un tiempo valioso y te permite centrarte más en la creatividad y el contenido en sí, en lugar de gastar energía en tareas repetitivas de conversión de formato."
                }
            ]
        },
        useCases: {
            title: "Casos de uso comunes de AVIF TO PNG",
            subtitle: "Comprende en qué situaciones convertir AVIF a PNG es tu mejor opción.",
            cases: [
                {
                    title: "Desarrollo web y compatibilidad con navegadores antiguos",
                    content: "Para garantizar que las imágenes de tu sitio web se muestren correctamente en todos los navegadores de los usuarios (especialmente en las versiones más antiguas), los desarrolladores pueden usar AVIF TO PNG para convertir las imágenes AVIF al formato PNG más compatible como solución alternativa."
                },
                {
                    title: "Edición de imágenes y diseño profesional",
                    content: "Es posible que muchos programas de diseño profesional (como las versiones anteriores de Photoshop) no admitan AVIF. Usar AVIF TO PNG para convertir imágenes a formato PNG sin pérdidas es un paso crucial para importar tus imágenes al software de diseño y comenzar tu flujo de trabajo."
                },
                {
                    title: "Compartir contenido y redes sociales",
                    content: "Al compartir imágenes en plataformas sociales o en aplicaciones de chat, PNG es un formato universal seguro. La conversión puede evitar problemas en los que las imágenes no se pueden ver debido a la incompatibilidad con el formato AVIF."
                },
                {
                    title: "Impresión de alta calidad y archivo digital",
                    content: "Para las imágenes que requieren una impresión de alta calidad o un archivo digital a largo plazo, PNG, como estándar de la industria, es una opción más fiable que el emergente AVIF. Mediante la conversión, se puede garantizar la integridad de los datos de la imagen y su usabilidad a largo plazo."
                }
            ]
        }
    },
    interactive: {
        store_imageDeletedNotification: "Imagen eliminada: {fileName}",
        store_convertingImagesNotification: "Convirtiendo {number} imágenes...",
        store_conversionFailedNotification: "Error en la conversión: {fileName}",
        store_unsupportedFileTypeNotification: "Formato no compatible. Se ha eliminado: {fileName}",
        store_fileReadErrorNotification: "No se pudo leer el archivo. Se ha eliminado: {fileName}",
        store_reconvertingNotification: "Reconvirtiendo: {fileName}",
        store_formatOptionJpg: "JPG",
        store_formatOptionPngLossless: "PNG (sin pérdida)",
        store_formatOptionWebpLossy: "WebP (con pérdida)",
        store_formatOptionWebpLossless: "WebP (sin pérdida)",
        store_formatOptionAvifLossy: "AVIF (con pérdida)",
        store_formatOptionAvifLossless: "AVIF (sin pérdida)",
        previewSection_title: "Vista previa y descarga",
        previewSection_downloadAllButton: "Descargar todo",
        previewSection_deleteAllButton: "Eliminar todo",
        previewSection_placeholder: "Aún no hay imágenes.",
        previewSection_statusPending: "Pendiente",
        previewSection_statusConverting: "Convirtiendo...",
        previewSection_statusFailed: "Error. Por favor, actualiza la página e inténtalo de nuevo.",
        previewSection_statusCompleted: "Completado",
        previewSection_noCompletedFilesNotification: "No hay imágenes completadas para descargar.",
        previewSection_downloadStartedNotification: "Iniciando la descarga de {fileCount} archivos...",
        previewSection_listEmptyNotification: "La lista está vacía.",
        previewSection_allDeletedNotification: "Se han eliminado todas las imágenes.",
        previewSection_zipCreationNotification: "Creando ZIP...",
        previewSection_zipCreationWithSkipsNotification: "Creando ZIP: algunas imágenes no están completas y se omitirán.",
        previewSection_zipCreationErrorNotification: "Se produjo un error al crear el ZIP.",
        previewSection_waitConversionNotification: "Por favor, espera a que termine la conversión.",
        previewSection_downloadingFileNotification: "Descargando: {fileName}",
        previewSection_originalSizeLabel: "Tamaño original:",
        previewSection_convertedSizeLabel: "Tamaño convertido:",
        previewSection_downloadTitle: "Descargar",
        previewSection_previewTitle: "Vista previa",
        previewSection_deleteTitle: "Eliminar",
        previewSection_comparisonTab: "Comparar",
        previewSection_settingsTab: "Ajustes",
        previewSection_originalImageLabel: "Imagen original",
        previewSection_completedImageLabel: "Imagen convertida",
        previewSection_formatLabel: "Formato:",
        previewSection_resolutionLabel: "Resolución:",
        previewSection_viewLargerButton: "Ver en una nueva pestaña",
        previewSection_qualityLabel: "Calidad de compresión",
        previewSection_sizeLabel: "Ajuste de resolución",
        previewSection_outputFormatLabel: "Formato de salida",
        previewSection_reconvertButton: "Reconvertir esta imagen",
        globalControls_qualityLabel: "Calidad de compresión global",
        globalControls_qualityLabelExplanation: "Esta opción solo se aplica cuando el formato de destino es JPG, WebP (con pérdida) o AVIF (con pérdida).",
        globalControls_sizeLabel: "Ajuste de resolución global",
        globalControls_formatLabel: "Formato de salida global",
        globalControls_reconvertAllButton: "Aplicar y reconvertir todo",
        globalControls_restoreDefaultsButton: "Restablecer opciones",
        globalControls_noImagesNotification: "Por favor, añade imágenes primero.",
        globalControls_reconvertingAllNotification: "Reconvirtiendo las {imageCount} imágenes con los ajustes globales.",
        globalControls_restoredNotification: "Se han restablecido las opciones a los valores por defecto.",
        addSection_title: "Añadir imágenes",
        addArea_dragDropTitle: "Arrastra y suelta las imágenes aquí",
        addArea_supportedFormats: "Compatible con AVIF, JPG, PNG, WebP y HEIC",
        addArea_selectButton: "Seleccionar imágenes",
        addArea_tips: "*Puedes añadir varias imágenes de una vez.",
        ui_viewExplanationTitle: "Más información sobre estas opciones",
    }
};

export default es;