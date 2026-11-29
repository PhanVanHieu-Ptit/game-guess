export function PondArt({
  height = 360,
  horizon = 110,
}: {
  height?: number;
  horizon?: number;
}) {
  return (
    <g aria-hidden="true" stroke="none">
      <path d={`M0 0h360v${height}H0z`} fill="#dce6d5" />
      <circle cx={289} cy={30} r={22} fill="#ecd094" />
      <path
        d={`M0 ${horizon} 41 ${horizon - 43}l41 27 58-56 72 53 61-24 87 37v36H0z`}
        fill="#adc2a2"
      />
      <path
        d={`M0 ${horizon - 4}q90-35 180-8t180-5v${height}H0z`}
        fill="#89b1a1"
      />
      <path
        d={`M0 ${horizon + 18}q90-18 180-4t180-8v${height}H0z`}
        fill="#9ec3ae"
      />
      <path
        d={`M219 ${horizon + 17}h81m-55 13h66m-56 12h42M33 ${horizon + 55}h66m-49 13h32`}
        stroke="#d7e1be"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <path d={`M0 ${height - 31}q70-21 128 0t232-7v55H0z`} fill="#d9c392" />
      <path
        d={`M-5 ${horizon + 60}q21-36 10-76m7 64q17-25 15-48m322 60q-19-33-9-63m-4 49q-14-23-17-51`}
        stroke="#618454"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <path
        d={`M8 ${horizon - 12}v15m330-3v15`}
        stroke="#98683f"
        strokeWidth={5}
        strokeLinecap="round"
      />
      <path
        d="M61 25h35m-19 10h27m100-18h28"
        stroke="#f6f1df"
        strokeWidth={6}
        strokeLinecap="round"
      />
    </g>
  );
}
