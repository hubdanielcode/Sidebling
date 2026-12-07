export function SideblingLogo() {
  return (
    <a
      href="#"
      className="inline-flex items-center gap-3 focus:outline-none"
    >
      <svg
        width="74"
        height="46"
        viewBox="0 0 102 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Sidebling"
        className="shrink-0"
      >
        {/* Row 1: SIDE (I aligned directly above the nested I in BLING) */}
        <path
          d="M34.5 9.8C33.8 4.8 30.1 2 24.8 2C19.2 2 15.3 5.2 15.3 9.9C15.3 14.3 18.2 16.7 23.3 17.8L26.3 18.4C28.8 18.9 29.9 19.8 29.9 21.3C29.9 23.1 28.2 24.3 25.4 24.3C22.4 24.3 20.7 23 20.3 20.6H14.6C15 26.2 19.1 30 25.4 30C31.6 30 35.8 26.5 35.8 21.3C35.8 16.9 33.1 14.3 27.7 13.2L24.7 12.6C22.3 12.1 21.2 11.2 21.2 9.7C21.2 8.1 22.7 7.1 24.9 7.1C27.4 7.1 28.8 8.2 29.1 9.8H34.5Z"
          fill="#FFFFFF"
        />
        <rect
          x="39"
          y="2"
          width="6.8"
          height="28"
          rx="0.5"
          fill="#FFFFFF"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M50 2H60.8C68.2 2 72.5 6.8 72.5 16C72.5 25.2 68.2 30 60.8 30H50V2ZM56.8 7.8V24.2H60.4C63.9 24.2 65.7 21.5 65.7 16C65.7 10.5 63.9 7.8 60.4 7.8H56.8Z"
          fill="#FFFFFF"
        />
        <path
          d="M76 2H98.5V7.6H82.8V13.1H96.5V18.5H82.8V24.4H98.5V30H76V2Z"
          fill="#FFFFFF"
        />

        {/* Row 2: BLING (upside-down B + I tucked inside L aligned with top I) */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M2 34H14.5C20.6 34 24.4 37.1 24.4 42C24.4 45.4 22.3 47.9 18.8 48.7C21.5 49.6 23 51.7 23 54.6C23 59.1 19.6 62 13.8 62H2V34ZM8.6 39.2V46H13.9C16.5 46 17.8 44.7 17.8 42.6C17.8 40.5 16.5 39.2 13.9 39.2H8.6ZM8.6 50.8V56.8H13C15.2 56.8 16.4 55.7 16.4 53.8C16.4 51.9 15.2 50.8 13 50.8H8.6Z"
          fill="#FFFFFF"
        />
        <path
          d="M28 34H34.8V56.2H47.8V62H28V34Z"
          fill="#FFFFFF"
        />
        <rect
          x="39"
          y="34"
          width="6.8"
          height="18.2"
          rx="0.5"
          fill="#FFFFFF"
        />
        <path
          d="M51 34H57.5L66.8 50.8V34H73V62H66.7L57.5 45V62H51V34Z"
          fill="#FFFFFF"
        />
        <path
          d="M89 46.2H99.5V62H94.2L93.7 58.6C92.1 60.9 89.6 62.4 86.4 62.4C79.9 62.4 76 57.1 76 48C76 38.9 80.5 33.6 88.2 33.6C94.2 33.6 98.3 37 99.2 42.5H92.8C92.1 40.2 90.5 39 88.2 39C84.6 39 82.6 42.1 82.6 48C82.6 53.9 84.5 56.9 88.1 56.9C91.2 56.9 93.2 55.2 93.5 51.6H89V46.2Z"
          fill="#FFFFFF"
        />
      </svg>

      <span className="flex flex-col text-[9px] font-semibold uppercase leading-[1.28] tracking-[0.08em] text-white/48">
        <span>MONETIZE</span>
        <span>YOUR</span>
        <span>HOBBIES</span>
      </span>
    </a>
  );
}
