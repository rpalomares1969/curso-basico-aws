import { QuizQuestion } from '@site/src/components/Quiz/types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'mod5-q1',
    question: '¿Qué es una Amazon VPC?',
    options: [
      { id: 'a', text: 'Un servicio de almacenamiento de archivos en la nube' },
      { id: 'b', text: 'Una red virtual lógicamente aislada dentro de la nube de AWS donde puedes lanzar recursos' },
      { id: 'c', text: 'Un tipo de instancia EC2 optimizada para redes' },
      { id: 'd', text: 'Un servicio de DNS gestionado por AWS' },
    ],
    correctOptionId: 'b',
    explanation:
      'Amazon VPC (Virtual Private Cloud) es una red virtual lógicamente aislada dentro de la nube de AWS. Te permite definir tu propio espacio de direcciones IP, crear subnets, configurar tablas de rutas y controlar el tráfico de red entrante y saliente.',
  },
  {
    id: 'mod5-q2',
    question: '¿Cuál es la principal diferencia entre una subnet pública y una subnet privada?',
    options: [
      { id: 'a', text: 'La subnet pública tiene más direcciones IP disponibles' },
      { id: 'b', text: 'La subnet pública tiene una ruta al Internet Gateway en su tabla de rutas' },
      { id: 'c', text: 'La subnet privada no puede comunicarse con otras subnets' },
      { id: 'd', text: 'La subnet pública usa un rango CIDR diferente' },
    ],
    correctOptionId: 'b',
    explanation:
      'La diferencia fundamental entre una subnet pública y una privada es que la subnet pública tiene una ruta en su tabla de rutas que dirige el tráfico hacia el Internet Gateway (0.0.0.0/0 → igw-xxxxx), permitiendo que las instancias con IP pública se comuniquen directamente con Internet.',
  },
  {
    id: 'mod5-q3',
    question: '¿Cuál es la función principal de un NAT Gateway?',
    options: [
      { id: 'a', text: 'Permitir que instancias en subnets públicas accedan a Internet' },
      { id: 'b', text: 'Conectar dos VPCs entre sí' },
      { id: 'c', text: 'Permitir que instancias en subnets privadas accedan a Internet sin ser accesibles desde fuera' },
      { id: 'd', text: 'Cifrar el tráfico de red entre subnets' },
    ],
    correctOptionId: 'c',
    explanation:
      'El NAT Gateway permite que las instancias en subnets privadas (sin IP pública) accedan a Internet para tareas como descargar actualizaciones o acceder a APIs externas, sin que esas instancias sean accesibles directamente desde Internet. Se ubica en una subnet pública y traduce las direcciones IP privadas.',
  },
  {
    id: 'mod5-q4',
    question: '¿Cuál es una diferencia clave entre Network ACLs y Security Groups?',
    options: [
      { id: 'a', text: 'Los Security Groups son stateless y las Network ACLs son stateful' },
      { id: 'b', text: 'Las Network ACLs son stateless (evalúan entrada y salida por separado) y los Security Groups son stateful (la respuesta se permite automáticamente)' },
      { id: 'c', text: 'Las Network ACLs solo permiten tráfico y los Security Groups solo deniegan' },
      { id: 'd', text: 'Los Security Groups se aplican a nivel de VPC y las Network ACLs a nivel de instancia' },
    ],
    correctOptionId: 'b',
    explanation:
      'Las Network ACLs son stateless: si permites tráfico entrante, debes crear una regla separada para el tráfico de respuesta saliente. Los Security Groups son stateful: si permites tráfico entrante en un puerto, la respuesta se permite automáticamente sin necesidad de una regla de salida explícita.',
  },
  {
    id: 'mod5-q5',
    question: '¿Qué significa el CIDR 10.0.0.0/16 en una VPC?',
    options: [
      { id: 'a', text: 'La VPC tiene exactamente 16 direcciones IP disponibles' },
      { id: 'b', text: 'La VPC tiene un rango de 65,536 direcciones IP (10.0.0.0 a 10.0.255.255)' },
      { id: 'c', text: 'La VPC está limitada a 16 subnets' },
      { id: 'd', text: 'La VPC solo puede tener 16 instancias EC2' },
    ],
    correctOptionId: 'b',
    explanation:
      'El CIDR 10.0.0.0/16 define un rango de red donde los primeros 16 bits son fijos (10.0) y los últimos 16 bits son variables, lo que da 2^16 = 65,536 direcciones IP posibles (desde 10.0.0.0 hasta 10.0.255.255). Este es un tamaño común para una VPC.',
  },
  {
    id: 'mod5-q6',
    question: '¿Qué característica tiene el VPC Peering?',
    options: [
      { id: 'a', text: 'Es transitivo: si VPC-A conecta con VPC-B y VPC-B con VPC-C, VPC-A puede comunicarse con VPC-C' },
      { id: 'b', text: 'Requiere que ambas VPCs estén en la misma región' },
      { id: 'c', text: 'No es transitivo y requiere que los rangos CIDR de las VPCs no se solapen' },
      { id: 'd', text: 'Solo funciona entre VPCs de la misma cuenta de AWS' },
    ],
    correctOptionId: 'c',
    explanation:
      'VPC Peering no es transitivo: cada par de VPCs necesita su propia conexión de peering. Además, los rangos CIDR de las VPCs conectadas no pueden solaparse. Sin embargo, sí permite conexiones entre diferentes cuentas de AWS y entre diferentes regiones.',
  },
  {
    id: 'mod5-q7',
    question: '¿Cuántas direcciones IP reserva AWS en cada subnet y para qué se usan?',
    options: [
      { id: 'a', text: '2 IPs: una para el router y otra para DNS' },
      { id: 'b', text: '5 IPs: dirección de red, router VPC, DNS, reserva futura y broadcast' },
      { id: 'c', text: '3 IPs: dirección de red, gateway y broadcast' },
      { id: 'd', text: '10 IPs: para servicios internos de AWS' },
    ],
    correctOptionId: 'b',
    explanation:
      'AWS reserva 5 direcciones IP en cada subnet: la primera (dirección de red), la segunda (router de la VPC), la tercera (servidor DNS), la cuarta (reservada para uso futuro) y la última (dirección de broadcast). Por ejemplo, en una subnet /24 con 256 IPs, solo puedes usar 251.',
  },
];
