import React from 'react';
import styles from './videoPlayer.module.css';

export interface VideoPlayerProps {
  url?: string;
  title: string;
  aspectRatio?: '16:9' | '4:3';
}

function getAspectRatioPadding(aspectRatio: '16:9' | '4:3'): string {
  switch (aspectRatio) {
    case '4:3':
      return '75%';
    case '16:9':
    default:
      return '56.25%';
  }
}

export default function VideoPlayer({
  url,
  title,
  aspectRatio = '16:9',
}: VideoPlayerProps): React.ReactElement {
  if (!url || url.trim() === '') {
    return (
      <div className={styles.container}>
        <div className={styles.placeholder}>
          <p className={styles.placeholderText}>
            Contenido de video próximamente
          </p>
        </div>
      </div>
    );
  }

  const paddingBottom = getAspectRatioPadding(aspectRatio);

  return (
    <div className={styles.container}>
      <div className={styles.wrapper} style={{ paddingBottom }}>
        <iframe
          className={styles.iframe}
          src={url}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}
