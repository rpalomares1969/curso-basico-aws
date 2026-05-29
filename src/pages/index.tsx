import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './index.module.css';

const modules = [
  {
    number: 1,
    title: 'Introducción a Cloud y AWS',
    description: 'Conceptos fundamentales de computación en la nube y visión general de Amazon Web Services.',
  },
  {
    number: 2,
    title: 'IAM - Gestión de Identidades',
    description: 'Usuarios, grupos, roles y políticas para controlar el acceso a los recursos de AWS.',
  },
  {
    number: 3,
    title: 'EC2 - Cómputo en la Nube',
    description: 'Instancias, tipos de máquinas, grupos de seguridad y conexión remota.',
  },
  {
    number: 4,
    title: 'S3 - Almacenamiento de Objetos',
    description: 'Buckets, clases de almacenamiento, versionado y políticas de ciclo de vida.',
  },
  {
    number: 5,
    title: 'VPC - Redes Virtuales',
    description: 'Subredes, tablas de rutas, gateways y control de tráfico de red.',
  },
  {
    number: 6,
    title: 'RDS y DynamoDB',
    description: 'Bases de datos relacionales y NoSQL gestionadas en la nube.',
  },
  {
    number: 7,
    title: 'Lambda y Serverless',
    description: 'Funciones sin servidor, arquitectura orientada a eventos y API Gateway.',
  },
  {
    number: 8,
    title: 'CloudWatch y Monitoreo',
    description: 'Métricas, alarmas, logs y dashboards para observabilidad.',
  },
  {
    number: 9,
    title: 'Seguridad y Buenas Prácticas',
    description: 'Modelo de responsabilidad compartida, cifrado y cumplimiento.',
  },
  {
    number: 10,
    title: 'Costos y Facturación',
    description: 'Modelos de precios, Cost Explorer, presupuestos y optimización de costos.',
  },
];

function HeroSection(): React.JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.hero}>
      <h1 className={styles.heroTitle}>{siteConfig.title}</h1>
      <p className={styles.heroTagline}>{siteConfig.tagline}</p>
      <Link
        to="/curso/introduccion-cloud-aws"
        className={styles.ctaButton}>
        Comenzar el Curso
      </Link>
    </header>
  );
}

function ModulesOverview(): React.JSX.Element {
  return (
    <section className={styles.modulesSection}>
      <h2 className={styles.modulesSectionTitle}>Lo que aprenderás</h2>
      <p className={styles.modulesSectionSubtitle}>
        10 módulos prácticos que te llevarán de cero a manejar los servicios esenciales de AWS
      </p>
      <div className={styles.modulesGrid}>
        {modules.map((mod) => (
          <article key={mod.number} className={styles.moduleCard}>
            <span className={styles.moduleNumber}>Módulo {mod.number}</span>
            <h3 className={styles.moduleCardTitle}>{mod.title}</h3>
            <p className={styles.moduleCardDescription}>{mod.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Home(): React.JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description={siteConfig.tagline}>
      <main>
        <HeroSection />
        <ModulesOverview />
      </main>
    </Layout>
  );
}
