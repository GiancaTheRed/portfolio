// =====================================================================
// VIDEO: showreel and short films (YouTube players, loaded on click).
// =====================================================================
import { Section } from '../components/Section';
import { YouTubeEmbed } from '../components/YouTubeEmbed';
import { videos } from '../data/videos';
import styles from './Media.module.css';

export function Media() {
  return (
    <Section id="media" eyebrow="Video" title="Behind the lens" intro="Stories I directed, shot and edited.">
      <div className={styles.videos}>
        {videos.map((video) => (
          <figure key={video.youtubeId} className={styles.video}>
            <YouTubeEmbed
              youtubeId={video.youtubeId}
              title={video.title}
              poster={video.poster}
              sizes="(max-width: 760px) 100vw, 50vw"
            />
            <figcaption>
              <strong>{video.title}</strong>
              <span>{video.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
