import { featuredVideo } from './content'

export function FeaturedVideo({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="aspect-video w-full overflow-hidden">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${featuredVideo.id}`}
          title={`The Ruminators — ${featuredVideo.title}`}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  )
}
