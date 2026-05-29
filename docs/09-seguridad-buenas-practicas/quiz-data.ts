import { QuizQuestion } from '@site/src/components/Quiz/types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'mod9-q1',
    question: '¿Qué describe correctamente el Modelo de Responsabilidad Compartida de AWS?',
    options: [
      { id: 'a', text: 'AWS es responsable de toda la seguridad, el cliente solo paga' },
      { id: 'b', text: 'El cliente es responsable de toda la seguridad, AWS solo provee infraestructura' },
      { id: 'c', text: 'AWS es responsable de la seguridad DE la nube (infraestructura) y el cliente de la seguridad EN la nube (datos, acceso, configuración)' },
      { id: 'd', text: 'La responsabilidad depende del costo del plan de soporte contratado' },
    ],
    correctOptionId: 'c',
    explanation:
      'El Modelo de Responsabilidad Compartida establece que AWS protege la infraestructura subyacente (hardware, red global, centros de datos) mientras que el cliente es responsable de proteger sus datos, configurar el acceso, gestionar identidades y asegurar sus aplicaciones dentro de la nube.',
  },
  {
    id: 'mod9-q2',
    question: '¿Cuál es la diferencia principal entre AWS Shield Standard y AWS Shield Advanced?',
    options: [
      { id: 'a', text: 'Shield Standard solo protege EC2 y Shield Advanced protege todos los servicios' },
      { id: 'b', text: 'Shield Standard protege contra ataques de capa 3/4 gratuitamente, mientras que Shield Advanced agrega protección de capa 7, soporte DRT 24/7 y protección de costos' },
      { id: 'c', text: 'Shield Standard requiere configuración manual y Shield Advanced es automático' },
      { id: 'd', text: 'No hay diferencia, Shield Advanced es solo una versión más nueva' },
    ],
    correctOptionId: 'b',
    explanation:
      'AWS Shield Standard es gratuito y protege automáticamente contra ataques DDoS de capa 3 y 4 (red y transporte). Shield Advanced ($3,000/mes) agrega protección de capa 7 (aplicación), acceso al equipo DDoS Response Team 24/7, métricas avanzadas y protección contra costos de escalado causados por ataques DDoS.',
  },
  {
    id: 'mod9-q3',
    question: '¿Qué es el "Envelope Encryption" que utiliza AWS KMS?',
    options: [
      { id: 'a', text: 'Un método para cifrar emails antes de enviarlos' },
      { id: 'b', text: 'Un patrón donde KMS genera una Data Key que cifra los datos localmente, y luego KMS cifra esa Data Key con la Master Key' },
      { id: 'c', text: 'Un tipo de cifrado que solo funciona con S3' },
      { id: 'd', text: 'Un método para cifrar las claves de acceso de IAM' },
    ],
    correctOptionId: 'b',
    explanation:
      'Envelope Encryption es un patrón donde KMS genera una Data Key (clave de datos) que se usa para cifrar los datos localmente (sin enviarlos a KMS). Luego, KMS cifra esa Data Key con la Master Key (CMK). Esto combina rendimiento (cifrado local) con seguridad (la Master Key nunca sale de KMS).',
  },
  {
    id: 'mod9-q4',
    question: '¿Qué servicio de AWS registra todas las llamadas API realizadas en tu cuenta para auditoría?',
    options: [
      { id: 'a', text: 'AWS Config' },
      { id: 'b', text: 'Amazon CloudWatch' },
      { id: 'c', text: 'AWS CloudTrail' },
      { id: 'd', text: 'AWS Trusted Advisor' },
    ],
    correctOptionId: 'c',
    explanation:
      'AWS CloudTrail registra todas las llamadas API realizadas en tu cuenta, incluyendo quién hizo la acción, qué acción se realizó, cuándo ocurrió, desde qué IP y sobre qué recurso. Es esencial para auditoría, cumplimiento regulatorio y detección de actividad sospechosa.',
  },
  {
    id: 'mod9-q5',
    question: '¿Cuál es la diferencia principal entre AWS Config y AWS CloudTrail?',
    options: [
      { id: 'a', text: 'Config es gratuito y CloudTrail es de pago' },
      { id: 'b', text: 'Config evalúa el estado y cumplimiento de la configuración de recursos, mientras que CloudTrail registra quién hizo qué y cuándo' },
      { id: 'c', text: 'Config solo funciona con EC2 y CloudTrail con todos los servicios' },
      { id: 'd', text: 'Son el mismo servicio con nombres diferentes' },
    ],
    correctOptionId: 'b',
    explanation:
      'AWS Config responde "¿Cómo está configurado este recurso?" y evalúa si cumple con las reglas definidas (por ejemplo, "¿Este bucket S3 es público?"). CloudTrail responde "¿Quién hizo qué y cuándo?" registrando la actividad API (por ejemplo, "¿Quién hizo público este bucket?"). Son complementarios.',
  },
  {
    id: 'mod9-q6',
    question: '¿Qué son las Service Control Policies (SCPs) en AWS Organizations?',
    options: [
      { id: 'a', text: 'Políticas que otorgan permisos adicionales a los usuarios de una cuenta' },
      { id: 'b', text: 'Políticas que establecen los permisos máximos que las cuentas de la organización pueden tener, restringiendo acciones incluso si IAM las permite' },
      { id: 'c', text: 'Políticas de facturación que limitan el gasto por cuenta' },
      { id: 'd', text: 'Políticas que definen qué servicios están disponibles en cada región' },
    ],
    correctOptionId: 'b',
    explanation:
      'Las SCPs (Service Control Policies) establecen un límite máximo de permisos para las cuentas de una organización. No otorgan permisos, sino que restringen lo que las políticas IAM pueden permitir. Por ejemplo, una SCP puede denegar el uso de ciertas regiones, y ningún usuario de esa cuenta podrá acceder a esas regiones aunque su política IAM lo permita.',
  },
  {
    id: 'mod9-q7',
    question: '¿Cuándo deberías usar AWS Secrets Manager en lugar de Parameter Store?',
    options: [
      { id: 'a', text: 'Siempre, porque Parameter Store está obsoleto' },
      { id: 'b', text: 'Cuando necesitas rotación automática de credenciales, replicación cross-region o gestión nativa de secretos de bases de datos' },
      { id: 'c', text: 'Solo cuando tienes más de 100 secretos' },
      { id: 'd', text: 'Cuando necesitas almacenar configuración de aplicaciones no sensible' },
    ],
    correctOptionId: 'b',
    explanation:
      'AWS Secrets Manager es ideal cuando necesitas rotación automática de credenciales (especialmente para RDS, Redshift, DocumentDB), replicación de secretos en múltiples regiones o gestión avanzada de ciclo de vida. Parameter Store es mejor para configuración general de aplicaciones y cuando el costo es una prioridad (tier estándar gratuito).',
  },
];
