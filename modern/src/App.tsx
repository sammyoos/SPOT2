import { useEffect, useState } from 'react'
import { Explorer } from './components/Explorer'
import { loadRecipeDataset } from './data/recipe-data-loader'
import type { RecipeDataset } from './data/recipe-data'

function App() {
  const [dataset, setDataset] = useState<RecipeDataset | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loadAttempt, setLoadAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    loadRecipeDataset(controller.signal)
      .then(setDataset)
      .catch((cause: unknown) => {
        if (controller.signal.aborted) return
        setError(
          cause instanceof Error ? cause.message : 'An unexpected error occurred.',
        )
      })

    return () => controller.abort()
  }, [loadAttempt])

  if (dataset) return <Explorer dataset={dataset} />

  return (
    <div className="desk">
      <main className="book book-closed">
        <div className="page notice">
          <h1>Skyrim Potion Optimizer</h1>
          {error ? (
            <div role="alert">
              <h2>Recipe data could not be loaded</h2>
              <p>{error}</p>
              <button
                className="outline-button"
                type="button"
                onClick={() => {
                  setError(null)
                  setLoadAttempt((attempt) => attempt + 1)
                }}
              >
                Try again
              </button>
            </div>
          ) : (
            <div role="status">
              <h2>Preparing the alchemy table</h2>
              <p>Loading the ingredient and recipe index…</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
