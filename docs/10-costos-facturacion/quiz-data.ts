import { QuizQuestion } from '@site/src/components/Quiz/types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'mod10-q1',
    question: '¿Cuáles son los tres principios fundamentales de precios de AWS?',
    options: [
      { id: 'a', text: 'Pago mensual fijo, descuento por antigüedad, créditos por uso' },
      { id: 'b', text: 'Paga por lo que usas, ahorra al reservar, paga menos al usar más' },
      { id: 'c', text: 'Pago anual, pago por proyecto, pago por usuario' },
      { id: 'd', text: 'Licencia perpetua, suscripción mensual, pago por incidente' },
    ],
    correctOptionId: 'b',
    explanation:
      'Los tres principios de precios de AWS son: Pay-as-you-go (paga solo por lo que consumes), Save when you reserve (descuentos por compromisos de 1-3 años) y Pay less by using more (descuentos por volumen a medida que aumenta tu uso).',
  },
  {
    id: 'mod10-q2',
    question: '¿Qué tipo de instancia ofrece hasta un 90% de descuento pero puede ser interrumpida por AWS con 2 minutos de aviso?',
    options: [
      { id: 'a', text: 'Reserved Instances' },
      { id: 'b', text: 'On-Demand Instances' },
      { id: 'c', text: 'Spot Instances' },
      { id: 'd', text: 'Dedicated Hosts' },
    ],
    correctOptionId: 'c',
    explanation:
      'Las Spot Instances ofrecen hasta un 90% de descuento respecto a On-Demand, pero AWS puede reclamarlas con solo 2 minutos de aviso cuando necesita la capacidad. Son ideales para cargas tolerantes a interrupciones como procesamiento batch, CI/CD y análisis de datos.',
  },
  {
    id: 'mod10-q3',
    question: '¿Cuál es la diferencia principal entre AWS Budgets y AWS Cost Explorer?',
    options: [
      { id: 'a', text: 'Budgets es gratuito y Cost Explorer es de pago' },
      { id: 'b', text: 'Budgets es proactivo (alerta y ejecuta acciones antes de exceder límites) mientras que Cost Explorer es para análisis y visualización de gastos pasados' },
      { id: 'c', text: 'Cost Explorer solo funciona con EC2 y Budgets con todos los servicios' },
      { id: 'd', text: 'Son el mismo servicio con interfaces diferentes' },
    ],
    correctOptionId: 'b',
    explanation:
      'AWS Budgets es proactivo: establece presupuestos, envía alertas cuando te acercas al límite y puede ejecutar acciones automáticas (como aplicar SCPs). Cost Explorer es reactivo: te permite visualizar, analizar y entender los costos que ya ocurrieron, con gráficos, filtros y pronósticos.',
  },
  {
    id: 'mod10-q4',
    question: '¿Qué beneficio principal ofrece la facturación consolidada de AWS Organizations?',
    options: [
      { id: 'a', text: 'Permite usar servicios de AWS sin costo durante el primer año' },
      { id: 'b', text: 'Agrega el uso de todas las cuentas para alcanzar mejores tiers de descuento por volumen y compartir Reserved Instances' },
      { id: 'c', text: 'Elimina la necesidad de configurar IAM en cada cuenta' },
      { id: 'd', text: 'Proporciona soporte técnico gratuito para todas las cuentas' },
    ],
    correctOptionId: 'b',
    explanation:
      'La facturación consolidada agrega el uso de todas las cuentas de la organización, lo que permite alcanzar mejores tiers de precio por volumen (ej: en S3 o transferencia de datos). Además, las Reserved Instances y Savings Plans se comparten automáticamente entre cuentas, maximizando su utilización.',
  },
  {
    id: 'mod10-q5',
    question: '¿Cuál es la ventaja de los Compute Savings Plans sobre las EC2 Reserved Instances?',
    options: [
      { id: 'a', text: 'Los Savings Plans son siempre más baratos' },
      { id: 'b', text: 'Los Compute Savings Plans aplican automáticamente a EC2, Fargate y Lambda en cualquier región, familia de instancia y sistema operativo' },
      { id: 'c', text: 'Los Savings Plans no requieren ningún compromiso de tiempo' },
      { id: 'd', text: 'Las Reserved Instances ya no están disponibles' },
    ],
    correctOptionId: 'b',
    explanation:
      'Los Compute Savings Plans ofrecen máxima flexibilidad: el descuento se aplica automáticamente a cualquier uso de EC2 (cualquier región, familia, tamaño, SO), Fargate y Lambda. Solo te comprometes a un gasto por hora durante 1 o 3 años, sin especificar tipo de instancia ni región.',
  },
  {
    id: 'mod10-q6',
    question: '¿Para qué sirven las etiquetas (tags) de asignación de costos en AWS?',
    options: [
      { id: 'a', text: 'Para mejorar el rendimiento de los recursos' },
      { id: 'b', text: 'Para organizar recursos y asignar costos a equipos, proyectos o entornos específicos, permitiendo filtrar en Cost Explorer y CUR' },
      { id: 'c', text: 'Para configurar permisos de acceso a los recursos' },
      { id: 'd', text: 'Para habilitar el cifrado automático de datos' },
    ],
    correctOptionId: 'b',
    explanation:
      'Las etiquetas de asignación de costos (cost allocation tags) permiten categorizar recursos por equipo, proyecto, entorno u otro criterio. Una vez activadas en Billing, puedes filtrar y agrupar costos en Cost Explorer y en los Cost and Usage Reports para hacer chargeback o showback a los equipos responsables.',
  },
  {
    id: 'mod10-q7',
    question: '¿Qué incluye el Free Tier "Siempre Gratis" (Always Free) de AWS Lambda?',
    options: [
      { id: 'a', text: '100 solicitudes y 10,000 GB-segundos por mes' },
      { id: 'b', text: '1 millón de solicitudes y 400,000 GB-segundos por mes, sin fecha de expiración' },
      { id: 'c', text: '750 horas de ejecución por mes durante 12 meses' },
      { id: 'd', text: 'Uso ilimitado durante los primeros 30 días' },
    ],
    correctOptionId: 'b',
    explanation:
      'AWS Lambda incluye en su tier "Siempre Gratis" (que no expira) 1 millón de solicitudes gratuitas y 400,000 GB-segundos de tiempo de cómputo por mes. Esto es suficiente para muchas aplicaciones de bajo tráfico sin costo alguno.',
  },
];
