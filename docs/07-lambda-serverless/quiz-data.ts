import { QuizQuestion } from '@site/src/components/Quiz/types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'mod7-q1',
    question: '¿Cuál es la principal ventaja del modelo serverless con AWS Lambda?',
    options: [
      { id: 'a', text: 'Puedes ejecutar cualquier sistema operativo' },
      { id: 'b', text: 'No necesitas gestionar servidores y solo pagas por el tiempo de ejecución real' },
      { id: 'c', text: 'Las funciones pueden ejecutarse indefinidamente sin límite de tiempo' },
      { id: 'd', text: 'Siempre es más barato que EC2 sin importar la carga de trabajo' },
    ],
    correctOptionId: 'b',
    explanation:
      'La principal ventaja de serverless es que no necesitas aprovisionar ni gestionar servidores, y solo pagas por el tiempo real de ejecución de tu código (medido en milisegundos). AWS se encarga de la infraestructura, el escalado y la alta disponibilidad automáticamente.',
  },
  {
    id: 'mod7-q2',
    question: '¿Cuál es el tiempo máximo de ejecución (timeout) de una función Lambda?',
    options: [
      { id: 'a', text: '5 minutos' },
      { id: 'b', text: '15 minutos (900 segundos)' },
      { id: 'c', text: '1 hora' },
      { id: 'd', text: 'No tiene límite de tiempo' },
    ],
    correctOptionId: 'b',
    explanation:
      'El timeout máximo de una función Lambda es de 15 minutos (900 segundos). Si tu proceso necesita más tiempo, debes dividirlo en funciones más pequeñas o usar AWS Step Functions para orquestar flujos de trabajo de larga duración.',
  },
  {
    id: 'mod7-q3',
    question: '¿Qué es un "cold start" en AWS Lambda?',
    options: [
      { id: 'a', text: 'Un error que ocurre cuando la función falla' },
      { id: 'b', text: 'La latencia adicional cuando Lambda crea un nuevo entorno de ejecución para una invocación' },
      { id: 'c', text: 'El tiempo que tarda en eliminarse una función' },
      { id: 'd', text: 'Un reinicio forzado de la función por parte de AWS' },
    ],
    correctOptionId: 'b',
    explanation:
      'Un cold start ocurre cuando Lambda necesita crear un nuevo entorno de ejecución para tu función (descargar código, inicializar runtime, ejecutar código de inicialización). Esto añade latencia adicional (100ms - 1s) en la primera invocación o cuando se escala. Las invocaciones posteriores reutilizan el entorno existente (warm start) y son mucho más rápidas.',
  },
  {
    id: 'mod7-q4',
    question: '¿Cómo se calcula el costo de AWS Lambda?',
    options: [
      { id: 'a', text: 'Por hora de instancia activa, igual que EC2' },
      { id: 'b', text: 'Por número de solicitudes más duración de ejecución (GB-segundo)' },
      { id: 'c', text: 'Solo por la cantidad de memoria asignada' },
      { id: 'd', text: 'Por el tamaño del paquete de despliegue' },
    ],
    correctOptionId: 'b',
    explanation:
      'Lambda cobra por dos componentes: el número de solicitudes ($0.20 por millón) y la duración de ejecución medida en GB-segundos (memoria asignada × tiempo de ejecución). Además, incluye una capa gratuita permanente de 1 millón de solicitudes y 400,000 GB-segundos por mes.',
  },
  {
    id: 'mod7-q5',
    question: '¿Cuál de los siguientes NO es un trigger (fuente de eventos) válido para Lambda?',
    options: [
      { id: 'a', text: 'Un objeto subido a S3' },
      { id: 'b', text: 'Una solicitud HTTP a través de API Gateway' },
      { id: 'c', text: 'Una conexión SSH directa al entorno de Lambda' },
      { id: 'd', text: 'Un cambio en una tabla DynamoDB (Streams)' },
    ],
    correctOptionId: 'c',
    explanation:
      'No puedes conectarte por SSH al entorno de ejecución de Lambda. Lambda es un servicio completamente gestionado donde no tienes acceso al servidor subyacente. Los triggers válidos incluyen eventos de S3, API Gateway, DynamoDB Streams, CloudWatch Events, SNS, SQS, entre muchos otros servicios de AWS.',
  },
  {
    id: 'mod7-q6',
    question: '¿Qué son los Lambda Layers?',
    options: [
      { id: 'a', text: 'Capas de seguridad que protegen la función' },
      { id: 'b', text: 'Paquetes de código o datos reutilizables que se pueden compartir entre múltiples funciones' },
      { id: 'c', text: 'Diferentes versiones de una misma función' },
      { id: 'd', text: 'Niveles de permisos IAM para la función' },
    ],
    correctOptionId: 'b',
    explanation:
      'Los Lambda Layers son paquetes de código, bibliotecas o datos que puedes compartir entre múltiples funciones Lambda. Permiten reducir el tamaño del paquete de despliegue, reutilizar dependencias comunes y actualizar bibliotecas compartidas en un solo lugar. Cada función puede usar hasta 5 layers.',
  },
  {
    id: 'mod7-q7',
    question: '¿Cuál es el rol de API Gateway en una arquitectura serverless?',
    options: [
      { id: 'a', text: 'Almacenar los datos de la aplicación' },
      { id: 'b', text: 'Actuar como punto de entrada HTTP que enruta solicitudes a funciones Lambda, gestionando autenticación, throttling y caché' },
      { id: 'c', text: 'Compilar y desplegar el código de las funciones Lambda' },
      { id: 'd', text: 'Monitorear el rendimiento de las funciones Lambda' },
    ],
    correctOptionId: 'b',
    explanation:
      'API Gateway actúa como la "puerta de entrada" para solicitudes HTTP hacia tus funciones Lambda. Se encarga de enrutar las solicitudes a la función correcta, gestionar la autenticación, aplicar límites de tasa (throttling), cachear respuestas y manejar CORS. Es el complemento ideal para exponer funciones Lambda como APIs REST o HTTP.',
  },
];
