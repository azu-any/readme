import { useId } from "react";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "h-7 w-7" }: BrandLogoProps) {
  const maskId = `az-logo-${useId().replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M4.18182 3H6.5L8 8L6.5 10.38H3.8L3 13H1L4.18182 3ZM5.15758 5.79L4.13939 8.67H6.04848L5.15758 5.79Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill="currentColor"
      />
      <mask
        id={maskId}
        maskUnits="userSpaceOnUse"
        x="6.5"
        y="2.5"
        width="8"
        height="11"
        fill="black"
      >
        <rect fill="white" x="6.5" y="2.5" width="8" height="11" />
        <path d="M7.95833 3.5H12.5L13 5L9.5 11H13V12.5H7.95833L7.5 11L11.1667 5H8.36792L7.95833 3.5Z" />
      </mask>
      <path
        d="M7.95833 3.5H12.5L13 5L9.5 11H13V12.5H7.95833L7.5 11L11.1667 5H8.36792L7.95833 3.5Z"
        stroke="currentColor"
        mask={`url(#${maskId})`}
      />
      <path d="M15 13L14 13V12H15V13Z" fill="var(--teal)" />
    </svg>
  );
}
