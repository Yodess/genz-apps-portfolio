// Le blog utilise un thème clair (blanc cassé + orange sombre) pour le confort de lecture.
// Les tokens sont redéfinis dans app/globals.css sous .blog-light ; le reste du site reste dark.
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <div className="blog-light min-h-screen">{children}</div>
}
