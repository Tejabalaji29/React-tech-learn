import Button from '../components/Button'

function NotFound() {
  return (
    <section className="page" aria-labelledby="not-found-title">
      <div className="page__content page__content--narrow">
        <p className="page__eyebrow">404</p>
        <h1 id="not-found-title">Page not found</h1>
        <p className="page__lead">
          The page you are looking for does not exist.
        </p>
        <Button className="page__link" to="/" variant="secondary">
          Return home
        </Button>
      </div>
    </section>
  )
}

export default NotFound
