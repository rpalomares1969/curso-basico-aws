import { QuizQuestion } from '@site/src/components/Quiz/types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'mod3-q1',
    question: '¿Qué es Amazon EC2?',
    options: [
      { id: 'a', text: 'Un servicio de almacenamiento de archivos en la nube' },
      { id: 'b', text: 'Un servicio que proporciona servidores virtuales (instancias) con capacidad de cómputo redimensionable en la nube' },
      { id: 'c', text: 'Un servicio de base de datos relacional administrada' },
      { id: 'd', text: 'Un servicio de red privada virtual' },
    ],
    correctOptionId: 'b',
    explanation:
      'Amazon EC2 (Elastic Compute Cloud) es un servicio que proporciona capacidad de cómputo redimensionable en la nube mediante servidores virtuales llamados instancias. Permite lanzar tantos servidores como necesites y escalar la capacidad según la demanda.',
  },
  {
    id: 'mod3-q2',
    question: '¿Qué tipo de instancia EC2 es más adecuado para una aplicación que necesita ráfagas ocasionales de alto rendimiento de CPU pero normalmente tiene bajo uso?',
    options: [
      { id: 'a', text: 'Familia c (optimizada para cómputo)' },
      { id: 'b', text: 'Familia r (optimizada para memoria)' },
      { id: 'c', text: 'Familia t (burstable)' },
      { id: 'd', text: 'Familia p (cómputo acelerado con GPU)' },
    ],
    correctOptionId: 'c',
    explanation:
      'Las instancias de la familia t (burstable) son ideales para cargas de trabajo con uso variable de CPU. Acumulan créditos de CPU cuando están inactivas y los consumen durante ráfagas de alto rendimiento. Son perfectas para servidores web pequeños, entornos de desarrollo y microservicios.',
  },
  {
    id: 'mod3-q3',
    question: '¿Cuál es la función principal de un grupo de seguridad en EC2?',
    options: [
      { id: 'a', text: 'Cifrar los datos almacenados en los volúmenes EBS' },
      { id: 'b', text: 'Actuar como firewall virtual que controla el tráfico de red entrante y saliente de las instancias' },
      { id: 'c', text: 'Gestionar los permisos de los usuarios IAM' },
      { id: 'd', text: 'Realizar copias de seguridad automáticas de las instancias' },
    ],
    correctOptionId: 'b',
    explanation:
      'Los grupos de seguridad actúan como firewalls virtuales a nivel de instancia. Controlan qué tráfico de red puede entrar (inbound) y salir (outbound) de las instancias EC2. Son stateful, lo que significa que si permites tráfico entrante, la respuesta saliente se permite automáticamente.',
  },
  {
    id: 'mod3-q4',
    question: '¿Qué es una AMI (Amazon Machine Image)?',
    options: [
      { id: 'a', text: 'Un tipo de instancia EC2 con GPU' },
      { id: 'b', text: 'Una plantilla que contiene el sistema operativo y software necesario para lanzar una instancia EC2' },
      { id: 'c', text: 'Un servicio de monitoreo de instancias' },
      { id: 'd', text: 'Un protocolo de red para comunicación entre instancias' },
    ],
    correctOptionId: 'b',
    explanation:
      'Una AMI (Amazon Machine Image) es una plantilla preconfigurada que contiene el sistema operativo, aplicaciones y configuraciones necesarias para lanzar una instancia EC2. Puedes usar AMIs proporcionadas por AWS, del Marketplace, o crear las tuyas propias a partir de instancias existentes.',
  },
  {
    id: 'mod3-q5',
    question: '¿Cuál es la diferencia entre detener (stop) y terminar (terminate) una instancia EC2?',
    options: [
      { id: 'a', text: 'No hay diferencia, ambas acciones eliminan la instancia' },
      { id: 'b', text: 'Stop pausa la instancia conservando el volumen EBS y se puede reiniciar; Terminate elimina la instancia permanentemente y borra el volumen raíz por defecto' },
      { id: 'c', text: 'Stop elimina la instancia y Terminate la pausa' },
      { id: 'd', text: 'Stop solo funciona en Windows y Terminate solo en Linux' },
    ],
    correctOptionId: 'b',
    explanation:
      'Detener (stop) una instancia la pausa conservando su volumen EBS, permitiendo reiniciarla después. No se cobra por cómputo mientras está detenida, pero sí por el almacenamiento EBS. Terminar (terminate) elimina la instancia permanentemente y borra el volumen raíz por defecto. Una instancia terminada no se puede recuperar.',
  },
  {
    id: 'mod3-q6',
    question: '¿Para qué se utiliza User Data en EC2?',
    options: [
      { id: 'a', text: 'Para almacenar datos de los usuarios de la aplicación' },
      { id: 'b', text: 'Para ejecutar scripts automáticamente al lanzar una instancia por primera vez, automatizando su configuración inicial' },
      { id: 'c', text: 'Para crear copias de seguridad de los datos del usuario' },
      { id: 'd', text: 'Para configurar las credenciales de IAM en la instancia' },
    ],
    correctOptionId: 'b',
    explanation:
      'User Data permite ejecutar scripts (bash en Linux, PowerShell en Windows) automáticamente cuando una instancia se lanza por primera vez. Se usa para automatizar tareas de configuración inicial como instalar software, descargar código o configurar servicios, sin necesidad de intervención manual.',
  },
];
