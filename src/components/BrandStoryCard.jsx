import { BookOpen, ExternalLink } from 'lucide-react'

export default function BrandStoryCard({ story, make }) {
  if (!story) return null

  return (
    <article className="card brand-card">
      <header className="card__header">
        <div className="card__icon card__icon--cyan">
          <BookOpen size={20} aria-hidden="true" />
        </div>
        <div>
          <p className="card__eyebrow">Brand Story</p>
          <h2 className="card__title">{story.title}</h2>
          {story.description && (
            <p className="card__subtitle">{story.description}</p>
          )}
        </div>
      </header>

      <div className="brand-card__body">
        {story.modelPhoto ? (
          <img
            src={story.modelPhoto}
            alt={`${make} ${story.title} photo`}
            className="brand-card__model-photo"
          />
        ) : story.thumbnail ? (
          <img
            src={story.thumbnail}
            alt={`${make} brand image`}
            className="brand-card__image"
          />
        ) : null}
        {story.extract && (
          <p className="brand-card__extract">{story.extract}</p>
        )}
      </div>

      <a
        href={story.articleUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="brand-card__link"
        aria-label={`Read more about ${make} on Wikipedia`}
      >
        Read more on Wikipedia
        <ExternalLink size={13} aria-hidden="true" />
      </a>
    </article>
  )
}
