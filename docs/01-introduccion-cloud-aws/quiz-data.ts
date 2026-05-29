import { QuizQuestion } from '@site/src/components/Quiz/types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'mod1-q1',
    question: '¿Cuál es la definición más precisa de computación en la nube?',
    options: [
      { id: 'a', text: 'Un tipo de hardware especializado para centros de datos' },
      { id: 'b', text: 'La entrega de recursos de TI bajo demanda a través de Internet con pago por uso' },
      { id: 'c', text: 'Una red privada de computadoras dentro de una empresa' },
      { id: 'd', text: 'Un sistema operativo diseñado para servidores' },
    ],
    correctOptionId: 'b',
    explanation:
      'La computación en la nube es la entrega de recursos de tecnología de la información bajo demanda a través de Internet, con un modelo de pago por uso. Esto incluye servidores, almacenamiento, bases de datos y más.',
  },
  {
    id: 'mod1-q2',
    question: '¿Qué modelo de servicio en la nube te da mayor control sobre la infraestructura?',
    options: [
      { id: 'a', text: 'SaaS (Software como Servicio)' },
      { id: 'b', text: 'PaaS (Plataforma como Servicio)' },
      { id: 'c', text: 'IaaS (Infraestructura como Servicio)' },
      { id: 'd', text: 'FaaS (Función como Servicio)' },
    ],
    correctOptionId: 'c',
    explanation:
      'IaaS (Infraestructura como Servicio) proporciona los componentes básicos de TI en la nube: servidores virtuales, almacenamiento y redes. Tienes el mayor nivel de flexibilidad y control, gestionando el sistema operativo, middleware y aplicaciones.',
  },
  {
    id: 'mod1-q3',
    question: '¿Qué es una Zona de Disponibilidad (Availability Zone) en AWS?',
    options: [
      { id: 'a', text: 'Una región geográfica donde AWS tiene presencia' },
      { id: 'b', text: 'Uno o más centros de datos con energía y redes redundantes dentro de una Región' },
      { id: 'c', text: 'Un punto de presencia para distribución de contenido (CDN)' },
      { id: 'd', text: 'Un servicio de AWS para gestionar zonas DNS' },
    ],
    correctOptionId: 'b',
    explanation:
      'Una Zona de Disponibilidad (AZ) es uno o más centros de datos discretos con energía, redes y conectividad redundantes. Cada Región de AWS contiene un mínimo de 3 AZs, físicamente separadas entre sí pero conectadas con redes de alta velocidad.',
  },
  {
    id: 'mod1-q4',
    question: '¿Cuál de las siguientes NO es una característica esencial de la computación en la nube según el NIST?',
    options: [
      { id: 'a', text: 'Autoservicio bajo demanda' },
      { id: 'b', text: 'Elasticidad rápida' },
      { id: 'c', text: 'Licenciamiento perpetuo de software' },
      { id: 'd', text: 'Servicio medido (pago por consumo)' },
    ],
    correctOptionId: 'c',
    explanation:
      'Las cinco características esenciales de la nube según el NIST son: autoservicio bajo demanda, acceso amplio a la red, agrupación de recursos, elasticidad rápida y servicio medido. El licenciamiento perpetuo es un modelo tradicional, no una característica de la nube.',
  },
  {
    id: 'mod1-q5',
    question: 'En el Modelo de Responsabilidad Compartida de AWS, ¿de qué es responsable el cliente?',
    options: [
      { id: 'a', text: 'La infraestructura física de los centros de datos' },
      { id: 'b', text: 'El mantenimiento del hardware de los servidores' },
      { id: 'c', text: 'La configuración de identidades, accesos y datos del cliente' },
      { id: 'd', text: 'El software de virtualización subyacente' },
    ],
    correctOptionId: 'c',
    explanation:
      'En el Modelo de Responsabilidad Compartida, el cliente es responsable de la "seguridad EN la nube": datos, configuración del sistema operativo y red, gestión de identidades y accesos (IAM), y configuración de firewalls. AWS es responsable de la "seguridad DE la nube" (infraestructura física, virtualización, etc.).',
  },
  {
    id: 'mod1-q6',
    question: '¿Qué tipo de oferta del Free Tier de AWS proporciona 750 horas/mes de EC2 t2.micro durante el primer año?',
    options: [
      { id: 'a', text: 'Siempre gratis' },
      { id: 'b', text: '12 meses gratis' },
      { id: 'c', text: 'Pruebas de corta duración' },
      { id: 'd', text: 'Descuento por reserva' },
    ],
    correctOptionId: 'b',
    explanation:
      'AWS Free Tier ofrece tres tipos de ofertas: "Siempre gratis" (como Lambda con 1 millón de solicitudes/mes), "12 meses gratis" (como EC2 t2.micro con 750 horas/mes durante el primer año), y "Pruebas" (ofertas de corta duración para probar servicios específicos).',
  },
];
