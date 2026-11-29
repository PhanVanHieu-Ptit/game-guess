/** Sân gạch nhà ngoại, đặt sau các vật thể tương tác. */
export function CourtyardArt() {
  return (
    <g aria-hidden="true" strokeWidth={1.5} stroke="#6a7150">
      <path d="M0 0h360v336H0z" fill="#e9e8cf" stroke="none" />
      <path d="M16 56h328v163H16z" fill="#ead4a7" />
      <path d="M22 62h316v13H22z" fill="#d5b78b" stroke="none" />
      <path d="M112 94h136v117H112z" fill="#476c54" />
      <path
        d="M180 95v115m-56-103h44v90h-44zm68 0h44v90h-44z"
        fill="none"
        stroke="#87a180"
      />
      <path
        d="M170 157h4m12 0h4"
        stroke="#ebc578"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <path d="M35 97h52v60H35zm238 0h52v60h-52z" fill="#75916a" />
      <path
        d="M47 98v58m13-58v58m13-58v58m212-58v58m13-58v58m13-58v58"
        stroke="#46644a"
        strokeWidth={3}
      />
      <path d="M0 40 24 0h312l24 40v13H0z" fill="#ad6044" stroke="#7e523a" />
      <path
        d="M7 17h346M0 37h360M33 0 19 39M69 0 61 39M105 0l-4 39M141 0v39m37-39v39m37-39v39m37-39 5 39m32-39 9 39m28-39 15 39"
        stroke="#d78c5f"
      />
      <path d="M0 50h360" stroke="#77513b" strokeWidth={6} />
      <path d="M23 61v153m314-153v153" stroke="#986c48" strokeWidth={8} />
      <path d="M8 209h344v13H8z" fill="#d0ae7c" />
      <path d="M0 222h360v114H0z" fill="#cda580" stroke="none" />
      <path
        d="M0 248h360M0 283h360M0 327h360M42 222 3 336m92-114L70 336m76-114-10 114m63-114 5 114m47-114 21 114m33-114 36 114"
        fill="none"
        stroke="#e4c7a0"
        strokeWidth={2}
      />
      <path
        d="M0 71q30 10 21 48Q0 105 0 89m360-18q-30 10-21 48 21-14 21-30"
        fill="#618151"
        stroke="none"
      />
      <g fill="#cb623f" stroke="#904d35">
        <path d="m32 181 5 25h23l5-25z" />
        <path d="m298 181 5 25h23l5-25z" />
      </g>
      <g stroke="#517348" strokeWidth={3} strokeLinecap="round">
        <path d="M48 182v-24m0 17-12-10m12 2 12-11m254 26v-24m0 17-12-10m12 2 12-11" />
      </g>
      {[36, 48, 61, 302, 314, 326].map((x, i) => (
        <g key={x} fill="#edc363" stroke="none">
          <circle cx={x} cy={i % 2 ? 154 : 164} r={5} />
          <circle cx={x} cy={i % 2 ? 154 : 164} r={1.5} fill="#b7743e" />
        </g>
      ))}
      <path d="M20 54q160 27 320 0" fill="none" stroke="#6f664a" />
      {[55, 180, 305].map((x) => (
        <g key={x}>
          <path d={`M${x} 61v8`} />
          <ellipse
            cx={x}
            cy={80}
            rx={12}
            ry={15}
            fill="#ce6440"
            stroke="#a25135"
          />
          <path
            d={`M${x} 67v26m-6-23q-7 10 0 21m12-21q7 10 0 21`}
            stroke="#e8ab61"
            strokeWidth={1}
          />
          <path d={`M${x - 5} 96h10m-5 0v9`} stroke="#bc663f" />
        </g>
      ))}
      <g fill="#b77e59" stroke="none" opacity={0.45}>
        <ellipse cx={48} cy={197} rx={29} ry={7} />
        <ellipse cx={123} cy={204} rx={29} ry={7} />
        <ellipse cx={197} cy={207} rx={29} ry={7} />
        <ellipse cx={271} cy={210} rx={29} ry={7} />
      </g>
    </g>
  );
}
