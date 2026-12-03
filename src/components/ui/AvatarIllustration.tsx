const INK = "#14110f";
const CREAM = "#fbf8f2";
const PAPER = "#e6dccb";
const ORANGE = "#e4572e";
const SKIN = "#e9b48c";
const WOOD = "#c98f5f";
const GREEN = "#7d8f69";

export default function AvatarIllustration() {
  return (
    <svg
      viewBox="0 0 480 480"
      className="h-full w-full"
      role="img"
      aria-label="Illustration of a developer working on a laptop at a desk, with a lamp, a mug and a plant"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* arch backdrop, with a slightly offset hand-drawn outline */}
      <path
        d="M72 440 C70 370 73 290 72 222 C73 119 147 46 243 47 C340 46 411 121 410 221 C412 296 409 372 411 440 Z"
        fill="var(--accent-orange)"
      />
      <path
        d="M60 436 C57 360 62 285 60 218 C63 108 140 34 244 35 C330 33 396 88 416 160"
        fill="none"
        stroke="var(--text-primary)"
        strokeWidth="1.6"
        opacity="0.55"
      />

      {/* framed sketch on the wall */}
      <g transform="rotate(-3 290 130)">
        <rect x="258" y="102" width="66" height="52" rx="3" fill={CREAM} stroke={INK} strokeWidth="2.5" />
        <path d="M266 143 L283 124 L294 136 L303 128 L316 143 Z" fill={GREEN} />
        <circle cx="304" cy="117" r="5" fill={ORANGE} />
      </g>
      <path d="M104 150 l12 -9 M108 164 l19 -14 M118 172 l10 -7" stroke={CREAM} strokeWidth="2.5" opacity="0.7" />

      {/* floor */}
      <path d="M28 441 C140 438 300 444 456 440" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" />

      {/* chair */}
      <g stroke={INK} strokeWidth="3">
        <path d="M97 256 C89 255 85 261 86 270 L94 352 L111 350 L106 264 C105 258 102 256 97 256 Z" fill={GREEN} />
        <path d="M92 352 L186 350 C193 351 193 365 186 366 L95 367 C88 365 87 355 92 352 Z" fill={GREEN} />
        <path d="M134 368 L134 422 M104 438 L134 420 L166 438" fill="none" strokeWidth="6" />
      </g>

      {/* legs */}
      <path d="M134 340 L224 342 L226 424" fill="none" stroke={INK} strokeWidth="30" />
      <path d="M214 418 C228 414 238 420 254 426 C262 430 260 439 250 439 L214 439 Z" fill={INK} />
      <path d="M218 435 L254 435" stroke={CREAM} strokeWidth="2" />

      {/* torso */}
      <path
        d="M114 349 C108 305 115 252 145 231 C160 221 184 224 192 241 C202 265 190 310 182 345 C160 354 133 355 114 349 Z"
        fill={CREAM}
        stroke={INK}
        strokeWidth="3"
      />

      {/* neck and head, in profile */}
      <path d="M161 207 L180 207 L181 230 C174 237 166 236 160 232 Z" fill={SKIN} stroke={INK} strokeWidth="2.5" />
      <path
        d="M151 180 C150 156 167 145 186 147 C202 149 210 161 209 176 L217 190 C218 194 214 196 209 196 L208 205 C207 215 198 220 187 218 C168 219 152 204 151 180 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.5"
      />
      <path
        d="M152 199 C136 180 137 150 159 140 C166 131 187 129 197 138 C210 139 218 151 213 165 C204 166 194 162 189 156 C188 168 181 173 174 175 C176 187 171 199 163 204 C159 204 155 202 152 199 Z"
        fill={INK}
      />
      <path d="M168 183 C163 180 160 188 165 193 C168 195 171 193 171 191" fill={SKIN} stroke={INK} strokeWidth="2" />
      <circle cx="199" cy="180" r="2.4" fill={INK} />
      <circle cx="199" cy="180" r="9" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M190 179 L170 184 M208 179 L211 178" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M197 207 Q202 209 206 206" fill="none" stroke={INK} strokeWidth="2.2" />

      {/* desk */}
      <g fill={WOOD} stroke={INK} strokeWidth="3">
        <path d="M262 324 L276 324 L272 439 L262 439 Z" />
        <path d="M424 324 L438 324 L442 439 L432 439 Z" />
        <path d="M200 312 C280 310 380 314 456 311 L455 325 C380 327 280 324 201 326 Z" />
      </g>
      <path d="M216 319 L262 318 M296 320 L372 319" stroke={INK} strokeWidth="1.4" opacity="0.45" />

      {/* laptop: screen faces the developer, we see the back of the lid */}
      <path d="M232 305 L304 304 L333 308 L332 312 L233 312 Z" fill={PAPER} stroke={INK} strokeWidth="2.5" />
      <path
        d="M303 305 L330 235 C331 231 334 230 338 231 L361 237 C365 238 365 241 364 244 L333 311 Z"
        fill={PAPER}
        stroke={INK}
        strokeWidth="3"
      />
      <circle cx="334" cy="271" r="5" fill={ORANGE} />

      {/* arm and hand on the keyboard */}
      <path d="M164 252 L176 297 L232 299" fill="none" stroke={INK} strokeWidth="27" />
      <path d="M164 252 L176 297 L232 299" fill="none" stroke={CREAM} strokeWidth="21" />
      <path
        d="M238 291 C248 290 258 295 265 301 C268 305 263 308 258 305 L255 309 C249 311 242 309 237 308 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.5"
      />

      {/* mug */}
      <path d="M385 292 C396 290 396 305 384 304" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M363 287 L386 287 L384 308 C383 312 366 312 365 308 Z" fill={CREAM} stroke={INK} strokeWidth="2.5" />
      <path d="M370 277 C365 270 376 266 371 258 M380 278 C376 273 383 269 380 264" fill="none" stroke={CREAM} strokeWidth="2.5" />

      {/* plant */}
      <g fill={GREEN} stroke={INK} strokeWidth="2.2">
        <path d="M409 290 C392 281 385 266 389 252 C403 258 412 272 409 290 Z" />
        <path d="M410 290 C401 270 405 250 416 240 C425 256 421 276 410 290 Z" />
        <path d="M411 290 C414 275 424 265 437 264 C436 278 426 288 411 290 Z" />
      </g>
      <path d="M397 288 L423 288 L419 310 C414 313 405 313 401 310 Z" fill={CREAM} stroke={INK} strokeWidth="2.5" />
      <path d="M400 297 L421 297" stroke={ORANGE} strokeWidth="4" />

      {/* desk lamp */}
      <path d="M446 308 L458 238 L420 190" fill="none" stroke="var(--text-primary)" strokeWidth="4.5" />
      <circle cx="458" cy="238" r="5" fill={CREAM} stroke={INK} strokeWidth="2.5" />
      <path d="M432 312 C434 303 454 303 456 312 Z" fill={CREAM} stroke={INK} strokeWidth="2.5" />
      <path d="M416 181 C428 181 434 191 429 200 L403 229 L378 198 C386 186 401 179 416 181 Z" fill={CREAM} stroke={INK} strokeWidth="3" />
      <path d="M385 232 L378 241 M395 237 L392 249 M376 222 L366 227" stroke={CREAM} strokeWidth="2.5" />
    </svg>
  );
}
