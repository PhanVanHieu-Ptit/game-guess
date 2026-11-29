/** Minh họa gốc, vẽ bằng SVG để luôn sắc nét trên điện thoại. */
export function VillageArt() {
  return (
    <svg viewBox="0 0 620 440" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="village-sky" x2="0" y2="1">
          <stop stopColor="#d8e9dc" />
          <stop offset="1" stopColor="#f4ebcf" />
        </linearGradient>
        <pattern
          id="village-tiles"
          width="24"
          height="17"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 1h24M12 1v8M0 9h24M0 9v8M24 9v8"
            stroke="#844631"
            strokeOpacity=".3"
          />
        </pattern>
      </defs>
      <rect width="620" height="440" rx="30" fill="url(#village-sky)" />
      <circle cx="453" cy="91" r="46" fill="#edc166" />
      <path
        d="M0 206 91 101l67 74 71-111 136 153 96-79 159 84v218H0Z"
        fill="#a4bca3"
      />
      <path
        d="m0 242 111-88 126 92 112-88 119 90 152-55v247H0Z"
        fill="#739b81"
      />
      <path d="M0 301q155-76 301-8t319-5v152H0Z" fill="#c4cc9d" />
      <path d="M0 371q156-69 293-19t327-5v93H0Z" fill="#7faaa0" />
      <path
        d="M165 440q-5-57 98-93 82-28 93-68"
        stroke="#efdfba"
        strokeWidth="42"
      />
      <path
        d="M20 60q44-26 76-2m5 16h48m350-48h37m-27 15h70"
        stroke="#fff9e9"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <g stroke="#294b40" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M166 196h215v121H166z" fill="#edcc8e" />
        <path d="m381 196 54 27v94h-54z" fill="#c99b6c" />
        <path d="m143 197 51-84h151l65 84z" fill="#bc6243" />
        <path
          d="m143 197 51-84h151l65 84z"
          fill="url(#village-tiles)"
          stroke="none"
        />
        <path d="m345 113 65 84 42 28-55-86z" fill="#8d4d36" />
        <path
          d="M139 198h275M191 111h158"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path d="M246 233q0-28 27-28t27 28v84h-54z" fill="#3a6251" />
        <path d="M273 207v110m-13-53h3m19 0h3" stroke="#e9ba72" />
        <path d="M184 226h40v46h-40zm138 0h39v46h-39z" fill="#6a8e70" />
        <path
          d="M194 226v46m10-46v46m10-46v46m117-46v46m10-46v46m10-46v46"
          strokeWidth="2"
        />
        <path d="M156 319h239v10H156z" fill="#ae7650" />
        <path d="M144 328h263v10H144z" fill="#d4ad79" />
        {[191, 344].map((x) => (
          <g key={x}>
            <path d={`M${x} 199v17`} stroke="#cf603d" />
            <ellipse cx={x} cy="225" rx="12" ry="16" fill="#d65b38" />
            <path
              d={`M${x} 210v30m-8-26q-7 11 0 23m16-23q7 11 0 23`}
              stroke="#ebac57"
              strokeWidth="1.5"
            />
            <path d={`M${x - 5} 242h10m-5 0v10`} stroke="#d65b38" />
          </g>
        ))}
        <path
          d="M79 306q14-102-1-158m0 45-32-36m35 70 37-45m-38 77-30-25"
          stroke="#546b45"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <g fill="#426d4c" stroke="none">
          <ellipse cx="65" cy="144" rx="38" ry="41" />
          <ellipse cx="37" cy="174" rx="33" ry="29" />
          <ellipse cx="104" cy="171" rx="39" ry="32" />
          <ellipse cx="59" cy="211" rx="42" ry="31" />
          <ellipse cx="105" cy="212" rx="33" ry="27" />
        </g>
        <g fill="#eec365" stroke="none">
          <circle cx="46" cy="146" r="5" />
          <circle cx="95" cy="160" r="6" />
          <circle cx="37" cy="196" r="5" />
          <circle cx="109" cy="213" r="5" />
        </g>
        <path d="m56 291 9 39h35l9-39z" fill="#b9744d" />
        <path d="M53 290h59v9H53z" fill="#d59a66" />
        <path
          d="M478 305v-91m0 31q-45-47-48-9 8 25 48 27m0-33q26-60 45-29 8 25-45 49m0 32q44-44 60-14 2 26-60 24"
          fill="#537d51"
        />
        <path d="m460 300 8 32h26l9-32z" fill="#cb8d61" />
      </g>
      <g
        transform="translate(353 310) rotate(12)"
        stroke="#294b40"
        strokeWidth="2.5"
        strokeLinejoin="round"
      >
        <path d="m-8 16-6 43 10 5L4 32m9-15 8 41 11-1-9-48" fill="#f0b98b" />
        <path
          d="M-14 57q13-3 15 10h-25q0-9 10-10m35-2q13-3 18 10H17z"
          fill="#294b40"
        />
        <path d="m-21-15 37-6 14 36-42 9z" fill="#d86a42" />
        <path
          d="m-17-11-16 21-11-5m64-18 18 9 10-16"
          stroke="#f0b98b"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <circle cy="-38" r="24" fill="#f2c496" />
        <path
          d="M-24-39q-4-32 25-27 29 1 24 30L9-48-4-43l-4-10z"
          fill="#294b40"
        />
        <path d="M-9-37v3m17-4v3m-14 9q8 7 15-3" strokeLinecap="round" />
        <ellipse cx="-15" cy="-28" rx="5" ry="3" fill="#de9276" stroke="none" />
        <path d="m34-30 31-4 5 39-31 4z" fill="#f1d48c" />
        <path
          d="m42-21 16-2m-15 9 14-2m-14 9 9-1"
          stroke="#987044"
          strokeWidth="2"
        />
      </g>
      <g
        transform="translate(530 345) rotate(-13)"
        stroke="#294b40"
        strokeWidth="2.5"
      >
        <path d="m-26-35 44-5 4 64-45 5z" fill="#d26b43" />
        <path d="m-23 30 44-5 2 7-44 5z" fill="#f9e4b8" />
        <path d="m-19-35 5 64" stroke="#f2ba77" />
        <circle cx="0" cy="-7" r="12" fill="#e9b85d" />
        <path
          d="M-4-11q6-7 10-1 3 6-4 8v4m0 5v1"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
      <g stroke="#eff3db" strokeWidth="2" strokeLinecap="round">
        <path d="M24 397h54m-36 15h24m374-23h27m54 30h53" />
      </g>
      <path
        d="m402 53 4 10 11 2-9 7 1 11-9-6-10 5 3-11-8-8 11-1z"
        fill="#f9f1ce"
      />
      <path
        d="M15 440q-8-68 21-79-5 32-14 49 17-40 41-28-7 27-28 41 37-17 39 5l-30 12zm549 0q-7-55 18-74 3 29-5 46 18-48 39-38-5 32-26 51l30-7v22z"
        fill="#355e49"
      />
    </svg>
  );
}
