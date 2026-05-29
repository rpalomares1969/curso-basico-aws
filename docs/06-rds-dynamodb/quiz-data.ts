import { QuizQuestion } from '@site/src/components/Quiz/types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'mod6-q1',
    question: '¿Cuál es la principal ventaja de usar Amazon RDS en lugar de instalar una base de datos en EC2?',
    options: [
      { id: 'a', text: 'RDS es siempre más barato que EC2' },
      { id: 'b', text: 'RDS gestiona automáticamente tareas como parches, respaldos y alta disponibilidad' },
      { id: 'c', text: 'RDS soporta más lenguajes de programación' },
      { id: 'd', text: 'RDS permite ejecutar cualquier software además de la base de datos' },
    ],
    correctOptionId: 'b',
    explanation:
      'Amazon RDS es un servicio gestionado que se encarga automáticamente de tareas administrativas como la aplicación de parches, los respaldos automáticos, la configuración de alta disponibilidad (Multi-AZ) y el escalado de almacenamiento. Esto te permite enfocarte en tu aplicación en lugar de en la administración de la base de datos.',
  },
  {
    id: 'mod6-q2',
    question: '¿Cuál es la diferencia principal entre un despliegue Multi-AZ y una Read Replica en RDS?',
    options: [
      { id: 'a', text: 'Multi-AZ es para alta disponibilidad con failover automático; Read Replica es para escalar lecturas' },
      { id: 'b', text: 'Multi-AZ es para escalar lecturas; Read Replica es para alta disponibilidad' },
      { id: 'c', text: 'Multi-AZ usa replicación asincrónica; Read Replica usa replicación sincrónica' },
      { id: 'd', text: 'No hay diferencia, ambos sirven para lo mismo' },
    ],
    correctOptionId: 'a',
    explanation:
      'Multi-AZ proporciona alta disponibilidad mediante una réplica sincrónica en otra zona de disponibilidad con failover automático. La instancia standby no acepta tráfico de lectura. Las Read Replicas usan replicación asincrónica y permiten distribuir las consultas de lectura, pero no tienen failover automático.',
  },
  {
    id: 'mod6-q3',
    question: '¿Qué tipo de clave primaria en DynamoDB permite almacenar múltiples ítems con la misma partition key?',
    options: [
      { id: 'a', text: 'Solo Partition Key (clave simple)' },
      { id: 'b', text: 'Partition Key + Sort Key (clave compuesta)' },
      { id: 'c', text: 'Secondary Index' },
      { id: 'd', text: 'Global Key' },
    ],
    correctOptionId: 'b',
    explanation:
      'Con una clave compuesta (Partition Key + Sort Key), múltiples ítems pueden compartir la misma partition key siempre que tengan diferentes sort keys. Esto es útil para agrupar datos relacionados, como todos los pedidos de un cliente ordenados por fecha.',
  },
  {
    id: 'mod6-q4',
    question: '¿Cuál es la diferencia entre el modo On-Demand y el modo Provisionado en DynamoDB?',
    options: [
      { id: 'a', text: 'On-Demand es más rápido; Provisionado es más lento' },
      { id: 'b', text: 'On-Demand escala automáticamente y cobra por solicitud; Provisionado requiere definir capacidad y es más económico con tráfico predecible' },
      { id: 'c', text: 'On-Demand solo permite lecturas; Provisionado permite lecturas y escrituras' },
      { id: 'd', text: 'No hay diferencia en funcionalidad, solo en el nombre' },
    ],
    correctOptionId: 'b',
    explanation:
      'El modo On-Demand escala automáticamente sin necesidad de planificar capacidad y cobra por cada solicitud de lectura/escritura. El modo Provisionado requiere que definas RCUs y WCUs, pero es más económico cuando el tráfico es predecible. On-Demand es ideal para tráfico variable o aplicaciones nuevas.',
  },
  {
    id: 'mod6-q5',
    question: '¿En qué escenario sería más apropiado usar DynamoDB en lugar de RDS?',
    options: [
      { id: 'a', text: 'Una aplicación que necesita JOINs complejos entre múltiples tablas' },
      { id: 'b', text: 'Un sistema de reportes con consultas SQL ad-hoc' },
      { id: 'c', text: 'Una aplicación que necesita latencia de milisegundos con escalabilidad automática y patrones de acceso por clave' },
      { id: 'd', text: 'Una migración de una base de datos Oracle existente' },
    ],
    correctOptionId: 'c',
    explanation:
      'DynamoDB es ideal cuando necesitas latencia predecible de milisegundos de un dígito, escalabilidad horizontal automática y tus patrones de acceso son principalmente por clave primaria. Para JOINs complejos, consultas SQL flexibles o migraciones de bases de datos relacionales existentes, RDS es más apropiado.',
  },
  {
    id: 'mod6-q6',
    question: '¿Qué motor de base de datos en RDS es propio de AWS y ofrece compatibilidad con MySQL y PostgreSQL?',
    options: [
      { id: 'a', text: 'MariaDB' },
      { id: 'b', text: 'Amazon Aurora' },
      { id: 'c', text: 'Amazon Neptune' },
      { id: 'd', text: 'Amazon Redshift' },
    ],
    correctOptionId: 'b',
    explanation:
      'Amazon Aurora es el motor de base de datos propio de AWS, diseñado para la nube. Es compatible con MySQL y PostgreSQL, lo que permite migrar aplicaciones existentes. Ofrece hasta 5x mejor rendimiento que MySQL estándar, almacenamiento auto-escalable hasta 128 TB y 6 copias de datos en 3 zonas de disponibilidad.',
  },
  {
    id: 'mod6-q7',
    question: '¿Qué permite el Point-in-Time Recovery en RDS?',
    options: [
      { id: 'a', text: 'Restaurar la base de datos a cualquier segundo dentro del período de retención de respaldos' },
      { id: 'b', text: 'Volver a una versión anterior del motor de base de datos' },
      { id: 'c', text: 'Recuperar datos eliminados de hace más de un año' },
      { id: 'd', text: 'Restaurar solo tablas específicas sin afectar el resto' },
    ],
    correctOptionId: 'a',
    explanation:
      'Point-in-Time Recovery permite restaurar tu base de datos a cualquier segundo dentro del período de retención de respaldos automáticos (1 a 35 días). Esto es posible gracias a la combinación de respaldos completos diarios y logs de transacciones que se guardan cada 5 minutos.',
  },
];
