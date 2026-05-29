import { QuizQuestion } from '@site/src/components/Quiz/types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'mod2-q1',
    question: '¿Cuál es la diferencia principal entre el usuario root y un usuario IAM?',
    options: [
      { id: 'a', text: 'No hay diferencia, ambos tienen los mismos permisos' },
      { id: 'b', text: 'El usuario root tiene acceso completo e irrestricto a todos los recursos, mientras que un usuario IAM solo tiene los permisos que se le asignan explícitamente' },
      { id: 'c', text: 'El usuario IAM tiene más permisos que el usuario root' },
      { id: 'd', text: 'El usuario root solo puede acceder a la consola, no a la CLI' },
    ],
    correctOptionId: 'b',
    explanation:
      'El usuario root es la cuenta principal creada al registrarse en AWS y tiene acceso completo e irrestricto a todos los servicios y recursos. Los usuarios IAM son identidades creadas dentro de la cuenta con permisos específicos asignados mediante políticas. Se recomienda no usar el usuario root para tareas diarias.',
  },
  {
    id: 'mod2-q2',
    question: '¿Cuál es el propósito principal de los grupos en IAM?',
    options: [
      { id: 'a', text: 'Crear instancias EC2 agrupadas' },
      { id: 'b', text: 'Organizar usuarios y aplicar políticas de permisos de forma colectiva' },
      { id: 'c', text: 'Agrupar recursos de AWS por región' },
      { id: 'd', text: 'Crear copias de seguridad automáticas' },
    ],
    correctOptionId: 'b',
    explanation:
      'Los grupos de IAM permiten organizar usuarios y asignar permisos de forma colectiva. En lugar de asignar políticas individualmente a cada usuario, puedes añadir usuarios a un grupo que ya tiene las políticas necesarias. Esto simplifica la gestión de permisos a escala.',
  },
  {
    id: 'mod2-q3',
    question: '¿Cuál es la diferencia clave entre un rol de IAM y un usuario de IAM?',
    options: [
      { id: 'a', text: 'Los roles tienen credenciales permanentes, los usuarios no' },
      { id: 'b', text: 'Los roles son asumidos temporalmente por entidades autorizadas y no tienen credenciales permanentes, mientras que los usuarios tienen credenciales a largo plazo' },
      { id: 'c', text: 'Los usuarios pueden asumir roles, pero los roles no pueden tener políticas' },
      { id: 'd', text: 'No hay diferencia, son sinónimos' },
    ],
    correctOptionId: 'b',
    explanation:
      'Un rol de IAM es una identidad con permisos específicos que puede ser asumida temporalmente por usuarios, aplicaciones o servicios de AWS. A diferencia de los usuarios, los roles no tienen credenciales permanentes (contraseña o access keys); en su lugar, proporcionan credenciales de seguridad temporales cuando son asumidos.',
  },
  {
    id: 'mod2-q4',
    question: '¿Cuáles son los tres elementos principales de una política de IAM en formato JSON?',
    options: [
      { id: 'a', text: 'Name, Type, Value' },
      { id: 'b', text: 'Effect, Action, Resource' },
      { id: 'c', text: 'User, Group, Role' },
      { id: 'd', text: 'Read, Write, Execute' },
    ],
    correctOptionId: 'b',
    explanation:
      'Una política de IAM en formato JSON contiene declaraciones (statements) con tres elementos principales: Effect (Allow o Deny), Action (las acciones de AWS permitidas o denegadas, como s3:GetObject) y Resource (los recursos de AWS a los que se aplica la política, identificados por su ARN).',
  },
  {
    id: 'mod2-q5',
    question: '¿Qué establece el principio de mínimo privilegio (least privilege) en IAM?',
    options: [
      { id: 'a', text: 'Que todos los usuarios deben tener acceso de administrador para mayor productividad' },
      { id: 'b', text: 'Que se deben otorgar únicamente los permisos estrictamente necesarios para realizar una tarea específica' },
      { id: 'c', text: 'Que los permisos deben asignarse solo al usuario root' },
      { id: 'd', text: 'Que cada usuario debe tener al menos un permiso de escritura' },
    ],
    correctOptionId: 'b',
    explanation:
      'El principio de mínimo privilegio establece que se deben conceder únicamente los permisos necesarios para realizar una tarea específica, nada más. Esto reduce la superficie de ataque y limita el impacto potencial si las credenciales de un usuario se ven comprometidas.',
  },
  {
    id: 'mod2-q6',
    question: '¿Qué es la autenticación multifactor (MFA) y por qué es importante en IAM?',
    options: [
      { id: 'a', text: 'Es un método para cifrar datos en S3' },
      { id: 'b', text: 'Es una capa adicional de seguridad que requiere un segundo factor de verificación además de la contraseña, protegiendo contra accesos no autorizados' },
      { id: 'c', text: 'Es un tipo de política de IAM que permite múltiples acciones' },
      { id: 'd', text: 'Es un servicio para crear múltiples cuentas de AWS' },
    ],
    correctOptionId: 'b',
    explanation:
      'MFA (Multi-Factor Authentication) añade una capa extra de protección al requerir no solo la contraseña (algo que sabes) sino también un código generado por un dispositivo físico o aplicación (algo que tienes). AWS recomienda habilitar MFA especialmente para el usuario root y usuarios con privilegios elevados.',
  },
];
