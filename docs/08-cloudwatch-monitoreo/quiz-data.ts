import { QuizQuestion } from '@site/src/components/Quiz/types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'mod8-q1',
    question: '¿Cuál es la diferencia principal entre el monitoreo básico y el monitoreo detallado en CloudWatch?',
    options: [
      { id: 'a', text: 'El monitoreo básico solo funciona con EC2 y el detallado con todos los servicios' },
      { id: 'b', text: 'El monitoreo básico recopila métricas cada 5 minutos y el detallado cada 1 minuto' },
      { id: 'c', text: 'El monitoreo básico no tiene alarmas y el detallado sí' },
      { id: 'd', text: 'El monitoreo básico solo muestra CPU y el detallado muestra todas las métricas' },
    ],
    correctOptionId: 'b',
    explanation:
      'La diferencia principal es la frecuencia de recopilación de datos. El monitoreo básico (gratuito, habilitado por defecto) recopila métricas cada 5 minutos, mientras que el monitoreo detallado (con costo adicional) las recopila cada 1 minuto, permitiendo una detección más rápida de problemas.',
  },
  {
    id: 'mod8-q2',
    question: '¿Qué es un "namespace" en el contexto de métricas de CloudWatch?',
    options: [
      { id: 'a', text: 'Un tipo de alarma que agrupa múltiples métricas' },
      { id: 'b', text: 'Un contenedor que agrupa métricas relacionadas de un servicio o aplicación' },
      { id: 'c', text: 'El nombre de una instancia EC2 que envía métricas' },
      { id: 'd', text: 'Una región de AWS donde se almacenan las métricas' },
    ],
    correctOptionId: 'b',
    explanation:
      'Un namespace es un contenedor que agrupa métricas relacionadas. Los servicios de AWS usan namespaces como "AWS/EC2", "AWS/RDS" o "AWS/Lambda". También puedes crear namespaces personalizados (por ejemplo, "MiAplicacion") para tus métricas custom.',
  },
  {
    id: 'mod8-q3',
    question: '¿Cuáles son los tres estados posibles de una alarma de CloudWatch?',
    options: [
      { id: 'a', text: 'Active, Inactive, Deleted' },
      { id: 'b', text: 'OK, ALARM, INSUFFICIENT_DATA' },
      { id: 'c', text: 'Green, Yellow, Red' },
      { id: 'd', text: 'Normal, Warning, Critical' },
    ],
    correctOptionId: 'b',
    explanation:
      'Las alarmas de CloudWatch tienen tres estados: OK (la métrica está dentro del rango normal), ALARM (la métrica ha cruzado el umbral definido) e INSUFFICIENT_DATA (no hay suficientes datos para evaluar la condición). Cada cambio de estado puede disparar acciones diferentes.',
  },
  {
    id: 'mod8-q4',
    question: '¿Qué es CloudWatch Logs Insights?',
    options: [
      { id: 'a', text: 'Un servicio para almacenar logs de forma permanente' },
      { id: 'b', text: 'Un motor de consultas interactivo para buscar y analizar datos de logs usando un lenguaje de consulta dedicado' },
      { id: 'c', text: 'Una herramienta para eliminar logs antiguos automáticamente' },
      { id: 'd', text: 'Un dashboard predefinido que muestra todos los logs' },
    ],
    correctOptionId: 'b',
    explanation:
      'CloudWatch Logs Insights es un motor de consultas interactivo que permite buscar, filtrar y analizar datos de logs usando un lenguaje de consulta propio. Soporta comandos como fields, filter, stats, sort y parse para extraer información valiosa de grandes volúmenes de logs.',
  },
  {
    id: 'mod8-q5',
    question: '¿Qué es una alarma compuesta (Composite Alarm) en CloudWatch?',
    options: [
      { id: 'a', text: 'Una alarma que monitorea múltiples métricas del mismo recurso simultáneamente' },
      { id: 'b', text: 'Una alarma que combina el estado de múltiples alarmas usando operadores lógicos (AND, OR, NOT)' },
      { id: 'c', text: 'Una alarma que se activa en múltiples regiones al mismo tiempo' },
      { id: 'd', text: 'Una alarma que envía notificaciones a múltiples destinos' },
    ],
    correctOptionId: 'b',
    explanation:
      'Una alarma compuesta combina el estado de múltiples alarmas individuales usando operadores lógicos (AND, OR, NOT). Por ejemplo, puedes crear una alarma compuesta que solo se active cuando AMBAS condiciones se cumplan: CPU alta AND memoria alta. Esto reduce el ruido de alertas y permite diagnósticos más precisos.',
  },
  {
    id: 'mod8-q6',
    question: '¿Cuál es la relación entre CloudWatch Events y Amazon EventBridge?',
    options: [
      { id: 'a', text: 'Son servicios completamente diferentes sin relación' },
      { id: 'b', text: 'EventBridge es la evolución de CloudWatch Events, con más funcionalidades y el mismo API subyacente' },
      { id: 'c', text: 'CloudWatch Events reemplazó a EventBridge' },
      { id: 'd', text: 'EventBridge es solo para eventos de terceros y CloudWatch Events para eventos de AWS' },
    ],
    correctOptionId: 'b',
    explanation:
      'Amazon EventBridge es la evolución de CloudWatch Events. Usa el mismo API subyacente y es compatible con las reglas existentes, pero agrega funcionalidades como buses de eventos personalizados, integración con aplicaciones SaaS de terceros, registro de esquemas y más opciones de filtrado.',
  },
  {
    id: 'mod8-q7',
    question: '¿Qué servicio de AWS se usa típicamente junto con CloudWatch Alarms para enviar notificaciones por email o SMS?',
    options: [
      { id: 'a', text: 'Amazon SES (Simple Email Service)' },
      { id: 'b', text: 'Amazon SNS (Simple Notification Service)' },
      { id: 'c', text: 'Amazon SQS (Simple Queue Service)' },
      { id: 'd', text: 'AWS Lambda' },
    ],
    correctOptionId: 'b',
    explanation:
      'Amazon SNS (Simple Notification Service) es el servicio que se integra nativamente con CloudWatch Alarms para enviar notificaciones. Cuando una alarma cambia de estado, puede publicar un mensaje en un topic SNS, que a su vez distribuye la notificación a suscriptores por email, SMS, HTTP endpoints u otros destinos.',
  },
];
