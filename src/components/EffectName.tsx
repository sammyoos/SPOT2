import type { EffectRecord } from '../data/recipe-data'

/** Marks an effect by icon and style as well as color. */
export function EffectName({ effect: [name, polarity] }: { effect: EffectRecord }) {
  const isHarmful = polarity === 1

  return (
    <span className={isHarmful ? 'effect harmful' : 'effect beneficial'}>
      <svg
        viewBox="0 0 14 14"
        role="img"
        aria-label={isHarmful ? 'Harmful:' : 'Beneficial:'}
      >
        {isHarmful ? (
          <path
            d="M7 1c3 4 4.5 6 4.5 8a4.5 4.5 0 0 1-9 0C2.5 7 4 5 7 1Z"
            fill="currentColor"
          />
        ) : (
          <path
            d="M2 12C1 5 5 1 13 1c0 8-4 12-9 10M2 13 9 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        )}
      </svg>
      {name}
    </span>
  )
}
