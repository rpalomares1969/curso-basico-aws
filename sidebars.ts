import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  courseSidebar: [
    {
      type: 'category',
      label: 'Módulo 1: Introducción a Cloud y AWS',
      link: {type: 'doc', id: 'introduccion-cloud-aws/index'},
      items: ['introduccion-cloud-aws/ejercicios'],
    },
    {
      type: 'category',
      label: 'Módulo 2: IAM',
      link: {type: 'doc', id: 'iam/index'},
      items: ['iam/ejercicios'],
    },
    {
      type: 'category',
      label: 'Módulo 3: EC2',
      link: {type: 'doc', id: 'ec2/index'},
      items: ['ec2/ejercicios'],
    },
    {
      type: 'category',
      label: 'Módulo 4: S3',
      link: {type: 'doc', id: 's3/index'},
      items: ['s3/ejercicios'],
    },
    {
      type: 'category',
      label: 'Módulo 5: VPC',
      link: {type: 'doc', id: 'vpc/index'},
      items: ['vpc/ejercicios'],
    },
    {
      type: 'category',
      label: 'Módulo 6: RDS y DynamoDB',
      link: {type: 'doc', id: 'rds-dynamodb/index'},
      items: ['rds-dynamodb/ejercicios'],
    },
    {
      type: 'category',
      label: 'Módulo 7: Lambda y Serverless',
      link: {type: 'doc', id: 'lambda-serverless/index'},
      items: ['lambda-serverless/ejercicios'],
    },
    {
      type: 'category',
      label: 'Módulo 8: CloudWatch y Monitoreo',
      link: {type: 'doc', id: 'cloudwatch-monitoreo/index'},
      items: ['cloudwatch-monitoreo/ejercicios'],
    },
    {
      type: 'category',
      label: 'Módulo 9: Seguridad y Buenas Prácticas',
      link: {type: 'doc', id: 'seguridad-buenas-practicas/index'},
      items: ['seguridad-buenas-practicas/ejercicios'],
    },
    {
      type: 'category',
      label: 'Módulo 10: Costos y Facturación',
      link: {type: 'doc', id: 'costos-facturacion/index'},
      items: ['costos-facturacion/ejercicios'],
    },
    {
      type: 'doc',
      id: 'proyecto-final/index',
      label: 'Proyecto Final',
    },
  ],
};

export default sidebars;
