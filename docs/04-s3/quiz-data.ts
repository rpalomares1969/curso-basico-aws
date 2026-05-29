import { QuizQuestion } from '@site/src/components/Quiz/types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'mod4-q1',
    question: '¿Qué es Amazon S3?',
    options: [
      { id: 'a', text: 'Un servicio de bases de datos relacional en la nube' },
      { id: 'b', text: 'Un servicio de almacenamiento de objetos con escalabilidad prácticamente ilimitada' },
      { id: 'c', text: 'Un servicio de computación sin servidor' },
      { id: 'd', text: 'Un servicio de red privada virtual' },
    ],
    correctOptionId: 'b',
    explanation:
      'Amazon S3 (Simple Storage Service) es un servicio de almacenamiento de objetos que ofrece escalabilidad prácticamente ilimitada, alta durabilidad (11 nueves) y disponibilidad. Permite almacenar y recuperar cualquier cantidad de datos desde cualquier lugar en la web.',
  },
  {
    id: 'mod4-q2',
    question: '¿Cuál es el tamaño máximo de un objeto individual en S3?',
    options: [
      { id: 'a', text: '5 GB' },
      { id: 'b', text: '1 TB' },
      { id: 'c', text: '5 TB' },
      { id: 'd', text: 'No tiene límite' },
    ],
    correctOptionId: 'c',
    explanation:
      'El tamaño máximo de un objeto individual en S3 es de 5 TB (terabytes). Para objetos mayores a 100 MB se recomienda usar Multipart Upload, y para objetos mayores a 5 GB es obligatorio.',
  },
  {
    id: 'mod4-q3',
    question: '¿Qué clase de almacenamiento de S3 es la más adecuada para datos que se acceden con poca frecuencia pero necesitan acceso rápido cuando se requieren?',
    options: [
      { id: 'a', text: 'S3 Standard' },
      { id: 'b', text: 'S3 Glacier Deep Archive' },
      { id: 'c', text: 'S3 Standard-IA (Infrequent Access)' },
      { id: 'd', text: 'S3 One Zone-IA' },
    ],
    correctOptionId: 'c',
    explanation:
      'S3 Standard-IA (Infrequent Access) está diseñada para datos que se acceden con menos frecuencia pero que requieren acceso rápido cuando se necesitan. Tiene menor costo de almacenamiento que Standard pero incluye un cargo por recuperación. Es ideal para backups y datos de recuperación ante desastres.',
  },
  {
    id: 'mod4-q4',
    question: '¿Qué sucede cuando eliminas un objeto en un bucket con versionado habilitado?',
    options: [
      { id: 'a', text: 'El objeto se elimina permanentemente sin posibilidad de recuperación' },
      { id: 'b', text: 'S3 agrega un marcador de eliminación (delete marker) pero las versiones anteriores se conservan' },
      { id: 'c', text: 'El objeto se mueve automáticamente a Glacier' },
      { id: 'd', text: 'Se elimina solo la versión más reciente del objeto' },
    ],
    correctOptionId: 'b',
    explanation:
      'Cuando el versionado está habilitado y eliminas un objeto, S3 no lo elimina realmente. En su lugar, agrega un marcador de eliminación (delete marker). El objeto parece eliminado, pero todas las versiones anteriores siguen existiendo y puedes restaurarlo eliminando el marcador de eliminación.',
  },
  {
    id: 'mod4-q5',
    question: '¿Cuál es una regla válida para los nombres de buckets en S3?',
    options: [
      { id: 'a', text: 'Pueden contener letras mayúsculas y minúsculas' },
      { id: 'b', text: 'Deben ser únicos solo dentro de tu cuenta de AWS' },
      { id: 'c', text: 'Deben ser globalmente únicos en todo AWS y solo contener letras minúsculas, números, puntos y guiones' },
      { id: 'd', text: 'Pueden tener cualquier longitud sin restricciones' },
    ],
    correctOptionId: 'c',
    explanation:
      'Los nombres de bucket en S3 deben ser globalmente únicos (ningún otro usuario de AWS puede tener el mismo nombre). Solo pueden contener letras minúsculas, números, puntos (.) y guiones (-), deben tener entre 3 y 63 caracteres, y deben comenzar y terminar con una letra o número.',
  },
  {
    id: 'mod4-q6',
    question: '¿Qué tipo de cifrado se aplica automáticamente a todos los objetos nuevos en S3 desde enero de 2023?',
    options: [
      { id: 'a', text: 'SSE-KMS con claves gestionadas por el cliente' },
      { id: 'b', text: 'SSE-C con claves proporcionadas por el cliente' },
      { id: 'c', text: 'SSE-S3 con claves gestionadas por AWS (AES-256)' },
      { id: 'd', text: 'No se aplica cifrado por defecto' },
    ],
    correctOptionId: 'c',
    explanation:
      'Desde enero de 2023, todos los objetos nuevos en S3 se cifran automáticamente con SSE-S3 (Server-Side Encryption con claves gestionadas por S3) usando el algoritmo AES-256. No requiere configuración adicional y no tiene costo adicional.',
  },
];
